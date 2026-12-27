import { Fragment, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { useMounted } from "~/serves/hooks/useMounted";
import { readHash } from "../share";

const storageKey = (tool: string) => `tool:${tool}`;
/**
 * The key of the shared link that opened this page. It is in the history entry, so a reload and "Back" show the shared
 * state again, and a click in the menu shows the visitor's own state.
 */
const currentLink = (): string | null => (typeof window !== "undefined" && window.history.state?.usr?.toolLink) || null;

function readShared(): string | null {
  const key = currentLink();
  if (!key) return null;
  try {
    return window.__toolLinks?.[key] ?? sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function forgetShared(key: string | null) {
  if (!key) return;
  delete window.__toolLinks?.[key];
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Without storage there is nothing to remove.
  }
}

export function readSaved<T>(tool: string, unpack: (value: unknown) => T | null): T | null {
  try {
    const saved = localStorage.getItem(storageKey(tool));
    return saved ? unpack(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

/**
 * Keeps the state of a tool in this browser, from the first real change on. So a shared state does not replace the
 * visitor's own state until they change something. `null` forgets the state, and `undefined` (input that is not valid
 * now) writes nothing. Returns true after the first change.
 */
export function useSaved(tool: string, packed: unknown): boolean {
  const text = packed === null ? null : JSON.stringify(packed);
  const [first] = useState(text);
  const [changed, setChanged] = useState(false);
  if (!changed && text !== undefined && text !== first) setChanged(true);
  const [link] = useState(currentLink);
  const pending = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!changed || text === undefined) return;
    const write = () => {
      pending.current = null;
      try {
        if (text === null) localStorage.removeItem(storageKey(tool));
        else localStorage.setItem(storageKey(tool), text);
        // From now on the visitor's own copy is the one to show.
        forgetShared(link);
      } catch {
        // Private windows and full storage: the tool works, but a reload starts again.
      }
    };
    pending.current = write;
    const timer = setTimeout(write, 200);
    return () => clearTimeout(timer);
  }, [tool, text, changed, link]);
  // The last change also counts when the visitor leaves at once.
  useEffect(() => {
    const flush = () => pending.current?.();
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, []);
  return changed;
}

/** Opens the visitor's own state. It is null when the state on the page is already their own, not one from a shared link. */
export type OpenOwn = (() => void) | null;
export type ToolProps<T> = { start: T; openOwn: OpenOwn };

/**
 * Starts a tool from a shared link, else from the state this browser saved, else from `initial`. The prerendered page
 * always shows `initial`; the tool mounts again with its real state after hydration. A shared state does not replace
 * the visitor's own saved state until they change something.
 */
export function LiveTool<T>({ tool, initial, unpack, children }: {
  tool: string;
  initial: T;
  unpack: (value: unknown) => T | null;
  children: (state: T, openOwn: OpenOwn) => React.ReactNode;
}) {
  const mounted = useMounted();
  // The location changes with each history entry: a pasted link, "Back", or a click on the same tool in the menu.
  useLocation();
  const link = mounted ? currentLink() : null;
  /** The link that the visitor closed with "Open my own". */
  const [closed, setClosed] = useState<string | null>(null);

  if (!mounted) return <Fragment key="static">{children(initial, null)}</Fragment>;
  return (
    <Loader key={`${link}-${closed}`} openOwn={() => { forgetShared(link); setClosed(link); }} load={() => {
      const hash = readShared();
      const fromLink = hash ? unpack(readHash(hash)) : null;
      return fromLink ? { state: fromLink, shared: true } : { state: readSaved(tool, unpack) ?? initial, shared: false };
    }}>
      {children}
    </Loader>
  );
}

/** Loads one time: the tool owns the state after that. */
function Loader<T>({ load, openOwn, children }: { load: () => { state: T; shared: boolean }; openOwn: () => void; children: (state: T, openOwn: OpenOwn) => React.ReactNode }) {
  const [loaded] = useState(load);
  return children(loaded.state, loaded.shared ? openOwn : null);
}

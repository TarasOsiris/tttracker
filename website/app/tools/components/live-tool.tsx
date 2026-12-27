import { Fragment, useEffect, useRef, useState } from "react";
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

/** Keeps the state of a tool in this browser. `null` forgets it. */
export function useSaved(tool: string, packed: unknown, enabled = true) {
  const text = packed === null ? null : JSON.stringify(packed);
  const [link] = useState(currentLink);
  const pending = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!enabled) return;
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
  }, [tool, text, enabled, link]);
  // The last change also counts when the visitor leaves at once.
  useEffect(() => {
    const flush = () => pending.current?.();
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, []);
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
  const [version, setVersion] = useState(0);
  const [own, setOwn] = useState(false);

  // A link pasted into the address bar of an open page changes only the hash, without a new page load.
  useEffect(() => {
    const onHash = () => {
      if (!window.__takeToolLink?.()) return;
      setOwn(false);
      setVersion((v) => v + 1);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (!mounted) return <Fragment key="static">{children(initial, null)}</Fragment>;
  return (
    <Loader key={`${version}-${own}`} openOwn={() => { forgetShared(currentLink()); setOwn(true); }} load={() => {
      const hash = own ? null : readShared();
      const fromLink = hash ? unpack(readHash(hash)) : null;
      return fromLink ? { state: fromLink, shared: true } : { state: readSaved(tool, unpack) ?? initial, shared: false };
    }}>
      {children}
    </Loader>
  );
}

/** Loads one time, so that the tools can compare their state with the loaded object to see a change. */
function Loader<T>({ load, openOwn, children }: { load: () => { state: T; shared: boolean }; openOwn: () => void; children: (state: T, openOwn: OpenOwn) => React.ReactNode }) {
  const [loaded] = useState(load);
  return children(loaded.state, loaded.shared ? openOwn : null);
}

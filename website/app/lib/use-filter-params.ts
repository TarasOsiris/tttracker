import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router";

/**
 * Filters that live in the URL. `update` starts from the newest value, not from the last render:
 * the functional form of `setSearchParams` loses a change when two events come before one render.
 */
export function useFilterParams() {
  const [params, setParams] = useSearchParams();
  const latest = useRef(params);
  // Our own changes that have not rendered yet. While one waits, the render of an older one must not replace `latest`.
  const waiting = useRef<string[]>([]);
  useEffect(() => {
    waiting.current = waiting.current.slice(waiting.current.indexOf(params.toString()) + 1 || waiting.current.length);
    if (!waiting.current.length) latest.current = params;
  }, [params]);
  const update = (change: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(latest.current);
    change(next);
    if (next.toString() === latest.current.toString()) return;
    latest.current = next;
    waiting.current.push(next.toString());
    setParams(next, { replace: true, preventScrollReset: true });
  };
  /** Sets one filter; an empty value removes it. */
  const set = (key: string, value: string) => update((next) => (value ? next.set(key, value) : next.delete(key)));
  const clear = () => update((next) => [...next.keys()].forEach((key) => next.delete(key)));
  return { params, update, set, clear };
}

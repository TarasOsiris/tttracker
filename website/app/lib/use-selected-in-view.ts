import { useEffect, useRef } from "react";

/**
 * For a row of tabs or buttons that scrolls sideways on a phone: brings the selected one into view when `selected`
 * changes. `scrollIntoView` could also move the page, so only the row scrolls.
 */
export function useSelectedInView<T extends HTMLElement>(selected: string | undefined) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const row = ref.current;
    const item = row?.querySelector("[aria-pressed=true], [aria-current=page]")?.getBoundingClientRect();
    if (!row || !item) return;
    const { left, right } = row.getBoundingClientRect();
    if (item.left < left || item.right > right) row.scrollLeft += (item.left + item.right - left - right) / 2;
  }, [selected]);
  return ref;
}

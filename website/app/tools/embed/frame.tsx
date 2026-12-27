import { useEffect, useRef } from "react";
import type { MetaDescriptor } from "react-router";
import { SITE_URL } from "~/content/site";
import { EmbedContext } from "../components/share-bar";
import type { Tool } from "../tools";

/** A frame is a copy of the tool page, so search engines get the address of the page itself. */
export const embedMeta = (tool: Tool): MetaDescriptor[] => [
  { title: tool.name }, { name: "robots", content: "noindex" }, { tagName: "link", rel: "canonical", href: `${SITE_URL}${tool.path}` },
];

export function EmbedFrame({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  // The embed code has a small script that gives the frame this height, so the frame does not need a scroll bar.
  useEffect(() => {
    const observer = new ResizeObserver(() => window.parent.postMessage({ ttHeight: Math.ceil(box.current!.getBoundingClientRect().height) }, "*"));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <EmbedContext value={true}>
      <div ref={box} lang="en" className="mx-auto max-w-5xl p-4">
        <h1 className="mb-4 text-lg font-bold tracking-tight">{tool.name}</h1>
        {children}
        <p className="mt-4 border-t pt-3 text-xs text-muted-foreground"><a href={`${tool.path}?utm_source=embed&utm_medium=referral`} target="_blank" rel="noopener" className="font-medium text-primary hover:underline">{tool.name}</a> by TT Tracker, the free table tennis log</p>
      </div>
    </EmbedContext>
  );
}

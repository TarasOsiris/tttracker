import { ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { Faq } from "~/components/site/faq";
import { formatDate } from "~/content/blog";
import { PageHeader } from "~/equipment/components/Parts";
import { cn } from "~/lib/utils";
import type { FaqItem } from "../meta";
import { type Tool, toolByKey, type ToolKey } from "../tools";

export type SourceLink = { label: string; url: string };

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link to={tool.path} className="group flex h-full items-start gap-4 rounded-3xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-2xl">{tool.emoji}</span>
      <span className="min-w-0">
        <span className="block font-display font-bold tracking-tight group-hover:text-primary">{tool.name}</span>
        <span className="mt-1 block text-sm leading-snug text-muted-foreground">{tool.hint}</span>
      </span>
    </Link>
  );
}

function SourceList({ sources, checked }: { sources: SourceLink[]; checked: string }) {
  return (
    <section>
      <h2 className="text-xl font-bold tracking-tight">Sources</h2>
      <p className="mt-1 text-sm text-muted-foreground">Checked on {formatDate(checked)}. If a value is wrong, email <a href="mailto:info@ninevastudios.com" className="underline">info@ninevastudios.com</a> with a source.</p>
      <ul className="mt-3 space-y-2 text-sm">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-1 text-primary underline-offset-2 hover:underline">
              {s.label} <ExternalLink className="size-3 shrink-0 translate-y-px" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Text below a tool: a heading and short paragraphs. */
export function Explain({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="max-w-3xl">
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-2 [&_a:hover]:underline [&_strong]:text-foreground">{children}</div>
    </section>
  );
}

/** A table of facts: the first cell of each row is its header. */
export function FactTable({ head, rows, className }: { head: string[]; rows: React.ReactNode[][]; className?: string }) {
  return (
    <div className="overflow-x-auto rounded-3xl border bg-card">
      <table className={cn("w-full text-sm tabular-nums", className)}>
        <thead><tr className="border-b text-muted-foreground">{head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-medium">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{rows.map(([first, ...rest], i) => <tr key={i}><th scope="row" className="px-4 py-2.5 text-start font-medium">{first}</th>{rest.map((c, j) => <td key={j} className="px-4 py-2.5">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** The page around a tool: title, the tool itself, then explanation, questions, sources and other tools. */
export function ToolPage({ title, intro, related, faq, sources, checked, children, below }: {
  title: string; intro: string; related: ToolKey[]; faq: FaqItem[]; sources: SourceLink[]; /** The date of the last check of the sources, as an ISO date. */ checked: string; children: React.ReactNode; below: React.ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow="Free tool" title={title}>{intro}</PageHeader>
      <div className="mt-6 sm:mt-8">{children}</div>
      <div className="no-print mt-14 space-y-14">
        {below}
        <section>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight">Questions</h2>
          <Faq items={faq} />
        </section>
        <SourceList sources={sources} checked={checked} />
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight">More free tools</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((k) => <li key={k}><ToolCard tool={toolByKey[k]} /></li>)}</ul>
        </section>
      </div>
    </>
  );
}

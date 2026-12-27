import { Link } from "react-router";
import { useI18n } from "~/i18n/use-i18n";
import { cn } from "~/lib/utils";
import { toolByKey, type ToolKey } from "../tools";

/** Cards with the translated tool names. The tools are English only, so the links skip the language prefix. */
export function ToolLinks({ keys, className }: { keys: readonly ToolKey[]; className?: string }) {
  const { t } = useI18n();
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
      {keys.map((key) => (
        <li key={key}>
          <Link to={toolByKey[key].path} className="flex h-full items-center gap-3 rounded-2xl border bg-card p-3 text-sm leading-snug font-semibold transition-colors hover:border-primary/40 hover:text-primary sm:p-4">
            <span aria-hidden="true" className="text-xl sm:text-2xl">{toolByKey[key].emoji}</span>
            <span className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">{t.discover.toolNames[key]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The tools that fit a page, with a title. */
export function RelatedTools({ keys }: { keys: readonly ToolKey[] }) {
  const { t, locale } = useI18n();
  return (
    <section className="no-print">
      <h2 className="flex flex-wrap items-center gap-2.5 text-xl font-bold tracking-tight">
        {t.discover.tools}
        {locale !== "en" && <span className="rounded-full bg-secondary px-2.5 py-0.5 font-sans text-xs font-medium text-muted-foreground">{t.discover.inEnglish}</span>}
      </h2>
      <ToolLinks keys={keys} className="mt-4" />
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { PostLink } from "~/content/blog";
import { ProCard, UnverifiedNote } from "~/equipment/components/ProCard";
import type { ProCard as ProCardData } from "~/equipment/store.server";
import { useI18n } from "~/i18n/use-i18n";
import { ToolLinks } from "~/tools/components/tool-links";
import { toolKeys } from "~/tools/tools";
import { PostCard } from "./post-card";
import { SectionHeading } from "./section-heading";

function RowTitle({ title, to, link, badge }: { title: string; to: string; link: string; badge?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <h3 className="flex flex-wrap items-center gap-2.5 text-xl font-bold tracking-tight">
        {title}
        {badge && <span className="rounded-full bg-secondary px-2.5 py-0.5 font-sans text-xs font-medium text-muted-foreground">{badge}</span>}
      </h3>
      <Link to={to} className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-primary hover:underline">
        {link} <ArrowRight className="size-4 rtl:rotate-180" />
      </Link>
    </div>
  );
}

/** The library on the home page: what the pros use, the newest posts and the ways into the rest. */
export function Discover({ pros, posts }: { pros: ProCardData[]; posts: PostLink[] }) {
  const { t, locale, blogHref } = useI18n();
  const d = t.discover;
  const badge = locale === "en" ? undefined : d.inEnglish;
  // English-only pages, so the links skip the language prefix.
  const more = [
    ["/equipment/blades", d.blades],
    ["/equipment/rubbers", d.rubbers],
    ["/equipment/compare", d.compare],
    ["/equipment/pro-match", d.proMatch],
    ["/players", t.nav.players],
    ["/players/head-to-head", d.headToHead],
  ];
  return (
    <section id="library" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />
        <div className="mt-12">
          <RowTitle title={d.setups} to="/equipment/pros" link={d.allSetups} badge={badge} />
          {/* A swipeable row on phones, so the news below stays within reach. */}
          <ul className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 py-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {pros.map((p) => (
              <li key={p.id} className="w-64 shrink-0 snap-start sm:w-auto">
                <ProCard pro={p} labels={d} />
              </li>
            ))}
          </ul>
          <UnverifiedNote pros={pros} labels={d} />
          <ul className="mt-5 flex flex-wrap gap-2">
            {more.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-flex rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14">
          <RowTitle title={d.tools} to="/tools" link={d.allTools} badge={badge} />
          <ToolLinks keys={toolKeys} className="mt-4" />
        </div>
        <div className="mt-14">
          <RowTitle title={d.news} to={blogHref} link={d.allNews} badge={posts.some((p) => p.lang !== locale) ? badge : undefined} />
          <ul className="mt-4 grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} heading="h4" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

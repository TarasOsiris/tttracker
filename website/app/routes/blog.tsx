import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { data, Link } from "react-router";
import type { Route } from "./+types/blog";
import { JsonLd } from "~/components/site/faq";
import { PostCard } from "~/components/site/post-card";
import { blogTopics, type IndexPost, type PostSummary } from "~/content/blog";
import { blogIndex, blogLocales, playersInNews } from "~/content/blog.server";
import { appNames } from "~/content/site";
import { PlayerAvatar } from "~/equipment/components/Media";
import { defaultLocale, format, localeFromPath, localizePath, type Locale } from "~/i18n/config";
import { useI18n } from "~/i18n/use-i18n";
import { rootT } from "~/lib/root-data";
import { seo } from "~/lib/seo";
import { useFilterParams } from "~/lib/use-filter-params";
import { cn } from "~/lib/utils";
import { breadcrumbList } from "~/serves/utils/seo";

// Only languages with posts of their own have an index (the prerender list matches); the rest link to English.
export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPath(new URL(request.url).pathname);
  if (!blogLocales.includes(locale)) throw data(null, { status: 404 });
  return {
    ...blogIndex(locale),
    players: playersInNews(8),
    locales: blogLocales,
  };
}

/** A filter in the URL uses the posts that are already on the page. */
export const shouldRevalidate = () => false;

export const meta: Route.MetaFunction = ({ data: loaderData, matches, location }) => {
  const locale = localeFromPath(location.pathname);
  const t = rootT(matches);
  const appName = appNames[locale].name;
  return seo({
    title: `${t.blog.title} | ${appName}`,
    description: t.blog.description,
    path: "/blog",
    locale,
    alternates: loaderData?.locales,
  });
};

const link = (post: PostSummary, lang: Locale) => ({ ...post, href: localizePath(lang, `/blog/${post.slug}`), lang });

/** Posts to show before "Show more". The rest are in the page too, so that search engines find every link. */
const FIRST = 12;

function PostGrid({ posts, lang, expanded }: { posts: IndexPost[]; lang: Locale; expanded: boolean }) {
  const { locale } = useI18n();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p, i) => (
        <li key={p.slug} className={cn(i >= FIRST && !expanded && "hidden")} data-first-more={i === FIRST || undefined}>
          <PostCard post={link(p, lang)} heading={lang === locale ? "h2" : "h3"} />
        </li>
      ))}
    </ul>
  );
}

export default function Blog({ loaderData }: Route.ComponentProps) {
  const { posts, english, players, filterPlayers } = loaderData;
  const { t, locale } = useI18n();
  const f = t.blog.filters;
  const { params, set, clear } = useFilterParams();
  const all = [...posts, ...english];
  // In the URL, so that Back from a post returns to the full list and its scroll position.
  const expanded = params.get("all") === "1";
  const topics = blogTopics.filter((topic) => all.some((p) => p.topic === topic));
  const topic = topics.find((x) => x === params.get("topic"));
  const player = filterPlayers.find((p) => p.id === params.get("player"))?.id;
  const filtered = !!(topic || player);
  const matches = (p: IndexPost, id = player) => (!topic || p.topic === topic) && (!id || p.players.includes(id));
  const own = filtered ? posts.filter((p) => matches(p)) : posts.slice(1);
  const others = english.filter((p) => matches(p));
  /** Posts the player choice would show with the current topic. */
  const postsWith = (id: string) => all.filter((p) => matches(p, id)).length;

  // The button goes away when the full list shows, so the keyboard focus goes to the first new post.
  const nextFocus = useRef<HTMLElement>(null);
  const showMore = (button: HTMLElement) => {
    nextFocus.current = button.closest("section")!.querySelector<HTMLElement>("[data-first-more] a");
    set("all", "1");
  };
  useEffect(() => {
    if (!expanded) return;
    nextFocus.current?.focus({ preventScroll: true });
    nextFocus.current = null;
  }, [expanded]);

  // On a phone the topic buttons scroll sideways, and a link can select one that is off the screen.
  // `scrollIntoView` could also move the page, so only the row scrolls.
  const topicRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = topicRow.current?.getBoundingClientRect();
    const button = topicRow.current?.querySelector("[aria-pressed=true]")?.getBoundingClientRect();
    if (!row || !button || (button.left >= row.left && button.right <= row.right)) return;
    topicRow.current!.scrollLeft += (button.left + button.right - row.left - row.right) / 2;
  }, [topic]);

  return (
    <section className="px-4 pt-24 pb-20 sm:px-6 sm:pt-32">
      <JsonLd data={breadcrumbList(locale, appNames[locale].brand, [{ name: t.blog.breadcrumb, path: "/blog" }])} />
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">{t.blog.title}</h1>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">{t.blog.description}</p>

        <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div ref={topicRow} role="group" aria-label={f.topic} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {[undefined, ...topics].map((x) => (
              <button
                key={x ?? "all"}
                type="button"
                aria-pressed={topic === x}
                onClick={() => set("topic", x ?? "")}
                className="shrink-0 cursor-pointer rounded-full border bg-card px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {x ? f.topics[x] : t.discover.allNews}
              </button>
            ))}
          </div>
          {(player || filterPlayers.some((p) => postsWith(p.id))) && (
            <div className="relative sm:w-60">
              <select
                aria-label={f.player}
                value={player ?? ""}
                onChange={(e) => set("player", e.target.value)}
                className="h-11 w-full cursor-pointer appearance-none rounded-full border bg-card py-2 ps-4 pe-10 text-base sm:text-sm"
              >
                <option value="">{f.allPlayers}</option>
                {filterPlayers.map(({ id, name }) => ({ id, name, n: postsWith(id) })).filter((p) => p.n || p.id === player).map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({p.n})</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-4 top-3.5 size-4 text-muted-foreground" />
            </div>
          )}
        </div>
        <p role="status" className={filtered ? "mt-4 text-sm text-muted-foreground" : "sr-only"}>
          {filtered && format(f.postCount, { n: own.length + others.length })}
        </p>

        {!filtered && (
          <>
            <div className="mt-6">
              <PostCard post={link(posts[0], locale)} lead heading="h2" />
            </div>
            {players.length > 0 && (
              <section aria-labelledby="players-heading" className="mt-10">
                <h2 id="players-heading" className="font-display text-xl font-bold tracking-tight">{t.blog.playersInNews}</h2>
                <ul className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
                  {players.map((p) => (
                    <li key={p.id} className="shrink-0">
                      <Link to={p.href} className="flex items-center gap-2.5 rounded-full border bg-card p-1.5 pe-4 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary">
                        <PlayerAvatar photo={p.photo} name="" country={p.country} className="size-9" small />
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        {own.length > 0 && (
          <div className={filtered ? "mt-5" : "mt-10"}>
            <PostGrid posts={own} lang={locale} expanded={expanded} />
          </div>
        )}
        {others.length > 0 && (
          <div className={filtered && !own.length ? "mt-8" : "mt-16"}>
            <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">{t.blog.moreInEnglish}</h2>
            <PostGrid posts={others} lang={defaultLocale} expanded={expanded} />
          </div>
        )}
        {filtered && !own.length && !others.length && (
          <div className="mt-6 rounded-3xl border border-dashed p-10 text-center">
            <p className="text-muted-foreground">{f.noPosts}</p>
            <button type="button" onClick={clear} className="mt-5 cursor-pointer rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">{f.clear}</button>
          </div>
        )}
        {!expanded && Math.max(own.length, others.length) > FIRST && (
          <div className="mt-10 text-center">
            <button type="button" onClick={(e) => showMore(e.currentTarget)} className="cursor-pointer rounded-full border bg-card px-6 py-3 font-semibold transition-colors hover:border-primary/40 hover:text-primary">
              {f.showMore}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { data, Link } from "react-router";
import type { Route } from "./+types/blog";
import { JsonLd } from "~/components/site/faq";
import { PostCard } from "~/components/site/post-card";
import type { PostSummary } from "~/content/blog";
import { blogIndex, blogLocales, playersInNews } from "~/content/blog.server";
import { appNames } from "~/content/site";
import { PlayerAvatar } from "~/equipment/components/Media";
import { defaultLocale, type Locale, localeFromPath, localizePath } from "~/i18n/config";
import { useI18n } from "~/i18n/use-i18n";
import { rootT } from "~/lib/root-data";
import { seo } from "~/lib/seo";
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

export default function Blog({ loaderData }: Route.ComponentProps) {
  const { posts, english, players } = loaderData;
  const { t, locale } = useI18n();
  const [lead, ...rest] = posts;

  return (
    <section className="px-4 pt-28 pb-20 sm:px-6 sm:pt-32">
      <JsonLd data={breadcrumbList(locale, appNames[locale].brand, [{ name: t.blog.breadcrumb, path: "/blog" }])} />
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{t.blog.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t.blog.description}</p>
        <div className="mt-8">
          <PostCard post={link(lead, locale)} lead heading="h2" />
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

        {rest.length > 0 && (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={link(p, locale)} heading="h2" />
              </li>
            ))}
          </ul>
        )}
        {english.length > 0 && (
          <>
            <h2 className="mt-16 font-display text-2xl font-bold tracking-tight">{t.blog.moreInEnglish}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {english.map((p) => (
                <li key={p.slug}>
                  <PostCard post={link(p, defaultLocale)} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

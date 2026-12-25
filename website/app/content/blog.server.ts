// Build-time only (.server): loaders hand each page the one post or the summaries it renders, so the client
// bundle never carries the posts. Relative imports, because react-router.config.ts reads this file too.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { players } from "../equipment/data/players";
import { profileIds } from "../players/rankings";
import { defaultLocale, type Locale, locales, localizePath } from "../i18n/config";
import { smallImage } from "../lib/small-image";
import type { BlogImage, BlogPost, IndexPost, PostLink, PostSummary } from "./blog";
import type { LegalBlock } from "./legal";
import { blogPostsByLocale } from "./blog-posts";

const english = blogPostsByLocale.en;

export const postSlugs = english.map((p) => p.slug);

// A translation must translate an existing English post, or its page would have no original to point back to.
for (const locale of locales) {
  for (const post of blogPostsByLocale[locale] ?? []) {
    if (!postSlugs.includes(post.slug)) throw new Error(`Blog post "${post.slug}" (${locale}) has no English original`);
  }
}

const postsIn = (locale: Locale): BlogPost[] => blogPostsByLocale[locale] ?? [];

/** The languages a post was really written or translated in, English first. Only these get a page. */
export function postLocales(slug: string): Locale[] {
  return locales.filter((l) => postsIn(l).some((p) => p.slug === slug));
}

/** Languages with at least one post of their own get a blog index; the others link to the English one. */
export const blogLocales: Locale[] = locales.filter((l) => postsIn(l).length > 0);

/** Newest date a post was published or revised. */
export const postDate = (p: Pick<BlogPost, "published" | "updated">) => p.updated ?? p.published;

/** Every blog page that exists, with the languages it exists in and its last change, for prerender and the sitemap. */
export function blogPages(): { path: string; locales: Locale[]; lastmod: (l: Locale) => string | undefined }[] {
  const newest = (list: BlogPost[]) => list.map(postDate).sort().at(-1);
  return [
    // A translated index also lists the English posts, so it changes whenever one is added.
    { path: "/blog", locales: blogLocales, lastmod: (l) => newest(l === defaultLocale ? english : [...english, ...postsIn(l)]) },
    ...english.map((p) => ({
      path: `/blog/${p.slug}`,
      locales: postLocales(p.slug),
      lastmod: (l: Locale) => {
        const post = postsIn(l).find((q) => q.slug === p.slug);
        return post && postDate(post);
      },
    })),
  ];
}

/** Locale-prefixed blog URLs that have no page (no translation), to redirect to the English original. */
export function untranslatedBlogPaths(): { from: string; to: string }[] {
  return locales
    .filter((l) => l !== defaultLocale)
    .flatMap((l) => [
      ...(blogLocales.includes(l) ? [] : [{ from: localizePath(l, "/blog"), to: "/blog" }]),
      ...postSlugs.filter((s) => !postLocales(s).includes(l)).map((s) => ({ from: localizePath(l, `/blog/${s}`), to: `/blog/${s}` })),
    ]);
}

/** Not every post has a small copy: the full picture then does the job. */
function smallHero({ src }: BlogImage) {
  const small = smallImage(src);
  return existsSync(join(process.cwd(), "public", small)) ? { small } : {};
}

const summarize = (p: BlogPost): PostSummary => ({
  slug: p.slug,
  title: p.title,
  description: p.description,
  published: p.published,
  ...(p.updated ? { updated: p.updated } : {}),
  readMinutes: p.readMinutes,
  hero: { src: p.hero.src, width: p.hero.width, height: p.hero.height, alt: p.hero.alt, ...smallHero(p.hero) },
});

/**
 * The blog index for a language: its own posts, then (for a translated index) the English posts that have no
 * translation yet, which link to the English page.
 */
export function blogIndex(locale: Locale) {
  const own = postsIn(locale);
  const posts = own.map(indexPost);
  const others = locale === defaultLocale ? [] : english.filter((p) => !own.some((o) => o.slug === p.slug)).map(indexPost);
  const counts = countIds([...posts, ...others].flatMap((p) => p.players));
  // A player with one post is not worth a filter: the post is as easy to find in the list.
  const count = (id: string) => counts.get(id) ?? 0;
  const filterPlayers = players
    .filter((p) => count(p.id) > 1)
    .sort((a, b) => count(b.id) - count(a.id) || a.name.localeCompare(b.name))
    .map(({ id, name }) => ({ id, name }));
  return { posts, english: others, filterPlayers };
}

function countIds(ids: string[]) {
  const counts = new Map<string, number>();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
  return counts;
}

/** Names are matched in the English original, because translated headlines can use another script. */
function indexPost(p: BlogPost): IndexPost {
  const original = english.find((e) => e.slug === p.slug) ?? p;
  return { ...summarize(p), topic: p.topic, players: mentions(headline(original)).map((m) => m.id) };
}

/** Where a link in a post should go from a page in `locale`: the localized page when one exists. */
function resolveHref(url: string, locale: Locale): string {
  if (!url.startsWith("/") || locale === defaultLocale) return url;
  const [path, hash = ""] = url.split("#");
  const post = /^\/blog\/([^/]+)$/.exec(path);
  if (post) return postLocales(post[1]).includes(locale) ? localizePath(locale, url) : url;
  if (path === "/blog") return blogLocales.includes(locale) ? localizePath(locale, url) : url;
  // English-only sections exist once, at the root.
  if (/^\/(equipment|players|changelog)(\/|$)/.test(path)) return url;
  return localizePath(locale, path) + (hash ? `#${hash}` : "");
}

// Same syntax as `inline` in legal-page.tsx.
const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** Lower case without accents, one character per character, so indexes still line up with the original. */
const fold = (s: string) =>
  Array.from(s, (c) => {
    if (c.length > 1) return c;
    const base = c.normalize("NFD")[0].toLowerCase()[0];
    return ({ ø: "o", ł: "l", đ: "d" } as Record<string, string>)[base] ?? base;
  }).join("");

const nameKey = (name: string) => fold(name).replace(/[^\p{L}]/gu, "");

// A name matches with or without its hyphens and accents ("Lin Yun-ju", "Jang Woo-jin" for "Jang Woojin").
const proPages = players.map((p) => {
  const keys = [p.name, ...(p.aliases ?? [])].map(nameKey);
  return {
    id: p.id,
    keys,
    href: profileIds.includes(p.id) ? `/players/${p.id}` : `/equipment/pros/${p.id}`,
    pattern: new RegExp(`(?<!\\p{L})(?:${keys.map((key) => Array.from(key).join("[-\\s]?")).join("|")})(?!\\p{L})`, "u"),
  };
});

const mentions = (texts: string[]) => {
  const text = fold(texts.join("\n"));
  return proPages.flatMap(({ id, href, pattern }) => {
    const index = pattern.exec(text)?.index;
    return index === undefined ? [] : [{ id, href, index }];
  }).sort((a, b) => a.index - b.index);
};

const postLink = (p: BlogPost, lang: Locale): PostLink => ({ ...summarize(p), href: localizePath(lang, `/blog/${p.slug}`), lang });

const headline = (p: BlogPost) => [p.title, p.description, ...p.keywords];

/** The newest English posts whose headline, summary or keywords name a player. */
export function postsAbout(playerId: string): PostLink[] {
  return english.filter((p) => mentions(headline(p)).some((m) => m.id === playerId)).slice(0, 3).map((p) => postLink(p, defaultLocale));
}

/** Tracked players a post is about, in order of appearance: those in its headline first, then its text. */
export function playersInPost(slug: string, limit = 4): string[] {
  const post = english.find((p) => p.slug === slug);
  if (!post) return [];
  const body = post.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => (typeof b === "string" ? [b] : b.list))]);
  return mentions([...headline(post), post.intro, ...post.takeaways, ...body]).slice(0, limit).map((m) => m.id);
}

/** Tracked players named most often in the headlines of the newest posts. */
export function playersInNews(limit: number, posts = 15) {
  const counts = countIds(english.slice(0, posts).flatMap((post) => mentions(headline(post)).map((m) => m.id)));
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, limit)
    .map(([id]) => {
      const { name, country, photo } = players.find((p) => p.id === id)!;
      return { id, name, country, photo: photo && { src: photo.src, width: photo.width, height: photo.height }, href: proPages.find((p) => p.id === id)!.href };
    });
}

/** The newest posts for a list in `locale`: the translation where one exists, otherwise the English original. */
export function latestPosts(locale: Locale, limit: number, except?: string): PostLink[] {
  return english.filter((p) => p.slug !== except).slice(0, limit).map((p) => {
    const translated = locale === defaultLocale ? undefined : postsIn(locale).find((q) => q.slug === p.slug);
    return translated ? postLink(translated, locale) : postLink(p, defaultLocale);
  });
}

/**
 * Points the first mention of each player at their profile, or their pro-setup page when no profile exists. A Wikipedia link with the
 * player's name becomes an internal link, and so does the first plain mention of a player not linked yet.
 * Later Wikipedia links to the same player become plain text, so a post links each player once.
 */
function linkPros(sections: BlogPost["sections"]): BlogPost["sections"] {
  const linked = new Set<string>();
  const linkText = (text: string): string => {
    let out = "";
    let last = 0;
    const plain = (segment: string) => {
      let rest = segment;
      let result = "";
      for (;;) {
        const folded = fold(rest);
        let first: { index: number; length: number; href: string } | undefined;
        for (const pro of proPages) {
          if (linked.has(pro.href)) continue;
          const m = pro.pattern.exec(folded);
          if (m && (!first || m.index < first.index)) first = { index: m.index, length: m[0].length, href: pro.href };
        }
        if (!first) return result + rest;
        linked.add(first.href);
        result += `${rest.slice(0, first.index)}[${rest.slice(first.index, first.index + first.length)}](${first.href})`;
        rest = rest.slice(first.index + first.length);
      }
    };
    for (const match of text.matchAll(INLINE)) {
      const [whole, label, url] = match;
      const index = match.index ?? 0;
      out += plain(text.slice(last, index));
      last = index + whole.length;
      const pro = label && /^https?:\/\/[a-z-]+\.wikipedia\.org\//.test(url) ? proPages.find((p) => p.keys.includes(nameKey(label))) : undefined;
      if (!pro) out += whole;
      else if (linked.has(pro.href)) out += label;
      else {
        linked.add(pro.href);
        out += `[${label}](${pro.href})`;
      }
    }
    return out + plain(text.slice(last));
  };
  const linkBlock = (b: LegalBlock): LegalBlock => (typeof b === "string" ? linkText(b) : { list: b.list.map(linkText) });
  return sections.map((s) => ({ ...s, blocks: s.blocks.map(linkBlock) }));
}

/** Rewrites every `[label](url)` in a post's text to the page it should open from `locale`. */
function localizeLinks(post: BlogPost, locale: Locale): BlogPost {
  const text = (s: string) => s.replace(/\]\((\/[^)]*)\)/g, (_, url: string) => `](${resolveHref(url, locale)})`);
  const block = (b: LegalBlock): LegalBlock => (typeof b === "string" ? text(b) : { list: b.list.map(text) });
  return {
    ...post,
    takeaways: post.takeaways.map(text),
    sections: post.sections.map((s) => ({ ...s, blocks: s.blocks.map(block) })),
  };
}

const MAX_RELATED = 6;

/**
 * One post in one language, ready to render (only real translations, never an English fallback), with links
 * to the newest other posts and the languages it exists in.
 */
export function blogPost(slug: string, locale: Locale): { post: BlogPost; others: PostLink[]; locales: Locale[] } | undefined {
  const post = postsIn(locale).find((p) => p.slug === slug);
  if (!post) return undefined;
  const others = latestPosts(locale, MAX_RELATED, slug);
  return { post: localizeLinks({ ...post, sections: linkPros(post.sections) }, locale), others, locales: postLocales(slug) };
}

import { Link } from "react-router";
import { formatDate, type PostLink } from "~/content/blog";
import { localeInfo } from "~/i18n/config";
import { useI18n } from "~/i18n/use-i18n";
import { cn } from "~/lib/utils";

/** A blog post as a picture card. `lead` puts the picture beside the text on wide screens. */
export function PostCard({ post, lead = false, heading: Heading = "h3" }: { post: PostLink; lead?: boolean; heading?: "h2" | "h3" | "h4" }) {
  const { t, locale } = useI18n();
  const lang = post.lang === locale ? undefined : localeInfo[post.lang].hreflang;
  return (
    <Link
      to={post.href}
      lang={lang}
      hrefLang={lang}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
        lead && "lg:grid lg:grid-cols-[3fr_2fr] lg:items-center",
      )}
    >
      <img
        src={post.hero.src}
        srcSet={post.hero.small && `${post.hero.small} 800w, ${post.hero.src} ${post.hero.width}w`}
        sizes={lead ? "(min-width: 1024px) 690px, 100vw" : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"}
        width={post.hero.width}
        height={post.hero.height}
        alt={post.hero.alt}
        loading={lead ? "eager" : "lazy"}
        fetchPriority={lead ? "high" : undefined}
        decoding="async"
        className={cn("aspect-video w-full object-cover", lead && "lg:h-full")}
      />
      <div className={cn("flex flex-1 flex-col p-5", lead && "sm:p-7 lg:p-9")}>
        <time dateTime={post.published} lang={localeInfo[locale].hreflang} className="text-xs text-muted-foreground">
          {formatDate(post.published, locale)} · {t.blog.readMinutes.replace("{n}", String(post.readMinutes))}
        </time>
        <Heading className={cn("mt-2 font-display font-bold tracking-tight text-pretty group-hover:text-primary", lead ? "text-2xl sm:text-3xl" : "line-clamp-3 text-lg leading-snug")}>
          {post.title}
        </Heading>
        <span className={cn("mt-2 text-muted-foreground", lead ? "leading-relaxed" : "line-clamp-2 text-sm")}>{post.description}</span>
      </div>
    </Link>
  );
}

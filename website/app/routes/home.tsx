import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  Crown,
  HeartPulse,
  LayoutGrid,
  Sparkles,
  Swords,
  Timer,
  WifiOff,
} from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { CtaSection } from "~/components/site/cta-section";
import { cn } from "~/lib/utils";
import { AppStoreReviews } from "~/components/site/app-store-reviews";
import { Discover } from "~/components/site/discover";
import { DrillCard } from "~/components/site/drill-card";
import { Faq, faqJsonLd, JsonLd } from "~/components/site/faq";
import { Squiggle } from "~/components/site/icons";
import { Heatmap, PhoneMockup } from "~/components/site/phone-mockup";
import { ScreenshotGallery } from "~/components/site/screenshot-gallery";
import { SectionHeading } from "~/components/site/section-heading";
import { StoreButtons } from "~/components/site/store-buttons";
import { APP_NAME, appNames, links, SITE_URL } from "~/content/site";
import { latestPosts } from "~/content/blog.server";
import { topProCards } from "~/equipment/store.server";
import { type Locale, localeFromPath, localeInfo, localizePath } from "~/i18n/config";
import { drillSummaries } from "~/i18n/messages.server";
import { appStoreRating, type AppRating } from "~/content/ratings.server";
import { featuredServes } from "~/serves/store.server";
import type { DrillSummary, FeatureIcon } from "~/i18n/types";
import { useI18n } from "~/i18n/use-i18n";
import { rootT } from "~/lib/root-data";
import { authorSchema, publisherSchema } from "~/lib/schema";
import { ogImageUrl, seo } from "~/lib/seo";

export async function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPath(new URL(request.url).pathname);
  return { drills: drillSummaries(locale), serves: featuredServes(locale), rating: await appStoreRating(), pros: topProCards(2), posts: latestPosts(locale, 3) };
}

export const meta: Route.MetaFunction = ({ matches, location }) => {
  const t = rootT(matches);
  const locale = localeFromPath(location.pathname);
  return seo({ title: t.meta.homeTitle, description: t.meta.homeDescription, path: "/", locale });
};

const featureIcons: Record<FeatureIcon, typeof Timer> = {
  sessions: Timer,
  matches: Swords,
  analytics: BarChart3,
  calendar: CalendarDays,
  widgets: LayoutGrid,
  simple: WifiOff,
};

// SoftwareApplication with the store-listing name per language; Google reads operatingSystem,
// applicationCategory, offers and aggregateRating for its app rich result. The offer is the free download
// only: Pro's price varies by country and isn't recorded anywhere authoritative in the repo.
const appJsonLd = (locale: Locale, url: string, description: string, rating: AppRating | null) => ({
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": `${SITE_URL}/#app`,
  name: appNames[locale].name,
  alternateName: [APP_NAME, "TT Tracker"].filter((n) => n !== appNames[locale].name),
  description,
  url,
  inLanguage: localeInfo[locale].hreflang,
  image: `${SITE_URL}/android-chrome-512x512.png`,
  screenshot: ogImageUrl(locale),
  operatingSystem: "iOS, iPadOS, Android",
  applicationCategory: "SportsApplication",
  applicationSubCategory: "HealthApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...(rating && { aggregateRating: { "@type": "AggregateRating", ...rating, bestRating: 5, worstRating: 1 } }),
  downloadUrl: [links.appStore, links.googlePlay],
  installUrl: [links.appStore, links.googlePlay],
  sameAs: [links.appStore, links.googlePlay],
  author: authorSchema,
  publisher: publisherSchema,
});

const siteJsonLd = (locale: Locale, url: string) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: appNames[locale].name,
  url,
  inLanguage: localeInfo[locale].hreflang,
  publisher: publisherSchema,
});

export default function Home({ loaderData }: Route.ComponentProps) {
  const { t, locale } = useI18n();
  return (
    <>
      <JsonLd data={appJsonLd(locale, `${SITE_URL}${localizePath(locale, "/")}`, t.meta.homeDescription, loaderData.rating)} />
      <JsonLd data={siteJsonLd(locale, `${SITE_URL}${localizePath(locale, "/")}`)} />
      <JsonLd data={faqJsonLd(t.faq.items)} />
      <Hero />
      <Discover pros={loaderData.pros} posts={loaderData.posts} />
      <Features />
      <HowItWorks />
      <section className="py-20 sm:py-24">
        <SectionHeading
          eyebrow={t.screenshots.eyebrow}
          title={t.screenshots.title}
          subtitle={t.screenshots.subtitle}
          className="px-4"
        />
        <div className="mt-10">
          <ScreenshotGallery />
        </div>
      </section>
      <DrillsTeaser drills={loaderData.drills} />
      <ServesTeaser serves={loaderData.serves} />
      <Pricing />
      <AppStoreReviews />
      <section id="faq" className="px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <div className="mt-12">
            <Faq items={t.faq.items} />
          </div>
          <AlsoPlay />
        </div>
      </section>
      <CtaSection title={t.cta.homeTitle} subtitle={t.cta.homeSubtitle} />
    </>
  );
}

/** One line under the FAQ pointing to our tracker for the sibling sport; `text` holds a {link} placeholder. */
function AlsoPlay() {
  const { t } = useI18n();
  const [before, after] = t.faq.alsoPlay.text.split("{link}");
  return (
    <p className="mt-8 text-center text-[15px] leading-relaxed text-muted-foreground">
      {before}
      <a href={links.tennisTracker} target="_blank" rel="noopener" className="font-medium text-primary underline-offset-2 hover:underline">
        {t.faq.alsoPlay.link}
      </a>
      {after}
    </p>
  );
}

function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden px-4 pt-28 pb-20 sm:px-6 sm:pt-36">
      <div className="dot-grid absolute inset-0" />
      <div className="hero-glow" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0 text-center lg:text-left">
          <span className="inline-flex animate-fade-up items-center gap-1.5 rounded-full border bg-card/60 px-3 py-1 text-xs font-semibold text-muted-foreground backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            {t.hero.badge}
          </span>
          <h1 className="mt-6 animate-fade-up text-[2.6rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[3.3rem] xl:text-[3.7rem]">
            {t.hero.titleLead}{" "}
            {/* Beside the phone, a long line wraps; a short one stays whole. */}
            <span className={cn("relative text-primary sm:max-lg:whitespace-nowrap", t.hero.titleHighlight.length <= 22 && "xl:whitespace-nowrap")}>
              {t.hero.titleHighlight}
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-technique" />
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-muted-foreground sm:text-xl lg:mx-0">
            {t.hero.subtitleBefore}
            <span className="font-medium text-foreground">{t.hero.subtitleStrong}</span>
            {t.hero.subtitleAfter}
          </p>
          <div className="mt-9 animate-fade-up">
            <StoreButtons placement="hero" className="mx-auto justify-center sm:mx-0 lg:justify-start" />
          </div>
          <ul className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-start">
            {t.hero.trustPoints.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-fade-up [animation-delay:200ms]">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

function Features() {
  const { t } = useI18n();
  return (
    <section id="features" className="bg-surface-low px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.features.eyebrow} title={t.features.title} subtitle={t.features.subtitle} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => {
            const Icon = featureIcons[f.icon];
            return (
              <article
                key={f.title}
                className="flex flex-col rounded-3xl border bg-card p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
                {f.icon === "analytics" && <Heatmap weeks={18} cell="size-2.5" className="mt-5 w-fit" />}
                <ul className="mt-5 space-y-1.5 text-sm">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <HealthComingSoon />
        <SessionTypes />
      </div>
    </section>
  );
}

/** Full width under the grid rather than a seventh card, which would sit alone on its row. */
function HealthComingSoon() {
  const { t } = useI18n();
  const h = t.features.health;
  return (
    <article className="mt-5 grid gap-6 rounded-3xl border border-dashed border-primary/40 bg-card p-7 md:grid-cols-[auto_1fr_auto] md:items-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <HeartPulse className="size-6" />
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-bold tracking-tight">{h.title}</h3>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
            {h.badge}
          </span>
        </div>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{h.body}</p>
      </div>
      <ul className="space-y-1.5 text-sm">
        {h.bullets.map((b) => (
          <li key={b} className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-primary" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

const sessionTypes = [
  ["technique", "bg-technique"],
  ["match", "bg-match"],
  ["tournament", "bg-tournament"],
  ["serve", "bg-serve"],
  ["physical", "bg-physical"],
  ["freeplay", "bg-freeplay"],
  ["other", "bg-other"],
] as const;

function SessionTypes() {
  const { t } = useI18n();
  return (
    <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border bg-card px-6 py-6 sm:flex-row sm:justify-between">
      <p className="font-display font-semibold">{t.features.sessionTypesTitle}</p>
      <ul className="flex flex-wrap justify-center gap-2">
        {sessionTypes.map(([key, color]) => (
          <li key={key} className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium">
            <span className={`size-2.5 rounded-full ${color}`} />
            {t.sessionTypes[key]}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how-it-works" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.steps.eyebrow} title={t.steps.title} />
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {t.steps.items.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border bg-card p-7">
              <span className="font-display text-5xl font-extrabold text-primary/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Free vs Pro. No price: the stores show it in each visitor's currency, so the site never goes stale. */
function Pricing() {
  const { t } = useI18n();
  const p = t.pricing;
  return (
    <section id="pricing" className="bg-surface-low px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border bg-card p-7">
            <h3 className="text-2xl font-bold tracking-tight">{p.freeTitle}</h3>
            <p className="mt-2 text-muted-foreground">{p.freeTagline}</p>
            <ul className="mt-6 space-y-3">
              {p.freeItems.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <StoreButtons placement="pricing" className="mt-auto pt-8" />
          </article>
          <article className="flex flex-col rounded-3xl border-2 border-primary/40 bg-card p-7 shadow-lg shadow-primary/5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
                <Crown className="size-6 text-primary" />
                {p.proTitle}
              </h3>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{p.oneTime}</span>
            </div>
            <p className="mt-2 text-muted-foreground">{p.proTagline}</p>
            <ul className="mt-6 space-y-3">
              {p.proItems.map((item) => (
                <li key={item.title} className="flex gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>
                    <span className="font-semibold">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-sm text-muted-foreground">{p.priceNote}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function DrillsTeaser({ drills }: { drills: DrillSummary[] }) {
  const { t, href } = useI18n();
  return (
    <section className="bg-surface-low px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.drillsTeaser.eyebrow} title={t.drillsTeaser.title} subtitle={t.drillsTeaser.subtitle} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {drills.map((d) => (
            <DrillCard key={d.slug} drill={d} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to={href("/drills")}
            className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary/40"
          >
            {t.drillsTeaser.browseAll} <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServesTeaser({ serves }: { serves: Route.ComponentProps["loaderData"]["serves"] }) {
  const { t, href } = useI18n();
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.servesTeaser.eyebrow} title={t.servesTeaser.title} subtitle={t.servesTeaser.subtitle} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {serves.map((s) => (
            <Link
              key={s.id}
              to={href(`/serves/${s.id}`)}
              className="group flex flex-col rounded-3xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-2xl">🏓</span>
                <span className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={`size-2 rounded-full ${i < s.difficulty ? "bg-primary" : "bg-heat-0"}`} />
                  ))}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{s.name}</h3>
              <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              <ArrowRight className="mt-5 size-4 text-primary transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to={href("/serves")}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
          >
            {t.servesTeaser.cta} <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}

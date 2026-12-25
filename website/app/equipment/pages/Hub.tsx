import { ArrowRight, ArrowLeftRight, Target } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/Hub";
import { BrandLogo, PlayerAvatar, ProductThumb } from "../components/Media";
import { PageHeader } from "../components/Parts";
import { ProCard, UnverifiedNote } from "../components/ProCard";
import { ConfidenceKey, ConfidencePill } from "../components/SetupCell";
import { SiteSearch } from "../components/SiteSearch";
import { approxDateAttr, formatApproxDate } from "../labels";
import { hubPayload } from "../store.server";
import { breadcrumbs, equipmentMeta, SECTION } from "../utils/seo";

export function loader() {
  return hubPayload();
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  equipmentMeta({
    title: `${SECTION}: Blades, Rubbers & Pro Setups`,
    description: `Specs for ${loaderData?.counts.blades ?? 0} blades and ${loaderData?.counts.rubbers ?? 0} rubbers from ${loaderData?.counts.brands ?? 0} brands, side-by-side comparison, pro player setups and guides to carbon, pips and sponge hardness.`,
    path: "/equipment",
    jsonLd: [breadcrumbs([])],
  });

function SectionTitle({ title, text, to, link }: { title: string; text?: string; to?: string; link?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {text && <p className="mt-1 text-muted-foreground">{text}</p>}
      </div>
      {to && (
        <Link to={to} className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-primary hover:underline">
          {link} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

export default function Hub({ loaderData }: Route.ComponentProps) {
  const { counts, brands, topBlades, topRubbers, guides, search, pros, switches } = loaderData;
  const [blade, rubber] = [topBlades[0], topRubbers[0]];
  const picture = (kind: "blades" | "rubbers", item: typeof blade) => <ProductThumb photo={item.photo} fallback={`/equipment/img/${kind}/${item.id}.svg`} className="size-16" small />;
  const icon = "flex size-16 items-center justify-center rounded-xl bg-accent text-accent-foreground";
  const sections = [
    { to: "/equipment/blades", visual: picture("blades", blade), title: "Blades", desc: `${counts.blades} blades, from all-wood to ALC and ZLC.` },
    { to: "/equipment/rubbers", visual: picture("rubbers", rubber), title: "Rubbers", desc: `${counts.rubbers} rubbers: tensor, tacky, hybrid and pips.` },
    { to: "/equipment/compare", visual: <span className={icon}><ArrowLeftRight className="size-7" /></span>, title: "Compare", desc: "Up to four blades or rubbers side by side." },
    { to: "/equipment/pro-match", visual: <span className={icon}><Target className="size-7" /></span>, title: "Pro match", desc: "Find the pro with a setup like yours." },
  ];
  const popular = [
    ...topBlades.slice(0, 3).map((i) => ({ to: `/equipment/blades/${i.id}`, label: i.name })),
    ...topRubbers.slice(0, 3).map((i) => ({ to: `/equipment/rubbers/${i.id}`, label: i.name })),
  ];
  return (
    <div className="space-y-14">
      <div>
        <PageHeader eyebrow="Equipment encyclopedia" title="Table tennis equipment, explained and compared">
          <p>Makers' specs for blades and rubbers, and what {counts.players} professionals play with. Every page shows its sources.</p>
        </PageHeader>
        <div className="mt-7">
          <SiteSearch entries={search} />
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Popular with pros:</span>
            {popular.map((i) => (
              <Link key={i.to} to={i.to} className="rounded-full border bg-card px-3 py-1.5 font-medium hover:border-primary/40 hover:text-primary">
                {i.label}
              </Link>
            ))}
          </p>
        </div>
      </div>

      <section>
        <SectionTitle title="What the pros play with" text="The top four men and women, re-checked every week." to="/equipment/pros" link={`See all ${counts.players} setups`} />
        <ul className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 py-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {pros.map((p) => (
            <li key={p.id} className="w-64 shrink-0 snap-start sm:w-auto">
              <ProCard pro={p} />
            </li>
          ))}
        </ul>
        <UnverifiedNote pros={pros} />
      </section>

      <section aria-label="Browse and compare" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="group flex items-center gap-4 rounded-3xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 lg:flex-col lg:items-start"
          >
            {s.visual}
            <span className="min-w-0">
              <span className="block font-display text-lg font-bold tracking-tight group-hover:text-primary">{s.title}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{s.desc}</span>
            </span>
          </Link>
        ))}
      </section>

      <section>
        <SectionTitle title="Latest equipment changes" text="The newest switch of each player that is still in their setup. Dates are as exact as the source." />
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {switches.map((s) => (
            <li key={`${s.player.id}-${s.slot}-${s.date}-${s.to}`}>
              <Link to={`/equipment/pros/${s.player.id}`} className="group flex h-full items-center gap-3 rounded-2xl border bg-card p-3 pe-4 transition-colors hover:border-primary/40">
                <PlayerAvatar photo={s.player.photo} name="" country={s.player.country} className="size-12" small />
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block font-semibold group-hover:text-primary">{s.player.name}</span>
                  <span className="block text-muted-foreground">
                    New {s.slot}: <span className="font-medium text-foreground">{s.to}</span>
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    <time dateTime={approxDateAttr(s.date, s.precision)}>{formatApproxDate(s.date, s.precision)}</time>
                    {s.from !== "Unknown" && ` · before: ${s.from}`} <ConfidencePill confidence={s.confidence} />
                  </span>
                </span>
                {s.toItem && <ProductThumb photo={s.toItem.photo} fallback={s.toItem.illustration} className="size-12" small />}
              </Link>
            </li>
          ))}
        </ul>
        <ConfidenceKey levels={switches.map((s) => s.confidence)} className="mt-3 text-xs leading-relaxed text-muted-foreground" />
      </section>

      {(topBlades.length > 0 || topRubbers.length > 0) && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { title: "Blades the pros use most", items: topBlades, base: "/equipment/blades" },
            { title: "Rubbers the pros use most", items: topRubbers, base: "/equipment/rubbers" },
          ].map((g) => (
            <div key={g.title} className="rounded-3xl border bg-card p-6">
              <h2 className="text-lg font-bold">{g.title}</h2>
              <ol className="mt-3 space-y-2 text-sm">
                {g.items.map((i, n) => (
                  <li key={i.id} className="flex items-center gap-3">
                    <span className="w-4 font-display font-extrabold text-primary">{n + 1}</span>
                    <ProductThumb photo={i.photo} fallback={`/equipment/img/${g.base.split("/").pop()}/${i.id}.svg`} className="size-10" small />
                    <BrandLogo logo={i.brandLogo} name={i.brandName} className="h-5" />
                    <Link to={`${g.base}/${i.id}`} className="min-w-0 flex-1 hover:text-primary hover:underline">
                      {i.brandLogo ? "" : `${i.brandName} `}
                      {i.name}
                    </Link>
                    <span className="text-muted-foreground">
                      {i.count} pro{i.count > 1 ? "s" : ""}
                    </span>
                  </li>
                ))}
              </ol>
              <Link to="/equipment/pros" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
                See every pro setup →
              </Link>
            </div>
          ))}
        </section>
      )}

      {guides.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Guides</h2>
          <p className="mt-1 text-muted-foreground">How blades and rubbers are built, and what the numbers mean.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Link key={g.slug} to={`/equipment/guides/${g.slug}`} className="rounded-3xl border bg-card p-5 transition-colors hover:border-primary/40">
                <h3 className="font-bold tracking-tight">{g.title}</h3>
                <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{g.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="brands" className="scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight">Brands</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((b) => (
            <li key={b.id} className="rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40">
              <Link to={`/equipment/brands/${b.id}`} className="group block">
                <span className="flex h-10 items-center">
                  {b.logo ? <BrandLogo logo={b.logo} name={b.name} className="h-9 px-2" /> : <span className="font-bold">{b.name}</span>}
                </span>
                <span className="mt-2 block text-sm font-semibold group-hover:text-primary">
                  {b.name} <span className="font-normal text-muted-foreground">· {b.country}</span>
                </span>
              </Link>
              <p className="mt-2 flex gap-3 text-sm">
                {b.blades > 0 && (
                  <Link to={`/equipment/blades?brand=${b.id}`} className="text-primary hover:underline">
                    {b.blades} blades
                  </Link>
                )}
                {b.rubbers > 0 && (
                  <Link to={`/equipment/rubbers?brand=${b.id}`} className="text-primary hover:underline">
                    {b.rubbers} rubbers
                  </Link>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
        We take specs from the makers' own published data. Ratings stay on each brand's own scale, and sponge hardness stays on
        the scale the maker uses, because neither converts exactly. If a maker does not publish a value, you see “—”, not a guess.
      </p>
    </div>
  );
}

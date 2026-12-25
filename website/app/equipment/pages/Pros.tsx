import { ChevronDown, Search, X } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/Pros";
import { BrandLogo, PlayerAvatar, ProductThumb } from "../components/Media";
import { PageHeader } from "../components/Parts";
import { ConfidencePill, SetupCell, setupLabel } from "../components/SetupCell";
import { confidenceLabels, flag, formatDate } from "../labels";
import type { Confidence } from "../models";
import { type PlayerRow, prosPayload } from "../store.server";
import { absolute, breadcrumbs, equipmentMeta } from "../utils/seo";
import { cn } from "~/lib/utils";
import { countryNames, searchText } from "~/players/models";
import { useMounted } from "~/serves/hooks/useMounted";
import { useFilterParams } from "~/lib/use-filter-params";

export function loader() {
  return prosPayload();
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  equipmentMeta({
    title: "Pro Table Tennis Players' Blades and Rubbers",
    description: `What blades and rubbers the world's top table tennis players use: ${loaderData?.rows.length ?? 0} pros' setups with sources and dates, updated weekly.`,
    path: "/equipment/pros",
    jsonLd: [
      breadcrumbs([{ name: "Pro setups", path: "/equipment/pros" }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Pro table tennis player setups",
        itemListElement: (loaderData?.rows ?? []).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: absolute(`/equipment/pros/${p.id}`) })),
      },
    ],
  });

function latestCheck(rows: PlayerRow[]): string | null {
  return rows.reduce<string | null>((max, r) => (!max || r.lastVerified > max ? r.lastVerified : max), null);
}

function PlayerLine({ p }: { p: PlayerRow }) {
  return (
    <div className="flex items-center gap-3">
      <PlayerAvatar photo={p.photo} name={p.name} country={p.country} className="size-11" small />
      <div>
        <Link to={`/equipment/pros/${p.id}`} className="font-semibold hover:text-primary hover:underline">
          <span aria-hidden="true">{flag(p.country)} </span>
          {p.name}
        </Link>
        <p className="text-xs text-muted-foreground">
          {p.country}
          {p.hand ? ` · ${p.hand}-handed` : ""}
          {p.grip ? ` · ${p.grip}` : ""}
        </p>
      </div>
    </div>
  );
}

const slotNames = [
  ["blade", "Blade"],
  ["forehand", "Forehand"],
  ["backhand", "Backhand"],
] as const;

function SetupTable({ id, rows, title }: { id: string; rows: PlayerRow[]; title: string }) {
  if (!rows.length) return null;
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {/* Phones get one card per player; the table needs more width than they have. */}
      <ol className="mt-4 space-y-3 md:hidden">
        {rows.map((p) => (
          <li key={p.id} className="rounded-3xl border bg-card p-4">
            <div className="flex items-center gap-3">
              <span className="w-7 font-display text-lg font-extrabold text-primary">{p.ranking?.position ?? "—"}</span>
              <PlayerLine p={p} />
            </div>
            <dl className="mt-3 space-y-2.5 border-t pt-3 text-sm">
              {slotNames.map(([slot, label]) => (
                <div key={slot} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-2">
                  <dt className="pt-0.5 text-xs text-muted-foreground">{label}</dt>
                  <dd>
                    <SetupCell item={p.setup[slot]} slot={slot} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
      <div className="mt-4 hidden overflow-x-auto rounded-3xl border bg-card md:block">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b text-start text-muted-foreground">
              <th className="w-14 p-3 text-start font-medium">Rank</th>
              <th className="p-3 text-start font-medium">Player</th>
              <th className="p-3 text-start font-medium">Blade</th>
              <th className="p-3 text-start font-medium">Forehand</th>
              <th className="p-3 text-start font-medium">Backhand</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((p) => (
              <tr key={p.id} className="align-top">
                <td className="p-3 font-display text-lg font-extrabold text-primary">{p.ranking?.position ?? "—"}</td>
                <td className="p-3">
                  <PlayerLine p={p} />
                </td>
                <td className="p-3">
                  <SetupCell item={p.setup.blade} slot="blade" />
                </td>
                <td className="p-3">
                  <SetupCell item={p.setup.forehand} slot="forehand" />
                </td>
                <td className="p-3">
                  <SetupCell item={p.setup.backhand} slot="backhand" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type Share = Route.ComponentProps["loaderData"]["brandShare"]["blades"];

/** One bar per brand; bars share a scale within the chart so lengths compare directly. */
function BrandShare({ title, unit, share }: { title: string; unit: string; share: Share }) {
  const max = Math.max(...share.rows.map((r) => r.count), 1);
  return (
    <div className="rounded-3xl border bg-card p-5">
      <h3 className="font-bold">{title}</h3>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Out of {share.total} {unit}
        {share.unresolved > 0 ? `; ${share.unresolved} are custom, unconfirmed or not in our catalogue` : ""}.
      </p>
      <ul className="mt-4 space-y-2">
        {share.rows.map((r) => (
          <li key={r.id} className="grid grid-cols-[6.5rem_minmax(0,1fr)_2rem] items-center gap-3 text-sm">
            <Link to={`/equipment/brands/${r.id}`} className="flex h-6 items-center hover:opacity-80" title={r.name}>
              {r.logo ? <BrandLogo logo={r.logo} name={r.name} className="h-6" /> : <span className="font-medium">{r.name}</span>}
            </Link>
            <span className="h-3 rounded-e bg-[#2a78d6] dark:bg-[#3987e5]" style={{ width: `${(r.count / max) * 100}%` }} title={`${r.name}: ${r.count}`} />
            <span className="text-end font-semibold tabular-nums">{r.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const groups = [
  { value: "all", label: "All" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "notable", label: "Other notable" },
];

const searchable = (p: PlayerRow) =>
  searchText([p.name, p.country, countryNames[p.country] ?? "", ...Object.values(p.setup).map(setupLabel)].join(" "));

export default function Pros({ loaderData }: Route.ComponentProps) {
  const { rows, topBlades, topRubbers, brandShare } = loaderData;
  const { params, set, clear } = useFilterParams();
  // Prerendered HTML has no query string, so the URL filters apply after hydration.
  const mounted = useMounted();
  const query = mounted ? (params.get("q") ?? "") : "";
  const group = (mounted && groups.find((g) => g.value === params.get("show"))?.value) || "all";
  const terms = searchText(query).split(/\s+/).filter(Boolean);
  const ranked = rows.filter((r) => r.ranking);
  const found = rows.filter((r) => terms.every((t) => searchable(r).includes(t)));
  const visible = (value: string, match: (r: PlayerRow) => boolean) => (group === "all" || group === value ? found.filter(match) : []);
  const men = visible("men", (r) => !!r.ranking && r.gender === "men");
  const women = visible("women", (r) => !!r.ranking && r.gender === "women");
  const notable = visible("notable", (r) => !r.ranking);
  const shown = men.length + women.length + notable.length;
  const rankingDate = ranked[0]?.ranking?.date;
  const checked = latestCheck(rows);
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Equipment encyclopedia" title="What the pros play with">
        <p>
          Blades and rubbers of the world's top-ranked men and women, each with the source it comes from and the date it was
          reported. Rankings and setups are re-checked every week.
        </p>
        {(checked || rankingDate) && (
          <p className="mt-2 text-sm">
            {checked && `Last checked ${formatDate(checked)}. `}
            {rankingDate && `Ranks from the ITTF/WTT world ranking of ${formatDate(rankingDate)}.`}
          </p>
        )}
      </PageHeader>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search by player, country, blade or rubber"
            placeholder="Player, country, blade or rubber"
            value={query}
            onChange={(e) => set("q", e.target.value)}
            className="h-12 w-full rounded-full border bg-card ps-12 pe-11 text-base placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/50 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => set("q", "")} className="absolute end-1.5 top-1.5 flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-secondary">
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
        <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <button
              key={g.value}
              type="button"
              aria-pressed={group === g.value}
              onClick={() => set("show", g.value === "all" ? "" : g.value)}
              className="cursor-pointer rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {g.label}
            </button>
          ))}
          <a href="#trends" className="rounded-full px-3 py-2 text-sm font-semibold text-primary hover:underline">
            Trends
          </a>
        </div>
      </div>
      <p role="status" className={cn("text-sm text-muted-foreground", !query && "sr-only")}>
        {shown} {shown === 1 ? "player" : "players"} found
      </p>

      <details className="group rounded-3xl border bg-card px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          What “confirmed”, “reported” and “unverified” mean
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-3 space-y-1.5">
          {(Object.keys(confidenceLabels) as Confidence[]).map((c) => (
            <li key={c} className="flex flex-wrap items-center gap-x-2">
              <ConfidencePill confidence={c} /> {confidenceLabels[c].description}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          Top players often use versions you can't buy: national-team or "provincial" rubbers, custom-made or relabelled
          blades. These are marked under the item name, and the link goes to the closest retail product, which may play
          differently.
        </p>
      </details>

      <SetupTable id="men" rows={men} title="Men's top players" />
      <SetupTable id="women" rows={women} title="Women's top players" />
      <SetupTable id="notable" rows={notable} title="Other notable players" />
      {shown === 0 && (
        <div className="rounded-3xl border border-dashed p-10 text-center">
          <h2 className="text-xl font-bold">No setups found</h2>
          <p className="mt-2 text-muted-foreground">Try a shorter name, or a blade or rubber such as “Viscaria”.</p>
          <button type="button" onClick={clear} className="mt-5 cursor-pointer rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
            Show all players
          </button>
        </div>
      )}

      <div id="trends" className="scroll-mt-24 space-y-4 pt-4">
        <h2 className="text-2xl font-bold tracking-tight">Trends among tracked pros</h2>
      {(topBlades.length > 0 || topRubbers.length > 0) && (
        <section className="grid gap-4 sm:grid-cols-2">
          {[
            { title: "Most-used blades", items: topBlades, base: "/equipment/blades" },
            { title: "Most-used rubbers", items: topRubbers, base: "/equipment/rubbers" },
          ].map((g) => (
            <div key={g.title} className="rounded-3xl border bg-card p-5">
              <h3 className="font-bold">{g.title}</h3>
              <ol className="mt-3 space-y-2 text-sm">
                {g.items.map((i) => (
                  <li key={i.id} className="flex items-center gap-3">
                    <ProductThumb photo={i.photo} fallback={`/equipment/img/${g.base.split("/").pop()}/${i.id}.svg`} className="size-10" small />
                    <BrandLogo logo={i.brandLogo} name={i.brandName} className="h-5" />
                    <Link to={`${g.base}/${i.id}`} className="flex-1 hover:text-primary hover:underline">
                      {i.brandLogo ? "" : `${i.brandName} `}
                      {i.name}
                    </Link>
                    <span className="text-muted-foreground">{i.count}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        <BrandShare title="Blade brands" unit="blades" share={brandShare.blades} />
        <BrandShare title="Rubber brands" unit="rubbers (forehand and backhand)" share={brandShare.rubbers} />
      </section>
      </div>
    </div>
  );
}

import { CirclePlay } from "lucide-react";
import { data, Link } from "react-router";
import type { Route } from "./+types/head-to-head-pair";
import { CtaSection } from "~/components/site/cta-section";
import { formatDate } from "~/content/blog";
import { PlayerAvatar } from "~/equipment/components/Media";
import { flag } from "~/equipment/labels";
import type { PageHandle } from "~/i18n/config";
import { seo } from "~/lib/seo";
import { cn } from "~/lib/utils";
import { wttEventUrl } from "~/players/competition";
import { pairPayload } from "~/players/head-to-head.server";
import { countryNames } from "~/players/models";
import { breadcrumbList } from "~/serves/utils/seo";

export const handle: PageHandle = { locales: ["en"] };

export function loader({ params }: Route.LoaderArgs) {
  const payload = pairPayload(params.pair);
  if (!payload) throw data("Head-to-head not found", { status: 404 });
  return payload;
}

type Data = Route.ComponentProps["loaderData"];

function summary({ players: [a, b], matches }: Pick<Data, "players" | "matches">) {
  const n = matches.length;
  const meetings = `${n} recorded singles ${n === 1 ? "meeting" : "meetings"}`;
  if (a.wins === b.wins) return `${a.name} and ${b.name} are level at ${a.wins}–${b.wins} after ${meetings}.`;
  const [leader, other] = a.wins > b.wins ? [a, b] : [b, a];
  return `${leader.name} leads ${other.name} ${leader.wins}–${other.wins} after ${meetings}.`;
}

export const meta: Route.MetaFunction = ({ data: page }) => {
  if (!page) return [];
  const [a, b] = page.players;
  const path = `/players/head-to-head/${page.slug}`;
  return [
    ...seo({
      title: `${a.name} vs ${b.name}: Head-to-Head Record`,
      description: `${summary(page)} See each match score, the last results and both players' equipment.`,
      path, locale: "en", localized: false,
    }),
    ...(page.indexed ? [] : [{ name: "robots", content: "noindex, follow" }]),
    { "script:ld+json": breadcrumbList("en", "Home", [
      { name: "Player profiles", path: "/players" }, { name: "Head-to-head", path: "/players/head-to-head" }, { name: `${a.name} vs ${b.name}`, path },
    ]) },
  ];
};

export default function HeadToHeadPair({ loaderData: page }: Route.ComponentProps) {
  const { players, matches, streak, related, earliest, latest, rankingDate } = page;
  const [a, b] = players;
  const streakName = players.find((p) => p.id === streak.id)!.name;
  const stats = [
    { label: "Matches won", values: [a.wins, b.wins] },
    { label: "Games won", values: [a.games, b.games] },
    { label: "Points won", values: [a.points, b.points] },
    ...(a.deciders + b.deciders > 0 ? [{ label: "Deciding games won", values: [a.deciders, b.deciders] }] : []),
  ];
  return (
    <div lang="en">
      <article className="mx-auto max-w-4xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/players" className="hover:text-foreground">Player profiles</Link> /{" "}
          <Link to={`/players/head-to-head${page.division === "women" ? "?tour=women" : ""}`} className="hover:text-foreground">Head-to-head</Link>
        </nav>

        <header className="mt-5 rounded-3xl bg-brand-navy px-4 py-8 text-center text-white sm:px-10 sm:py-10">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-balance sm:text-4xl">{a.name} vs {b.name}</h1>
          <div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">
            {[a, b].map((p, i) => (
              <Link key={p.id} to={`/players/${p.id}`} className={cn("group flex flex-col items-center gap-3", i === 1 && "order-last")}>
                <PlayerAvatar photo={p.photo} name={p.name} country={p.country} className="size-24 ring-4 ring-white/15 group-hover:ring-white/40 sm:size-36" />
                <span className="text-sm text-blue-100">
                  <span className="block font-semibold text-white underline-offset-4 group-hover:underline">World No. {p.rank}</span>
                  <span aria-hidden="true">{flag(p.country)} </span>{countryNames[p.country]}
                </span>
              </Link>
            ))}
            <p className="font-display text-5xl font-extrabold tabular-nums sm:text-7xl">
              <span className="sr-only">Matches won: </span>{a.wins}–{b.wins}
            </p>
          </div>
          <p className="mt-6 text-xs text-blue-100">World ranking of {formatDate(rankingDate)}</p>
        </header>

        <p className="mt-6 text-lg leading-relaxed">
          {summary(page)}{" "}
          {matches.length > 1 && (streak.length > 1 ? `${streakName} won the last ${streak.length}.` : `${streakName} won the last match.`)}
        </p>

        <section aria-label="Totals" className="mt-6 space-y-4 rounded-3xl border bg-card p-5 sm:p-7">
          {stats.map(({ label, values: [x, y] }) => (
            <div key={label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-lg font-bold tabular-nums"><span className="sr-only">{a.name}: </span>{x}</span>
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="font-display text-lg font-bold tabular-nums"><span className="sr-only">{b.name}: </span>{y}</span>
              </div>
              <div aria-hidden="true" className="mt-1.5 flex h-2 gap-0.5 overflow-hidden rounded-full">
                <span className="bg-primary" style={{ width: `${(x / (x + y)) * 100}%` }} />
                <span className="flex-1 bg-tertiary/50" />
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="matches-heading" className="mt-12">
          <h2 id="matches-heading" className="text-2xl font-bold tracking-tight">All meetings</h2>
          <ol className="mt-5 space-y-3">
            {matches.map((m) => {
              const winner = players.find((p) => p.id === m.won)!;
              const [won, lost] = m.won === a.id ? m.score : [m.score[1], m.score[0]];
              return (
                <li key={m.key} className="grid gap-x-6 gap-y-2 rounded-2xl border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      <time dateTime={m.date}>{formatDate(m.date)}</time> · {m.round}{m.team && " · Team match"}
                    </p>
                    <a href={wttEventUrl(m.event)} target="_blank" rel="noopener noreferrer" className="mt-0.5 block text-sm font-medium hover:text-primary hover:underline">{m.event.name}</a>
                    {m.replay && <a href={m.replay} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"><CirclePlay aria-hidden="true" className="size-4" />Watch</a>}
                  </div>
                  <div className="sm:text-end">
                    <p className="font-semibold">{winner.name} <span className="tabular-nums">{won}–{lost}</span></p>
                    <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">{m.games.map((g) => (m.won === a.id ? g : [g[1], g[0]]).join("–")).join(", ")}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="gear-heading" className="mt-12">
          <h2 id="gear-heading" className="text-2xl font-bold tracking-tight">Equipment, side by side</h2>
          <div className="mt-5 overflow-hidden rounded-3xl border bg-card">
            <table className="w-full table-fixed text-sm">
              <thead>
                <tr className="border-b">
                  {players.map((p) => (
                    <th key={p.id} scope="col" className="p-4 text-start">
                      <Link to={`/equipment/pros/${p.id}`} className="font-semibold text-primary hover:underline">{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {a.items.map((item, i) => (
                  <tr key={item.slot} className="align-top">
                    {players.map((p) => (
                      <td key={p.id} className="p-4">
                        <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                          <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
                            {p.items[i].image && <img src={p.items[i].image} alt="" width={56} height={56} loading="lazy" className="size-full object-contain p-0.5" />}
                          </span>
                          <span>
                            <span className="block text-xs text-muted-foreground capitalize">{item.slot}</span>
                            <span className="font-medium">{p.items[i].label}</span>
                          </span>
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">The setup pages show the source and date of each item.</p>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-12">
            <h2 id="related-heading" className="text-2xl font-bold tracking-tight">More rivalries</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/players/head-to-head/${r.slug}`} className="flex items-center justify-between gap-4 rounded-2xl border bg-card px-4 py-3 text-sm font-medium hover:border-primary/40 hover:text-primary">
                    {r.names[0]} vs {r.names[1]} <span className="font-display font-bold tabular-nums">{r.wins[0]}–{r.wins[1]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          This record counts individual and team singles in the official World Table Tennis results archive from {formatDate(earliest)} to {formatDate(latest)}.
          Matches outside that archive are not included.
        </p>
      </article>
      <CtaSection title="Track your own rivalries" subtitle="Log matches game by game against saved opponents, and see how your record develops." />
    </div>
  );
}

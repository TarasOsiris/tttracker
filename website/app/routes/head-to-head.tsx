import { Link } from "react-router";
import type { Route } from "./+types/head-to-head";
import { formatDate } from "~/content/blog";
import { PlayerAvatar } from "~/equipment/components/Media";
import type { PageHandle } from "~/i18n/config";
import { seo } from "~/lib/seo";
import { useFilterParams } from "~/lib/use-filter-params";
import { cn } from "~/lib/utils";
import { headToHeadPayload, type H2HPlayer } from "~/players/head-to-head.server";
import { type H2HPair, total } from "~/players/pairs";
import { useMounted } from "~/serves/hooks/useMounted";
import { breadcrumbList } from "~/serves/utils/seo";

export const handle: PageHandle = { locales: ["en"] };
export const loader = () => headToHeadPayload();
export const shouldRevalidate = () => false;

export const meta: Route.MetaFunction = () => [
  ...seo({
    title: "Table Tennis Head-to-Head Records: Top 10 Men and Women",
    description: "Who beats whom in the top 10? Singles head-to-head records between the world's best table tennis players, with each match score.",
    path: "/players/head-to-head", locale: "en", localized: false,
  }),
  { "script:ld+json": breadcrumbList("en", "Home", [{ name: "Player profiles", path: "/players" }, { name: "Head-to-head", path: "/players/head-to-head" }]) },
];

/** Close first, then the longer history. */
const byCloseness = (a: H2HPair, b: H2HPair) => Math.abs(a.wins[0] - a.wins[1]) - Math.abs(b.wins[0] - b.wins[1]) || total(b) - total(a);
const RIVALRY_MIN = 6;

function RivalryCard({ pair, players }: { pair: H2HPair; players: Map<string, H2HPlayer> }) {
  const [a, b] = [players.get(pair.a)!, players.get(pair.b)!];
  return (
    <Link to={`/players/head-to-head/${pair.slug}`} className="group block h-full rounded-3xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <span className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
        {[a, b].map((p, i) => (
          <span key={p.id} className={cn("flex min-w-0 flex-col items-center gap-2", i === 1 && "order-last")}>
            <PlayerAvatar photo={p.photo} name="" country={p.country} className="size-16" small />
            <span className="text-sm leading-tight font-semibold">{p.name}</span>
          </span>
        ))}
        <span className="font-display text-2xl font-extrabold tabular-nums group-hover:text-primary">{pair.wins[0]}–{pair.wins[1]}</span>
      </span>
      <span className="mt-3 block text-center text-xs text-muted-foreground">{total(pair)} meetings</span>
    </Link>
  );
}

/** Rows against columns. The colour says who leads, and the numbers say it too. */
function Matrix({ players, pairs, label }: { players: H2HPlayer[]; pairs: H2HPair[]; label: string }) {
  const record = (row: string, column: string) => {
    const pair = pairs.find((p) => (p.a === row && p.b === column) || (p.a === column && p.b === row));
    if (!pair) return null;
    const [won, lost] = pair.a === row ? pair.wins : [pair.wins[1], pair.wins[0]];
    return { slug: pair.slug, won, lost };
  };
  return (
    <div className="relative overflow-x-auto rounded-3xl border bg-card" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full min-w-[56rem] table-fixed border-separate border-spacing-1 p-2 text-sm">
        <caption className="sr-only">{label}. Each cell shows the wins and losses of the player in the row.</caption>
        <thead>
          <tr>
            <th scope="col" className="sticky start-0 z-10 w-32 bg-card p-2 text-start text-xs font-medium text-muted-foreground sm:w-48">Wins–losses of</th>
            {players.map((p) => (
              <th key={p.id} scope="col" className="p-1 align-bottom text-xs leading-tight font-medium">
                <Link to={`/players/${p.id}`} className="flex flex-col items-center gap-1 hover:text-primary">
                  <PlayerAvatar photo={p.photo} name="" country={p.country} className="size-9" small />
                  <span className="text-[11px]">{p.name}</span>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {players.map((row) => (
            <tr key={row.id}>
              <th scope="row" className="sticky start-0 z-10 bg-card p-1.5 text-start font-semibold">
                <Link to={`/players/${row.id}`} className="flex items-center gap-2 leading-tight hover:text-primary">
                  <span className="w-5 shrink-0 text-xs text-muted-foreground">{row.rank}</span>
                  <PlayerAvatar photo={row.photo} name="" country={row.country} className="hidden size-8 sm:block" small />
                  {row.name}
                </Link>
              </th>
              {players.map((column) => {
                if (row.id === column.id) return <td key={column.id} aria-label="Same player" className="rounded-lg bg-secondary/60" />;
                const r = record(row.id, column.id);
                if (!r) return <td key={column.id} className="rounded-lg text-center text-muted-foreground"><span aria-hidden="true">–</span><span className="sr-only">No meetings</span></td>;
                return (
                  <td key={column.id} className="p-0">
                    <Link
                      to={`/players/head-to-head/${r.slug}`}
                      aria-label={`${row.name} against ${column.name}: ${r.won} won, ${r.lost} lost`}
                      className={cn(
                        "flex h-11 items-center justify-center rounded-lg font-semibold tabular-nums ring-primary hover:ring-2",
                        r.won > r.lost ? "bg-accent text-accent-foreground" : "bg-secondary/40 text-muted-foreground",
                        r.won === r.lost && "text-foreground",
                      )}
                    >
                      {r.won}–{r.lost}
                    </Link>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HeadToHead({ loaderData: { divisions, earliest, latest, rankingDate } }: Route.ComponentProps) {
  const { params, set } = useFilterParams();
  const mounted = useMounted();
  const tour = mounted && params.get("tour") === "women" ? "women" : "men";
  const { players, pairs } = divisions.find((d) => d.division === tour)!;
  const byId = new Map(players.map((p) => [p.id, p]));
  const rivalries = pairs.filter((p) => total(p) >= RIVALRY_MIN).sort(byCloseness).slice(0, 4);
  return (
    <div lang="en" className="px-4 pt-24 pb-20 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/players" className="hover:text-foreground">Player profiles</Link> / Head-to-head
        </nav>
        <header className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">Who beats whom in the top 10</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Singles records between the world's best players. Choose a score to see each match.</p>
          </div>
          <div role="group" aria-label="Singles division" className="flex gap-1 rounded-full border bg-card p-1">
            {(["men", "women"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={tour === d}
                onClick={() => set("tour", d === "women" ? d : "")}
                className="cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {d === "men" ? "Men" : "Women"}
              </button>
            ))}
          </div>
        </header>

        <section aria-labelledby="matrix-heading" className="mt-10">
          <h2 id="matrix-heading" className="text-2xl font-bold tracking-tight">{tour === "men" ? "Men's" : "Women's"} top 10</h2>
          <p className="mt-1 mb-4 text-muted-foreground">Read across a row. A blue cell means that this player leads.</p>
          <Matrix players={players} pairs={pairs} label={`${tour === "men" ? "Men's" : "Women's"} top 10 head-to-head records`} />
        </section>

        <section aria-labelledby="rivalries-heading" className="mt-14">
          <h2 id="rivalries-heading" className="text-2xl font-bold tracking-tight">Closest rivalries</h2>
          <p className="mt-1 text-muted-foreground">The most even records with at least {RIVALRY_MIN} meetings.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rivalries.map((p) => (
              <li key={p.slug}>
                <RivalryCard pair={p} players={byId} />
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Records count individual and team singles in the official World Table Tennis results archive from {formatDate(earliest)} to {formatDate(latest)}.
          Matches outside that archive are not included. Players are the ITTF top 10 of {formatDate(rankingDate)}.
        </p>
      </div>
    </div>
  );
}

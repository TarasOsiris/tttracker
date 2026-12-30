import { ArrowLeft, ArrowRight } from "lucide-react";
import { data, Link } from "react-router";
import type { Route } from "./+types/PlayerDetail";
import { Credit, ProductThumb } from "../components/Media";
import { ProCard, UnverifiedNote } from "../components/ProCard";
import { ConfidenceKey, ConfidencePill, isKnown, SetupCell, setupLabel } from "../components/SetupCell";
import { approxDateAttr, flag, formatApproxDate, formatDate } from "../labels";
import type { SetupSlot } from "../models";
import { type ItemVisual, type ResolvedSetupChange, playerPayload } from "../store.server";
import { PostCard } from "~/components/site/post-card";
import { postsAbout } from "~/content/blog.server";
import { cn } from "~/lib/utils";
import { countryNames } from "~/players/models";
import { profileIds } from "~/players/rankings";
import { absolute, breadcrumbs, equipmentMeta } from "../utils/seo";

export function loader({ params }: Route.LoaderArgs) {
  const payload = playerPayload(params.playerId);
  if (!payload) throw data("Player not found", { status: 404 });
  return { ...payload, news: postsAbout(params.playerId) };
}

const slots = [
  { slot: "blade", label: "Blade" },
  { slot: "forehand", label: "Forehand rubber" },
  { slot: "backhand", label: "Backhand rubber" },
] as const;

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [];
  const { player, setup } = loaderData;
  const path = `/equipment/pros/${player.id}`;
  return equipmentMeta({
    title: `${player.name} Equipment ${player.lastVerified.slice(0, 4)}: Blade and Rubbers`,
    description: `${player.name}'s table tennis setup: ${slots
      .filter(({ slot }) => isKnown(setup[slot]))
      .map(({ slot, label }) => `${setupLabel(setup[slot])} (${label.toLowerCase()})`)
      .join(", ") || "what is publicly known"}, with sources and dates.`,
    path,
    image: player.photo && { ...player.photo, alt: player.name },
    jsonLd: [
      breadcrumbs([
        { name: "Pro setups", path: "/equipment/pros" },
        { name: player.name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: absolute(path),
        mainEntity: {
          "@type": "Person",
          name: player.name,
          nationality: { "@type": "Country", name: player.country },
          jobTitle: "Table tennis player",
          ...(player.photo ? { image: absolute(player.photo.src) } : {}),
        },
      },
    ],
  });
};

const slotNames: Record<SetupSlot, string> = { blade: "Blade", forehand: "Forehand", backhand: "Backhand" };

/** The product picture, linked to its catalog page; a neutral placeholder keeps rows aligned for off-catalog items. */
function ItemPicture({ visual, name }: { visual: ItemVisual | null; name: string }) {
  const box = "h-16 w-14";
  if (!visual) return <span aria-hidden="true" className={cn("shrink-0 rounded-xl border border-dashed bg-secondary/40", box)} />;
  return (
    <Link to={visual.href} tabIndex={-1} aria-hidden="true" title={name} className="shrink-0">
      <ProductThumb photo={visual.photo} fallback={visual.illustration} className={box} small />
    </Link>
  );
}

function HistoryItem({ name, visual }: { name: string; visual: ItemVisual | null }) {
  const label = setupLabel({ brandName: visual?.brandName ?? null, name });
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <ItemPicture visual={visual} name={label} />
      {visual ? (
        <Link to={visual.href} className="min-w-0 font-medium text-foreground hover:text-primary hover:underline">
          {label}
        </Link>
      ) : (
        <span className="min-w-0 font-medium">{label}</span>
      )}
    </div>
  );
}

function HistoryEntry({ change }: { change: ResolvedSetupChange }) {
  return (
    <li className="relative pl-6">
      <span aria-hidden="true" className="absolute top-2 left-0 size-3 rounded-full border-2 border-primary bg-background" />
      <p className="text-sm">
        <time dateTime={approxDateAttr(change.date, change.precision)} className="font-semibold">
          {formatApproxDate(change.date, change.precision)}
        </time>
        <span className="text-muted-foreground"> · {slotNames[change.slot]}</span>
      </p>
      <div className="mt-2 rounded-2xl border bg-card p-3">
        <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
          <HistoryItem name={change.from} visual={change.fromItem} />
          <span className="self-start pl-5 text-muted-foreground sm:self-auto sm:pl-0">
            <span aria-hidden="true" className="inline-block rotate-90 sm:rotate-0">→</span>
            <span className="sr-only">replaced by</span>
          </span>
          <HistoryItem name={change.to} visual={change.toItem} />
        </div>
        {change.note && <p className="mt-2 text-sm text-muted-foreground">{change.note}</p>}
        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
          <ConfidencePill confidence={change.confidence} />
          <span>Source:</span>
          <a href={change.source.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            {change.source.label}
          </a>
        </p>
      </div>
    </li>
  );
}

type Data = Route.ComponentProps["loaderData"];

/** The setup in one sentence. Slots nobody has confirmed are left out, and the verb follows the weakest confidence label. */
function setupSentence(name: string, setup: Data["setup"]): string | null {
  const known = slots.filter(({ slot }) => isKnown(setup[slot]));
  if (!known.length) return null;
  const bladeLabel = setupLabel(setup.blade);
  // Some custom blades already have the word in their name.
  const blade = `the ${bladeLabel}${/\bblade$/i.test(bladeLabel) ? "" : " blade"}`;
  const sameRubber = setup.forehand.name === setup.backhand.name && known.length === 3;
  const parts = sameRubber
    ? [blade, `${setupLabel(setup.forehand)} rubber on both sides`]
    : known.map(({ slot }) => (slot === "blade" ? blade : `${setupLabel(setup[slot])} on the ${slot}`));
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
  const levels = known.map(({ slot }) => setup[slot].confidence);
  const verb = levels.includes("unverified") ? "appears to use" : levels.includes("reported") ? "is reported to use" : "uses";
  return `${name} ${verb} ${list}.`;
}

function Neighbour({ player, direction }: { player: Data["previous"]; direction: "previous" | "next" }) {
  if (!player) return <span />;
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={`/equipment/pros/${player.id}`}
      className={cn("group flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 text-sm hover:border-primary/40", direction === "next" && "flex-row-reverse text-end")}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
      <span>
        <span className="block text-xs text-muted-foreground">World No. {player.rank}</span>
        <span className="font-semibold group-hover:text-primary">{player.name}</span>
      </span>
    </Link>
  );
}

export default function PlayerDetail({ loaderData }: Route.ComponentProps) {
  const { player, setup, setupVisuals, specs, history, similar, news, previous, next } = loaderData;
  const sentence = setupSentence(player.name, setup);
  const hasProfile = profileIds.includes(player.id);
  return (
    <article className="space-y-12">
      <div>
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/equipment/pros" className="hover:text-foreground">
            Pro setups
          </Link>{" "}
          / {player.name}
        </nav>
        <header className="mt-5 grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
          {player.photo && (
            <figure>
              <img
                src={player.photo.src}
                width={player.photo.width}
                height={player.photo.height}
                alt={player.name}
                fetchPriority="high"
                className="size-36 rounded-3xl bg-secondary object-cover object-top sm:size-52"
              />
              <figcaption className="mt-1.5 max-w-52 text-[11px] leading-tight text-muted-foreground">
                Photo: <Credit image={player.photo} />
              </figcaption>
            </figure>
          )}
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              <span aria-hidden="true">{flag(player.country)} </span>
              {countryNames[player.country] ?? player.country}
              {player.hand ? ` · ${player.hand}-handed` : ""}
              {player.grip ? ` · ${player.grip}` : ""}
              {player.ranking && (
                <>
                  {" · "}World No. {player.ranking.position} (
                  <a href={player.ranking.source.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {formatDate(player.ranking.date)}
                  </a>
                  )
                </>
              )}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{player.name}'s equipment</h1>
            {sentence && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{sentence}</p>}
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              {hasProfile && (
                <Link to={`/players/${player.id}`} className="rounded-full bg-primary px-4 py-2.5 text-primary-foreground hover:bg-primary/90">
                  Results and profile
                </Link>
              )}
              <Link to="/equipment/pro-match" className="rounded-full border bg-card px-4 py-2.5 hover:border-primary/40 hover:text-primary">
                Find your pro match
              </Link>
            </div>
          </div>
        </header>
      </div>

      <section aria-label="Current setup">
        <div className="grid gap-4 md:grid-cols-3">
          {slots.map(({ slot, label }) => {
            const visual = setupVisuals[slot];
            return (
              <div key={slot} className="flex flex-col rounded-3xl border bg-card p-5">
                <h2 className="font-sans text-sm font-semibold text-muted-foreground">{label}</h2>
                {visual ? (
                  <Link to={visual.href} tabIndex={-1} aria-hidden="true" className="mt-3 block">
                    <ProductThumb photo={visual.photo} fallback={visual.illustration} className="h-40 w-full" />
                  </Link>
                ) : (
                  <span className="mt-3 flex h-40 items-center justify-center rounded-xl border border-dashed bg-secondary/40 px-4 text-center text-sm text-muted-foreground">{isKnown(setup[slot]) ? "No shop version in our catalogue" : "No source names the model yet"}</span>
                )}
                <div className="my-4 text-lg">
                  <SetupCell item={setup[slot]} slot={slot} detailed />
                </div>
                {specs[slot] && <p className="mt-auto border-t pt-3 text-sm text-muted-foreground">{specs[slot]}</p>}
              </div>
            );
          })}
        </div>
        <ConfidenceKey
          levels={[...Object.values(setup).filter(isKnown), ...history].map((i) => i.confidence)}
          className="mt-4 text-xs leading-relaxed text-muted-foreground"
        />
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Professionals often use special versions and change equipment between events. If we know the version, the card shows it.
          The specs belong to the linked shop product. Last checked {formatDate(player.lastVerified)}.
        </p>
      </section>

      {similar.length > 0 && (
        <section aria-labelledby="similar-heading">
          <h2 id="similar-heading" className="text-2xl font-bold tracking-tight">Pros with similar gear</h2>
          <p className="mt-1 text-muted-foreground">The marked items link to the same product as in {player.name}'s setup. The versions can be different.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map(({ player: other, shared }) => (
              <li key={other.id}>
                <ProCard pro={other} highlight={shared} />
              </li>
            ))}
          </ul>
          <UnverifiedNote pros={similar.map((s) => s.player)} />
        </section>
      )}

      <section aria-labelledby="history-heading">
        <h2 id="history-heading" className="text-2xl font-bold tracking-tight">
          {player.name}'s equipment history
        </h2>
        {history.length > 0 ? (
          <>
            <p className="mt-1 text-sm text-muted-foreground">
              Documented switches, newest first. Each one links to the source that reports it; dates are only as precise as
              that source.
            </p>
            <ol className="relative mt-5 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[5px] before:w-0.5 before:bg-border">
              {history.map((h) => (
                <HistoryEntry key={`${h.date}-${h.slot}-${h.to}`} change={h} />
              ))}
            </ol>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            We haven't found a dated, sourced record of {player.name}'s earlier equipment yet. Changes are added here as
            sponsors and reputable equipment sites report them.
          </p>
        )}
      </section>

      {news.length > 0 && (
        <section aria-labelledby="news-heading">
          <h2 id="news-heading" className="text-2xl font-bold tracking-tight">{player.name} in the news</h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {news.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More pro setups" className="border-t pt-6">
        {(previous || next) && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Neighbour player={previous} direction="previous" />
            <Neighbour player={next} direction="next" />
          </div>
        )}
        <Link to="/equipment/pros" className="mt-5 inline-block py-1 text-sm font-semibold text-primary hover:underline">
          See all pro setups
        </Link>
      </nav>
    </article>
  );
}

import { ArrowLeft, ArrowRight } from "lucide-react";
import { data, Link } from "react-router";
import type { Route } from "./+types/PlayerDetail";
import { Credit, ProductThumb } from "../components/Media";
import { ComparedWith, slotsLabel } from "../components/Parts";
import { ProCard, UnverifiedNote } from "../components/ProCard";
import { ConfidenceKey, ConfidencePill, isKnown, SetupCell, setupLabel } from "../components/SetupCell";
import { approxDateAttr, flag, formatApproxDate, formatDate } from "../labels";
import type { SetupSlot } from "../models";
import { type ItemVisual, type ResolvedSetupChange, playerPayload } from "../store.server";
import { inline } from "~/components/site/legal-page";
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

type Data = Route.ComponentProps["loaderData"];

/**
 * The setup in one sentence. Slots nobody has confirmed are left out, and the verb follows the weakest confidence label.
 * `links` marks the products as links for `inline`. The meta description uses the other two name styles when the full one is too long.
 */
function setupSentence(data: Data, { links = false, names = "full" as "full" | "reported" | "short" } = {}): string | null {
  const { player, setup, setupVisuals } = data;
  const known = slots.filter(({ slot }) => isKnown(setup[slot]));
  if (!known.length) return null;
  const product = (slot: SetupSlot) => {
    const label = names === "full" ? setupLabel(setup[slot]) : names === "reported" ? withoutBrand(setup[slot].name, setup[slot].brandName) : withoutPlayer(data.shortNames[slot], player.name);
    const href = setupVisuals[slot]?.href;
    return links ? (href ? `[${label}](${href})` : `**${label}**`) : label;
  };
  // Some custom blades already have the word in their name.
  const blade = `the ${product("blade")}${/\bblade$/i.test(setup.blade.name) ? "" : " blade"}`;
  const sameRubber = setup.forehand.name === setup.backhand.name && known.length === 3;
  const parts = sameRubber
    ? [blade, `${product("forehand")} rubber on both sides`]
    : known.map(({ slot }) => (slot === "blade" ? blade : `${product(slot)} on the ${slot}`));
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
  const levels = known.map(({ slot }) => setup[slot].confidence);
  const verb = levels.includes("unverified") ? "appears to use" : levels.includes("reported") ? "is reported to use" : "uses";
  return `${player.name} ${verb} ${list}.`;
}

/** The product name without its maker and without a remark in brackets: "DHS Hurricane 3 National (blue sponge)" → "Hurricane 3 National". */
const withoutBrand = (name: string, brand: string | null) =>
  (brand && name.toLowerCase().startsWith(`${brand.toLowerCase()} `) ? name.slice(brand.length + 1) : name).replace(/ \(.*\)$/, "");

/** A signature model without its player: "Felix Lebrun Hyper Carbon" → "Hyper Carbon". "Timo Boll ALC" stays, because "ALC" alone says too little. */
function withoutPlayer(product: string, player: string): string {
  const plain = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const at = plain(product).indexOf(plain(player));
  if (at === -1) return product;
  const rest = `${product.slice(0, at)}${product.slice(at + player.length)}`.replace(/\s+/g, " ").trim();
  return /[\s-]/.test(rest) ? rest : product;
}

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** "<name> Equipment <year>: " and as much of the setup as fits in a search result. */
function pageTitle({ player, setup, shortNames }: Data): string {
  const start = `${player.name} Equipment ${player.lastVerified.slice(0, 4)}: `;
  const named = (name: (slot: SetupSlot) => string) => {
    const [blade, forehand, backhand] = slots.map(({ slot }) => (isKnown(setup[slot]) ? name(slot) : null));
    return { blade, rubbers: forehand && backhand && (forehand === backhand ? [forehand] : [forehand, backhand]) };
  };
  const styles = [
    named((slot) => withoutBrand(setup[slot].name, setup[slot].brandName)),
    named((slot) => shortNames[slot]),
    named((slot) => withoutPlayer(shortNames[slot], player.name)),
  ];
  const options = [
    ...styles.map(({ blade, rubbers }) => blade && rubbers && [blade, ...rubbers].join(", ")),
    ...styles.map(({ rubbers }) => rubbers && (rubbers.length === 1 ? `Blade and ${rubbers[0]} Rubbers` : `Blade, ${rubbers.join(", ")}`)),
    ...styles.map(({ rubbers }) => rubbers && (rubbers.length === 1 ? `${rubbers[0]} Rubbers` : rubbers.join(", "))),
    ...styles.map(({ blade }) => blade && `${blade} and Rubbers`),
  ];
  const fits = options.find((o) => o && start.length + o.length <= TITLE_MAX);
  return `${start}${fits || "Blade and Rubbers"}`;
}

/** The setup, the date of the check, and what else the page has, in 160 characters at most. */
function pageDescription(data: Data): string {
  const { player, history } = data;
  const checked = `Checked ${formatDate(player.lastVerified)}`;
  const leads = (["full", "reported", "short"] as const).map((names) => setupSentence(data, { names }));
  const lead = leads.find((s) => s && s.length + checked.length + 2 <= DESCRIPTION_MAX) ?? `${player.name}'s table tennis blade and rubbers.`;
  const extras = [
    history.length > 0 ? ", with sources, photos, specs and earlier equipment." : ", with sources, photos, specs and players with similar gear.",
    ", with sources, photos and specs.",
    ", with sources and specs.",
    ", with sources.",
    ".",
  ];
  return `${lead} ${checked}${extras.find((e) => lead.length + 1 + checked.length + e.length <= DESCRIPTION_MAX) ?? ""}`;
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [];
  const { player } = loaderData;
  const path = `/equipment/pros/${player.id}`;
  return equipmentMeta({
    title: pageTitle(loaderData),
    description: pageDescription(loaderData),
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
        dateModified: player.lastVerified,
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

/** "Latest change (2025): Butterfly Zyre 03 replaced Butterfly Dignics 05 (both sides)." */
function LatestChangeNote({ change }: { change: NonNullable<Data["latestChange"]> }) {
  return (
    <>
      Latest {change.items.length > 1 ? "changes" : "change"} (
      <time dateTime={approxDateAttr(change.date, change.precision)}>{formatApproxDate(change.date, change.precision)}</time>):{" "}
      {change.items
        .map(
          (c) =>
            `${c.to} replaced ${/^unknown/i.test(c.from) ? "an unknown product" : c.from} (${slotsLabel(c.slots).toLowerCase()}${c.confidence === "unverified" ? ", unverified" : ""})`,
        )
        .join("; ")}
      .{" "}
      <a href="#history-heading" className="text-primary underline underline-offset-2">
        Full history
      </a>
    </>
  );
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
  const { player, setup, setupVisuals, specs, history, latestChange, comparisons, similar, news, previous, next } = loaderData;
  const sentence = setupSentence(loaderData, { links: true });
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
                  <a href={player.ranking.source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                    {formatDate(player.ranking.date)}
                  </a>
                  )
                </>
              )}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{player.name}'s equipment</h1>
            {sentence && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{inline(sentence)}</p>}
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Last checked <time dateTime={player.lastVerified}>{formatDate(player.lastVerified)}</time>.{" "}
              {latestChange && <LatestChangeNote change={latestChange} />}
            </p>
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
              <div key={slot} className="grid grid-cols-[5.5rem_minmax(0,1fr)] content-start gap-x-4 rounded-3xl border bg-card p-4 md:flex md:flex-col md:p-5">
                <h2 className="col-start-2 font-sans text-sm font-semibold text-muted-foreground">{label}</h2>
                {visual ? (
                  <Link to={visual.href} tabIndex={-1} aria-hidden="true" className="col-start-1 row-span-3 row-start-1 block md:mt-3">
                    <ProductThumb photo={visual.photo} fallback={visual.illustration} className="h-24 w-full md:h-40" />
                  </Link>
                ) : (
                  <span className="col-start-1 row-span-3 row-start-1 flex h-24 items-center justify-center rounded-xl border border-dashed bg-secondary/40 px-1 text-center text-[11px] leading-tight text-muted-foreground md:mt-3 md:h-40 md:px-4 md:text-sm">{isKnown(setup[slot]) ? "No shop version in our catalogue" : "No source names the model yet"}</span>
                )}
                <div className="col-start-2 my-1 text-lg md:my-4">
                  <SetupCell item={setup[slot]} slot={slot} detailed />
                </div>
                {specs[slot] && <p className="col-start-2 text-sm text-muted-foreground md:mt-auto md:border-t md:pt-3">{specs[slot]}</p>}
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
          The specs belong to the linked shop product.
        </p>
      </section>

      <ComparedWith title={`${player.name}'s equipment compared`} comparisons={comparisons}>
        How these blades and rubbers differ from the products that players choose them against.
      </ComparedWith>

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
        <h2 id="history-heading" className="scroll-mt-24 text-2xl font-bold tracking-tight">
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

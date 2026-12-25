import { Link } from "react-router";
import { formatDate } from "~/content/blog";
import { Credit, PlayerAvatar } from "~/equipment/components/Media";
import { flag } from "~/equipment/labels";
import type { ProfileSummary } from "./models";

export function PlayerCard({ player }: { player: ProfileSummary }) {
  return (
    <li className="group overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/60">
      <Link to={`/players/${player.id}`} className="block focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary">
        <div className="relative aspect-square overflow-hidden bg-secondary sm:aspect-[4/5]">
          {player.photo && (
            <img src={player.photo.src} width={player.photo.width} height={player.photo.height} alt={player.name}
              loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
          )}
          <span className="absolute start-3 top-3 rounded-full bg-background px-3 py-1 text-sm font-semibold shadow-sm">
            World #{player.rank}
          </span>
        </div>
        <div className="space-y-1.5 p-3 sm:space-y-2 sm:p-4">
          <p className="text-sm text-muted-foreground"><span aria-hidden="true">{flag(player.country)} </span>{player.countryName}</p>
          <h3 className="font-display text-lg leading-tight font-bold tracking-tight group-hover:text-primary">{player.name}</h3>
          <p className="text-sm text-muted-foreground">{player.specialty}</p>
          <p className="hidden text-sm font-medium text-primary sm:block">Explore profile</p>
        </div>
      </Link>
      {player.photo && <p className="px-3 pb-3 text-xs sm:px-4 sm:pb-4 text-muted-foreground">Photo: <Credit image={player.photo} /></p>}
    </li>
  );
}

/** A profile as one compact row, for the players below the top 10. */
export function PlayerRow({ player }: { player: ProfileSummary }) {
  return (
    <li>
      <Link to={`/players/${player.id}`} className="group flex items-center gap-3 rounded-2xl border bg-card p-3 transition-colors hover:border-primary/60">
        <PlayerAvatar photo={player.photo} name="" country={player.country} className="size-14" small />
        <span className="min-w-0">
          <span className="block font-display font-bold tracking-tight group-hover:text-primary">{player.name}</span>
          <span className="block text-sm text-muted-foreground">World #{player.rank} · {player.countryName}</span>
        </span>
      </Link>
    </li>
  );
}

export function RankingNote({ date, week, officialUrl }: { date: string; week: number; officialUrl: string }) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      Singles rankings as published <time dateTime={date}>{formatDate(date)}</time> · ITTF week {week}.
      This is a dated selection, updated editorially. <a href={officialUrl} target="_blank" rel="noopener noreferrer"
        className="font-medium text-primary underline underline-offset-4">Check the latest ITTF rankings</a>.
    </p>
  );
}

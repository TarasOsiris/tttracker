import { Link } from "react-router";
import type { SetupSlot } from "../models";
import type { ProCard as ProCardData } from "../store.server";
import { confidenceLabels, flag } from "../labels";
import { PlayerAvatar } from "./Media";
import { ConfidencePill } from "./SetupCell";
import { cn } from "~/lib/utils";

type Labels = Record<SetupSlot | "unverified" | "unverifiedNote", string>;
const englishLabels: Labels = {
  blade: "Blade", forehand: "Forehand", backhand: "Backhand",
  unverified: confidenceLabels.unverified.label, unverifiedNote: confidenceLabels.unverified.description,
};

/** Explains the "Unverified" mark under a list of cards, when a card in the list has one. */
export function UnverifiedNote({ pros, labels = englishLabels }: { pros: ProCardData[]; labels?: Labels }) {
  if (!pros.some((p) => p.items.some((i) => i.unverified))) return null;
  return (
    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
      <ConfidencePill confidence="unverified">{labels.unverified}</ConfidencePill> {labels.unverifiedNote}
    </p>
  );
}

/** A player with their blade and rubbers, linked as one card to the setup page. */
export function ProCard({
  pro,
  labels = englishLabels,
  highlight = [],
  note,
  className,
}: {
  pro: ProCardData;
  labels?: Labels;
  /** Slots to mark, e.g. the ones two players share. */
  highlight?: SetupSlot[];
  note?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={`/equipment/pros/${pro.id}`}
      className={cn(
        "group flex h-full flex-col rounded-3xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
        className,
      )}
    >
      <span className="flex items-center gap-3">
        <PlayerAvatar photo={pro.photo} name="" country={pro.country} className="size-14" small />
        <span className="min-w-0 flex-1">
          <span className="block font-display leading-tight font-bold tracking-tight group-hover:text-primary">{pro.name}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">
            <span aria-hidden="true">{flag(pro.country)} </span>
            {pro.country}
            {pro.rank != null && ` · #${pro.rank}`}
          </span>
        </span>
      </span>
      <span className="mt-3 flex flex-1 flex-col gap-2 border-t pt-3">
        {pro.items.map((item) => (
          <span key={item.slot} className={cn("flex items-center gap-2.5 rounded-xl", highlight.includes(item.slot) && "bg-accent text-accent-foreground")}>
            <span className={cn("flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg", item.image ? "bg-white ring-1 ring-black/5" : "border border-dashed bg-muted")}>
              {item.image && <img src={item.image} alt="" width={40} height={40} loading="lazy" decoding="async" className="size-full object-contain p-0.5" />}
            </span>
            <span className="min-w-0 text-sm leading-tight">
              <span className="flex flex-wrap items-center gap-x-1.5 text-[11px]">
                <span className={highlight.includes(item.slot) ? "opacity-80" : "text-muted-foreground"}>{labels[item.slot]}</span>
                {item.unverified && <ConfidencePill confidence="unverified">{labels.unverified}</ConfidencePill>}
              </span>
              <span className="line-clamp-2 font-medium">{item.label}</span>
            </span>
          </span>
        ))}
      </span>
      {note && <span className="mt-3 block text-xs text-muted-foreground">{note}</span>}
    </Link>
  );
}

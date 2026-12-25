// Which profiled players have met in singles, and how often. Relative imports, because react-router.config.ts reads
// this file for the prerender list.
import { isSingles, matchRecord, type Match } from "./competition";
import { playerMatches, profileRecord } from "./competition.server";
import type { Division } from "./models";
import { type H2HPair, pairSlug } from "./pairs";
import { rankingSnapshot } from "./rankings";

/** Every recorded singles match between two profiled players, newest first. */
export function meetings(a: string, b: string): Match[] {
  const opponent = profileRecord(b).ittfId;
  return playerMatches(a).filter((m) => isSingles(m) && m.sides.some((side) => side[0] === opponent));
}

function pairsIn(division: Division): H2HPair[] {
  const ids = rankingSnapshot[division].map((p) => p.id);
  return ids.flatMap((a, i) =>
    ids.slice(i + 1).flatMap((b) => {
      const matches = meetings(a, b);
      if (!matches.length) return [];
      const { wins, losses } = matchRecord(matches, profileRecord(a).ittfId);
      return [{ slug: pairSlug(a, b), a, b, wins: [wins, losses] as [number, number] }];
    }),
  );
}

export const pairsByDivision = { men: pairsIn("men"), women: pairsIn("women") };
export const allPairs = Object.values(pairsByDivision).flat();

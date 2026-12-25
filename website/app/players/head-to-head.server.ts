// Singles meetings between the profiled players, from the same match archive as the profiles.
import { proCardsFor, type ProCard } from "../equipment/store.server";
import { matchWon, playerSide, wasDecidingGame } from "./competition";
import { playerMatches, profileRecord } from "./competition.server";
import type { Division } from "./models";
import { MIN_INDEXED, total } from "./pairs";
import { meetings, pairsByDivision } from "./pairs.server";
import { inTop10, profileIds, rankingSnapshot } from "./rankings";

export type H2HPlayer = Pick<ProCard, "id" | "name" | "country" | "photo"> & { rank: number };

function divisionPlayers(division: Division): H2HPlayer[] {
  const ranked = rankingSnapshot[division];
  return proCardsFor(ranked.map((p) => p.id)).map(({ id, name, country, photo }) => ({ id, name, country, photo, rank: ranked.find((p) => p.id === id)!.rank }));
}

const divisions = (["men", "women"] as const).map((division) => ({ division, players: divisionPlayers(division), pairs: pairsByDivision[division] }));
const latestDate = profileIds.map((id) => playerMatches(id)[0].date).sort().at(-1)!;
const earliestDate = profileIds.map((id) => playerMatches(id).at(-1)!.date).sort()[0];

/** The matrix shows the current top 10. Pairs with a former top 10 player keep their own pages. */
export function headToHeadPayload() {
  const current = divisions.map(({ division, players, pairs }) => {
    const top = players.filter(inTop10);
    const ids = new Set(top.map((p) => p.id));
    return { division, players: top, pairs: pairs.filter((p) => ids.has(p.a) && ids.has(p.b)) };
  });
  return { divisions: current, rankingDate: rankingSnapshot.date, earliest: earliestDate, latest: latestDate };
}

export function pairPayload(slug: string) {
  const division = divisions.find((d) => d.pairs.some((p) => p.slug === slug));
  const pair = division?.pairs.find((p) => p.slug === slug);
  if (!pair || !division) return null;
  const ittfA = profileRecord(pair.a).ittfId;
  const rank = (id: string) => division.players.find((p) => p.id === id)!.rank;
  const matches = meetings(pair.a, pair.b).map((m) => {
    const side = playerSide(m, ittfA);
    return {
      key: `${m.event.id}-${m.code}`,
      date: m.date,
      event: { id: m.event.id, name: m.event.name, year: m.event.year },
      round: m.round,
      team: m.discipline === "teamSingles",
      won: matchWon(m, ittfA) ? pair.a : pair.b,
      score: [m.gamesWon[side], m.gamesWon[1 - side]],
      games: m.games.map((g) => [g[side], g[1 - side]]),
      decider: wasDecidingGame(m),
      replay: m.replay?.url,
    };
  });
  const games = (i: number) => matches.reduce((n, m) => n + m.score[i], 0);
  const points = (i: number) => matches.flatMap((m) => m.games).reduce((n, g) => n + g[i], 0);
  const deciders = (id: string) => matches.filter((m) => m.decider && m.won === id).length;
  const last = matches[0].won;
  const streak = matches.findIndex((m) => m.won !== last);
  const cards = proCardsFor([pair.a, pair.b]);
  return {
    slug,
    division: division.division,
    players: cards.map((card, i) => ({
      ...card,
      rank: rank(card.id),
      wins: pair.wins[i],
      games: games(i),
      points: points(i),
      deciders: deciders(card.id),
    })),
    matches,
    streak: { id: last, length: streak === -1 ? matches.length : streak },
    rankingDate: rankingSnapshot.date,
    indexed: matches.length >= MIN_INDEXED,
    earliest: earliestDate,
    latest: latestDate,
    related: division.pairs
      .filter((p) => p.slug !== slug && [p.a, p.b].some((id) => id === pair.a || id === pair.b))
      .sort((x, y) => total(y) - total(x))
      .slice(0, 6)
      .map((p) => ({ slug: p.slug, names: [p.a, p.b].map((id) => division.players.find((q) => q.id === id)!.name), wins: p.wins })),
  };
}

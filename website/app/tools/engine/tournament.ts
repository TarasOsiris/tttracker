// Tournament logic: schedules, group tables with the ITTF tie-break, and knockout brackets. No UI, no browser.
import { BEST_OF, gamesNeeded } from "./match";

export const formats = ["round-robin", "knockout", "groups"] as const;
export type Format = (typeof formats)[number];

/** A game score as entered, [first player, second player]. */
export type Game = [number, number];

export type Result = {
  /** Games won, [first player, second player]. */
  games: [number, number];
  /** The points of each game. Optional: only a tie that games do not break needs them. */
  points?: Game[];
  /** 0 or 1: the player who did not play. A walkover gives that player no match point. */
  walkover?: 0 | 1;
};

export type Tournament = {
  name: string;
  format: Format;
  players: string[];
  bestOf: number;
  /** Groups format only. */
  groups: number;
  /** Groups format only: how many players of each group go to the knockout stage. */
  advance: number;
  thirdPlace: boolean;
  tables: number;
  /** By match id. */
  results: Record<string, Result>;
  /** Players in the order of a draw by lot, for a tie that no result can break. */
  lots: number[];
};

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 64;

/** A side of a match: the index of a player, or null while it is not known. */
export type Side = number | null;
export type Match = { id: string; sides: [Side, Side]; result?: Result; /** The player goes on without a match. */ bye?: boolean; /** What a side waits for, e.g. "Winner of A1". */ waits?: [string?, string?] };
export type Round = { name: string; matches: Match[] };

/** Index in `sides` of the winner, or null. */
export function winnerOf(result: Result | undefined): 0 | 1 | null {
  if (!result) return null;
  if (result.walkover !== undefined) return result.walkover === 0 ? 1 : 0;
  if (result.games[0] === result.games[1]) return null;
  return result.games[0] > result.games[1] ? 0 : 1;
}

/** A complete result: the winner has the games that `bestOf` needs, the loser has fewer. */
export function isValidResult(result: Result, bestOf: number): boolean {
  if (result.walkover !== undefined) return true;
  const need = gamesNeeded(bestOf);
  const [a, b] = result.games;
  return Number.isInteger(a) && Number.isInteger(b) && Math.max(a, b) === need && Math.min(a, b) >= 0 && Math.min(a, b) < need;
}

/** A finished game to 11: won at 11, or by exactly two points after 10-10. */
export function isValidGame([a, b]: Game, target = 11): boolean {
  const [high, low] = [Math.max(a, b), Math.min(a, b)];
  if (!Number.isInteger(a) || !Number.isInteger(b) || low < 0) return false;
  return high === target ? high - low >= 2 : high > target && high - low === 2;
}

/** The games won, from the points of each game. */
export const gamesFromPoints = (points: Game[]): [number, number] => [points.filter(([a, b]) => a > b).length, points.filter(([a, b]) => b > a).length];

/** Circle method: each player meets each other player once. An odd field has one player free in each round. */
export function roundRobin(members: number[], prefix: string): Round[] {
  const slots: Side[] = members.length % 2 ? [...members, null] : [...members];
  const n = slots.length;
  const rounds: Round[] = [];
  for (let r = 0; r < n - 1; r++) {
    const matches: Match[] = [];
    for (let i = 0; i < n / 2; i++) {
      const [a, b] = [slots[i], slots[n - 1 - i]];
      if (a === null || b === null) continue;
      // The id names the pair, so a result stays with its match when the schedule changes.
      matches.push({ id: `${prefix}${Math.min(a, b)}-${Math.max(a, b)}`, sides: [Math.min(a, b), Math.max(a, b)] });
    }
    rounds.push({ name: `Round ${r + 1}`, matches });
    slots.splice(1, 0, slots.pop()!);
  }
  return rounds;
}

export type Row = {
  player: number;
  played: number;
  won: number;
  lost: number;
  matchPoints: number;
  games: [number, number];
  points: [number, number];
  /** 1 for the first. Players that no rule can separate have the same position. */
  position: number;
  /** The rule that separated this player from others with the same match points. */
  tieBreak?: "head-to-head" | "games" | "points" | "lots" | "draw";
};

type Stats = Pick<Row, "played" | "won" | "lost" | "matchPoints" | "games" | "points">;

function statsFor(player: number, matches: Match[]): Stats {
  const s: Stats = { played: 0, won: 0, lost: 0, matchPoints: 0, games: [0, 0], points: [0, 0] };
  for (const { sides, result } of matches) {
    const me = sides.indexOf(player) as 0 | 1 | -1;
    const winner = winnerOf(result);
    if (me === -1 || !result || winner === null) continue;
    const other = me === 0 ? 1 : 0;
    s.played++;
    if (winner === me) s.won++;
    else s.lost++;
    // 2 for a win, 1 for a loss in a played match, 0 for a loss in a match that was not played.
    s.matchPoints += winner === me ? 2 : result.walkover === undefined ? 1 : 0;
    s.games[0] += result.games[me];
    s.games[1] += result.games[other];
    for (const g of result.points ?? []) {
      s.points[0] += g[me];
      s.points[1] += g[other];
    }
  }
  return s;
}

/** Compares two won/lost ratios without a division by zero: 3-0 is better than 3-1, and 0-0 is neutral. */
function compareRatio([aw, al]: [number, number], [bw, bl]: [number, number]): number {
  const value = (w: number, l: number) => (w + l === 0 ? 1 : l === 0 ? Infinity : w / l);
  const [a, b] = [value(aw, al), value(bw, bl)];
  return a === b ? 0 : b > a ? 1 : -1;
}

/**
 * Order of players with equal match points: only the matches between them count, first the match points, then the
 * ratio of games, then the ratio of points. When a step separates some of them, the rest start again with the matches
 * between the players who are still equal.
 */
function breakTie(tied: number[], matches: Match[], lots: number[]): { group: number[]; by: Row["tieBreak"] }[] {
  if (tied.length === 1) return [{ group: tied, by: undefined }];
  const between = matches.filter((m) => m.sides.every((s) => s !== null && tied.includes(s)));
  const stats = new Map(tied.map((p) => [p, statsFor(p, between)]));
  // Points count only when all these matches have them, because some matches alone would give a false order.
  const hasPoints = between.every((m) => !m.result || m.result.walkover !== undefined || Boolean(m.result.points?.length));
  const steps: [Row["tieBreak"], (a: Stats, b: Stats) => number][] = [
    ["head-to-head", (a, b) => b.matchPoints - a.matchPoints],
    ["games", (a, b) => compareRatio(a.games, b.games)],
    ["points", (a, b) => (hasPoints ? compareRatio(a.points, b.points) : 0)],
  ];
  for (const [by, compare] of steps) {
    const sorted = [...tied].sort((a, b) => compare(stats.get(a)!, stats.get(b)!));
    const groups: number[][] = [];
    for (const p of sorted) {
      const last = groups.at(-1);
      if (last && compare(stats.get(last[0])!, stats.get(p)!) === 0) last.push(p);
      else groups.push([p]);
    }
    if (groups.length > 1) {
      return groups.flatMap((g) => (g.length === 1 ? [{ group: g, by }] : breakTie(g, matches, lots)));
    }
  }
  if (tied.every((p) => lots.includes(p))) return [...tied].sort((a, b) => lots.indexOf(a) - lots.indexOf(b)).map((p) => ({ group: [p], by: "lots" }));
  return [{ group: tied, by: "draw" }];
}

export function standings(members: number[], matches: Match[], lots: number[] = []): Row[] {
  const stats = new Map(members.map((p) => [p, statsFor(p, matches)]));
  const byPoints = new Map<number, number[]>();
  for (const p of members) {
    const mp = stats.get(p)!.matchPoints;
    byPoints.set(mp, [...(byPoints.get(mp) ?? []), p]);
  }
  const rows: Row[] = [];
  for (const [, tied] of [...byPoints].sort((a, b) => b[0] - a[0])) {
    for (const { group, by } of breakTie(tied, matches, lots)) {
      const position = rows.length + 1;
      for (const player of group) rows.push({ player, position, ...stats.get(player)!, tieBreak: by });
    }
  }
  return rows;
}

/** Bracket order of seeds: 1 meets the last seed, and 1 and 2 can meet only in the final. `size` is a power of two. */
export function seedOrder(size: number): number[] {
  let order = [1];
  while (order.length < size) {
    const sum = order.length * 2 + 1;
    order = order.flatMap((s) => [s, sum - s]);
  }
  return order;
}

const roundName = (matches: number) => (matches === 1 ? "Final" : matches === 2 ? "Semifinals" : matches === 4 ? "Quarterfinals" : `Round of ${matches * 2}`);

type Entry = { side: Side; label?: string };

/** `entries` in seed order. A missing entry is a bye for its opponent. */
export function knockout(entries: Entry[], results: Record<string, Result>, thirdPlace: boolean): Round[] {
  const size = 2 ** Math.ceil(Math.log2(Math.max(entries.length, 2)));
  let slots: (Entry | "bye")[] = seedOrder(size).map((s) => entries[s - 1] ?? "bye");
  const rounds: Round[] = [];
  for (let r = 1; slots.length > 1; r++) {
    const matches: Match[] = [];
    const next: Entry[] = [];
    for (let i = 0; i < slots.length; i += 2) {
      const id = `k${r}-${i / 2}`;
      const [a, b] = [slots[i], slots[i + 1]];
      if (a === "bye" || b === "bye") {
        const player = (a === "bye" ? b : a) as Entry;
        matches.push({ id, sides: [player.side, null], bye: true, waits: [player.label] });
        next.push(player);
        continue;
      }
      const ready = a.side !== null && b.side !== null;
      const result = ready ? results[id] : undefined;
      const winner = winnerOf(result);
      matches.push({ id, sides: [a.side, b.side], result, waits: [a.label, b.label] });
      next.push(winner === null ? { side: null, label: `Winner of ${shortName(slots.length / 2, i / 2)}` } : [a, b][winner]);
    }
    rounds.push({ name: roundName(slots.length / 2), matches });
    slots = next;
  }
  const semis = rounds.at(-2);
  if (thirdPlace && semis && semis.matches.every((m) => !m.bye)) {
    const losers = semis.matches.map(({ sides, result }, i): Entry => {
      const winner = winnerOf(result);
      return winner === null ? { side: null, label: `Loser of ${shortName(2, i)}` } : { side: sides[winner === 0 ? 1 : 0] };
    });
    const ready = losers.every((l) => l.side !== null);
    rounds.at(-1)!.matches.push({ id: "k3rd", sides: [losers[0].side, losers[1].side], result: ready ? results.k3rd : undefined, waits: [losers[0].label, losers[1].label] });
  }
  return rounds;
}

const shortName = (matches: number, index: number) => `${matches === 1 ? "final" : matches === 2 ? "semifinal" : matches === 4 ? "quarterfinal" : `R${matches * 2} match`} ${index + 1}`;

/** Snake order: 1-A, 2-B, 3-C, 4-C, 5-B, 6-A, so that the groups have equal strength. */
export function snakeGroups(players: number, groups: number): number[][] {
  const out: number[][] = Array.from({ length: groups }, () => []);
  for (let i = 0; i < players; i++) {
    const row = Math.floor(i / groups);
    out[row % 2 ? groups - 1 - (i % groups) : i % groups].push(i);
  }
  return out;
}

export const groupName = (i: number) => String.fromCharCode(65 + i);

export type GroupStage = { name: string; members: number[]; rounds: Round[]; rows: Row[]; complete: boolean };

/** Matches of the first knockout round between two players of one group, for a bracket of `qualifiers`. */
function sameGroupClashes(groupsInSeedOrder: number[]): number {
  const size = 2 ** Math.ceil(Math.log2(groupsInSeedOrder.length));
  const order = seedOrder(size).map((s) => groupsInSeedOrder[s - 1]);
  let clashes = 0;
  for (let i = 0; i < size; i += 2) if (order[i] !== undefined && order[i] === order[i + 1]) clashes++;
  return clashes;
}

/** The group of each knockout seed: all winners first, then the second places, rotated so that group mates meet late. */
export function qualifierOrder(groups: number, advance: number): { group: number; place: number }[] {
  const out: { group: number; place: number }[] = [];
  for (let place = 0; place < advance; place++) {
    const options = Array.from({ length: groups }, (_, shift) => Array.from({ length: groups }, (_, g) => ({ group: (g + shift) % groups, place })));
    // The rest of the bracket is not placed yet, so each rotation is scored with the seeds that exist so far.
    const score = (o: typeof out) => sameGroupClashes([...out, ...o].map((q) => q.group));
    out.push(...options.reduce((best, o) => (score(o) < score(best) ? o : best)));
  }
  return out;
}

export type Plan = { groups: GroupStage[]; bracket: Round[]; /** Final places as far as they are known. */ podium: { place: number; player: number }[]; total: number; done: number };

export function plan(t: Tournament): Plan {
  const attach = (rounds: Round[]) => rounds.map((r) => ({ ...r, matches: r.matches.map((m) => ({ ...m, result: t.results[m.id] })) }));
  const stage = (members: number[], i: number, prefix: string): GroupStage => {
    const rounds = attach(roundRobin(members, prefix));
    const matches = rounds.flatMap((r) => r.matches);
    return { name: groupName(i), members, rounds, rows: standings(members, matches, t.lots), complete: matches.every((m) => winnerOf(m.result) !== null) };
  };
  const all = t.players.map((_, i) => i);
  let groups: GroupStage[] = [];
  let bracket: Round[] = [];
  if (t.format === "round-robin") groups = [stage(all, 0, "g")];
  else if (t.format === "knockout") bracket = knockout(all.map((side) => ({ side })), t.results, t.thirdPlace);
  else {
    groups = snakeGroups(t.players.length, t.groups).map((m, i) => stage(m, i, "g"));
    const entries = qualifierOrder(t.groups, t.advance).map(({ group, place }): Entry => {
      const g = groups[group];
      // An open tie waits for the points or for the lot, because the order of the list is not a result.
      return g.complete && g.rows[place].tieBreak !== "draw" ? { side: g.rows[place].player } : { side: null, label: `${groupName(group)}${place + 1}` };
    });
    bracket = knockout(entries, t.results, t.thirdPlace);
  }

  const matches = [...groups.flatMap((g) => g.rounds), ...bracket].flatMap((r) => r.matches).filter((m) => !m.bye);
  const podium: Plan["podium"] = [];
  if (t.format === "round-robin") {
    if (groups[0].complete && groups[0].rows.slice(0, 3).every((r) => r.tieBreak !== "draw")) podium.push(...groups[0].rows.slice(0, 3).map((r) => ({ place: r.position, player: r.player })));
  } else {
    const [final, third] = bracket.at(-1)!.matches;
    const [first, bronze] = [winnerOf(final.result), winnerOf(third?.result)];
    if (first !== null) podium.push({ place: 1, player: final.sides[first]! }, { place: 2, player: final.sides[first === 0 ? 1 : 0]! });
    if (bronze !== null) podium.push({ place: 3, player: third.sides[bronze]! });
  }
  return { groups, bracket, podium, total: matches.length, done: matches.filter((m) => winnerOf(m.result) !== null).length };
}

/** Minutes for one match, with the change-over: about five minutes a game and five minutes between matches. */
export const matchMinutes = (bestOf: number) => Math.round(((bestOf + gamesNeeded(bestOf)) / 2) * 5) + 5;

/** Minutes for the whole event when each round waits for the one before it. */
export function estimateMinutes(p: Plan, t: Pick<Tournament, "tables" | "bestOf">): number {
  const groupRounds = Math.max(0, ...p.groups.map((g) => g.rounds.length));
  let slots = 0;
  for (let r = 0; r < groupRounds; r++) {
    slots += Math.ceil(p.groups.reduce((n, g) => n + (g.rounds[r]?.matches.length ?? 0), 0) / t.tables);
  }
  for (const round of p.bracket) slots += Math.ceil(round.matches.filter((m) => !m.bye).length / t.tables);
  return slots * matchMinutes(t.bestOf);
}

/** Group counts that give each group at least three players. */
export function groupOptions(players: number): number[] {
  return Array.from({ length: 15 }, (_, i) => i + 2).filter((g) => players / g >= 3);
}

/** The largest number of players who can go on: at least one player of the smallest group stays behind. */
export const maxAdvance = (players: number, groups: number) => Math.max(1, Math.min(4, Math.floor(players / groups) - 1));

export const defaultTournament: Tournament = {
  name: "", format: "round-robin", players: [], bestOf: 5, groups: 2, advance: 2, thirdPlace: true, tables: 1, results: {}, lots: [],
};

/** Makes the settings agree with each other after a change of the player list. */
export function normalize(t: Tournament): Tournament {
  const options = groupOptions(t.players.length);
  const format = t.format === "groups" && !options.length ? "round-robin" : t.format;
  const groups = options.includes(t.groups) ? t.groups : (options.at(-1) ?? 2);
  const results = { ...t.results };
  // Without this, the result comes back for other players when the match for third place comes back.
  if (!t.thirdPlace) delete results.k3rd;
  return { ...t, results, format, groups: options.length ? Math.min(groups, options.at(-1)!) : 2, advance: Math.min(t.advance, maxAdvance(t.players.length, groups)) };
}

type Packed = [1, string, number, string[], number, number, number, number, number, [string, number, number, number, Game[]?][], number[]];

export const pack = (t: Tournament): Packed => [
  1, t.name, formats.indexOf(t.format), t.players, t.bestOf, t.groups, t.advance, t.thirdPlace ? 1 : 0, t.tables,
  Object.entries(t.results).map(([id, r]) => {
    const w = r.walkover === undefined ? -1 : r.walkover;
    return r.points?.length ? [id, r.games[0], r.games[1], w, r.points] : [id, r.games[0], r.games[1], w];
  }),
  t.lots,
];

const text = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const int = (v: unknown, min: number, max: number, fallback: number) => (typeof v === "number" && Number.isInteger(v) && v >= min && v <= max ? v : fallback);

/** A tournament from a link. Null when the link does not hold one. */
export function unpack(value: unknown): Tournament | null {
  if (!Array.isArray(value) || value[0] !== 1 || !Array.isArray(value[3])) return null;
  const players = value[3].slice(0, MAX_PLAYERS).map((p) => text(p, 40)).filter(Boolean);
  if (players.length < MIN_PLAYERS) return null;
  const bestOf = BEST_OF.includes(value[4]) ? value[4] : 5;
  const results: Record<string, Result> = {};
  for (const r of Array.isArray(value[9]) ? value[9] : []) {
    if (!Array.isArray(r) || typeof r[0] !== "string" || !/^(g\d+-\d+|k\d+-\d+|k3rd)$/.test(r[0])) continue;
    const points = Array.isArray(r[4]) ? r[4].filter((g): g is Game => Array.isArray(g) && g.length === 2 && g.every((n) => Number.isInteger(n) && n >= 0 && n < 100)) : [];
    const result: Result = { games: [int(r[1], 0, 4, 0), int(r[2], 0, 4, 0)], ...(points.length ? { points } : {}), ...(r[3] === 0 || r[3] === 1 ? { walkover: r[3] } : {}) };
    if (isValidResult(result, bestOf)) results[r[0]] = result;
  }
  return normalize({
    name: text(value[1], 60), format: formats[int(value[2], 0, 2, 0)], players, bestOf, groups: int(value[5], 2, 16, 2),
    advance: int(value[6], 1, 4, 2), thirdPlace: value[7] === 1, tables: int(value[8], 1, 32, 1), results,
    lots: Array.isArray(value[10]) ? [...new Set(value[10].filter((n): n is number => Number.isInteger(n) && n >= 0 && n < players.length))] : [],
  });
}

/** Player names from a pasted list: one name on each line, or names between commas. Numbers such as "1." go away. */
export function parsePlayers(input: string): string[] {
  const lines = input.includes("\n") ? input.split("\n") : input.split(/[,;]/);
  return lines.map((l) => l.replace(/^\s*\d+[.)]\s*/, "").trim().slice(0, 40)).filter(Boolean);
}

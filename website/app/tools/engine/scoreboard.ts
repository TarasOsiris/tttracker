// Scoreboard rules: who serves, who receives, which side of the table, and when a game or a match ends.
import { BEST_OF, gamesNeeded } from "./match";

export type Team = 0 | 1;
export const other = (t: Team): Team => (t === 0 ? 1 : 0);

export type Setup = {
  /** One name for each team in singles, two in doubles. */
  names: [string[], string[]];
  bestOf: number;
  /** Points for a game: 11, or 21 for the old rules. */
  target: number;
  /** The team that serves first in game 1. */
  firstServer: Team;
};

/** The log of a match: the winner of each point, game by game. All other values come from it. */
export type MatchLog = {
  games: Team[][];
  /** Doubles: for each game, true when the second player of the serving pair serves first. */
  swapServer: boolean[];
  /** Doubles: the second player of the receiving pair receives first in game 1. Later games follow from the order before. */
  swapReceiver?: boolean;
  /** Point number in the current game from which the expedite system applies, by game. */
  expedite: (number | null)[];
  /** The time limit interrupted a rally, so its server serves again (2.15.3). */
  serveAgain?: boolean;
};

export const emptyLog = (): MatchLog => ({ games: [[]], swapServer: [], expedite: [] });

export const score = (points: Team[]): [number, number] => {
  const second = points.filter((p) => p === 1).length;
  return [points.length - second, second];
};

export function gameWinner(points: Team[], target: number): Team | null {
  const [a, b] = score(points);
  return Math.max(a, b) >= target && Math.abs(a - b) >= 2 ? (a > b ? 0 : 1) : null;
}


/**
 * Service turns that are complete. The service changes after 2 points (5 in a game to 21), and after each point from
 * deuce on. Expedite play starts with a service by the side that received last, then also changes after each point.
 */
export function servesPlayed(points: number, target: number, expediteFrom: number | null = null, serveAgain = false): number {
  const turn = target === 21 ? 5 : 2;
  let turns = 0;
  let inTurn = 0;
  for (let i = 0; i < points; i++) {
    inTurn++;
    const single = i >= (target - 1) * 2 || (expediteFrom !== null && i >= expediteFrom);
    if (single || inTurn === turn || (i + 1 === expediteFrom && !serveAgain)) {
      turns++;
      inTurn = 0;
    }
  }
  return turns;
}

export type Player = { team: Team; player: 0 | 1 };

export type State = {
  game: number;
  points: [number, number];
  /** Games won. */
  games: [number, number];
  server: Player;
  receiver: Player;
  /** Team on the left side of the table, before a manual change. */
  left: Team;
  deuce: boolean;
  /** This point can end the game, or the match, for this team. */
  gamePoint: Team | null;
  matchPoint: Team | null;
  gameOver: Team | null;
  winner: Team | null;
  /** The players change ends now: the last possible game, first side at half of the points. */
  midGameSwap: boolean;
};

const partner = (p: Player): Player => ({ team: p.team, player: p.player === 0 ? 1 : 0 });
const same = (a: Player, b: Player) => a.team === b.team && a.player === b.player;

/** Points at which the last possible game changes ends: 5 of 11, 10 of 21. */
const swapAt = (target: number) => Math.floor(target / 2);

/** The four services of a doubles game in order. Each player receives, then serves. */
type Order = [Player, Player, Player, Player];

function doublesOrders(setup: Setup, log: MatchLog): Order[] {
  const orders: Order[] = [];
  for (let g = 0; g < log.games.length; g++) {
    const team = (g % 2 === 0 ? setup.firstServer : other(setup.firstServer)) as Team;
    const server: Player = { team, player: log.swapServer[g] ? 1 : 0 };
    let receiver: Player = { team: other(team), player: log.swapReceiver ? 1 : 0 };
    if (g > 0) {
      // After game 1 the first receiver is the player who served to this server in the game before.
      const before = orders[g - 1];
      const i = before.findIndex((p) => same(p, server));
      receiver = before[(i + 3) % 4];
    }
    orders.push([server, receiver, partner(server), partner(receiver)]);
  }
  return orders;
}

export function matchState(setup: Setup, log: MatchLog): State {
  const doubles = setup.names[0].length === 2;
  const g = log.games.length - 1;
  const points = log.games[g];
  const [a, b] = score(points);
  const won = log.games.map((p) => gameWinner(p, setup.target));
  const games: [number, number] = [won.filter((w) => w === 0).length, won.filter((w) => w === 1).length];
  const need = gamesNeeded(setup.bestOf);
  const winner = games[0] >= need ? 0 : games[1] >= need ? 1 : null;
  const gameOver = won[g];
  const last = g === setup.bestOf - 1;
  const half = swapAt(setup.target);
  const halfPoint = points.findIndex((_, i) => Math.max(...score(points.slice(0, i + 1))) === half) + 1;
  const swapped = last && halfPoint > 0;

  const turns = servesPlayed(points.length, setup.target, log.expedite[g] ?? null, log.serveAgain);
  let server: Player;
  let receiver: Player;
  if (doubles) {
    const order = doublesOrders(setup, log)[g];
    server = order[turns % 4];
    receiver = order[(turns + 1) % 4];
    // In the last possible game the receiving pair changes its order when the first pair has half of the points.
    if (swapped) {
      const atSwap = servesPlayed(halfPoint, setup.target, log.expedite[g] ?? null, log.serveAgain);
      const next = order[atSwap % 4];
      const nextReceiver = partner(order[(atSwap + 1) % 4]);
      const newOrder: Order = [next, nextReceiver, partner(next), partner(nextReceiver)];
      server = newOrder[(turns - atSwap) % 4];
      receiver = newOrder[(turns - atSwap + 1) % 4];
    }
  } else {
    const first = (g % 2 === 0 ? setup.firstServer : other(setup.firstServer)) as Team;
    const team = (turns % 2 === 0 ? first : other(first)) as Team;
    server = { team, player: 0 };
    receiver = { team: other(team), player: 0 };
  }

  const wouldWin = (t: Team) => gameOver === null && gameWinner([...points, t], setup.target) === t;
  const gamePoint = wouldWin(0) ? 0 : wouldWin(1) ? 1 : null;
  return {
    game: g + 1,
    points: [a, b],
    games,
    server,
    receiver,
    left: ((g % 2 === 0) !== swapped ? 0 : 1) as Team,
    deuce: a === b && a >= setup.target - 1,
    gamePoint,
    matchPoint: gamePoint !== null && games[gamePoint] === need - 1 ? gamePoint : null,
    gameOver,
    winner,
    midGameSwap: swapped && points.length === halfPoint,
  };
}

/** A point for a team. After the end of a game the next point needs `nextGame` first. */
export function addPoint(setup: Setup, log: MatchLog, team: Team): MatchLog {
  if (matchState(setup, log).gameOver !== null) return log;
  return { ...log, games: [...log.games.slice(0, -1), [...log.games.at(-1)!, team]] };
}

export function nextGame(setup: Setup, log: MatchLog): MatchLog {
  const s = matchState(setup, log);
  if (s.gameOver === null || s.winner !== null) return log;
  const g = log.games.length;
  const expedite = [...log.expedite];
  // The expedite system stays until the end of the match.
  if (expedite[g - 1] !== null && expedite[g - 1] !== undefined) expedite[g] = 0;
  return { ...log, games: [...log.games, []], expedite };
}

/** Expedite play from the next point, until the end of the match. */
export function startExpedite(log: MatchLog, serveAgain: boolean): MatchLog {
  const g = log.games.length - 1;
  return { ...log, expedite: Object.assign([...log.expedite], { [g]: log.games[g].length }), serveAgain };
}

/** The rules do not start expedite play in a game with 18 points or more. The limit of the old game to 21 was not the same. */
export const canStartExpedite = (setup: Setup, log: MatchLog) =>
  (log.expedite.at(log.games.length - 1) ?? null) === null && (setup.target !== 11 || log.games.at(-1)!.length < 18);

/** Takes back the last step: a point, or the start of a game. */
export function undo(log: MatchLog): MatchLog {
  const current = log.games.at(-1)!;
  if (current.length) {
    const games = [...log.games.slice(0, -1), current.slice(0, -1)];
    const g = games.length - 1;
    const from = log.expedite[g];
    const expedite = from !== null && from !== undefined && from > games[g].length ? log.expedite.map((e, i) => (i === g ? null : e)) : log.expedite;
    return { ...log, games, expedite };
  }
  if (log.games.length === 1) return log;
  return { ...log, games: log.games.slice(0, -1), swapServer: log.swapServer.slice(0, log.games.length - 1), expedite: log.expedite.slice(0, log.games.length - 1) };
}

/** Longest run of points of each team, over all games. */
export function longestRuns(log: MatchLog): [number, number] {
  const best: [number, number] = [0, 0];
  for (const points of log.games) {
    let run = 0;
    points.forEach((p, i) => {
      run = i > 0 && points[i - 1] === p ? run + 1 : 1;
      best[p] = Math.max(best[p], run);
    });
  }
  return best;
}

export const packLog = (setup: Setup, log: MatchLog) => [
  1, setup.names, setup.bestOf, setup.target, setup.firstServer, log.games.map((g) => g.join("")), log.swapServer.map(Number), log.expedite, log.swapReceiver ? 1 : 0, log.serveAgain ? 1 : 0,
];

export function unpackLog(value: unknown): { setup: Setup; log: MatchLog } | null {
  if (!Array.isArray(value) || value[0] !== 1) return null;
  const [, names, bestOf, target, first, games, swap, expedite, swapReceiver, serveAgain] = value;
  const team = (t: unknown) => (Array.isArray(t) && (t.length === 1 || t.length === 2) && t.every((n) => typeof n === "string") ? t.map((n: string) => n.slice(0, 30)) : null);
  if (!Array.isArray(names) || !Array.isArray(games) || !games.length || games.length > 7) return null;
  const [a, b] = [team(names[0]), team(names[1])];
  if (!a || !b || a.length !== b.length || !BEST_OF.includes(bestOf) || ![11, 21].includes(target)) return null;
  if (!games.every((g) => typeof g === "string" && /^[01]{0,120}$/.test(g))) return null;
  return {
    setup: { names: [a, b], bestOf, target, firstServer: first === 1 ? 1 : 0 },
    log: {
      games: games.map((g: string) => [...g].map((c) => Number(c) as Team)),
      swapServer: Array.isArray(swap) ? swap.map(Boolean) : [],
      expedite: Array.isArray(expedite) ? expedite.map((e) => (Number.isInteger(e) ? e : null)) : [],
      swapReceiver: swapReceiver === 1,
      ...(serveAgain === 1 && { serveAgain: true }),
    },
  };
}

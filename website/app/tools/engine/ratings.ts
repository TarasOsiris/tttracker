// Rating rules of USA Table Tennis (guide of August 2025) and of the German TTR (description of September 2026).

/** USATT exchange chart: up to this rating difference, points when the higher rating wins, and when the lower rating wins. */
export const usattChart: { upTo: number; expected: number; upset: number }[] = [
  { upTo: 12, expected: 8, upset: 8 },
  { upTo: 37, expected: 7, upset: 10 },
  { upTo: 62, expected: 6, upset: 13 },
  { upTo: 87, expected: 5, upset: 16 },
  { upTo: 112, expected: 4, upset: 20 },
  { upTo: 137, expected: 3, upset: 25 },
  { upTo: 162, expected: 2, upset: 30 },
  { upTo: 187, expected: 2, upset: 35 },
  { upTo: 212, expected: 1, upset: 40 },
  { upTo: 237, expected: 1, upset: 45 },
  { upTo: Infinity, expected: 0, upset: 50 },
];

export type RatedMatch = { opponent: number; won: boolean };

/** Points that the player with rating `own` gains (or loses, below zero) in one match. */
export function usattExchange(own: number, match: RatedMatch): number {
  const points = chartPoints(own, match);
  return own < 100 ? Math.max(points, -3) : points;
}

/** The chart alone. The first pass uses it without the limit for ratings below 100, which belongs to the final pass. */
function chartPoints(own: number, { opponent, won }: RatedMatch): number {
  const row = usattChart.find((r) => Math.abs(own - opponent) <= r.upTo)!;
  const favourite = own >= opponent;
  const points = won === favourite ? row.expected : row.upset;
  return won ? points : 0 - points;
}

const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);
const mean = (n: number[]) => sum(n) / n.length;

/** The rating that the guide's best-wins / worst-losses formula gives. Null without a win. */
export function specialRating(matches: RatedMatch[]): number | null {
  const wins = matches.filter((m) => m.won).map((m) => m.opponent).sort((a, b) => b - a);
  const losses = matches.filter((m) => !m.won).map((m) => m.opponent).sort((a, b) => a - b);
  if (!wins.length) return null;
  if (!losses.length || losses[0] > wins[0]) return Math.round(mean(wins.slice(0, 2)));
  const used = [wins[0], losses[0]];
  for (let i = 1; i < Math.min(wins.length, losses.length); i++) {
    const [win, loss] = [wins[i], losses[i]];
    if (loss > win) break;
    // The guide's second example works only when the mean includes the pair that it is compared with.
    const m = mean([...used, win, loss]);
    if (win > m && loss > m) {
      used.push(win);
      break;
    }
    if (win < m && loss < m) {
      used.push(loss);
      break;
    }
    used.push(win, loss);
  }
  return Math.round(mean(used));
}

export type UsattResult = {
  /** Points for each match in the final pass, in the order of the input. */
  changes: number[];
  adjustment: "none" | "standard" | "special";
  /** The rating at the start of the final pass. */
  base: number;
  final: number;
};

/** All rated matches of one tournament. Opponents keep the rating that was entered. */
export function usattTournament(own: number, matches: RatedMatch[]): UsattResult {
  const first = matches.map((m) => chartPoints(own, m));
  const gain = sum(first);
  const fifties = matches.filter((_, i) => first[i] === 50);
  const special = gain >= 150 || fifties.length >= 3 || (fifties.length === 2 && sum(fifties.map((m) => m.opponent - own)) >= 700);
  const standard = gain >= 60 || (gain >= 40 && first.filter((p) => p >= 20).length >= 2);
  const base = special ? (specialRating(matches) ?? own) : standard ? own + gain : own;
  const changes = matches.map((m) => usattExchange(base, m));
  return { changes, adjustment: special ? "special" : standard ? "standard" : "none", base, final: base + sum(changes) };
}

/** Chance to win in the TTR system, 0 to 1. */
export const ttrChance = (own: number, opponent: number) => 1 / (1 + 10 ** ((opponent - own) / 150));

export type TtrConditions = { under30: boolean; under21: boolean; under16: boolean; inactive: boolean };
export const noConditions: TtrConditions = { under30: false, under21: false, under16: false, inactive: false };

/** 16, plus 4 for each condition. A player under 16 is also under 21. */
export const ttrConstant = (c: TtrConditions) => 16 + 4 * ([c.under30, c.under21 || c.under16, c.under16, c.inactive].filter(Boolean).length);

export function ttrEvent(own: number, matches: RatedMatch[], k: number) {
  const chances = matches.map((m) => ttrChance(own, m.opponent));
  const expected = sum(chances);
  const wins = matches.filter((m) => m.won).length;
  const change = Math.round((wins - expected) * k);
  return { chances, expected, wins, change, final: own + change };
}

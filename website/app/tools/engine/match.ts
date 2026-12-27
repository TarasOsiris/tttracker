// Length of a match: the scoreboard and the tournament use the same rule.
export const BEST_OF = [1, 3, 5, 7];
export const gamesNeeded = (bestOf: number) => Math.floor(bestOf / 2) + 1;

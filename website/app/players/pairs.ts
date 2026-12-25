/** The URL of a pairing. Alphabetical, so a change of rank between the two never moves the page. */
export const pairSlug = (a: string, b: string) => [a, b].sort().join("-vs-");

export type H2HPair = { slug: string; a: string; b: string; wins: [number, number] };

export const total = (p: H2HPair) => p.wins[0] + p.wins[1];

/** Pairs with enough meetings to be worth a search result; the rest have a page but stay out of the index. */
export const MIN_INDEXED = 3;

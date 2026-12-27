// Weight of a complete racket: blade, two cut rubbers and glue.

/** A measured rubber: a full sheet with its size, or a sheet cut for a 157 × 150 mm head. */
export type RubberSample = { id: string; name: string; kind: string; thickness: string; source: string } & (
  | { grams: number; sheet: [number, number] }
  | { cutGrams: number }
);

const T11 = "https://tabletennis11.com/en/blog/";
const DATABASE = "https://tabletennis-reviews.com/reference/rubber-sheet-mass-size-database/";

/** Single samples, not averages: two sheets of one rubber can differ by several grams. */
export const rubberSamples: RubberSample[] = [
  { id: "mx-p", name: "Tibhar Evolution MX-P", kind: "Tensor", thickness: "2.1–2.2 mm", cutGrams: 49, source: `${T11}tibhar-evolution-series-table-tennis-rubbers-review` },
  { id: "t05", name: "Butterfly Tenergy 05", kind: "Spring Sponge", thickness: "2.1 mm", grams: 71, sheet: [180, 167], source: DATABASE },
  { id: "t05fx", name: "Butterfly Tenergy 05 FX", kind: "Spring Sponge, soft", thickness: "1.7 mm", grams: 59, sheet: [180, 168], source: DATABASE },
  { id: "p1", name: "Nittaku Fastarc P-1", kind: "Tensor", thickness: "2.0 mm", cutGrams: 50, source: "https://tabletennis11.com/et_en/blog/post/nittaku-fastarc-p1-g1-c1-s1-table-tennis-rubbers-reviews" },
  { id: "g1", name: "Nittaku Fastarc G-1", kind: "Tensor", thickness: "2.0 mm", cutGrams: 49, source: "https://tabletennis11.com/et_en/blog/post/nittaku-fastarc-p1-g1-c1-s1-table-tennis-rubbers-reviews" },
  { id: "h3-50", name: "DHS Hurricane 3-50", kind: "Tacky", thickness: "2.10 mm", cutGrams: 48, source: `${T11}dhs-hurricane3-neo-3-50-provincial-review/` },
  { id: "spectol", name: "TSP Spectol Blue", kind: "Short pips", thickness: "1.8 mm", grams: 42, sheet: [166, 177], source: DATABASE },
  { id: "agenda", name: "Spinlord Agenda", kind: "Long pips, no sponge", thickness: "OX", grams: 19, sheet: [175, 175], source: DATABASE },
];

export const STANDARD_HEAD: [number, number] = [157, 150];
/** One MX-P sheet was weighed twice: 72 g at 179 × 168 mm, and 49 g on a 157 × 150 mm head. That gives the cut area, cm². */
export const CUT_AREA = (49 / 72) * 17.9 * 16.8;
/** One layer on each surface added 2 g in Butterfly's own test. */
export const GLUE = 2;

/** Weight of a sample on a blade head of this size, in grams. */
export function cutWeight(sample: RubberSample, head: [number, number] = STANDARD_HEAD): number {
  const scale = (head[0] * head[1]) / (STANDARD_HEAD[0] * STANDARD_HEAD[1]);
  const standard = "cutGrams" in sample ? sample.cutGrams : (sample.grams / ((sample.sheet[0] * sample.sheet[1]) / 100)) * CUT_AREA;
  return standard * scale;
}


/** A catalog blade with the weight that the maker prints: one value, or a range. */
export type BladeOption = { id: string; name: string; min: number; max: number };

export type Part = { /** An id from the list, or null for the visitor's own number. */ id: string | null; grams: number | null };
export type Racket = { blade: Part; forehand: Part; backhand: Part };

export const SPREAD = 3;

/** The heaviest part that the calculator accepts, g. */
export const MAX_GRAMS = 299;
export const validGrams = (g: number) => g >= 1 && g <= MAX_GRAMS;

/** Grams of each part, low and high. A rubber sample gets ± `SPREAD` grams, because sheets of one rubber differ. Null while a
 * weight is missing or outside the limits. */
export function racketRange(r: Racket, blades: BladeOption[]): { part: "blade" | "forehand" | "backhand" | "glue"; low: number; high: number }[] | null {
  const blade = r.blade.id ? blades.find((b) => b.id === r.blade.id) : r.blade.grams !== null && validGrams(r.blade.grams) ? { min: r.blade.grams, max: r.blade.grams } : undefined;
  const rubber = ({ id, grams }: Part): [number, number] | null => {
    const sample = id && rubberSamples.find((s) => s.id === id);
    if (sample) {
      const w = cutWeight(sample);
      return [w - SPREAD, w + SPREAD];
    }
    return grams === null || !validGrams(grams) ? null : [grams, grams];
  };
  const [f, b] = [rubber(r.forehand), rubber(r.backhand)];
  if (!blade || !f || !b) return null;
  return [
    { part: "blade", low: blade.min, high: blade.max },
    { part: "forehand", low: f[0], high: f[1] },
    { part: "backhand", low: b[0], high: b[1] },
    { part: "glue", low: GLUE, high: GLUE },
  ];
}

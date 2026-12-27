// Space around a table tennis table. All lengths in metres.
import { TABLE } from "./flight";

export type Level = { name: string; length: number; width: number; height: number; by: string; source: string };

const TTE = "https://www.tabletennisengland.co.uk/content/uploads/2024/09/05-Playing-Grades-and-Space-Requirements_update020924.pdf";
export const ITTF_STATUTES = "https://documents.ittf.sport/sites/default/files/public/2026-02/2026_Statutes_v1_consolidated_clean.pdf";

/** From the smallest to the largest playing area. */
export const levels: Level[] = [
  { name: "Recreation, practice and coaching", length: 8, width: 4, height: 3, by: "Table Tennis England, recommended minimum", source: TTE },
  { name: "Local league and club matches", length: 9, width: 4.5, height: 3, by: "Table Tennis England, recommended minimum", source: TTE },
  { name: "National open tournaments", length: 12, width: 6, height: 4, by: "Table Tennis England, Grade 4", source: TTE },
  { name: "World title events", length: 14, width: 7, height: 5, by: "ITTF Statutes 2026, 3.2.3.1", source: ITTF_STATUTES },
];

export type Room = { length: number; width: number; height: number };

export type Fit = {
  /** The table stands along the longer side of the room. */
  length: number;
  width: number;
  /** Free space behind each end line and beside each side line. Below zero, the table does not fit. */
  ends: number;
  sides: number;
  /** The best level that the room allows, or null. */
  level: Level | null;
  /** The next level, and what the room lacks for it. */
  next: { level: Level; length: number; width: number; height: number } | null;
  /** Number of tables of the lowest level that fit side by side or end to end. */
  tables: number;
};

/** A room in feet has rounded values, so one centimetre does not decide. */
const TOLERANCE = 0.01;

export function fit(room: Room): Fit {
  const [length, width] = room.length >= room.width ? [room.length, room.width] : [room.width, room.length];
  const ok = (l: Level) => length >= l.length - TOLERANCE && width >= l.width - TOLERANCE && room.height >= l.height - TOLERANCE;
  const reached = levels.filter(ok);
  const level = reached.at(-1) ?? null;
  const target = levels[reached.length] ?? null;
  const lack = (need: number, have: number) => (need - have > TOLERANCE ? need - have : 0);
  const base = levels[0];
  const count = (l: number, w: number) => Math.floor((l + TOLERANCE) / base.length) * Math.floor((w + TOLERANCE) / base.width);
  return {
    length, width,
    ends: (length - TABLE.length) / 2,
    sides: (width - TABLE.width) / 2,
    level,
    next: target && { level: target, length: lack(target.length, length), width: lack(target.width, width), height: lack(target.height, room.height) },
    tables: room.height >= base.height - TOLERANCE ? Math.max(count(length, width), count(width, length)) : 0,
  };
}

export const FEET = 0.3048;

/** Changes the unit of a length without a visible change of the size. A value next to a half foot becomes that half foot. */
export function convert(value: number, to: "ft" | "m"): number {
  if (to === "m") return Number((value * FEET).toFixed(2));
  const feet = value / FEET;
  const half = Math.round(feet * 2) / 2;
  return Math.abs(feet - half) < 0.03 ? half : Number(feet.toFixed(2));
}

/** 2.74 m -> "9′ 0″" */
export function feetInches(m: number): string {
  const inches = Math.round(m / 0.0254);
  return `${Math.floor(inches / 12)}′ ${inches % 12}″`;
}

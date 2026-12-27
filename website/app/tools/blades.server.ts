import { blades, brands } from "~/equipment/data";
import type { BladeOption } from "./engine/weight";

/** Catalog blades with a published weight, for the racket weight calculator. */
export function bladeOptions(): BladeOption[] {
  const brandName = new Map(brands.map((b) => [b.id, b.name]));
  return blades
    .flatMap((b) => (b.weightG ? [{ id: b.id, name: `${brandName.get(b.brandId)} ${b.name}`, min: b.weightG.min, max: b.weightG.max ?? b.weightG.min }] : []))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}

// Build-time access to the equipment data. Validates everything once, then hands each page only what it renders,
// so a blade page doesn't ship the whole catalog.
import { blades, brands, comparisons, glossary, guides, players, rubbers } from "./data";
import { type HardnessBand, hardnessBands } from "./hardness";
import { isKnown, setupLabel } from "./components/SetupCell";
import { DASH, bladeSpecLine, bladeVersusRows, construction, formatHardnessValue, rubberSpecLine, rubberVersusRows, scaleLabels } from "./labels";
import type { Blade, Brand, CardPhoto, Comparison, Image, Player, Rubber, RubberType, SetupSlot } from "./models";
import { smallImage } from "../lib/small-image";
import { validateEquipment } from "./validate";
import type { BladePoint } from "./components/GuideDiagrams";

validateEquipment({ brands, blades, rubbers, players, guides, glossary, comparisons });

const brandById = new Map(brands.map((b) => [b.id, b]));
const bladeById = new Map(blades.map((b) => [b.id, b]));
const rubberById = new Map(rubbers.map((r) => [r.id, r]));
const playerById = new Map(players.map((p) => [p.id, p]));

/** Lists get only what a small picture needs, without the credit and the source page. */
export const cardPhoto = (photo?: Image): CardPhoto | undefined => photo && { src: photo.src, width: photo.width, height: photo.height };

export type PlayerRef = { id: string; name: string; country: string; slots: SetupSlot[]; variant?: string; photo?: CardPhoto };

/** Who uses each catalog item, from the pro setups. */
const usage = new Map<string, PlayerRef[]>();
for (const p of players) {
  for (const slot of ["blade", "forehand", "backhand"] as const) {
    const s = p.setup[slot];
    if (!s.itemId) continue;
    const key = `${slot === "blade" ? "blade" : "rubber"}:${s.itemId}`;
    const list = usage.get(key) ?? [];
    // A player with the same rubber on both sides is listed once.
    const listed = list.find((r) => r.id === p.id);
    if (listed) {
      listed.slots.push(slot);
      if (listed.variant !== s.variant) listed.variant = undefined;
    }
    else list.push({ id: p.id, name: p.name, country: p.country, slots: [slot], variant: s.variant, photo: cardPhoto(p.photo) });
    usage.set(key, list);
  }
}
const usedBy = (kind: "blade" | "rubber", id: string) => usage.get(`${kind}:${id}`) ?? [];

export type BrandRef = Pick<Brand, "id" | "name" | "country" | "ratingNote" | "logo">;
const brandRef = (id: string): BrandRef => {
  const b = brandById.get(id)!;
  return { id: b.id, name: b.name, country: b.country, ratingNote: b.ratingNote, logo: b.logo };
};

export type BladeRow = Pick<
  Blade,
  | "id" | "name" | "brandId" | "layup" | "plies" | "fibers" | "fiberName" | "fiberPosition" | "thicknessMm" | "weightG"
  | "handles" | "manufacturerClass" | "status" | "summary" | "releaseYear" | "outerWood"
> & { photo?: CardPhoto; brandName: string; brandLogo?: Image; construction: string; proCount: number };

export type RubberRow = Pick<
  Rubber,
  | "id" | "name" | "brandId" | "type" | "tackiness" | "hardness" | "spongeThicknesses" | "status" | "summary" | "releaseYear"
  | "ittfApproved" | "topsheetColors" | "spongeColor"
> & { photo?: CardPhoto; brandName: string; brandLogo?: Image; bands: HardnessBand[]; proCount: number };

function bladeRow(b: Blade): BladeRow {
  return {
    id: b.id, name: b.name, brandId: b.brandId, layup: b.layup, plies: b.plies, fibers: b.fibers, fiberName: b.fiberName,
    fiberPosition: b.fiberPosition, thicknessMm: b.thicknessMm, weightG: b.weightG, handles: b.handles,
    manufacturerClass: b.manufacturerClass, status: b.status, summary: b.summary, releaseYear: b.releaseYear,
    photo: cardPhoto(b.photo), outerWood: b.outerWood,
    brandName: brandById.get(b.brandId)!.name, brandLogo: brandById.get(b.brandId)!.logo, construction: construction(b), proCount: usedBy("blade", b.id).length,
  };
}

function rubberRow(r: Rubber): RubberRow {
  return {
    id: r.id, name: r.name, brandId: r.brandId, type: r.type, tackiness: r.tackiness, hardness: r.hardness,
    spongeThicknesses: r.spongeThicknesses, status: r.status, summary: r.summary, releaseYear: r.releaseYear,
    ittfApproved: r.ittfApproved, photo: cardPhoto(r.photo), topsheetColors: r.topsheetColors, spongeColor: r.spongeColor,
    brandName: brandById.get(r.brandId)!.name, brandLogo: brandById.get(r.brandId)!.logo, bands: hardnessBands(r.hardness),
    proCount: usedBy("rubber", r.id).length,
  };
}

/**
 * Default explorer order: what the tracked pros use, then items with a photo and the most published specs, so the
 * first screen shows the best-documented, most relevant products rather than whichever brand sorts first.
 */
const bladeDetail = (b: BladeRow) =>
  [b.plies, b.thicknessMm, b.weightG, b.handles.length || null, b.fibers.length ? b.fiberPosition : "n/a"].filter((v) => v != null).length;
const rubberDetail = (r: RubberRow) =>
  [r.hardness, r.spongeThicknesses.length || null, r.topsheetColors?.length || null, r.tackiness].filter((v) => v != null).length;
const popular = <T extends { brandName: string; name: string; proCount: number; photo?: CardPhoto }>(detail: (row: T) => number) => (a: T, b: T) =>
  b.proCount - a.proCount ||
  Number(!!b.photo) - Number(!!a.photo) ||
  detail(b) - detail(a) ||
  a.brandName.localeCompare(b.brandName, "en") ||
  a.name.localeCompare(b.name, "en", { numeric: true });

const brandOptions = (ids: string[]) =>
  brands.filter((b) => ids.includes(b.id)).map((b) => ({ id: b.id, name: b.name, logo: b.logo }));

export function bladesPayload() {
  const rows = blades.map(bladeRow).sort(popular(bladeDetail));
  return { rows, brands: brandOptions([...new Set(blades.map((b) => b.brandId))]) };
}

export function rubbersPayload() {
  const rows = rubbers.map(rubberRow).sort(popular(rubberDetail));
  return { rows, brands: brandOptions([...new Set(rubbers.map((r) => r.brandId))]) };
}

function similarBlades(b: Blade): BladeRow[] {
  const target = construction(b);
  return blades
    .filter((o) => o.id !== b.id && construction(o) === target && o.fibers.join() === b.fibers.join())
    .map((o) => ({ o, d: Math.abs((o.thicknessMm ?? 99) - (b.thicknessMm ?? 99)) + (o.plies === b.plies ? 0 : 1) + (o.brandId === b.brandId ? 0 : 0.5) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, 6)
    .map(({ o }) => bladeRow(o));
}

function similarRubbers(r: Rubber): RubberRow[] {
  const bands = hardnessBands(r.hardness);
  return rubbers
    .filter((o) => o.id !== r.id && o.type === r.type)
    .map((o) => ({ o, d: (hardnessBands(o.hardness).some((x) => bands.includes(x)) ? 0 : 1) + (o.brandId === r.brandId ? 0 : 0.5) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, 6)
    .map(({ o }) => rubberRow(o));
}

const midWeight = (w: NonNullable<Blade["weightG"]>) => (w.max != null ? (w.min + w.max) / 2 : w.min);

/** Published thickness and weight of every other blade, for the "compared with the catalogue" strips. */
function bladeDistribution(exceptId: string) {
  const others = blades.filter((b) => b.id !== exceptId);
  return {
    thickness: others.flatMap((b) => (b.thicknessMm != null ? [b.thicknessMm] : [])),
    weight: others.flatMap((b) => (b.weightG ? [midWeight(b.weightG)] : [])),
  };
}

export function bladePayload(id: string) {
  const blade = bladeById.get(id);
  if (!blade) return null;
  return {
    blade,
    brand: brandRef(blade.brandId),
    usedBy: usedBy("blade", id),
    similar: similarBlades(blade),
    distribution: bladeDistribution(id),
    weightMid: blade.weightG ? midWeight(blade.weightG) : null,
    comparisons: comparisonLinks(id),
  };
}

export function rubberPayload(id: string) {
  const rubber = rubberById.get(id);
  if (!rubber) return null;
  return {
    rubber,
    brand: brandRef(rubber.brandId),
    bands: hardnessBands(rubber.hardness),
    usedBy: usedBy("rubber", id),
    similar: similarRubbers(rubber),
    comparisons: comparisonLinks(id),
  };
}

/** Starting points for the compare page; pairs whose items aren't in the catalog are dropped. */
const suggestedComparisons: { kind: "blade" | "rubber"; ids: string[] }[] = [
  { kind: "blade", ids: ["butterfly-viscaria", "butterfly-innerforce-layer-alc"] },
  { kind: "blade", ids: ["butterfly-fan-zhendong-alc", "butterfly-timo-boll-alc", "stiga-cybershape-carbon"] },
  { kind: "rubber", ids: ["butterfly-dignics-09c", "dhs-hurricane-3-neo"] },
  { kind: "rubber", ids: ["butterfly-tenergy-05", "tibhar-evolution-mx-p", "xiom-omega-vii-pro"] },
  { kind: "rubber", ids: ["butterfly-dignics-05", "butterfly-tenergy-05", "butterfly-zyre-03"] },
];

/** Everything the compare table can show, minus the prose. */
export function comparePayload() {
  const strip = <T extends Blade | Rubber>(item: T) => {
    const rest: Partial<T> = { ...item };
    delete rest.description;
    delete rest.facts;
    delete rest.sources;
    return rest as Omit<T, "description" | "facts" | "sources">;
  };
  return {
    blades: blades.map((b) => ({ ...strip(b), brandName: brandById.get(b.brandId)!.name, brandLogo: brandById.get(b.brandId)!.logo, construction: construction(b) })),
    rubbers: rubbers.map((r) => ({ ...strip(r), brandName: brandById.get(r.brandId)!.name, brandLogo: brandById.get(r.brandId)!.logo })),
    brands: brands.map((b) => brandRef(b.id)),
    articles: comparisonLinks(),
    suggestions: suggestedComparisons
      .filter((s) => s.ids.every((id) => (s.kind === "blade" ? bladeById : rubberById).has(id)))
      .map((s) => ({
        href: `/equipment/compare?ids=${s.ids.map((id) => `${s.kind}:${id}`).join(",")}`,
        label: s.ids.map((id) => (s.kind === "blade" ? bladeById : rubberById).get(id)!.name).join(" vs "),
        kind: s.kind,
      })),
  };
}

export type ResolvedSetupItem = Player["setup"]["blade"] & { brandName: string | null; brandLogo?: Image };
export type PlayerRow = Omit<Player, "setup" | "history" | "aliases" | "photo"> & { photo?: CardPhoto; setup: Record<SetupSlot, ResolvedSetupItem> };

function resolveSetup(p: Player): Record<SetupSlot, ResolvedSetupItem> {
  const resolve = (slot: SetupSlot): ResolvedSetupItem => {
    const s = p.setup[slot];
    const item = s.itemId ? (slot === "blade" ? bladeById.get(s.itemId) : rubberById.get(s.itemId)) : undefined;
    const brand = item ? brandById.get(item.brandId)! : undefined;
    return { ...s, brandName: brand?.name ?? null, brandLogo: brand?.logo };
  };
  return { blade: resolve("blade"), forehand: resolve("forehand"), backhand: resolve("backhand") };
}

function playerRow(p: Player): PlayerRow {
  const { id, name, country, gender, hand, grip, ranking, photo, lastVerified } = p;
  return { id, name, country, gender, hand, grip, ranking, photo: cardPhoto(photo), lastVerified, setup: resolveSetup(p) };
}

/** Most-used catalog items among the tracked players; a player counts once per item. */
function mostUsed(kind: "blade" | "rubber", lookup: Map<string, Blade | Rubber>) {
  return [...lookup.values()]
    .map((item) => {
      const brand = brandById.get(item.brandId)!;
      return { id: item.id, name: item.name, brandName: brand.name, brandLogo: brand.logo, photo: cardPhoto(item.photo), count: usedBy(kind, item.id).length };
    })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 6);
}

/** How many tracked setups use each brand, from slots that resolve to a catalog item; the rest are counted apart. */
function brandShare(slots: SetupSlot[]) {
  const counts = new Map<string, number>();
  let unresolved = 0;
  for (const p of players)
    for (const slot of slots) {
      const id = p.setup[slot].itemId;
      const item = id ? (slot === "blade" ? bladeById.get(id) : rubberById.get(id)) : undefined;
      if (item) counts.set(item.brandId, (counts.get(item.brandId) ?? 0) + 1);
      else unresolved++;
    }
  const rows = [...counts]
    .map(([id, count]) => ({ id, name: brandById.get(id)!.name, logo: brandById.get(id)!.logo, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  return { rows, unresolved, total: players.length * slots.length };
}

/** World ranking order; players without a tracked rank come last, by name. */
const rankOf = (p: Player) => p.ranking?.position ?? Number.POSITIVE_INFINITY;
const byRank = (a: Player, b: Player) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name);

export function prosPayload() {
  const sorted = [...players].sort(byRank);
  return {
    brandShare: { blades: brandShare(["blade"]), rubbers: brandShare(["forehand", "backhand"]) },
    rows: sorted.map(playerRow),
    topBlades: mostUsed("blade", bladeById),
    topRubbers: mostUsed("rubber", rubberById),
  };
}

/** A catalog item's page link and picture (the maker's photo, or the spec-drawn illustration), as ProductThumb takes them. */
export type ItemVisual = { href: string; photo?: CardPhoto; illustration: string; brandName: string };

function itemVisual(slot: SetupSlot, itemId: string | null | undefined): ItemVisual | null {
  if (!itemId) return null;
  const kind = slot === "blade" ? "blades" : "rubbers";
  const item = slot === "blade" ? bladeById.get(itemId) : rubberById.get(itemId);
  if (!item) return null;
  return { href: `/equipment/${kind}/${item.id}`, photo: cardPhoto(item.photo), illustration: illustrationUrl(kind, item.id), brandName: brandById.get(item.brandId)!.name };
}

const slotOrder: SetupSlot[] = ["blade", "forehand", "backhand"];


const thumb = (photo?: CardPhoto) => photo && smallImage(photo.src);

export type ProCard = {
  id: string;
  name: string;
  country: string;
  rank: number | null;
  photo?: CardPhoto;
  items: { slot: SetupSlot; label: string; image: string | null; unverified: boolean }[];
};

function proCard(p: Player): ProCard {
  const setup = resolveSetup(p);
  return {
    id: p.id, name: p.name, country: p.country, rank: p.ranking?.position ?? null, photo: cardPhoto(p.photo),
    items: slotOrder.map((slot) => {
      const visual = itemVisual(slot, setup[slot].itemId);
      return { slot, label: setupLabel(setup[slot]), image: visual && (thumb(visual.photo) ?? visual.illustration), unverified: isKnown(setup[slot]) && setup[slot].confidence === "unverified" };
    }),
  };
}

/** The highest-ranked players of each division, alternating men and women, for the home page and the hub. */
export function topProCards(perDivision: number): ProCard[] {
  const top = (gender: Player["gender"]) => players.filter((p) => p.ranking && p.gender === gender).sort(byRank).slice(0, perDivision);
  const [men, women] = [top("men"), top("women")];
  return men.flatMap((m, i) => (women[i] ? [m, women[i]] : [m])).map(proCard);
}

/** Setup cards for the given players, in the given order; ids that are not tracked are dropped. */
export const proCardsFor = (ids: string[]) => ids.flatMap((id) => playerById.get(id) ?? []).map(proCard);

type RecentSwitch = Pick<Player["history"][number], "date" | "precision" | "slot" | "confidence"> & {
  from: string; to: string; toItem: ItemVisual | null; player: Pick<ProCard, "id" | "name" | "country" | "photo">;
};

/** The newest documented equipment changes over all tracked players. */
function recentSwitches(limit: number): RecentSwitch[] {
  return players
    .flatMap((p) => p.history.filter((h) => h.toItemId && h.toItemId === p.setup[h.slot].itemId).map((h) => ({ h, p })))
    .sort((a, b) => b.h.date.localeCompare(a.h.date) || byRank(a.p, b.p) || slotOrder.indexOf(a.h.slot) - slotOrder.indexOf(b.h.slot))
    .filter(({ p }, i, all) => all.findIndex((s) => s.p.id === p.id) === i)
    .slice(0, limit)
    .map(({ h, p }) => ({
      date: h.date, precision: h.precision, slot: h.slot, confidence: h.confidence, from: h.from, to: h.to,
      toItem: itemVisual(h.slot, h.toItemId),
      player: { id: p.id, name: p.name, country: p.country, photo: cardPhoto(p.photo) },
    }));
}

const catalogSpecs = (slot: SetupSlot, itemId: string | null) => {
  if (!itemId) return null;
  if (slot === "blade") return bladeSpecLine(bladeById.get(itemId)!);
  return rubberSpecLine(rubberById.get(itemId)!);
};

type SharedSetup = { player: ProCard; shared: SetupSlot[] };

/** Players whose linked blade or rubbers are the same catalog items, most shared slots first. */
function sharedSetups(p: Player): SharedSetup[] {
  const shared = (o: Player) => slotOrder.filter((slot) => p.setup[slot].itemId && p.setup[slot].itemId === o.setup[slot].itemId);
  return players
    .filter((o) => o.id !== p.id)
    .map((o) => ({ o, slots: shared(o) }))
    .filter(({ slots }) => slots.length > 0)
    .sort((a, b) => b.slots.length - a.slots.length || Number(b.slots.includes("blade")) - Number(a.slots.includes("blade")) || byRank(a.o, b.o))
    .slice(0, 3)
    .map(({ o, slots }) => ({ player: proCard(o), shared: slots }));
}

export type ProTraits = ProCard & {
  hand: Player["hand"]; grip: Player["grip"];
  construction: string | null; forehandType: RubberType | null; backhandType: RubberType | null;
};

/** What the pro match page compares. A trait is null when the slot has no catalog item to read it from. */
export function proMatchPayload(): ProTraits[] {
  const rubberType = (id: string | null) => (id ? rubberById.get(id)!.type : null);
  return [...players].sort(byRank).map((p) => ({
    ...proCard(p),
    hand: p.hand,
    grip: p.grip,
    construction: p.setup.blade.itemId ? construction(bladeById.get(p.setup.blade.itemId)!) : null,
    forehandType: rubberType(p.setup.forehand.itemId),
    backhandType: rubberType(p.setup.backhand.itemId),
  }));
}

export type ResolvedSetupChange = Player["history"][number] & { fromItem: ItemVisual | null; toItem: ItemVisual | null };

export type LatestChange = Pick<Player["history"][number], "date" | "precision"> & {
  items: (Pick<Player["history"][number], "from" | "to" | "confidence"> & { slots: SetupSlot[] })[];
};

/** The newest documented changes that led to the current setup; the same change on both rubbers is one item. */
function latestChange(p: Player): LatestChange | null {
  const current = p.history.filter((h) => (h.toItemId ? h.toItemId === p.setup[h.slot].itemId : h.to === p.setup[h.slot].name));
  if (current.length === 0) return null;
  const date = current.map((h) => h.date).sort().at(-1)!;
  const items: LatestChange["items"] = [];
  const newest = slotOrder.flatMap((slot) => current.filter((h) => h.date === date && h.slot === slot));
  for (const { slot, from, to, confidence } of newest) {
    const same = items.find((o) => slot !== "blade" && !o.slots.includes("blade") && o.from === from && o.to === to && o.confidence === confidence);
    if (same) same.slots.push(slot);
    else items.push({ from, to, confidence, slots: [slot] });
  }
  return { date, precision: newest[0].precision, items };
}

export function playerPayload(id: string) {
  const player = playerById.get(id);
  if (!player) return null;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the raw setup ships resolved below
  const { history, setup: _raw, ...rest } = player;
  const setup = resolveSetup(player);
  const division = players.filter((p) => p.ranking && p.gender === player.gender).sort(byRank);
  const position = division.indexOf(player);
  const neighbour = (p: Player | undefined) => (p ? { id: p.id, name: p.name, rank: p.ranking!.position } : null);
  return {
    player: rest,
    setup,
    specs: {
      blade: catalogSpecs("blade", setup.blade.itemId),
      forehand: catalogSpecs("forehand", setup.forehand.itemId),
      backhand: catalogSpecs("backhand", setup.backhand.itemId),
    },
    /** Names for the page title, without the brand: the catalogue's name where there is one. */
    shortNames: Object.fromEntries(
      slotOrder.map((slot) => [slot, (slot === "blade" ? bladeById : rubberById).get(setup[slot].itemId ?? "")?.name ?? setup[slot].name]),
    ) as Record<SetupSlot, string>,
    latestChange: latestChange(player),
    comparisons: playerComparisons(player),
    similar: sharedSetups(player),
    previous: position > 0 ? neighbour(division[position - 1]) : null,
    next: position >= 0 ? neighbour(division[position + 1]) : null,
    setupVisuals: {
      blade: itemVisual("blade", setup.blade.itemId),
      forehand: itemVisual("forehand", setup.forehand.itemId),
      backhand: itemVisual("backhand", setup.backhand.itemId),
    },
    // Newest first; on the same date, blade before rubbers. History is written oldest first, so reversing before the
    // stable sort puts the later of two same-day entries on top.
    history: [...history]
      .reverse()
      .sort((x, y) => y.date.localeCompare(x.date) || slotOrder.indexOf(x.slot) - slotOrder.indexOf(y.slot))
      .map((h): ResolvedSetupChange => ({ ...h, fromItem: itemVisual(h.slot, h.fromItemId), toItem: itemVisual(h.slot, h.toItemId) })),
  };
}


export type SearchEntry = { label: string; kind: "Blade" | "Rubber" | "Player" | "Brand" | "Guide"; href: string; image?: string };

/** Everything the hub's search box can find, as compact rows. */
function searchIndex(): SearchEntry[] {
  const brandName = (id: string) => brandById.get(id)!.name;
  return [
    ...blades.map((b) => ({ label: `${brandName(b.brandId)} ${b.name}`, kind: "Blade" as const, href: `/equipment/blades/${b.id}`, image: thumb(b.photo) ?? illustrationUrl("blades", b.id) })),
    ...rubbers.map((r) => ({ label: `${brandName(r.brandId)} ${r.name}`, kind: "Rubber" as const, href: `/equipment/rubbers/${r.id}`, image: thumb(r.photo) ?? illustrationUrl("rubbers", r.id) })),
    ...players.map((p) => ({ label: p.name, kind: "Player" as const, href: `/equipment/pros/${p.id}`, image: thumb(p.photo) })),
    ...brands.map((b) => ({ label: b.name, kind: "Brand" as const, href: `/equipment/brands/${b.id}`, image: b.logo?.src })),
    ...guides.map((g) => ({ label: g.title, kind: "Guide" as const, href: `/equipment/guides/${g.slug}` })),
  ];
}

export function hubPayload() {
  const pros = prosPayload();
  return {
    search: searchIndex(),
    counts: { blades: blades.length, rubbers: rubbers.length, brands: brands.length, players: players.length },
    brands: brands.map((b) => ({
      id: b.id,
      name: b.name,
      country: b.country,
      logo: b.logo,
      blades: blades.filter((x) => x.brandId === b.id).length,
      rubbers: rubbers.filter((x) => x.brandId === b.id).length,
    })),
    topBlades: pros.topBlades,
    topRubbers: pros.topRubbers,
    pros: topProCards(4),
    switches: recentSwitches(6),
    guides: guides.map(({ slug, title, description }) => ({ slug, title, description })),
  };
}

export function brandPayload(id: string) {
  const brand = brandById.get(id);
  if (!brand) return null;
  const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, "en", { numeric: true });
  return {
    brand,
    blades: blades.filter((b) => b.brandId === id).map(bladeRow).sort(byName),
    rubbers: rubbers.filter((r) => r.brandId === id).map(rubberRow).sort(byName),
  };
}

export function guidesPayload() {
  return guides.map(({ slug, title, description }) => ({ slug, title, description }));
}

/** Every blade with a published thickness and weight; a weight range is plotted at its midpoint. */
function bladeScatter(): BladePoint[] {
  return blades
    .filter((b) => b.thicknessMm != null && b.weightG)
    .map((b) => ({
      name: b.name,
      brandName: brandById.get(b.brandId)!.name,
      href: `/equipment/blades/${b.id}`,
      thickness: b.thicknessMm!,
      weight: b.weightG!.max != null ? (b.weightG!.min + b.weightG!.max) / 2 : b.weightG!.min,
      group: b.fibers.length === 0 ? "all-wood" : b.fiberPosition === "outer" ? "outer" : b.fiberPosition === "inner" ? "inner" : "unstated",
    }));
}

export type FigureProduct = { href: string; name: string; brandName: string; brandLogo?: Image; photo?: Image; illustration: string; note?: string };

export function guidePayload(slug: string) {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return null;
  const terms = glossary.filter((t) => t.guide === slug);
  // Product figures carry only ids in the data; resolve them to names, photos and links here.
  const products: Record<string, FigureProduct> = {};
  for (const s of guide.sections) {
    if (s.figure?.type !== "products") continue;
    for (const it of s.figure.items) {
      const item = it.kind === "blade" ? bladeById.get(it.id)! : rubberById.get(it.id)!;
      const brand = brandById.get(item.brandId)!;
      products[`${it.kind}:${it.id}`] = {
        href: `/equipment/${it.kind}s/${it.id}`,
        name: item.name,
        brandName: brand.name,
        brandLogo: brand.logo,
        photo: item.photo,
        illustration: illustrationUrl(`${it.kind}s`, it.id),
        note: it.note,
      };
    }
  }
  // Data charts get their points only on the guide that shows them.
  const needsBlades = guide.sections.some((s) => s.figure?.type === "diagram" && s.figure.diagram === "blade-thickness-weight");
  const bladePoints = needsBlades ? bladeScatter() : [];
  return { guide, terms, products, bladePoints, others: guidesPayload().filter((g) => g.slug !== slug) };
}

export function glossaryPayload() {
  return [...glossary].sort((a, b) => a.term.localeCompare(b.term, "en"));
}

export const brandIds = brands.map((b) => b.id);
export const bladeIds = blades.map((b) => b.id);
export const rubberIds = rubbers.map((r) => r.id);
export const playerIds = players.map((p) => p.id);
export const guideSlugs = guides.map((g) => g.slug);

export function illustrationSubject(kind: "blades" | "rubbers", id: string) {
  if (kind === "blades") {
    const item = bladeById.get(id);
    return item ? { kind, item, title: `Illustration of the ${brandById.get(item.brandId)!.name} ${item.name} blade` } : null;
  }
  const item = rubberById.get(id);
  return item ? { kind, item, title: `Illustration of ${brandById.get(item.brandId)!.name} ${item.name} rubber` } : null;
}

export const illustrationUrl = (kind: "blades" | "rubbers", id: string) => `/equipment/img/${kind}/${id}.svg`;

/** Pros listed beside a product in a comparison article; its own page lists them all. */
const VERSUS_PROS = 8;

const comparisonKind = (c: Comparison) => c.kind ?? "blade";

/** One product of a comparison article: name, picture and the pros who use it. Only what the page renders. */
function versusSide(kind: ComparisonLink["kind"], id: string) {
  const item = kind === "blade" ? bladeById.get(id)! : rubberById.get(id)!;
  const brand = brandById.get(item.brandId)!;
  const pros = [...usedBy(kind, id)].sort((x, y) => byRank(playerById.get(x.id)!, playerById.get(y.id)!));
  return {
    id,
    name: item.name,
    href: `/equipment/${kind}s/${id}`,
    photo: item.photo,
    brand: { id: brand.id, name: brand.name, logo: brand.logo },
    illustration: illustrationUrl(`${kind}s`, id),
    pros: pros.slice(0, VERSUS_PROS),
    prosTotal: pros.length,
  };
}

/** The spec table of a comparison article, without the rows that neither maker publishes. */
function versusSpecs(kind: ComparisonLink["kind"], idA: string, idB: string) {
  const rows =
    kind === "blade"
      ? bladeVersusRows.map((r) => ({ label: r.label, a: r.value(bladeById.get(idA)!), b: r.value(bladeById.get(idB)!) }))
      : rubberVersusRows.map((r) => ({ label: r.label, a: r.value(rubberById.get(idA)!), b: r.value(rubberById.get(idB)!) }));
  return rows.filter((r) => r.a !== DASH || r.b !== DASH);
}

/** Whether the two hardness numbers in the table can be read against each other. */
function hardnessNote(a: Rubber, b: Rubber): string | null {
  if (!a.hardness || !b.hardness) return null;
  if (a.hardness.scale !== "unstated" && a.hardness.scale === b.hardness.scale)
    return `Both sponge hardness numbers are on the ${scaleLabels[a.hardness.scale]}, so you can compare them directly.`;
  const scale = (r: Rubber) =>
    r.hardness!.scale === "unstated"
      ? `${brandById.get(r.brandId)!.name} does not name the scale of its ${formatHardnessValue(r.hardness!)}`
      : `${brandById.get(r.brandId)!.name} states ${formatHardnessValue(r.hardness!)} on the ${scaleLabels[r.hardness!.scale]}`;
  return `Do not compare the two sponge hardness numbers. ${scale(a)}, and ${scale(b)}.`;
}

type ComparisonSide = { id: string; name: string; brandName: string };
export type ComparisonLink = { slug: string; kind: "blade" | "rubber"; a: ComparisonSide; b: ComparisonSide };

function comparisonLink(c: Comparison): ComparisonLink {
  const kind = comparisonKind(c);
  const side = (id: string) => {
    const item = (kind === "blade" ? bladeById : rubberById).get(id)!;
    return { id, name: item.name, brandName: brandById.get(item.brandId)!.name };
  };
  return { slug: c.slug, kind, a: side(c.a), b: side(c.b) };
}

/** All comparison articles, or those about one blade or rubber. */
export function comparisonLinks(itemId?: string): ComparisonLink[] {
  return comparisons.filter((c) => !itemId || c.a === itemId || c.b === itemId).map(comparisonLink);
}

/**
 * Articles about what a player uses, with the ones that also cover another item of theirs (the other side, or what
 * they used before) first. At most two for each item.
 */
function playerComparisons(p: Player): ComparisonLink[] {
  const current = [...new Set(slotOrder.flatMap((slot) => p.setup[slot].itemId ?? []))];
  const known = new Set([...current, ...p.history.flatMap((h) => [h.fromItemId, h.toItemId])]);
  const both = (c: ComparisonLink) => Number(known.has(c.a.id) && known.has(c.b.id));
  const links = current.flatMap((id) => comparisonLinks(id).sort((x, y) => both(y) - both(x)).slice(0, 2));
  return links.filter((c, i) => links.findIndex((o) => o.slug === c.slug) === i).sort((x, y) => both(y) - both(x));
}

export function versusPayload(slug: string) {
  const comparison = comparisons.find((c) => c.slug === slug);
  if (!comparison) return null;
  const kind = comparisonKind(comparison);
  const related = comparisons
    .filter((c) => c.slug !== slug && [c.a, c.b].some((id) => id === comparison.a || id === comparison.b))
    .map(comparisonLink);
  return {
    comparison,
    kind,
    a: versusSide(kind, comparison.a),
    b: versusSide(kind, comparison.b),
    specs: versusSpecs(kind, comparison.a, comparison.b),
    hardnessNote: kind === "rubber" ? hardnessNote(rubberById.get(comparison.a)!, rubberById.get(comparison.b)!) : null,
    related,
  };
}

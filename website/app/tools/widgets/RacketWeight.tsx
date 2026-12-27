import { useContext, useState } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";
import { LiveTool, useSaved, type OpenOwn } from "../components/live-tool";
import { EmbedContext, ShareBar, SharedNotice } from "../components/share-bar";
import { Field, inputClass, NumberField } from "../components/ui";
import { type BladeOption, MAX_GRAMS, type Part, type Racket, racketRange, rubberSamples, validGrams } from "../engine/weight";
import { cardFont, type Draw, fitText } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.weight;
const slots = ["blade", "forehand", "backhand"] as const;
type Slot = (typeof slots)[number];
const slotName = { blade: "Blade", forehand: "Forehand rubber", backhand: "Backhand rubber", glue: "Glue" };
const colours = { blade: "#b45309", forehand: "#dc2626", backhand: "#1f2937", glue: "#64748b" };

const pack = (r: Racket) => [1, ...slots.map((s) => r[s].id ?? r[s].grams)];
const unpackWith = (blades: BladeOption[]) => (value: unknown): Racket | null => {
  if (!Array.isArray(value) || value.length !== 4 || value[0] !== 1) return null;
  const parts = slots.map((slot, i): Part | null => {
    const v = value[i + 1];
    if (typeof v === "string") return (slot === "blade" ? blades : rubberSamples).some((x) => x.id === v) ? { id: v, grams: null } : null;
    return v === null || (typeof v === "number" && validGrams(v)) ? { id: null, grams: v } : null;
  });
  return parts.every((p) => p !== null) ? { blade: parts[0]!, forehand: parts[1]!, backhand: parts[2]! } : null;
};

const range = (low: number, high: number) => (Math.round(low) === Math.round(high) ? `${Math.round(low)} g` : `${Math.round(low)}–${Math.round(high)} g`);

/** The advice of TTRevolution, the only seller we found that prints numbers. */
const advice = [
  { name: "Defenders", low: 145, high: 175 },
  { name: "Attackers", low: 175, high: 190 },
];
const SCALE = { low: 130, high: 210 };
const at = (g: number) => `${((Math.min(SCALE.high, Math.max(SCALE.low, g)) - SCALE.low) / (SCALE.high - SCALE.low)) * 100}%`;

function PartField({ slot, part, blades, onChange }: { slot: Slot; part: Part; blades: BladeOption[]; onChange: (p: Part) => void }) {
  const options = slot === "blade" ? blades.map((b) => ({ id: b.id, label: `${b.name} (${range(b.min, b.max)})` })) : rubberSamples.map((r) => ({ id: r.id, label: `${r.name}, ${r.thickness} (${r.kind})` }));
  return (
    <fieldset className="min-w-0">
      <legend className="flex items-center gap-2 font-semibold"><span className="size-3 rounded-full border border-white/40" style={{ background: colours[slot] }} /> {slotName[slot]}</legend>
      <div className={cn("mt-2 grid gap-3", part.id === null && "sm:grid-cols-[minmax(0,1fr)_7.5rem]")}>
        <Field label={slot === "blade" ? "Model" : "Measured rubber"}>
          {(id) => (
            <select id={id} value={part.id ?? ""} onChange={(e) => onChange(e.target.value ? { id: e.target.value, grams: null } : { id: null, grams: part.grams ?? (slot === "blade" ? 86 : 48) })} className={cn(inputClass, "truncate")}>
              <option value="">I know the weight</option>
              {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          )}
        </Field>
        {part.id === null && <NumberField label={slot === "blade" ? "Weight" : "Cut weight"} unit="g" min={1} max={MAX_GRAMS} value={part.grams} onChange={(grams) => onChange({ id: null, grams })} />}
      </div>
    </fieldset>
  );
}

function Calculator({ start, openOwn, blades }: { start: Racket; openOwn: OpenOwn; blades: BladeOption[] }) {
  const [racket, setRacket] = useState(start);
  const embedded = useContext(EmbedContext);
  const parts = racketRange(racket, blades);
  const changed = useSaved(tool.key, parts ? pack(racket) : undefined);
  const low = parts?.reduce((n, p) => n + p.low, 0) ?? 0;
  const high = parts?.reduce((n, p) => n + p.high, 0) ?? 0;
  const middle = (low + high) / 2;
  const blade = blades.find((b) => b.id === racket.blade.id);

  const draw: Draw = (c) => {
    if (!parts) return;
    c.fillStyle = "#ffffff";
    c.font = cardFont(800, 150);
    c.fillText(`${Math.round(middle)} g`, 60, 290);
    c.fillStyle = "#aac7ff";
    c.font = cardFont(600, 30);
    c.fillText(`Estimate: ${range(low, high)}`, 64, 340);
    let x = 60;
    for (const p of parts) {
      const w = (((p.low + p.high) / 2) / middle) * 1080;
      c.fillStyle = { blade: "#f59e0b", forehand: "#ef4444", backhand: "#0b1220", glue: "#94a3b8" }[p.part];
      c.fillRect(x, 385, w - 4, 60);
      c.fillStyle = "#ffffff";
      if (w > 140) fitText(c, `${slotName[p.part]} ${Math.round((p.low + p.high) / 2)} g`, x + 4, 485, w - 14, 600, 24);
      x += w;
    }
  };

  return (
    <div>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared racket.</SharedNotice>}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 gap-6 rounded-3xl border bg-card p-4 sm:p-6">
          {slots.map((slot) => <PartField key={slot} slot={slot} part={racket[slot]} blades={blades} onChange={(p) => setRacket((r) => ({ ...r, [slot]: p }))} />)}
        </div>
        <div className="min-w-0 rounded-3xl border bg-card p-5 sm:p-6">
          {parts ? (
            <>
              <p className="text-sm text-muted-foreground">Complete racket</p>
              <p className="font-display text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl" role="status">{Math.round(middle)} g</p>
              <p className="mt-1 text-sm text-muted-foreground">{range(low, high) === `${Math.round(middle)} g` ? "From the weights that you entered, plus 2 g of glue." : `Expect ${range(low, high)}, because blades and sheets differ.`}</p>
              <div className="mt-6 flex h-9 gap-0.5 overflow-hidden rounded-xl" aria-hidden="true">
                {parts.map((p) => <span key={p.part} className={cn(p.part === "backhand" && "dark:ring-1 dark:ring-white/20 dark:ring-inset")} style={{ background: colours[p.part], width: `${((p.low + p.high) / 2 / middle) * 100}%` }} />)}
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm min-[26rem]:grid-cols-2">
                {parts.map((p) => (
                  <div key={p.part} className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-2 text-muted-foreground"><span className="size-2.5 shrink-0 rounded-full border border-white/40" style={{ background: colours[p.part] }} />{slotName[p.part].replace(" rubber", "")}</dt>
                    <dd className="font-semibold whitespace-nowrap tabular-nums">{range(p.low, p.high)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <p className="text-sm font-medium">Compared with one shop's advice</p>
                <div className="relative mt-2 h-16" role="img" aria-label={`${Math.round(middle)} g. TTRevolution gives 145 to 175 g for defenders and 175 to 190 g for attackers.`}>
                  <div className="absolute inset-x-0 top-7 h-2 rounded-full bg-secondary" />
                  {advice.map((a, i) => (
                    <div key={a.name} className="absolute top-7 text-center" style={{ left: at(a.low), width: `calc(${at(a.high)} - ${at(a.low)})` }}>
                      <div className={cn("h-2 border-x-2 border-card", i ? "bg-primary" : "bg-primary/50")} />
                      <span className="mt-1.5 block text-[11px] leading-tight whitespace-nowrap text-muted-foreground">{a.name}<br />{a.low}–{a.high} g</span>
                    </div>
                  ))}
                  <div className="absolute top-0 h-11 w-0.5 bg-foreground" style={{ left: at(middle) }}><span className="absolute -top-0.5 left-1.5 text-xs font-bold whitespace-nowrap">{Math.round(middle)} g</span></div>
                </div>
              </div>
              {blade && <p className="mt-6 text-sm"><Link to={`/equipment/blades/${blade.id}`} {...(embedded && { reloadDocument: true, target: "_blank", rel: "noopener" })} className="font-semibold text-primary hover:underline">See the {blade.name}</Link></p>}
            </>
          ) : (
            <p className="py-10 text-center text-muted-foreground">Enter the weight of each part, from 1 to {MAX_GRAMS} g.</p>
          )}
        </div>
      </div>
      {parts && <ShareBar tool={tool} state={pack(racket)} className="mt-6" picture={() => ({ title: blade ? `${blade.name} racket` : "My racket", text: "Table tennis racket weight", draw })} />}
    </div>
  );
}

export function RacketWeight({ blades }: { blades: BladeOption[] }) {
  const viscaria = blades.find((b) => b.id === "butterfly-viscaria") ?? blades[0];
  return (
    <LiveTool tool={tool.key} initial={{ blade: { id: viscaria.id, grams: null }, forehand: { id: "t05", grams: null }, backhand: { id: "t05", grams: null } }} unpack={unpackWith(blades)}>
      {(state, openOwn) => <Calculator start={state} openOwn={openOwn} blades={blades} />}
    </LiveTool>
  );
}

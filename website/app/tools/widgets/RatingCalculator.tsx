import { Plus, X } from "lucide-react";
import { useState } from "react";
import { cn } from "~/lib/utils";
import { LiveTool, useSaved, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { inputClass, NumberField, pillButton, Segmented, Slider, Stat, Toggle } from "../components/ui";
import { noConditions, type RatedMatch, type TtrConditions, ttrChance, ttrConstant, ttrEvent, usattTournament } from "../engine/ratings";
import { cardFont, type Draw } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.rating;
type System = "usatt" | "ttr";
type Entry = { id: number; opponent: number | null; won: boolean };
type State = { system: System; own: number | null; matches: Entry[]; conditions: TtrConditions };

const conditionKeys = ["under30", "under21", "under16", "inactive"] as const;
const examples: Record<System, { own: number; matches: [number, boolean][] }> = {
  usatt: { own: 1450, matches: [[1520, true], [1380, true], [1610, false]] },
  ttr: { own: 1450, matches: [[1520, true], [1380, true], [1560, false]] },
};
const entries = (m: [number, boolean][]): Entry[] => m.map(([opponent, won], id) => ({ id, opponent, won }));
const example = (system: System): State => ({ system, own: examples[system].own, matches: entries(examples[system].matches), conditions: noConditions });

const MAX = { matches: 30, rating: 3500 };
const valid = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n) && n > 0 && n <= MAX.rating;
const pack = (s: State) => [1, s.system === "usatt" ? 0 : 1, s.own, s.matches.map((m) => [m.opponent, m.won ? 1 : 0]), conditionKeys.map((k) => (s.conditions[k] ? 1 : 0))];
function unpack(value: unknown): State | null {
  if (!Array.isArray(value) || value[0] !== 1 || !Array.isArray(value[3]) || !Array.isArray(value[4])) return null;
  const matches = value[3].slice(0, MAX.matches).filter((m): m is [number, number] => Array.isArray(m) && valid(m[0]));
  if (!valid(value[2]) || !matches.length) return null;
  return {
    system: value[1] === 1 ? "ttr" : "usatt", own: value[2], matches: entries(matches.map(([o, w]) => [o, w === 1])),
    conditions: Object.fromEntries(conditionKeys.map((k, i) => [k, (value[4] as unknown[])[i] === 1])) as TtrConditions,
  };
}

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "±0");
const percent = (p: number) => (p > 0.99 ? "over 99%" : p < 0.01 ? "under 1%" : `${Math.round(p * 100)}%`);

type Outcome = { final: number; change: number; /** For each valid match. */ notes: string[]; lines: string[] };

function calculate(state: State, own: number, matches: RatedMatch[]): Outcome {
  if (state.system === "ttr") {
    const k = ttrConstant(state.conditions);
    const r = ttrEvent(own, matches, k);
    return {
      final: r.final, change: r.change, notes: r.chances.map((c) => `Chance to win: ${percent(c)}`),
      lines: [`Expected wins: ${r.expected.toFixed(2)}. Actual wins: ${r.wins}. Constant: ${k}.`, "All matches of one event count together, and the result is rounded one time."],
    };
  }
  const r = usattTournament(own, matches);
  const why = {
    none: "No adjustment. Each match uses your rating from before the tournament.",
    standard: `Standard adjustment: you gained enough points in the first pass, so your matches count again from ${r.base}.`,
    special: `Special adjustment: your wins show a much higher level, so your matches count again from ${r.base}.`,
  };
  return { final: r.final, change: r.final - own, notes: r.changes.map((c) => `${signed(c)} points`), lines: [why[r.adjustment]] };
}

function Calculator({ start, openOwn }: ToolProps<State>) {
  const [state, setState] = useState(start);
  const changed = state !== start;
  const { system, own, matches } = state;
  const ownOk = valid(own);
  const rated = matches.filter((m): m is Entry & { opponent: number } => valid(m.opponent));
  const outcome = ownOk && rated.length ? calculate(state, own, rated) : null;
  useSaved(tool.key, outcome ? pack({ ...state, matches: rated }) : null, changed && outcome !== null);

  const patch = (id: number, p: Partial<Entry>) => setState((s) => ({ ...s, matches: s.matches.map((m) => (m.id === id ? { ...m, ...p } : m)) }));
  const add = () => setState((s) => ({ ...s, matches: [...s.matches, { id: Math.max(-1, ...s.matches.map((m) => m.id)) + 1, opponent: null, won: true }] }));
  // The other system gets its own example, but only while the visitor still sees an example.
  const isExample = JSON.stringify(pack(state)) === JSON.stringify(pack(example(system)));
  const setSystem = (next: System) => setState((s) => (s.system === next ? s : isExample ? example(next) : { ...s, system: next }));
  const label = system === "usatt" ? "USATT rating" : "TTR";

  const draw: Draw = (c) => {
    if (!outcome || !ownOk) return;
    c.fillStyle = "#ffffff";
    c.font = cardFont(800, 170);
    c.fillText(`${outcome.final}`, 60, 330);
    const w = c.measureText(`${outcome.final}`).width;
    c.fillStyle = outcome.change >= 0 ? "#81c784" : "#ffb4ab";
    c.font = cardFont(800, 80);
    c.fillText(signed(outcome.change), 100 + w, 330);
    c.fillStyle = "#aac7ff";
    c.font = cardFont(600, 34);
    const wins = rated.filter((m) => m.won).length;
    c.fillText(`Before: ${own}. ${wins} ${wins === 1 ? "win" : "wins"} and ${rated.length - wins} ${rated.length - wins === 1 ? "loss" : "losses"}.`, 64, 410);
  };

  return (
    <div>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared calculation.</SharedNotice>}
      <Segmented label="Rating system" value={system} options={[{ value: "usatt", label: "USATT (United States)" }, { value: "ttr", label: "TTR (Germany)" }]} onChange={setSystem} />
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-3xl border bg-card p-4 sm:p-6">
          <NumberField label={`Your ${label} before the ${system === "usatt" ? "tournament" : "event"}`} min={1} max={MAX.rating} value={own} onChange={(v) => setState((s) => ({ ...s, own: v }))} className="max-w-64" />
          <p className="mt-6 mb-2 text-sm font-medium">Your matches</p>
          <ul className="grid gap-2">
            {matches.map((m, i) => {
              const at = rated.indexOf(m as (typeof rated)[number]);
              return (
                <li key={m.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 gap-y-1 rounded-2xl bg-secondary/60 p-2">
                  <input
                    type="number" inputMode="numeric" min={1} max={MAX.rating} value={m.opponent ?? ""} aria-label={`Rating of opponent ${i + 1}`} placeholder="Opponent"
                    onChange={(e) => patch(m.id, { opponent: e.target.value === "" ? null : Number(e.target.value) })} className={cn(inputClass, "tabular-nums")}
                  />
                  <span className="inline-flex rounded-full border bg-background p-0.5" role="group" aria-label={`Result against opponent ${i + 1}`}>
                    {[true, false].map((won) => (
                      <button
                        key={String(won)} type="button" aria-pressed={m.won === won} onClick={() => patch(m.id, { won })}
                        className={cn("h-10 cursor-pointer rounded-full px-3.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring/60", m.won === won ? (won ? "bg-[#2b7a30] text-white" : "bg-[#ba1a1a] text-white") : "text-muted-foreground hover:text-foreground")}
                      >
                        {won ? "Won" : "Lost"}
                      </button>
                    ))}
                  </span>
                  <button type="button" aria-label={`Remove match ${i + 1}`} disabled={matches.length === 1} onClick={() => setState((s) => ({ ...s, matches: s.matches.filter((x) => x.id !== m.id) }))} className="flex size-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-card hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 disabled:invisible"><X className="size-4" /></button>
                  <p className="col-span-full px-1 text-xs text-muted-foreground tabular-nums">{at >= 0 && outcome ? outcome.notes[at] : "Enter the rating of the opponent"}</p>
                </li>
              );
            })}
          </ul>
          {matches.length < MAX.matches && <button type="button" onClick={add} className={cn(pillButton, "mt-3")}><Plus /> Add a match</button>}
          {system === "ttr" && (
            <div className="mt-6 border-t pt-4">
              <p className="mb-1 text-sm font-medium">What applies to you? <span className="font-normal text-muted-foreground">Each one adds 4 to the constant.</span></p>
              <Toggle label="Fewer than 30 rated singles so far" checked={state.conditions.under30} onChange={(v) => setState((s) => ({ ...s, conditions: { ...s.conditions, under30: v } }))} />
              <Toggle label="Under 21 years old" checked={state.conditions.under21 || state.conditions.under16} onChange={(v) => setState((s) => ({ ...s, conditions: { ...s.conditions, under21: v, under16: v && s.conditions.under16 } }))} />
              <Toggle label="Under 16 years old" checked={state.conditions.under16} onChange={(v) => setState((s) => ({ ...s, conditions: { ...s.conditions, under16: v, under21: v || s.conditions.under21 } }))} />
              <Toggle label="No rated event in the last 365 days" hint="It counts for the first 15 singles after the break." checked={state.conditions.inactive} onChange={(v) => setState((s) => ({ ...s, conditions: { ...s.conditions, inactive: v } }))} />
            </div>
          )}
        </div>
        <div className="min-w-0 lg:sticky lg:top-24">
          <div className="rounded-3xl border bg-card p-5 sm:p-6" role="status">
            {outcome && ownOk ? (
              <>
                <p className="text-sm text-muted-foreground">New {label}</p>
                <p className="flex flex-wrap items-baseline gap-x-3 font-display font-extrabold tabular-nums">
                  <span className="text-5xl tracking-tight sm:text-6xl">{outcome.final}</span>
                  <span className={cn("text-2xl", outcome.change > 0 ? "text-[#2b7a30] dark:text-[#81c784]" : outcome.change < 0 ? "text-destructive" : "text-muted-foreground")}>{signed(outcome.change)}</span>
                </p>
                {outcome.lines.map((l) => <p key={l} className="mt-2 text-sm leading-relaxed text-muted-foreground">{l}</p>)}
              </>
            ) : <p className="py-6 text-center text-muted-foreground">Enter your rating and the rating of one opponent.</p>}
          </div>
          {ownOk && <NextMatch system={system} own={own} k={ttrConstant(state.conditions)} />}
        </div>
      </div>
      {outcome && <ShareBar tool={tool} state={pack({ ...state, matches: rated })} className="mt-6" picture={() => ({ title: `My new ${label}`, text: "Table tennis rating calculator", draw })} />}
    </div>
  );
}

/** What one match against a given opponent is worth. */
function NextMatch({ system, own, k }: { system: System; own: number; k: number }) {
  const [gap, setGap] = useState(50);
  const opponent = own + gap;
  const change = (won: boolean) => (system === "ttr" ? ttrEvent(own, [{ opponent, won }], k).change : usattTournament(own, [{ opponent, won }]).final - own);
  return (
    <div className="mt-4 rounded-3xl border bg-card p-5 sm:p-6">
      <p className="font-display font-bold">What is one match worth?</p>
      <div className="mt-2">
        <Slider label="Opponent" text={`${opponent} (${gap === 0 ? "same rating" : gap > 0 ? `${gap} higher` : `${-gap} lower`})`} min={-300} max={300} step={10} value={gap} onChange={setGap} />
      </div>
      <dl className={cn("grid gap-2", system === "ttr" ? "grid-cols-3" : "grid-cols-2")}>
        <Stat label="If you win" value={signed(change(true))} />
        <Stat label="If you lose" value={signed(change(false))} />
        {system === "ttr" && <Stat label="Chance" value={percent(ttrChance(own, opponent)).replace("over ", ">").replace("under ", "<")} />}
      </dl>
    </div>
  );
}

export function RatingCalculator() {
  return (
    <LiveTool tool={tool.key} initial={example("usatt")} unpack={unpack}>
      {(state, openOwn) => <Calculator start={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

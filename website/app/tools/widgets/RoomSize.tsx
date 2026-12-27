import { Check, X } from "lucide-react";
import { useState } from "react";
import { cn } from "~/lib/utils";
import { LiveTool, useSaved, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { NumberField, Segmented, Stat } from "../components/ui";
import { TABLE } from "../engine/flight";
import { convert, FEET, feetInches, fit, type Fit, type Level, levels, type Room } from "../engine/room";
import { cardFont, type Draw, fitText } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.room;
type Unit = "ft" | "m";
type State = { unit: Unit; /** As typed, in the unit. */ values: [number | null, number | null, number | null] };

const initial: State = { unit: "ft", values: [24, 14, 8] };
/** The same length in both units. */
const LIMIT = { ft: 200, m: 60.96 };
const pack = (s: State) => [1, s.unit, ...s.values];
function unpack(value: unknown): State | null {
  if (!Array.isArray(value) || value[0] !== 1 || (value[1] !== "ft" && value[1] !== "m")) return null;
  const values = value.slice(2, 5);
  if (values.length !== 3 || !values.every((v) => typeof v === "number" && v > 0 && v <= LIMIT[value[1] as Unit])) return null;
  return { unit: value[1], values: values as State["values"] };
}

const show = (metres: number, unit: Unit) => (unit === "m" ? `${metres.toFixed(2)} m` : feetInches(metres));
/** A length without a useless ending: 8 m and 9′, not 8.00 m and 9′ 0″. */
const size = (metres: number, unit: Unit) => (unit === "m" ? `${metres} m` : feetInches(metres).replace(" 0″", ""));

function toRoom({ unit, values }: State): Room | null {
  if (values.some((v) => v === null || !(v > 0) || v > LIMIT[unit])) return null;
  const [length, width, height] = values.map((v) => v! * (unit === "ft" ? FEET : 1));
  return { length, width, height };
}

/** What the free space means, in one line. */
function verdict(f: Fit, room: Room, unit: Unit): { ok: boolean; title: string; text: string } {
  const area = (l: Level) => `${size(l.length, unit)} × ${size(l.width, unit)}, height ${size(l.height, unit)}`;
  const step = `Table Tennis England gives ${area(levels[0])} as the minimum for recreation and practice.`;
  if (f.ends < 0 || f.sides < 0) return { ok: false, title: "The table does not fit", text: `A full-size table is ${size(TABLE.length, unit)} long and ${size(TABLE.width, unit)} wide. Look at a mini or midsize table.` };
  if (f.level) return { ok: true, title: f.level.name, text: `Your room has the space for this level (${area(f.level)}).${f.tables > 1 ? ` At the smallest level, ${f.tables} tables fit.` : ""}` };
  if (f.ends < 1 || f.sides < 0.6) return { ok: false, title: "The table fits, but there is not much space to play", text: `You can put the table there, but players hit the walls with the racket. ${step}` };
  const low = room.height < levels[0].height && f.length >= levels[0].length && f.width >= levels[0].width;
  return { ok: true, title: "Good for a relaxed game at home", text: low ? `The floor is large enough. The ceiling is lower than the recommended ${size(levels[0].height, unit)}, so high balls can touch it.` : `The table fits, with less space than the recommended minimum. ${step}` };
}

/** The room from above, to scale. Room walls, the free space and the table. */
function Plan({ f, unit }: { f: Fit; unit: Unit }) {
  const pad = Math.max(0.55, f.length * 0.07);
  const text = f.length * 0.028 + 0.08;
  const fits = f.ends >= 0 && f.sides >= 0;
  const [cx, cy] = [f.length / 2, f.width / 2];
  const recommended = levels[0];
  const shown = f.length >= recommended.length && f.width >= recommended.width;
  const grid = unit === "m" ? 1 : FEET * 2;
  return (
    <svg viewBox={`${-pad} ${-pad} ${f.length + pad * 2} ${f.width + pad * 2}`} className="max-h-[26rem] w-full" role="img" aria-label={`Room of ${show(f.length, unit)} by ${show(f.width, unit)} from above, with the table to scale`}>
      <defs>
        <pattern id="room-grid" width={grid} height={grid} patternUnits="userSpaceOnUse">
          <path d={`M${grid} 0H0V${grid}`} className="fill-none stroke-border" strokeWidth={0.015} />
        </pattern>
      </defs>
      <rect width={f.length} height={f.width} className="fill-surface-low" />
      <rect width={f.length} height={f.width} fill="url(#room-grid)" className="stroke-foreground" strokeWidth={0.06} />
      {shown && <rect x={cx - recommended.length / 2} y={cy - recommended.width / 2} width={recommended.length} height={recommended.width} className="fill-primary/8 stroke-primary" strokeWidth={0.025} strokeDasharray="0.12 0.1" />}
      <g className={cn(!fits && "opacity-60")}>
        <rect x={cx - TABLE.length / 2} y={cy - TABLE.width / 2} width={TABLE.length} height={TABLE.width} className={fits ? "fill-(--diagram-table)" : "fill-destructive"} />
        <rect x={cx - TABLE.length / 2 + 0.02} y={cy - TABLE.width / 2 + 0.02} width={TABLE.length - 0.04} height={TABLE.width - 0.04} className="fill-none stroke-card" strokeWidth={0.03} />
        <line x1={cx - TABLE.length / 2} x2={cx + TABLE.length / 2} y1={cy} y2={cy} className="stroke-card" strokeWidth={0.012} />
        <line x1={cx} x2={cx} y1={cy - TABLE.width / 2 - 0.1525} y2={cy + TABLE.width / 2 + 0.1525} className="stroke-foreground" strokeWidth={0.04} />
      </g>
      {fits && f.ends > 0.3 && (
        <g className="stroke-muted-foreground" strokeWidth={0.02}>
          <line x1={0.06} x2={f.ends - 0.06} y1={cy} y2={cy} /><line x1={f.length - f.ends + 0.06} x2={f.length - 0.06} y1={cy} y2={cy} />
        </g>
      )}
      <g className="fill-foreground font-sans font-medium" style={{ fontSize: text }} textAnchor="middle">
        <text x={cx} y={-pad * 0.35}>{show(f.length, unit)}</text>
        <text transform={`translate(${-pad * 0.35} ${cy}) rotate(-90)`}>{show(f.width, unit)}</text>
        {fits && f.ends > text * 3 && <text x={f.ends / 2} y={cy - text * 0.5}>{show(f.ends, unit)}</text>}
        {fits && f.sides > text * 1.4 && <text x={cx + TABLE.length / 4} y={f.sides / 2 + text * 0.35}>{show(f.sides, unit)}</text>}
      </g>
    </svg>
  );
}

const draw = (f: Fit, unit: Unit, line: string): Draw => (c) => {
  const s = Math.min(640 / f.length, 370 / f.width);
  const [w, h] = [f.length * s, f.width * s];
  const [x, y] = [60, 150 + (370 - h) / 2];
  c.fillStyle = "#24487c";
  c.fillRect(x, y, w, h);
  c.strokeStyle = "#ffffff";
  c.lineWidth = 4;
  c.strokeRect(x, y, w, h);
  c.fillStyle = "#4a94ff";
  c.fillRect(x + (w - TABLE.length * s) / 2, y + (h - TABLE.width * s) / 2, TABLE.length * s, TABLE.width * s);
  c.lineWidth = 2;
  c.strokeRect(x + (w - TABLE.length * s) / 2, y + (h - TABLE.width * s) / 2, TABLE.length * s, TABLE.width * s);
  const tx = x + w + 50;
  const max = 1140 - tx;
  c.fillStyle = "#ffffff";
  fitText(c, `${show(f.length, unit)} × ${show(f.width, unit)}`, tx, 240, max, 800, 44);
  c.fillStyle = "#aac7ff";
  c.font = cardFont(600, 26);
  c.fillText(`Behind the table: ${show(Math.max(0, f.ends), unit)}`, tx, 310, max);
  c.fillText(`Beside the table: ${show(Math.max(0, f.sides), unit)}`, tx, 355, max);
  c.fillStyle = "#ffffff";
  fitText(c, line, tx, 420, max, 700, 28);
};

function Calculator({ start, openOwn }: ToolProps<State>) {
  const [state, setState] = useState(start);
  const room = toRoom(state);
  const f = room && fit(room);
  const changed = useSaved(tool.key, room ? pack(state) : undefined);
  const { unit, values } = state;
  const setValue = (i: number) => (v: number | null) => setState((s) => ({ ...s, values: s.values.map((x, j) => (i === j ? v : x)) as State["values"] }));
  const setUnit = (next: Unit) => setState((s) => (s.unit === next ? s : { unit: next, values: s.values.map((v) => (v === null ? null : convert(v, next))) as State["values"] }));
  const step = unit === "m" ? 0.1 : 0.5;
  const result = f && verdict(f, room, unit);

  return (
    <div>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared room.</SharedNotice>}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <div className="grid min-w-0 gap-4 rounded-3xl border bg-card p-4 sm:p-5">
          <Segmented label="Unit" value={unit} options={[{ value: "ft", label: "Feet" }, { value: "m", label: "Metres" }]} onChange={setUnit} />
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {["Length", "Width", "Height"].map((label, i) => <NumberField key={label} label={label} unit={unit} min={step} max={LIMIT[unit]} step={step} value={values[i]} onChange={setValue(i)} />)}
          </div>
          {unit === "ft" && <p className="text-xs text-muted-foreground">Write 10 ft 6 in as 10.5.</p>}
        </div>
        <div className="min-w-0">
          {f && result ? (
            <>
              <div className="rounded-3xl border bg-card p-3 sm:p-4"><Plan f={f} unit={unit} /></div>
              <div className="mt-4 flex gap-3 rounded-2xl border p-4" role="status">
                <span className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-white", result.ok ? "bg-[#2b7a30]" : "bg-[#ba1a1a]")}>{result.ok ? <Check className="size-4" /> : <X className="size-4" />}</span>
                <div>
                  <p className="font-display text-lg leading-tight font-bold">{result.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{result.text}</p>
                  {f.level && f.next && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      For {f.next.level.name.toLowerCase()} you need {[f.next.length && `${show(f.next.length, unit)} more length`, f.next.width && `${show(f.next.width, unit)} more width`, f.next.height && `${show(f.next.height, unit)} more height`].filter(Boolean).join(", ")}.
                    </p>
                  )}
                </div>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <Stat label="Behind each end of the table" value={f.ends >= 0 ? show(f.ends, unit) : "None"} />
                <Stat label="Beside each side" value={f.sides >= 0 ? show(f.sides, unit) : "None"} />
              </dl>
            </>
          ) : (
            <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">Enter the length, the width and the height of the room, up to {LIMIT[unit]} {unit}.</p>
          )}
        </div>
      </div>
      {f && result && <ShareBar tool={tool} state={pack(state)} className="mt-6" picture={() => ({ title: "Does a table tennis table fit?", text: "Table tennis room size", draw: draw(f, unit, result.title) })} />}
    </div>
  );
}

export function RoomSize() {
  return (
    <LiveTool tool={tool.key} initial={initial} unpack={unpack}>
      {(state, openOwn) => <Calculator start={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

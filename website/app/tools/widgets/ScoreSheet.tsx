import { Download, Printer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LiveTool, useSaved, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { primaryButton, Segmented, TextField } from "../components/ui";
import { trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.scoreSheet;
const kinds = ["singles", "doubles", "team"] as const;
type Kind = (typeof kinds)[number];

/** Orders of play in the ITTF Statutes 2026, 3.7.6. */
const systems = [
  { name: "5 singles", order: ["A – X", "B – Y", "C – Z", "A – Y", "B – X"] },
  { name: "4 singles, doubles third", order: ["A – X", "B – Y", "Doubles", "A – Y", "B – X"] },
  { name: "Doubles first, 4 singles", order: ["Doubles B+C – Y+Z", "A – X", "C – Z", "A – Y", "B – X"] },
  { name: "6 singles, doubles fourth", order: ["A – X", "B – Y", "C – Z", "Doubles", "A – Y", "C – X", "B – Z"] },
];

type Sheet = { kind: Kind; bestOf: number; target: number; system: number; event: string; a: string; b: string };
const initial: Sheet = { kind: "singles", bestOf: 5, target: 11, system: 0, event: "", a: "", b: "" };

const pack = (s: Sheet) => [1, kinds.indexOf(s.kind), s.bestOf, s.target, s.system, s.event, s.a, s.b];
const has = (list: readonly unknown[], i: unknown) => typeof i === "number" && Number.isInteger(i) && i >= 0 && i < list.length;
function unpack(value: unknown): Sheet | null {
  if (!Array.isArray(value) || value[0] !== 1 || !has(kinds, value[1]) || ![3, 5, 7].includes(value[2]) || ![11, 21].includes(value[3]) || !has(systems, value[4])) return null;
  const [event, a, b] = [5, 6, 7].map((i) => (typeof value[i] === "string" ? value[i].slice(0, 60) : ""));
  return { kind: kinds[value[1]], bestOf: value[2], target: value[3], system: value[4], event, a, b };
}

/** Ready PDF files in public/tools/. `scripts/tool-files.mjs` prints them from this page. */
export const sheetFiles: { file: string; label: string; sheet: Sheet }[] = [
  { file: "table-tennis-score-sheet-singles.pdf", label: "Singles, best of 5", sheet: initial },
  { file: "table-tennis-score-sheet-singles-best-of-7.pdf", label: "Singles, best of 7", sheet: { ...initial, bestOf: 7 } },
  { file: "table-tennis-score-sheet-doubles.pdf", label: "Doubles, best of 5", sheet: { ...initial, kind: "doubles" } },
  { file: "table-tennis-score-sheet-21-points.pdf", label: "21 points, best of 3", sheet: { ...initial, bestOf: 3, target: 21 } },
  { file: "table-tennis-team-match-sheet.pdf", label: "Team match, 5 singles", sheet: { ...initial, kind: "team" } },
];
export const packSheet = pack;

const Blank = ({ label, value, className = "" }: { label: string; value?: string; className?: string }) => (
  <span className={`flex min-w-0 items-end gap-2 ${className}`}><span className="shrink-0 text-[11px] text-neutral-600">{label}</span><span className="h-5 min-w-0 flex-1 truncate border-b border-neutral-500 px-1 text-sm font-semibold">{value}</span></span>
);
const cell = "border border-neutral-400 px-1.5";
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

function MatchSheet({ s }: { s: Sheet }) {
  const doubles = s.kind === "doubles";
  const strip = s.target === 21 ? 25 : 16;
  const sides = [s.a, s.b];
  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-6">
        {sides.map((name, i) => (
          <div key={i} className="grid gap-3 border border-neutral-400 p-3">
            <p className="text-xs font-bold">{doubles ? "Pair" : "Player"} {i === 0 ? "A" : "B"}</p>
            <Blank label="Name" value={name} />
            {doubles && <Blank label="Name" />}
            <Blank label="Club" />
            <span className="flex items-center gap-4 text-[11px] text-neutral-700">
              {["Time-out", "Yellow", "Yellow-red"].map((x) => <span key={x} className="flex items-center gap-1.5"><span className="size-3.5 border border-neutral-500" />{x}</span>)}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm font-bold">Points</p>
      <p className="text-[11px] text-neutral-600">Cross out one number for each point. Write “S” next to the side that serves first{doubles ? ", and circle the first server and the first receiver" : ""}.</p>
      <table className="mt-2 w-full border-collapse text-[11px]">
        <tbody>
          {range(s.bestOf).map((g) => ["A", "B"].map((side, i) => (
            <tr key={`${g}${side}`} className={i === 0 ? "border-t-2 border-neutral-700" : ""}>
              {i === 0 && <th rowSpan={2} className={`${cell} w-14 text-start align-middle font-bold`}>Game {g}</th>}
              <td className={`${cell} w-9 font-semibold`}>{side}</td>
              <td className={cell}><span className="flex justify-between tabular-nums">{range(strip).map((n) => <span key={n} className={`w-4 text-center leading-6 ${n === s.target ? "font-bold" : n > s.target ? "text-neutral-500" : ""}`}>{n}</span>)}</span></td>
              <td className={`${cell} w-12`} />
            </tr>
          )))}
        </tbody>
      </table>
      <div className="mt-5 grid grid-cols-[1fr_auto] gap-6">
        <table className="border-collapse text-xs">
          <thead><tr><th className={`${cell} py-1 text-start`}>Result</th>{range(s.bestOf).map((g) => <th key={g} className={`${cell} py-1`}>{g}</th>)}<th className={`${cell} py-1`}>Games</th></tr></thead>
          <tbody>{["A", "B"].map((x) => <tr key={x}><th className={`${cell} h-8 text-start`}>{x}</th>{range(s.bestOf + 1).map((g) => <td key={g} className={cell} />)}</tr>)}</tbody>
        </table>
        <div className="grid w-56 content-between gap-3"><Blank label="Winner" /><Blank label="Signature A" /><Blank label="Signature B" /></div>
      </div>
    </>
  );
}

function TeamSheet({ s }: { s: Sheet }) {
  const { order } = systems[s.system];
  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-6">
        {[s.a, s.b].map((name, i) => (
          <div key={i} className="grid gap-3 border border-neutral-400 p-3">
            <Blank label={"Team"} value={name} />
            {(i === 0 ? ["A", "B", "C"] : ["X", "Y", "Z"]).map((l) => <Blank key={l} label={`Player ${l}`} />)}
            {order.some((o) => o.startsWith("Doubles")) && <Blank label="Doubles" />}
          </div>
        ))}
      </div>
      <table className="mt-5 w-full border-collapse text-xs">
        <thead><tr>{["", "Match", ...range(s.bestOf).map((g) => `Game ${g}`), "Games", "Score"].map((h, i) => <th key={i} className={`${cell} py-1.5 ${i === 1 ? "text-start" : ""}`}>{h}</th>)}</tr></thead>
        <tbody>
          {order.map((o, i) => (
            <tr key={i} className="h-12"><td className={`${cell} text-center font-semibold`}>{i + 1}</td><td className={`${cell} font-semibold whitespace-nowrap`}>{o}</td>{range(s.bestOf + 2).map((g) => <td key={g} className={`${cell} text-center text-neutral-400`}>:</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[11px] text-neutral-600">The match ends when a team has {Math.floor(order.length / 2) + 1} wins, unless the league plays all matches.</p>
      <div className="mt-6 grid grid-cols-3 gap-6"><Blank label="Winner" /><Blank label="Captain 1" /><Blank label="Captain 2" /></div>
      <div className="mt-6"><Blank label="Notes" /><div className="mt-7 border-b border-neutral-500" /></div>
    </>
  );
}

function Paper({ s }: { s: Sheet }) {
  return (
    <div className="score-sheet w-[46rem] bg-white p-8 font-sans text-black [color-scheme:light] print:w-full print:p-0">
      <div className="flex items-end justify-between gap-6 border-b-2 border-black pb-2">
        <p className="min-w-0 truncate font-display text-xl font-extrabold">{s.event || `Table tennis ${s.kind === "team" ? "team match" : `score sheet, ${s.kind}`}`}</p>
        <p className="shrink-0 text-xs">{s.kind === "team" ? systems[s.system].name : `Best of ${s.bestOf}, ${s.target} points`}</p>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-4"><Blank label="Date" /><Blank label="Time" /><Blank label="Table" /><Blank label="Round" /></div>
      {s.kind === "team" ? <TeamSheet s={s} /> : <MatchSheet s={s} />}
      <div className="mt-6 flex items-end justify-between gap-8 text-[10px] text-neutral-600"><Blank label="Umpire" className="w-72" /><span>ttapp.smashyapps.com/tools/score-sheet</span></div>
    </div>
  );
}

function Generator({ start, openOwn }: ToolProps<Sheet>) {
  const [s, setS] = useState(start);
  const changed = s !== start;
  useSaved(tool.key, pack(s), changed);
  const set = (patch: Partial<Sheet>) => setS((x) => ({ ...x, ...patch }));
  const team = s.kind === "team";
  return (
    <div>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared sheet.</SharedNotice>}
      <div className="no-print grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <div className="grid min-w-0 gap-5 rounded-3xl border bg-card p-4 sm:p-5">
          <Segmented label="Sheet" value={s.kind} options={kinds.map((k) => ({ value: k, label: k === "team" ? "Team match" : k === "singles" ? "Singles" : "Doubles" }))} onChange={(kind) => set({ kind })} />
          {team
            ? <Segmented label="Order of play" value={s.system} options={systems.map((x, i) => ({ value: i, label: x.name }))} onChange={(system) => set({ system })} />
            : <Segmented label="Points in a game" value={s.target} options={[11, 21].map((n) => ({ value: n, label: n }))} onChange={(target) => set({ target })} />}
          <Segmented label="Games in a match" value={s.bestOf} options={[3, 5, 7].map((n) => ({ value: n, label: `Best of ${n}` }))} onChange={(bestOf) => set({ bestOf })} />
          <TextField label="Event (optional)" value={s.event} maxLength={60} onChange={(event) => set({ event })} />
          <TextField label={team ? "First team (optional)" : "Player A (optional)"} value={s.a} maxLength={60} onChange={(a) => set({ a })} />
          <TextField label={team ? "Second team (optional)" : "Player B (optional)"} value={s.b} maxLength={60} onChange={(b) => set({ b })} />
          <button type="button" className={primaryButton} onClick={() => { trackTool(tool.key, "print"); window.print(); }}><Printer /> Print or save as PDF</button>
        </div>
        <div className="min-w-0">
          <div className="overflow-x-auto rounded-3xl border bg-neutral-200 p-3 dark:bg-neutral-800" tabIndex={0} role="region" aria-label="Preview of the sheet"><Preview><Paper s={s} /></Preview></div>
          <ShareBar tool={tool} state={pack(s)} className="mt-4" linkLabel="Copy link to this sheet" />
        </div>
      </div>
      <div className="hidden print:block"><Paper s={s} /></div>
    </div>
  );
}

const PAPER_WIDTH = 736;

/** Makes the paper smaller so that all of it fits. On a phone it stays large enough to read, and scrolls. */
function Preview({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.6);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setZoom(Math.min(1, Math.max(0.6, entry.contentRect.width / PAPER_WIDTH))));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  return <div ref={box}><div className="w-fit shadow-lg" style={{ zoom }}>{children}</div></div>;
}

export function ScoreSheet() {
  return (
    <>
      <ul className="no-print mb-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label="PDF files">
        {sheetFiles.map((f) => (
          <li key={f.file}>
            <a href={`/tools/${f.file}`} target="_blank" rel="noopener" onClick={() => trackTool(tool.key, "pdf")} className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary">
              <Download className="size-5 shrink-0 text-primary" /> {f.label} <span className="ms-auto text-xs font-medium text-muted-foreground">PDF, A4</span>
            </a>
          </li>
        ))}
      </ul>
      <h2 className="no-print mb-4 text-xl font-bold tracking-tight">Make your own sheet</h2>
      <LiveTool tool={tool.key} initial={initial} unpack={unpack}>
        {(state, openOwn) => <Generator start={state} openOwn={openOwn} />}
      </LiveTool>
    </>
  );
}

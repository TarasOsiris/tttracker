import { Pause, Play, RotateCcw } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "~/lib/utils";
import { LiveTool, useSaved, type OpenOwn } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { pillButton, primaryButton, Segmented, Slider, Stat, Toggle } from "../components/ui";
import { type Flight, type Outcome, type Sample, TABLE } from "../engine/flight";
import { limits, packShot, type Preset, presets, type ShotSettings, solve, type Solved, unpackShot } from "../engine/shots";
import { cardFont, type Draw, trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.spin;
const kmh = (ms: number) => Math.round(ms * 3.6);

/** Centimetres in the drawings. The side view shows 1.7 m behind the player's end line and 1.2 m behind the other one. */
const VIEW = { left: -170, right: 394, top: -118, bottom: 80 };
const NET = (TABLE.length / 2) * 100;

const visible = (path: Sample[]) => path.filter((s, i) => (i % 8 === 0 || i === path.length - 1) && s.p[0] <= 4.2);
const sidePath = (f: Flight) => visible(f.path).map((s) => `${(s.p[0] * 100).toFixed(1)},${(-s.p[2] * 100).toFixed(1)}`).join(" ");
const topPath = (f: Flight) => visible(f.path).map((s) => `${(s.p[0] * 100).toFixed(1)},${(-s.p[1] * 100).toFixed(1)}`).join(" ");
const landing = (f: Flight) => f.bounces.find((b) => b.p[0] >= TABLE.length / 2);

const outcomes: Record<Outcome, string> = {
  good: "On the table", net: "Into the net", long: "Too long", wide: "Wide of the table", "own-side": "Bounces on your own side",
  "missed-own-side": "Fault: the serve must touch your own side first", short: "Does not reach the net", under: "Hits the table from below",
};

/** On a phone the sliders are below the drawing, so the side view stays on the screen while the visitor moves them. */
const stays = "max-lg:[@media(min-height:600px)]:sticky max-lg:[@media(min-height:600px)]:top-18 z-10 rounded-2xl bg-background max-lg:shadow-lg";

const View = ({ name, className, children }: { name: string; className?: string; children: React.ReactNode }) => (
  <div className={cn("relative", className)}>{children}<span aria-hidden="true" className="absolute start-3 top-2 text-xs font-medium text-muted-foreground">{name}</span></div>
);

/** One or two sentences about what the spin did, compared with the same stroke without spin. */
function verdict({ flight, plain, possible, shot }: Solved): string {
  if (!possible) return "No direction puts this ball on the table. Add topspin, take away speed, or hit the ball at a higher point.";
  const [a, b] = [landing(flight), landing(plain)];
  if (flight.outcome !== "good") return "Change the direction, or let the tool find one.";
  if (!shot.topspin && !shot.sidespin) return "Without spin, only gravity and air resistance bend the path.";
  const speedUp = flight.speedOut! - flight.speedIn!;
  const bounce = speedUp > 0.2 ? " The ball leaves the bounce faster than it came." : speedUp < -0.5 ? " The bounce takes speed away." : "";
  if (plain.outcome !== "good" || !b) return `The same stroke without spin: ${outcomes[plain.outcome].toLowerCase()}.${bounce}`;
  const dx = Math.round((a!.p[0] - b.p[0]) * 100);
  const dy = Math.round(Math.abs(a!.p[1] - b.p[1]) * 100);
  const parts = [Math.abs(dx) >= 2 && `${Math.abs(dx)} cm ${dx < 0 ? "shorter" : "longer"}`, dy >= 2 && `${dy} cm to the side`].filter(Boolean);
  return parts.length ? `The spin makes the ball land ${parts.join(" and ")}.${bounce}` : `The spin does not change the landing point much.${bounce}`;
}

function Ball({ size, marker }: { size: number; marker?: boolean }) {
  return (
    <>
      <circle r={size} className="fill-[#ff9f1c] stroke-[#7a4300]" strokeWidth={size / 7} />
      {marker && <path d={`M${-size} 0A${size} ${size} 0 0 1 ${size} 0`} className="fill-white/80" />}
    </>
  );
}

function Views({ solved, ghost, playing, slow, onEnd }: { solved: Solved; ghost: boolean; playing: number; slow: boolean; onEnd: () => void }) {
  const { flight, plain, shot } = solved;
  const side = useRef<SVGGElement>(null);
  const spin = useRef<SVGGElement>(null);
  const top = useRef<SVGGElement>(null);
  const end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });

  useEffect(() => {
    const place = (s: Sample) => {
      side.current?.setAttribute("transform", `translate(${s.p[0] * 100} ${-s.p[2] * 100})`);
      top.current?.setAttribute("transform", `translate(${s.p[0] * 100} ${-s.p[1] * 100})`);
      // Real spin is a blur on a screen, so the drawn ball turns eight times slower than the flight.
      spin.current?.setAttribute("transform", `rotate(${(shot.topspin * 360 * s.t) / 8})`);
    };
    place(flight.path[0]);
    if (!playing) return;
    const visiblePath = flight.path.filter((s) => s.p[0] <= 4.2);
    const last = visiblePath.at(-1)!;
    const rate = slow ? 0.125 : 1;
    let frame = 0;
    let started: number | null = null;
    const step = (now: number) => {
      started ??= now;
      const t = ((now - started) / 1000) * rate;
      const i = Math.min(visiblePath.length - 1, Math.round(t / 0.001));
      place(visiblePath[i]);
      if (t < last.t) frame = requestAnimationFrame(step);
      else end.current();
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [flight, playing, slow, shot.topspin]);

  const start = flight.path[0].p;
  const showGhost = ghost && (shot.topspin !== 0 || shot.sidespin !== 0);
  const land = landing(flight);
  const label = `Side view: ${outcomes[flight.outcome]}. ${verdict(solved)}`;
  return (
    <div className="gap-3 max-lg:contents lg:grid">
      <View name="Side" className={stays}><svg viewBox={`${VIEW.left} ${VIEW.top} ${VIEW.right - VIEW.left} ${VIEW.bottom - VIEW.top}`} className="w-full overflow-hidden rounded-2xl bg-surface-low" role="img" aria-label={label}>
        <rect x={VIEW.left} y={76} width={VIEW.right - VIEW.left} height={10} className="fill-border" />
        <g className="fill-(--diagram-leg)"><rect x={38} y={2} width={5} height={74} /><rect x={231} y={2} width={5} height={74} /></g>
        <rect x={0} y={0} width={274} height={5} rx={1} className="fill-(--diagram-table)" />
        <rect x={NET - 1} y={-15.25} width={2} height={15.25} className="fill-(--diagram-net)" />
        {showGhost && <polyline points={sidePath(plain)} className="fill-none stroke-muted-foreground" strokeWidth={2} strokeDasharray="5 5" />}
        <polyline points={sidePath(flight)} className="fill-none stroke-[#e8590c] dark:stroke-[#ffa94d]" strokeWidth={3} strokeLinejoin="round" />
        {flight.bounces.map((b) => <ellipse key={b.t} cx={b.p[0] * 100} cy={0} rx={6} ry={2.2} className="fill-none stroke-[#e8590c] dark:stroke-[#ffa94d]" strokeWidth={1.5} />)}
        <g ref={side} transform={`translate(${start[0] * 100} ${-start[2] * 100})`}><g ref={spin}><Ball size={6.5} marker /></g></g>
      </svg></View>
      <View name="From above"><svg viewBox={`${VIEW.left} -92 ${VIEW.right - VIEW.left} 184`} className="w-full overflow-hidden rounded-2xl bg-surface-low" role="img" aria-label={`View from above.${land ? ` The ball lands ${Math.round((land.p[0] - TABLE.length / 2) * 100)} cm behind the net.` : ""}`}>
        <rect x={0} y={-76.25} width={274} height={152.5} className="fill-(--diagram-table) opacity-90" />
        <rect x={1} y={-75.25} width={272} height={150.5} className="fill-none stroke-white dark:stroke-background" strokeWidth={2} />
        <line x1={0} x2={274} y1={0} y2={0} className="stroke-white dark:stroke-background" strokeWidth={0.8} />
        <line x1={NET} x2={NET} y1={-91} y2={91} className="stroke-(--diagram-net)" strokeWidth={2.5} />
        {showGhost && <polyline points={topPath(plain)} className="fill-none stroke-foreground/50" strokeWidth={2} strokeDasharray="5 5" />}
        <polyline points={topPath(flight)} className="fill-none stroke-[#ffa94d] dark:stroke-[#c2410c]" strokeWidth={3} strokeLinejoin="round" />
        {flight.bounces.map((b) => <circle key={b.t} cx={b.p[0] * 100} cy={-b.p[1] * 100} r={5} className="fill-none stroke-[#ffa94d] dark:stroke-[#c2410c]" strokeWidth={1.5} />)}
        <g ref={top} transform={`translate(${start[0] * 100} ${-start[1] * 100})`}><Ball size={6.5} /></g>
      </svg></View>
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground" aria-hidden="true">
        <span className="inline-flex items-center gap-2"><span className="h-1 w-6 rounded bg-[#e8590c] dark:bg-[#ffa94d]" /> Your shot</span>
        {showGhost && <span className="inline-flex items-center gap-2"><span className="w-6 border-t-2 border-dashed border-muted-foreground" /> Same stroke, no spin</span>}
      </p>
    </div>
  );
}

const cardDraw = ({ flight, plain }: Solved, settings: ShotSettings): Draw => (c) => {
  const scale = 1080 / (VIEW.right - VIEW.left);
  c.save();
  c.translate(60 - VIEW.left * scale, 380);
  c.scale(scale, scale);
  c.beginPath();
  c.rect(VIEW.left, -122, VIEW.right - VIEW.left, 205);
  c.clip();
  c.fillStyle = "#5b7fb8";
  c.fillRect(0, 0, 274, 5);
  c.fillRect(38, 5, 4, 71);
  c.fillRect(231, 5, 4, 71);
  c.fillStyle = "#ffffff";
  c.fillRect(NET - 1, -15.25, 2, 15.25);
  const line = (f: Flight, colour: string, width: number, dash: number[]) => {
    c.beginPath();
    visible(f.path).forEach((s, i) => c[i ? "lineTo" : "moveTo"](s.p[0] * 100, -s.p[2] * 100));
    c.setLineDash(dash);
    c.strokeStyle = colour;
    c.lineWidth = width;
    c.stroke();
  };
  line(plain, "#8ea6cc", 1.6, [5, 5]);
  line(flight, "#ffa94d", 3, []);
  c.beginPath();
  c.arc(flight.path[0].p[0] * 100, -flight.path[0].p[2] * 100, 6.5, 0, Math.PI * 2);
  c.fillStyle = "#ff9f1c";
  c.fill();
  c.restore();
  c.font = cardFont(600, 26);
  c.fillStyle = "#ffffff";
  c.textAlign = "end";
  c.fillText(`${kmh(settings.speed)} km/h · ${spinText(settings.topspin)}`, 1140, 590);
};

const spinText = (rps: number) => (rps === 0 ? "no spin" : `${Math.abs(rps)} rev/s ${rps > 0 ? "topspin" : "backspin"}`);
const sideText = (rps: number) => (rps === 0 ? "none" : `${Math.abs(rps)} rev/s to the ${rps > 0 ? "left" : "right"}`);
const same = (a: ShotSettings, b: ShotSettings) => packShot(a).join() === packShot(b).join();

function Simulator({ initial, openOwn }: { initial: ShotSettings; openOwn: OpenOwn }) {
  const [settings, setSettings] = useState(initial);
  const [ghost, setGhost] = useState(true);
  const [slow, setSlow] = useState(true);
  const [playing, setPlaying] = useState(0);
  const deferred = useDeferredValue(settings);
  const solved = useMemo(() => solve(deferred), [deferred]);
  const changed = settings !== initial;
  useSaved(tool.key, packShot(settings), changed);

  const set = (patch: Partial<ShotSettings>) => {
    setPlaying(0);
    setSettings((s) => ({ ...s, ...patch }));
  };
  const pick = (p: Preset) => {
    setSettings(p.shot);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying((n) => n + 1);
    trackTool(tool.key, "preset");
  };
  const preset = presets.find((p) => same(p.shot, settings));
  const { flight, shot } = solved;
  const slider = (key: "speed" | "topspin" | "sidespin" | "height" | "distance" | "angle" | "aim") => ({ min: limits[key][0], max: limits[key][1], value: settings[key], onChange: (v: number) => set({ [key]: v }) });

  return (
    <div>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared shot.</SharedNotice>}
      <Segmented label="Example shots" value={preset?.id ?? ""} options={presets.map((p) => ({ value: p.id, label: p.name }))} onChange={(id) => pick(presets.find((p) => p.id === id)!)} />
      <p className="mt-3 min-h-5 text-sm text-muted-foreground">{preset?.note ?? "Your own shot."}</p>
      <div className="mt-4 flex flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
        <div className="min-w-0 max-lg:contents">
          <Views solved={solved} ghost={ghost} playing={playing} slow={slow} onEnd={() => setPlaying(0)} />
          <div className="flex flex-wrap items-center gap-2 lg:mt-4">
            <button type="button" className={primaryButton} onClick={() => setPlaying((n) => (n ? 0 : 1))}>{playing ? <><Pause /> Stop</> : <><Play /> Play the shot</>}</button>
            <Segmented hideLabel label="Speed of the animation" value={slow ? "slow" : "real"} options={[{ value: "slow", label: "8× slower" }, { value: "real", label: "Real speed" }]} onChange={(v) => setSlow(v === "slow")} />
          </div>
          <div className="rounded-2xl border p-4 lg:mt-5" role="status">
            <p className={cn("font-display text-lg font-bold", flight.outcome === "good" ? "text-[#2b7a30] dark:text-[#81c784]" : "text-destructive")}>{outcomes[flight.outcome]}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{verdict(solved)}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-3">
            <Stat label="Time to the other end line" value={flight.timeToEnd ? `${flight.timeToEnd.toFixed(2)} s` : "–"} />
            <Stat label="Speed at the bounce" value={flight.speedIn ? `${kmh(flight.speedIn)} → ${kmh(flight.speedOut!)}` : "–"} hint="km/h, before and after" />
            <Stat label="Angle at the bounce" value={flight.angleIn ? `${Math.round(flight.angleIn)}° → ${Math.round(flight.angleOut!)}°` : "–"} hint="before and after" />
            <Stat label="Space over the net" value={flight.netClearance && flight.netClearance > 0 ? `${Math.round(flight.netClearance * 100)} cm` : "–"} />
          </dl>
        </div>
        <div className="grid min-w-0 gap-4 rounded-3xl border bg-card p-4 sm:p-5">
          <Slider label="Speed" text={`${settings.speed} m/s · ${kmh(settings.speed)} km/h`} step={0.5} {...slider("speed")} />
          <Slider label="Topspin or backspin" text={spinText(settings.topspin)} ends={["Backspin", "Topspin"]} {...slider("topspin")} />
          <Slider label="Sidespin" text={sideText(settings.sidespin)} step={5} ends={["Right", "Left"]} {...slider("sidespin")} />
          <Slider label="Height of the contact" text={`${Math.abs(Math.round(settings.height * 100))} cm ${settings.height < 0 ? "below" : "above"} the table`} step={0.05} {...slider("height")} />
          <Slider label="Distance behind the table" text={`${Math.round(settings.distance * 100)} cm`} step={0.05} {...slider("distance")} />
          <div className="border-t pt-2">
            <Toggle label="Find the direction for me" hint="The tool looks for a low ball that lands on the table." checked={settings.auto} onChange={(auto) => set({ auto, angle: Math.round(shot.angle * 2) / 2, aim: Math.round(shot.aim * 2) / 2 })} />
          </div>
          {!settings.auto && (
            <>
              <Slider label="Angle up or down" text={`${settings.angle}°`} step={0.5} {...slider("angle")} />
              <Slider label="Angle to the side" text={settings.aim === 0 ? "straight" : `${Math.abs(settings.aim)}° ${settings.aim > 0 ? "left" : "right"}`} step={0.5} {...slider("aim")} />
            </>
          )}
          <Toggle label="Compare with no spin" checked={ghost} onChange={setGhost} />
          <Toggle label="Serve" hint="The ball must touch your own side first." checked={settings.serve} onChange={(serve) => set({ serve })} />
        </div>
      </div>
      <ShareBar
        tool={tool} state={packShot(settings)} className="mt-6"
        picture={() => ({ title: preset ? `${preset.name}: with and without spin` : "My shot, with and without spin", text: "Table tennis spin simulator", draw: cardDraw(solved, settings) })}
      >
        {!same(settings, presets[0].shot) && <button type="button" className={pillButton} onClick={() => set(presets[0].shot)}><RotateCcw /> Reset</button>}
      </ShareBar>
    </div>
  );
}

export function SpinSimulator() {
  return (
    <LiveTool tool={tool.key} initial={presets[0].shot} unpack={unpackShot}>
      {(state, openOwn) => <Simulator initial={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

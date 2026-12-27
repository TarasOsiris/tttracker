import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "~/lib/utils";
import { LiveTool, readSaved, useSaved, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { primaryButton, Segmented } from "../components/ui";
import { ballTimes } from "../engine/ball-times";
import { cardFont, type Draw, trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.reaction;
const ROUNDS = 5;
const SLOWEST = 9999;
type Mode = "choice" | "simple";
type Side = "left" | "right";
type Result = { mode: Mode; times: number[]; mistakes: number };
type State = { result: Result | null; best: Record<Mode, number | null> };

const mean = (n: number[]) => Math.round(n.reduce((a, b) => a + b, 0) / n.length);
const blank: State = { result: null, best: { choice: null, simple: null } };
const okTime = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n) && n >= 80 && n <= SLOWEST;
const pack = (s: State) => [1, s.result ? [s.result.mode === "choice" ? 0 : 1, s.result.times, s.result.mistakes] : 0, s.best.choice, s.best.simple];
function unpack(value: unknown): State | null {
  if (!Array.isArray(value) || value[0] !== 1) return null;
  const r = value[1];
  const result: Result | null = Array.isArray(r) && Array.isArray(r[1]) && r[1].length === ROUNDS && r[1].every(okTime) ? { mode: r[0] === 1 ? "simple" : "choice", times: r[1], mistakes: Number.isInteger(r[2]) ? Math.min(99, Math.max(0, r[2])) : 0 } : null;
  return { result, best: { choice: okTime(value[2]) ? value[2] : null, simple: okTime(value[3]) ? value[3] : null } };
}

type Phase = { at: "idle" } | { at: "wait" } | { at: "early" } | { at: "ball"; side: Side } | { at: "hit"; ms: number } | { at: "wrong" };

function Test({ start, openOwn }: ToolProps<State>) {
  const [mode, setMode] = useState<Mode>(start.result?.mode ?? "choice");
  // The best times are always the visitor's own, also after a link from a friend.
  const [first] = useState<State>(() => (openOwn ? { ...start, best: readSaved(tool.key, unpack)?.best ?? blank.best } : start));
  const [saved, setSaved] = useState(first);
  const [phase, setPhase] = useState<Phase>({ at: "idle" });
  const [times, setTimes] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const shown = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const frame = useRef(0);
  const changed = saved !== first;
  useSaved(tool.key, pack(saved), changed);
  const running = phase.at !== "idle";
  const result = saved.result?.mode === mode ? saved.result : null;

  const nextBall = useCallback(() => {
    clearTimeout(timer.current);
    setPhase({ at: "wait" });
    timer.current = setTimeout(() => {
      setPhase({ at: "ball", side: Math.random() < 0.5 ? "left" : "right" });
      // The clock starts with the frame that shows the ball, not with the timer.
      frame.current = requestAnimationFrame(() => { frame.current = requestAnimationFrame((now) => { shown.current = now; }); });
      shown.current = performance.now();
    }, 1200 + Math.random() * 2300);
  }, []);
  useEffect(() => () => { clearTimeout(timer.current); cancelAnimationFrame(frame.current); }, []);

  const begin = () => {
    setTimes([]);
    setMistakes(0);
    trackTool(tool.key, `start_${mode}`);
    nextBall();
  };
  const press = (side: Side, at: number) => {
    if (phase.at === "wait") {
      clearTimeout(timer.current);
      setMistakes((m) => m + 1);
      setPhase({ at: "early" });
    } else if (phase.at === "ball") {
      if (mode === "choice" && side !== phase.side) {
        setMistakes((m) => m + 1);
        setPhase({ at: "wrong" });
      } else {
        const ms = Math.min(SLOWEST, Math.max(1, Math.round(at - shown.current)));
        // Faster than any human reaction: the press started before the ball.
        if (ms < 100) {
          setMistakes((m) => m + 1);
          setPhase({ at: "early" });
          return;
        }
        const all = [...times, ms];
        setTimes(all);
        if (all.length === ROUNDS) {
          setPhase({ at: "idle" });
          setSaved((s) => ({ result: { mode, times: all, mistakes }, best: { ...s.best, [mode]: Math.min(s.best[mode] ?? Infinity, mean(all)) } }));
          trackTool(tool.key, "finish");
        } else setPhase({ at: "hit", ms });
      }
    } else if (phase.at !== "idle") nextBall();
  };

  const keys = useRef(press);
  useEffect(() => { keys.current = press; });
  useEffect(() => {
    if (!running) return;
    const onKey = (e: KeyboardEvent) => {
      const side = e.key === "ArrowLeft" ? "left" : e.key === "ArrowRight" ? "right" : null;
      if ((!side && e.key !== " ") || e.repeat) return;
      e.preventDefault();
      keys.current(side ?? "left", e.timeStamp);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running]);

  const text: Record<Phase["at"], string> = {
    idle: "", wait: "Wait for the ball…", ball: "", early: "Too early. Tap to try again.", wrong: "Wrong side. Tap to try again.",
    hit: phase.at === "hit" ? `${phase.ms} ms. Tap for the next ball.` : "",
  };
  const average = result && mean(result.times);

  const draw: Draw = (c) => {
    if (!result || !average) return;
    c.fillStyle = "#ffffff";
    c.font = cardFont(800, 170);
    c.fillText(`${average} ms`, 60, 310);
    c.font = cardFont(600, 32);
    c.fillStyle = "#aac7ff";
    c.fillText(result.mode === "choice" ? "Average of 5 balls to the left or the right" : "Average of 5 balls", 64, 370);
    ballTimes.slice(0, 3).forEach((b, i) => {
      const y = 430 + i * 40;
      c.fillStyle = "#24487c";
      c.fillRect(420, y - 20, 640, 22);
      c.fillStyle = b.ms > average ? "#81c784" : "#ff7a70";
      c.fillRect(420, y - 20, Math.min(640, b.ms * 1.3), 22);
      c.fillStyle = "#ffffff";
      c.font = cardFont(600, 24);
      c.fillText(b.name, 64, y);
      c.fillText(`${b.ms} ms`, 1075, y);
    });
  };

  return (
    <div>
      {!changed && result && <SharedNotice openOwn={openOwn}>You see a shared result: {average} ms. Can you beat it?</SharedNotice>}
      <Segmented label="Test" value={mode} options={[{ value: "choice", label: "Forehand or backhand" }, { value: "simple", label: "Reaction only" }]} onChange={(m) => { clearTimeout(timer.current); setPhase({ at: "idle" }); setTimes([]); setMode(m); }} />
      <p className="mt-2 text-sm text-muted-foreground">{mode === "choice" ? "The ball comes to the left or to the right. Tap that half, or press ← or →." : "Tap anywhere, or press the space bar, when you see the ball."}</p>
      <div className="relative mt-4 h-[min(60dvh,26rem)] touch-manipulation overflow-hidden rounded-3xl bg-[#0c1d38] select-none">
        <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <polygon points="130,90 270,90 400,260 0,260" className="fill-[#24569f]" /><line x1={200} x2={200} y1={90} y2={260} stroke="#fff" strokeOpacity={0.5} /><rect x={112} y={72} width={176} height={20} fill="#fff" fillOpacity={0.25} /><line x1={112} x2={288} y1={72} y2={72} stroke="#fff" strokeWidth={2} />
        </svg>
        {phase.at === "ball" && <span className={cn("absolute top-1/2 size-24 -translate-1/2 rounded-full bg-[#ff9f1c] shadow-[0_0_0_10px_rgb(255_159_28/0.3)] sm:size-32", mode === "simple" ? "left-1/2" : phase.side === "left" ? "left-1/4" : "left-3/4")} />}
        {running ? (
          <>
            {(["left", "right"] as const).map((side) => (
              <button key={side} type="button" tabIndex={-1} onPointerDown={(e) => { e.preventDefault(); press(side, e.timeStamp); }} aria-label={side === "left" ? "Left half" : "Right half"} className={cn("absolute inset-y-0 w-1/2 cursor-pointer", side === "left" ? "left-0" : "right-0")} />
            ))}
            <p className="pointer-events-none absolute inset-x-0 top-5 text-center text-lg font-bold text-white sm:text-xl" role="status">{text[phase.at]}</p>
            <p className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-2">{Array.from({ length: ROUNDS }, (_, i) => <span key={i} className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums", times[i] ? "bg-white text-[#0c1d38]" : "bg-white/20 text-white")}>{times[i] ?? i + 1}</span>)}</p>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/35 p-4 text-center text-white">
            {result && average && <div role="status"><p className="font-display text-6xl font-extrabold tabular-nums">{average} ms</p><p className="mt-1 text-sm">{result.times.join(" · ")} ms{result.mistakes ? `, ${result.mistakes} ${result.mistakes === 1 ? "mistake" : "mistakes"}` : ""}</p></div>}
            <button type="button" onClick={begin} className={cn(primaryButton, "h-12 border-white bg-white px-7 text-base text-[#0c1d38] hover:border-white hover:bg-white/90")}>{result ? "Try again" : "Start: 5 balls"}</button>
            {saved.best[mode] && <p className="text-sm text-white/80">Your best average: {saved.best[mode]} ms</p>}
          </div>
        )}
      </div>

      <section className="mt-6 rounded-3xl border bg-card p-4 sm:p-6">
        <h2 className="text-lg font-bold tracking-tight">{average ? "Which balls give you enough time?" : "How much time does a ball give you?"}</h2>
        <p className="mt-1 text-sm text-muted-foreground">Time from the opponent's racket to your end of the table, from our <a href="/tools/spin-simulator" className="font-medium text-primary hover:underline">spin simulator</a>.{average ? " The line is your average reaction. What stays is the time for your stroke." : ""}</p>
        <ul className="relative mt-4 grid gap-3">
          {ballTimes.map((b) => {
            const rest = average ? b.ms - average : null;
            return (
              <li key={b.id} className="text-sm">
                <span className="flex flex-wrap justify-between gap-x-3"><span className="font-medium">{b.name} <span className="font-normal text-muted-foreground">{b.kmh} km/h</span></span><span className="font-semibold tabular-nums">{b.ms} ms{rest !== null && <span className={cn("ms-2 font-medium", rest > 0 ? "text-[#2b7a30] dark:text-[#81c784]" : "text-destructive")}>{rest > 0 ? `${rest} ms for the stroke` : `${-rest} ms too late`}</span>}</span></span>
                <span className="relative mt-1.5 block h-3 rounded-full bg-secondary">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (b.ms / 750) * 100)}%` }} />
                  {average && <span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${Math.min(100, (average / 750) * 100)}%` }} />}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      {result && <ShareBar tool={tool} state={pack({ result, best: blank.best })} className="mt-6" linkLabel="Challenge a friend" picture={() => ({ title: "My table tennis reaction time", text: `My reaction time: ${average} ms`, draw })} />}
    </div>
  );
}

export function ReactionTest() {
  return (
    <LiveTool tool={tool.key} initial={blank} unpack={unpack}>
      {(state, openOwn) => <Test start={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

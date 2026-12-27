import { ArrowLeftRight, Maximize, Minimize, Pause, Play, RotateCcw, Timer, Undo2, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "~/lib/utils";
import { LiveTool, useSaved, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { pillButton, primaryButton, Segmented, Stat, TextField } from "../components/ui";
import { BEST_OF, gamesNeeded } from "../engine/match";
import { addPoint, canStartExpedite, emptyLog, longestRuns, type MatchLog, matchState, nextGame, other, packLog, score, type Setup, startExpedite, type State, type Team, undo, unpackLog } from "../engine/scoreboard";
import { cardFont, type Draw, fitText, trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.scoreboard;
type Match = { setup: Setup; log: MatchLog };

const side = [
  { bg: "bg-[#1c4f9c]", light: "#4a94ff", card: "#4a94ff" },
  { bg: "bg-[#a8231b]", light: "#e0483e", card: "#ff7a70" },
] as const;
const teamName = (setup: Setup, t: Team) => setup.names[t].join(" / ");
const started = (log: MatchLog) => log.games.length > 1 || log.games[0].length > 0;
const gameScores = (log: MatchLog) => log.games.filter((g) => g.length).map((g) => score(g));

/** What the umpire says after a point: the server's points first. */
function call(setup: Setup, s: State): string {
  const [a, b] = s.points;
  if (s.winner !== null) return `Game and match to ${teamName(setup, s.winner)}`;
  if (s.gameOver !== null) return `Game to ${teamName(setup, s.gameOver)}`;
  if (a === b) return `${a} all`;
  const serving = s.points[s.server.team];
  return `${serving}, ${s.points[other(s.server.team)] || "love"}`.replace(/^0,/, "Love,");
}

/** An English voice of the device itself. Other voices send the text, with the names, to a server. */
function localVoice(): SpeechSynthesisVoice | undefined {
  if (!("speechSynthesis" in window)) return undefined;
  const voices = speechSynthesis.getVoices().filter((v) => v.localService && v.lang.startsWith("en"));
  return voices.find((v) => v.lang.replace("_", "-") === "en-GB") ?? voices[0];
}

/** False when the device has no voice of its own. */
function speak(text: string): boolean {
  const voice = localVoice();
  if (!voice) return false;
  speechSynthesis.cancel();
  speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { voice, lang: voice.lang, rate: 1 }));
  return true;
}

function SetupForm({ initial, onStart }: { initial: Setup; onStart: (s: Setup) => void }) {
  const [doubles, setDoubles] = useState(initial.names[0].length === 2);
  const [names, setNames] = useState(() => initial.names.map((n) => [n[0] ?? "", n[1] ?? ""]));
  const [bestOf, setBestOf] = useState(initial.bestOf);
  const [target, setTarget] = useState(initial.target);
  const [firstServer, setFirstServer] = useState<Team>(initial.firstServer);
  const fallback = [["Player 1", "Player 2"], ["Player 3", "Player 4"]];
  const final = names.map((n, t) => (doubles ? [0, 1] : [0]).map((i) => n[i].trim() || (doubles ? fallback[t][i] : `Player ${t + 1}`))) as Setup["names"];
  const set = (t: number, i: number) => (v: string) => setNames((all) => all.map((n, x) => (x === t ? n.map((o, y) => (y === i ? v : o)) : n)));
  return (
    <form className="rounded-3xl border bg-card p-4 sm:p-6" onSubmit={(e) => { e.preventDefault(); onStart({ names: final, bestOf, target, firstServer }); }}>
      <Segmented label="Match" hideLabel value={doubles ? "doubles" : "singles"} options={[{ value: "singles", label: "Singles" }, { value: "doubles", label: "Doubles" }]} onChange={(v) => setDoubles(v === "doubles")} />
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {([0, 1] as const).map((t) => (
          <div key={t} className="grid gap-3 rounded-2xl border-s-4 bg-secondary/50 p-4" style={{ borderInlineStartColor: side[t].light }}>
            <TextField label={doubles ? `Pair ${t + 1}, first player` : `Player ${t + 1}`} value={names[t][0]} maxLength={30} placeholder={doubles ? fallback[t][0] : `Player ${t + 1}`} onChange={set(t, 0)} />
            {doubles && <TextField label={`Pair ${t + 1}, second player`} value={names[t][1]} maxLength={30} placeholder={fallback[t][1]} onChange={set(t, 1)} />}
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <Segmented label="Games in the match" value={bestOf} options={BEST_OF.map((n) => ({ value: n, label: n === 1 ? "1" : `Best of ${n}` }))} onChange={setBestOf} />
        <Segmented label="Points in a game" value={target} options={[{ value: 11, label: "11" }, { value: 21, label: "21 (old rules)" }]} onChange={setTarget} />
        <Segmented label="Who serves first?" value={firstServer} options={([0, 1] as const).map((t) => ({ value: t, label: <span className="block max-w-40 truncate">{final[t].join(" / ")}</span> }))} onChange={setFirstServer} />
      </div>
      <button type="submit" className={cn(primaryButton, "mt-6 h-12 px-6 text-base")}><Play /> Start the match</button>
    </form>
  );
}

function Countdown({ until, label, onEnd }: { until: number; label: string; onEnd: () => void }) {
  const [left, setLeft] = useState(60);
  const end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });
  useEffect(() => {
    const tick = () => {
      const s = Math.ceil((until - Date.now()) / 1000);
      if (s <= 0) end.current();
      else setLeft(s);
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [until]);
  return <button type="button" onClick={onEnd} className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-[#0c1d38] tabular-nums" aria-label={`${label}: ${left} seconds. Stop the timer.`}><Timer className="size-4" /> {label} {left === 60 ? "1:00" : `0:${String(left).padStart(2, "0")}`}</button>;
}

/** Points ahead inside each game: up for the first side, down for the second. */
function Momentum({ setup, log }: Match) {
  const games = log.games.filter((g) => g.length);
  const total = games.reduce((n, g) => n + g.length + 1, 0);
  const parts = games.map((g, gi) => {
    const from = games.slice(0, gi).reduce((n, before) => n + before.length + 1, 0);
    const line = [[from, 0], ...g.map((_, i) => { const [a, b] = score(g.slice(0, i + 1)); return [from + i + 1, a - b]; })];
    return { from, line, final: score(g) };
  });
  const top = Math.max(4, ...parts.flatMap((p) => p.line.map(([, y]) => Math.abs(y))));
  const [W, H] = [600, 160];
  const px = (n: number) => 8 + (n / Math.max(1, total - 1)) * (W - 16);
  const py = (n: number) => H / 2 - (n / top) * (H / 2 - 18);
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Lead in each game. ${parts.map((p, i) => `Game ${i + 1}: ${p.final.join(" to ")}`).join(". ")}.`}>
        <clipPath id="lead-up"><rect width={W} height={H / 2} /></clipPath><clipPath id="lead-down"><rect y={H / 2} width={W} height={H / 2} /></clipPath>
        {parts.map((p, i) => {
          const pts = p.line.map(([a, b]) => `${px(a).toFixed(1)},${py(b).toFixed(1)}`).join(" ");
          const area = `${px(p.from)},${H / 2} ${pts} ${px(p.line.at(-1)![0])},${H / 2}`;
          return (
            <g key={i}>
              <polygon points={area} clipPath="url(#lead-up)" fill={side[0].light} fillOpacity={0.35} /><polygon points={area} clipPath="url(#lead-down)" fill={side[1].light} fillOpacity={0.35} />
              <polyline points={pts} clipPath="url(#lead-up)" fill="none" stroke={side[0].light} strokeWidth={2.5} strokeLinejoin="round" /><polyline points={pts} clipPath="url(#lead-down)" fill="none" stroke={side[1].light} strokeWidth={2.5} strokeLinejoin="round" />
              {i > 0 && <line x1={px(p.from - 0.5)} x2={px(p.from - 0.5)} y1={6} y2={H - 6} className="stroke-border" />}
              <text x={px(p.from) + 2} y={H - 3} className="fill-muted-foreground text-[11px] tabular-nums">{p.final.join("–")}</text>
            </g>
          );
        })}
        <line x1={0} x2={W} y1={H / 2} y2={H / 2} className="stroke-muted-foreground" strokeWidth={0.75} />
      </svg>
      <figcaption className="mt-1 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: side[0].light }} /> Above the line: {teamName(setup, 0)} leads</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: side[1].light }} /> Below the line: {teamName(setup, 1)} leads</span>
      </figcaption>
    </figure>
  );
}

const draw = ({ setup, log }: Match, s: State): Draw => (c) => {
  ([0, 1] as const).forEach((t) => {
    const y = 235 + t * 130;
    c.fillStyle = side[t].card;
    c.fillRect(60, y - 62, 10, 80);
    c.fillStyle = "#ffffff";
    c.globalAlpha = s.winner === null || s.winner === t ? 1 : 0.7;
    fitText(c, teamName(setup, t), 95, y, 820, s.winner === t ? 800 : 600, 58);
    c.textAlign = "end";
    c.font = cardFont(800, 96);
    c.fillText(`${s.games[t]}`, 1140, y + 12);
    c.textAlign = "start";
    c.globalAlpha = 1;
  });
  c.fillStyle = "#aac7ff";
  fitText(c, gameScores(log).map((g) => g.join("–")).join("   "), 95, 490, 1040, 700, 40);
};

function Board({ match, onChange, onNew, onRematch }: { match: Match; onChange: (log: MatchLog) => void; onNew: () => void; onRematch: () => void }) {
  const { setup, log } = match;
  const s = matchState(setup, log);
  const doubles = setup.names[0].length === 2;
  const [flip, setFlip] = useState(false);
  const [voice, setVoice] = useState(false);
  const [noVoice, setNoVoice] = useState(false);
  const [askServer, setAskServer] = useState(false);
  // Browsers load the list of voices only after the first request.
  useEffect(() => { localVoice(); }, []);
  // In full screen the board leaves the page flow. This height holds its place, so the page does not move.
  const [heldHeight, setHeldHeight] = useState(0);
  const full = heldHeight > 0;
  const [clock, setClock] = useState<{ label: string; until: number } | null>(null);
  const [message, setMessage] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const left = (flip ? other(s.left) : s.left) as Team;
  const order = [left, other(left)];
  const canSetOrder = doubles && log.games.at(-1)!.length === 0;
  const changesEnds = s.midGameSwap && s.gameOver === null;

  const apply = (next: MatchLog) => {
    const after = matchState(setup, next);
    onChange(next);
    const text = call(setup, after);
    setMessage(text);
    if (voice) speak(after.midGameSwap && after.gameOver === null ? `${text}. Change ends.` : text);
    if (navigator.vibrate) navigator.vibrate(15);
  };
  const serverName = (serveAgain: boolean) => {
    const { team, player } = matchState(setup, startExpedite(log, serveAgain)).server;
    return setup.names[team][player];
  };
  const sameServer = serverName(true) === serverName(false);
  const expediteFrom = (serveAgain: boolean) => { setAskServer(false); onChange(startExpedite(log, serveAgain)); };
  const point = (t: Team) => { if (s.gameOver === null) { setClock(null); setAskServer(false); apply(addPoint(setup, log, t)); } };
  const back = () => { setClock(null); setAskServer(false); onChange(undo(log)); setMessage("Undo"); };
  const next = () => {
    if (s.winner !== null || s.gameOver === null) return;
    onChange(nextGame(setup, log));
    setClock(null);
    setMessage(`Game ${s.game + 1}`);
  };

  const keys = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keys.current = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest("input, textarea, select, [role=dialog]")) return;
      // A key that stays down gives one point.
      if (e.repeat) return;
      // Presenter remotes send Page Up and Page Down. Outside full screen these keys scroll the page.
      if (e.key === "ArrowLeft" || (full && e.key === "PageUp")) point(order[0] as Team);
      else if (e.key === "ArrowRight" || (full && e.key === "PageDown")) point(order[1] as Team);
      else if (e.key === "Backspace") back();
      else if (e.key === "Enter" && !(e.target as HTMLElement).closest("button, a")) next();
      else return;
      e.preventDefault();
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keys.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Keep the screen on during a match. The browser drops the lock when the tab is hidden.
  const live = s.winner === null;
  useEffect(() => {
    if (!live || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | undefined;
    let ended = false;
    const request = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const l = await navigator.wakeLock.request("screen");
        if (ended) l.release();
        else lock = l;
      } catch {
        // Low battery or no permission: the screen can turn off.
      }
    };
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      ended = true;
      document.removeEventListener("visibilitychange", request);
      lock?.release();
    };
  }, [live]);

  useEffect(() => {
    const onChangeFull = () => { if (!document.fullscreenElement) setHeldHeight(0); };
    document.addEventListener("fullscreenchange", onChangeFull);
    return () => document.removeEventListener("fullscreenchange", onChangeFull);
  }, []);
  useEffect(() => {
    if (!full) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setHeldHeight(0); };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [full]);
  const toggleFull = useCallback(() => {
    // iPhones have no full screen for a page part, so the board also covers the page by itself.
    if (full) { if (document.fullscreenElement) void document.exitFullscreen(); setHeldHeight(0); }
    else { setHeldHeight(box.current!.offsetHeight); box.current!.requestFullscreen?.().catch(() => {}); }
  }, [full]);

  const tb = "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-white/12 px-3 text-sm font-semibold text-white outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0";
  const expedite = log.expedite[s.game - 1] ?? null;

  return (
    <div>
      {full && <div style={{ height: heldHeight }} />}
      <div ref={box} className={cn("flex flex-col bg-[#0c1d38] text-white", full ? "fixed inset-0 z-50" : "overflow-hidden rounded-3xl")}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-sm">
          <span className="font-semibold">{setup.bestOf === 1 ? "One game" : `Game ${s.game} of ${setup.bestOf}`}{expedite !== null && " · Expedite"}</span>
          <span className="tabular-nums text-white/80">{log.games.slice(0, -1).map((g) => score(g)).map((g, i) => <span key={i} className="ms-3">{g[left]}–{g[other(left)]}</span>)}</span>
        </div>
        <div className={cn("relative grid grid-cols-2", full ? "min-h-0 flex-1" : "h-[min(58dvh,30rem)]")}>
          {(order as Team[]).map((t, i) => {
            const serving = s.server.team === t && s.gameOver === null;
            return (
              <button
                key={t} type="button" onClick={() => point(t)} disabled={s.gameOver !== null}
                aria-label={`Point for ${teamName(setup, t)}. ${s.points[t]} points, ${s.games[t]} games.${serving ? ` ${setup.names[t][s.server.player]} serves.` : ""}`}
                className={cn("flex min-w-0 cursor-pointer touch-manipulation flex-col items-center justify-between px-3 py-3 outline-none select-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-inset active:brightness-110 disabled:cursor-default", side[t].bg, i === 1 && "border-s-2 border-[#0c1d38]")}
              >
                <span className="flex w-full min-w-0 items-start justify-between gap-2">
                  <span className="min-w-0 text-start">
                    {setup.names[t].map((n, k) => {
                      const now = s.gameOver === null && ((s.server.team === t && s.server.player === k && "Serves") || (doubles && s.receiver.team === t && s.receiver.player === k && "Receives"));
                      return <span key={k} className="flex min-w-0 flex-wrap items-center gap-x-2 text-base leading-snug font-semibold sm:text-xl"><span className={cn("max-w-full truncate", doubles && !now && "opacity-75")}>{n}</span>{now && doubles && <span className="text-xs font-medium text-white/85">{now === "Serves" && "🏓 "}{now}</span>}</span>;
                    })}
                  </span>
                  <span className="shrink-0 rounded-xl bg-black/25 px-2.5 py-1 font-display text-xl font-extrabold tabular-nums sm:text-3xl" title="Games">{s.games[t]}</span>
                </span>
                <span className="font-display leading-none font-extrabold tabular-nums" style={{ fontSize: full ? "min(30vw, 56dvh)" : "min(30vw, 34dvh, 17rem)" }}>{s.points[t]}</span>
                <span className={cn("h-7 rounded-full px-3 text-sm leading-7 font-bold", s.gamePoint === t ? "bg-white text-[#0c1d38]" : "text-white")}>
                  {s.matchPoint === t ? "Match point" : s.gamePoint === t ? "Game point" : serving && !doubles ? "🏓 Serves" : ""}{s.gamePoint === t && serving && !doubles && " 🏓"}
                </span>
              </button>
            );
          })}
          {s.gameOver !== null && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/55 p-4">
              <div className="w-full max-w-sm rounded-3xl bg-white p-5 text-center text-[#191c20] shadow-xl">
                <p className="font-display text-xl font-extrabold break-words">{s.winner !== null ? `${teamName(setup, s.winner)} ${doubles ? "win" : "wins"} the match` : `Game to ${teamName(setup, s.gameOver)}`}</p>
                <p className="mt-1 text-3xl font-extrabold tabular-nums">{s.winner !== null ? `${Math.max(...s.games)}–${Math.min(...s.games)}` : `${Math.max(...s.points)}–${Math.min(...s.points)}`}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {s.winner === null ? (
                    <>
                      <button type="button" onClick={next} className="h-12 cursor-pointer rounded-full bg-[#16325c] px-6 font-semibold text-white hover:bg-[#214680]">Start game {s.game + 1}</button>
                      {!clock && <button type="button" onClick={() => setClock({ label: "Break", until: Date.now() + 60_000 })} className="h-12 cursor-pointer rounded-full border border-[#c4c6d0] px-4 font-semibold hover:bg-[#edeef4]">1 min break</button>}
                    </>
                  ) : <button type="button" onClick={() => { setClock(null); setAskServer(false); setMessage(""); onRematch(); }} className="h-12 cursor-pointer rounded-full bg-[#16325c] px-6 font-semibold text-white hover:bg-[#214680]">Play again</button>}
                  <button type="button" onClick={back} className="h-12 cursor-pointer rounded-full px-4 font-semibold text-[#44474e] hover:bg-[#edeef4]">Undo</button>
                </div>
              </div>
            </div>
          )}
        </div>
        {canSetOrder && (
          <div className="flex flex-wrap items-center gap-2 bg-white/8 px-4 py-2 text-sm">
            <span>Before the first serve:</span>
            <button type="button" className={tb} onClick={() => onChange({ ...log, swapServer: Object.assign([...log.swapServer], { [s.game - 1]: !log.swapServer[s.game - 1] }) })}>{setup.names[s.server.team][s.server.player]} serves <ArrowLeftRight /></button>
            {s.game === 1 && <button type="button" className={tb} onClick={() => onChange({ ...log, swapReceiver: !log.swapReceiver })}>{setup.names[s.receiver.team][s.receiver.player]} receives <ArrowLeftRight /></button>}
          </div>
        )}
        {changesEnds && <p className="bg-[#ffd54a] px-4 py-2 text-center text-sm font-bold text-[#191c20]">Change ends now{doubles ? ". The receiving pair changes its order." : ""}</p>}
        <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-3">
          <button type="button" className={tb} onClick={back} disabled={!started(log)}><Undo2 /> Undo</button>
          {clock ? <Countdown key={clock.until} until={clock.until} label={clock.label} onEnd={() => { setClock(null); if (voice) speak("Time"); }} /> : <button type="button" className={tb} disabled={s.gameOver !== null} onClick={() => setClock({ label: "Time-out", until: Date.now() + 60_000 })}><Pause /> Time-out</button>}
          <button type="button" className={tb} aria-pressed={voice} aria-label={voice ? "Turn the voice off" : "Turn the voice on"} title="Say the score" onClick={() => {
            const ok = voice || speak("Voice on");
            setNoVoice(!ok);
            setVoice(!voice && ok);
          }}>{voice ? <Volume2 /> : <VolumeX />} Voice</button>
          <button type="button" className={tb} aria-label="Swap the sides" title="Swap the sides" onClick={() => setFlip(!flip)}><ArrowLeftRight /></button>
          <button type="button" className={tb} aria-label={full ? "Leave full screen" : "Full screen"} title={full ? "Leave full screen" : "Full screen"} onClick={toggleFull}>{full ? <Minimize /> : <Maximize />}</button>
        </div>
      </div>
      <p className="sr-only" role="status">{message}</p>
      {noVoice && <p role="status" className="mt-3 text-sm text-muted-foreground">This browser has no English voice on the device. We do not use online voices, because they send the names to a server.</p>}

      {started(log) && (
        <div className="mt-6 grid gap-5 rounded-3xl border bg-card p-4 sm:p-6">
          <h2 className="text-lg font-bold tracking-tight">{s.winner !== null ? "The match" : "The match so far"}</h2>
          <Momentum setup={setup} log={log} />
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {([0, 1] as const).flatMap((t) => {
              const points = log.games.reduce((n, g) => n + score(g)[t], 0);
              return [<Stat key={`p${t}`} label={`Points, ${teamName(setup, t)}`} value={points} />, <Stat key={`r${t}`} label={`Longest run, ${teamName(setup, t)}`} value={longestRuns(log)[t]} />];
            })}
          </dl>
        </div>
      )}
      {askServer && canStartExpedite(setup, log) && (
        <div role="alert" className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-accent p-4 text-sm text-accent-foreground">
          <span>Was the ball in play when the 10 minutes ended?</span>
          <button type="button" className={pillButton} onClick={() => expediteFrom(true)}>Yes, {serverName(true)} serves again</button>
          <button type="button" className={pillButton} onClick={() => expediteFrom(false)}>No, {serverName(false)} serves</button>
          <button type="button" className="min-h-9 cursor-pointer px-2 font-semibold hover:underline" onClick={() => setAskServer(false)}>Cancel</button>
        </div>
      )}
      <ShareBar
        tool={tool} state={packLog(setup, log)} className="mt-6" linkLabel="Copy link to this match"
        picture={started(log) ? () => ({ title: s.winner !== null ? "Final score" : "Score so far", text: `${teamName(setup, 0)} – ${teamName(setup, 1)} ${s.games.join("–")}`, draw: draw(match, s) }) : undefined}
      >
        {s.gameOver === null && canStartExpedite(setup, log) && !askServer && <button type="button" className={pillButton} title="After 10 minutes in a game with fewer than 18 points" onClick={() => (sameServer ? expediteFrom(false) : setAskServer(true))}><Timer /> Start expedite</button>}
        <button type="button" className={pillButton} onClick={onNew}><RotateCcw /> New match</button>
      </ShareBar>
      <p className="mt-3 hidden text-xs text-muted-foreground sm:block">Keyboard: ← and → give a point to the left or the right side. Backspace takes it back. Enter starts the next game. You need {gamesNeeded(setup.bestOf)} {gamesNeeded(setup.bestOf) === 1 ? "game" : "games"} to win.</p>
    </div>
  );
}

const defaults: Setup = { names: [[""], [""]], bestOf: 5, target: 11, firstServer: 0 };

function App({ start, openOwn }: ToolProps<Match | null>) {
  const [match, setMatch] = useState(start);
  const [last, setLast] = useState<Setup>(start?.setup ?? defaults);
  const changed = useSaved(tool.key, match ? packLog(match.setup, match.log) : null);
  const change = (m: Match | null) => {
    setMatch(m);
    if (m) setLast(m.setup);
  };
  const begin = (setup: Setup) => {
    trackTool(tool.key, setup.names[0].length === 2 ? "start_doubles" : "start_singles");
    change({ setup, log: emptyLog() });
  };
  return (
    <>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared match.</SharedNotice>}
      {match
        ? <Board match={match} onChange={(log) => change({ ...match, log })} onNew={openOwn && !changed ? openOwn : () => change(null)} onRematch={() => begin({ ...match.setup, firstServer: other(match.setup.firstServer) })} />
        : <SetupForm initial={last} onStart={begin} />}
    </>
  );
}

export function Scoreboard() {
  return (
    <LiveTool<Match | null> tool={tool.key} initial={null} unpack={unpackLog}>
      {(state, openOwn) => <App start={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

import { ListOrdered, Pencil, Printer, Shuffle, Swords, Trash2, Trophy } from "lucide-react";
import { memo, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "~/components/ui/dialog";
import { cn, shuffle } from "~/lib/utils";
import { LiveTool, useSaved, type OpenOwn, type ToolProps } from "../components/live-tool";
import { ShareBar, SharedNotice } from "../components/share-bar";
import { Field, inputClass, pillButton, primaryButton, Segmented, Stepper, TextField, Toggle } from "../components/ui";
import {
  defaultTournament, estimateMinutes, type Format, type Game, gamesFromPoints, groupOptions, type GroupStage, isValidGame, isValidResult, type Match,
  MAX_PLAYERS, maxAdvance, MIN_PLAYERS, normalize, pack, parsePlayers, plan, type Plan, type Result, type Round, type Tournament as T, unpack, winnerOf,
} from "../engine/tournament";
import { BEST_OF, gamesNeeded } from "../engine/match";
import { cardFont, type Draw, fitText, trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.tournament;
const example = ["Ana", "Ben", "Chen", "Dana", "Emil", "Fatima", "Gita", "Hugo"];
const formatName: Record<Format, string> = { "round-robin": "Round robin", groups: "Groups, then knockout", knockout: "Knockout" };
const formatHint: Record<Format, string> = {
  "round-robin": "Each player meets each other player one time.",
  groups: "Small round robin groups first. The best of each group go to the bracket.",
  knockout: "The winner goes on, the loser is out. Players at the top of the list are the seeds.",
};
const duration = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${Math.round((minutes % 60) / 5) * 5} min` : ""}`);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** True when results of `before` still fit the matches of `after`: only names, tables or extra players changed. */
function keepsResults(before: T, after: T): boolean {
  if (before.format !== after.format || before.bestOf !== after.bestOf) return false;
  if (before.format === "groups" && (before.groups !== after.groups || before.advance !== after.advance)) return false;
  // Another order of the same names would give the results to other people.
  const moved = after.players.some((p, i) => before.players[i] !== p && before.players.includes(p));
  if (moved) return false;
  return after.players.length === before.players.length || (before.format === "round-robin" && after.players.length > before.players.length);
}

function SetupForm({ value, onSubmit, onCancel }: { value: T | null; onSubmit: (t: T) => void; onCancel?: () => void }) {
  const [t, setT] = useState<T>(value ?? defaultTournament);
  const [names, setNames] = useState((value?.players ?? []).join("\n"));
  const [confirm, setConfirm] = useState(false);
  const [groupsSet, setGroupsSet] = useState(value?.format === "groups");
  const listed = parsePlayers(names);
  const players = listed.slice(0, MAX_PLAYERS);
  const options = groupOptions(players.length);
  // Groups of about four players, until the visitor sets the number.
  const fours = options.filter((n) => n <= Math.max(2, Math.round(players.length / 4))).at(-1) ?? t.groups;
  const draft = normalize({ ...t, players, groups: groupsSet ? t.groups : fours });
  const enough = players.length >= MIN_PLAYERS;
  // Without names no groups are possible yet, but the choice of the visitor counts.
  const format = enough ? draft.format : t.format;
  const twice = players.filter((p, i) => players.indexOf(p) !== i);
  const p = enough ? plan({ ...draft, results: {} }) : null;
  const lost = value && Object.keys(value.results).length > 0 && !keepsResults(value, draft);
  const set = (patch: Partial<T>) => {
    setConfirm(false);
    setT((x) => ({ ...x, ...patch }));
  };
  const write = (list: string[]) => {
    setConfirm(false);
    setNames(list.join("\n"));
  };
  const randomOrder = () => write(shuffle(players));
  const submit = () => {
    if (!enough) return;
    if (lost && !confirm) return setConfirm(true);
    onSubmit({ ...draft, results: lost ? {} : draft.results, lots: lost || value?.players.length !== players.length ? [] : draft.lots });
  };

  return (
    <form className="no-print rounded-3xl border bg-card p-4 sm:p-6" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Field label="Players or teams" hint={enough ? `${plural(players.length, "player")}. The order is the seed order: the strongest player goes first.` : "One name on each line. You can paste a list."}>
          {(id) => (
            <>
              <textarea id={id} value={names} onChange={(e) => { setConfirm(false); setNames(e.target.value); }} rows={10} placeholder={"Ana\nBen\nChen\nDana"} spellCheck={false} autoComplete="off" className={cn(inputClass, "h-auto min-h-56 py-2.5 leading-relaxed")} />
              <span className="mt-2 flex flex-wrap gap-2">
                {players.length === 0
                  ? <button type="button" className={pillButton} onClick={() => write(example)}>Use example names</button>
                  : <button type="button" className={pillButton} disabled={!enough} onClick={randomOrder}><Shuffle /> Random order</button>}
              </span>
            </>
          )}
        </Field>
        <div className="grid content-start gap-5">
          <TextField label="Name of the tournament (optional)" value={t.name} maxLength={60} onChange={(name) => set({ name })} placeholder="Club night" />
          <div>
            <Segmented<Format>
              label="Format" value={format} onChange={(format) => set({ format })}
              options={(["round-robin", "groups", "knockout"] as const).map((f) => ({ value: f, label: formatName[f], disabled: f === "groups" && enough && !options.length }))}
            />
            <p className="mt-2 text-xs text-muted-foreground">{formatHint[format]}{!options.length && enough ? " Groups need at least 6 players." : ""}</p>
          </div>
          {draft.format === "groups" && options.length > 0 && (
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <Stepper label="Groups" value={draft.groups} min={2} max={options.at(-1)!} onChange={(groups) => { setGroupsSet(true); set({ groups, advance: Math.min(t.advance, maxAdvance(players.length, groups)) }); }} />
              <Stepper label="Go on from each group" value={draft.advance} min={1} max={maxAdvance(players.length, draft.groups)} onChange={(advance) => set({ advance })} />
            </div>
          )}
          <Segmented label="Games in a match" value={t.bestOf} options={BEST_OF.map((n) => ({ value: n, label: n === 1 ? "1 game" : `Best of ${n}` }))} onChange={(bestOf) => set({ bestOf })} />
          <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
            <Stepper label="Tables" value={t.tables} min={1} max={32} onChange={(tables) => set({ tables })} />
            {format !== "round-robin" && <Toggle label="Match for third place" checked={t.thirdPlace} onChange={(thirdPlace) => set({ thirdPlace })} />}
          </div>
        </div>
      </div>
      {listed.length > MAX_PLAYERS && <p role="status" className="mt-4 text-sm text-destructive">The maximum is {MAX_PLAYERS} players. {plural(listed.length - MAX_PLAYERS, "name")} at the end of the list will not play.</p>}
      {twice.length > 0 && <p className="mt-4 text-sm text-destructive">The name “{twice[0]}” is in the list more than once. Add a letter, so that you can tell the players apart.</p>}
      {confirm && <p role="alert" className="mt-4 rounded-2xl bg-destructive/10 p-4 text-sm"><strong>This change deletes {plural(Object.keys(value!.results).length, "result")}.</strong> The new schedule has different matches. Press the button again to continue.</p>}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
        <button type="submit" className={primaryButton} disabled={!enough}><Trophy /> {confirm ? "Delete the results and continue" : value ? "Save the changes" : "Make the schedule"}</button>
        {onCancel && <button type="button" className={pillButton} onClick={onCancel}>Cancel</button>}
        <p className="text-sm text-muted-foreground" role="status">{p ? `${plural(p.total, "match", "matches")}, about ${duration(estimateMinutes(p, draft))} on ${plural(draft.tables, "table")}` : "Enter at least 2 names."}</p>
      </div>
    </form>
  );
}

const nameOf = (t: T, side: number | null, wait?: string) => (side === null ? (wait ?? "To be decided") : t.players[side]);
const scoreText = (r: Result) => (r.walkover === undefined ? `${r.games[0]}–${r.games[1]}` : "w.o.");
const pointsText = (r: Result) => (r.points ?? []).map(([a, b]) => `${a}–${b}`).join(", ");

/** The two sides of a match, as a button when the players are known. */
function MatchButton({ t, match, onOpen, className }: { t: T; match: Match; onOpen: (m: Match) => void; className?: string }) {
  const winner = winnerOf(match.result);
  const ready = match.sides.every((s) => s !== null);
  const names = match.sides.map((s, i) => nameOf(t, s, match.waits?.[i]));
  const r = match.result;
  return (
    <button
      type="button" disabled={!ready} onClick={() => onOpen(match)}
      aria-label={`${names[0]} against ${names[1]}. ${r ? `Result ${scoreText(r)}. Change it.` : ready ? "Enter the result." : "Not ready."}`}
      className={cn("w-full min-w-0 rounded-2xl border bg-card px-3 py-2 text-start text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 enabled:cursor-pointer enabled:hover:border-primary/60", !r && ready && "border-dashed border-input", !ready && "text-muted-foreground", className)}
    >
      {names.map((n, i) => (
        <span key={i} className="flex items-center justify-between gap-3 py-0.5">
          <span className={cn("truncate", winner === i && "font-bold", winner !== null && winner !== i && "text-muted-foreground", match.sides[i] === null && "text-xs italic")}>{n}</span>
          {r && <span className={cn("shrink-0 tabular-nums", winner === i ? "font-bold text-primary" : "text-muted-foreground")}>{r.walkover === undefined ? r.games[i] : winner === i ? "w.o." : ""}</span>}
        </span>
      ))}
      {r && pointsText(r) && <span className="block truncate text-[11px] text-muted-foreground tabular-nums">{pointsText(r)}</span>}
    </button>
  );
}

const tieReasons = [["head-to-head", "matches"], ["games", "games"], ["points", "points"]] as const;

function Standings({ t, group, advance, onLots }: { t: T; group: GroupStage; advance: number; onLots: (players: number[]) => void }) {
  const tied = group.rows.filter((r) => r.tieBreak && r.played > 0);
  const ties = tieReasons.map(([reason, text]) => [tied.filter((r) => r.tieBreak === reason).map((r) => t.players[r.player]), text] as const).filter(([names]) => names.length > 0);
  const byLot = group.rows.filter((r) => r.tieBreak === "lots").map((r) => t.players[r.player]);
  const open = group.rows.filter((r) => r.tieBreak === "draw").map((r) => r.player);
  const equal = group.complete && open.length > 0;
  return (
    <>
      <div className="break-inside-avoid overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr className="border-b text-xs text-muted-foreground">
              <th scope="col" className="w-8 py-2 text-start font-medium">#</th><th scope="col" className="py-2 text-start font-medium">Player</th>
              <th scope="col" className="px-2 py-2 text-end font-medium" title="Matches won and lost">Won–lost</th><th scope="col" className="px-2 py-2 text-end font-medium">Games</th><th scope="col" className="py-2 ps-2 text-end font-medium" title="2 for a win, 1 for a loss">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {group.rows.map((r, i) => (
              <tr key={r.player} className={cn(advance > i && "bg-primary/6")}>
                <td className="py-2 ps-1 font-semibold">{r.position}</td>
                <th scope="row" className="max-w-40 truncate py-2 text-start font-medium">{t.players[r.player]}</th>
                <td className="px-2 py-2 text-end">{r.won}–{r.lost}</td><td className="px-2 py-2 text-end">{r.games[0]}–{r.games[1]}</td><td className="py-2 ps-2 text-end font-bold">{r.matchPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {advance > 0 && <p className="mt-2 text-xs text-muted-foreground">The first {advance === 1 ? "player goes" : `${advance} go`} to the bracket.</p>}
      {tied.length > 0 && group.complete && !equal && <p className="mt-2 text-xs text-muted-foreground">Equal points. {ties.map(([names, text]) => `${names.join(", ")}: placed by the ${text} between the equal players.`).join(" ")}{byLot.length > 0 && ` ${byLot.join(", ")}: placed by lot.`}</p>}
      {equal && (
        <div className="no-print mt-3 rounded-2xl bg-accent p-3 text-sm text-accent-foreground">
          <p>{open.map((p) => t.players[p]).join(", ")} are equal after matches and games. Enter the points of each game in the matches between them, or draw lots.{advance > 0 && " The bracket waits for the order."}</p>
          <button type="button" className={cn(pillButton, "mt-2")} onClick={() => onLots(open)}><Shuffle /> Draw lots</button>
        </div>
      )}
    </>
  );
}

const Rounds = memo(function Rounds({ t, group, onOpen, wide }: { t: T; group: GroupStage; onOpen: (m: Match) => void; wide?: boolean }) {
  return (
    <div className={cn("grid gap-x-6 gap-y-5 print:grid-cols-3", wide && "sm:grid-cols-2")}>
      {group.rounds.map((r) => {
        const free = group.members.find((p) => !r.matches.some((m) => m.sides.includes(p)));
        return (
          <div key={r.name} className="min-w-0 break-inside-avoid">
            <h4 className="mb-2 flex justify-between text-xs font-semibold text-muted-foreground"><span>{r.name}</span>{free !== undefined && <span className="font-normal">{t.players[free]} is free</span>}</h4>
            <div className="grid gap-2">{r.matches.map((m) => <MatchButton key={m.id} t={t} match={m} onOpen={onOpen} />)}</div>
          </div>
        );
      })}
    </div>
  );
});

const Bracket = memo(function Bracket({ t, rounds, onOpen }: { t: T; rounds: Round[]; onOpen: (m: Match) => void }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label="Bracket">
      <div className="flex min-w-max print:min-w-0">
        {rounds.map((r, ri) => {
          const last = ri === rounds.length - 1;
          const matches = last ? r.matches.filter((m) => m.id !== "k3rd") : r.matches;
          const third = r.matches.find((m) => m.id === "k3rd");
          return (
            <div key={r.name} className="flex w-52 flex-col print:w-auto print:flex-1">
              <h4 className="mb-2 pe-6 text-center text-xs font-semibold text-muted-foreground">{r.name}</h4>
              <div className="flex grow flex-col">
                {matches.map((m, i) => (
                  // Each match takes the same share of the column, so it sits between the two matches before it.
                  <div key={m.id} className="relative flex min-h-19 flex-1 items-center pe-6">
                    {m.bye ? <p className="w-full truncate rounded-2xl px-3 py-2 text-sm text-muted-foreground"><span className="font-medium text-foreground">{nameOf(t, m.sides[0], m.waits?.[0])}</span><span className="block text-xs">No match in this round</span></p> : <MatchButton t={t} match={m} onOpen={onOpen} />}
                    {!last && <span aria-hidden="true" className={cn("absolute end-0 h-1/2 w-6 border-input", i % 2 === 0 ? "top-1/2 rounded-se-xl border-e border-t" : "bottom-1/2 rounded-ee-xl border-e border-b")} style={{ width: "0.75rem", insetInlineEnd: "0.75rem" }} />}
                    {ri > 0 && <span aria-hidden="true" className="absolute -start-3 top-1/2 w-3 border-t border-input" />}
                  </div>
                ))}
              </div>
              {last && third && (
                <div className="pe-6"><h4 className="mt-4 mb-2 text-center text-xs font-semibold text-muted-foreground">Third place</h4><MatchButton t={t} match={third} onOpen={onOpen} /></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});

function ResultDialog({ t, match, onSave, onClose }: { t: T; match: Match; onSave: (r: Result | null) => void; onClose: () => void }) {
  const need = gamesNeeded(t.bestOf);
  const [a, b] = match.sides.map((s) => t.players[s!]);
  const current = match.result;
  const [detailed, setDetailed] = useState(!!current?.points?.length);
  const [points, setPoints] = useState<[string, string][]>(() => Array.from({ length: t.bestOf }, (_, i) => (current?.points?.[i]?.map(String) as [string, string]) ?? ["", ""]));

  const filled = points.filter(([x, y]) => x !== "" || y !== "");
  const games = filled.map(([x, y]): Game => [Number(x), Number(y)]);
  const badGame = filled.findIndex(([x, y], i) => x === "" || y === "" || !isValidGame(games[i]));
  const result: Result = { games: gamesFromPoints(games), points: games };
  const complete = filled.length > 0 && badGame === -1 && isValidResult(result, t.bestOf) && points.slice(0, filled.length).every(([x, y]) => x !== "" && y !== "");
  // The match ends when a player has the games, so the winner always wins the last one.
  const early = complete && gamesFromPoints(games.slice(0, -1)).some((n) => n === need);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl p-5 sm:max-w-md sm:p-6">
        <DialogTitle className="pe-6 leading-snug">{a} – {b}</DialogTitle>
        <DialogDescription>{t.bestOf === 1 ? "One game." : `Best of ${t.bestOf} games.`} Tap the result.</DialogDescription>
        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((side) => (
            <div key={side} className="min-w-0">
              <p className="mb-2 truncate text-center text-sm font-semibold">{side === 0 ? a : b} wins</p>
              <div className="grid gap-2">
                {Array.from({ length: need }, (_, lost): [number, number] => (side === 0 ? [need, lost] : [lost, need])).map((l) => {
                  const active = current && current.walkover === undefined && current.games[0] === l[0] && current.games[1] === l[1];
                  return <button key={l.join()} type="button" aria-pressed={!!active} onClick={() => (active ? onClose() : onSave({ games: l }))} className={cn(active ? primaryButton : pillButton, "w-full text-base tabular-nums")}>{l[0]}–{l[1]}</button>;
                })}
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setDetailed((d) => !d)} aria-expanded={detailed} className="min-h-9 cursor-pointer justify-self-start text-sm font-semibold text-primary hover:underline">{detailed ? "Hide the points" : "Enter the points of each game"}</button>
        {detailed && (
          <div>
            <div className="grid gap-2">
              {points.map((p, i) => (
                <div key={i} className="grid grid-cols-[4.5rem_1fr_auto_1fr] items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Game {i + 1}</span>
                  {[0, 1].map((side) => (
                    <input
                      key={side} type="number" inputMode="numeric" min={0} max={99} value={p[side]} aria-label={`Game ${i + 1}, points of ${side === 0 ? a : b}`}
                      onChange={(e) => setPoints((all) => all.map((q, j) => (j === i ? ((side === 0 ? [e.target.value, q[1]] : [q[0], e.target.value]) as [string, string]) : q)))}
                      className={cn(inputClass, "text-center tabular-nums", side === 1 && "order-last")}
                    />
                  ))}
                  <span aria-hidden="true">–</span>
                </div>
              ))}
            </div>
            <p className="mt-2 min-h-5 text-xs text-muted-foreground" role="status">
              {badGame !== -1 && filled[badGame].every((x) => x !== "") ? `Game ${badGame + 1} is not a finished game: 11 points, with 2 points more than the opponent.` : early ? "There is a game after the end of the match." : complete ? `Result: ${result.games[0]}–${result.games[1]}` : "Points decide the order when players are equal."}
            </p>
            <button type="button" className={cn(primaryButton, "mt-2 w-full")} disabled={!complete || early} onClick={() => onSave(result)}>Save the points</button>
          </div>
        )}
        <div className="flex flex-wrap gap-2 border-t pt-4 text-sm">
          {[a, b].map((n, i) => <button key={i} type="button" className="min-h-9 max-w-full cursor-pointer truncate rounded-full px-3 text-muted-foreground hover:bg-secondary hover:text-foreground" onClick={() => onSave({ games: i === 0 ? [0, need] : [need, 0], walkover: i as 0 | 1 })}>{n} did not play</button>)}
          {current && <button type="button" className="min-h-9 cursor-pointer rounded-full px-3 text-destructive hover:bg-destructive/10" onClick={() => onSave(null)}>Delete the result</button>}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** The next matches for the free tables: ready, without a result, and no player twice. */
function nextMatches(t: T, p: Plan): Match[] {
  const rounds = Math.max(0, ...p.groups.map((g) => g.rounds.length));
  const order = [...Array.from({ length: rounds }, (_, r) => p.groups.flatMap((g) => g.rounds[r]?.matches ?? [])).flat(), ...p.bracket.flatMap((r) => r.matches)];
  const busy = new Set<number>();
  const out: Match[] = [];
  for (const m of order) {
    if (out.length === t.tables) break;
    if (m.bye || m.result || m.sides.some((s) => s === null || busy.has(s))) continue;
    m.sides.forEach((s) => busy.add(s!));
    out.push(m);
  }
  return out;
}

/** The bracket forgets later results when an earlier result changes the players of a match. */
function withResult(t: T, id: string, result: Result | null): T {
  const results = { ...t.results };
  const before = plan(t);
  if (result) results[id] = result;
  else delete results[id];
  // A new result makes a new table of its group, so a draw by lot in that group does not count.
  const group = before.groups.find((g) => g.rounds.some((r) => r.matches.some((m) => m.id === id)));
  const next = { ...t, results, lots: t.lots.filter((x) => !group?.members.includes(x)) };
  for (let again = true; again; ) {
    again = false;
    const sides = new Map(plan(next).bracket.flatMap((r) => r.matches).map((m) => [m.id, m.sides.join()]));
    for (const m of before.bracket.flatMap((r) => r.matches)) {
      if (m.id !== id && next.results[m.id] && sides.get(m.id) !== m.sides.join()) {
        delete next.results[m.id];
        again = true;
      }
    }
  }
  return next;
}

const draw = (t: T, p: Plan): Draw => (c) => {
  const rows = p.podium.length ? p.podium.map((x) => ({ place: x.place, name: t.players[x.player], extra: "" }))
    : p.groups.length ? (p.groups[0].rows.slice(0, 6).map((r) => ({ place: r.position, name: t.players[r.player], extra: `${r.won}–${r.lost}` })))
    : t.players.slice(0, 6).map((name, i) => ({ place: i + 1, name, extra: "" }));
  const step = rows.length <= 3 ? 105 : 62;
  c.fillStyle = "#aac7ff";
  c.font = cardFont(600, 28);
  c.fillText(p.podium.length ? (p.done === p.total ? "Final result" : "Results so far") : p.groups.length > 1 ? `Group A, ${p.done} of ${p.total} matches played` : p.done ? `${p.done} of ${p.total} matches played` : `${plural(t.players.length, "player")}, ${formatName[t.format].toLowerCase()}`, 60, 150);
  rows.forEach((r, i) => {
    const y = 225 + i * step;
    c.fillStyle = r.place === 1 ? "#ffd54a" : "#ffffff";
    c.font = cardFont(800, rows.length <= 3 ? 64 : 40);
    c.fillText(`${r.place}`, 60, y);
    fitText(c, r.name, 140, y, 860, 700, rows.length <= 3 ? 64 : 40);
    if (r.extra) {
      c.textAlign = "end";
      c.font = cardFont(700, 40);
      c.fillText(r.extra, 1140, y);
      c.textAlign = "start";
    }
  });
};

function Running({ t, onChange, onEdit, onReset, closeShared }: { t: T; onChange: (t: T) => void; onEdit: () => void; onReset: () => void; /** Leaves somebody's shared tournament without a change of the visitor's own one. */ closeShared: OpenOwn }) {
  const [open, setOpen] = useState<Match | null>(null);
  const [asking, setAsking] = useState(false);
  const p = useMemo(() => plan(t), [t]);
  const next = nextMatches(t, p);
  const medals = ["🥇", "🥈", "🥉"];
  const single = p.groups.length === 1;
  const drawLots = (players: number[]) => onChange({ ...t, lots: [...t.lots.filter((x) => !players.includes(x)), ...shuffle(players)] });
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h2 className="text-2xl font-extrabold tracking-tight break-words sm:text-3xl">{t.name || "Table tennis tournament"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{formatName[t.format]}, {plural(t.players.length, "player")}, {t.bestOf === 1 ? "1 game" : `best of ${t.bestOf}`}</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button type="button" className={pillButton} onClick={onEdit}><Pencil /> Edit</button>
          <button type="button" className={pillButton} onClick={closeShared ?? (() => setAsking(true))}><Trash2 /> New</button>
        </div>
      </div>
      {asking && (
        <div role="alert" className="no-print mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-destructive/10 p-4 text-sm">
          <span>Delete this tournament and start again?</span>
          <button type="button" className={cn(pillButton, "h-10")} onClick={onReset}>Delete it</button>
          <button type="button" className="min-h-9 cursor-pointer px-2 font-semibold hover:underline" onClick={() => setAsking(false)}>Keep it</button>
        </div>
      )}
      <div className="no-print mt-4 flex items-center gap-3" role="status" aria-label={`${p.done} of ${p.total} matches played`}>
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"><span className="block h-full rounded-full bg-primary transition-[width]" style={{ width: `${(p.done / p.total) * 100}%` }} /></span>
        <span className="text-sm font-medium tabular-nums">{p.done} of {p.total}</span>
      </div>

      {p.podium.length > 0 && (
        <ol className="mt-6 grid gap-3 rounded-3xl bg-brand-navy p-5 text-white sm:grid-cols-3 sm:p-6 print:border print:text-black">
          {p.podium.map((x) => <li key={x.player} className="flex min-w-0 items-center gap-3"><span className="text-3xl" aria-hidden="true">{medals[x.place - 1]}</span><span className="min-w-0"><span className="block text-xs opacity-75">{["Winner", "Second place", "Third place"][x.place - 1]}</span><span className="block truncate font-display text-lg font-bold">{t.players[x.player]}</span></span></li>)}
        </ol>
      )}
      {next.length > 0 && (
        <section className="no-print mt-6">
          <h3 className="flex items-center gap-2 text-lg font-bold tracking-tight"><Swords className="size-5 text-primary" /> Play now</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {next.map((m, i) => <li key={m.id}><p className="mb-1 text-xs text-muted-foreground">Table {i + 1}</p><MatchButton t={t} match={m} onOpen={setOpen} className="border-solid border-primary/50 bg-accent/40" /></li>)}
          </ul>
        </section>
      )}

      {single && (
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] print:block">
          <section className="min-w-0 rounded-3xl border bg-card p-4 sm:p-5 lg:sticky lg:top-24 print:static print:mb-6"><h3 className="mb-2 flex items-center gap-2 text-lg font-bold tracking-tight"><ListOrdered className="size-5 text-primary" /> Table</h3><Standings t={t} group={p.groups[0]} advance={0} onLots={drawLots} /></section>
          <section className="min-w-0"><h3 className="mb-3 text-lg font-bold tracking-tight">Matches</h3><Rounds t={t} group={p.groups[0]} onOpen={setOpen} wide /></section>
        </div>
      )}
      {p.groups.length > 1 && (
        <div className="mt-8 grid items-start gap-5 md:grid-cols-2 print:block print:space-y-6">
          {p.groups.map((g) => (
            <section key={g.name} className="min-w-0 rounded-3xl border bg-card p-4 sm:p-5 print:rounded-none print:border-0 print:p-0">
              <h3 className="mb-2 text-lg font-bold tracking-tight">Group {g.name}</h3>
              <Standings t={t} group={g} advance={t.advance} onLots={drawLots} />
              <div className="mt-5"><Rounds t={t} group={g} onOpen={setOpen} /></div>
            </section>
          ))}
        </div>
      )}
      {p.bracket.length > 0 && <section className="mt-8 break-inside-avoid"><h3 className="mb-3 text-lg font-bold tracking-tight">Bracket</h3><Bracket t={t} rounds={p.bracket} onOpen={setOpen} /></section>}

      <ShareBar
        tool={tool} state={pack(t)} className="mt-8" linkLabel="Copy link with results"
        picture={() => ({ title: t.name || "Table tennis tournament", text: t.name || "Table tennis tournament", draw: draw(t, p) })}
      >
        <button type="button" className={pillButton} onClick={() => { trackTool(tool.key, "print"); window.print(); }}><Printer /> Print</button>
      </ShareBar>
      <p className="no-print mt-3 text-xs text-muted-foreground">The link holds a copy of the results as they are now. Send a new link after you add more results. The names stay in your browser and in the links that you send.</p>
      {open && <ResultDialog key={open.id} t={t} match={open} onClose={() => setOpen(null)} onSave={(r) => { onChange(withResult(t, open.id, r)); setOpen(null); }} />}
    </div>
  );
}

function App({ start, openOwn }: ToolProps<T | null>) {
  const [t, setT] = useState(start);
  const [editing, setEditing] = useState(false);
  const changed = useSaved(tool.key, t ? pack(t) : null);
  const closeShared = changed ? null : openOwn;
  return (
    <>
      {!changed && <SharedNotice openOwn={openOwn}>You see a shared tournament. If you change it, only your own copy changes.</SharedNotice>}
      {t && !editing
        ? <Running t={t} onChange={setT} onEdit={() => setEditing(true)} onReset={() => setT(null)} closeShared={closeShared} />
        : <SetupForm value={t} onSubmit={(next) => { if (!t) trackTool(tool.key, `create_${next.format}`); setT(next); setEditing(false); }} onCancel={t ? () => setEditing(false) : undefined} />}
    </>
  );
}

export function Tournament() {
  return (
    <LiveTool<T | null> tool={tool.key} initial={null} unpack={unpack}>
      {(state, openOwn) => <App start={state} openOwn={openOwn} />}
    </LiveTool>
  );
}

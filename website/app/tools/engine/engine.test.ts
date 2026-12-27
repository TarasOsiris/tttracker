// Run with `npm test`. Expected values come from the rule documents, not from the code.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ballTimes } from "./ball-times";
import { bounce, findAngle, simulate, type Shot } from "./flight";
import { presets, solve } from "./shots";
import { ttrChance, ttrConstant, ttrEvent, noConditions, specialRating, usattExchange, usattTournament } from "./ratings";
import { convert, feetInches, fit } from "./room";
import { addPoint, canStartExpedite, emptyLog, startExpedite, matchState, nextGame, packLog, undo, unpackLog, type MatchLog, type Setup, type Team } from "./scoreboard";
import {
  defaultTournament, estimateMinutes, isValidGame, isValidResult, knockout, normalize, pack, parsePlayers, plan, qualifierOrder, roundRobin, seedOrder, snakeGroups,
  standings, type Match, type Result, type Tournament, unpack, winnerOf,
} from "./tournament";
import { cutWeight, racketRange, rubberSamples } from "./weight";

const names = (n: number) => Array.from({ length: n }, (_, i) => `P${i + 1}`);
const match = (a: number, b: number, games: [number, number], points?: [number, number][]): Match => ({ id: `${a}-${b}`, sides: [a, b], result: { games, points } });

test("round robin: each pair once, nobody twice in a round", () => {
  for (let n = 2; n <= 17; n++) {
    const rounds = roundRobin(Array.from({ length: n }, (_, i) => i), "g");
    const ids = rounds.flatMap((r) => r.matches.map((m) => m.id));
    assert.equal(ids.length, (n * (n - 1)) / 2);
    assert.equal(new Set(ids).size, ids.length);
    for (const r of rounds) assert.equal(new Set(r.matches.flatMap((m) => m.sides)).size, r.matches.length * 2);
    assert.equal(rounds.length, n % 2 ? n : n - 1);
  }
});

test("standings: head-to-head, then games, then points, then the draw", () => {
  // A, B and D all have two wins... B beat D, D beat A, A beat B: the circle is broken by the ratio of games.
  const rows = standings([0, 1, 2, 3], [
    match(0, 1, [3, 0]), match(1, 3, [3, 1]), match(0, 3, [1, 3]), match(0, 2, [3, 2]), match(1, 2, [3, 0]), match(2, 3, [0, 3]),
  ]);
  assert.deepEqual(rows.map((r) => r.player), [0, 3, 1, 2]);
  assert.equal(rows[0].tieBreak, "games");
  // Games among the tied: A 4-3, D 4-4, B 3-4.
  // Two players equal: only their own match counts, not the games against others.
  const two = standings([0, 1, 2], [match(0, 1, [3, 2]), match(1, 2, [3, 0]), match(0, 2, [0, 3])]);
  assert.equal(two.every((r) => r.matchPoints === 3), true);
  // Equal circle in games, separated by points.
  const pts = standings([0, 1, 2], [
    match(0, 1, [1, 0], [[11, 2]]), match(1, 2, [1, 0], [[11, 9]]), match(0, 2, [0, 1], [[9, 11]]),
  ]);
  assert.deepEqual(pts.map((r) => r.player), [0, 2, 1]);
  assert.equal(pts[0].tieBreak, "points");
  const draw = standings([0, 1, 2], [match(0, 1, [3, 0]), match(1, 2, [3, 0]), match(0, 2, [0, 3])]);
  assert.equal(draw.every((r) => r.position === 1 && r.tieBreak === "draw"), true);
});

test("standings: points count only when all tied matches have them, then the lot decides", () => {
  const eleven: [number, number][] = [[11, 2], [11, 2], [11, 2]];
  const circle = [match(0, 1, [3, 0], eleven), match(1, 2, [3, 0]), match(0, 2, [0, 3])];
  assert.equal(standings([0, 1, 2], circle).every((r) => r.tieBreak === "draw" && r.position === 1), true);
  const drawn = standings([0, 1, 2], circle, [2, 0, 1]);
  assert.deepEqual(drawn.map((r) => [r.player, r.position, r.tieBreak]), [[2, 1, "lots"], [0, 2, "lots"], [1, 3, "lots"]]);
});

test("groups: an open tie keeps the bracket open until the lot", () => {
  const t: Tournament = normalize({ ...defaultTournament, format: "groups", players: names(6), groups: 2, advance: 2, bestOf: 1 });
  const groups = plan(t).groups;
  for (const g of groups) {
    const [a, b, c] = [...g.members].sort((x, y) => x - y);
    t.results[`g${a}-${b}`] = { games: [1, 0] };
    t.results[`g${b}-${c}`] = { games: [1, 0] };
    t.results[`g${a}-${c}`] = { games: [0, 1] };
  }
  assert.equal(plan(t).bracket[0].matches.every((m) => m.sides[0] === null && m.sides[1] === null), true);
  const drawn = plan({ ...t, lots: [5, 4, 3, 2, 1, 0] });
  assert.equal(drawn.bracket[0].matches.every((m) => m.sides[0] !== null && m.sides[1] !== null), true);
  assert.deepEqual(unpack(JSON.parse(JSON.stringify(pack({ ...t, lots: [2, 1] }))))!.lots, [2, 1]);
});

test("knockout: third place without the final, and without a stale result", () => {
  const t = normalize({ ...defaultTournament, format: "knockout", players: names(4), bestOf: 1, results: { "k1-0": { games: [1, 0] }, "k1-1": { games: [1, 0] }, k3rd: { games: [1, 0] } } });
  assert.deepEqual(plan(t).podium.map((p) => p.place), [3]);
  assert.equal(normalize({ ...t, thirdPlace: false }).results.k3rd, undefined);
});

test("a walkover gives 2 and 0 match points", () => {
  const rows = standings([0, 1], [{ id: "x", sides: [0, 1], result: { games: [3, 0], walkover: 1 } }]);
  assert.deepEqual(rows.map((r) => r.matchPoints), [2, 0]);
});

test("bracket: seeds 1 and 2 meet only in the final, byes go to the top seeds", () => {
  assert.deepEqual(seedOrder(8), [1, 8, 4, 5, 2, 7, 3, 6]);
  const rounds = knockout(names(6).map((_, side) => ({ side })), {}, true);
  assert.deepEqual(rounds.map((r) => r.name), ["Quarterfinals", "Semifinals", "Final"]);
  assert.deepEqual(rounds[0].matches.filter((m) => m.bye).map((m) => m.sides[0]), [0, 1]);
  assert.equal(rounds.flatMap((r) => r.matches).filter((m) => !m.bye).length, 6);
});

test("knockout: results move the winner on, and a changed early result drops the later ones", () => {
  const win: Result = { games: [3, 1] };
  const t: Tournament = { ...defaultTournament, format: "knockout", players: names(4), results: { "k1-0": win, "k1-1": win, "k2-0": win, k3rd: win } };
  const p = plan(t);
  assert.deepEqual(p.podium.map((x) => x.player), [0, 1, 3]);
  assert.equal(p.done, 4);
  const open = plan({ ...t, results: { "k2-0": win } });
  assert.equal(open.done, 0);
});

test("groups: snake order, no group mates in the first knockout round", () => {
  assert.deepEqual(snakeGroups(8, 2), [[0, 3, 4, 7], [1, 2, 5, 6]]);
  for (const [groups, advance] of [[2, 2], [3, 2], [4, 2], [5, 2], [8, 2], [4, 1], [2, 4], [4, 4], [6, 2], [7, 2]]) {
    const order = qualifierOrder(groups, advance);
    const size = 2 ** Math.ceil(Math.log2(order.length));
    const slots = seedOrder(size).map((s) => order[s - 1]);
    for (let i = 0; i < size; i += 2) if (slots[i] && slots[i + 1]) assert.notEqual(slots[i].group, slots[i + 1].group, `${groups}x${advance}`);
  }
});

test("a full groups event can be played to the end", () => {
  let t = normalize({ ...defaultTournament, format: "groups", players: names(13), groups: 4, advance: 2 });
  for (let i = 0; i < 100; i++) {
    const p = plan(t);
    const next = [...p.groups.flatMap((g) => g.rounds), ...p.bracket].flatMap((r) => r.matches).find((m) => !m.bye && !m.result && m.sides.every((s) => s !== null));
    if (!next) break;
    t = { ...t, results: { ...t.results, [next.id]: { games: next.sides[0]! < next.sides[1]! ? [3, 1] : [1, 3] } } };
  }
  const p = plan(t);
  assert.equal(p.done, p.total);
  assert.equal(p.podium[0].player, 0);
  assert.equal(p.podium.length, 3);
  assert.ok(estimateMinutes(p, t) > 0);
  assert.deepEqual(unpack(JSON.parse(JSON.stringify(pack(t)))), t);
});

test("links: bad data gives null or safe values", () => {
  assert.equal(unpack(null), null);
  assert.equal(unpack([1, "x", 0, ["only one"], 5]), null);
  const t = unpack([1, "x", 9, ["a", "b", 3], 4, 99, 99, 0, 0, [["g0-1", 9, 9, -1], ["bad", 3, 0, -1]]])!;
  assert.deepEqual([t.bestOf, t.players, t.results], [5, ["a", "b"], {}]);
});

test("results and names", () => {
  assert.equal(isValidResult({ games: [3, 1] }, 5), true);
  assert.equal(isValidResult({ games: [3, 3] }, 5), false);
  assert.equal(isValidGame([11, 9]), true);
  assert.equal(isValidGame([11, 10]), false);
  assert.equal(isValidGame([14, 12]), true);
  assert.equal(isValidGame([14, 11]), false);
  assert.equal(winnerOf({ games: [0, 3] }), 1);
  assert.deepEqual(parsePlayers("1. Ann\n2) Bob\n\n Cy "), ["Ann", "Bob", "Cy"]);
  assert.deepEqual(parsePlayers("Ann, Bob; Cy"), ["Ann", "Bob", "Cy"]);
});

const singles: Setup = { names: [["A"], ["B"]], bestOf: 5, target: 11, firstServer: 0 };
const play = (setup: Setup, log: MatchLog, points: string) => [...points].reduce((l, c) => addPoint(setup, l, Number(c) as Team), log);

test("scoreboard: two serves each, one each from 10-10, win by two", () => {
  let log = emptyLog();
  const servers: Team[] = [];
  for (const c of "01010101010101010101") {
    servers.push(matchState(singles, log).server.team);
    log = play(singles, log, c);
  }
  assert.equal(servers.join(""), "00110011001100110011");
  assert.equal(matchState(singles, log).deuce, true);
  assert.equal(matchState(singles, log).server.team, 0);
  log = play(singles, log, "0");
  assert.equal(matchState(singles, log).server.team, 1);
  assert.equal(matchState(singles, log).gamePoint, 0);
  log = play(singles, log, "10");
  assert.equal(matchState(singles, log).gameOver, null);
  log = play(singles, log, "0");
  assert.equal(matchState(singles, log).gameOver, 0);
  log = nextGame(singles, log);
  assert.equal(matchState(singles, log).server.team, 1);
  assert.equal(matchState(singles, log).left, 1);
  // Undo first goes back to the finished game, then takes back its last point.
  assert.equal(matchState(singles, undo(log)).gameOver, 0);
  assert.equal(matchState(singles, undo(undo(log))).gameOver, null);
});

test("scoreboard: the last possible game changes ends at 5", () => {
  const setup = { ...singles, bestOf: 3 };
  let log = nextGame(setup, play(setup, emptyLog(), "0".repeat(11)));
  log = nextGame(setup, play(setup, log, "1".repeat(11)));
  assert.equal(matchState(setup, log).left, 0);
  log = play(setup, log, "10000");
  assert.equal(matchState(setup, log).left, 0);
  log = play(setup, log, "0");
  assert.deepEqual([matchState(setup, log).left, matchState(setup, log).midGameSwap], [1, true]);
  assert.equal(matchState(setup, play(setup, log, "1")).midGameSwap, false);
  log = play(setup, log, "000000");
  assert.equal(matchState(setup, log).winner, 0);
  assert.equal(nextGame(setup, log), log);
});

test("scoreboard: a match of one game changes ends at 5", () => {
  const setup = { ...singles, bestOf: 1 };
  const s = matchState(setup, play(setup, emptyLog(), "00000"));
  assert.deepEqual([s.left, s.midGameSwap], [1, true]);
});

test("scoreboard: expedite after an interrupted rally, and not from 18 points", () => {
  // 2-1: B served one time. The interrupted server serves again, else the last receiver serves.
  const log = play(singles, emptyLog(), "001");
  assert.equal(matchState(singles, log).server.team, 1);
  assert.equal(matchState(singles, startExpedite(log, false)).server.team, 0);
  const again = startExpedite(log, true);
  assert.equal(matchState(singles, again).server.team, 1);
  assert.equal(matchState(singles, play(singles, again, "0")).server.team, 0);
  assert.equal(matchState(singles, play(singles, again, "00")).server.team, 1);
  assert.equal(canStartExpedite(singles, play(singles, emptyLog(), "01010101010101010")), true);
  assert.equal(canStartExpedite(singles, play(singles, emptyLog(), "010101010101010101")), false);
});

test("scoreboard: doubles order (laws 2.13.4 to 2.13.6)", () => {
  const setup: Setup = { names: [["A1", "A2"], ["B1", "B2"]], bestOf: 3, target: 11, firstServer: 0 };
  const label = (s: ReturnType<typeof matchState>) => [s.server, s.receiver].map((p) => setup.names[p.team][p.player]).join(">");
  let log = emptyLog();
  const seen: string[] = [];
  for (const c of "01010101") {
    seen.push(label(matchState(setup, log)));
    log = play(setup, log, c);
  }
  assert.deepEqual(seen.filter((_, i) => i % 2 === 0), ["A1>B1", "B1>A2", "A2>B2", "B2>A1"]);
  // Game 2: B1 serves first. In game 1 A1 served to B1, so A1 receives.
  log = nextGame(setup, play(setup, emptyLog(), "0".repeat(11)));
  assert.equal(label(matchState(setup, log)), "B1>A1");
  assert.equal(label(matchState(setup, { ...log, swapServer: [false, true] })), "B2>A2");
  // Game 3 starts A1 > B2?: in game 2 the player who served to A1 was B1.
  log = nextGame(setup, play(setup, log, "1".repeat(11)));
  assert.equal(label(matchState(setup, log)), "A1>B1");
  // At 5 the pair that receives next changes its order. 5-0: A2 would serve... point 5 is the first serve of A2 (to B2).
  log = play(setup, log, "0000");
  assert.equal(label(matchState(setup, log)), "A2>B2");
  log = play(setup, log, "0");
  assert.equal(label(matchState(setup, log)), "A2>B1");
  log = play(setup, log, "0");
  assert.equal(label(matchState(setup, log)), "B1>A1");
});

test("scoreboard: expedite play starts with the last receiver and stays for the match", () => {
  let log = play(singles, emptyLog(), "010");
  // Points 1 and 2 by A, point 3 by B. B served last, so A serves next.
  log = { ...log, expedite: [3] };
  assert.equal(matchState(singles, log).server.team, 0);
  log = play(singles, log, "0");
  assert.equal(matchState(singles, log).server.team, 1);
  log = nextGame(singles, play(singles, log, "00000000"));
  assert.equal(log.expedite[1], 0);
  const back = unpackLog(JSON.parse(JSON.stringify(packLog(singles, log))))!;
  assert.deepEqual(back.log.games, log.games);
  assert.equal(matchState(back.setup, back.log).server.team, matchState(singles, log).server.team);
});

test("USATT: chart and the three examples of the guide", () => {
  assert.equal(usattExchange(1500, { opponent: 1512, won: true }), 8);
  assert.equal(usattExchange(1500, { opponent: 1513, won: true }), 10);
  assert.equal(usattExchange(1500, { opponent: 1300, won: false }), -40);
  assert.equal(usattExchange(1500, { opponent: 1800, won: false }), 0);
  assert.equal(usattExchange(90, { opponent: 95, won: false }), -3);
  const m = (wins: number[], losses: number[]) => [...wins.map((opponent) => ({ opponent, won: true })), ...losses.map((opponent) => ({ opponent, won: false }))];
  assert.equal(specialRating(m([1800, 1620, 1500], [1400, 1460, 1525])), 1570);
  assert.equal(specialRating(m([1800, 1750, 1730], [1400, 1630, 1722])), 1662);
  assert.equal(specialRating(m([1800, 1610, 1438], [1400, 1410, 1420])), 1528);
  assert.equal(specialRating(m([1800, 1700, 1000], [])), 1750);
  // 1200 beats 1500 and 1600: two 50-point wins with a total difference of 700.
  assert.equal(usattTournament(1200, m([1500, 1600], [])).adjustment, "special");
  // 13 + 20 + 20 points: more than 40, with two wins of 20 points.
  const forty = usattTournament(1500, m([1560, 1590, 1600], []));
  assert.deepEqual([forty.adjustment, forty.base], ["standard", 1553]);
  // 13 points four times is 52, but no win gives 20 points.
  const none = usattTournament(1500, m([1560, 1560, 1560, 1560], []));
  assert.deepEqual([none.adjustment, none.final], ["none", 1552]);
  const std = usattTournament(1500, m([1600, 1600, 1600], []));
  // 20 points each: 60 in the first pass, then 38 below the opponents, so 13 each.
  assert.deepEqual([std.adjustment, std.base, std.final], ["standard", 1560, 1560 + 39]);
});

test("USATT: the special rating has no minimum, and the limit below 100 belongs to the final pass", () => {
  const m = (wins: number[], losses: number[]) => [...wins.map((opponent) => ({ opponent, won: true })), ...losses.map((opponent) => ({ opponent, won: false }))];
  // The base is the mean of the best win and the worst loss, 1575, although the first pass gives more.
  const special = usattTournament(1500, m([1750, 1750, 1750], [1400]));
  assert.deepEqual([special.adjustment, special.base], ["special", specialRating(m([1750, 1750, 1750], [1400]))]);
  // 90 beats 180 and 210 (20 + 25), then loses to 90 (8): 37 points in the first pass, so no adjustment.
  const low = usattTournament(90, m([180, 210], [90]));
  assert.deepEqual([low.adjustment, low.final], ["none", 90 + 20 + 25 - 3]);
});

test("room: another unit does not change the level", () => {
  assert.deepEqual([convert(8, "ft"), convert(26.25, "m"), convert(convert(24, "m"), "ft")], [26.25, 8, 24]);
  const feet = [8, 4, 3].map((v) => convert(v, "ft") * 0.3048);
  assert.equal(fit({ length: feet[0], width: feet[1], height: feet[2] }).level?.name, "Recreation, practice and coaching");
});

test("TTR: values of the official table", () => {
  for (const [diff, p] of [[0, 0.5], [50, 0.683], [100, 0.8227], [150, 0.9091], [214, 0.9639], [400, 0.9979]]) {
    assert.equal(ttrChance(1500 + diff, 1500).toFixed(4), p.toFixed(4));
  }
  assert.equal(ttrConstant(noConditions), 16);
  assert.equal(ttrConstant({ under30: true, under21: true, under16: true, inactive: true }), 32);
  assert.equal(ttrEvent(1500, [{ opponent: 1500, won: true }], 16).change, 8);
  assert.equal(ttrEvent(1500, [{ opponent: 1600, won: false }], 16).change, -3);
});

test("room: levels and units", () => {
  assert.equal(fit({ length: 9, width: 4.5, height: 3 }).level?.length, 9);
  assert.equal(fit({ length: 4.5, width: 9, height: 3 }).level?.length, 9);
  assert.equal(fit({ length: 14, width: 7, height: 5 }).next, null);
  assert.equal(fit({ length: 5, width: 3, height: 2.4 }).level, null);
  assert.equal(fit({ length: 8, width: 8, height: 3 }).tables, 2);
  assert.equal(feetInches(2.74), "9′ 0″");
  assert.equal(feetInches(1.525), "5′ 0″");
});

test("rubber weights: the sheet samples agree with the samples that were weighed after the cut", () => {
  const w = Object.fromEntries(rubberSamples.map((s) => [s.id, cutWeight(s)]));
  for (const id of ["t05", "p1", "g1", "mx-p", "h3-50"]) assert.ok(w[id] > 45 && w[id] < 52, `${id} ${w[id]}`);
  assert.ok(w.agenda < 15);
  assert.ok(cutWeight(rubberSamples[0], [150, 150]) < 49);
});

test("flight: spin bends the ball and the bounce", () => {
  const shot: Shot = { speed: 17, angle: 4.5, aim: 0, topspin: 0, sidespin: 0, height: 0.25, distance: 0.3, serve: false };
  const flat = simulate(shot);
  const loop = simulate({ ...shot, topspin: 120 });
  const chop = simulate({ ...shot, topspin: -40 });
  assert.equal(flat.outcome, "long");
  assert.equal(loop.outcome, "good");
  assert.ok(chop.apex > flat.apex && flat.apex > loop.apex);
  assert.ok(loop.speedOut! > loop.speedIn!, "topspin accelerates the ball at the bounce");
  const push = { ...shot, speed: 6, topspin: -40, height: 0.1, angle: 20 };
  const p = simulate({ ...push, angle: findAngle(push)! });
  assert.ok(p.speedOut! < p.speedIn!);
  assert.ok(simulate({ ...shot, topspin: 120, sidespin: 60 }).path.at(-1)!.p[1] > 0.05, "positive sidespin turns to the left");
  assert.equal(simulate({ ...shot, angle: -8 }).outcome === "net" || simulate({ ...shot, angle: -8 }).outcome === "own-side", true);
});

test("flight: a ball from below the table does not go through it", () => {
  const shot: Shot = { speed: 5, topspin: -30, sidespin: 0, height: -0.15, distance: 0, angle: 35, aim: 0, serve: false };
  assert.equal(simulate(shot).outcome, "under");
});

test("bounce: friction stops when the ball rolls", () => {
  const { v, w } = bounce([5, 0, -3], [0, 5 / 0.02, 0]);
  assert.deepEqual([v[0], w[1]], [5, 250]);
  const slow = bounce([1, 0, -3], [0, 0, 0]);
  assert.ok(Math.abs(slow.v[0] - 0.02 * slow.w[1]) < 1e-9);
});

test("reaction test: the fixed ball times are those of the simulator", () => {
  for (const b of ballTimes) {
    const p = presets.find((x) => x.id === b.id)!;
    assert.deepEqual(b, { id: p.id, name: p.name, ms: Math.round(solve(p.shot).flight.timeToEnd! * 1000), kmh: Math.round(p.shot.speed * 3.6) });
  }
});

test("spin simulator: each example shot except the ball without spin lands on the table", () => {
  for (const p of presets) assert.equal(solve(p.shot).possible, p.id !== "float", p.id);
});

test("flight: a ball that passes outside the net post does not hit the net", () => {
  const shot: Shot = { speed: 15, angle: 0, aim: 20, topspin: 0, sidespin: 0, height: 0.5, distance: 2, serve: false };
  assert.notEqual(simulate(shot).outcome, "net");
  assert.equal(simulate(shot).netClearance, null);
  assert.equal(simulate({ ...shot, aim: 0 }).outcome, "net");
});

test("racket: a weight outside the limits gives no result", () => {
  const racket = (grams: number | null) => racketRange({ blade: { id: null, grams: 86 }, forehand: { id: null, grams }, backhand: { id: null, grams: 48 } }, []);
  for (const grams of [null, -50, 0, 300]) assert.equal(racket(grams), null);
  assert.equal(racket(48)?.reduce((n, p) => n + p.low, 0), 184);
});

// Example shots, and the search for a direction that puts a shot on the table.
import { findAngle, type Flight, type Shot, simulate, TABLE } from "./flight";

export type ShotSettings = {
  speed: number;
  topspin: number;
  sidespin: number;
  height: number;
  distance: number;
  serve: boolean;
  /** The tool looks for the direction. When it is off, `angle` and `aim` count. */
  auto: boolean;
  angle: number;
  aim: number;
};

export type Preset = { id: string; name: string; note: string; shot: ShotSettings };
const base = { sidespin: 0, serve: false, auto: true, angle: 5, aim: 0 };

/** Loops and smash: inside the ranges that Xie, Teh and Qin measured. Serve: the mean of the men in Tamaki and
 * Yoshida. The others are our own examples. */
export const presets: Preset[] = [
  { id: "loop", name: "Fast topspin loop", note: "Fast and with much topspin. The spin pulls the ball down onto the table.", shot: { ...base, speed: 20, topspin: 123, height: 0.25, distance: 0.4 } },
  { id: "slow-loop", name: "Slow, high loop", note: "Less speed, the same spin. The ball goes high, then drops and kicks forward.", shot: { ...base, speed: 13.5, topspin: 125, height: 0, distance: 0.6 } },
  { id: "smash", name: "Smash", note: "Speed is more important than spin. A high contact point makes the shot possible.", shot: { ...base, speed: 25, topspin: 65, height: 0.45, distance: 0.1 } },
  { id: "chop", name: "Defensive chop", note: "Backspin holds the ball up. It floats low over the net and slows down at the bounce.", shot: { ...base, speed: 10, topspin: -60, height: -0.1, distance: 1.5 } },
  { id: "push", name: "Backspin push", note: "A short stroke below the ball. The bounce takes speed away.", shot: { ...base, speed: 5.5, topspin: -35, height: 0.1, distance: 0 } },
  { id: "hook", name: "Loop with sidespin", note: "Sidespin bends the path to the side, and the ball goes on around the table.", shot: { ...base, speed: 15, topspin: 80, sidespin: 80, height: 0.15, distance: 0.6 } },
  { id: "serve", name: "Backspin serve", note: "The ball touches your side first. Backspin keeps the second bounce short.", shot: { ...base, serve: true, speed: 5.4, topspin: -46, height: 0.15, distance: 0.1 } },
  { id: "float", name: "Fast ball, no spin", note: "The same speed as the fast loop, without spin. No direction keeps it on the table.", shot: { ...base, speed: 20, topspin: 0, height: 0.25, distance: 0.4 } },
];

export type Solved = { shot: Shot; flight: Flight; /** The same stroke, without spin. */ plain: Flight; /** False when no direction puts the ball on the table. */ possible: boolean };

export function solve({ auto, ...stroke }: ShotSettings): Solved {
  let shot: Shot = stroke;
  let possible = true;
  if (auto) {
    const depth = stroke.serve ? 0.4 : 0.95;
    shot = { ...stroke, aim: 0 };
    if (stroke.sidespin) {
      // Aim against the curve, so that the ball lands near the middle.
      const flat = findAngle({ ...shot, sidespin: 0 }, depth) ?? 5;
      for (let i = 0; i < 3; i++) {
        const f = simulate({ ...shot, angle: flat }, 0.002);
        const at = f.bounces.find((b) => b.p[0] > TABLE.length / 2)?.p ?? f.path.at(-1)!.p;
        shot = { ...shot, aim: shot.aim - (Math.atan2(at[1], at[0] + stroke.distance) * 180) / Math.PI };
      }
    }
    const angle = findAngle(shot, depth);
    possible = angle !== null;
    shot = { ...shot, angle: angle ?? flattestLong(shot) };
  }
  return { shot, flight: simulate(shot), plain: simulate({ ...shot, topspin: 0, sidespin: 0 }), possible };
}

/** Nothing lands: the flattest direction that is over the net. */
function flattestLong(shot: Shot): number {
  for (let angle = -30; angle <= 60; angle += 0.5) if (simulate({ ...shot, angle }, 0.002, true).outcome === "long") return angle;
  return 10;
}

const numbers = ["speed", "topspin", "sidespin", "height", "distance", "angle", "aim"] as const;
export const limits: Record<(typeof numbers)[number], [number, number]> = {
  speed: [2, 35], topspin: [-80, 150], sidespin: [-100, 100], height: [-0.3, 0.6], distance: [0, 2], angle: [-20, 45], aim: [-20, 20],
};

export const packShot = (s: ShotSettings) => [1, ...numbers.map((k) => s[k]), s.serve ? 1 : 0, s.auto ? 1 : 0];

export function unpackShot(value: unknown): ShotSettings | null {
  if (!Array.isArray(value) || value.length !== numbers.length + 3 || value[0] !== 1 || !value.every((v) => typeof v === "number" && Number.isFinite(v))) return null;
  const at = (k: (typeof numbers)[number]) => Math.min(limits[k][1], Math.max(limits[k][0], value[numbers.indexOf(k) + 1]));
  return {
    speed: at("speed"), topspin: at("topspin"), sidespin: at("sidespin"), height: at("height"), distance: at("distance"), angle: at("angle"), aim: at("aim"),
    serve: value[numbers.length + 1] === 1, auto: value[numbers.length + 2] === 1,
  };
}

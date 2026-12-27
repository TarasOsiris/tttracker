// Flight of a table tennis ball with drag, the Magnus force and a bounce with friction. SI units.
// Axes: x along the table from the player's end line, y to the player's left, z up from the playing surface.

export type Vec = [number, number, number];

export const TABLE = { length: 2.74, width: 1.525, height: 0.76, net: 0.1525, /** From the centre line to the end of the net, outside the side line. */ netSide: 0.915 };
export const BALL = { radius: 0.02, mass: 0.0027 };
const G = 9.81;
const AIR = 1.2;
const AREA = Math.PI * BALL.radius ** 2;

/** Model constants. The page names the paper behind each value. */
export const MODEL = { drag: 0.49, liftMax: 0.288, liftRatio: 0.6, restitution: 0.9, friction: 0.25 };

/** Lift coefficient for a spin ratio (surface speed over ball speed): it rises with the ratio, then levels off. */
export const liftCoefficient = (ratio: number) => MODEL.liftMax * Math.min(1, ratio / MODEL.liftRatio);

const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec) => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]);

function acceleration(v: Vec, w: Vec): Vec {
  const speed = norm(v);
  if (speed < 1e-6) return [0, 0, -G];
  const k = (0.5 * AIR * AREA) / BALL.mass;
  const drag = -k * MODEL.drag * speed;
  const c = cross(w, v);
  const cn = norm(c);
  const lift = cn < 1e-9 ? 0 : (k * liftCoefficient((BALL.radius * norm(w)) / speed) * speed * speed) / cn;
  return [drag * v[0] + lift * c[0], drag * v[1] + lift * c[1], drag * v[2] + lift * c[2] - G];
}

/** One bounce on the table. Friction acts against the slip of the contact point, at most until the ball rolls. */
export function bounce(v: Vec, w: Vec): { v: Vec; w: Vec } {
  const R = BALL.radius;
  const slip = [v[0] - R * w[1], v[1] + R * w[0]];
  const s = Math.hypot(slip[0], slip[1]);
  // A hollow ball has a moment of inertia of 2/3 m R², so 2/5 of the slip speed is enough to stop the slip.
  const j = Math.min(MODEL.friction * (1 + MODEL.restitution) * Math.abs(v[2]), 0.4 * s);
  const [jx, jy] = s < 1e-9 ? [0, 0] : [(-j * slip[0]) / s, (-j * slip[1]) / s];
  const spin = 1.5 / R;
  return { v: [v[0] + jx, v[1] + jy, -MODEL.restitution * v[2]], w: [w[0] + spin * jy, w[1] - spin * jx, w[2]] };
}

export type Shot = {
  /** m/s */
  speed: number;
  /** Degrees above the horizontal. */
  angle: number;
  /** Degrees to the left. */
  aim: number;
  /** Revolutions per second: positive is topspin, negative is backspin. */
  topspin: number;
  /** Revolutions per second: positive turns the ball to the left in the air. */
  sidespin: number;
  /** Height of the contact above the playing surface, m. */
  height: number;
  /** Distance of the contact behind the end line, m. */
  distance: number;
  /** A serve must touch the player's own side first. */
  serve: boolean;
};

export type Sample = { t: number; p: Vec };
export type Bounce = { t: number; p: Vec; before: { v: Vec; w: Vec }; after: { v: Vec; w: Vec } };
export type Outcome = "good" | "net" | "long" | "wide" | "own-side" | "missed-own-side" | "short" | "under";

export type Flight = {
  path: Sample[];
  bounces: Bounce[];
  outcome: Outcome;
  /** Height of the bottom of the ball over the net when it crosses, m. Null when it does not cross the net. */
  netClearance: number | null;
  /** Highest point after the start, m above the playing surface. */
  apex: number;
  /** Time from contact to the opponent's end line, s. */
  timeToEnd: number | null;
  /** Speed at contact with the opponent's side, and after it, m/s. */
  speedIn: number | null;
  speedOut: number | null;
  /** Angle above the horizontal of the ball path before and after the bounce, degrees. */
  angleIn: number | null;
  angleOut: number | null;
};

const HALF = TABLE.length / 2;
const onTable = (p: Vec) => p[0] >= 0 && p[0] <= TABLE.length && Math.abs(p[1]) <= TABLE.width / 2;
const steepness = (v: Vec) => (Math.atan2(Math.abs(v[2]), Math.hypot(v[0], v[1])) * 180) / Math.PI;

/** `untilLanding` stops when the outcome is known. The searches below run hundreds of flights for each step of a slider. */
export function simulate(shot: Shot, dt = 0.001, untilLanding = false): Flight {
  const rad = Math.PI / 180;
  const h = shot.speed * Math.cos(shot.angle * rad);
  let p: Vec = [-shot.distance, 0, shot.height];
  let v: Vec = [h * Math.cos(shot.aim * rad), h * Math.sin(shot.aim * rad), shot.speed * Math.sin(shot.angle * rad)];
  // Topspin turns about +y, which pushes a ball that moves along +x down. Sidespin turns about the vertical axis.
  let w: Vec = [0, shot.topspin * 2 * Math.PI, shot.sidespin * 2 * Math.PI];
  const path: Sample[] = [{ t: 0, p }];
  const bounces: Bounce[] = [];
  let outcome: Outcome | null = null;
  let netClearance: number | null = null;
  let timeToEnd: number | null = null;
  let apex = shot.height;

  for (let i = 1; i <= 4000; i++) {
    const t = i * dt;
    // Midpoint method: the error over a full rally ball is far below a millimetre at this step.
    const a1 = acceleration(v, w);
    const vm: Vec = [v[0] + (a1[0] * dt) / 2, v[1] + (a1[1] * dt) / 2, v[2] + (a1[2] * dt) / 2];
    const a2 = acceleration(vm, w);
    const q: Vec = [p[0] + vm[0] * dt, p[1] + vm[1] * dt, p[2] + vm[2] * dt];
    v = [v[0] + a2[0] * dt, v[1] + a2[1] * dt, v[2] + a2[2] * dt];

    // A ball that goes around the net does not touch it.
    if (p[0] < HALF && q[0] >= HALF && Math.abs(q[1]) <= TABLE.netSide + BALL.radius) {
      netClearance = q[2] - BALL.radius - TABLE.net;
      if (netClearance < 0 && q[2] > -BALL.radius) {
        outcome ??= "net";
        path.push({ t, p: q });
        break;
      }
    }
    if (p[0] < TABLE.length && q[0] >= TABLE.length) timeToEnd = t;
    if (v[2] < 0 && q[2] <= BALL.radius && p[2] > BALL.radius && onTable(q)) {
      const before = { v, w };
      const after = bounce(v, w);
      q[2] = BALL.radius;
      bounces.push({ t, p: q, before, after });
      ({ v, w } = after);
      const own = q[0] < HALF;
      if (outcome === null) {
        if (shot.serve && bounces.length === 1) {
          if (!own) outcome = "missed-own-side";
        } else outcome = own ? "own-side" : "good";
      }
    }
    if (q[2] < 0 && onTable(q)) {
      outcome ??= "under";
      path.push({ t, p: q });
      break;
    }
    if (untilLanding && outcome !== null) break;
    p = q;
    apex = Math.max(apex, p[2]);
    path.push({ t, p });
    if (bounces.length === 4 || p[2] < -TABLE.height + BALL.radius || p[0] > TABLE.length + 2 || p[0] < -2) break;
  }
  if (outcome === null) {
    const [x, y] = p;
    outcome = shot.serve && !bounces.length ? "missed-own-side" : x < HALF ? "short" : Math.abs(y) > TABLE.width / 2 && x <= TABLE.length ? "wide" : "long";
    // A ball that left the side of the table before it passed the end line is wide, also when it lands behind the table.
    const side = path.find((s) => s.p[0] > HALF && s.p[2] <= BALL.radius);
    if (outcome === "long" && side && side.p[0] <= TABLE.length) outcome = "wide";
  }
  const landing = bounces.find((b) => b.p[0] >= HALF);
  return {
    path, bounces, outcome, netClearance, apex, timeToEnd,
    speedIn: landing ? norm(landing.before.v) : null,
    speedOut: landing ? norm(landing.after.v) : null,
    angleIn: landing ? steepness(landing.before.v) : null,
    angleOut: landing ? steepness(landing.after.v) : null,
  };
}

/** An angle that puts the shot on the table: near `depth` (m from the net), but a low ball before a high lob. */
export function findAngle(shot: Shot, depth = 1): number | null {
  let best: { angle: number; cost: number } | null = null;
  for (let angle = -30; angle <= 60; angle += 0.5) {
    const f = simulate({ ...shot, angle }, 0.002, true);
    const landing = f.bounces.find((b) => b.p[0] >= HALF);
    // A centimetre over the net, so that the finer time step of the real run does not turn the shot into a net ball.
    if (f.outcome !== "good" || !landing || (f.netClearance ?? 0) < 0.01) continue;
    const cost = Math.abs(landing.p[0] - HALF - depth) + Math.max(0, angle) * 0.02;
    if (!best || cost < best.cost) best = { angle, cost };
  }
  return best?.angle ?? null;
}

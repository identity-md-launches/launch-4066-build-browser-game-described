// The plan of Halden Quay: where every tower stands, which roofs matter, and
// what a body can stand on, bump into or hook a line to. Numbers only: the
// meshes are made from this plan in city.ts.

/** Small repeatable random number generator, so the city is the same every night. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PITCH = 44;
export const SPAN = 5;
/** Past this distance from the middle the harbour wind turns the wing back. */
export const EDGE = PITCH * (SPAN + 0.62);
export const DISTRICTS = ['Tannery Row', 'Glasshouse Hill', 'Crane Yards'];
/** The district index of the block round the Harbour Beacon. */
export const COURT = 3;

export interface Solid {
  x0: number; x1: number; z0: number; z1: number;
  base: number;
  top: number;
  /** A tower a grapple can bite on, not a tank or a shed. */
  hook: boolean;
}

export type RoofUse = 'plain' | 'start' | 'coil' | 'generator' | 'beacon';

export interface Roof {
  col: number; row: number;
  x: number; z: number;
  w: number; d: number;
  top: number;
  district: number;
  use: RoofUse;
  solid: Solid;
  style: number;
  tint: number;
}

export type PropKind = 'shed' | 'tank' | 'cooler' | 'mast' | 'stack' | 'skylight' | 'sign';
export interface Prop { kind: PropKind; x: number; y: number; z: number; turn: number; district: number; tint: number }

/** A column of warm air. Gas ones always blow, the rest need the district's power. */
export interface Draft { x: number; y: number; z: number; district: number; gas: boolean }

export interface Spot { x: number; y: number; z: number; district: number }

export interface Layout {
  roofs: Roof[];
  solids: Solid[];
  props: Prop[];
  drafts: Draft[];
  generators: Spot[];
  coils: Spot[];
  cells: Spot[];
  start: Spot;
  beacon: Spot;
  /** Roofs the Magpies walk, with how many of them. Late ones only drop in with the airship. */
  guarded: Array<{ roof: Roof; count: number; late: boolean }>;
  /** The winches that will hold the airship over the Beacon. */
  winches: Spot[];
  /** Where spark balloons are tied. */
  moorings: Spot[];
}

const GENERATORS: Array<[number, number, number]> = [[-3, 2, 60], [3, 1, 62], [-1, -4, 60]];
const COILS: Array<[number, number, number, number]> = [
  [-1, 3, 56, 0], [-4, 0, 66, 0],
  [3, 4, 54, 1], [4, -1, 68, 1],
  [2, -3, 58, 2], [-3, -3, 64, 2],
];
const START: [number, number, number] = [0, 5, 66];
const WINCHES: Array<[number, number]> = [[0, 2], [2, -1], [-2, -1]];

export function districtAt(x: number, z: number): number {
  if (Math.hypot(x, z) < PITCH * 1.05) return COURT;
  let best = 0;
  let nearest = Infinity;
  GENERATORS.forEach(([c, r], i) => {
    const d = Math.hypot(x - c * PITCH, z - r * PITCH);
    if (d < nearest) { nearest = d; best = i; }
  });
  return best;
}

export function planCity(): Layout {
  const rand = makeRng(90417);
  const roofs: Roof[] = [];
  const solids: Solid[] = [];
  const props: Prop[] = [];
  const drafts: Draft[] = [];
  const generators: Spot[] = [];
  const coils: Spot[] = [];
  const cells: Spot[] = [];
  const moorings: Spot[] = [];
  const guarded: Array<{ roof: Roof; count: number; late: boolean }> = [];
  const winches: Spot[] = [];
  let start: Spot = { x: 0, y: 0, z: 0, district: 0 };
  let beacon: Spot = { x: 0, y: 0, z: 0, district: COURT };

  const box = (x: number, z: number, w: number, d: number, base: number, top: number, hook: boolean): Solid => {
    const solid = { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, base, top, hook };
    solids.push(solid);
    return solid;
  };

  const furnish = (roof: Roof, x: number, z: number) => {
    const pick = rand();
    const y = roof.top;
    const tint = rand();
    const add = (kind: PropKind, turn = 0) => props.push({ kind, x, y, z, turn, district: roof.district, tint });
    if (pick < 0.24) { add('shed'); box(x, z, 4.2, 3.2, y, y + 3, false); }
    else if (pick < 0.44) { add('tank'); box(x, z, 3.2, 3.2, y, y + 6.4, false); }
    else if (pick < 0.7) { add('cooler'); box(x, z, 3, 2.2, y, y + 1.7, false); }
    else if (pick < 0.84) { add('stack'); box(x, z, 1.4, 1.4, y, y + 4.2, false); }
    else { add('skylight'); box(x, z, 4, 2.8, y, y + 1.1, false); }
  };

  for (let row = -SPAN; row <= SPAN; row += 1) {
    for (let col = -SPAN; col <= SPAN; col += 1) {
      const generator = GENERATORS.findIndex(([c, r]) => c === col && r === row);
      const coil = COILS.findIndex(([c, r]) => c === col && r === row);
      const isStart = col === START[0] && row === START[1];
      const isBeacon = col === 0 && row === 0;
      const special = generator >= 0 || coil >= 0 || isStart || isBeacon;
      const x = col * PITCH + (special ? 0 : (rand() - 0.5) * 5);
      const z = row * PITCH + (special ? 0 : (rand() - 0.5) * 5);
      const w = isBeacon ? 34 : special ? 30 : 22 + rand() * 9;
      const d = isBeacon ? 34 : special ? 30 : 22 + rand() * 9;
      const ring = Math.hypot(col, row);
      let height = 38 + rand() * 32 + Math.max(0, 3 - ring) * 3;
      let use: RoofUse = 'plain';
      if (generator >= 0) { height = GENERATORS[generator][2]; use = 'generator'; }
      if (coil >= 0) { height = COILS[coil][2]; use = 'coil'; }
      if (isStart) { height = START[2]; use = 'start'; }
      if (isBeacon) { height = 64; use = 'beacon'; }
      const district = isBeacon ? COURT : districtAt(x, z);
      const solid = box(x, z, w, d, 0, height, true);
      const style = isBeacon ? 0 : district === 1 ? (rand() < 0.7 ? 1 : 2) : district === 2 ? (rand() < 0.65 ? 2 : 0) : (rand() < 0.7 ? 0 : 2);
      const roof: Roof = { col, row, x, z, w, d, top: height, district, use, solid, style, tint: rand() };
      roofs.push(roof);

      if (use === 'generator') {
        generators.push({ x, y: height, z, district });
        box(x, z, 5.4, 3.4, height, height + 3, false);
        guarded.push({ roof, count: 2, late: false });
        props.push({ kind: 'mast', x: x + 10, y: height, z: z - 10, turn: 0, district, tint: 0 });
      } else if (use === 'coil') {
        coils.push({ x, y: height, z, district: COILS[coil][3] });
        cells.push({ x: x + 11, y: height, z: z + 11, district });
        guarded.push({ roof, count: coil === 0 ? 1 : 2, late: false });
        for (const [sx, sz] of [[-1, 1], [1, -1]]) furnish(roof, x + sx * 5.2, z + sz * 5);
      } else if (use === 'start') {
        start = { x: x, y: height, z: z + 3, district };
        furnish(roof, x - 9, z + 8);
        props.push({ kind: 'mast', x: x + 11, y: height, z: z + 11, turn: 0, district, tint: 0.5 });
      } else if (use === 'beacon') {
        // Setbacks: a stair of ledges up to the lamp room.
        const second = box(x, z, 21, 21, height, height + 18, true);
        const third = box(x, z, 12, 12, second.top, second.top + 16, true);
        roofs.push({ col, row, x, z, w: 21, d: 21, top: second.top, district, use, solid: second, style: 0, tint: roof.tint });
        roofs.push({ col, row, x, z, w: 12, d: 12, top: third.top, district, use, solid: third, style: 0, tint: roof.tint });
        beacon = { x, y: third.top, z, district };
        guarded.push({ roof, count: 3, late: false });
      } else {
        const reachX = w / 2 - 5;
        const reachZ = d / 2 - 5;
        const corners: Array<[number, number]> = [[-1, -1], [1, 1], [-1, 1], [1, -1]];
        const amount = 1 + Math.floor(rand() * 3);
        for (let i = 0; i < amount; i += 1) furnish(roof, x + corners[i][0] * reachX * (0.65 + rand() * 0.35), z + corners[i][1] * reachZ * (0.65 + rand() * 0.35));
        const extra = rand();
        if (extra < 0.24) drafts.push({ x, y: height, z, district, gas: rand() < 0.4 });
        else if (extra < 0.4) cells.push({ x, y: height, z, district });
        else if (extra < 0.55) props.push({ kind: 'sign', x, y: height, z: z + d / 2 - 1.6, turn: rand() < 0.5 ? 0 : Math.PI, district, tint: rand() });
        else if (extra < 0.68) props.push({ kind: 'mast', x, y: height, z, turn: 0, district, tint: rand() });
      }
    }
  }

  // A winch goes on the clearest spot of its roof.
  for (const [col, row] of WINCHES) {
    const roof = roofs.find((r) => r.col === col && r.row === row);
    if (!roof) continue;
    let best = { x: roof.x, z: roof.z };
    let room = -1;
    for (let i = 0; i < 49; i += 1) {
      const x = roof.x + ((i % 7) / 3 - 1) * (roof.w / 2 - 4);
      const z = roof.z + (Math.floor(i / 7) / 3 - 1) * (roof.d / 2 - 4);
      let clear = 9;
      for (const p of props) if (p.y === roof.top) clear = Math.min(clear, Math.hypot(p.x - x, p.z - z) - (p.kind === 'sign' ? 5 : 0));
      for (const p of [...drafts, ...cells]) if (p.y === roof.top) clear = Math.min(clear, Math.hypot(p.x - x, p.z - z));
      if (clear > room + 0.2) { room = clear; best = { x, z }; }
    }
    winches.push({ x: best.x, y: roof.top, z: best.z, district: roof.district });
    box(best.x, best.z, 1.7, 1.7, roof.top, roof.top + 1.5, false);
    guarded.push({ roof, count: 1, late: true });
  }

  // Balloons hang over the streets between towers, at the height a wing passes.
  const plain = roofs.filter((r) => r.use !== 'beacon');
  for (const roof of plain) {
    if (Math.hypot(roof.x - start.x, roof.z - start.z) < PITCH * 0.9) continue;
    const next = plain.find((r) => (rand() < 0.5 ? r.col === roof.col + 1 && r.row === roof.row : r.col === roof.col && r.row === roof.row + 1));
    if (!next || rand() < 0.56) continue;
    const y = (roof.top + next.top) / 2 + 3 + rand() * 9;
    moorings.push({ x: (roof.x + next.x) / 2 + (rand() - 0.5) * 6, y, z: (roof.z + next.z) / 2 + (rand() - 0.5) * 6, district: roof.district });
  }
  return { roofs, solids, props, drafts, generators, coils, cells, start, beacon, guarded, winches, moorings };
}

export interface Contact { solid: Solid; nx: number; nz: number }
export interface Point { x: number; y: number; z: number }

/** Everything that asks the plan a question about space. */
export class Ground {
  constructor(private solids: Solid[]) {}

  /** The highest thing under a body whose feet were at `feet`. 0 is the street. */
  floor(x: number, z: number, feet: number, reach = 0.25): number {
    let best = 0;
    for (const s of this.solids) {
      if (s.top <= feet + 0.45 && s.top > best && x > s.x0 - reach && x < s.x1 + reach && z > s.z0 - reach && z < s.z1 + reach) best = s.top;
    }
    return best;
  }

  /** Moves a body out of any wall it is in and says which wall. */
  push(at: Point, radius: number, feet: number, tall = 1.7): Contact | null {
    let hit: Contact | null = null;
    for (const s of this.solids) {
      if (feet >= s.top - 0.45 || feet + tall <= s.base) continue;
      const left = at.x - (s.x0 - radius);
      const right = s.x1 + radius - at.x;
      const back = at.z - (s.z0 - radius);
      const front = s.z1 + radius - at.z;
      if (left <= 0 || right <= 0 || back <= 0 || front <= 0) continue;
      const least = Math.min(left, right, back, front);
      if (least === left) { at.x -= left; hit = { solid: s, nx: -1, nz: 0 }; }
      else if (least === right) { at.x += right; hit = { solid: s, nx: 1, nz: 0 }; }
      else if (least === back) { at.z -= back; hit = { solid: s, nx: 0, nz: -1 }; }
      else { at.z += front; hit = { solid: s, nx: 0, nz: 1 }; }
    }
    return hit;
  }

  /** How far along the line from a to b the first wall is: 0 to 1, or 1 with nothing in the way. */
  sight(a: Point, b: Point, skip: Solid | null = null, grow = 0): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    let first = 1;
    for (const s of this.solids) {
      if (s === skip) continue;
      let near = 0;
      let far = first;
      const slab = (from: number, step: number, lo: number, hi: number) => {
        if (Math.abs(step) < 1e-6) { if (from < lo || from > hi) far = -1; return; }
        const t0 = (lo - from) / step;
        const t1 = (hi - from) / step;
        near = Math.max(near, Math.min(t0, t1));
        far = Math.min(far, Math.max(t0, t1));
      };
      slab(a.x, dx, s.x0 - grow, s.x1 + grow);
      if (far >= near) slab(a.z, dz, s.z0 - grow, s.z1 + grow);
      if (far >= near) slab(a.y, dy, s.base, s.top + grow);
      if (far >= near && near < first) first = near;
    }
    return first;
  }

  /** The ledge that a throw along the aim would catch, or null. */
  ledge(from: Point, eye: Point, aim: Point, range: number): { point: Point; solid: Solid } | null {
    let best: { point: Point; solid: Solid } | null = null;
    let bestScore = 0.62;
    for (const s of this.solids) {
      if (!s.hook || s.top < from.y - 7 || s.top > from.y + range) continue;
      if (from.x > s.x0 - 0.2 && from.x < s.x1 + 0.2 && from.z > s.z0 - 0.2 && from.z < s.z1 + 0.2) continue;
      if (from.x < s.x0 - range || from.x > s.x1 + range || from.z < s.z0 - range || from.z > s.z1 + range) continue;
      for (let reach = 10; reach <= range + 6; reach += 6) {
        // Where the look passes at this reach, brought to the near side of the roof's edge.
        const wantX = eye.x + aim.x * reach;
        const wantZ = eye.z + aim.z * reach;
        let px = Math.min(s.x1, Math.max(s.x0, wantX));
        let pz = Math.min(s.z1, Math.max(s.z0, wantZ));
        const outX = from.x < s.x0 ? s.x0 : from.x > s.x1 ? s.x1 : null;
        const outZ = from.z < s.z0 ? s.z0 : from.z > s.z1 ? s.z1 : null;
        if (outX !== null && (outZ === null || Math.abs(from.x - outX) > Math.abs(from.z - outZ))) px = outX;
        else if (outZ !== null) pz = outZ;
        const dx = px - from.x;
        const dy = s.top - from.y;
        const dz = pz - from.z;
        const far = Math.hypot(dx, dy, dz);
        if (far > range || far < 5) continue;
        const ex = px - eye.x;
        const ey = s.top - eye.y;
        const ez = pz - eye.z;
        const flat = Math.hypot(ex, ez) || 1;
        const aimFlat = Math.hypot(aim.x, aim.z) || 0.001;
        const side = Math.acos(Math.max(-1, Math.min(1, (ex * aim.x + ez * aim.z) / (flat * aimFlat))));
        const lift = Math.abs(Math.atan2(ey, flat) - Math.atan2(aim.y, aimFlat));
        const score = side + lift * 0.45 + far * 0.002;
        if (score >= bestScore) continue;
        const chest = { x: from.x, y: from.y + 1.2, z: from.z };
        const mark = { x: px, y: s.top + 0.3, z: pz };
        if (this.sight(chest, mark, s) < 0.995) continue;
        bestScore = score;
        best = { point: { x: px, y: s.top, z: pz }, solid: s };
      }
    }
    return best;
  }
}

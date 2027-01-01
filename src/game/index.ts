// Gotham Blackout. The harbour city of Gotham has gone dark. Juno Vale,
// line-rigger, crosses the rooftops by wing and by line, takes back the copper
// coils the Magpies stole, cranks three rooftop generators into life and climbs
// to the Harbour Beacon to throw the last switch.
//
// This file is the rules of a run. The plan of the city is in layout.ts and its
// meshes in city.ts, movement in mover.ts, Juno in juno.ts, the thieves in
// magpies.ts, their balloons in balloons.ts, generators, coils and the Beacon in
// machines.ts, the night in sky.ts and rain.ts, sound in audio.ts, the overlay in
// overlay.ts. The Magpies' flyers are in shrikes.ts and their airship in
// airship.ts; lightning is in bolts.ts and the lessons in coach.ts. What makes it
// a place: mist in haze.ts, shafts of light in shafts.ts, the way power spreads in
// wave.ts, cars and boats in traffic.ts, pigeons and gulls in birds.ts, and the
// dark patch under everything that stands in contacts.ts.
//
// How a run goes:
//   the wing and the line, one guard and one coil: the opening teaches by play;
//   first district lit: a Shrike takes to the air, the balloons begin to lean;
//   second: more Shrikes, quicker Magpies, heavier rain;
//   third: the airship moors over the Beacon. Free three cables under its
//   searchlight, then climb and crank the Beacon itself.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, HudLayout, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Airship, STRIKE_RADIUS } from './airship';
import { createSound } from './audio';
import { Balloons } from './balloons';
import { Birds } from './birds';
import { Bolts } from './bolts';
import { buildCity } from './city';
import { Coach } from './coach';
import { Contacts } from './contacts';
import { buildJuno, type Stance } from './juno';
import { COURT, DISTRICTS, Ground, districtAt, planCity, type Point } from './layout';
import { buildMachines } from './machines';
import { Magpies } from './magpies';
import { DASH_CHARGES, GRAPPLE_RANGE, Mover, RUN } from './mover';
import { clearOverlay, drawOverlay, type Marker, type Pop } from './overlay';
import { Particles } from './particles';
import { buildRain } from './rain';
import { Scarf } from './scarf';
import { Shrikes } from './shrikes';
import { buildSky } from './sky';
import { Traffic } from './traffic';

const CRANK_SECONDS = 8;
const WINCH_SECONDS = 5.5;
const BEACON_SECONDS = 7;
/** What one good surge is worth, and what a missed one costs. */
const SURGE = 0.16;
const SLIP = 0.08;
const SKIM_STATIC = 0.34;
const ARC_RANGE = 32;
const FAREWELL = 4;
const COILS_EACH = 2;
const COLD_SECONDS = 20;
const FLASH_COST = 0.1;
const FLASH_RANGE = 17;
const STREET = 0.7;
const COUNTERS = ['health', 'coils', 'cables', 'lit', 'dash', 'score'];

/** What each choice of night changes. */
interface Night { harm: number; drain: number; pace: number; shrikes: [number, number, number]; band: number }
const NIGHTS = new Map<string, Night>([
  ['breeze', { harm: 0.16, drain: 92, pace: 0.85, shrikes: [1, 2, 2], band: 0.2 }],
  ['clear', { harm: 0.26, drain: 78, pace: 1, shrikes: [1, 2, 3], band: 0.16 }],
  ['storm', { harm: 0.3, drain: 64, pace: 1.15, shrikes: [2, 3, 5], band: 0.12 }],
]);
const FIRST_NIGHT: Night = { harm: 0.16, drain: 92, pace: 0.85, shrikes: [1, 2, 2], band: 0.2 };

/** The thing under her hands: a generator, a winch, or the Beacon. */
interface Job { kind: 'generator' | 'winch' | 'beacon'; index: number; at: Point; lift: number; charge: number }

/** Caps the brightest highlights, so a lamp held close to something cannot flood the glow pass. */
const CAP = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = vec4(clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(6.0)), 1.0); }',
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.15, 1000);
  kit.renderer.toneMappingExposure = 1.15;
  const plan = planCity();
  const ground = new Ground(plan.solids);
  const sky = buildSky(kit, scene);
  const city = buildCity(kit, scene, plan);
  const machines = buildMachines(kit, scene, plan);
  const magpies = new Magpies(kit, scene, plan, ground);
  const balloons = new Balloons(kit, scene, plan);
  const particles = new Particles(kit.quality === 'low' ? 700 : 1800);
  scene.add(particles.points);
  const juno = buildJuno(kit);
  scene.add(juno.group);
  const scarf = new Scarf(juno.cloth);
  scene.add(scarf.mesh);
  const contacts = new Contacts(kit, scene, [
    ...city.patches,
    ...plan.generators.map((g) => ({ x: g.x, y: g.y, z: g.z, wide: 8.4, deep: 6.4 })),
    ...plan.coils.map((c) => ({ x: c.x, y: c.y, z: c.z, wide: 2.6, deep: 2.6 })),
    ...plan.winches.map((w) => ({ x: w.x, y: w.y, z: w.z, wide: 3.6, deep: 3.6 })),
  ]);
  const birds = new Birds(kit, scene, plan);
  const traffic = new Traffic(kit, scene);
  const sound = createSound(kit);
  const shrikes = new Shrikes(kit, scene, ground);
  const airship = new Airship(kit, scene, plan, ground, magpies.spots[1]);
  const bolts = new Bolts(kit.reducedMotion ? 0.7 : 1.6);
  scene.add(bolts.mesh);
  const rain = buildRain(kit, scene);
  const coach = new Coach(kit);

  // Her helmet lamp: a beam ahead and a little spill, so she is never lost against the dark.
  const beam = new THREE.SpotLight(0xffe3b0, 90, 46, 0.5, 0.6, 1.2);
  const spill = new THREE.PointLight(0xffc890, 7, 13, 1.5);
  // One light for whatever has just gone off, wherever it was.
  const burst = new THREE.PointLight(0xffffff, 0, 60, 1.4);
  scene.add(beam, beam.target, spill, burst);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 6).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0x9ffff0 }));
  rope.visible = false;
  rope.frustumCulled = false;
  scene.add(rope);

  // ---- the run ---------------------------------------------------------------
  let yaw = 0;
  let look = 0.2;
  let shake = 0;
  let clock = 0;
  let time = 0;
  let score = 0;
  let health = 1;
  let battery = 1;
  let progress = 0;
  let carried = 0;
  let lit = 0;
  let safe = 0;
  let hurt = 0;
  let glare = 0;
  let cranking = false;
  let crankTime = 0;
  let over = false;
  /** The kit's layout while the end card is up. It is replaced when the player goes back to the title. */
  let endCard: HudLayout | null = null;
  let won = false;
  let night: Night = FIRST_NIGHT;
  let harm = night.harm;
  let drainSeconds = night.drain;
  let pace = night.pace;
  /** 0 to 1: charge taken from skimmed balloons. Full, the next flash is an arc. */
  let charge = 0;
  let streak = 0;
  let skims = 0;
  let grounded = 0;
  /** Seconds of slowed time left after a hit. */
  let held = 0;
  let needle = 0;
  let band = 0.5;
  let slipped = 0;
  let marked = 0;
  let farewell = 0;
  let flown = 0;
  let sinceDash = 9;
  let wet = 0.1;
  let cabled = false;
  const pops: Pop[] = [];
  let hooks = 0;
  let popped = 0;
  let dazed = 0;
  let highest = 0;
  let lastCause = '';
  let lowIn = 0;
  let trailIn = 0;
  let hinted = 0;
  let near = 0;
  let fov = 62;
  /** A run is being played: false on the title and end screens. */
  let live = false;
  let staged = false;
  let splashIn = 0;
  const focus = new THREE.Vector3();
  const goal = new THREE.Vector3();
  const aim = new THREE.Vector3(0, 0, -1);
  const scratch = new THREE.Vector3();
  const wrist = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const size = new THREE.Vector2();

  const rattle = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  /** A flash of light in the world where something happened. */
  const flare = (at: Point, colour: number, power: number) => {
    // Never inside her: a light that close burns her white.
    const close = Math.hypot(at.x - mover.at.x, at.y - mover.at.y, at.z - mover.at.z) < 3;
    burst.position.set(at.x, at.y + (close ? 4.2 : 0.8), at.z);
    burst.color.set(colour);
    burst.intensity = power * (kit.reducedMotion ? 0.3 : 1) * (close ? 0.35 : 1);
  };

  const pop = (at: Point, text: string) => {
    pops.unshift({ at: { x: at.x, y: at.y + 1.4, z: at.z }, text, life: 1.4 });
    if (pops.length > 4) pops.pop();
  };

  const earn = (points: number, at: Point, what: string) => {
    score += points;
    pop(at, `${what} +${points}`);
  };

  /** Takes health, unless she was hurt a moment ago. */
  const wound = (amount: number, cause: string): boolean => {
    if (over || safe > 0) return false;
    health = Math.max(0, health - amount);
    lastCause = cause;
    hurt = 1;
    safe = 1.8;
    rattle(0.45);
    held = kit.reducedMotion ? 0 : 0.12;
    streak = 0;
    // A blow shakes some of the static loose.
    charge = Math.max(0, charge - SKIM_STATIC);
    flare(mover.at, 0xff5a36, 120);
    pop(mover.at, `Health -${Math.round(amount * 100)}`);
    return true;
  };

  const mover = new Mover(ground, (event) => {
    sound.play(event);
    const { x, y, z } = mover.at;
    if (event === 'throw') { hooks += 1; coach.done('hook'); if (mover.line) flare(mover.line, 0x7ff3e0, 40); }
    else if (event === 'land') particles.burst(x, y + 0.1, z, 8, 3, 0.5, 0.35, 0.3, 0.34, 0.32);
    else if (event === 'thud') {
      particles.burst(x, y + 0.1, z, 22, 6, 0.5, 0.35, 0.3, 0.34, 0.32);
      if (y > STREET) { rattle(0.4); wound(harm * 0.6, 'A hard landing finished you.'); }
    } else if (event === 'bump') rattle(0.25);
    else if (event === 'jump') particles.burst(x, y + 0.1, z, 6, 2.5, 0.35, 0.3, 0.3, 0.34, 0.32);
    else if (event === 'open') { coach.done('jump'); coach.done('wing'); particles.burst(x, y + 2, z, 14, 5, 0.4, 0.25, 0.9, 0.7, 0.5); }
    else if (event === 'dash') { safe = Math.max(safe, 0.45); sinceDash = 0; if (!kit.reducedMotion) fov += 7; flare(mover.at, 0x7ff3e0, 50); particles.burst(x, y + 1, z, 14, 8, 0.4, 0.22, 0.2, 0.5, 0.46); }
  });

  const finish = (win: boolean, title: string, reason: string) => {
    if (over) return;
    over = true;
    won = win;
    endCard = null;
    kit.hud.say('');
    sound.play(win ? 'win' : 'lose');
    sound.crank(0);
    kit.store.set('best', Math.max(Math.floor(score), Number(kit.store.get('best')) || 0));
    kit.end({
      won: win, title, reason,
      results: [
        { label: 'Time', value: `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}` },
        { label: 'Districts lit', value: `${lit} of 3` },
        { label: 'Balloons skimmed', value: String(skims) },
        { label: 'Thieves put down', value: String(dazed) },
        { label: 'Lines thrown', value: String(hooks) },
        { label: 'Highest point', value: `${Math.round(highest)} m` },
      ],
    });
  };

  /** The unlit generator she is nearest to, with a little stickiness so the markers do not flicker. */
  const pickNear = () => {
    let best = -1;
    let least = Infinity;
    machines.generators.forEach((g, i) => {
      if (g.running) return;
      const d = Math.hypot(g.at.x - mover.at.x, g.at.z - mover.at.z) - (i === near ? 26 : 0);
      if (d < least) { least = d; best = i; }
    });
    near = best;
  };

  const burstBalloon = (p: Point) => {
    popped += 1;
    sound.play('pop', p);
    particles.burst(p.x, p.y, p.z, 40, 9, 0.8, 0.35, 0.6, 2.2, 2);
  };

  const cutCable = (index: number) => {
    if (airship.state !== 'moored' || airship.winches[index].cut) return;
    airship.cut(index, bolts);
    const w = airship.winches[index].at;
    sound.play('cable', w);
    earn(300, w, 'Cable cut');
    flare(w, 0xffb070, 130);
    rattle(0.4);
    battery = Math.min(1, battery + 0.5);
    health = Math.min(1, health + 0.15);
    particles.burst(w.x, w.y + 1.5, w.z, 70, 12, 1.2, 0.3, 2.4, 1.3, 0.5, -5);
    if (airship.left > 0) coach.say(airship.left === 1 ? 'One cable left. The Hoard is listing.' : 'A cable is away. Two more hold the Hoard to the Beacon.', 4.5, 3);
    else { sound.play('horn'); coach.say('The Hoard is adrift. Climb the Harbour Beacon and crank it.', 7, 3); }
  };

  /** All the static at once: everything near her goes down, and it costs no battery. */
  const arc = () => {
    charge = 0;
    glare = 0.15;
    held = kit.reducedMotion ? 0 : 0.16;
    sound.play('arc');
    rattle(0.5);
    flare(mover.at, 0x7fe8f0, 110);
    const chest = { x: mover.at.x, y: mover.at.y + 1.2, z: mover.at.z };
    const men = magpies.fell(mover.at, ARC_RANGE - 6, 9);
    const flyers = shrikes.fell(mover.at, ARC_RANGE + 8, null);
    const bags = balloons.arc(mover.at, ARC_RANGE - 8);
    for (const p of [...men, ...flyers]) { bolts.strike(chest, p, 0x4fe6ee, 0.09, 0.45); particles.burst(p.x, p.y, p.z, 20, 7, 0.6, 0.3, 0.6, 2.2, 2.2); }
    for (const p of bags) { bolts.strike(chest, p, 0x4fe6ee, 0.08, 0.4); burstBalloon(p); }
    for (let i = 0; i < 5; i += 1) {
      const a = Math.random() * Math.PI * 2;
      bolts.strike(chest, { x: chest.x + Math.cos(a) * 9, y: chest.y + Math.random() * 5 - 1, z: chest.z + Math.sin(a) * 9 }, 0x4fe6ee, 0.05, 0.3);
    }
    const downed = men.length + flyers.length;
    dazed += downed;
    earn(50 + downed * 90 + bags.length * 30, mover.at, 'Arc');
    airship.winches.forEach((w, i) => { if (Math.hypot(w.at.x - mover.at.x, w.at.y - mover.at.y, w.at.z - mover.at.z) < 13) { bolts.strike(chest, w.at, 0x5fd8e6, 0.1, 0.4); cutCable(i); } });
  };

  const strike = () => {
    if (charge >= 1) { arc(); return; }
    if (battery < FLASH_COST) { sound.play('dud'); coach.say('The battery is too low to flash. Find a cell or skim a balloon.', 2.5, 2); return; }
    battery -= FLASH_COST;
    glare = 1;
    sound.play('flash');
    const flat = Math.hypot(aim.x, aim.z) || 1;
    const caught = magpies.dazzle(mover.at, aim.x / flat, aim.z / flat, FLASH_RANGE);
    if (caught > 0) { dazed += caught; earn(caught * 50, mover.at, 'Dazzled'); sound.play('daze'); }
    for (const p of shrikes.fell(mover.at, FLASH_RANGE + 15, aim)) { dazed += 1; earn(90, p, 'Shrike blinded'); sound.play('daze', p); particles.burst(p.x, p.y, p.z, 24, 7, 0.6, 0.3, 2, 1.6, 0.8); }
    for (const p of balloons.flash(mover.at, aim, FLASH_RANGE + 7)) { burstBalloon(p); earn(30, p, 'Popped'); }
    particles.burst(mover.at.x + aim.x * 1.5, mover.at.y + 1.6 + aim.y, mover.at.z + aim.z * 1.5, 18, 8, 0.3, 0.3, 2, 1.8, 1.3);
  };

  /** Close past a balloon and away: battery, a boost, and a third of an arc. */
  const skim = (from: Point) => {
    streak += 1;
    skims += 1;
    const before = charge;
    charge = Math.min(1, charge + SKIM_STATIC);
    battery = Math.min(1, battery + 0.1);
    mover.charges = Math.min(DASH_CHARGES, mover.charges + 1);
    earn(60 * Math.min(5, streak), from, streak > 1 ? `Skim x${Math.min(5, streak)}` : 'Skim');
    const chest = { x: mover.at.x, y: mover.at.y + 1.6, z: mover.at.z };
    for (let i = 0; i < 2; i += 1) bolts.strike(from, chest, 0x7ff3e0, 0.1, 0.4);
    flare(chest, 0x7ff3e0, 110);
    particles.burst(chest.x, chest.y, chest.z, 22, 6, 0.6, 0.25, 0.6, 2.2, 2);
    sound.play('skim');
    if (before < 1 && charge >= 1) { sound.play('full'); if (!coach.teach('arc')) coach.say(`Static full. ${coach.key('secondary')} lets off an arc.`, 3, 1); }
  };

  const touching = (p: Point, reach: number): boolean => Math.hypot(p.x - mover.at.x, p.z - mover.at.z) < reach && Math.abs(p.y - mover.at.y) < 3;

  const pickUp = () => {
    for (const c of machines.coils) {
      if (c.taken || !touching(c.at, 2.3)) continue;
      c.taken = true;
      carried += 1;
      battery = Math.min(1, battery + 0.35);
      earn(100, c.at, 'Coil');
      flare(c.at, 0xffb070, 90);
      sound.play('coil');
      particles.burst(c.at.x, c.at.y + 1.5, c.at.z, 30, 6, 0.8, 0.25, 2.2, 1.1, 0.5);
      coach.say(carried >= COILS_EACH ? 'Two coils. Fit them to a generator and crank it.' : 'Copper coil recovered. A generator needs two.', 3.5, 2);
    }
    for (const c of machines.cells) {
      if (c.taken || !touching(c.at, 1.8)) continue;
      c.taken = true;
      battery = Math.min(1, battery + 0.45);
      earn(20, c.at, 'Battery');
      flare(c.at, 0xffc45a, 60);
      sound.play('cell');
      particles.burst(c.at.x, c.at.y + 1, c.at.z, 20, 5, 0.6, 0.22, 2, 1.5, 0.6);
    }
  };

  const light = (index: number) => {
    const g = machines.generators[index];
    g.running = true;
    g.charge = 1;
    lit += 1;
    battery = 1;
    health = Math.min(1, health + 0.35);
    earn(400, g.at, 'District lit');
    city.setPower(g.district, true);
    sound.play('power');
    rattle(0.3);
    flare({ x: g.at.x, y: g.at.y + 4, z: g.at.z }, 0xffc890, 500);
    particles.burst(g.at.x, g.at.y + 3, g.at.z, 90, 13, 1.4, 0.3, 2.2, 1.6, 0.7, -4);
    shrikes.awake = night.shrikes[lit - 1];
    const name = DISTRICTS[g.district];
    if (lit === 3) { sound.play('horn'); coach.say(`${name} is lit, and the Magpies have had enough. Their airship is coming for the Beacon.`, 6, 3); }
    else if (lit === 1) coach.say(`${name} is lit, and its roof vents blow warm again: glide over one to climb. The Magpies have sent up a Shrike.`, 6.5, 3);
    else coach.say(`${name} is lit. One district is still dark, and more Shrikes are up.`, 5, 3);
  };

  /** What there is to crank where she stands. */
  const jobHere = (): Job | null => {
    const by = (p: Point, reach: number) => Math.hypot(p.x - mover.at.x, p.z - mover.at.z) < reach && Math.abs(p.y - mover.at.y) < 1.6;
    for (let i = 0; i < machines.generators.length; i += 1) {
      const g = machines.generators[i];
      if (g.running || !by(g.at, 5.2)) continue;
      while (g.fitted < COILS_EACH && carried > 0) { g.fitted += 1; carried -= 1; earn(50, g.at, 'Fitted'); sound.play('fit'); flare(g.at, 0xffb070, 80); }
      if (g.fitted < COILS_EACH) {
        if (hinted <= 0) { hinted = 6; coach.say(g.fitted === 0 ? 'This generator is missing both its coils. The Magpies have them.' : 'This generator needs one more coil.', 3, 1); }
        return null;
      }
      return { kind: 'generator', index: i, at: g.at, lift: 3.6, charge: g.charge };
    }
    if (airship.state === 'moored') {
      const index = airship.winches.findIndex((w) => !w.cut && by(w.at, 3.6));
      if (index >= 0) return { kind: 'winch', index, at: airship.winches[index].at, lift: 2.4, charge: airship.winches[index].charge };
    }
    if (airship.state === 'broken' && !machines.beaconLit && by(plan.beacon, 8)) return { kind: 'beacon', index: 0, at: plan.beacon, lift: 3, charge: machines.beaconCharge };
    return null;
  };

  const setCharge = (job: Job, value: number) => {
    job.charge = Math.max(0, Math.min(1, value));
    if (job.kind === 'generator') machines.generators[job.index].charge = job.charge;
    else if (job.kind === 'winch') airship.winches[job.index].charge = job.charge;
    else machines.beaconCharge = job.charge;
  };

  const freshBand = () => { band = (needle + 0.35 + Math.random() * 0.4) % 1; };

  /** Fits coils and cranks. Returns what is being worked on. */
  const work = (dt: number, input: InputState): Job | null => {
    const was = cranking;
    cranking = false;
    slipped = Math.max(0, slipped - dt);
    // Left alone, a crank slowly runs back.
    for (const g of machines.generators) if (!g.running) g.charge = Math.max(0, g.charge - dt * 0.03);
    const job = jobHere();
    if (!job) return null;
    if (!input.held('use') || mover.mode !== 'ground') {
      if (hinted <= 0) { hinted = 5; coach.say(`Hold ${coach.key('use')} to crank`, 3, 1); }
      return job;
    }
    cranking = true;
    if (!was) { needle = 0; freshBand(); }
    const seconds = job.kind === 'generator' ? CRANK_SECONDS : job.kind === 'winch' ? WINCH_SECONDS : BEACON_SECONDS;
    needle = (needle + dt * 0.62 * (0.85 + pace * 0.15)) % 1;
    if (slipped <= 0) setCharge(job, job.charge + dt / seconds);
    if (input.pressed('dash') && slipped <= 0) {
      const off = Math.abs(((needle - band + 1.5) % 1) - 0.5);
      if (off < night.band / 2 + 0.015) {
        setCharge(job, job.charge + SURGE);
        earn(40, job.at, 'Surge');
        sound.play('surge');
        flare({ x: job.at.x, y: job.at.y + 2, z: job.at.z }, 0x7ff3e0, 160);
        particles.burst(job.at.x, job.at.y + 2.4, job.at.z, 26, 8, 0.6, 0.25, 0.8, 2.2, 2, -6);
        freshBand();
      } else {
        // A slip: it kicks back, and the noise carries to everyone on the roof.
        slipped = 0.7;
        setCharge(job, job.charge - SLIP);
        sound.play('slip');
        rattle(0.25);
        flare({ x: job.at.x, y: job.at.y + 1.5, z: job.at.z }, 0xff5a36, 110);
        pop(job.at, magpies.alert(mover.at, 30) > 0 ? 'Slipped, and they heard' : 'Slipped');
      }
    }
    mover.heading = Math.atan2(job.at.x - mover.at.x, job.at.z - mover.at.z);
    if (job.charge >= 1) {
      cranking = false;
      if (job.kind === 'generator') light(job.index);
      else if (job.kind === 'winch') cutCable(job.index);
      else beaconUp();
      return null;
    }
    return job;
  };

  /** The last switch: the camera pulls away as the light comes round, then the run ends. */
  const beaconUp = () => {
    farewell = FAREWELL;
    machines.beaconLit = true;
    city.setPower(COURT, true);
    // The light is more than the Shrikes can look at.
    shrikes.fell(plan.beacon, 400, null);
    shrikes.awake = 0;
    progress = 1;
    score += 1000 + Math.round(Math.max(0, 600 - time) * 2 + health * 300);
    sound.play('power');
    sound.crank(0);
    flare({ x: plan.beacon.x, y: plan.beacon.y + 5, z: plan.beacon.z }, 0xffd08a, 260);
    particles.burst(plan.beacon.x, plan.beacon.y + 7, plan.beacon.z, 140, 20, 1.8, 0.35, 2.4, 1.8, 0.8, -3);
    coach.say('The Beacon is turning. Every ship in the bay can see the harbour again.', FAREWELL, 9);
  };

  const placeCamera = (dt: number, snap: boolean) => {
    const flying = mover.mode === 'glide' || mover.mode === 'zip';
    goal.set(mover.at.x, mover.at.y + (flying ? 1.9 : 1.75), mover.at.z);
    if (snap) focus.copy(goal);
    else { focus.x = goal.x; focus.z = goal.z; focus.y += (goal.y - focus.y) * (1 - Math.exp(-dt * 16)); }
    // An upright phone keeps its read-outs and buttons along the bottom: stand back and tip down, so she stays above them.
    const tall = camera.aspect < 0.8;
    const distance = (flying ? 8.6 : 6.6) * (tall ? 1.3 : 1);
    const flat = Math.cos(look) * distance;
    // Over her right shoulder on foot, so the view ahead is open.
    const side = flying ? 0 : 0.7;
    goal.set(focus.x + Math.sin(yaw) * flat + Math.cos(yaw) * side, focus.y + Math.sin(look) * distance + 0.4, focus.z + Math.cos(yaw) * flat - Math.sin(yaw) * side);
    const clear = ground.sight(focus, goal, null, 0.3);
    camera.position.lerpVectors(focus, goal, Math.max(0.12, clear * 0.97));
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 7);
    }
    aim.set(-Math.sin(yaw) * Math.cos(look - 0.08), -Math.sin(look - 0.08), -Math.cos(yaw) * Math.cos(look - 0.08));
    scratch.copy(camera.position).add(aim);
    camera.lookAt(scratch);
    if (tall) camera.rotateX(-0.13);
    if (flying && !kit.reducedMotion) camera.rotateZ(-mover.bank * 0.16);
    const fast = kit.reducedMotion ? 0 : Math.min(15, Math.max(0, mover.velocity.length() - 14) * 0.75);
    fov += (62 + fast - fov) * (snap ? 1 : Math.min(1, dt * 4));
    if (Math.abs(camera.fov - fov) > 0.02) { camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
  };

  /** Everything seen and heard that moves whether or not a run is being played. */
  const animate = (dt: number) => {
    clock += dt;
    hurt = Math.max(0, hurt - dt * 2.2);
    glare = Math.max(0, glare - dt * 3.4);
    burst.intensity *= Math.max(0, 1 - dt * 6);
    for (const p of pops) p.life -= dt;
    while (pops.length > 0 && pops[pops.length - 1].life <= 0) pops.pop();
    const { at, velocity } = mover;
    const gliding = mover.mode === 'glide';
    const stance: Stance = cranking ? 'crank' : mover.mode;
    const flat = Math.hypot(velocity.x, velocity.z);
    juno.group.position.copy(at);
    juno.group.rotation.y = mover.heading;
    juno.update(dt, { stance, time: clock, pace: mover.mode === 'ground' ? Math.min(1, flat / RUN) : 0, pitch: gliding ? mover.pitch : 0, bank: gliding ? mover.bank : 0, rolling: mover.rolling, hurt: over || farewell > 0 ? 0 : safe - 0.45 });
    juno.group.updateMatrixWorld(true);
    const lamp = battery > 0 ? 0.35 + 0.65 * Math.min(1, battery * 3) : 0.08 + (Math.sin(clock * 21) > 0.6 ? 0.2 : 0);
    juno.lamp(lamp);
    // Turned down while she cranks: the machine is right in front of it.
    beam.intensity = 90 * lamp * (cranking ? 0.3 : 1) + (kit.reducedMotion ? 90 : 900) * glare;
    spill.intensity = 7 * (0.4 + lamp * 0.6);
    // The beam starts ahead of her, clear of the helmet and of the open wing's nose.
    beam.position.set(at.x + aim.x * 1.9, at.y + 1.7 + aim.y * 1.9, at.z + aim.z * 1.9);
    beam.target.position.set(at.x + aim.x * 13, at.y + 1.5 + aim.y * 13, at.z + aim.z * 13);
    spill.position.set(at.x - aim.x * 2.2, at.y + 1.6, at.z - aim.z * 2.2);
    rope.visible = mover.mode === 'zip' && mover.line !== null;
    if (mover.line && rope.visible) {
      juno.wrist.getWorldPosition(wrist);
      scratch.set(mover.line.x, mover.line.y, mover.line.z).sub(wrist);
      rope.position.copy(wrist);
      rope.scale.set(1, Math.max(0.1, scratch.length()), 1);
      rope.quaternion.setFromUnitVectors(up, scratch.normalize());
    }
    // Threads of air off the wing tips, and mist blowing across the roofs.
    trailIn -= dt;
    if (trailIn <= 0 && gliding) {
      trailIn = 0.025;
      const bright = 0.12 + Math.min(1, mover.airspeed / 30) * 0.4;
      for (const tip of juno.tips) {
        tip.getWorldPosition(scratch);
        particles.emit({ x: scratch.x, y: scratch.y, z: scratch.z, vx: 0, vy: 0, vz: 0, life: 0.7, size: 0.14, r: bright, g: bright * 1.25, b: bright * 1.2 });
      }
    }
    if (Math.random() < dt * 14) {
      const a = Math.random() * Math.PI * 2;
      const r = 4 + Math.random() * 26;
      particles.emit({ x: at.x + Math.cos(a) * r, y: at.y - 2 + Math.random() * 9, z: at.z + Math.sin(a) * r, vx: 4, vy: -0.4, vz: 1.6, life: 2.6, size: 0.1, r: 0.16, g: 0.24, b: 0.25 });
    }
    // Static crackles over her while she holds a full charge.
    if (charge >= 1 && Math.random() < dt * 26) particles.emit({ x: at.x + (Math.random() - 0.5) * 2, y: at.y + 0.4 + Math.random() * 1.8, z: at.z + (Math.random() - 0.5) * 2, vx: 0, vy: 1, vz: 0, life: 0.22, size: 0.24, r: 0.6, g: 2.2, b: 2 });
    const siege = airship.state === 'coming' || airship.state === 'moored';
    wet += ((won || farewell > 0 ? 0 : siege ? 1 : airship.state === 'broken' ? 0.35 : 0.1 + lit * 0.22) - wet) * Math.min(1, dt * 0.5);
    rain.update(clock, camera.position, wet, velocity);
    // Drops breaking on the roofs round her.
    splashIn += dt * wet * (kit.quality === 'low' ? 30 : 80);
    while (splashIn > 1) {
      splashIn -= 1;
      const a = Math.random() * Math.PI * 2;
      const r = 1.5 + Math.random() * 13;
      const sx = at.x + Math.cos(a) * r;
      const sz = at.z + Math.sin(a) * r;
      const floor = ground.floor(sx, sz, at.y + 2);
      if (floor > at.y - 9 && floor > 1) particles.emit({ x: sx, y: floor + 0.07, z: sz, vx: 0, vy: 1.1, vz: 0, life: 0.17, size: 0.13, r: 0.3, g: 0.42, b: 0.43, lift: -8 });
    }
    bolts.update(dt, camera.position);
    sky.update(dt, at, camera.position, (city.power[0] + city.power[1] + city.power[2] + city.power[COURT]) / 4);
    if (sky.struck()) {
      sound.play('thunder');
      // A fork somewhere over the bay, in front of her more often than not.
      const a = yaw + Math.PI + (Math.random() - 0.5) * 1.7;
      const foot = { x: at.x + Math.sin(a) * 420, y: 4, z: at.z + Math.cos(a) * 420 };
      const crown = { x: foot.x + (Math.random() - 0.5) * 130, y: 290, z: foot.z + (Math.random() - 0.5) * 130 };
      bolts.strike(crown, foot, 0x9fd8e4, 1.5, 0.5, 20);
      const fork = { x: (crown.x + foot.x) / 2, y: 150, z: (crown.z + foot.z) / 2 };
      bolts.strike(fork, { x: fork.x + (Math.random() - 0.5) * 190, y: 40, z: fork.z + (Math.random() - 0.5) * 90 }, 0x7fc0d0, 0.8, 0.38, 12);
    }
    traffic.update(dt, clock, city.power);
    const startled = birds.update(dt, clock, at, camera.position);
    if (startled) sound.play('flock', startled);
    juno.knot.updateWorldMatrix(true, false);
    scarf.update(dt, juno.knot, Math.min(1, velocity.length() / 26));
    scarf.mesh.visible = juno.group.visible;
    contacts.begin();
    const below = ground.floor(at.x, at.z, at.y);
    const high = at.y - below;
    if (high < 46 && below > 1) contacts.put(at.x, below, at.z, high < 0.6 ? 1.5 : Math.max(0.9, 2.5 - high * 0.03));
    magpies.stand(contacts);
    contacts.end();
    city.update(dt, clock, camera.position, particles);
    machines.update(dt, clock, at, airship.state === 'broken', particles);
    kit.renderer.getDrawingBufferSize(size);
    particles.update(dt, size.y, camera.fov);
    let engine = 0;
    for (const g of machines.generators) if (g.running) engine = Math.max(engine, 1 - Math.hypot(g.at.x - at.x, g.at.y - at.y, g.at.z - at.z) / 40);
    const danger = over ? 0 : Math.max(magpies.chasing > 0 || marked > 0 ? 1 : magpies.notice * 0.6, shrikes.threats().length > 0 ? 0.9 : 0, health < 0.3 ? 0.7 : 0, battery <= 0 ? 0.8 : 0);
    sound.update(dt, { lit, rush: mover.mode === 'ground' ? 0 : Math.min(1, velocity.length() / 32), hum: balloons.hum, engine, danger, siege, rain: wet, ear: at, yaw, ship: Math.max(0, 1 - Math.hypot(airship.at.x - at.x, airship.at.y - at.y, airship.at.z - at.z) / 190) });
  };

  /** Throws her away from what hit her. */
  const knock = (from: Point, lift: number) => {
    const d = Math.hypot(mover.at.x - from.x, mover.at.z - from.z) || 1;
    mover.shove(((mover.at.x - from.x) / d) * 9, lift, ((mover.at.z - from.z) / d) * 9);
  };

  const flockEvents = {
    prod(from: Point): boolean {
      if (!wound(harm * 0.8, 'The Magpies caught you on their roof.')) return false;
      sound.play('hurt');
      knock(from, 6);
      return true;
    },
    noticed() { sound.play('noticed'); },
    swing() { sound.play('swing'); },
  };

  const shrikeEvents = {
    lock(at: Point) { sound.play('lock', at); coach.teach('shrike'); },
    dive(at: Point) { sound.play('dive', at); },
    strike(from: Point) {
      if (sinceDash < 0.6) { dodged(from); return; }
      if (!wound(harm * 0.9, 'A Shrike knocked you out of the air.')) return;
      sound.play('hurt');
      particles.burst(mover.at.x, mover.at.y + 1, mover.at.z, 26, 8, 0.6, 0.3, 2, 0.8, 0.4);
      knock(from, -5);
    },
    miss(at: Point) { if (sinceDash < 1.6) dodged(at); },
    call(from: Point) {
      const woken = magpies.alert(mover.at, 32);
      if (woken === 0) return;
      sound.play('call', from);
      bolts.strike(from, { x: mover.at.x, y: mover.at.y + 1, z: mover.at.z }, 0xff5a36, 0.05, 0.5);
      coach.say('A Shrike has cried out over you. The Magpies here are looking.', 3.5, 2);
    },
    crash(at: Point, balloon: boolean) {
      sound.play('crash', at);
      if (balloon) burstBalloon(at);
      dazed += 1;
      earn(150, at, balloon ? 'Shrike fried' : 'Shrike wrecked');
      flare(at, 0xffa060, 220);
      particles.burst(at.x, at.y, at.z, 50, 11, 1, 0.35, 2.2, 1, 0.5, -6);
    },
    balloon(at: Point): Point | null { return balloons.hit(at, 3); },
  };

  /** A dive slipped with a boost is worth a little static as well. */
  const dodged = (at: Point) => {
    sinceDash = 9;
    charge = Math.min(1, charge + 0.15);
    earn(60, at, 'Dodged');
    flare(at, 0x7ff3e0, 90);
  };

  const shipEvents = {
    marked(at: Point) { marked = 1.2; sound.play('marked'); flare(at, 0xff5a36, 120); },
    struck(at: Point) {
      marked = 0;
      sound.play('bolt', at);
      rattle(0.6);
      flare(at, 0xbdfcff, 260);
      particles.burst(at.x, at.y + 0.5, at.z, 80, 14, 0.9, 0.35, 1.2, 2.2, 2.4);
      const down = magpies.fell(at, STRIKE_RADIUS + 1.5, 9);
      if (down.length > 0) { dazed += down.length; earn(120 * down.length, at, 'Struck by their own bolt'); }
      airship.winches.forEach((w, i) => {
        if (w.cut || Math.hypot(w.at.x - at.x, w.at.z - at.z) > STRIKE_RADIUS + 1 || Math.abs(w.at.y - at.y) > 3) return;
        w.charge = Math.min(1, w.charge + 0.5);
        if (w.charge >= 1) cutCable(i); else pop(w.at, 'The bolt burned the winch');
      });
      if (Math.hypot(mover.at.x - at.x, mover.at.y - at.y, mover.at.z - at.z) < STRIKE_RADIUS && wound(harm * 1.1, 'The airship called a bolt down on you.')) { sound.play('hurt'); knock(at, 8); }
    },
    moored() {
      if (over) return;
      magpies.land();
      sound.play('horn');
      rattle(0.3);
      coach.say('The Hoard has moored over the Beacon. Free the three red cables at their winches.', 6, 3);
    },
  };

  /** Lessons that wait for their moment. */
  const lessons = () => {
    const flying = mover.mode === 'glide';
    if (time > 0.6) coach.teach('jump', true);
    if (mover.mode === 'air' && mover.velocity.y < 6) coach.teach('wing', true);
    if (flying && flown > 1) coach.teach('glide');
    if (mover.aim && flown > 4 && mover.mode !== 'zip') coach.teach('hook', true);
    if (magpies.near(mover.at, 19)) coach.teach('magpie');
    if (flying && hooks > 0 && balloons.nearest(mover.at) < 38) coach.teach('skim');
    if (cranking && crankTime > 0.6) coach.teach('surge');
    if (airship.state === 'moored' && airship.winches.some((w) => !w.cut && Math.hypot(w.at.x - mover.at.x, w.at.z - mover.at.z) < 40)) coach.teach('winch');
  };

  const showHud = (working: Job | null) => {
    const hud = kit.hud;
    const g = near >= 0 ? machines.generators[near] : null;
    const markers: Marker[] = [];
    if (lit === 3) {
      if (airship.state === 'broken') {
        const up = Math.hypot(mover.at.x - plan.beacon.x, mover.at.z - plan.beacon.z) < 9 && mover.at.y > plan.beacon.y - 1;
        hud.objective(up ? 'Crank the Harbour Beacon' : 'Climb the Harbour Beacon');
        if (!up) markers.push({ at: { x: plan.beacon.x, y: plan.beacon.y + 5, z: plan.beacon.z }, label: 'Harbour Beacon', kind: 'beacon' });
      } else if (airship.state === 'moored') {
        hud.objective(`Free the Beacon: ${airship.left} cable${airship.left === 1 ? '' : 's'} left`);
        for (const w of airship.winches) if (!w.cut && !(working?.kind === 'winch' && working.at === w.at)) markers.push({ at: { x: w.at.x, y: w.at.y + 3, z: w.at.z }, label: 'Winch', kind: 'winch' });
      } else hud.objective('Get back to the Beacon: the Hoard is coming');
    } else if (g) {
      const missing = COILS_EACH - g.fitted - carried;
      const name = DISTRICTS[g.district];
      hud.objective(missing <= 0 ? `Crank the ${name} generator` : `${name}: find ${missing} coil${missing === 1 ? '' : 's'}`);
      if (missing > 0) {
        // With this district's coils spent elsewhere, any other coil will do.
        const left = machines.coils.filter((c) => !c.taken);
        const local = left.filter((c) => c.district === g.district);
        for (const c of local.length >= missing ? local : left) markers.push({ at: { x: c.at.x, y: c.at.y + 3, z: c.at.z }, label: 'Coil', kind: 'coil' });
      }
      if (working?.kind !== 'generator') markers.push({ at: { x: g.at.x, y: g.at.y + 5.4, z: g.at.z }, label: 'Generator', kind: 'generator' });
    }
    // Running low: point at the nearest cell still on a roof.
    if (battery < 0.35) {
      let cell: Point | null = null;
      let least = 150;
      for (const c of machines.cells) {
        const d = c.taken ? Infinity : Math.hypot(c.at.x - mover.at.x, c.at.y - mover.at.y, c.at.z - mover.at.z);
        if (d < least) { least = d; cell = c.at; }
      }
      if (cell) markers.push({ at: { x: cell.x, y: cell.y + 1.5, z: cell.z }, label: 'Battery cell', kind: 'cell' });
    }
    hud.meter('health', 'Health', health);
    hud.meter('battery', 'Battery', battery);
    hud.meter('static', 'Static', charge);
    // The read-outs keep their order when coils give way to cables.
    if (lit === 3 && !cabled) { cabled = true; for (const id of COUNTERS) hud.counter(id, '', null); }
    hud.counter('health', 'Health', String(Math.ceil(health * 100)));
    if (lit === 3) hud.counter('cables', 'Cables', `${3 - airship.left} / 3`);
    else hud.counter('coils', 'Coils', String(carried));
    hud.counter('lit', 'Districts', `${lit} / 3`);
    hud.counter('dash', 'Boosts', String(mover.charges));
    hud.counter('score', 'Score', String(Math.floor(score)));
    drawOverlay(hud.canvas, hud.layout(), {
      camera, markers, juno: mover.at, health, hurt, cold: battery <= 0 ? 1 : 0,
      hook: mover.aim && mover.mode !== 'zip' && !cranking ? mover.aim.point : null,
      dial: working && (cranking || working.charge > 0.01) ? { at: { x: working.at.x, y: working.at.y + working.lift, z: working.at.z }, progress: working.charge, needle, band, width: night.band, live: cranking && slipped <= 0 } : null,
      notice: magpies.notice, watch: airship.watch, marked: marked > 0, threats: shrikes.threats(), pops,
      reducedMotion: kit.reducedMotion, time: clock,
    });
  };

  // ---- drawing, with a soft glow on everything bright --------------------------
  let composer: EffectComposer | null = null;
  const drawn = new THREE.Vector2();
  /** The pixel ratio the composer took from the renderer when it was made. It multiplies every size it is given by this. */
  let composerRatio = 1;
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(drawn);
    if (!composer) {
      composerRatio = renderer.getPixelRatio();
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(drawn.x, drawn.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(CAP));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(drawn.x / 2, drawn.y / 2), 0.42, 0.6, 0.95));
      composer.addPass(new OutputPass());
    }
    const key = `${drawn.x}x${drawn.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(drawn.x / composerRatio, drawn.y / composerRatio); }
    composer.render();
  };

  const place = () => {
    mover.reset(plan.start.x, plan.start.y, plan.start.z, Math.PI);
    yaw = 0.25;
    look = 0.16;
  };

  /** The title's picture: Juno at the edge of her roof, the dark city and its Beacon ahead of her. */
  const stage = () => {
    staged = true;
    mover.reset(plan.start.x, plan.start.y, plan.start.z - 16.6, Math.PI);
    city.reset();
    machines.reset();
    airship.reset();
    shrikes.reset();
    magpies.reset();
    balloons.reset();
    lit = 0; safe = 0; battery = 1; health = 1; charge = 0;
    yaw = 0;
  };
  const titleShot = (dt: number) => {
    drift += dt * (kit.reducedMotion ? 0.03 : 0.11);
    const tall = camera.aspect < 0.8;
    yaw = 0.34 + Math.sin(drift) * 0.16;
    const back = tall ? 7.5 : 5.6;
    camera.position.set(mover.at.x + Math.sin(yaw) * back, mover.at.y + 2.1 + Math.sin(drift * 0.7) * 0.25, mover.at.z + Math.cos(yaw) * back);
    camera.lookAt(mover.at.x, mover.at.y + 1.9, mover.at.z);
    // Wide: she stands right of the card. Upright: the skyline shows above it.
    if (tall) camera.rotateX(-0.3); else camera.rotateY(camera.aspect > 1.2 ? 0.36 : 0);
  };
  let drift = 0;

  place();
  placeCamera(0, true);
  return {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      night = NIGHTS.get(options.difficulty) ?? FIRST_NIGHT;
      harm = night.harm;
      drainSeconds = night.drain;
      pace = night.pace;
      charge = 0; streak = 0; skims = 0; grounded = 0; held = 0; needle = 0; slipped = 0; marked = 0; farewell = 0; flown = 0; sinceDash = 9; wet = 0.1;
      pops.length = 0;
      burst.intensity = 0;
      live = true;
      staged = false;
      birds.reset();
      place();
      time = 0; score = 0; health = 1; battery = 1; progress = 0; carried = 0; lit = 0;
      safe = 0; hurt = 0; glare = 0; shake = 0; cranking = false; crankTime = 0; over = false; won = false;
      hooks = 0; popped = 0; dazed = 0; highest = plan.start.y; lastCause = ''; lowIn = 0; hinted = 0; near = 0;
      city.reset();
      machines.reset();
      magpies.reset();
      balloons.reset();
      shrikes.reset();
      airship.reset();
      bolts.clear();
      coach.reset();
      cabled = false;
      for (const id of COUNTERS) kit.hud.counter(id, '', null);
      particles.clear();
      sound.crank(0);
      placeCamera(0, true);
      // Somebody who has lit the Beacon before knows how to fly.
      if (Number(kit.store.get('wins')) > 0) for (const known of ['jump', 'wing', 'glide', 'hook'] as const) coach.done(known);
    },
    update(full: number, input: InputState) {
      if (farewell > 0) {
        // The run is won. Nothing can touch her now: watch the light come round.
        farewell -= full;
        cranking = false;
        mover.velocity.set(0, 0, 0);
        const t = 1 - Math.max(0, farewell) / FAREWELL;
        const away = (9 + t * t * 62) * (camera.aspect < 0.8 ? 1.45 : 1);
        yaw += full * (kit.reducedMotion ? 0.05 : 0.22);
        focus.set(plan.beacon.x, plan.beacon.y + 3 + t * 4, plan.beacon.z);
        camera.position.set(focus.x + Math.sin(yaw) * away, focus.y + 2 + t * 24, focus.z + Math.cos(yaw) * away);
        camera.lookAt(focus);
        camera.updateMatrixWorld();
        magpies.lent = airship.state === 'moored';
      magpies.update(full, clock, mover.at, 0, 1, false, particles, flockEvents);
        shrikes.update(full, clock, mover.at, mover.velocity, false, 1, false, particles, shrikeEvents);
        balloons.update(full, clock, mover.at, 0, camera, particles, false, false);
        airship.update(full, clock, lit, mover.at, mover.velocity, 1, false, particles, bolts, shipEvents);
        coach.update(full, input.device);
        animate(full);
        pops.length = 0;
        kit.hud.objective('The Harbour Beacon is lit');
        kit.hud.counter('score', 'Score', String(Math.floor(score)));
        clearOverlay(kit.hud.canvas);
        if (farewell <= 0) {
          kit.store.set('wins', (Number(kit.store.get('wins')) || 0) + 1);
          finish(true, 'Gotham is lit', 'Three generators running, the airship cut loose, and the Harbour Beacon turning over the water.');
        }
        return;
      }
      // A hit holds time for a moment, so it can be felt.
      const dt = held > 0 ? full * 0.3 : full;
      held = Math.max(0, held - full);
      time += full;
      sinceDash += dt;
      marked = Math.max(0, marked - dt);
      grounded = mover.mode === 'ground' ? grounded + dt : 0;
      if (grounded > 0.6) streak = 0;
      if (mover.mode === 'glide') flown += dt;
      coach.update(full, input.device);
      lessons();
      safe = Math.max(0, safe - dt);
      hinted = Math.max(0, hinted - dt);

      yaw -= input.look.x;
      look = Math.max(-0.75, Math.min(1.1, look - input.look.y));
      let rising = 0;
      for (const v of plan.drafts) {
        if (!v.gas && city.power[v.district] < 0.5) continue;
        const off = Math.hypot(v.x - mover.at.x, v.z - mover.at.z);
        const above = mover.at.y - v.y;
        if (off < 6.5 && above > -1 && above < 34) rising = Math.max(rising, (1 - off / 9) * (1 - Math.max(0, above) / 44));
      }
      yaw += mover.step(dt, input, yaw, look, camera.position, aim, rising, cranking);
      // In the air the view settles back to level when it is left alone.
      if (mover.mode === 'glide' && Math.abs(input.look.y) < 0.0005) look += (0.2 - look) * Math.min(1, dt * 0.7);
      highest = Math.max(highest, mover.at.y);
      if (mover.velocity.y < -2 && magpies.stomp(mover.at)) {
        dazed += 1;
        earn(80, mover.at, 'Dropped on');
        flare(mover.at, 0xffd08a, 110);
        mover.velocity.y = 10;
        mover.mode = 'air';
        sound.play('stomp');
        particles.burst(mover.at.x, mover.at.y, mover.at.z, 20, 6, 0.5, 0.25, 1.8, 1.4, 0.7);
      }

      if (input.pressed('secondary')) strike();
      pickUp();
      const working = work(dt, input);
      crankTime = cranking ? crankTime + dt : 0;
      if (farewell > 0) return;
      sound.crank(cranking && working ? Math.max(0.01, working.charge) : 0);

      // The battery is the clock of a run. It lasts longer where the lights are on.
      // The airship draws on the grid: while it is there, no roof is a refuge.
      const siege = airship.state === 'coming' || airship.state === 'moored';
      const dark = city.power[districtAt(mover.at.x, mover.at.z)] < 0.5;
      battery = Math.max(0, battery - (dt / drainSeconds) * (siege ? 1.1 : dark ? 1 + lit * 0.08 : 0.35));
      lowIn = Math.max(0, lowIn - dt);
      if (battery <= 0) {
        health = Math.max(0, health - dt / COLD_SECONDS);
        lastCause = 'Your battery ran out and the cold of the storm got in.';
      }
      if (battery < 0.25 && lowIn <= 0) {
        lowIn = battery <= 0 ? 5 : 9;
        sound.play('low');
        coach.say(battery <= 0 ? 'Battery out. The cold is taking your health: find a cell or light a generator.' : 'Battery low. Find a glowing cell on a roof, or skim a balloon.', 4, 2);
      }

      placeCamera(dt, false);
      magpies.lent = airship.state === 'moored';
      magpies.update(dt, clock, mover.at, crankTime > 0.8 ? 1 : 0, pace * (1 + lit * 0.06), true, particles, flockEvents);
      const touched = balloons.update(dt, clock, mover.at, lit / 3, camera, particles, true, mover.mode === 'glide' || mover.mode === 'air');
      if (balloons.skimmed && !touched) skim(balloons.skimmed);
      const aloft = mover.mode === 'glide' || (mover.mode === 'air' && mover.at.y - ground.floor(mover.at.x, mover.at.z, mover.at.y) > 6);
      shrikes.update(dt, clock, mover.at, mover.velocity, aloft, pace, true, particles, shrikeEvents);
      airship.update(dt, clock, lit, mover.at, mover.velocity, pace, true, particles, bolts, shipEvents);
      if (touched) {
        sound.play('shock');
        glare = Math.max(glare, 0.5);
        particles.burst(touched.x, touched.y, touched.z, 60, 11, 0.9, 0.35, 0.7, 2.4, 2.2);
        flare(touched, 0x7ff3e0, 300);
        wound(harm, 'A spark balloon brought you down.');
        knock(touched, 7);
      }
      pickNear();
      animate(dt);

      // Progress only climbs: districts first, then the way up the Beacon.
      let part = 0;
      for (const g of machines.generators) if (!g.running) part = Math.max(part, (g.fitted / COILS_EACH) * 0.6 + g.charge * 0.4);
      const climb = Math.max(0, 1 - Math.hypot(mover.at.x - plan.beacon.x, mover.at.y - plan.beacon.y, mover.at.z - plan.beacon.z) / 200);
      let cables = 0;
      for (const w of airship.winches) cables += w.cut ? 1 : w.charge * 0.6;
      const along = lit < 3 ? (lit + part) * 0.25 : airship.state !== 'broken' ? 0.75 + cables * 0.06 : 0.93 + climb * 0.03 + machines.beaconCharge * 0.03;
      progress = Math.max(progress, Math.min(0.99, along));

      if (lit < 3 && hinted <= 0 && Math.hypot(mover.at.x - plan.beacon.x, mover.at.z - plan.beacon.z) < 9 && mover.at.y > plan.beacon.y - 0.5) {
        hinted = 6;
        coach.say('The Beacon has no power yet. Light all three districts first.', 3, 1);
      }

      if (mover.at.y < STREET) health = 0;
      showHud(working);
      if (mover.at.y < STREET) finish(false, 'You fell to the street', `A line-rigger lives on the roofs. You lit ${lit} of 3 districts.`);
      else if (health <= 0) finish(false, 'The lights stay out', lastCause || 'You ran out of health.');
    },
    idle(dt: number) {
      // Title and end screens: the city stays alive behind the card.
      live = false;
      cranking = false;
      if (over) {
        // The end card gives way to the title only through the kit clearing its display, which makes a new layout.
        const now = kit.hud.layout();
        if (endCard && now !== endCard) { over = false; won = false; } else endCard = now;
      }
      if (!over && !staged) stage();
      mover.velocity.multiplyScalar(Math.max(0, 1 - dt * 4));
      yaw += dt * (kit.reducedMotion ? 0.03 : 0.09);
      if (!over) { titleShot(dt); } else {
      const wide = (won ? 58 : 11) * (camera.aspect < 0.8 ? 1.4 : 1);
      const from = won ? plan.beacon : mover.at;
      goal.set(from.x + Math.sin(yaw) * wide, from.y + (won ? 22 : over ? 5 : 3.4), from.z + Math.cos(yaw) * wide);
      focus.set(from.x, from.y + (won ? 4 : 2.4), from.z);
      camera.position.lerpVectors(focus, goal, won ? 1 : Math.max(0.2, ground.sight(focus, goal, null, 0.3) * 0.97));
      camera.lookAt(focus);
      // The card stands on the left of a wide view: keep the subject out from behind it.
      if (camera.aspect > 1.2) camera.rotateY(0.3);
      }
      aim.set(Math.sin(mover.heading), -0.1, Math.cos(mover.heading));
      if (camera.fov !== 55) { fov = 55; camera.fov = 55; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
      magpies.lent = airship.state === 'moored';
      magpies.update(dt, clock, mover.at, 0, 1, false, particles, flockEvents);
      balloons.update(dt, clock, mover.at, 0, camera, particles, false, false);
      shrikes.update(dt, clock, mover.at, mover.velocity, false, 1, false, particles, shrikeEvents);
      airship.update(dt, clock, won ? 3 : 0, mover.at, mover.velocity, 1, false, particles, bolts, shipEvents);
      animate(dt);
      clearOverlay(kit.hud.canvas);
    },
    resize() {
      // A phone that is turned over, paused or in the middle of anything, is framed for its new shape at once.
      if (endCard) endCard = kit.hud.layout();
      if (!live) return;
      if (farewell <= 0) placeCamera(0, false);
      if (time > 0 && farewell <= 0) showHud(null);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          runSpeed: RUN, airspeed: Math.round(mover.velocity.length() * 10) / 10, altitude: Math.round(mover.at.y * 10) / 10,
          grappleRange: GRAPPLE_RANGE, boostCharges: mover.charges, maxBoosts: DASH_CHARGES, battery: Math.round(battery * 100) / 100,
          batterySeconds: drainSeconds, flashRange: FLASH_RANGE, balloonDamage: harm, coils: carried, districtsLit: lit,
          static: Math.round(charge * 100) / 100, skims, balloonsPopped: popped, arcRange: ARC_RANGE, shrikes: shrikes.awake, cablesCut: 3 - airship.left, surgeBand: night.band, aloft: mover.mode === 'ground' ? 0 : 1,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Gotham Blackout',
  tagline: 'Glide the dark rooftops. Bring the lights back.',
  briefing: 'Gotham has gone dark, and the Magpies have its copper. You are Juno Vale, line-rigger. Win back two coils for each rooftop generator and crank all three, then cut the Magpies\' airship off the Harbour Beacon and light it. Stay off the street and clear of the spark balloons.',
  theme: { accent: '#ff9a5c', ink: '#f6ead2', surface: '#0b2329' },
  actions: { primary: 'Grapple', secondary: 'Flash', jump: 'Jump', dash: 'Boost', use: 'Crank' },
  options: [{ id: 'difficulty', label: 'Night', choices: [{ id: 'breeze', label: 'Light air' }, { id: 'clear', label: 'Steady wind' }, { id: 'storm', label: 'Storm watch' }] }],
  setup,
};

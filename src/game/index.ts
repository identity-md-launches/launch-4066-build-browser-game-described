// Skyrigger Blackout. The harbour city of Halden Quay has gone dark. Juno Vale,
// line-rigger, crosses the rooftops by wing and by line, takes back the copper
// coils the Magpies stole, cranks three rooftop generators into life and climbs
// to the Harbour Beacon to throw the last switch.
//
// This file is the rules of a run. The plan of the city is in layout.ts and its
// meshes in city.ts, movement in mover.ts, Juno in juno.ts, the thieves in
// magpies.ts, their balloons in balloons.ts, generators, coils and the Beacon in
// machines.ts, the night in sky.ts, sound in audio.ts, the overlay in overlay.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Balloons } from './balloons';
import { buildCity } from './city';
import { buildJuno, type Stance } from './juno';
import { COURT, DISTRICTS, Ground, districtAt, planCity, type Point } from './layout';
import { buildMachines } from './machines';
import { Magpies } from './magpies';
import { DASH_CHARGES, GRAPPLE_RANGE, Mover, RUN } from './mover';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { buildSky } from './sky';

const CRANK_SECONDS = 5;
const COILS_EACH = 2;
const COLD_SECONDS = 20;
const FLASH_COST = 0.1;
const FLASH_RANGE = 17;
const STREET = 0.7;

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
  const sound = createSound(kit);

  // Her helmet lamp: a beam ahead and a little spill, so she is never lost against the dark.
  const beam = new THREE.SpotLight(0xffe3b0, 90, 46, 0.5, 0.6, 1.2);
  const spill = new THREE.PointLight(0xffc890, 7, 13, 1.5);
  scene.add(beam, beam.target, spill);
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
  let won = false;
  let harm = 0.25;
  let drainSeconds = 84;
  let pace = 1;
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
  const focus = new THREE.Vector3();
  const goal = new THREE.Vector3();
  const aim = new THREE.Vector3(0, 0, -1);
  const scratch = new THREE.Vector3();
  const wrist = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const size = new THREE.Vector2();

  const rattle = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  /** Takes health, unless she was hurt a moment ago. */
  const wound = (amount: number, cause: string): boolean => {
    if (over || safe > 0) return false;
    health = Math.max(0, health - amount);
    lastCause = cause;
    hurt = 1;
    safe = 1.3;
    rattle(0.45);
    return true;
  };

  const mover = new Mover(ground, (event) => {
    sound.play(event);
    const { x, y, z } = mover.at;
    if (event === 'throw') hooks += 1;
    else if (event === 'land') particles.burst(x, y + 0.1, z, 8, 3, 0.5, 0.35, 0.3, 0.34, 0.32);
    else if (event === 'thud') {
      particles.burst(x, y + 0.1, z, 22, 6, 0.5, 0.35, 0.3, 0.34, 0.32);
      if (y > STREET) { rattle(0.4); wound(harm * 0.6, 'A hard landing finished you.'); }
    } else if (event === 'bump') rattle(0.25);
    else if (event === 'open') particles.burst(x, y + 2, z, 14, 5, 0.4, 0.25, 0.9, 0.7, 0.5);
    else if (event === 'dash') { safe = Math.max(safe, 0.4); particles.burst(x, y + 1, z, 16, 6, 0.4, 0.3, 0.6, 1.2, 1.1); }
  });

  const finish = (win: boolean, title: string, reason: string) => {
    if (over) return;
    over = true;
    won = win;
    sound.play(win ? 'win' : 'lose');
    sound.crank(0);
    kit.store.set('best', Math.max(Math.floor(score), Number(kit.store.get('best')) || 0));
    kit.end({
      won: win, title, reason,
      results: [
        { label: 'Time', value: `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}` },
        { label: 'Districts lit', value: `${lit} of 3` },
        { label: 'Lines thrown', value: String(hooks) },
        { label: 'Balloons popped', value: String(popped) },
        { label: 'Magpies dazed', value: String(dazed) },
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

  const strike = () => {
    if (battery < FLASH_COST) { sound.play('dud'); kit.hud.say('The battery is too low to flash. Find a cell.', 2.5); return; }
    battery -= FLASH_COST;
    glare = 1;
    sound.play('flash');
    const flat = Math.hypot(aim.x, aim.z) || 1;
    const caught = magpies.dazzle(mover.at, aim.x / flat, aim.z / flat, FLASH_RANGE);
    if (caught > 0) { dazed += caught; score += caught * 50; sound.play('daze'); }
    for (const p of balloons.flash(mover.at, aim, FLASH_RANGE + 7)) {
      popped += 1;
      score += 30;
      sound.play('pop');
      particles.burst(p.x, p.y, p.z, 40, 9, 0.8, 0.35, 0.6, 2.2, 2);
    }
    particles.burst(mover.at.x + aim.x * 1.5, mover.at.y + 1.6 + aim.y, mover.at.z + aim.z * 1.5, 18, 8, 0.3, 0.3, 2, 1.8, 1.3);
  };

  const touching = (p: Point, reach: number): boolean => Math.hypot(p.x - mover.at.x, p.z - mover.at.z) < reach && Math.abs(p.y - mover.at.y) < 3;

  const pickUp = () => {
    for (const c of machines.coils) {
      if (c.taken || !touching(c.at, 2.3)) continue;
      c.taken = true;
      carried += 1;
      battery = Math.min(1, battery + 0.25);
      score += 100;
      sound.play('coil');
      particles.burst(c.at.x, c.at.y + 1.5, c.at.z, 30, 6, 0.8, 0.25, 2.2, 1.1, 0.5);
      kit.hud.say(carried >= COILS_EACH ? 'Two coils. Fit them to a generator and crank it.' : 'Copper coil recovered. A generator needs two.', 3.5);
    }
    for (const c of machines.cells) {
      if (c.taken || !touching(c.at, 1.8)) continue;
      c.taken = true;
      battery = Math.min(1, battery + 0.45);
      score += 20;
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
    score += 400;
    city.setPower(g.district, true);
    sound.play('power');
    rattle(0.3);
    particles.burst(g.at.x, g.at.y + 3, g.at.z, 90, 13, 1.4, 0.3, 2.2, 1.6, 0.7, -4);
    const name = DISTRICTS[g.district];
    if (lit === 3) kit.hud.say(`${name} is lit, and that is all three. Climb the Harbour Beacon and throw the switch.`, 7);
    else if (lit === 1) kit.hud.say(`${name} is lit. Glide over its roof vents to climb. The balloons have started to lean your way.`, 6);
    else kit.hud.say(`${name} is lit. One district is still dark.`, 5);
  };

  const useWord = (input: InputState): string => (input.device === 'touch' ? 'Hold Crank' : input.device === 'gamepad' ? 'Hold X' : 'Hold E');

  /** Fits coils and cranks. Returns the generator being worked on, or -1. */
  const work = (dt: number, input: InputState): number => {
    cranking = false;
    let at = -1;
    machines.generators.forEach((g, i) => {
      if (g.running) return;
      const close = Math.hypot(g.at.x - mover.at.x, g.at.z - mover.at.z) < 5.2 && Math.abs(g.at.y - mover.at.y) < 1.6;
      if (close) {
        while (g.fitted < COILS_EACH && carried > 0) { g.fitted += 1; carried -= 1; score += 50; sound.play('fit'); }
        if (g.fitted < COILS_EACH) {
          if (hinted <= 0) { hinted = 6; kit.hud.say(g.fitted === 0 ? 'This generator is missing both its coils. The Magpies have them.' : 'This generator needs one more coil.', 3); }
          return;
        }
        at = i;
        if (input.held('use') && mover.mode === 'ground') {
          cranking = true;
          g.charge += dt / CRANK_SECONDS;
          mover.heading = Math.atan2(g.at.x - mover.at.x, g.at.z - mover.at.z);
          if (g.charge >= 1) { cranking = false; at = -1; light(i); }
          return;
        }
        if (hinted <= 0) { hinted = 5; kit.hud.say(`${useWord(input)} to crank the generator`, 3); }
      }
      g.charge = Math.max(0, g.charge - dt * 0.12);
    });
    return at;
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
    const { at, velocity } = mover;
    const gliding = mover.mode === 'glide';
    const stance: Stance = cranking ? 'crank' : mover.mode;
    const flat = Math.hypot(velocity.x, velocity.z);
    juno.group.position.copy(at);
    juno.group.rotation.y = mover.heading;
    juno.update(dt, { stance, time: clock, pace: mover.mode === 'ground' ? Math.min(1, flat / RUN) : 0, pitch: gliding ? mover.pitch : 0, bank: gliding ? mover.bank : 0, rolling: mover.rolling, hurt: over ? 0 : safe - 0.45 });
    juno.group.updateMatrixWorld(true);
    const lamp = battery > 0 ? 0.35 + 0.65 * Math.min(1, battery * 3) : 0.08 + (Math.sin(clock * 21) > 0.6 ? 0.2 : 0);
    juno.lamp(lamp);
    beam.intensity = 90 * lamp + (kit.reducedMotion ? 90 : 900) * glare;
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
    sky.update(dt, at, camera.position, (city.power[0] + city.power[1] + city.power[2] + city.power[COURT]) / 4);
    if (sky.struck()) sound.play('thunder');
    city.update(dt, clock, camera.position, particles);
    machines.update(dt, clock, at, lit === 3, particles);
    kit.renderer.getDrawingBufferSize(size);
    particles.update(dt, size.y, camera.fov);
    let engine = 0;
    for (const g of machines.generators) if (g.running) engine = Math.max(engine, 1 - Math.hypot(g.at.x - at.x, g.at.y - at.y, g.at.z - at.z) / 40);
    const danger = over ? 0 : Math.max(magpies.chasing > 0 ? 1 : magpies.notice * 0.6, health < 0.3 ? 0.7 : 0, battery <= 0 ? 0.8 : 0);
    sound.update(dt, { lit, rush: mover.mode === 'ground' ? 0 : Math.min(1, velocity.length() / 32), hum: balloons.hum, engine, danger });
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

  const showHud = (working: number) => {
    const hud = kit.hud;
    const g = near >= 0 ? machines.generators[near] : null;
    const markers: Marker[] = [];
    if (lit === 3) {
      hud.objective('Climb the Harbour Beacon');
      markers.push({ at: { x: plan.beacon.x, y: plan.beacon.y + 5, z: plan.beacon.z }, label: 'Harbour Beacon', kind: 'beacon' });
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
      markers.push({ at: { x: g.at.x, y: g.at.y + 5.4, z: g.at.z }, label: 'Generator', kind: 'generator' });
    }
    hud.meter('health', 'Health', health);
    hud.meter('battery', 'Battery', battery);
    hud.counter('coils', 'Coils', String(carried));
    hud.counter('lit', 'Districts', `${lit} / 3`);
    hud.counter('dash', 'Boosts', String(mover.charges));
    hud.counter('score', 'Score', String(Math.floor(score)));
    const w = working >= 0 ? machines.generators[working] : null;
    drawOverlay(hud.canvas, hud.layout(), {
      camera, markers, juno: mover.at, health, hurt, cold: battery <= 0 ? 1 : 0,
      hook: mover.aim && mover.mode !== 'zip' ? mover.aim.point : null,
      dial: w && w.charge > 0.01 ? { at: { x: w.at.x, y: w.at.y + 3.6, z: w.at.z }, progress: w.charge } : null,
      notice: magpies.notice, reducedMotion: kit.reducedMotion, time: clock,
    });
  };

  // ---- drawing, with a soft glow on everything bright --------------------------
  let composer: EffectComposer | null = null;
  const drawn = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(drawn);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(drawn.x, drawn.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(CAP));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(drawn.x / 2, drawn.y / 2), 0.42, 0.6, 0.95));
      composer.addPass(new OutputPass());
    }
    const key = `${drawn.x}x${drawn.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(drawn.x, drawn.y); }
    composer.render();
  };

  const place = () => {
    mover.reset(plan.start.x, plan.start.y, plan.start.z, Math.PI);
    yaw = 0.25;
    look = 0.16;
  };

  place();
  placeCamera(0, true);
  return {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      const hard = options.difficulty === 'storm';
      harm = hard ? 0.34 : 0.25;
      drainSeconds = hard ? 66 : 84;
      pace = hard ? 1.18 : 1;
      place();
      time = 0; score = 0; health = 1; battery = 1; progress = 0; carried = 0; lit = 0;
      safe = 0; hurt = 0; glare = 0; shake = 0; cranking = false; crankTime = 0; over = false; won = false;
      hooks = 0; popped = 0; dazed = 0; highest = plan.start.y; lastCause = ''; lowIn = 0; hinted = 0; near = 0;
      city.reset();
      machines.reset();
      magpies.reset();
      balloons.reset();
      particles.clear();
      sound.crank(0);
      placeCamera(0, true);
      const best = Number(kit.store.get('best')) || 0;
      kit.hud.say(`Jump off the roof, then press Jump again in the air to open your wing.${best > 0 ? ` Best score: ${best}.` : ''}`, 7);
    },
    update(dt: number, input: InputState) {
      time += dt;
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
        score += 80;
        mover.velocity.y = 10;
        mover.mode = 'air';
        sound.play('stomp');
        particles.burst(mover.at.x, mover.at.y, mover.at.z, 20, 6, 0.5, 0.25, 1.8, 1.4, 0.7);
      }

      if (input.pressed('secondary')) strike();
      pickUp();
      const working = work(dt, input);
      crankTime = cranking ? crankTime + dt : 0;
      sound.crank(cranking && working >= 0 ? machines.generators[working].charge : 0);

      // The battery is the clock of a run. It lasts longer where the lights are on.
      const dark = city.power[districtAt(mover.at.x, mover.at.z)] < 0.5;
      battery = Math.max(0, battery - (dt / drainSeconds) * (dark ? 1 + lit * 0.08 : 0.35));
      lowIn = Math.max(0, lowIn - dt);
      if (battery <= 0) {
        health = Math.max(0, health - dt / COLD_SECONDS);
        lastCause = 'Your battery ran out and the cold of the storm got in.';
      }
      if (battery < 0.25 && lowIn <= 0) {
        lowIn = battery <= 0 ? 5 : 9;
        sound.play('low');
        kit.hud.say(battery <= 0 ? 'Battery out. The cold is taking your health: find a cell or light a generator.' : 'Battery low. Look for a glowing cell on a roof.', 4);
      }

      placeCamera(dt, false);
      magpies.update(dt, clock, mover.at, crankTime > 0.8 ? 1 : 0, pace, true, particles, flockEvents);
      const touched = balloons.update(dt, clock, mover.at, lit / 3, camera, particles, true);
      if (touched) {
        sound.play('shock');
        glare = Math.max(glare, 0.5);
        particles.burst(touched.x, touched.y, touched.z, 60, 11, 0.9, 0.35, 0.7, 2.4, 2.2);
        wound(harm, 'A spark balloon brought you down.');
        knock(touched, 7);
      }
      pickNear();
      animate(dt);

      // Progress only climbs: districts first, then the way up the Beacon.
      let part = 0;
      for (const g of machines.generators) if (!g.running) part = Math.max(part, (g.fitted / COILS_EACH) * 0.6 + g.charge * 0.4);
      const climb = lit === 3 ? Math.max(0, 1 - Math.hypot(mover.at.x - plan.beacon.x, mover.at.y - plan.beacon.y, mover.at.z - plan.beacon.z) / 200) * 0.09 : 0;
      progress = Math.max(progress, Math.min(0.99, (lit + part) * 0.3 + climb));

      if (Math.hypot(mover.at.x - plan.beacon.x, mover.at.z - plan.beacon.z) < 9 && mover.at.y > plan.beacon.y - 0.5) {
        if (lit === 3) {
          machines.beaconLit = true;
          city.setPower(COURT, true);
          score += 1000 + Math.round(Math.max(0, 480 - time) * 3 + health * 300);
          progress = 1;
          showHud(-1);
          finish(true, 'Halden Quay is lit', 'Three generators running and the Harbour Beacon turning over the water.');
          return;
        }
        if (hinted <= 0) { hinted = 6; kit.hud.say('The Beacon has no power yet. Light all three districts first.', 3); }
      }

      if (mover.at.y < STREET) health = 0;
      showHud(working);
      if (mover.at.y < STREET) finish(false, 'You fell to the street', `A line-rigger lives on the roofs. You lit ${lit} of 3 districts.`);
      else if (health <= 0) finish(false, 'The lights stay out', lastCause || 'You ran out of health.');
    },
    idle(dt: number) {
      // Title and end screens: the city stays alive and the camera circles it.
      cranking = false;
      mover.velocity.multiplyScalar(Math.max(0, 1 - dt * 4));
      yaw += dt * (kit.reducedMotion ? 0.03 : 0.09);
      const wide = won ? 58 : 11;
      const from = won ? plan.beacon : mover.at;
      goal.set(from.x + Math.sin(yaw) * wide, from.y + (won ? 22 : over ? 5 : 3.4), from.z + Math.cos(yaw) * wide);
      focus.set(from.x, from.y + (won ? 4 : 2.4), from.z);
      camera.position.lerpVectors(focus, goal, won ? 1 : Math.max(0.2, ground.sight(focus, goal, null, 0.3) * 0.97));
      camera.lookAt(focus);
      aim.set(Math.sin(mover.heading), -0.1, Math.cos(mover.heading));
      if (camera.fov !== 55) { fov = 55; camera.fov = 55; camera.updateProjectionMatrix(); }
      camera.updateMatrixWorld();
      magpies.update(dt, clock, mover.at, 0, 1, false, particles, flockEvents);
      balloons.update(dt, clock, mover.at, 0, camera, particles, false);
      animate(dt);
      clearOverlay(kit.hud.canvas);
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
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Skyrigger Blackout',
  tagline: 'Glide the dark rooftops. Bring the lights back.',
  briefing: 'Halden Quay has lost its power, and the Magpies have stolen the copper. Take back two coils for each rooftop generator, crank all three, then climb the Harbour Beacon. Keep off the street and clear of the spark balloons.',
  theme: { accent: '#ff9a5c', ink: '#f6ead2', surface: '#0b2329' },
  actions: { primary: 'Grapple', secondary: 'Flash', jump: 'Jump', dash: 'Boost', use: 'Crank' },
  options: [{ id: 'difficulty', label: 'Night', choices: [{ id: 'clear', label: 'Steady wind' }, { id: 'storm', label: 'Storm watch' }] }],
  setup,
};

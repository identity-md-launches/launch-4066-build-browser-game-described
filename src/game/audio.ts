// Every sound is made here from oscillators and noise: the wind in the wires, a
// score that gains a layer with each district, the generators, and each effect.
// Everything goes through one soft limiter into the kit's output, so volume and
// pause just work and a busy moment never clips. Effects that happen somewhere
// are placed left or right of her and fall away with distance.
import type { Kit } from '../platform/kit/types';
import type { Point } from './layout';
import type { MoveEvent } from './mover';

export type SoundName = MoveEvent | 'flash' | 'dud' | 'shock' | 'pop' | 'hurt' | 'noticed' | 'swing' | 'stomp' | 'daze' | 'coil' | 'fit' | 'cell' | 'power' | 'thunder' | 'low' | 'win' | 'lose'
  | 'flock' | 'bell' | 'ferry' | 'splash' | 'skim' | 'full' | 'arc' | 'lock' | 'dive' | 'call' | 'crash' | 'surge' | 'slip' | 'marked' | 'bolt' | 'cable' | 'horn';

export interface SoundState {
  /** Districts running, 0 to 3. */
  lit: number;
  /** 0 to 1: how fast the air is going past. */
  rush: number;
  /** 0 to 1: how close the nearest spark balloon is. */
  hum: number;
  /** 0 to 1: how close the nearest running generator is. */
  engine: number;
  /** 0 to 1: how much trouble she is in. */
  danger: number;
  /** 0 to 1: how close the airship's engines are. */
  ship: number;
  /** 0 to 1: how hard it is raining. */
  rain: number;
  /** Where she is, and which way the camera looks (radians). */
  ear: Point;
  yaw: number;
  /** The airship is over the Beacon: the score goes to double time. */
  siege: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** `at` is where it happens. Left out, it happens to her. */
  play(name: SoundName, at?: Point): void;
  /** The rising whine while a generator is cranked. 0 stops it. */
  crank(progress: number): void;
}

const ROOT = 110;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
// Four bars, minor with a raised sixth: uneasy but on the move.
const CHORDS: number[][] = [[0, 7, 10, 15], [5, 9, 12, 19], [-2, 5, 10, 14], [3, 7, 10, 17]];
const BASS = [0, 5, -2, 3];
const PATTERN = [0, 2, 1, 3, 2, 1, 3, 2];
// The tune over them, eight bars long: [half-beat, note, length in half-beats].
const TUNE: Array<[number, number, number]> = [
  [0, 12, 6], [6, 15, 2], [8, 19, 7], [16, 17, 5], [22, 15, 2], [24, 14, 7],
  [32, 10, 6], [38, 14, 2], [40, 17, 7], [48, 15, 4], [52, 14, 4], [56, 10, 7],
  [64, 12, 4], [68, 15, 4], [72, 22, 7], [80, 21, 5], [86, 19, 2], [88, 17, 7],
  [96, 17, 4], [100, 14, 4], [104, 10, 6], [112, 15, 5], [118, 14, 2], [120, 12, 8],
];
const STEP = 60 / 104 / 2;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -15;
  limit.knee.value = 12;
  limit.ratio.value = 7;
  limit.attack.value = 0.004;
  limit.release.value = 0.22;
  const level = ctx.createGain();
  level.gain.value = 0.92;
  limit.connect(level).connect(out);
  const dry = ctx.createGain();
  dry.connect(limit);
  const seconds = 2.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2.8);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.26;
  room.connect(wet).connect(limit);
  /** Where effects made right now are sent: straight in, or through a place in the world. */
  let bus: AudioNode = dry;
  const ear = { x: 0, y: 0, z: 0, yaw: 0 };

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  /** A noise loop through a filter, whose level and pitch are moved every frame. */
  const air = (type: BiquadFilterType, frequency: number, q: number) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start(0, Math.random());
    return { filter, gain };
  };
  const drone = (type: OscillatorType, frequency: number, cutoff: number) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    osc.connect(filter).connect(gain).connect(dry);
    osc.start();
    return { osc, filter, gain };
  };
  const wind = air('bandpass', 380, 0.8);
  const rush = air('bandpass', 900, 0.5);
  const rumble = air('lowpass', 95, 0.5);
  const hiss = air('highpass', 3200, 0.4);
  const patter = air('bandpass', 1250, 0.5);
  const hum = drone('sawtooth', 100, 700);
  const engine = drone('sawtooth', 55, 260);
  const ship = drone('sawtooth', 41, 170);
  const throb = drone('sawtooth', 43.4, 150);
  const whine = drone('triangle', 220, 2600);
  const pad = CHORDS[0].map((n) => [-6, 7].map((cents) => {
    const voice = drone('sawtooth', note(n), 420);
    voice.osc.detune.value = cents;
    voice.gain.connect(room);
    return voice;
  }));

  const shape = (gain: GainNode, start: number, length: number, peak: number, attack: number, echo: number) => {
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    gain.connect(bus);
    if (echo > 0) { const send = ctx.createGain(); send.gain.value = echo; gain.connect(send).connect(room); }
  };
  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo = 0.3, attack = 0.008) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    osc.connect(gain);
    shape(gain, start, length, peak, attack, echo);
    osc.start(start);
    osc.stop(start + length + 0.05);
  };
  const puff = (type: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo = 0.2, attack = 0.01, q = 0.8) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    source.connect(filter).connect(gain);
    shape(gain, start, length, peak, attack, echo);
    source.start(start, Math.random());
    source.stop(start + length + 0.05);
  };

  /** A bell: partials that do not quite agree, each dying at its own rate. */
  const bell = (pitch: number, now: number, peak: number) => {
    for (const [ratio, share, length] of [[1, 1, 4.2], [2.01, 0.6, 2.8], [2.76, 0.4, 1.9], [5.4, 0.2, 0.8]]) tone('sine', pitch * ratio, pitch * ratio, now, length, peak * share, 1, 0.004);
  };

  const effects = new Map<SoundName, (now: number) => void>([
    ['jump', (now) => { puff('bandpass', 500, 1300, now, 0.16, 0.12); tone('sine', 190, 320, now, 0.12, 0.07, 0.1); }],
    ['open', (now) => { puff('lowpass', 1800, 300, now, 0.3, 0.5, 0.3, 0.004); puff('bandpass', 700, 1500, now + 0.04, 0.35, 0.18); }],
    ['close', (now) => { puff('bandpass', 1500, 500, now, 0.2, 0.2); }],
    ['land', (now) => { tone('sine', 110, 55, now, 0.16, 0.24, 0.1); puff('lowpass', 700, 200, now, 0.14, 0.24); }],
    ['thud', (now) => { tone('sine', 90, 32, now, 0.4, 0.55, 0.2); puff('lowpass', 500, 90, now, 0.4, 0.55); }],
    ['bump', (now) => { tone('triangle', 150, 60, now, 0.22, 0.3, 0.2); puff('lowpass', 900, 200, now, 0.2, 0.35); }],
    ['throw', (now) => { puff('highpass', 1800, 4200, now, 0.2, 0.16, 0.2, 0.004); tone('sawtooth', 320, 1250, now, 0.16, 0.05, 0.2); tone('square', 1500, 1500, now + 0.15, 0.05, 0.06, 0.6); }],
    ['catch', (now) => { tone('triangle', 620, 420, now, 0.1, 0.14, 0.3); puff('lowpass', 1200, 300, now, 0.12, 0.26); }],
    ['dash', (now) => { puff('bandpass', 450, 2600, now, 0.3, 0.36, 0.2, 0.02, 1.2); }],
    ['ready', (now) => { tone('sine', note(24), note(24), now, 0.2, 0.06, 0.5); }],
    ['step', (now) => { puff('lowpass', 900 + Math.random() * 500, 300, now, 0.06, 0.1, 0.05, 0.003); }],
    ['nohook', (now) => { tone('square', 170, 130, now, 0.09, 0.04, 0); }],
    ['dud', (now) => { tone('square', 150, 90, now, 0.16, 0.06, 0); }],
    ['flash', (now) => { puff('highpass', 3000, 7000, now, 0.35, 0.22, 0.5, 0.003); tone('sine', 1600, 500, now, 0.3, 0.13, 0.6); tone('sine', 90, 45, now, 0.25, 0.28, 0.1); }],
    ['shock', (now) => {
      for (let i = 0; i < 5; i += 1) tone('sawtooth', 1900 - i * 260, 220, now + i * 0.035, 0.07, 0.13, 0.4, 0.002);
      puff('highpass', 2500, 900, now, 0.4, 0.4, 0.5, 0.002);
      tone('sine', 120, 38, now, 0.5, 0.5, 0.3);
    }],
    ['pop', (now) => { puff('bandpass', 2400, 700, now, 0.22, 0.34, 0.5, 0.002); tone('triangle', 1300, 300, now, 0.2, 0.12, 0.5); }],
    ['hurt', (now) => { tone('square', 140, 52, now, 0.24, 0.2, 0.2); puff('lowpass', 700, 140, now, 0.26, 0.45); }],
    ['noticed', (now) => { tone('square', 520, 520, now, 0.09, 0.15, 0.4); tone('square', 780, 780, now + 0.1, 0.18, 0.16, 0.5); }],
    ['swing', (now) => { puff('bandpass', 600, 1900, now + 0.2, 0.24, 0.28, 0.1, 0.12, 1.4); }],
    ['stomp', (now) => { tone('sine', 230, 60, now, 0.26, 0.42, 0.2); tone('triangle', 900, 1500, now + 0.03, 0.2, 0.09, 0.5); }],
    ['daze', (now) => { [12, 15, 19].forEach((n, i) => tone('sine', note(n + 12), note(n + 11), now + i * 0.07, 0.4, 0.06, 0.6)); }],
    ['coil', (now) => { [12, 19, 24].forEach((n, i) => tone('triangle', note(n), note(n), now + i * 0.08, 0.6, 0.15, 0.7)); }],
    ['fit', (now) => { tone('square', 190, 120, now, 0.09, 0.16, 0.4); tone('triangle', note(19), note(19), now + 0.09, 0.5, 0.13, 0.6); }],
    ['cell', (now) => { [27, 34].forEach((n, i) => tone('sine', note(n), note(n), now + i * 0.07, 0.4, 0.2, 0.5)); }],
    ['power', (now) => {
      tone('sine', 42, 84, now, 1.6, 0.6, 0.2, 0.2);
      puff('lowpass', 200, 2600, now, 1.5, 0.45, 0.5, 0.5);
      [0, 7, 12, 16, 19, 24, 28].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.2 + i * 0.09, 2.2, 0.12, 0.9));
    }],
    ['thunder', (now) => { puff('lowpass', 260, 60, now + 0.6, 3.4, 0.5, 0.6, 0.3); puff('lowpass', 500, 90, now + 0.9, 1.3, 0.24, 0.5, 0.05); }],
    ['low', (now) => { tone('square', 880, 880, now, 0.08, 0.11, 0.3); tone('square', 660, 660, now + 0.13, 0.12, 0.11, 0.3); }],
    ['skim', (now) => { tone('sawtooth', 300, 2400, now, 0.2, 0.05, 0.6, 0.02); [24, 31].forEach((n, i) => tone('sine', note(n), note(n + 1), now + i * 0.06, 0.3, 0.09, 0.7)); }],
    ['full', (now) => { [12, 19, 24, 31].forEach((n, i) => tone('sawtooth', note(n), note(n), now + i * 0.05, 0.4, 0.09, 0.7)); }],
    ['arc', (now) => {
      for (let i = 0; i < 7; i += 1) tone('sawtooth', 2600 - i * 240, 140, now + i * 0.03, 0.13, 0.13, 0.6, 0.002);
      puff('highpass', 1800, 500, now, 0.7, 0.5, 0.7, 0.002);
      tone('sine', 150, 28, now, 0.9, 0.6, 0.4);
    }],
    ['flock', (now) => { for (let i = 0; i < 13; i += 1) puff('bandpass', 900 + Math.random() * 900, 500, now + i * 0.055 + Math.random() * 0.03, 0.07, 0.42 * (1 - i / 16), 0.25, 0.006, 1.2); [0, 0.13, 0.3].forEach((t) => tone('sine', 620, 430, now + t, 0.13, 0.05, 0.4, 0.02)); }],
    ['bell', (now) => { bell(311, now, 0.05); bell(311, now + 1.5, 0.035); bell(311, now + 2.4, 0.02); }],
    ['ferry', (now) => { for (const t of [0, 2.3]) { tone('sawtooth', 98, 96, now + t, 1.9, 0.028, 1, 0.3); tone('sine', 147, 144, now + t, 1.9, 0.03, 1, 0.3); } }],
    ['splash', (now) => { puff('bandpass', 1900, 800, now, 0.1, 0.09, 0.1, 0.004); }],
    ['lock', (now) => { [0, 0.16, 0.32].forEach((t) => tone('square', 1040, 1240, now + t, 0.1, 0.13, 0.5)); }],
    ['dive', (now) => { tone('sawtooth', 1500, 420, now, 0.85, 0.12, 0.5, 0.05); puff('bandpass', 2200, 600, now, 0.85, 0.28, 0.3, 0.15, 1.6); }],
    ['call', (now) => { [0, 0.2, 0.4].forEach((t) => tone('sawtooth', 1350, 820, now + t, 0.17, 0.09, 0.9, 0.02)); }],
    ['crash', (now) => { puff('lowpass', 1600, 120, now, 0.7, 0.6, 0.5, 0.003); tone('triangle', 420, 60, now, 0.5, 0.3, 0.5); tone('square', 240, 90, now + 0.06, 0.2, 0.08, 0.5); }],
    ['surge', (now) => { tone('sawtooth', 220, 880, now, 0.2, 0.09, 0.5); [19, 26].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.05 + i * 0.05, 0.35, 0.14, 0.6)); }],
    ['slip', (now) => { tone('square', 210, 70, now, 0.28, 0.16, 0.4); puff('bandpass', 1500, 400, now, 0.3, 0.4, 0.6, 0.003, 2.5); }],
    ['marked', (now) => { [0, 0.22, 0.44, 0.62, 0.78, 0.9].forEach((t) => tone('square', 700, 700, now + t, 0.07, 0.15, 0.3)); }],
    ['bolt', (now) => { puff('highpass', 3200, 300, now, 0.6, 0.7, 0.7, 0.001); tone('sine', 130, 24, now, 1.3, 0.75, 0.5); puff('lowpass', 700, 70, now + 0.05, 1.8, 0.5, 0.7); }],
    ['cable', (now) => { tone('sawtooth', 90, 900, now, 0.5, 0.14, 0.8); puff('highpass', 900, 5200, now, 0.6, 0.4, 0.6, 0.004); tone('sine', 70, 30, now + 0.1, 1, 0.55, 0.4); [7, 12, 19].forEach((n, i) => tone('triangle', note(n), note(n), now + 0.25 + i * 0.09, 1.2, 0.13, 0.9)); }],
    ['horn', (now) => { [-14, -7, -2].forEach((n) => tone('sawtooth', note(n), note(n - 0.3), now, 2.6, 0.13, 0.9, 0.35)); tone('sine', 41, 39, now, 2.8, 0.5, 0.4, 0.3); }],
    ['win', (now) => { [0, 7, 12, 16, 19, 24, 28, 31].forEach((n, i) => tone('triangle', note(n), note(n), now + i * 0.13, 2.8, 0.14, 1)); tone('sine', 55, 55, now, 3.4, 0.4, 0.3, 0.3); }],
    ['lose', (now) => { [10, 7, 3, 0].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.3, 1.7, 0.16, 0.9, 0.03)); tone('sine', 70, 30, now, 1.4, 0.4, 0.3); }],
  ]);

  let clock = 0;
  let step = 0;
  let nextStep = 0;
  let nextFar = 6;
  /** One half-beat of the score: an arpeggio over a bass, with a pulse that hurries when she is chased. */
  const playStep = (state: SoundState, at: number) => {
    const bar = Math.floor(step / 16) % 4;
    const beat = step % 16;
    const chord = CHORDS[bar];
    const tense = state.danger > 0.5;
    if (beat === 0) pad.forEach((pair, i) => pair.forEach((v) => v.osc.frequency.setTargetAtTime(note(chord[i]), at, 0.25)));
    if (beat % 8 === 0 || beat === 6 || (state.lit > 0 && beat === 11)) tone('triangle', note(BASS[bar] - 12), note(BASS[bar] - 12), at, 0.42, 0.17, 0.05, 0.01);
    const gap = state.lit > 1 || tense || state.siege ? 1 : 2;
    if (beat % gap === 0) {
      const pitch = note(chord[PATTERN[Math.floor(step / gap) % 8]] + 12);
      tone('triangle', pitch, pitch, at, 0.34, 0.032 + state.lit * 0.008, 0.6, 0.005);
    }
    if (state.lit > 0 || tense) puff('highpass', 6500, 6500, at, 0.035, beat % 4 === 2 ? 0.05 : 0.02, 0.05, 0.002);
    if ((tense || state.siege) && beat % 4 === 0) tone('sine', 120, 45, at, 0.18, 0.32, 0.05, 0.004);
    if (state.lit > 1 && beat === 8) tone('sine', note(chord[3] + 24), note(chord[3] + 24), at, 1.2, 0.035, 0.9, 0.02);
    // The tune comes in softly at the start, grows with the lights, and rests under the airship.
    if (!state.siege) for (const [when, n, long] of TUNE) {
      if (when !== step % 128) continue;
      const loud = 0.03 + state.lit * 0.011;
      tone('triangle', note(n + 12), note(n + 12), at, long * STEP * 1.35, loud, 0.9, 0.05);
      tone('sine', note(n + 24), note(n + 24), at + 0.02, long * STEP, loud * 0.4, 1, 0.09);
    }
    // A brush and a soft kick once there is something to walk to.
    if (state.lit > 0 && beat % 8 === 4) puff('bandpass', 2100, 1500, at, 0.11, 0.05 + state.lit * 0.012, 0.25, 0.003);
    if (state.lit > 1 && beat % 8 === 0) tone('sine', 105, 44, at, 0.2, 0.2, 0.04, 0.004);
    // Under the airship: a tolling bass and a snare that will not settle.
    if (state.siege && (beat === 4 || beat === 12 || beat === 15)) puff('bandpass', 1700, 900, at, 0.12, 0.13, 0.3, 0.002);
    if (state.siege && beat === 0) tone('sawtooth', note(BASS[bar] - 24), note(BASS[bar] - 24), at, 1.4, 0.09, 0.5, 0.03);
    step += 1;
  };

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      ear.x = state.ear.x; ear.y = state.ear.y; ear.z = state.ear.z; ear.yaw = state.yaw;
      // Out in the dark, a buoy bell or a ferry, now and then.
      nextFar -= dt;
      if (nextFar <= 0) { nextFar = 13 + Math.random() * 14; if (!state.siege) effects.get(Math.random() < 0.6 ? 'bell' : 'ferry')?.(now + 0.01); }
      hiss.gain.gain.setTargetAtTime(0.008 + state.rain * 0.045, now, 0.6);
      patter.gain.gain.setTargetAtTime(0.012 + state.rain * 0.05 + Math.sin(clock * 3.1) * 0.004, now, 0.4);
      wind.filter.frequency.setTargetAtTime(360 + Math.sin(clock * 0.21) * 150 + Math.sin(clock * 0.57) * 80, now, 0.4);
      wind.gain.gain.setTargetAtTime(0.09 + Math.sin(clock * 0.29) * 0.03, now, 0.4);
      rumble.gain.gain.setTargetAtTime(0.2, now, 0.5);
      rush.filter.frequency.setTargetAtTime(500 + state.rush * 1700, now, 0.12);
      rush.gain.gain.setTargetAtTime(state.rush * state.rush * 0.3, now, 0.12);
      hum.gain.gain.setTargetAtTime(Math.max(0, state.hum) * 0.05 * (0.7 + 0.3 * Math.sin(clock * 37)), now, 0.05);
      engine.gain.gain.setTargetAtTime(state.engine * 0.16, now, 0.2);
      ship.gain.gain.setTargetAtTime(state.ship * 0.12, now, 0.3);
      throb.gain.gain.setTargetAtTime(state.ship * 0.12, now, 0.3);
      pad.forEach((pair) => pair.forEach((v) => {
        v.gain.gain.setTargetAtTime(0.011 + state.lit * 0.002, now, 1);
        v.filter.frequency.setTargetAtTime(380 + state.lit * 330 + state.danger * 300, now, 0.6);
      }));
      if (nextStep < now - 0.5) nextStep = now + 0.05;
      while (nextStep < now + 0.18) {
        playStep(state, nextStep);
        nextStep += state.siege ? STEP * 0.9 : STEP;
      }
    },
    crank(progress) {
      const now = ctx.currentTime;
      whine.gain.gain.setTargetAtTime(progress > 0 ? 0.045 : 0, now, 0.05);
      whine.osc.frequency.setTargetAtTime(160 + progress * 560, now, 0.06);
    },
    play(name, at) {
      const effect = effects.get(name);
      if (!effect) return;
      const now = ctx.currentTime + 0.004;
      if (!at) { effect(now); return; }
      const dx = at.x - ear.x;
      const dz = at.z - ear.z;
      const far = Math.hypot(dx, at.y - ear.y, dz);
      // The camera looks along (-sin yaw, -cos yaw); its right is (cos yaw, -sin yaw).
      const right = (dx * Math.cos(ear.yaw) - dz * Math.sin(ear.yaw)) / Math.max(6, far);
      const place = ctx.createStereoPanner();
      place.pan.value = Math.max(-0.85, Math.min(0.85, right));
      const away = ctx.createGain();
      away.gain.value = 1 / (1 + Math.max(0, far - 6) / 26);
      away.connect(place).connect(dry);
      bus = away;
      effect(now);
      bus = dry;
    },
  };
}

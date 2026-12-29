import type { Preferences } from "./theatre";
// All sounds are local. The caller owns the context, mute switches and mix buses.
// Named earcons: start frequency, end frequency, duration in ms and optional reward bell.
export const cues39 = {
  tap: [490, 640, 55],
  back: [540, 330, 86],
  codex: [320, 510, 125],
  icons: [712, 980, 81],
  mastery: [590, 950, 180, 1180],
  origin: [393, 588, 180, 784],
  paths: [524, 660, 190, 784],
  forge: [228, 101, 138, 1110],
  forge341: [188, 83, 170, 1370],
  lab341: [323, 876, 156, 670],
  options: [470, 526, 79],
  pause: [336, 202, 160],
  training: [263, 394, 123, 526],
  altar: [415, 622, 250, 830],
  pack: [187, 290, 110],
  artifacts: [612, 738, 130, 971],
  skillInfo: [680, 831, 70],
  tactics: [415, 553, 93],
  starter: [392, 523, 119],
  temple341: [440, 659, 221, 880],
  workshop: [225, 510, 121, 1480],
  journeys349: [330, 441, 144],
  honors345: [494, 588, 210, 740],
  achievement: [587, 880, 301, 1174],
  research: [203, 805, 224, 1100],
  talent: [392, 784, 218, 988],
  legendary: [294, 587, 443, 1175],
  rare: [494, 740, 230, 988],
  levelUp: [523, 784, 255, 1046],
  wardrobe: [990, 470, 99],
  mapStep: [155, 89, 96],
  learn: [521, 782, 150, 1055],
} as const;
export type SoundEvent =
  | keyof typeof cues39
  | "enemy"
  | "wound"
  | "break"
  | "pet"
  | "wind"
  | "strike"
  | "guard"
  | "eat"
  | "crit"
  | "fusion"
  | "ultimate"
  | "skill"
  | "hurt"
  | "coin"
  | "win"
  | "loss"
  | "evolve"
  | "boss"
  | "route"
  | "loot"
  | "buy"
  | "equip"
  | "select"
  | "error"
  | "phase"
  | "heal";

const noiseCache = new WeakMap<AudioContext, AudioBuffer>();
function noise(ctx: AudioContext) {
  let buffer = noiseCache.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, 2 * ctx.sampleRate, ctx.sampleRate);
    const pcm = buffer.getChannelData(0);
    // Independent from gameplay RNG, even if a sound is skipped by a muted device.
    let state = 1489;
    for (let i = 0; i < pcm.length; i++) {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      pcm[i] = state / 2147483648 - 1;
    }
    noiseCache.set(ctx, buffer);
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  return src;
}

export function playEffect(
  ctx: AudioContext,
  output: AudioNode,
  event: SoundEvent,
  path = 0,
  other = -1,
): void {
  if (ctx.state === "closed") return;
  const now = ctx.currentTime;
  // Schedule in seconds on the audio clock. No UI timers to survive a pause or retry.
  function connect(
    source: AudioScheduledSourceNode,
    tail: AudioNode,
    at: number,
    duration: number,
    volume: number,
    attack: number,
  ) {
    const env = ctx.createGain();
    const t = now + at;
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(volume, t + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    tail.connect(env);
    env.connect(output);
    source.onended = () => {
      source.disconnect();
      if (tail !== source) tail.disconnect();
      env.disconnect();
    };
    source.start(t);
    source.stop(t + duration + 0.005);
  }
  function bend(
    at: number,
    from: number,
    to: number,
    duration: number,
    volume: number,
    wave: OscillatorType = "sine",
    attack = 0.004,
  ) {
    const src = ctx.createOscillator();
    src.type = wave;
    src.frequency.setValueAtTime(from, now + at);
    src.frequency.exponentialRampToValueAtTime(to, now + at + duration * 0.8);
    connect(src, src, at, duration, volume, attack);
  }
  function air(
    at: number,
    from: number,
    to: number,
    duration: number,
    volume: number,
    attack = 0.006,
    q = 0.8,
  ) {
    const src = noise(ctx),
      filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.min(from, ctx.sampleRate * 0.44), now + at);
    filter.frequency.exponentialRampToValueAtTime(
      Math.min(to, ctx.sampleRate * 0.44),
      now + at + duration * 0.83,
    );
    src.connect(filter);
    connect(src, filter, at, duration, volume, attack);
  }
  function impact(t: number, v: number) {
    bend(t, 216, 54, 0.21, 0.119 * v);
    air(t, 2150, 260, 0.115, 0.14 * v);
  }
  function chink(t: number, pitch: number, v: number) {
    bend(t, pitch, pitch * 0.99, 0.29, 0.044 * v);
    bend(t, pitch * 1.71, pitch * 1.66, 0.164, 0.022 * v);
    air(t, 4250, 1500, 0.061, 0.047 * v);
  }
  function gulp(t: number, v: number) {
    air(t, 3600, 380, 0.212, 0.11 * v, 0.08);
    bend(t, 670, 94, 0.17, 0.067 * v, "sine", 0.031);
    bend(t + 0.117, 113, 376, 0.137, 0.115 * v, "triangle");
    bend(t + 0.171, 301, 121, 0.112, 0.075 * v);
  }
  function element(id: number, t: number, v: number) {
    switch (id) {
      case 0: // fire jet with two crackles
        air(t, 460, 2700, 0.38, 0.2 * v, 0.033, 0.55);
        bend(t + 0.02, 127, 50, 0.31, 0.091 * v);
        air(t + 0.095, 3900, 1360, 0.048, 0.108 * v);
        air(t + 0.151, 5180, 1380, 0.055, 0.078 * v);
        break;
      case 1: // ice fracture
        air(t, 5200, 800, 0.165, 0.112 * v);
        chink(t + 0.018, 1551, v);
        bend(t + 0.076, 2940, 2690, 0.35, 0.029 * v);
        bend(t + 0.101, 2140, 2098, 0.21, 0.031 * v);
        break;
      case 2: // alternating electric arcs
        for (const dt of [0, 0.043, 0.109]) {
          air(t + dt, 5700, 690, 0.077, 0.115 * v, 0.002);
          bend(t + dt, 1450 - dt * 6400, 75, 0.072, 0.043 * v, "sawtooth", 0.002);
        }
        break;
      case 3: // bubbling venom
        air(t, 2250, 6250, 0.35, 0.052 * v, 0.064);
        for (const [dt, hz] of [
          [0, 300],
          [0.063, 196],
          [0.143, 442],
          [0.18, 237],
        ])
          bend(t + dt, hz, hz * 2.44, 0.088, 0.061 * v);
        break;
      case 4: // heartbeat and siphon
        air(t, 470, 3450, 0.31, 0.105 * v, 0.173, 2);
        bend(t, 145, 65, 0.184, 0.136 * v);
        bend(t + 0.127, 124, 60, 0.202, 0.109 * v);
        break;
      case 5: // metal plates
        impact(t, v * 0.71);
        chink(t + 0.018, 722, v);
        bend(t, 396, 385, 0.39, 0.04 * v, "triangle");
        break;
      case 6: // double heavy blow
        impact(t, v);
        bend(t, 119, 69, 0.26, 0.036 * v, "sawtooth");
        impact(t + 0.116, v * 0.92);
        break;
      case 7: // snapping roots and rustle
        air(t, 1110, 5300, 0.361, 0.089 * v, 0.044);
        bend(t, 471, 181, 0.107, 0.081 * v, "triangle");
        bend(t + 0.059, 295, 116, 0.166, 0.079 * v, "triangle");
        air(t + 0.13, 2700, 743, 0.126, 0.104 * v);
        break;
      case 8: // two answering sprites
        bend(t, 360, 921, 0.179, 0.071 * v, "triangle", 0.026);
        bend(t + 0.118, 779, 400, 0.177, 0.047 * v, "sine", 0.034);
        bend(t + 0.149, 389, 200, 0.185, 0.051 * v, "triangle");
        break;
      case 9: // reverse swell into a dry cut
        air(t, 176, 5900, 0.251, 0.17 * v, 0.153, 2.4);
        air(t + 0.15, 4800, 140, 0.098, 0.117 * v);
        bend(t + 0.15, 253, 71, 0.147, 0.093 * v);
        break;
      case 10: // spell resonance
        bend(t, 416, 823, 0.334, 0.043 * v, "sine", 0.082);
        bend(t, 420, 853, 0.36, 0.04 * v, "sine", 0.082);
        chink(t + 0.135, 1211, v * 0.8);
        break;
      case 11:
        gulp(t, v);
        break;
      default:
        impact(t, v);
    }
  }
  if (Object.hasOwn(cues39, event)) {
    const [a, b, length, bell] = cues39[event as keyof typeof cues39];
    bend(0, a, b, length / 1000, 0.054, "triangle");
    if (bell) chink(length / 1400, bell, 0.63);
    if (event === "legendary" || event === "achievement" || event === "levelUp") {
      chink(0.084, b, 0.69);
      chink(0.18, b * 1.5, 0.54);
    }
    if (event === "research" || event === "lab341") gulp(0.035, 0.36);
    if (event === "forge" || event === "forge341") impact(0.01, 0.55);
    if (event === "mapStep") air(0.05, 980, 195, 0.13, 0.07);
    return;
  }
  switch (event) {
    case "wind":
      air(0, beds[path][0][0], beds[path][1][0], 1.2, 0.18, 0.31);
      break;
    case "enemy":
    case "wound": {
      const family = path % 8,
        attack = event === "enemy";
      const hz = [135, 267, 414, 101, 730, 172, 323, 480][family];
      const len = [0.21, 0.14, 0.19, 0.32, 0.09, 0.27, 0.17, 0.24][family];
      bend(
        0,
        hz * (attack ? 1 : 1.7),
        hz * (attack ? 1.8 : 0.53),
        len,
        0.047,
        ["triangle", "sine", "sawtooth", "triangle", "square", "sine", "triangle", "sine"][
          family
        ] as OscillatorType,
      );
      air(0.015, hz * 6, hz * 1.5, len, 0.076);
      break;
    }
    case "break":
      impact(0, 1);
      chink(0.052, 1511, 0.8);
      air(0.05, 4300, 201, 0.31, 0.13);
      break;
    case "pet":
      bend(0, 395, 692, 0.084, 0.046);
      bend(0.066, 575, 815, 0.091, 0.039);
      break;
    case "strike":
      air(0, 550, 3450, 0.12, 0.074, 0.053);
      impact(0.053, 0.72);
      bend(0.061, 175, 431, 0.117, 0.049, "triangle");
      break;
    case "guard":
      element(5, 0, 0.81);
      break;
    case "eat":
      gulp(0, 1.04);
      bend(0.227, 174, 727, 0.14, 0.054);
      break;
    case "crit":
      air(0, 6000, 360, 0.137, 0.158);
      impact(0.018, 1.15);
      bend(0.022, 1521, 358, 0.184, 0.04, "triangle");
      break;
    case "skill": {
      const slot = other < 0 ? 0 : other % 4;
      const pitch = 245 + path * 31;
      element(path, slot === 3 ? 0.085 : 0, 0.86);
      if (slot === 0) bend(0.01, pitch, pitch * 1.72, 0.088, 0.046, "triangle");
      if (slot === 1) {
        bend(0.028, pitch * 2, pitch, 0.116, 0.043);
        element(path, 0.116, 0.44);
      }
      if (slot === 2) {
        chink(0.014, pitch * 2, 0.78);
        bend(0.067, pitch, pitch * 0.51, 0.23, 0.043, "triangle");
      }
      if (slot === 3) {
        air(0, 170, 3010, 0.13, 0.109, 0.08);
        impact(0.17, 0.88);
        chink(0.185, pitch * 3, 0.52);
      }
      break;
    }
    case "fusion":
      element(path, 0, 0.82);
      element(other, 0.104, 0.83);
      impact(0.246, 0.92);
      air(0.213, 970, 5320, 0.286, 0.086, 0.05);
      break;
    case "ultimate":
      air(0, 180, 4700, 0.266, 0.166, 0.124);
      bend(0, 91, 510, 0.245, 0.072, "triangle", 0.119);
      element(path, 0.117, 1);
      impact(0.237, 1.14);
      air(0.237, 620, 150, 0.596, 0.187, 0.021);
      break;
    case "hurt":
      air(0, 860, 216, 0.138, 0.186);
      bend(0, 309, 83, 0.185, 0.071, "triangle");
      break;
    case "coin":
      chink(0, 1631, 0.81);
      break;
    case "buy":
      chink(0, 1340, 0.8);
      chink(0.063, 1844, 0.72);
      bend(0.089, 550, 172, 0.113, 0.063, "triangle");
      break;
    case "equip":
      air(0, 2410, 850, 0.105, 0.078);
      bend(0.048, 601, 319, 0.082, 0.068, "triangle");
      chink(0.057, 874, 0.59);
      break;
    case "route":
      air(0, 2740, 480, 0.179, 0.071, 0.021);
      bend(0.047, 230, 137, 0.127, 0.044, "triangle");
      break;
    case "loot":
      air(0, 860, 3100, 0.23, 0.068, 0.082);
      chink(0.073, 1011, 0.88);
      chink(0.134, 1630, 0.62);
      break;
    case "select":
      bend(0, 438, 745, 0.089, 0.042, "triangle");
      break;
    case "error":
      bend(0, 188, 109, 0.154, 0.031, "square");
      break;
    case "heal":
      bend(0, 410, 811, 0.219, 0.045, "sine", 0.038);
      bend(0.062, 819, 1641, 0.224, 0.024, "sine", 0.042);
      break;
    case "boss":
    case "phase": {
      if (event === "boss")
        bend(0, [108, 165, 75, 131, 92, 147][path % 6], 45, 0.68, 0.09, "triangle", 0.053);
      const rate = event === "phase" ? 1.48 : 1;
      air(0, 361 * rate, 111, 0.74, 0.252, 0.1);
      bend(0, 91 * rate, 51, 0.64, 0.063, "sawtooth", 0.069);
      bend(0.061, 117 * rate, 52, 0.623, 0.097, "triangle", 0.035);
      impact(0.211, 0.87);
      break;
    }
    case "loss":
      air(0, 1600, 220, 0.536, 0.068, 0.016);
      bend(0, 295, 58, 0.816, 0.061, "triangle", 0.028);
      bend(0.066, 232, 39, 0.732, 0.049);
      break;
    case "win":
    case "evolve": {
      const rise = event === "evolve";
      air(0, 410, 6250, 0.561, 0.103, 0.168);
      bend(0, rise ? 156 : 345, rise ? 1214 : 846, 0.435, 0.046, "triangle", 0.12);
      chink(0.162, rise ? 1164 : 1403, 1);
      bend(0.174, 686, 696, 0.631, 0.043);
      bend(0.176, 696, 698, 0.608, 0.028);
      break;
    }
  }
}

// Each biome combines a low wind bed with an independently drifting upper texture.
// Frequencies, amplitudes and swell speeds follow the game's zone order.
const beds = [
  [
    [440, 0.047, 0.151],
    [3600, 0.009, 0.44],
    [1810, 0.011, 1.7],
  ], // leaves
  [
    [890, 0.033, 0.093],
    [2510, 0.009, 0.22],
    [620, 0.019, 0.063],
  ], // ice tunnel
  [
    [137, 0.106, 0.214],
    [1180, 0.022, 0.67],
    [3110, 0.021, 3.6],
  ], // volcanic vents
  [
    [285, 0.056, 0.083],
    [1670, 0.016, 0.124],
    [85, 0.064, 0.24],
  ], // dunes
  [
    [218, 0.078, 0.121],
    [4170, 0.012, 3.3],
    [690, 0.018, 0.28],
  ], // insects
  [
    [158, 0.07, 0.062],
    [657, 0.022, 0.187],
    [2730, 0.014, 0.31],
  ], // cavern
] as const;

export function ambience(ctx: AudioContext, output: AudioNode, zone: number): () => void {
  if (ctx.state === "closed") return () => {};
  const mix = ctx.createGain();
  mix.gain.value = 0;
  mix.gain.setTargetAtTime(1, ctx.currentTime, 0.24);
  mix.connect(output);
  const layers = (beds[zone] ?? beds[0]).map(([hz, level, speed], i) => {
    const src = noise(ctx),
      filter = ctx.createBiquadFilter(),
      volume = ctx.createGain();
    src.loop = true;
    src.playbackRate.value = [1, 0.815, 0.577][i];
    filter.type = "bandpass";
    filter.frequency.value = hz;
    filter.Q.value = zone === 4 && i ? 9 : i ? 2 : 0.78;
    volume.gain.value = level;
    const swell = ctx.createOscillator(),
      depth = ctx.createGain();
    swell.frequency.value = speed;
    depth.gain.value = level * 0.67;
    swell.connect(depth);
    depth.connect(volume.gain);
    src.connect(filter);
    filter.connect(volume);
    volume.connect(mix);
    src.start();
    swell.start();
    return { src, filter, volume, swell, depth };
  });
  let stopping = false;
  return () => {
    if (stopping) return;
    stopping = true;
    const t = ctx.currentTime;
    mix.gain.setTargetAtTime(0, t, 0.041);
    let remaining = layers.length;
    for (const layer of layers) {
      layer.src.onended = () => {
        for (const node of Object.values(layer)) node.disconnect();
        if (--remaining === 0) mix.disconnect();
      };
      layer.swell.stop(t + 0.28);
      layer.src.stop(t + 0.28);
    }
  };
}

export const level = (value: number | undefined, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : fallback;

type Scene = import("./score39").Scene39;
type Factory = typeof import("./score39").conductor;
export const uiEvent = (event: SoundEvent) =>
  Object.hasOwn(cues39, event) ||
  ["select", "error", "buy", "coin", "equip", "route", "loot", "win", "loss", "evolve"].includes(event);
export function createMixer(ctx: AudioContext, factory?: Factory) {
  const effects = ctx.createGain(),
    score = ctx.createGain(),
    world = ctx.createGain(),
    ui = ctx.createGain(),
    master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.ratio.value = 5;
  for (const bus of [effects, score, world, ui]) bus.connect(master);
  master.connect(limiter);
  limiter.connect(ctx.destination);
  const music = factory?.(ctx, score);
  let stop: (() => void) | undefined,
    region = -1,
    muted = false,
    hidden = false,
    closed = false,
    enabled = false;
  let scene: Scene | undefined, options: Preferences | undefined;
  const voices = new Map<string, { gain: GainNode; time: number }>();
  function clearVoices() {
    for (const voice of voices.values()) voice.gain.disconnect();
    voices.clear();
  }
  function mix(o: Preferences, zone: number, nextScene: Scene | undefined = scene) {
    if (closed) return;
    const firstMix = !options;
    scene = nextScene;
    options = o;
    muted = !!o.muted || o.masterLevel === 0;
    for (const [bus, value] of [
      [effects, o.audio ? level(o.effectsLevel, 80) : 0],
      [score, o.music ? level(o.musicLevel, 60) : 0],
      [world, o.ambient ? level(o.ambientLevel, 45) : 0],
      [ui, o.uiAudio !== false ? level(o.uiLevel, 65) : 0],
      [master, level(o.masterLevel, 100)],
    ] as const) {
      const v = muted ? 0 : value / 100;
      if (firstMix) bus.gain.value = v;
      bus.gain.cancelScheduledValues?.(ctx.currentTime);
      bus.gain.setTargetAtTime(v, ctx.currentTime, 0.018);
    }
    if (muted) clearVoices();
    enabled = !muted && o.music && o.musicLevel > 0;
    music?.set(enabled ? scene : undefined);
    const next = !muted && o.ambient && level(o.ambientLevel, 45) > 0 ? zone : -1;
    if (next !== region) {
      stop?.();
      stop = next < 0 ? undefined : ambience(ctx, world, next);
      region = next;
    }
  }
  function effect(
    event: SoundEvent,
    path = 0,
    other = -1,
    preview?: "master" | "audio" | "music" | "ambient" | "uiAudio",
  ) {
    if (closed || hidden || muted) return;
    if (preview === "music" && music) {
      music.preview();
      return;
    }
    const bus =
      preview === "master"
        ? master
        : preview === "ambient"
          ? world
          : preview === "music"
            ? score
            : preview === "uiAudio"
              ? ui
              : preview === "audio"
                ? effects
                : uiEvent(event)
                  ? ui
                  : effects;
    if (
      !preview &&
      options &&
      (bus === ui
        ? options.uiAudio === false || options.uiLevel === 0
        : !options.audio || !options.effectsLevel)
    )
      return;
    const t = ctx.currentTime,
      key = [event, path, other, preview].join("/");
    const prev = voices.get(key);
    if (prev && t - prev.time < 0.045) return;
    for (const [id, v] of voices)
      if (t - v.time > 2 || key === id || voices.size >= 16) {
        v.gain.disconnect();
        voices.delete(id);
      }
    const gain = ctx.createGain();
    const overlap = [...voices.values()].filter((x) => t - x.time < 0.18).length;
    gain.gain.value = 1 / Math.sqrt(1 + overlap * 0.65);
    gain.connect(bus);
    voices.set(key, { time: t, gain });
    if (["boss", "phase", "win", "legendary", "ultimate", "break", "evolve"].includes(event)) {
      const amount = options?.ambient && !muted ? level(options.ambientLevel, 45) / 100 : 0;
      world.gain.cancelScheduledValues?.(t);
      world.gain.setTargetAtTime(amount * 0.32, t, 0.035);
      world.gain.setTargetAtTime(amount, t + 0.61, 0.21);
    }
    playEffect(ctx, gain, event, path, other);
  }
  return {
    mix,
    effect,
    wake() {
      if (closed) return;
      hidden = false;
      if (ctx.state === "suspended" || (ctx.state as string) === "interrupted")
        void ctx.resume().catch(() => {});
      if (enabled) music?.set(scene);
    },
    hide() {
      hidden = true;
      clearVoices();
      if (ctx.state === "running") void ctx.suspend().catch(() => {});
    },
    close() {
      closed = true;
      clearVoices();
      music?.close();
      stop?.();
      void ctx.close().catch(() => {});
    },
  };
}

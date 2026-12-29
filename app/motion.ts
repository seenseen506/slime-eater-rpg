// Visual state lives outside the run. The combat engine never reads these clocks.
import type { Run, Foe } from "./quest";
import type { Preferences } from "./theatre";
type Playback = Pick<Preferences, "instant" | "calm" | "speed">;
export type MomentKind = "arrival" | "phase" | "evolve" | "legend" | "victory" | "defeat";
export type Moment = {
  kind: MomentKind;
  title: string;
  target: number;
  token: number;
  ms: number;
  reward?: number;
};
const lengths = { arrival: 1040, phase: 860, evolve: 1170, legend: 1140, victory: 910, defeat: 1080 };
export function duration(o: Playback, kind: MomentKind | "action" = "action") {
  return o.instant || o.calm
    ? 0
    : (kind === "action" ? 710 : lengths[kind]) / Math.max(1, Math.min(3, o.speed || 1));
}

export function momentFor(
  previous: Run | null,
  next: Run,
  o: Playback,
  now: number,
  rules: Pick<typeof import("./quest"), "boss" | "foeLabel" | "formLevel" | "forms" | "legends" | "relics">,
): Moment | null {
  if (o.calm || o.instant) return null;
  const target = next.enemies.findIndex((e) => rules.boss(e.id));
  const scene = (kind: MomentKind, title: string, reward?: number): Moment => ({
    kind,
    title,
    target,
    token: now,
    ms: duration(o, kind),
    reward,
  });
  if (next.screen === "loss" && previous?.screen !== "loss") return scene("defeat", "สิ้นสุดการเดินทาง");
  if (next.screen === "battle" && target >= 0) {
    const boss = next.enemies[target];
    const old = previous?.enemies.find((e) => e.id === boss.id);
    if (!old || previous?.screen !== "battle" || previous.floor !== next.floor)
      return scene("arrival", rules.foeLabel(boss));
    if (boss.phase > old.phase) return scene("phase", rules.foeLabel(boss) + " · เฟส " + boss.phase);
  }
  if (!previous) return null;
  const relic = next.relics.find((id) => id >= 32 && !previous.relics.includes(id));
  if (relic !== undefined) return scene("legend", rules.relics[relic][0], relic);
  const form = rules.formLevel(next);
  if (form > rules.formLevel(previous))
    return scene("evolve", form === 3 ? rules.legends[next.primary] : rules.forms[next.primary][form - 1]);
  if (previous.screen === "battle" && (next.screen === "clear" || next.screen === "reward"))
    return scene("victory", "ชัยชนะ");
  return null;
}

// Each row controls cadence, rise, sway, banking and breathing. The two heavy
// classes settle slowly while bolt and summon use an off-beat second bounce.
const cycles = [
  [3.85, 0.055, 0.024, 0.034, 0.04],
  [1.54, 0.105, 0.012, 0.016, 0.015],
  [6.2, 0.052, 0.043, 0.044, 0.051],
  [2.69, 0.032, 0.058, 0.06, 0.054],
  [2.08, 0.092, 0.041, 0.037, 0.043],
  [1.82, 0.016, 0.008, 0.012, 0.021],
  [4.14, 0.024, 0.032, 0.045, 0.063],
  [1.61, 0.068, 0.062, 0.054, 0.034],
  [3.2, 0.09, 0.05, 0.055, 0.05],
  [2.27, 0.048, 0.077, 0.074, 0.024],
  [1.85, 0.169, 0.033, 0.025, 0.016],
  [2.5, 0.043, 0.024, 0.039, 0.06],
];
export function idle(path: number, t: number, still: boolean) {
  const [rate, rise, sway, bank, breath] = cycles[path] ?? cycles[0];
  const a = t * rate,
    v = still ? 0 : 1,
    pulse = path === 2 || path === 8 ? Math.sin(a * 2) * 0.28 : 0;
  return {
    x: sway * Math.sin(a * 0.5) * v,
    y: rise * (0.5 + 0.5 * Math.sin(a) + pulse) * v,
    tilt: bank * Math.sin(a * 0.5 + 0.35) * v,
    stretch: 1 + breath * Math.sin(a - 0.84) * v,
  };
}
export const weight = (path: number) =>
  [1, 0.93, 0.68, 0.89, 0.9, 1.42, 1.27, 0.94, 0.85, 0.66, 0.76, 1.13][path] ?? 1;
export function motionTime(now: number, start: number, ms: number, heavy: boolean) {
  if (ms <= 0) return 1;
  const u = Math.min(1, Math.max(0, (now - start) / ms));
  return !heavy || u < 0.34 ? u : u < 0.42 ? 0.34 : Math.min(1, 0.34 + (u - 0.42) * (0.66 / 0.58));
}
export function reactions(previous: Run, actors: Foe[]) {
  return actors.map((e, i) => ({
    broken: !previous.enemies[i].broken && (!!e.broken || e.safeThrough === previous.turn + 2),
    damage: Math.max(0, previous.enemies[i].hp - e.hp),
    stagger: e.counterAt === previous.turn && previous.enemies[i].counterAt !== previous.turn,
  }));
}

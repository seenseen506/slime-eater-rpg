import type { Battle, Hero, Modifier } from "./combat";

export type Screen =
  | "guild"
  | "mastery"
  | "route"
  | "battle"
  | "reward"
  | "event"
  | "camp"
  | "gameover"
  | "victory";
export type RunSave = {
  daily?: string;
  seed?: number;
  hero: Hero;
  floor: number;
  screen: Screen;
  battle: Battle | null;
  log: string[];
  rewards: string[];
  rewardsLeft: number;
  modifier: Modifier;
  alternate: boolean;
};

export function readRun(raw: string | null): RunSave | null {
  if (!raw) return null;
  try {
    const data: RunSave = JSON.parse(raw);
    const { hero, screen, floor, battle, modifier, rewards, log } = data;
    if (
      !hero?.guild ||
      !["grove", "prism", "ember"].includes(hero.guild) ||
      !Array.isArray(hero.essences) ||
      !Array.isArray(log) ||
      !Array.isArray(rewards) ||
      !Number.isInteger(floor) ||
      floor < 1 ||
      floor > 8 ||
      !(hero.hp > 0) ||
      !["mana", "moon", "rain", "blood"].includes(modifier) ||
      !["route", "battle", "reward", "event", "camp", "mastery"].includes(screen) ||
      (screen === "battle" && (!battle?.enemy?.pattern?.length || !(battle.hp > 0))) ||
      (screen === "reward" && !rewards.length)
    )
      return null;
    return data;
  } catch {
    return null;
  }
}
export const dateKey = (now = Date.now()) => new Date(now + 7 * 3600000).toISOString().slice(0, 10);
export const nextSeed = (seed: number) => (Math.imul(1664525, seed) + 1013904223) >>> 0;
// Keep encounters and reward offers independent of the previous fight's length.
export function dailySeed(day: string, stream = 0) {
  let seed = Number(day.replaceAll("-", "")) + stream * 17389;
  for (let i = 0; i < 7; i++) seed = nextSeed(seed);
  return seed;
}

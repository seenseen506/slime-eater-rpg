import assert from "node:assert/strict";
import test from "node:test";
import { createBattle, devourLimit, enemyMove, initialHero, resolveTurn } from "../app/combat.ts";

test("burn and rain can finish an enemy before it retaliates or heals", () => {
  const hero = { ...initialHero(), hp: 1 };
  const battle = createBattle(hero, 1, "battle", "rain", .9);
  const result = resolveTurn(hero, { ...battle, hp: 6, shield: 20, burn: 1, turn: 3 }, "slam", .99);
  assert.equal(result.outcome, "win");
  assert.equal(result.battle.hp, 0);
  assert.equal(result.hero.hp, 9);
});

test("guarding a forecast charge builds a combo and blocks the advertised damage", () => {
  const hero = { ...initialHero(), mp: 1 };
  const battle = { ...createBattle(hero, 1, "battle", "mana", 0), turn: 2, combo: 1 };
  const attack = enemyMove(battle);
  const result = resolveTurn(hero, battle, "guard", .99);
  assert.equal(attack.intent, "ชาร์จ");
  assert.equal(result.battle.combo, 3);
  assert.equal(result.hero.hp, hero.hp - attack.damage + Math.ceil(attack.damage * .85));
  assert.equal(result.hero.mp, 8);
  assert.equal(resolveTurn(result.hero, result.battle, "bite", .99).battle.combo, 0);
});

test("devour works at its threshold, awards essence once and restores HP", () => {
  const hero = { ...initialHero(), hp: 30 };
  const battle = createBattle(hero, 1, "battle", "moon", 0);
  const limit = devourLimit(hero, battle);
  assert.equal(resolveTurn(hero, { ...battle, hp: limit + 1 }, "devour", .99), null);
  const result = resolveTurn(hero, { ...battle, hp: limit }, "devour", .99);
  assert.equal(result.outcome, "win");
  assert.deepEqual(result.hero.essences, ["หัวใจเพลิง"]);
  assert.equal(result.hero.hp, 48);
  assert.equal(result.hero.score, 175);
});

test("the hydra keeps its new phase if it heals back above half HP", () => {
  const hero = initialHero();
  const battle = { ...createBattle(hero, 8, "boss", "mana", 0), hp: 90, turn: 2 };
  const result = resolveTurn(hero, battle, "slam", .99);
  assert.equal(result.battle.enraged, true);
  assert.equal(enemyMove(result.battle).intent, "ฟื้นฟู");
  const healed = resolveTurn(result.hero, result.battle, "guard", .99);
  assert.ok(healed.battle.hp > battle.enemy.hp / 2);
  assert.equal(healed.battle.enraged, true);
});

test("grove marks open a two-action devour window and expire", () => {
  const hero = { ...initialHero(), guild: "grove", mastery: "power" };
  const battle = createBattle(hero, 2, "battle", "mana", 0);
  const plain = devourLimit(hero, battle);
  const marked = resolveTurn(hero, battle, "signature", .99);
  assert.ok(devourLimit(hero, marked.battle) > plain);
  assert.equal(marked.battle.mark, 2);
  assert.equal(resolveTurn(marked.hero, marked.battle, "signature", .99), null);
  const guard = resolveTurn(marked.hero, marked.battle, "guard", .99);
  const expired = resolveTurn(guard.hero, guard.battle, "guard", .99);
  assert.equal(devourLimit(expired.hero, expired.battle), plain);
});

test("ember can stack burn and spend it to burst through shields", () => {
  const hero = { ...initialHero(), guild: "ember", mastery: "power" };
  let battle = createBattle(hero, 8, "boss", "mana", 0);
  assert.equal(resolveTurn(hero, battle, "signature", 1), null);
  let result = resolveTurn(hero, battle, "flame", 1);
  result = resolveTurn(result.hero, result.battle, "flame", 1);
  assert.equal(result.battle.burn, 2);
  battle = { ...result.battle, shield: 80 };
  const burst = resolveTurn(result.hero, battle, "signature", 1);
  assert.equal(battle.hp - burst.battle.hp, 45);
  assert.equal(burst.battle.burn, 0);
  assert.equal(burst.battle.shield, 80);
});

test("prism stores blocked damage and consumes it for a counter", () => {
  const hero = { ...initialHero(), guild: "prism", mastery: "sustain" };
  const battle = createBattle(hero, 8, "boss", "moon", 0);
  assert.equal(resolveTurn(hero, battle, "signature", 1), null);
  const blocked = resolveTurn(hero, battle, "guard", 1);
  assert.equal(blocked.battle.stored, 9);
  const counter = resolveTurn(blocked.hero, blocked.battle, "signature", 1);
  assert.equal(counter.battle.stored, 0);
  assert.equal(counter.battle.combo, 2);
  assert.equal(counter.battle.hp, battle.hp - 19);
});

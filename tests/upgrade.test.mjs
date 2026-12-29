import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Raycaster, Vector3 } from "three";
import { slime, monster } from "../app/models.ts";
import { dateKey, dailySeed, nextSeed, readRun } from "../app/expedition.ts";
import { ENEMIES, initialHero, createBattle, enemyMove, resolveTurn, devourLimit } from "../app/combat.ts";

test("all models have finite geometry and visible features", () => {
  const cast = ["grove", "ember", "prism"].map(slime);
  const mobs = ["wolf", "spore", "golem", "eel", "knight", "hydra", "bee"].map(monster);
  assert.equal(mobs.length, ENEMIES.length);
  for (const model of [...cast, ...mobs]) {
    for (const t of [0, 0.33, 1.76, 3, 43]) {
      model.animate(t);
      const bounds = new Box3().setFromObject(model.root, true);
      const size = bounds.getSize(new Vector3());
      assert.ok(size.y > 1.5 && size.y < 2.7 && size.x > 1 && size.x < 3.2 && size.z > 1);
    }
  }
  for (const model of cast) {
    for (const [x, y] of [
      [0, 0.643],
      [0.325, 0.79],
      [-0.325, 0.79],
      [0.525, 0.595],
      [-0.525, 0.595],
    ]) {
      const ray = new Raycaster(new Vector3(x, y, 5), new Vector3(0, 0, -1));
      const hits = ray.intersectObjects(model.root.children);
      assert.notEqual(hits[0].object.geometry.type, "LatheGeometry");
    }
  }
});

test("daily expedition rolls over at Bangkok midnight, surviving reloads", () => {
  assert.equal(dateKey(Date.parse("2026-12-11T16:59:59Z")), "2026-12-11");
  const day = dateKey(Date.parse("2026-12-11T17:00:00Z"));
  assert.equal(day, "2026-12-12");
  assert.notEqual(dailySeed(day), dailySeed("2026-12-11"));
  assert.notEqual(dailySeed(day, 2), dailySeed(day, 12));
  const save = { ...oldSave(), daily: day, seed: nextSeed(dailySeed(day)) };
  assert.equal(nextSeed(readRun(JSON.stringify(save)).seed), nextSeed(nextSeed(dailySeed(day))));
});
function oldSave() {
  const hero = { ...initialHero(), guild: "grove", essences: ["ผิวหิน"] };
  return {
    hero,
    floor: 2,
    screen: "battle",
    battle: createBattle(hero, 2, "battle", "mana", 0.1),
    log: [],
    rewards: [],
    rewardsLeft: 1,
    modifier: "mana",
    alternate: false,
  };
}
test("v4 in-progress saves can resume on every supported screen", () => {
  for (const screen of ["battle", "reward", "route", "event", "camp", "mastery"]) {
    const data = { ...oldSave(), screen, rewards: ["eye", "maw", "mana"] };
    const restored = readRun(JSON.stringify(data));
    assert.deepEqual(restored, data);
    if (screen === "battle")
      assert.equal(resolveTurn(restored.hero, restored.battle, "flame", 1).battle.turn, 2);
  }
  assert.equal(readRun("{"), null);
  assert.equal(readRun(JSON.stringify({ ...oldSave(), battle: null })), null);
});
test("bee is reachable and its essence heals when guarding", () => {
  const hero = initialHero();
  const bee = createBattle(hero, 2, "battle", "mana", 0.99);
  assert.equal(bee.enemy.name, "ผึ้งราชินี");
  assert.equal(enemyMove(bee).intent, "ชาร์จ");
  const win = resolveTurn(hero, { ...bee, hp: devourLimit(hero, bee) }, "devour", 1);
  const after = resolveTurn({ ...win.hero, hp: 45 }, { ...bee, turn: 2 }, "guard", 0.8);
  assert.equal(after.hero.hp, 47);
});
test("all three guilds can beat all eight floors with camp rests and attack upgrades", () => {
  for (const guild of ["grove", "prism", "ember"]) {
    let hero = { ...initialHero(), guild };
    for (let floor = 1; floor <= 8; floor++) {
      if (floor === 4 || floor === 7) {
        hero.hp = Math.min(hero.maxHp, hero.hp + Math.ceil(hero.maxHp * 0.34));
        continue;
      }
      let fight = createBattle(hero, floor, floor === 8 ? "boss" : "battle", "mana", 0.23);
      for (let i = 0; i < 20; i++) {
        const action =
          fight.hp <= devourLimit(hero, fight)
            ? "devour"
            : enemyMove(fight).intent === "ชาร์จ"
              ? "guard"
              : fight.combo >= 2
                ? "bite"
                : "flame";
        const result = resolveTurn(hero, fight, action, 0.91);
        hero = result.hero;
        fight = result.battle;
        if (result.outcome !== "ongoing") break;
      }
      assert.ok(hero.hp > 0);
      assert.equal(fight.hp, 0);
      hero.attack += 3;
    }
  }
});

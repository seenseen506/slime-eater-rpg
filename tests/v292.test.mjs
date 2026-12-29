import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
const start = (p = 0) => Q.start(0, Q.profile(), p, 437, "2026-12-22");
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function field(p = 0) {
  const r = start(p);
  r.enemies[0].hp = 1;
  Q.eat(r);
  Q.reward(r, 2);
  assert.equal(r.screen, "map");
  return r;
}
function battle(r, kind = "fight") {
  Q.enter(r, { kind, lane: 1, enemy: 0 });
  for (const e of r.enemies) {
    e.hp = e.max = 5000;
    e.mod = -1;
    e.atk = 0;
  }
  return r;
}
test("V29.1 all 144 leaves are selectable, persist by skill id and resolve exactly once per swarm cast", () => {
  assert.equal(Q.skillMutations.length, 48);
  const names = new Set(),
    details = new Set();
  for (const [s, branches] of Q.skillMutations.entries()) {
    assert.equal(branches.length, 3);
    for (const [j, b] of branches.entries()) {
      names.add(b.name);
      details.add(b.detail);
      const map = field(Q.path(s));
      map.skills = [s];
      assert.ok(Q.chooseBloom(map, s, j));
      assert.equal(Q.bloomsLeft(map), 0);
      const r = battle(reload(map), "swarm");
      assert.equal(Q.branchOf(r, s), b);
      r.v.prior = Q.path(s) * 4;
      r.combo = 3;
      r.hp -= 15;
      Q.act(r, s);
      assert.equal(r.log.filter((line) => line.endsWith(" · " + b.name)).length, 1, b.name);
      for (const val of [r.hp, r.mp, r.charge, r.guard, ...r.enemies.map((e) => e.hp)])
        assert.ok(Number.isFinite(val) && val >= 0, b.name);
      assert.equal(Q.branchOf(reload(r), s), b);
    }
  }
  assert.equal(names.size, 144);
  assert.equal(details.size, 144);
});
test("V29.1 slots unlock on 6/11/16, guard writes, coexist with forge upgrades, release on replacement", () => {
  let r = field();
  delete r.v.blooms;
  r = reload(r);
  assert.deepEqual(r.v.blooms, {});
  assert.ok(!Q.chooseBloom(r, 1, 0) && !Q.chooseBloom(r, 0, 3) && !Q.chooseBloom(r, 0, 1.2));
  assert.ok(Q.chooseBloom(r, 0, 0));
  assert.ok(!Q.chooseBloom(r, 3, 0));
  r.gold = 500;
  assert.ok(Q.upgradeSkill(r, 0) && Q.forgeEdge(r, 0, 2));
  r.floor = 6;
  assert.equal(Q.bloomsLeft(r), 1);
  assert.ok(!Q.chooseBloom(r, 0, 2));
  assert.ok(Q.chooseBloom(r, 3, 2));
  r.v.pending = [1];
  Q.learn(r, 0);
  assert.equal(Q.branchOf(r, 0), undefined);
  assert.equal(Q.bloomsLeft(r), 1);
  for (const [floor, count] of [
    [11, 3],
    [16, 4],
    [60, 4],
  ]) {
    r.floor = floor;
    assert.equal(Q.bloomLimit(r), count);
  }
  r.v.blooms = { 1: 5, 3: 2, 0: 0 };
  r = reload(r);
  assert.deepEqual(r.v.blooms, { 3: 2 });
  battle(r);
  assert.equal(Q.chooseBloom(r, 1, 0), false);
});
test("V29.1 explosive arrows hit companions and molten arrows bypass shields, dragon scales with burn", () => {
  const r = battle(field(), "swarm");
  const fire = (j, burn, shield = 0) => {
    const a = structuredClone(r);
    a.v.blooms[0] = j;
    Object.assign(a.enemies[0], { burn, shield });
    Q.act(a, 0);
    return a;
  };
  const base = fire(-1, 0);
  assert.ok(fire(0, 0).enemies[1].hp < base.enemies[1].hp);
  assert.ok(fire(1, 0, 999).enemies[0].hp < fire(-1, 0, 999).enemies[0].hp);
  assert.ok(fire(1, 0).v.heat > base.v.heat);
  assert.ok(fire(2, 2).enemies[0].hp < fire(2, 0).enemies[0].hp);
});
test("V29.2 all six sets craft from first drop and recalculate without stale bonuses", () => {
  assert.equal(Q.relics.length, 50);
  for (const [i, set] of Q.relicSets.entries()) {
    const r = field(),
      [a, b, , legend] = set.ids;
    r.gold = 500;
    assert.equal(Q.forgePiece(r, a), false);
    r.relics = [a];
    assert.equal(Q.forgePiece(r, legend), false);
    assert.ok(Q.forgePiece(r, b));
    assert.equal(Q.setCount(r, i), 2);
    r.v.offer = legend;
    assert.ok(Q.forgePiece(r, legend));
    assert.equal(r.v.offer, -1);
    assert.equal(Q.forgePiece(r, legend), false);
    assert.equal(r.gold, 500 - Q.forgePrice(b) - 155);
    assert.equal(Q.setCount(reload(r), i), 3);
    r.relics.shift();
    assert.equal(Q.setCount(r, i), 2);
    battle(r);
    assert.equal(Q.forgePiece(r, a), false);
  }
});
function equip(i, p = 0, kind = "fight") {
  const r = field(p);
  r.relics = [...Q.relicSets[i].ids];
  return battle(r, kind);
}
test("V29.2 sun consumes burn, lunar guard takes shields and echoes", () => {
  const a = equip(0);
  a.charge = 100;
  a.enemies[0].burn = 4;
  const b = structuredClone(a);
  b.relics = [];
  Q.act(a, -3);
  Q.act(b, -3);
  assert.equal(b.enemies[0].hp - a.enemies[0].hp, 24);
  assert.equal(a.charge, 25);
  Q.act(a, 3);
  assert.ok(a.enemies[0].burn > 0);
  const c = equip(1);
  c.enemies[0].shield = 50;
  Q.act(c, -2);
  assert.equal(c.enemies[0].shield, 35);
  assert.ok(c.enemies[0].hp < 5000);
});
test("V29.2 switching schools refreshes cooldown and time set accelerates on basics", () => {
  const r = equip(2);
  r.rank[3] = 1;
  r.skills = [0, 15];
  r.cd[15] = 4;
  r.v.prior = 15;
  Q.act(r, 0);
  assert.equal(r.cd[15], 0);
  r.cd[15] = 4;
  r.mp = 0;
  Q.act(r, -1);
  assert.equal(r.cd[15], 2);
  assert.ok(r.mp >= 5);
});
test("V29.2 grove recruits and heals, blood critical heals, hunter devour charges", () => {
  const r = equip(3);
  assert.equal(r.pet, 3);
  assert.equal(r.roots, 3);
  const u = r.v.army[0];
  u.hp = 1;
  Q.act(r, -2);
  assert.ok(u.hp >= 9);
  const b = equip(4, 5);
  b.hp = 40;
  b.enemies[0].bleed = 2;
  b.combo = 4;
  Q.act(b, 23);
  assert.ok(b.hp >= 69);
  const a = equip(5, 5, "swarm");
  assert.ok(a.enemies.every((e) => e.mark === 2));
  a.enemies[0].hp = 1;
  a.charge = 0;
  a.guard = 0;
  Q.eat(a);
  assert.ok(a.charge >= 35 && a.guard >= 18);
});

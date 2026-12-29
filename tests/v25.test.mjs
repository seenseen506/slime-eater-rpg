import { test } from "node:test";
import assert from "node:assert/strict";
import { Box3 } from "three";
import * as Q from "../app/quest.ts";
import { feastCharm } from "../app/expeditionArt.ts";

const start = (path = 1, mode = 0, seed = 0) => Q.start(mode, Q.profile(), path, seed, "2026-12-22");
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function room(r, id, kind = "fight") {
  Q.enter(r, { kind, lane: 1, enemy: id });
  assert.equal(r.screen, "battle");
  return r;
}
function eatOne(r, i = 0) {
  r.target = i;
  r.enemies[i].hp = 1;
  const before = r.eaten;
  Q.eat(r);
  assert.equal(r.eaten, before + 1);
}
function pair(a, b, path = 1) {
  const r = start(path);
  r.enemies = [Q.foe(r, a, "fight")];
  eatOne(r);
  Q.reward(r, 2);
  room(r, b);
  eatOne(r);
  return r;
}

test("all 144 ordered pair previews are pure, symmetric, and have exactly 36 hits", () => {
  let hits = 0;
  for (let a = 0; a < 12; a++)
    for (let b = 0; b < 12; b++) {
      const normal = Q.feastResult(a, b);
      assert.equal(normal.recipe, Q.feastResult(b, a).recipe);
      if (normal.recipe === undefined) {
        assert.equal(normal.rooms, 2);
        assert.equal(normal.name, Q.feastNames[b]);
      } else {
        assert.equal(normal.rooms, 1);
        assert.notEqual(a, b);
        hits++;
      }
    }
  assert.equal(hits, 36);
});

test("every recipe works either way, waits through camp, and expires in one battle in all modes", () => {
  for (const mode of Q.modes.keys())
    for (const [i, [a, b]] of [
      [1, 2],
      [3, 4],
      [0, 2],
    ].entries()) {
      for (const [first, second] of [
        [a, b],
        [b, a],
      ]) {
        const r = start(1, mode);
        r.enemies = [Q.foe(r, first, "fight")];
        eatOne(r);
        Q.reward(r, 2);
        const snap = structuredClone(r);
        const plan = Q.feastPreview(r, Q.DNA(second));
        assert.deepEqual(r, snap);
        assert.equal(plan.recipe, i);
        room(r, second);
        assert.deepEqual(Q.feastPreview(r, Q.DNA(second)), plan);
        eatOne(r);
        assert.equal(r.v.feast.recipe, i);
        assert.equal(r.v.feast.rooms, 1);
        Q.reward(r, 1);
        Q.enter(r, { kind: "camp", lane: 2, enemy: 0 });
        const loaded = reload(r);
        assert.equal(Q.feastStatus(loaded).name, plan.name);
        Q.advance(loaded);
        room(loaded, first);
        assert.equal(loaded.v.feastActive, -1);
        assert.equal(loaded.v.mixActive, i);
        assert.equal(loaded.v.feast, null);
        assert.equal(Q.feastPreview(loaded, Q.DNA(first)).recipe, undefined);
        loaded.enemies[0].hp = 1;
        Q.act(loaded, -1);
        assert.equal(loaded.screen, "reward");
        assert.equal(Q.feastStatus(loaded), null);
        Q.reward(loaded, 2);
        room(loaded, first);
        assert.equal(loaded.v.mixActive, -1);
      }
    }
});

test("the last base charge can fuse, and an ordinary kill preserves a remaining charge", () => {
  const r = start();
  eatOne(r);
  Q.reward(r, 1);
  room(r, 2);
  r.enemies[0].hp = 1;
  Q.act(r, -1);
  assert.deepEqual(r.v.feast, { id: 0, element: 6, rooms: 1 });
  Q.reward(r, 2);
  room(r, 2);
  assert.equal(r.v.feast, null);
  eatOne(r);
  assert.equal(r.v.feast.recipe, 2);
});

test("swarm never combines two fresh meals or records a provisional recipe, even after reload", () => {
  for (const first of [true, false])
    for (const finish of ["attack", "devour"]) {
      const p = Q.profile();
      let r = start();
      if (first) eatOne(r);
      else {
        r.enemies[0].hp = 1;
        Q.act(r, -1);
      }
      Q.reward(r, 1);
      room(r, 2, "swarm");
      r.enemies[1] = Q.foe(r, 1, "swarm");
      eatOne(r);
      Q.track(p, r, null);
      assert.deepEqual(p.recipes, []);
      r = reload(r);
      assert.equal(r.v.mealPending, true);
      if (finish === "attack") {
        r.enemies[0].hp = 1;
        Q.act(r, -1);
      } else eatOne(r);
      assert.equal(r.screen, "reward");
      const fused = first && finish === "attack";
      assert.equal(r.v.feast.id, finish === "attack" ? 2 : 1);
      assert.equal(r.v.feast.recipe, fused ? 2 : undefined);
      const saved = reload(r);
      Q.track(p, saved, r);
      Q.track(p, saved, saved);
      assert.deepEqual(p.recipes, fused ? [2] : []);
    }
});

test("poison shield bursts once against all attackers only on actual shield break", () => {
  const r = pair(1, 2);
  Q.reward(r, 2);
  room(r, 0, "swarm");
  assert.equal(r.guard, 16);
  for (const e of r.enemies) Object.assign(e, { hp: 999, max: 999, atk: 1 });
  Q.act(r, -1);
  assert.equal(r.v.mixSpent, false);
  r.guard = 1;
  r.turn = 1;
  Q.act(r, -1);
  assert.deepEqual(
    r.enemies.map((e) => e.venom),
    [6, 6],
  );
  const saved = reload(r);
  saved.turn = 1;
  saved.guard = 1;
  Q.act(saved, -1);
  assert.deepEqual(
    saved.enemies.map((e) => e.venom),
    [6, 6],
  );
});

test("first root pulse heals the squad, respects capacity, and never overheals", () => {
  const r = pair(3, 4, 8);
  Q.reward(r, 1);
  while (r.pet < Q.capacity(r)) Q.recruit(r, 0);
  room(r, 0);
  assert.equal(r.pet, Q.capacity(r));
  assert.equal(r.roots, 3);
  r.enemies[0].atk = 0;
  r.enemies[0].hp = 2000;
  r.v.army[0].hp = 1;
  const max = r.v.army[0].max;
  Q.act(r, -1);
  assert.equal(r.v.army[0].hp, 1 + Math.ceil(max * 0.4));
  assert.ok(r.v.army.every((u) => u.hp <= u.max));
  assert.equal(r.v.mixSpent, true);
  r.v.army[0].hp = 1;
  Q.act(r, -1);
  assert.equal(r.v.army[0].hp, 1);
  const solo = pair(4, 3);
  Q.reward(solo, 1);
  room(solo, 0);
  assert.equal(solo.pet, 1);
});

test("stone fang requires a defensive move and actual contact, then pierces only once", () => {
  const r = pair(0, 2);
  Q.reward(r, 2);
  room(r, 0);
  assert.equal(r.guard, 10);
  const e = r.enemies[0];
  Object.assign(e, { atk: 6, hp: 500, max: 500, shield: 100 });
  Q.act(r, -1);
  assert.equal(r.v.mixSpent, false);
  r.turn = 1;
  e.atk = 0;
  Q.act(r, -2);
  assert.equal(r.v.mixSpent, false);
  r.turn = 1;
  e.atk = 6;
  const armor = e.shield;
  Q.act(r, -2);
  assert.equal(e.hp, 485);
  assert.equal(e.shield, armor);
  assert.equal(r.v.mixSpent, true);
  r.turn = 1;
  Q.act(r, -2);
  assert.equal(e.hp, 485);
});

test("V24 saves preserve old rewards, and malformed mixed essences are isolated", () => {
  const r = start();
  eatOne(r);
  for (const k of ["mixActive", "mixSpent", "mealPending"]) delete r.v[k];
  const old = reload(r);
  assert.equal(old.v.mixActive, -1);
  assert.deepEqual(old.v.feast, r.v.feast);
  Q.reward(old, 2);
  room(old, 2);
  eatOne(old);
  assert.equal(old.v.feast.recipe, 2);
  old.v.feast.recipe = 99;
  const repaired = reload(old);
  assert.equal(repaired.v.feast, null);
  assert.equal(repaired.screen, "reward");
  assert.deepEqual(repaired.options, old.options);
});

test("seed 751 earns all three recipes in six actual battles, without editing the run", () => {
  const p = Q.profile();
  let r = start(11, 0, 751);
  for (const [i, enemy] of [0, 2, 1, 2, 3, 4].entries()) {
    if (i > 0)
      Q.enter(
        r,
        Q.routes(r).find((n) => n.enemy === enemy && ["fight", "elite", "trial"].includes(n.kind)),
      );
    assert.equal(r.floor, i + 1);
    for (let j = 0; r.screen === "battle" && j < 25; j++) {
      const foe = r.enemies[r.target];
      if (!Q.canEat(r, foe) && Q.canPrepare(r, 0)) Q.prepare(r, 0);
      if (Q.canEat(r, foe)) {
        Q.eat(r);
        continue;
      }
      const moves = [...r.skills, -1, -3]
        .map((k) => [k, Q.skill(r, k)])
        .filter(([, s]) => !s.reason && s.damage < foe.hp)
        .sort((a, b) => b[1].damage - a[1].damage);
      Q.act(r, moves[0]?.[0] ?? -1);
    }
    assert.equal(r.eaten, i + 1);
    assert.equal(r.screen, "reward");
    Q.track(p, r, null);
    r = reload(r);
    Q.reward(r, r.hp < 80 ? 0 : 1);
    assert.equal(r.screen, "map");
  }
  assert.deepEqual(p.recipes, [2, 0, 1]);
});

test("each base and mixed 3D charm has visible, finite geometry and distinct silhouettes", () => {
  const types = new Set();
  for (let i = -3; i < 12; i++) {
    const charm = feastCharm(i < 0 ? -1 : i, i < 0 ? -i - 1 : -1, 0x70fda4);
    const bounds = new Box3().setFromObject(charm);
    assert.ok(!bounds.isEmpty());
    assert.ok(
      [...bounds.min.toArray(), ...bounds.max.toArray()].every(
        (x) => Number.isFinite(x) && Math.abs(x) < 1.2,
      ),
    );
    if (i < 0) types.add(charm.children.map((m) => m.geometry.type).join());
    charm.children.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
  }
  assert.equal(types.size, 3);
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as T from "three";
import * as Q from "../app/quest.ts";
import { graft, landmark } from "../app/expeditionArt.ts";
const start = (p = 11) => Q.start(0, Q.profile(), p, 104, "2026-12-22");
test("V15 migrates five-organ saves without losing DNA, loadouts or forms", () => {
  const r = start();
  r.v.dna = [2, 0, 4, 0, 1];
  r.v.body = [0, 2, 4];
  r.forms = [2, 3];
  delete r.v.trail;
  delete r.v.hunts;
  const n = Q.migrate(structuredClone(r));
  assert.deepEqual(n.forms, r.forms);
  assert.deepEqual(n.v.body, r.v.body);
  assert.deepEqual(n.v.dna, [...r.v.dna, ...Array(25).fill(0)]);
  assert.equal(n.v.hunts, 0);
  assert.deepEqual(Q.migrate(structuredClone(n)), n);
});
test("V15 marked hunts, primary slot limits and mutation priority", () => {
  const r = start();
  for (let i = 1; i <= 3; i++) {
    const e = r.enemies[0];
    e.mark = 1;
    e.hp = 1;
    Q.eat(r);
    assert.equal(r.screen, "reward");
    assert.equal(r.v.hunts, i % 3);
    Q.reward(r, 1);
    assert.equal(r.screen, "map");
    if (i < 3) Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
  }
  assert.equal(r.v.dna[1], 1); // Wolf fang
  assert.equal(Q.dnaSlots(r), 4);
  r.v.dna.fill(1);
  for (const i of [0, 2, 6]) Q.equipDNA(r, i);
  r.rank[11] = 5;
  assert.equal(Q.mutation(r), 0);
  Q.equipDNA(r, 0);
  assert.equal(Q.mutation(r), 1);
  Q.equipDNA(r, 4);
  r.rank[0] = 2;
  Q.switchPath(r, 0);
  assert.equal(r.v.body.length, 3);
  assert.equal(Q.mutation(r), -1);
  assert.equal(r.v.dna[4], 1);
  for (const p of Q.starters) {
    const n = start(p);
    n.rank[p] = 5;
    assert.equal(Q.dnaSlots(n), p === 11 ? 4 : 3);
  }
});
test("V15 all 30 stories resolve and all 12 path alternatives are actionable", () => {
  const seen = new Set();
  for (let z = 0; z < 6; z++) {
    const r = start();
    r.screen = "map";
    r.floor = z * 10 + 6;
    r.gold = 300;
    r.charge = 100;
    r.mp = 24;
    for (let seed = 0; seed < 100; seed++) {
      const n = structuredClone(r);
      n.worldSeed = seed;
      Q.enter(n, { lane: 2, kind: "traveller", enemy: 0 });
      const ze = Q.story(n);
      if (seen.has(ze.title)) continue;
      seen.add(ze.title);
      Q.event(n, 2);
      assert.equal(n.screen, "map", ze.title);
      assert.ok(n.hp > 0 && n.gold >= 0 && n.mp >= 0);
      if (ze.organ >= 0) assert.equal(n.v.dna[ze.organ], 1);
    }
  }
  assert.equal(seen.size, 30);
  for (const p of Q.starters) {
    const r = start(p);
    r.screen = "map";
    Q.enter(r, { kind: "traveller", lane: 2, enemy: 0 });
    assert.match(Q.eventOptions(r)[3][0], new RegExp(Q.titles[p]));
    Q.event(r, 3);
    assert.equal(r.screen, "map");
  }
});
test("V15 all species drops, models, journal images and landmark bounds", () => {
  assert.equal(new Set(Q.names.map((_, i) => Q.organFor(i))).size, 30);
  for (const i of Q.starters) assert.ok(fs.statSync("public/v9/s" + i + ".webp").size > 1000);
  for (const [k] of Q.organs.entries()) {
    assert.ok(fs.statSync("public/icons/dna/d" + k + ".svg").size > 100);
    const g = new T.Group();
    graft(g, [k]);
    assert.ok(!new T.Box3().setFromObject(g).isEmpty());
  }
  const r = start();
  for (const room of [
    "map",
    "shop",
    "traveller",
    "shrine",
    "secret",
    "portal",
    "camp",
    "chest",
    "boss",
    "elite",
    "trial",
  ]) {
    const g = new T.Group();
    r.room = room;
    r.screen = room === "map" ? "map" : "event";
    landmark(g, r, 2)(1);
    const bounds = new T.Box3().setFromObject(g);
    assert.ok(Number.isFinite(bounds.min.x + bounds.max.y));
  }
});
test("V15 mutations trigger on an actual turn and hatchlings split only once", () => {
  for (const [i, m] of Q.mutations.entries()) {
    const r = start();
    r.rank[11] = 5;
    r.v.body = [...m.pair];
    r.v.dna.fill(1);
    r.screen = "map";
    Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
    const e = r.enemies[0];
    e.max = e.hp = 10000;
    e.atk = 30;
    e.mod = -1;
    if (i === 0) {
      r.hp -= 20;
      const hp = r.hp;
      Q.act(r, -2);
      assert.ok(r.hp > hp);
    }
    if (i === 1) {
      r.guard = 2;
      Q.act(r, -1);
      assert.ok(e.venom >= 3);
    }
    if (i === 2) {
      assert.equal(r.pet, 1);
      r.v.army[0].hp = 1;
      Q.act(r, -1);
      assert.equal(r.pet, 2);
      assert.equal(r.v.split, true);
    }
    if (i === 3) {
      for (let id = 0; id < 36; id++) {
        e.id = id;
        if (Q.intent(r, e).type === 1) break;
      }
      Q.act(r, -1);
      assert.equal(r.v.interrupted, true);
    }
  }
});

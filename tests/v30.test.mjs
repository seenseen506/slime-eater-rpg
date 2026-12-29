import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import * as Q from "../app/quest.ts";

function map(z = 0, mode = 0) {
  const r = Q.start(mode, Q.profile(), 0, 571, "2026-12-27");
  Object.assign(r, { screen: "map", floor: 10 * z + 2, enemies: [], lane: 1, gold: 100 });
  delete r.v.world;
  return reload(r);
}
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function enter(r, lane = 1) {
  const node = Q.routes(r).find((x) => x.lane === lane);
  assert.ok(node);
  Q.enter(r, node);
}
function finish(r) {
  assert.equal(r.screen, "battle");
  for (const e of r.enemies) e.hp = 1;
  for (let j = 0; j < 2 && r.screen === "battle"; j++) Q.eat(r);
  assert.equal(r.screen, "reward");
  Q.reward(r, 0);
  assert.equal(r.screen, "map");
}
function gate(z = 0, mode = 0, viaHunt = false) {
  const r = map(z, mode);
  assert.equal(Q.encounter30(r).actor, 0);
  assert.equal(Q.resolveWorld(r, +viaHunt), true);
  assert.equal(r.gold, viaHunt ? 100 : 75);
  assert.equal(Q.resolveWorld(r, 0), false);
  enter(r);
  finish(r);
  assert.equal(Q.encounter30(r), null);
  enter(r);
  finish(r);
  assert.equal(Q.encounter30(r).actor, 1);
  assert.ok(Q.resolveWorld(r, 0));
  assert.equal(Q.worldActor(r, r.floor + 2), viaHunt ? -1 : 2);
  enter(r);
  finish(r);
  assert.equal(Q.worldActor(r, r.floor + 1), 2);
  if (mode === 0) assert.ok(Q.episode(r));
  enter(r);
  finish(r);
  assert.equal(Q.encounter30(r).actor, 2);
  return reload(r);
}
test("V30 all regions: merchant/hunter, optional two-stage dungeon, caravan and secret boss routes coexist", () => {
  for (const z of Q.zones.keys()) {
    let r = gate(z, 0, z % 2 === 1);
    const regular = structuredClone(r);
    assert.ok(Q.resolveWorld(r, 0));
    const before = structuredClone(r);
    const nodes = Q.routes(r);
    assert.equal(nodes.find((x) => x.lane === 1).kind, "swarm");
    assert.deepEqual(
      nodes.filter((x) => x.lane !== 1),
      Q.routes(regular).filter((x) => x.lane !== 1),
    );
    assert.deepEqual(r, before);
    enter(r);
    assert.equal(r.enemies.length, 2);
    assert.ok(r.log.some((x) => x.includes(Q.underways[z][2])));
    assert.ok(!Q.resolveWorld(r, 1));
    r = reload(r);
    const gold = r.gold;
    finish(r);
    assert.equal(r.v.world.depth, 1);
    assert.ok(r.gold >= gold + 35 + Q.victoryGold("swarm"));
    const outside = structuredClone(r);
    enter(outside, 0);
    finish(outside);
    assert.equal(outside.v.world.depth, 1);
    assert.equal(outside.relics.length, 0);
    enter(r);
    assert.ok(Q.miniBoss(r.last));
    finish(r);
    r = reload(r);
    assert.equal(r.v.world.depth, 2);
    assert.equal(r.v.seals, 1);
    assert.equal(r.relics.length, 1);
    assert.ok(r.relics[0] >= 32);
    assert.ok(Q.episode(r).late);
    enter(r);
    finish(r);
    assert.ok(Q.routes(r).some((x) => Q.secretBoss(x.enemy)));
    assert.equal(Q.routes(r, 1)[0].kind, "boss");
  }
});
test("V30 refusing the gate leaves routes alone, blessing applies to the region boss only", () => {
  for (const z of Q.zones.keys()) {
    const r = gate(z, 5);
    const ordinary = Q.routes(r);
    assert.ok(Q.resolveWorld(r, 1));
    assert.deepEqual(Q.routes(r), ordinary);
    enter(r);
    assert.ok(!r.log.some((line) => line.includes("พรนิล")));
    finish(r);
    while (r.floor % 10) Q.advance(r);
    r.mp = 0;
    r.charge = 0;
    enter(r);
    assert.ok(r.log.some((line) => line.includes(Q.underways[z][3])));
    assert.ok(
      [r.roots >= 4, r.guard >= 24, r.charge >= 35, r.mp === r.cap, r.enemies[0].burn >= 4, r.pet >= 2][z],
    );
  }
});
test("V30 no phantom gates, rerolls, double payment or progress across Endless resets", () => {
  const r = map();
  r.gold = 0;
  assert.ok(!Q.resolveWorld(r, 0) && !Q.resolveWorld(r, -1));
  Q.resolveWorld(r, 1);
  Q.advance(r);
  Q.advance(r);
  Q.resolveWorld(r, 0);
  Q.advance(r);
  Q.advance(r);
  assert.equal(Q.encounter30(r), null);
  const sold = map();
  Q.resolveWorld(sold, 0);
  Q.advance(sold);
  Q.advance(sold);
  assert.ok(Q.resolveWorld(sold, 1));
  assert.ok(!Q.resolveWorld(sold, 1));
  assert.equal(sold.gold, 145);
  const t = gate(5, 1);
  Q.resolveWorld(t, 0);
  while (t.floor < 61) Q.advance(t);
  assert.equal(t.screen, "oath");
  assert.equal(t.v.world.region, 6);
  assert.equal(t.v.world.spirit, "none");
  assert.equal(t.v.world.depth, 0);
  for (const mode of [2, 3, 4]) assert.equal(Q.encounter30(map(0, mode)), null);
  const bad = map(1);
  bad.v.world = { region: 1, hunter: "bad", depth: 99 };
  assert.equal(reload(bad).v.world.depth, 0);
});
test("V30 art for all map regions, story/courier scenes, secret doors and room types", () => {
  const files = readdirSync("public/world");
  const images = new Set();
  for (const f of files) {
    const bytes = readFileSync("public/world/" + f);
    assert.equal(bytes.readUInt32BE(16), f.startsWith("npc") ? 24 : 240);
    assert.equal(bytes.readUInt32BE(20), f.startsWith("npc") ? 24 : 80);
    images.add(bytes.toString("base64"));
  }
  assert.equal(images.size, 117);
  for (let z = 0; z < 6; z++) {
    assert.ok(files.includes("zone" + z + ".png"));
    for (const key of [
      "merchant",
      "hunter",
      "gate",
      "shop",
      "camp",
      "chest",
      "shrine",
      "secret",
      "portal",
      ...Array.from({ length: 5 }, (_, i) => "story" + i),
      ...Array.from({ length: 4 }, (_, i) => "letter" + i),
    ])
      assert.ok(files.includes("z" + z + "-" + key + ".png"));
  }
});

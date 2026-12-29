import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import * as Q from "../app/quest.ts";
import { form } from "../app/forms.ts";
import { Box3 } from "three";
function map(p = 11, lv = 20) {
  const r = Q.start(0, Q.profile(), p, 0, "2026-12-22");
  r.screen = "map";
  r.rank[p] = lv;
  r.gold = 1000;
  r.enemies = [];
  return r;
}
test("all mastery trees respect rank gates, dependencies and permanent run choices", () => {
  for (const p of Q.starters) {
    const r = map(p, 4);
    assert.equal(Q.master(r, 0), false);
    assert.equal(Q.masteryLeft(r), 0);
    for (const [i, l] of Q.masteryLevels.entries()) {
      r.rank[p] = l;
      assert.equal(Q.masteryLeft(r), 1);
      assert.equal(Q.master(r, [0, 2, 4, 5, 1][i]), true);
      assert.equal(Q.master(r, 0), false);
    }
    const saved = Q.migrate(structuredClone(r));
    assert.equal(Q.masteryLeft(saved), 0);
    assert.deepEqual(saved.v.mastery[p], [0, 2, 4, 5, 1]);
    const alternate = map(p);
    assert.equal(Q.master(alternate, 4), false);
    for (const i of [1, 3, 4, 6]) assert.ok(Q.master(alternate, i));
    assert.equal(Q.master(alternate, 5), false);
    Q.enter(alternate, { kind: "fight", lane: 1, enemy: 0 });
    assert.equal(Q.master(alternate, 0), false);
    assert.equal(Q.formLevel(r), 3);
    for (const low of [true, false]) {
      const m = form("grove", p, 3, -1, low);
      m.animate(0.5, 0.2, 1);
      const b = new Box3().setFromObject(m.root);
      assert.ok(Number.isFinite(b.min.x + b.max.y + b.max.z));
    }
    assert.ok(existsSync("public/v9/l" + p + ".webp"));
  }
});
test("V15 migration earns points from level, preserves old unlocks and converts excess DNA once", () => {
  const r = map(11, 23);
  delete r.v.mastery;
  delete r.v.dust;
  r.v.dna[2] = 7;
  r.forms = [22, 23];
  const x = Q.migrate(r);
  assert.equal(Q.masteryLeft(x), 5);
  assert.deepEqual(x.forms, [22, 23, 35]);
  assert.equal(x.v.dust, 3);
  assert.equal(x.v.dna[2], 4);
  assert.deepEqual(Q.migrate(structuredClone(x)), x);
  x.rank[8] = 7;
  Q.master(x, 0);
  Q.switchPath(x, 8);
  assert.equal(Q.masteryLeft(x), 2);
  Q.switchPath(x, 11);
  assert.equal(Q.masteryLeft(x), 4);
});
test("permanent talent refund leaves active runs, organs and mastery intact", () => {
  const r = map();
  r.v.body = [0, 1, 4, 11];
  r.v.dna.fill(1);
  for (const i of [0, 2, 4]) Q.master(r, i);
  assert.deepEqual(Q.activeMutations(r), [0, 2]);
  const p = Q.profile();
  p.talents = [10, 2, 3, 4, 5, 6, 7, 8];
  p.pts = 3;
  p.achievements = [1, 3];
  const before = Q.start(0, p, 11, 1);
  const snapshot = structuredClone(before);
  const old = structuredClone(r);
  assert.equal(Q.refundTalents(p), 45);
  assert.equal(Q.refundTalents(p), 0);
  assert.equal(p.pts, 48);
  assert.deepEqual(p.talents, Array(8).fill(0));
  assert.deepEqual(p.achievements, [1, 3]);
  assert.deepEqual(before, snapshot);
  assert.equal(Q.start(0, p, 11, 1).max, before.max - 60);
  assert.deepEqual(r, old);
  assert.deepEqual(Q.activeMutations(r), [0, 2]);
  assert.equal(r.v.body.length, 4);
});
test("portable services charge only successful purchases and protect the one-life limit", () => {
  const r = map();
  r.gold = 0;
  assert.equal(Q.service(r, "life"), false);
  r.gold = 1000;
  assert.equal(Q.service(r, "heal"), false);
  assert.equal(Q.service(r, "life"), false);
  r.floor = 11;
  assert.ok(Q.service(r, "life"));
  assert.equal(Q.service(r, "life"), false);
  assert.equal(r.gold, 750);
  assert.ok(Q.service(r, "rare"));
  assert.equal(Q.service(r, "rare"), false);
  const k = Q.stockDNA(r);
  r.v.dust = 2;
  assert.ok(Q.service(r, "dust", k));
  assert.equal(r.v.dust, 0);
  assert.equal(Q.service(r, "dna", k), false);
  r.floor = 21;
  assert.ok(Q.service(r, "dna", k));
  assert.equal(r.v.dna[k], 3);
  r.floor = 31;
  assert.ok(Q.service(r, "skill", r.skills[0]));
  assert.equal(Q.service(r, "skill", r.skills[0]), false);
  r.relics = [1];
  assert.ok(Q.service(r, "forge", 1));
  assert.ok(r.relics[0] >= 24);
  assert.ok(Q.service(r, "reroll"));
  assert.ok(Q.buyOffer(r));
  assert.equal(Q.buyOffer(r), false);
  Q.enter(r, { kind: "fight", lane: 1, enemy: 0 });
  r.hp = 1;
  r.enemies[0].atk = 100;
  r.enemies[0].hp = r.enemies[0].max = 1000;
  Q.act(r, -1);
  assert.ok(r.hp > 0 && r.v.insuranceUsed);
  r.screen = "map";
  r.gold = 1000;
  assert.equal(Q.service(r, "life"), false);
});
test("18 organ progressions, 30 medal assets, no missing levels", () => {
  for (let i = 0; i < 18; i++) {
    const levels = [1, 2, 3, 4].map((l) => Q.organText(i, l));
    assert.equal(new Set(levels).size, 4);
    assert.match(levels[3], /★/);
  }
  for (const [name, count] of [
    ["achievement", 11],
    ["mastery", 19],
  ])
    for (let i = 0; i < count; i++) assert.ok(existsSync("public/icons/" + name + "/" + i + ".svg"));
});

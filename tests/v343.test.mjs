import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import * as Q from "../app/quest.ts";
import { form } from "../app/forms.ts";
const run = (p, id = 0, mode = 0) => Q.start(mode, p, id, 5512, "2026-12-27");
const copy = (v) => JSON.parse(JSON.stringify(v));
test("V34.2 · V34.1 points migrate exactly once, leaving checkpoints and other profiles intact", () => {
  const old = Q.profile();
  delete old.legacy;
  old.talents = [10, 8, 0, 0, 4, 1, 0, 1];
  old.pts = 3;
  old.wallet.essence = 101;
  old.items = [10, 14];
  old.seen = [3];
  const r = run(old),
    snap = copy(r);
  Q.restoreLegacy(old);
  assert.equal(old.pts, 27);
  assert.equal(old.legacy.returned, 24);
  assert.deepEqual(old.talents, Array(8).fill(0));
  assert.equal(Q.growOrigin(old), true);
  assert.equal(old.wallet.essence, 1);
  assert.equal(Q.growOrigin(old), false);
  Q.toggleNode(old, 0);
  const saved = copy(old);
  Q.restoreLegacy(old);
  assert.deepEqual(copy(old), saved);
  assert.deepEqual(copy(r), snap);
  assert.equal(Q.migrate(copy(r)).max, 190);
  const p2 = Q.profile();
  delete p2.legacy;
  p2.talents.fill(10);
  Q.restoreLegacy(p2, true);
  assert.equal(p2.pts, 8);
  assert.equal(p2.legacy.kit.nodes.length, 72);
  Q.refundOrigin(p2);
  Q.restoreLegacy(p2, true);
  assert.equal(p2.pts, 80);
  assert.equal(p2.legacy.kit.nodes.length, 0);
  assert.deepEqual(copy(old), saved);
});
test("V34.2 · each of 72 nodes can be learned, dependency checks and all five presets conserve budget", () => {
  const p = Q.profile();
  p.pts = 72;
  assert.equal(Q.originNodes.length, 72);
  assert.equal(new Set(Q.originNodes.map((a) => a[0])).size, 72);
  assert.equal(Q.toggleNode(p, 1), false);
  for (let i = 0; i < 72; i++) {
    assert.equal(Q.toggleNode(p, i), true, "learn " + i);
    if (i === 2) assert.equal(Q.toggleNode(p, 0), false);
    if (i % 12 === 11 && i < 60) assert.ok(Q.preset(p, Math.floor(i / 12), true));
  }
  assert.equal(p.pts, 0);
  assert.deepEqual(p.legacy.kit.keys, [10, 11]);
  assert.equal(Q.toggleKey(p, 22), false);
  assert.equal(Q.toggleKey(p, 11), true);
  assert.ok(Q.toggleKey(p, 22));
  const r = run(p);
  assert.equal(r.v.origin.length, 62);
  assert.ok(r.v.origin.includes(22));
  assert.ok(!r.v.origin.includes(11));
  const original = copy(r.v.origin);
  assert.equal(Q.refundOrigin(p), 72);
  assert.equal(Q.refundOrigin(p), 0);
  assert.deepEqual(r.v.origin, original);
  for (let i = 4; i >= 0; i--) {
    assert.equal(Q.preset(p, i, false), true);
    assert.equal(p.legacy.kit.nodes.length, 12 * (i + 1));
    assert.equal(p.pts + p.legacy.kit.nodes.length, 72);
    assert.notEqual(p.legacy.presets[i].nodes, p.legacy.kit.nodes);
  }
  assert.equal(Q.preset(p, 5, true), false);
  assert.ok(!Q.preset(p, -1, false));
  Q.restoreLegacy(p);
  assert.equal(p.legacy.presets.length, 5);
});
test("V34.2 · offensive, defensive, arcane, devour, trading and growth hooks affect gameplay", () => {
  const p = Q.unlockedProfile(),
    r = run(p),
    fresh = run(Q.profile());
  assert.ok(Q.skill(r, -1).damage > Q.skill(fresh, -1).damage);
  assert.ok(r.max > fresh.max);
  assert.ok(r.cap > fresh.cap);
  assert.ok(Q.threshold(r, r.enemies[0]) > Q.threshold(fresh, fresh.enemies[0]));
  assert.ok(Q.price(r, 0) < Q.price(fresh, 0));
  p.legacy.kit.keys = [58, 71];
  const active = run(p);
  assert.equal(Q.rerollCost(active), 0);
  assert.equal(Q.rankGain(active), 2);
  active.enemies[0].hp = 1;
  Q.eat(active);
  Q.reward(active, 1);
  assert.equal(active.rank[0], 3);
  assert.equal(Q.rankGain(active), 1);
  active.floor = 11;
  assert.equal(Q.rankGain(active), 2);
});
test("V34.3 · all 12 paths earn the eight milestones at the exact thresholds, survive reload and use the awakened ultimate", () => {
  for (const id of Q.starters) {
    assert.ok(existsSync("public/legacy34/crest" + id + ".svg"));
    const p = Q.profile(),
      e = p.legacy.paths[id];
    for (const lv of Q.pathLevels) {
      e.xp = Q.pathXpAt(lv) - 1;
      assert.equal(Q.pathLevel(e.xp), lv - 1);
      e.xp++;
      assert.equal(Q.pathLevel(e.xp), lv);
    }
    Object.assign(e, { starter: 2, bloom: 1, palette: true, charm: true, ultimate: true });
    const r = run(p, id),
      reload = Q.migrate(copy(r));
    assert.equal(reload.v.pathLevel, 30);
    assert.ok(reload.v.crown && reload.v.aurora);
    assert.ok(reload.skills.includes(4 * id + 2));
    assert.equal(reload.skills.length, 3);
    assert.equal(reload.v.blooms[id * 4], 1);
    assert.equal(Q.bloomsLeft(reload), 1);
    assert.equal(Q.skill(reload, -3).label, Q.awakened[id]);
    reload.charge = 100;
    reload.enemies[0].hp = reload.enemies[0].max = 5000;
    Q.act(reload, -3);
    assert.equal(reload.ult, 1);
    assert.ok(
      reload.log.some((x) => x.includes(Q.ultGifts[id])),
      Q.titles[id],
    );
    for (let n = 0; n < 2; n++) {
      r.screen = "reward";
      Q.reward(r, 1);
    }
    assert.equal(r.skills.length, 4);
    assert.equal(new Set(r.skills).size, 4);
    assert.deepEqual(r.v.pending, []);
  }
});
test("V34.3 · primary and secondary mastery XP settle once on defeat, cap at 30 and never leak into practice or daily stats", () => {
  const p = Q.profile(),
    r = run(p, 11);
  r.rank[4] = 2;
  r.kills = 5;
  r.floor = 6;
  r.screen = "loss";
  Q.track(p, r, null);
  const values = p.legacy.paths.map((e) => e.xp);
  assert.equal(values[11], 84);
  assert.equal(values[4], 33);
  assert.equal(p.archive[0].masteryGains.length, 2);
  Q.track(p, r, null);
  assert.deepEqual(
    p.legacy.paths.map((e) => e.xp),
    values,
  );
  const practice = Q.practice(4, 1, 1);
  practice.screen = "clear";
  Q.track(p, practice, null);
  assert.deepEqual(
    p.legacy.paths.map((e) => e.xp),
    values,
  );
  const full = Q.unlockedProfile();
  for (const path of full.legacy.paths)
    Object.assign(path, { starter: 1, bloom: 2, palette: true, charm: true });
  assert.deepEqual(run(full, 0, 4), run(Q.profile(), 0, 4));
  p.legacy.paths[0].xp = Q.pathXpAt(30) - 1;
  p.wallet.crystals = 2;
  assert.ok(Q.trainPath(p, 0));
  assert.equal(p.legacy.paths[0].xp, Q.pathXpAt(30));
  assert.ok(!Q.trainPath(p, 0));
  assert.equal(p.wallet.crystals, 1);
});
test("V34.3 · 3D aurora shader and crown can be equipped on every path and evolution", () => {
  for (const id of Q.starters)
    for (let i = 0; i < 4; i++) {
      const model = form("grove", id, i, -1, true, true, true);
      assert.ok(model.root.getObjectByName("star-crown"));
      model.animate(0.7, 0.45, 0.9);
      model.root.updateMatrixWorld();
      let gel = 0;
      model.root.traverse((o) => {
        assert.ok(o.matrixWorld.elements.every(Number.isFinite));
        if (o.material?.uniforms?.heart) gel++;
      });
      assert.ok(gel);
    }
});

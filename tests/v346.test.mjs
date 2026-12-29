import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Box3, Vector3 } from "three";
import { form } from "../app/forms.ts";
import { drawingRatio, studioZoom } from "../app/resolution.ts";
import * as Q from "../app/quest.ts";

test("V34.5 · 100 unique goals are reachable, titles persist and only the original 18 grant a talent point", () => {
  assert.equal(new Set(Q.achievements.map((a) => a.name)).size, 100);
  const p = Q.unlockedProfile();
  p.achievements = [];
  p.runs = 20;
  p.depth = 150;
  p.wins.fill(1);
  const before = p.pts;
  Q.awardAchievements(p);
  assert.deepEqual(
    p.achievements,
    Array.from({ length: 100 }, (_, i) => i),
  );
  assert.equal(p.pts, before + 18);
  p.dress = { pieces: [5, 5, 5, 5], title: 99 };
  Q.restoreHonors(p);
  assert.equal(p.pts, before + 18);
  assert.deepEqual(p.dress, { pieces: [5, 5, 5, 5], title: 99 });
  const old = Q.profile();
  old.achievements = [0, 0, 1, 200, -5];
  old.seen = Q.speciesIn(2);
  old.dress = { pieces: [4, 1, -4, 70], title: 42 };
  Q.restoreHonors(old);
  assert.deepEqual(old.achievements, [0, 1, 5, 56]);
  assert.deepEqual(old.dress, { pieces: [0, 1, 0, 0], title: -1 });
  Q.restoreHonors(old, true);
  assert.equal(old.achievements.length, 100);
});
test("V34.5 · gear gates, save safety and no combat advantages in all modes", () => {
  const p = Q.profile();
  for (const [i, slot] of Q.wardrobe.entries())
    for (const [j, [, n]] of slot.entries()) {
      const draft = Q.plainDress();
      draft.pieces[i] = j;
      p.achievements = Array.from({ length: n }, (_, k) => k);
      assert.deepEqual(Q.fitDress(p, draft), draft);
      if (n) {
        p.achievements.pop();
        assert.deepEqual(Q.fitDress(p, draft), Q.plainDress());
      }
    }
  const decorated = Q.unlockedProfile(),
    normal = structuredClone(decorated);
  decorated.dress = { pieces: [3, 4, 2, 5], title: 82 };
  for (const [i] of Q.modes.entries())
    assert.deepEqual(Q.start(i, normal, 7, 42), Q.start(i, decorated, 7, 42));
});
test("V34.5 · all outfits animate, with finite transforms on 12 paths and all 4 stages in both quality tiers", () => {
  for (const low of [true, false])
    for (const p of Q.starters)
      for (let lv = 0; lv < 4; lv++) {
        const i = 1 + ((lv + p) % 5);
        const actor = form(Q.palettes[Q.palette(p)], p, lv, -1, low, true, true, [i, i, i, i]);
        for (const key of ["wing", "aura", "scarf", "familiar"])
          assert.ok(actor.root.getObjectByName("dress-" + key));
        actor.animate(0.55, 0.31, 0.71);
        actor.root.updateMatrixWorld();
        actor.root.traverse((o) => assert.ok(o.matrixWorld.elements.every(Number.isFinite)));
      }
});
test("V34.6 · mobile camera keeps the wardrobe inside the stage and bounds adaptive resolution", () => {
  const sizes = [
    [320, 568],
    [360, 800],
    [390, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
    [667, 375],
    [1280, 720],
  ];
  const cameras = sizes.map(([width, height]) => {
    const portrait = width <= 530 || (width <= 730 && width < height);
    const w = portrait ? width : width - Math.max(368, Math.min(0.42 * width, 540)),
      h = portrait ? Math.max(144, Math.min(420, height * 0.34)) : height;
    const c = new PerspectiveCamera(34, w / h, 0.1, 110);
    c.position.set(0, 3.5, 9);
    c.lookAt(0, 1.28, 0);
    c.zoom = studioZoom(w / h);
    c.setViewOffset(w, h, 0, -0.025 * h, w, h);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
    return c;
  });
  for (const p of Q.starters)
    for (const level of [0, 1, 2, 3]) {
      const i = 1 + ((p + level) % 5);
      const a = form("grove", p, level, -1, true, true, true, [i, i, i, i]);
      a.root.position.y = 0.06;
      a.root.scale.setScalar(level >= 2 ? 1.04 : 1.13);
      a.animate(0.7, 0, 1);
      const bounds = new Box3().setFromObject(a.root, true);
      for (const c of cameras) {
        c.zoom = studioZoom(c.aspect, level);
        c.updateProjectionMatrix();
      }
      for (const c of cameras)
        for (const x of [bounds.min.x, bounds.max.x])
          for (const y of [bounds.min.y, bounds.max.y]) {
            const v = new Vector3(x, y, 0).project(c);
            assert.ok(Math.abs(v.x) < 1 && Math.abs(v.y) < 1, [p, level, v.x, v.y].join(" "));
          }
    }
  for (const [w, h] of [...sizes, [1920, 1080], [1536, 2048], [2560, 1440]])
    assert.ok(w * h * drawingRatio(w, h, 3, 1.3, true) ** 2 < 1450001);
  assert.equal(drawingRatio(800, 600, 2, 2, false), 2);
});
test("V34.6 · hard-mode bonuses stay out of standard runs and dailies", () => {
  for (const p of Q.starters) {
    for (const mode of [1, 2, 3, 4, 6]) assert.equal(Q.hardGuard(mode, 5, p), 0);
    assert.equal(Q.hardGuard(0, 3, p), 0);
    assert.equal(Q.hardGuard(0, 4, p), Q.hardGuard(5, 0, p));
  }
});

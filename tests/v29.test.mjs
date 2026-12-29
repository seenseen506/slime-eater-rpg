import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import * as Q from "../app/quest.ts";
import { Group } from "three";
import { sigil } from "../app/spells.ts";

const start = (p) => Q.start(0, Q.profile(), p, 101);
test("V29: scene files cover all tiers and odd AP, with no scripts or remote content", () => {
  const folder = new URL("../public/paths/", import.meta.url),
    files = readdirSync(folder);
  assert.equal(files.length, 51);
  const variants = new Set();
  for (const p of Q.titles.keys())
    for (const state of p === 2 ? [0, "ap1", 1, "ap3", 2, "ap5", 3] : [0, 1, 2, 3]) {
      const raw = readFileSync(new URL("p" + p + "-" + state + ".svg", folder), "utf8");
      assert.match(raw, /viewBox="0 0 96 64"/);
      assert.match(raw, /crispEdges/);
      assert.doesNotMatch(raw, /<script|<image|<foreignObject|<animate|onload=|href=/i);
      variants.add(raw);
    }
  assert.equal(variants.size, 51);
});
test("V29: rune shader follows ordered input including repeated nodes, and respects disabling effects", () => {
  const group = new Group(),
    draw = sigil(group, 10, Q.colors[10], true);
  const plane = group.children[0];
  const u = plane.material.uniforms.rune9;
  for (const code of ["", "1", "15", "155", "000", "520", ""]) {
    draw(1, 0.6, true, code);
    assert.deepEqual(
      u.value.toArray(),
      [0, 1, 2].map((i) => Number(code[i] ?? -1)),
    );
    assert.equal(group.children.length, 1);
  }
  draw(0, 0, false, "000");
  assert.equal(plane.visible, false);
});
test("V29: casting does not mutate save layout and completed formula survives reload for both casters", () => {
  for (const p of [3, 10])
    for (const code of Object.keys(p === 3 ? Q.potions : Q.spells)) {
      const r = start(p);
      for (const d of code) Q.choose(r, +d);
      const cost = Q.formulaCost(r),
        mp = r.mp;
      Q.prepare(r, 0);
      const loaded = Q.migrate(JSON.parse(JSON.stringify(r)));
      assert.equal(loaded.v.mix, code);
      assert.equal(loaded.mp, mp - cost);
      assert.equal(Q.canPrepare(loaded, 0), false);
      Q.act(loaded, -1);
      assert.equal(loaded.v.mix, "");
      if (p === 10) assert.ok(loaded.v.book.includes(code));
    }
});
test("V29: Shadow hide blocks the first damaging swing on turn one, spending the charge", () => {
  const r = start(9);
  r.guard = 0;
  r.enemies[0].atk = 60;
  const hp = r.hp;
  Q.prepare(r, 1);
  Q.act(r, -1);
  assert.equal(r.hp, hp);
  assert.equal(r.v.evade, false);
  assert.ok(r.v.hidden);
  assert.equal(Q.canPrepare(r, 1), false);
  assert.equal(Q.canPrepare(r, 2), true);
});
test("V29: spending a blood spear against a bleeding target grants additional guard", () => {
  const r = start(4);
  r.v.blood = 18;
  const t = structuredClone(r);
  t.enemies[0].bleed = 2;
  for (const a of [r, t]) {
    a.enemies[0].atk = 0;
    Q.prepare(a, 2);
    Q.act(a, -1);
    assert.equal(a.v.blood, 0);
  }
  assert.ok(t.guard > r.guard);
});

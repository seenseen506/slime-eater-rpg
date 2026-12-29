import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as Q from "../app/quest.ts";

test("V34.4 · migrate sightings and swallowed species, keep checkpoints and unlock profile two independently", () => {
  const p = Q.profile(),
    r = Q.start(0, p, 0, 40);
  delete p.research;
  delete r.v.inheritedDNA;
  p.seen = [0, 5];
  p.essence = [3, 5];
  p.wallet.research = 11;
  Q.restoreResearch(p);
  assert.equal(p.research.stars.filter(Boolean).length, 3);
  assert.equal(p.research.stars[3], 1);
  assert.equal(Q.researchStar(p, 60), false);
  assert.equal(Q.setSample(p, 5, 1), true);
  const saved = structuredClone(p);
  Q.restoreResearch(p);
  assert.deepEqual(p, saved);
  assert.deepEqual(Q.migrate(r).v.body, []);
  Q.restoreResearch(p, true);
  assert.equal(p.research.stars.filter((n) => n === 5).length, 61);
  assert.deepEqual(Q.unlockedProfile().research.stars, p.research.stars);
  assert.equal(saved.wallet.research, 11);
});
test("V34.4 · all zones, 61 species, 305 star thresholds, gated levels and exact spending", () => {
  const p = Q.profile(),
    r = Q.start(0, p, 0, 123);
  r.visited = Q.zones.flatMap((_, z) => Q.speciesIn(z));
  Q.track(p, r, null);
  assert.equal(new Set(r.visited).size, 61);
  for (const id of r.visited) {
    assert.equal(p.research.stars[id], 1);
    assert.equal(Q.researchStar(p, id), false);
    p.wallet.research = 25;
    for (let star = 1; star <= 5; star++) {
      for (let l = 1; l <= 3; l++) {
        const valid = star >= 2 * l - 1;
        assert.equal(Q.setSample(p, id, l), valid);
        if (valid)
          assert.equal(Q.budgetUsed(p.research), [[3], [2], [2, 4], [2, 3], [2, 3, 5]][star - 1][l - 1]);
      }
      assert.equal(Q.researchStar(p, id), star < 5);
    }
    assert.equal(p.wallet.research, 0);
    assert.equal(Q.setSample(p, id, 0), true);
  }
  assert.equal(
    p.research.stars.reduce((a, b) => a + b),
    305,
  );
  const saved = structuredClone(p);
  Q.restoreResearch(p);
  assert.deepEqual(p, saved);
});
test("V34.4 · prevent duplicate organs, overspending, corrupt samples and free research on defeat", () => {
  const p = Q.unlockedProfile();
  assert.ok(Q.setSample(p, 60, 3));
  assert.equal(Q.setSample(p, 0, 1), false);
  assert.equal(Q.setSample(p, 58, 1), false);
  assert.equal(Q.setSample(p, 60, 4), false);
  assert.ok(Q.setSample(p, 60, 1));
  assert.ok(Q.setSample(p, 0, 1));
  assert.ok(Q.setSample(p, 1, 1));
  assert.equal(Q.budgetUsed(p.research), 6);
  p.research.loadout.unshift(null, { id: 90, level: 1 }, { id: 0, level: 9 });
  p.research.loadout.push({ id: 2, level: 1 });
  Q.restoreResearch(p);
  const r = Q.start(0, p, 11, 789);
  const expected = [29, Q.organFor(0), Q.organFor(1)];
  assert.deepEqual(r.v.body, expected);
  assert.deepEqual(Q.start(4, p, 11, 789).v.body, []);
  assert.deepEqual(Q.practice(11, 1, 1).v.body, []);
  assert.ok(Q.setSample(p, 60, 0));
  assert.deepEqual(r.v.body, expected);
  const restored = Q.migrate(JSON.parse(JSON.stringify(r)));
  restored.screen = "loss";
  assert.equal(Q.earnings(restored).research, 0);
  restored.v.dna[29]++;
  assert.equal(Q.earnings(restored).research, 3);
});
test("V34.4 · all 110 distinct assets include twelve independent Keystone designs", () => {
  const set = new Set();
  for (const [dir, n, first] of [
    ["legacy34/crest", 12, 0],
    ["icons/mastery/", 19, 0],
    ["icons/legacy/node", 72, 0],
    ["icons/legacy/gift", 7, 1],
  ]) {
    for (let i = first; i < first + n; i++) {
      const svg = readFileSync("public/" + dir + i + ".svg", "utf8");
      assert.match(svg, /shape-rendering="crispEdges"/);
      set.add(svg);
    }
  }
  assert.equal(set.size, 110);
  assert.equal(Q.originNodes.filter((_, i) => Q.isKey(i)).length, 12);
});

test("DNA kit · title, help, currency and empty slots meet AA against the entire gradient", () => {
  const css = readFileSync("app/legacy343.css", "utf8");
  const rule = selector => css.split("\n" + selector + " {")[1].split("}")[0];
  const kit = rule(".lab344 .kit344");
  const ink = (body, property = "color") => body.match(new RegExp(property + ": (#[a-f0-9]{6})"))[1];
  const brightness = hex => hex.slice(1).match(/../g).reduce((sum, pair, i) => {
    const v = parseInt(pair, 16) / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  }, 0);
  const stops = kit.match(/linear-gradient\(([^)]+)\)/)[1].match(/#[a-f0-9]{6}/g);
  assert.equal(stops.length, 2);
  const text = [ink(kit, "--ink"), ink(kit, "--ink-mid"), ink(rule(".lab344 .kit344 > .equipped344"), "--ink-mid"),
    ink(rule(".lab344 .kit344 .summary343 > span")), ink(rule(".tray344 > span"))];
  for (const color of text) for (const bg of stops) {
    const ratio = (brightness(color) + 0.05) / (brightness(bg) + 0.05);
    assert.ok(ratio >= 4.5, color + " on " + bg + " = " + ratio);
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";

test("V34.9 · three DNA presets stay separate, invalid loads are atomic and only new runs change", () => {
  const p = Q.unlockedProfile();
  const active = Q.start(0, p, 0, 291);
  assert.equal(Q.dnaPreset(p, 1, "save"), false);
  for (let index = 0; index < 3; index++) {
    p.research.loadout = [];
    assert.ok(Q.setSample(p, index, index + 1));
    assert.ok(Q.dnaPreset(p, index, "save"));
  }
  assert.equal(Q.dnaPreset(p, 3, "save"), false);
  const migrated = JSON.parse(JSON.stringify(p));
  Q.restoreResearch(migrated);
  assert.deepEqual(migrated.dnaSets, p.dnaSets);
  for (let i = 0; i < 3; i++) {
    assert.ok(Q.dnaPreset(migrated, i, "load"));
    assert.deepEqual(migrated.research.loadout, [{ id: i, level: i + 1 }]);
    assert.ok(Q.setSample(migrated, i, 0));
    assert.equal(migrated.dnaSets[i].length, 1);
  }
  assert.ok(Q.dnaPreset(p, 0, "load"));
  assert.ok(Q.dnaPreset(p, 0, "delete"));
  assert.deepEqual(active.v.body, []);
  assert.deepEqual(Q.start(0, p, 0, 291).v.body, [Q.organFor(0)]);
  assert.deepEqual(Q.start(4, p, 0, 291).v.body, []);
  assert.equal(Q.dnaPreset(p, 0, "load"), false);
  const before = structuredClone(p.research);
  for (const set of [
    [
      { id: 0, level: 3 },
      { id: 1, level: 3 },
    ],
    [
      { id: 1, level: 1 },
      { id: 1, level: 1 },
    ],
    [{ id: 1, level: 1 }, null],
    [{ id: 63, level: 1 }],
  ]) {
    p.dnaSets[1] = set;
    assert.equal(Q.dnaPreset(p, 1, "load"), false);
    assert.deepEqual(p.research, before);
    Q.restoreResearch(p);
    assert.equal(p.dnaSets[1], null);
    assert.deepEqual(p.research, before);
  }
});

test("V34.9 · all 61 DNA profiles can be found by species, organ and zone together", () => {
  for (const [id, name] of Q.names.entries()) {
    const search = [name, Q.organs[Q.organFor(id)], Q.zones[Q.speciesZone(id)]].join("  ");
    assert.ok(Q.findSpecies(search).includes(id));
  }
  assert.deepEqual(Q.findSpecies("xyz-no-dna"), []);
});

test("V34.12 · guard changes are limited to five primary paths in high difficulties", () => {
  const base = [6, 0, -2, 5, 0, 0, 0, 0, 0, 0, 0, 5];
  for (const [index] of Q.modes.entries())
    for (let level = 0; level <= 5; level++) {
      const hard = index === 5 || (index === 0 && level >= 4);
      for (let path = 0; path < 12; path++) {
        const delta = [2, 2, -2, 1, 0, 0, 0, 0, 3, 0, 0, 0][path];
        assert.equal(Q.hardGuard(index, level, path), hard ? base[path] + delta : 0);
      }
    }
});

test("V34.12 · checkpoint round-trips across seven modes and all starter paths", () => {
  for (const [mode] of Q.modes.entries())
    for (const path of Q.starters) {
      const r = Q.start(mode, Q.profile(), path, 25, "2026-12-22");
      const first = Q.migrate(JSON.parse(JSON.stringify(r)));
      assert.ok(first);
      const second = Q.migrate(JSON.parse(JSON.stringify(first)));
      assert.ok(second);
      assert.equal(second.mode, mode);
      assert.equal(second.primary, first.primary);
      assert.equal(second.seed, r.seed);
      assert.equal(second.hp, r.hp);
      assert.equal(second.screen, "battle");
      assert.deepEqual(
        second.enemies.map((e) => [e.id, e.hp]),
        r.enemies.map((e) => [e.id, e.hp]),
      );
      const next = structuredClone(first);
      Q.act(next, -1);
      Q.act(second, -1);
      assert.deepEqual(JSON.parse(JSON.stringify(second)), JSON.parse(JSON.stringify(next)));
    }
});

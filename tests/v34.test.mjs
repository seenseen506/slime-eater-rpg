import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
const run = (mode = 0) => Q.start(mode, Q.profile(), 11, 751, "2026-12-27");
const roundtrip = (v) => JSON.parse(JSON.stringify(v));
const zero = { essence: 0, crystals: 0, research: 0 };

test("V34 · full unlock is independent, daily uses standard stats and records are genuine", () => {
  const p = Q.unlockedProfile(),
    other = Q.profile();
  for (const [field, count] of Object.entries({
    seen: 61,
    essence: 61,
    forms: 36,
    recipes: Q.feastRecipes.length,
    items: Q.relics.length,
    achievements: Q.achievements.length,
    endings: Q.finales.length,
    medals: Q.challenges.length,
  })) {
    assert.deepEqual(
      p[field],
      Array.from({ length: count }, (_, i) => i),
    );
    assert.deepEqual(other[field], []);
  }
  assert.equal(p.runs, 0);
  assert.equal(p.best, 0);
  assert.equal(p.wins.some(Boolean), false);
  assert.equal(p.archive.length, 0);
  assert.equal(p.ascUnlocked, 5);
  assert.equal(p.legacy.kit.nodes.length + p.pts, 80);
  assert.deepEqual(Q.start(4, p, 11, 751, "2026-12-27").talents, run(4).talents);
  assert.equal(Q.refundOrigin(p), 72);
  assert.equal(p.pts,80);
  assert.equal(Q.unlockedProfile().legacy.kit.nodes.length, 72);
  assert.equal(other.pts, 0);
});

test("V34 · old wallet and mid-run data migrate without changing the journal", () => {
  const p = Q.profile(),
    r = run();
  delete p.wallet;
  p.essence = [1, 4];
  p.forms = [3, 5];
  p.best = 456;
  p.xp = 1234;
  Q.restoreArchive(p);
  assert.deepEqual(p.wallet, zero);
  assert.deepEqual(p.essence, [1, 4]);
  assert.deepEqual(p.forms, [3, 5]);
  assert.equal(p.best, 456);
  assert.equal(p.xp, 1234);
  r.floor = 24;
  r.screen = "map";
  delete r.v.bossKills;
  delete r.v.badges;
  delete r.v.settled;
  const restored = Q.migrate(roundtrip(r));
  assert.equal(restored.v.bossKills, 2);
  assert.deepEqual(restored.v.badges, []);
  assert.equal(Q.migrate(roundtrip(restored)).v.bossKills, 2);
  p.wallet = { crystals: 4, essence: -1, research: "99" };
  Q.restoreArchive(p);
  assert.deepEqual(p.wallet, { essence: 0, research: 0, crystals: 4 });
});

test("V34 · credit a defeat exactly once, retaining badges across reloads", () => {
  const p = Q.profile(),
    r = run(),
    before = structuredClone(r);
  r.enemies[0].hp = 1;
  Q.eat(r);
  Q.track(p, r, before);
  assert.equal(r.screen, "reward");
  assert.deepEqual(p.wallet, zero);
  assert.ok(r.v.badges.includes(0));
  const last = Q.migrate(roundtrip(r)),
    lost = structuredClone(last);
  lost.floor = 3;
  lost.screen = "loss";
  lost.v.dna[0] = 1;
  Q.track(p, lost, last);
  assert.deepEqual(p.wallet, {
    essence: 15,
    crystals: lost.v.badges.length,
    research: 2 + 3 * lost.v.dna.filter(Boolean).length,
  });
  assert.deepEqual(p.archive[0].gains, p.wallet);
  const paid = roundtrip(p);
  Q.track(p, lost, last);
  assert.deepEqual(roundtrip(p), paid);
  const next = run();
  next.floor = 10;
  next.screen = "loss";
  Q.track(p, next, null);
  assert.equal(p.wallet.essence, 75);
  assert.equal(p.wallet.crystals, paid.wallet.crystals);
  assert.equal(p.archive[1].gains.essence, 15);
});
test("V34 · boss victories, challenge and the secret route have distinct rewards", () => {
  const rush = run(3);
  rush.enemies[0].hp = 1;
  Q.eat(rush);
  assert.equal(rush.v.bossKills, 1);
  assert.deepEqual(Q.earnings(rush), zero);
  for (const [mode, floor, screen, last, bosses, essence, crystals] of [
    [0, 30, "loss", 29, 3, 180, 3],
    [0, 60, "clear", 35, 6, 450, 8],
    [5, 60, "clear", 35, 6, 700, 12],
    [0, 60, "clear", 60, 6, 650, 13],
    [6, 12, "clear", 35, 6, 87, 7],
    [1, 80, "loss", 5, 7, 480, 7],
  ]) {
    const r = run(mode);
    Object.assign(r, { floor, screen, last });
    r.v.bossKills = bosses;
    assert.deepEqual(Q.earnings(r), { essence, crystals, research: 0 });
  }
});
test("V34 · practice never settles a reward or writes a result", () => {
  const p = Q.profile(),
    r = run();
  r.v.practice = true;
  r.screen = "clear";
  r.floor = 60;
  r.eaten = 12;
  Q.track(p, r, null);
  assert.deepEqual(p, Q.profile());
  assert.deepEqual(Q.earnings(r), zero);
});

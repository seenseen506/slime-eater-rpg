import { test } from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
import { adaptiveResolution } from "../app/resolution.ts";

function start(path = 0, seed = 0) {
  return Q.start(0, Q.profile(), path, seed, "2026-12-22");
}
function encounter(path, enemy, kind = "elite") {
  const r = start(path);
  r.screen = "map";
  r.floor = 10 * (Math.floor(enemy / 6) + 1);
  if (enemy === 60) {
    r.floor = 60;
    r.v.seals = 2;
  }
  Q.enter(r, { lane: enemy === 60 ? 2 : 1, kind, enemy });
  return r;
}
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));

test("V24 has two or more sources per organ and all 61 gold cards match their previews", () => {
  assert.equal(Q.organs[Q.organFor(0)], "เขี้ยวหมาป่า");
  assert.equal(Q.organs[Q.organFor(1)], "ต่อมแมงมุม");
  assert.equal(Q.organs[Q.organFor(2)], "กระดอง");
  assert.equal(Q.organs[Q.organFor(35)], "หนวดไฮดรา");
  for (const k of Q.organs.keys()) assert.equal(Q.organSources(start(), k).length, k === 29 ? 3 : 2);
  for (const id of Q.names.keys()) {
    const r = encounter(0, id, Q.boss(id) ? "boss" : "elite");
    const k = Q.organFor(id, r);
    assert.ok(Q.organSources(r, k).includes(Q.names[id]));
    r.enemies[0].hp = 1;
    Q.eat(r);
    const saved = reload(r);
    Q.reward(saved, 2);
    assert.deepEqual(saved.v.body, [k]);
    assert.equal(saved.v.dna[k], 1);
    Q.reward(saved, 2);
    assert.equal(saved.v.dna[k], 1);
  }
});

test("pre-V24 loot survives repeat migration, a saved offer and subsequent encounters", () => {
  const r = encounter(11, 0);
  delete r.dropVersion;
  r.v.dna[2] = 3;
  r.v.body = [2];
  r.enemies[0].hp = 1;
  Q.eat(r);
  const n = reload(reload(r));
  assert.equal(Q.organFor(0, n), 0);
  Q.reward(n, 2);
  assert.deepEqual(n.v.body, [2, 0]);
  assert.equal(n.v.dna[2], 3);
  Q.enter(n, { kind: "elite", lane: 0, enemy: 1 });
  n.enemies[0].hp = 1;
  Q.eat(n);
  Q.reward(n, 2);
  assert.deepEqual(n.v.body, [2, 0, 1]);
  assert.equal(Q.organFor(1, start()), 6);
});

test("duplicate DNA +2 across Lv.4 reports both the level and exact excess", () => {
  const r = encounter(11, 0, "trial");
  r.v.mods.push(34);
  r.v.dna[1] = 3;
  r.turn = 6;
  r.enemies[0].hp = 1;
  Q.eat(r);
  assert.deepEqual(Q.organGain(r, 1), { before: 3, after: 4, dust: 1 });
  Q.reward(r, 2);
  assert.equal(r.v.dna[1], 4);
  assert.equal(r.v.dust, 1);
  assert.deepEqual(Q.organGain(r, 1), { before: 4, after: 4, dust: 2 });
});

test("map preview uses no RNG, covers random elites, and swarm elements match both spawns", () => {
  for (let seed = 0; seed < 80; seed++) {
    const r = Q.start(5, Q.profile(), 8, seed, "2026-12-22", 5);
    r.screen = "map";
    r.floor = 4 + 10 * (seed % 6);
    const node = { kind: "fight", lane: 1, enemy: Q.zone(r) * 6 + (seed % 5) };
    const before = structuredClone(r);
    const kind = Q.previewRoom(r, node);
    assert.deepEqual(r, before);
    Q.enter(r, node);
    assert.equal(r.room, kind);
    if (kind === "elite") assert.equal(r.v.fusionCd, 0);
    Q.enter(before, { ...node, kind: "swarm" });
    assert.equal(before.enemies[1].id, Q.swarmCompanion(before, node.enemy));
    assert.ok(before.enemies.every((e) => !Q.boss(e.id) && Q.DNA(e.id) === e.element));
  }
});

test("two devours use the final essence and count only the next two encounters across saves", () => {
  let r = encounter(0, 1, "swarm");
  for (const foe of r.enemies) foe.hp = 1;
  const [first, last] = r.enemies;
  Q.eat(r);
  assert.equal(r.v.feast.id, first.id);
  r = reload(r);
  assert.equal(r.enemies.length, 1);
  Q.eat(r);
  assert.equal(r.v.feast.id, last.id);
  assert.equal(r.v.feast.rooms, 2);
  Q.reward(r, 2);
  Q.enter(r, { kind: "camp", lane: 2, enemy: 0 });
  assert.equal(r.v.feast.rooms, 2);
  for (const rooms of [1, 0, -1]) {
    Q.advance(r);
    Q.enter(r, { kind: "fight", lane: 1, enemy: 0 });
    r = reload(r);
    assert.equal(r.v.feastActive, rooms < 0 ? -1 : last.element);
    assert.equal(r.v.feast?.rooms ?? 0, Math.max(0, rooms));
    r.enemies[0].hp = 1;
    Q.act(r, -1);
    Q.reward(r, 1);
  }
});

test("changing primary path keeps the seed, the visible route and the next ten floors", () => {
  const r = start(11, 908);
  r.screen = "map";
  r.floor = 17;
  r.rank[5] = 1;
  const map = () => Array.from({ length: 11 }, (_, i) => Q.routes(r, i));
  const before = map();
  Q.switchPath(r, 5);
  assert.equal(r.primary, 5);
  assert.equal(r.worldSeed, 908);
  assert.deepEqual(map(), before);
});

test("net sustain matches the actual cap and healing weather", () => {
  for (const [seed, hp, mp] of [
    [0, 1, 5],
    [3, 1, 5],
    [3, 129, 16],
    [4, 130, 18],
  ]) {
    const r = start(0, seed);
    r.screen = "reward";
    Object.assign(r, { hp, mp });
    const expected = Q.sustainGains(r);
    assert.equal(expected.hp, Math.min(130 - hp, seed === 3 ? 50 : 37));
    Q.reward(r, 0);
    assert.deepEqual([r.hp - hp, r.mp - mp], [expected.hp, expected.mp]);
  }
});

test("boss preview separates automatic HP growth from the healing card in all six modes", () => {
  for (const mode of Q.modes.keys()) {
    for (const floor of [10, 60]) {
      const r = encounter(0, 5, "boss");
      Object.assign(r, { mode, floor, worldSeed: 3, hp: 34, mp: 4, screen: "reward" });
      const preview = Q.sustainPreview(r);
      const common = structuredClone(r);
      Q.reward(common, 1);
      Q.reward(r, 0);
      assert.equal(r.hp, preview.after);
      assert.equal(r.hp - common.hp, preview.hp);
      assert.equal(r.mp - common.mp, preview.mp);
    }
  }
});

test("unspent mana is returned at the end of the encounter, not between swarm targets", () => {
  for (const p of [3, 10])
    for (const discount of [false, true]) {
      const r = encounter(p, 0, "swarm");
      if (discount) r.v.mods.push(31);
      r.mp = 4;
      r.v.mix = p === 3 ? "00" : "000";
      Q.prepare(r, 0);
      for (const enemy of r.enemies) enemy.hp = 1;
      Q.eat(r);
      assert.equal(r.mp, 4 - Q.formulaCost(r));
      assert.ok(r.v.used);
      Q.eat(r);
      assert.equal(r.screen, "reward");
      assert.equal(r.mp, 4 + Math.ceil(r.cap * 0.55));
      assert.equal(r.v.used, false);
      assert.equal(r.v.special, "");
    }
});

test("formula charges are spent on killing blows but refunded on a free Fusion kill", () => {
  for (const p of [3, 10]) {
    const r = start(p);
    r.enemies[0].hp = 1;
    r.mp = 3;
    r.v.mix = p === 3 ? "00" : "000";
    const free = structuredClone(r);
    Q.prepare(r, 0);
    const c = structuredClone(r);
    Q.act(r, -1);
    assert.equal(r.screen, "reward");
    assert.equal(r.mp, 3 - Q.formulaCost(r) + 3 + Math.ceil(r.cap * 0.55));
    free.rank[2] = c.rank[2] = 1;
    free.v.fusionCd = c.v.fusionCd = 0;
    Q.castFusion(free);
    assert.ok(Q.canCastFusion(c));
    Q.castFusion(c);
    assert.equal(c.screen, "reward");
    assert.equal(c.mp, free.mp);
    assert.equal(c.v.used, false);
  }
});

test("zero damage guard cannot spend the echo relic charge", () => {
  const r = start();
  r.relics = [33];
  Q.act(r, -2);
  Q.trigger(r, 33);
  assert.equal(r.v.played, false);
  Q.act(r, -1);
  assert.equal(Q.artifactReady(r, 33), true);
});

test("scorpion warns about exactly one slot, survives reload and respects defense", () => {
  const r = encounter(0, 23, "boss");
  const e = r.enemies[0];
  Object.assign(e, { hp: Math.floor(e.max * 0.45), phase: 2, phaseTurn: 1, atk: 0 });
  r.turn = 2;
  assert.equal(Q.scorpionTarget(r), undefined);
  r.turn++;
  assert.equal(Q.scorpionTarget(r), 0);
  const guard = reload(r);
  Q.act(r, -1);
  assert.equal(r.cd[0], 2);
  assert.equal(Q.scorpionTarget(r), undefined);
  Q.act(guard, -2);
  assert.ok(!guard.cd[0]);
  assert.equal(guard.turn, 4);
});

test("garden gives early yield, grows every turn, keeps five beds and guards on harvest", () => {
  const r = start(7);
  r.enemies[0].atk = 0;
  r.enemies[0].hp = r.enemies[0].max = 10000;
  r.hp = 40;
  Q.act(r, -1);
  assert.equal(r.hp, 41);
  assert.equal(Q.canPrepare(r, 1), false);
  Q.act(r, -1);
  Q.act(r, -1);
  assert.equal(r.hp, 45);
  Q.prepare(r, 1);
  Q.act(r, -1);
  assert.equal(r.hp, 51);
  assert.equal(r.guard, 1);
  for (let i = 0; i < 9; i++) {
    Q.advance(r);
    Q.enter(r, { lane: 1, enemy: 0, kind: "fight" });
  }
  assert.equal(r.v.garden.length, 5);
  r.v.garden.push({ kind: 0, age: 1 });
  assert.equal(reload(r).v.garden.length, 5);
});

test("fire and army guard scale with power, are capped, and do not amplify a secondary army", () => {
  const r = start(0);
  assert.equal(Q.furnaceGuard(r, true), 12);
  r.power = 500;
  assert.equal(Q.furnaceGuard(r, true), 38);
  assert.equal(Q.furnaceGuard(r, false), 28);
  assert.equal(Q.ignitionGuard(r, 6), 16);
  const a = start(8);
  a.power = 500;
  a.v.army[0].level = 4;
  assert.equal(Q.formationGuard(a), 12);
  a.v.order = 1;
  assert.equal(Q.formationGuard(a), 16);
  a.primary = 3;
  assert.equal(Q.formationGuard(a), 0);
});

test("alchemy, blood and shadow gain guard only when spending their resources", () => {
  for (const [path, expected] of [
    [3, 10],
    [4, 10],
    [9, 18],
  ]) {
    const r = start(path);
    Object.assign(r, { power: 40, guard: 0, hp: 50 });
    Object.assign(r.v, { mix: "00", blood: 20, copies: [36, 36, 36] });
    Object.assign(r.enemies[0], { atk: 0, hp: 5000, max: 5000 });
    const idle = structuredClone(r);
    Q.prepare(r, 0);
    Q.act(r, -1);
    Q.act(idle, -1);
    assert.equal(idle.v.history.guard, 0);
    assert.equal(r.v.history.guard, expected);
    if (path === 4) assert.equal(r.hp, 70);
    if (path === 9) assert.equal(idle.enemies[0].hp - r.enemies[0].hp, 3 * Math.round(60 * 0.4));
  }
});

test("shield rewards the correct read and keeps 82 percent of unspent guard", () => {
  const r = start(5);
  r.enemies[0].atk = 10;
  r.guard = 56;
  const miss = structuredClone(r);
  Q.prepare(r, 0);
  Q.prepare(miss, 1);
  Q.act(r, -1);
  Q.act(miss, -1);
  assert.equal(r.guard, 41);
  assert.equal(miss.guard, Math.floor(46 * 0.82));
});

test("dynamic resolution ignores pauses, lowers on sustained load and recovers gradually", () => {
  const res = adaptiveResolution();
  const sample = (n, ms) => {
    for (let i = 0; i < n; i++) res.sample(ms);
  };
  sample(39, 60);
  res.sample(5000);
  assert.equal(res.ratio, 1.3);
  sample(40, 60);
  assert.equal(res.ratio, 1);
  sample(80, 70);
  assert.equal(res.ratio, 0.82);
  sample(120, 34);
  assert.equal(res.ratio, 1);
  sample(120, 34);
  assert.equal(res.ratio, 1.3);
});

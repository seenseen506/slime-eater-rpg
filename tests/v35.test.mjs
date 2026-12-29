import { test } from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";

function setup(p = 0) {
  const r = Q.start(0, Q.profile(), p, 101);
  const e = r.enemies[0];
  e.hp = e.max = 3000;
  e.atk = 5;
  return { r, e };
}
test("V35 · pressure, one skipped response, freeze overlap, vulnerability and two recovery turns", () => {
  const { r, e } = setup();
  const base = Q.previewStrike(r, -1).damage;
  e.pressure = 29;
  e.stun = 1;
  r.guard = 0;
  const hp = r.hp;
  assert.ok(Q.impactPlan(r, -1).breaks);
  Q.act(r, -1);
  assert.equal(r.hp, hp);
  assert.equal(e.stun, 0);
  assert.equal(e.pressure, 0);
  assert.equal(e.safeThrough, 3);
  assert.ok(e.exposed);
  assert.equal(Q.previewStrike(r, -1).damage, Math.round(base * 1.35));
  for (let i = 0; i < 2; i++) {
    assert.equal(Q.impactPlan(r, -1).gain, 0);
    Q.act(r, -1);
    assert.ok(!e.exposed);
  }
  assert.equal(Q.impactPlan(r, -1).gain, 5);
});
test("V35 · five counters read intents without advancing a turn, consuming RNG or double rewarding", () => {
  for (const [type, s, label] of [
    [1, -2, "รับชาร์จ"],
    [2, -3, "เจาะเกราะ"],
    [7, -1, "จับทาง"],
    [5, 3, "ตัดกำลัง"],
  ]) {
    const { r, e } = setup();
    r.turn = 2;
    e.plan = { turn: 2, type };
    r.charge = 100;
    const snapshot = structuredClone(r);
    const plan = Q.impactPlan(r, s);
    assert.equal(plan.counter, label);
    assert.deepEqual(r, snapshot);
    r.v.artifact = 36;
    Q.act(r, s);
    assert.equal(r.turn, 2);
    assert.equal(e.counterAt, 2);
    assert.equal(Q.impactPlan(r, s).counter, "");
    assert.equal(e.pressure, plan.breaks ? 0 : plan.gain);
  }
  const r = Q.practice(0, 0, 2);
  r.mode = 5;
  r.turn = r.enemies[0].phaseTurn + 3;
  assert.equal(Q.impactPlan(r, -1).counter, "ตีสวน");
  assert.equal(Q.impactPlan(r, -2).counter, "");
});
test("V35 · each of the 12 paths can earn its trait bonus", () => {
  for (let p = 0; p < 12; p++) {
    const { r, e } = setup(p);
    e.element = Q.weak.findIndex((t) => t !== p);
    e.burn = 1;
    e.cold = 2;
    e.venom = 4;
    e.bleed = 1;
    e.mark = 1;
    r.hp = Math.floor(r.max / 2);
    r.pet = 2;
    r.v.hidden = true;
    r.v.rush = p === 2;
    r.v.garden = [{ age: 3, kind: 0 }];
    e.plan = { type: p === 5 ? 1 : 3, turn: 1 };
    const s = p === 0 ? 3 : p === 5 ? -2 : p * 4;
    assert.equal(Q.impactPlan(r, s).gain, p === 0 || p === 5 ? 18 : 11, Q.titles[p]);
  }
});
test("V35 · 61 enemy roles, adaptive ally protection, stable save and forecast", () => {
  assert.equal(Q.roleIds.length, Q.names.length);
  assert.equal(new Set(Q.roleIds).size, 8);
  for (const i of Q.roleIds) assert.ok(Q.roleNames[i] && Q.roleTips[i]);
  const { r, e } = setup();
  e.id = 2;
  r.turn = 5;
  const ally = { ...e, id: 0 };
  r.enemies.push(ally);
  Q.act(r, -2);
  assert.equal(r.turn, 6);
  assert.equal(Q.intent(r, e).label, "ป้องกันเพื่อน");
  const restored = Q.migrate(JSON.parse(JSON.stringify(r)));
  assert.deepEqual(Q.intent(restored, restored.enemies[0]), Q.intent(r, e));
  Q.act(r, -2);
  Q.act(restored, -2);
  assert.ok(ally.shield > 0);
  assert.deepEqual(r.enemies, restored.enemies);
});
test("V35 · all six terrain powers share the preparation action and are once per fight", () => {
  const verify = [
    (r) => r.hp > 12,
    (r, e) => e.cold === 2 && r.guard >= 6,
    (r, e) => e.burn === 2 && e.pressure === 5,
    (r, e) => e.shield === 5 && r.guard >= 10,
    (r) => !r.poison && r.mp === 4,
    (r, e) => r.charge === 15 && e.pressure === 10,
  ];
  verify.forEach((check, z) => {
    const { r, e } = setup();
    r.floor = 1 + 10 * z;
    r.hp = 12;
    r.mp = 0;
    r.poison = 2;
    r.charge = 0;
    e.shield = 10;
    r.v.used = true;
    assert.equal(Q.useTerrain(r), false);
    r.v.used = false;
    assert.ok(Q.useTerrain(r));
    assert.ok(r.v.used && check(r, e), Q.zones[z]);
    assert.equal(r.turn, 1);
    r.v.used = false;
    assert.equal(Q.useTerrain(Q.migrate(structuredClone(r))), false);
    r.screen = "map";
    Q.enter(r, { kind: "fight", enemy: 6 * z, lane: 0 });
    assert.equal(r.usedTerrain, false);
  });
  const { r } = setup();
  assert.equal(Q.useTerrain(r), false);
  assert.ok(!r.v.used && !r.usedTerrain);
});
test("V35 · fusion can break without ending the turn, no duplicate pressure on the breaking target", () => {
  const { r, e } = setup();
  r.rank[2] = 1;
  r.v.fusionCd = 0;
  e.pressure = 10;
  assert.ok(Q.canCastFusion(r));
  Q.castFusion(r);
  assert.equal(r.turn, 1);
  assert.ok(e.broken);
  assert.equal(Q.intent(r, e).type, 12);
  assert.equal(Q.impactPlan(r, 3).gain, 0);
  const restored = Q.migrate(JSON.parse(JSON.stringify(r)));
  assert.ok(restored.enemies[0].broken);
  Q.act(restored, -1);
  assert.ok(!restored.enemies[0].exposed);
  assert.equal(restored.enemies[0].safeThrough, 3);
});
test("V35 · duplicate species keep separate pressure, evasion, rush and weak target", () => {
  const { r, e } = setup(2);
  r.turn = 2;
  r.v.rush = true;
  e.plan = { turn: 2, type: 7 };
  r.enemies.push({ ...e, plan: { turn: 2, type: 2 }, element: Q.weak.indexOf(2) });
  assert.equal(Q.impactPlan(r, 8).gain, 0);
  r.target = 1;
  const plan = Q.impactPlan(r, 8);
  assert.equal(plan.gain, 15);
  Q.act(r, 8);
  assert.equal(r.enemies[1].pressure, plan.gain);
  assert.ok(!e.pressure);
  assert.equal(r.turn, 2);
});
test("V35 · six boss encounters and phase-specific openings", () => {
  for (let z = 0; z < 6; z++) {
    const r = Q.practice(0, z, 2),
      e = r.enemies[0];
    assert.equal(Q.breakCap(e), 100);
    if ([0, 2, 5].includes(z)) {
      assert.ok(r.enemies[1].role);
      r.target = 1;
      r.enemies[1].hp = 1;
      Q.act(r, -1);
      assert.equal(e.pressure, 15);
    } else {
      if (z === 1) e.landing = r.turn;
      if (z === 3) r.turn = 3;
      if (z === 4) r.turn = e.phaseTurn + 1;
      assert.ok(Q.impactPlan(r, z === 1 ? -1 : -2).window, Q.zones[z]);
    }
  }
});
test("V35 · existing checkpoints migrate, invalid transient fields are discarded and future saves are rejected", () => {
  const { r, e } = setup();
  delete r.rulesVersion;
  delete r.usedTerrain;
  Object.assign(e, {
    safeThrough: 1000,
    pressure: -4,
    plan: { turn: 1, type: 88 },
    broken: "yes",
    counterAt: 90,
  });
  Q.migrate(r);
  assert.equal(r.rulesVersion, 35);
  assert.equal(e.pressure, 0);
  assert.ok(!e.plan && !e.broken && !e.counterAt && !e.safeThrough && !r.usedTerrain);
  assert.throws(() => Q.migrate({ ...r, rulesVersion: 36 }), /Newer/);
});

test("V35 · eight AI choices occur at a turn boundary and survive inspection", () => {
  for (const [role, id] of [0, 2, 3, 1, 4, 22, 14, 6].entries()) {
    const { r, e } = setup();
    assert.equal(Q.roleIds[id], role);
    e.id = id;
    e.atk = 0;
    r.turn = [3, 5, 4, 2, 3, 5, 5, 5][role];
    if (role === 0) r.hp = 20;
    if (role === 1 || role === 2) r.enemies.push({ ...e, id: 0, hp: 100 });
    if (role === 4) r.guard = 0;
    if (role === 6) e.hp = 100;
    Q.act(r, role === 7 ? 0 : -1);
    assert.deepEqual(e.plan, { turn: r.turn, type: [1, 2, 3, 6, 1, 5, 1, 7][role] }, Q.roleNames[role]);
    const before = Q.intent(r, e);
    r.hp = r.max;
    r.mp = 0;
    r.guard = 100;
    assert.equal(Q.intent(r, e).type, before.type);
  }
});

test("V35 · a terrain action never pays back unspent formula MP on devour", () => {
  for (const p of [3, 10]) {
    const { r, e } = setup(p);
    r.hp = 58;
    r.mp = 1;
    e.hp = 1;
    const noField = structuredClone(r);
    assert.ok(Q.useTerrain(r));
    Q.eat(r);
    Q.eat(noField);
    assert.notEqual(r.screen, "battle");
    assert.equal(r.mp, noField.mp);
  }
});

test("V35 · interrupting the scorpion suppresses the web instead of locking a skill after a skip", () => {
  const r = Q.practice(0, 3, 2);
  r.turn = 3;
  const web = Q.scorpionTarget(r);
  assert.notEqual(web, undefined);
  r.enemies[0].pressure = 99;
  Q.act(r, -1);
  assert.ok(!r.cd[web]);
  assert.equal(r.enemies[0].safeThrough, 5);
});

import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
import { existsSync } from "node:fs";
const start = (mode = 0, code = 0) => Q.start(mode, Q.profile(), 0, 122, "2026-12-27", 0, 0, code);
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function map(mode, floor, seals = 0) {
  const r = start(mode);
  Object.assign(r, { screen: "map", floor, enemies: [], lane: 1 });
  r.v.seals = seals;
  return reload(r);
}
function win(r, eat) {
  for (let j = 0; j < 6 && r.screen === "battle"; j++) {
    for (const e of r.enemies) {
      e.hp = 1;
      e.shield = 0;
    }
    if (eat) Q.eat(r);
    else Q.act(r, -1);
  }
  assert.equal(r.screen, "reward");
  const old = structuredClone(r);
  Q.reward(r, 0);
  return old;
}
test("V31 two secret wins unlock a real choice only on the last floor", () => {
  const r = map(0, 9);
  for (const floor of [9, 19]) {
    r.floor = floor;
    r.v.keyFloor = floor;
    const n = Q.routes(r).find((n) => Q.secretBoss(n.enemy));
    assert.ok(n);
    Q.enter(r, n);
    win(r, true);
    assert.equal(r.v.seals, Math.ceil(floor / 10));
  }
  r.floor = 60;
  assert.deepEqual(
    Q.routes(reload(r)).map((n) => n.enemy),
    [35, 60],
  );
  for (const x of [map(0, 60, 1), map(1, 60, 2), map(5, 50, 2)]) {
    assert.ok(!Q.routes(x).some((n) => n.enemy === 60));
    Q.enter(x, { kind: "boss", enemy: 60, lane: 2 });
    assert.equal(x.screen, "map");
  }
});
test("V31 eclipse shield is countered by guarding against the phase charge", () => {
  const r = map(5, 60, 2);
  Q.enter(r, Q.routes(r)[1]);
  const e = r.enemies[0];
  assert.equal(e.id, 60);
  r.hp = r.max = 5000;
  for (const fraction of [0.46, 0.24]) {
    e.hp = Math.floor(e.max * fraction);
    Q.act(r, -2);
    assert.equal(e.phase, fraction > 0.28 ? 2 : 3);
    assert.equal(Q.intent(r, e).type, 1);
    assert.ok(e.shield > 0);
    Q.act(r, -2);
    assert.equal(e.shield, 0);
  }
});
test("V31 finish, reload reward, unlock each story & talent once, keep a snapshot", () => {
  const p = Q.profile();
  for (let i = 0; i < 4; i++) {
    let r = map(0, 60, 2);
    if (i === 1) r.v.friends = [1, 2];
    Q.enter(r, Q.routes(r)[+(i > 1)]);
    const old = win(r, i === 3);
    r = reload(old);
    Q.reward(r, 0);
    assert.equal(r.screen, "clear");
    assert.equal(Q.finaleId(r), i);
    Q.track(p, r, old);
    assert.equal(p.archive[0].finale, i);
    assert.ok(existsSync(new URL("../public/finale/ending" + i + ".png", import.meta.url)));
    const copy = structuredClone(p);
    Q.track(p, r, r);
    Q.awardAchievements(p);
    assert.deepEqual(p, copy);
    assert.ok(p.achievements.includes(11 + i));
  }
  assert.deepEqual(p.endings, [0, 1, 2, 3]);
});
test("V31 Endless laws change on entry, persist across reload and repeat on floor 61", () => {
  for (const [i, rule] of Q.tides.entries()) {
    const r = map(1, i * 10 + 1);
    assert.equal(Q.tideAt(r, r.floor + 9), i);
    assert.equal(Q.tideAt(r, r.floor + 10), (i + 1) % 6);
    r.charge = 100;
    Q.enter(
      r,
      Q.routes(r).find((n) => n.lane === 1),
    );
    assert.deepEqual(Q.ruleText(reload(r)), rule);
    const e = r.enemies[0];
    assert.ok(
      [
        e.shield > 0,
        r.guard >= 14 && r.mp < r.cap,
        e.burn >= 2,
        r.combo === 2,
        r.poison >= 3 && e.venom >= 3,
        r.charge === 70,
      ][i],
    );
    if (i === 4) {
      Q.act(r, -2);
      assert.equal(r.poison, 0);
    }
  }
  assert.equal(Q.ruleText(start()), null);
});
test("V31 Challenge restrictions apply to actions, last-turn victories still count", () => {
  const r = start(6),
    s = r.skills[0];
  Q.act(r, s);
  r.cd[s] = 0;
  assert.equal(Q.skill(r, s).reason, "สลับท่าก่อน");
  const old = structuredClone(r);
  Q.act(r, s);
  assert.deepEqual(r, old);
  Q.act(r, -2);
  assert.notEqual(Q.skill(r, s).reason, "สลับท่าก่อน");
  const a = reload(start(6, 1));
  a.enemies[0].hp = 1;
  assert.ok(!Q.canEat(a, a.enemies[0]));
  Q.eat(a);
  assert.equal(a.screen, "battle");
  const b = start(6, 2);
  b.turn = 8;
  const c = structuredClone(b);
  Q.act(b, -2);
  assert.equal(b.screen, "loss");
  assert.equal(b.prize, "หมดเวลา 8 เทิร์น");
  win(c, false);
  assert.equal(c.floor, 2);
});
test("V31 win all three 12-floor challenges, combat and route transitions, history limit and legacy slots", () => {
  const p = Q.profile();
  p.records = [10, 20, 30, 40, 50, 60];
  p.wins = [1, 2, 3, 4, 5, 6];
  delete p.medals;
  delete p.archive;
  delete p.endings;
  Q.restoreArchive(p);
  assert.deepEqual(p.records, [10, 20, 30, 40, 50, 60, 0]);
  for (let code = 0; code < 3; code++) {
    let r = start(6, code);
    for (let i = 1; i <= 12; i++) {
      assert.equal(r.floor, i);
      if (i > 1)
        Q.enter(
          r,
          Q.routes(r).find((n) => n.lane === 1),
        );
      r = reload(r);
      assert.equal(r.v.trialCode, code);
      const old = win(r, false);
      Q.track(p, r, old);
    }
    assert.equal(r.screen, "clear");
    assert.equal(p.archive[0].challenge, code);
    assert.ok(p.achievements.includes(15 + code));
  }
  assert.deepEqual(p.medals, [0, 1, 2]);
  for (let k = 0; k < 22; k++) {
    const r = start();
    r.worldSeed = k;
    r.screen = "loss";
    r.relics = [4];
    r.v.blooms[r.skills[0]] = 2;
    Q.track(p, r, null);
    r.relics.length = 0;
  }
  p.archive.unshift(null, { skills: [null] });
  Q.restoreArchive(p);
  assert.equal(p.archive.length, 20);
  assert.deepEqual(p.archive[0].relics, [4]);
  assert.equal(p.archive[0].skills[0].branch, 2);
  assert.equal(p.archive.at(-1).seed, 2);
});

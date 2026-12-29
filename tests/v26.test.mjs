import { test } from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
import { Box3 } from "three";
import { lavaVent } from "../app/expeditionArt.ts";

function room(path, id = 0) {
  const r = Q.start(0, Q.profile(), path, 751, "2026-12-22");
  r.screen = "map";
  r.floor = 10 * (1 + Math.floor(id / 6));
  Q.enter(r, { kind: Q.boss(id) ? "boss" : "fight", lane: 1, enemy: id });
  r.hp = r.max = 500;
  r.enemies = [Q.foe(r, id, r.room)];
  Object.assign(r.enemies[0], { hp: 4000, max: 4000, atk: 0, mod: -1 });
  return r;
}
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function phase(id, p = 11) {
  const r = room(p, id);
  r.enemies[0].hp = 1700;
  Q.act(r, -2);
  assert.equal(r.enemies[0].phase, 2);
  return r;
}
function charge(p) {
  const r = phase(11, p);
  r.enemies[0].atk = 20;
  assert.equal(Q.intent(r, r.enemies[0]).type, 1);
  return r;
}
test("heat and poison independently dampen a real charge", () => {
  const r = room(0);
  r.v.heat = 75;
  Q.prepare(r, 0);
  Q.act(r, -1);
  assert.ok(r.v.steam);
  const a = charge(3),
    e = a.enemies[0];
  const raw = Q.intent(a, e).amount;
  e.venom = 9;
  Q.useField(a);
  assert.equal(e.venom, 5);
  assert.equal(Q.intent(a, e).amount, Math.ceil(raw * 0.5));
  Q.act(a, -2);
  assert.equal(e.smog, 0);
});
test("ice banks and returns a charge after reload and cannot repeat in this phase", () => {
  const r = charge(1);
  r.v.ice = 4;
  Q.useField(r);
  const n = r.v.crystal;
  assert.ok(n > 0);
  Q.act(r, -2);
  const b = reload(r);
  Q.act(b, -2);
  Q.act(r, -1);
  assert.equal(r.v.crystal, 0);
  assert.ok(b.guard > r.guard);
  assert.ok(r.enemies[0].hp < b.enemies[0].hp);
  r.turn = r.enemies[0].phaseTurn + 5;
  assert.equal(Q.fieldAction(r), "");
});
test("lightning polarity branches and shield builds consecutive parries", () => {
  const a = room(2);
  a.skills = [8, 9, 10, 11];
  Q.prepare(a, 0);
  Q.act(a, 8);
  assert.ok(a.v.rush);
  const c = reload(a);
  Q.act(c, 11);
  assert.ok(c.log.some((x) => x.includes("สลับขั้ว")));
  Q.act(a, 10);
  assert.ok(a.log.some((x) => x.includes("รวมประจุ")));
  const b = room(5);
  for (let i = 1; i <= 3; i++) {
    const t = Q.intent(b, b.enemies[0]).type;
    Q.prepare(b, Math.min(2, t));
    Q.act(b, -1);
    assert.equal(b.v.parries, i % 3);
  }
});
test("blood borrows without spending HP and healing settles it", () => {
  const r = room(4);
  r.v.blood = 12;
  r.hp = 2;
  assert.ok(Q.skill(r, 16).reason);
  Q.useField(r);
  assert.equal(Q.skill(r, 16).cost, 0);
  Q.act(r, 16);
  assert.ok(r.hp > 0);
  assert.equal(r.v.debt, 0);
});
test("duel target survives serialization and has a hard deadline", () => {
  const r = room(6);
  r.v.rage = 100;
  Q.useField(r);
  const a = reload(r);
  Q.act(a, -2);
  Q.act(a, -2);
  assert.equal(a.v.fury, 0);
  assert.equal(a.v.challenge, false);
  r.enemies[0].hp = 1;
  Q.act(r, -1);
  assert.equal(r.v.fury, 4);
  assert.equal(r.v.challenge, false);
});
test("early harvest and mature seed take different routes", () => {
  const r = room(7);
  r.v.garden = [{ age: 2, kind: 0 }];
  r.hp = 100;
  Q.useField(r);
  Q.act(r, -1);
  assert.equal(r.v.garden.length, 0);
  assert.equal(r.v.savedSeed, -1);
  r.v.garden = [{ age: 3, kind: 2 }];
  Q.prepare(r, 1);
  Q.act(r, -1);
  assert.equal(r.v.savedSeed, 2);
  r.screen = "map";
  Q.enter(r, { kind: "fight", lane: 1, enemy: 0 });
  assert.deepEqual(r.v.garden[0], { kind: 2, age: 2 });
  assert.equal(r.v.savedSeed, -1);
});
test("guard order protects the rear on a charge", () => {
  const r = charge(8);
  r.v.army = [0, 1].map((kind) => ({ kind, hp: 100, max: 100, level: 1 }));
  r.pet = 2;
  r.v.order = 1;
  r.guard = 0;
  Q.act(r, -1);
  assert.equal(r.v.army[1].hp, 100);
  assert.ok(r.v.army[0].hp < 100);
});
test("shadow replay consumes its queue, sealed rune locks only the next opening", () => {
  const r = room(9);
  r.v.copies = [36, 37];
  Q.useField(r);
  Q.act(r, -1);
  assert.equal(r.v.copies.length, 0);
  assert.equal(r.log.filter((x) => x.includes("เงาย้อน")).length, 2);
  const m = room(10);
  m.v.mix = "111";
  Q.prepare(m, 0);
  Q.act(m, -1);
  Q.useField(m);
  Q.choose(m, -1);
  assert.equal(m.v.mix, "1");
  Q.choose(m, 1);
  Q.choose(m, 1);
  assert.equal(Q.formulaCost(m), 1);
  Q.prepare(m, 0);
  Q.act(m, -1);
  assert.equal(m.v.sealed, "");
});
test("a pinned organ finds both the prey and missing mutation partner", () => {
  const r = room(11);
  r.v.pinned = 0;
  const source = (k) => [Q.names.findIndex((_, i) => Q.organFor(i, r) === k)];
  assert.match(Q.huntPin(reload(r), source(0)), /เป้าล่า/);
  assert.match(Q.huntPin(r, source(1)), /คู่ที่ขาด/);
  r.v.dna[1] = 1;
  assert.equal(Q.huntPin(r, source(1)), "");
});
test("deer shows its exact root heal and dragon exposes a landing window", () => {
  const r = phase(5);
  assert.match(Q.bossSignal(r, r.enemies[0]), /320/);
  const hp = r.enemies[0].hp;
  Q.act(r, -2);
  assert.equal(r.enemies[0].hp, hp + 320);
  const b = charge(11);
  const initial = Q.skill(b, -1).damage;
  Q.act(b, -2);
  assert.ok(Q.skill(b, -1).damage > initial);
  Q.act(b, -2);
  assert.equal(Q.skill(b, -1).damage, initial);
});
test("titan vent is destructible, cannot be eaten and reduces the charge", () => {
  const r = phase(17),
    [e, v] = r.enemies;
  e.atk = 30;
  v.hp = 1;
  assert.equal(v.role, "vent");
  assert.equal(Q.canEat(r, v), false);
  const raw = Q.intent({ ...r, turn: r.turn + 1 }, e).amount;
  r.target = 1;
  Q.act(r, -1);
  assert.equal(r.enemies.length, 1);
  assert.equal(Q.intent(r, e).amount, Math.ceil(raw * 0.55));
  const mesh = lavaVent();
  mesh.animate(1);
  assert.ok(new Box3().setFromObject(mesh.root).max.y > 1);
});
test("scorpion can be dodged by spending the threatened skill, ghost can be baited", () => {
  const a = phase(23, 0);
  a.turn = 3;
  const s = Q.scorpionTarget(a);
  Q.act(a, s);
  assert.equal(a.cd[s], 0);
  const r = phase(29);
  Q.act(r, -1);
  const b = reload(r);
  r.enemies[0].atk = b.enemies[0].atk = 20;
  Q.act(r, -2);
  Q.act(b, -1);
  assert.equal(Q.intent(r, r.enemies[0]).amount, 0);
  assert.ok(Q.intent(b, b.enemies[0]).amount > 0);
});
test("hydra heads grant combat effects only, leaving carried essence alone", () => {
  const r = phase(35),
    b = reload(r);
  b.enemies[0].hp = 1000;
  Q.act(b, -2);
  for (const a of [r, b]) {
    a.target = 1;
    a.enemies[1].hp = 1;
    Q.eat(a);
    assert.equal(a.v.mealPending, false);
    assert.equal(a.v.feast, null);
  }
  assert.equal(r.roots, 3);
  assert.equal(b.enemies[0].venom, 12);
});

test("V25 mid-boss saves acquire the right head without dropping existing loot", () => {
  const r = phase(35);
  delete r.enemies[1].role;
  delete r.v.pinned;
  delete r.v.sealed;
  r.v.dna[3] = 2;
  const n = reload(r);
  assert.equal(n.enemies[1].role, "regen");
  assert.equal(n.v.pinned, -1);
  assert.equal(n.v.sealed, "");
  assert.equal(n.v.dna[3], 2);
});

test("altar text retains WCAG AA contrast on parchment, jackpot and curse cards", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync(new URL("../app/pixel.css", import.meta.url), "utf8").split("/* V26")[1];
  const colors = (kind) =>
    [...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)]
      .filter((m) => m[1].includes(".altar9 button"))
      .map((m) => m[2].match(new RegExp("(?:^|\\s)" + kind + ": (#[a-f0-9]{6}) !important"))?.[1])
      .filter(Boolean);
  function l(c) {
    return c
      .slice(1)
      .match(/../g)
      .reduce((sum, h, i) => {
        const x = parseInt(h, 16) / 255;
        return sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
      }, 0);
  }
  const surfaces = colors("background"),
    inks = colors("color");
  assert.equal(surfaces.length, 3);
  assert.ok(inks.length >= 4);
  for (const paper of surfaces)
    for (const ink of inks) assert.ok((l(paper) + 0.05) / (l(ink) + 0.05) >= 4.5, paper + " " + ink);
  assert.match(css, /overflow-y: auto/);
  assert.match(css, /auto-fit/);
});

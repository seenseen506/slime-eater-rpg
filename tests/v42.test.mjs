import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as Q from "../app/quest.ts";
import { buildsEN42 } from "../app/i18n.ts";

const run = (p, b = 0, asc = 0) => Q.start(0, Q.profile(), p, 14326, "2026-12-22", asc, -1, 0, b);
function arena(p, b = 0, asc = 0) {
  const r = run(p, b, asc);
  Object.assign(r.enemies[0], { hp: 5000, max: 5000, atk: 0, mod: -1 });
  r.hp = r.max = 600;
  return r;
}
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
function arm(r, c) {
  const a = Q.options42(r).find((a) => a.code === c);
  assert.ok(a?.ready, c);
  Q.prepare42(r, c);
  assert.equal(r.v.echo42.queued, c);
  assert.ok(!Q.canPrepare(r, 0));
  assert.ok(Q.options42(r).every((z) => !z.ready));
}
test("V42 · 12 crests and 36 selectable branches survive saves and lock during a fight", () => {
  const art = new Set(),
    labels = new Set();
  const sprite = (f) => {
    const svg = readFileSync(new URL("../public/paths42/" + f + ".svg", import.meta.url), "utf8");
    assert.match(svg, /shape-rendering="crispEdges"/);
    assert.doesNotMatch(svg, /<script|<image|foreignObject/i);
    art.add(svg.replace(/<title>.*?<\/title>/, ""));
  };
  for (let p = 0; p < 12; p++) {
    sprite("p" + p);
    for (let b = 0; b < 3; b++) {
      sprite("b" + p + "-" + b);
      labels.add(Q.builds42[p][b][0]);
      assert.ok(buildsEN42[p][b].every((text) => text.length > 0));
      const r = run(p, b);
      assert.equal(Q.build42(r), b);
      Q.setBuild42(r, (b + 1) % 3);
      assert.equal(Q.build42(reload(r)), b);
      r.screen = "map";
      Q.setBuild42(r, (b + 1) % 3);
      assert.equal(Q.build42(reload(r)), (b + 1) % 3);
    }
  }
  assert.equal(art.size, 48);
  assert.equal(labels.size, 36);
});
test("V42 · all 132 ordered partners expose an additional trigger and keep their own Fusion", () => {
  const patterns = new Set();
  for (let p = 0; p < 12; p++)
    for (let s = 0; s < 12; s++) {
      if (s === p) {
        assert.equal(Q.hybrid42(p, s), "");
        continue;
      }
      const r = arena(p);
      r.rank[s] = 1;
      const info = Q.hybrid42(p, s);
      assert.ok(info && !info.includes("undefined"));
      patterns.add(info);
      assert.equal(Q.secondary(r), s);
      assert.ok(Q.fusionInfo(r));
      Q.act(r, -1);
      assert.ok(Number.isFinite(r.enemies[0].hp));
    }
  assert.equal(patterns.size, 132);
});
test("V42 · old and partial saves get independent bounded build state", () => {
  const old = run(11);
  delete old.v.echo42;
  const a = reload(old),
    b = reload(old);
  a.v.echo42.herbs++;
  assert.equal(b.v.echo42.herbs, 1);
  assert.equal(b.v.echo42.hunger, 30);
  assert.equal(Q.build42(b), 0);
  Object.assign(b.v.echo42, {
    bank: 56,
    herbs: -1,
    builds: [-3, "abc", 8],
    library: [-2, 3, 3, 5, 1000],
    stolen: [1, 3, 5, 6],
    saved: ["000", "000", "921", false],
    stock: ["00", "21", "no"],
    timeline: [-9, 0, 4, 9, 28, 500],
  });
  const x = reload(b).v.echo42;
  assert.equal(x.bank, 0);
  assert.deepEqual(x.builds, Array(12).fill(0));
  assert.deepEqual(x.library, [3, 5]);
  assert.deepEqual(x.stolen, [3, 5]);
  assert.deepEqual(x.saved, ["000"]);
  assert.deepEqual(x.stock, ["00"]);
  assert.deepEqual(x.timeline, [4, 9, 28]);
});
test("V42 · Inferno countdown, venting, melt and frost shatter", () => {
  const f = arena(0, 2);
  f.v.heat = 80;
  Q.act(f, 0);
  assert.equal(f.v.echo42.inferno, 4);
  const hp = f.hp;
  Q.act(f, -1);
  assert.ok(f.hp < hp);
  assert.equal(f.v.echo42.inferno, 3);
  Q.prepare(f, 0);
  Q.act(f, -2);
  assert.equal(f.v.echo42.inferno, 0);
  const a = arena(0),
    ice = arena(1);
  Object.assign(a.enemies[0], { burn: 3, shield: 70 });
  arm(a, "melt");
  Q.act(a, -2);
  assert.equal(a.enemies[0].shield, 0);
  ice.enemies[0].cold = 2;
  arm(ice, "shatter");
  Q.act(ice, -2);
  assert.equal(ice.enemies[0].cold, 0);
  assert.ok(ice.enemies[0].hp <= 4988);
});
test("V42 · lightning cashes AP, poison inventory consumes one bottle, bank carries between encounters", () => {
  const a = arena(2);
  a.v.ap = 6;
  arm(a, "over");
  Q.act(a, -1);
  assert.ok(a.combo >= 2);
  const r = arena(3, 1);
  r.screen = "map";
  r.v.echo42.herbs = 5;
  for (let i = 0; i < 4; i++) Q.distill42(r, "00");
  assert.equal(r.v.echo42.stock.length, 3);
  assert.equal(r.v.echo42.herbs, 2);
  r.screen = "battle";
  arm(r, "bottle0");
  Q.act(r, -2);
  assert.ok(r.enemies[0].venom > 0);
  assert.equal(r.v.echo42.stock.length, 2);
  const blood = arena(4);
  arm(blood, "deposit");
  const copy = reload(blood);
  Q.act(copy, -2);
  assert.equal(copy.v.echo42.bank, 12);
  copy.screen = "map";
  Q.enter(copy, { kind: "fight", lane: 1, enemy: 0 });
  assert.equal(copy.v.echo42.bank, 12);
  arm(copy, "withdraw");
  Q.act(copy, -2);
  assert.equal(copy.v.echo42.bank, 0);
});
test("V42 · rage lethal recovery needs a kill, only once per fight, and does not use a timer", () => {
  const lethal = () => {
    const r = arena(6);
    r.hp = 1;
    r.guard = 0;
    r.enemies[0].atk = 9999;
    Q.act(r, -1);
    return r;
  };
  const r = lethal();
  assert.equal(r.v.echo42.stand, 2);
  assert.equal(r.hp, 1);
  r.enemies[0].hp = 1;
  Q.eat(r);
  assert.equal(r.v.echo42.stand, 0);
  assert.ok(r.hp > 1);
  const loss = lethal();
  Q.act(loss, -1);
  Q.act(loss, -1);
  assert.equal(loss.screen, "loss");
  assert.equal(loss.hp, 0);
  const f = arena(6);
  arm(f, "frenzy");
  Q.act(f, -1);
  assert.equal(f.turn, 1);
  assert.ok(f.v.echo42.bonus);
});
test("V42 · graft two crops, train the vanguard and sacrifice shadows", () => {
  const a = arena(7);
  a.v.garden = [
    { kind: 0, age: 1 },
    { kind: 1, age: 1 },
  ];
  arm(a, "graft");
  Q.act(a, -2);
  assert.ok(a.v.garden.some((c) => c.kind > 1 && c.age >= 3));
  const s = arena(8);
  s.pet = 1;
  s.v.army = [{ kind: 2, hp: 20, max: 20, level: 1 }];
  const mp = s.mp;
  arm(s, "evolve");
  assert.equal(s.mp, mp - 5);
  Q.act(s, -1);
  assert.equal(s.v.army[0].level, 2);
  assert.equal(s.v.army[0].max, 30);
  const sh = arena(9);
  for (const k of [-1, -2, -1, -1]) Q.act(sh, k);
  assert.deepEqual(sh.v.echo42.timeline, [-2, -1, -1]);
  arm(sh, "merge");
  Q.act(sh, -2);
  assert.deepEqual(sh.v.echo42.timeline, [-2]);
});
test("V42 · all 216 ordered incantations can cast, favourites respect the sealed prefix", () => {
  const r = arena(10);
  r.rank[9] = 1;
  for (let i = 0; i < 216; i++) {
    const key = i.toString(6).padStart(3, "0"),
      a = structuredClone(r);
    for (const c of key) Q.choose(a, +c);
    assert.ok(Q.formula(a) && Q.runeText42(key), key);
    assert.ok(Q.canPrepare(a, 0));
    Q.prepare(a, 0);
    Q.act(a, -2);
    assert.equal(a.v.lastSpell, key);
    assert.equal(a.v.echo42.shadowRune, key);
    assert.ok(Number.isFinite(a.enemies[0].hp));
  }
  for (const c of ["123", "234", "333", "444", "552"]) Q.bindRune42(r, c);
  assert.equal(r.v.echo42.saved.length, 4);
  r.v.sealed = r.v.mix = "2";
  Q.recall42(r, "123");
  assert.equal(r.v.mix, "2");
  Q.recall42(r, "234");
  assert.equal(r.v.mix, "234");
});
test("V42 · devour records species, caps equipped moves at two and enforces their use limit", () => {
  const r = arena(11, 2);
  const id = r.enemies[0].id;
  r.enemies[0].hp = 1;
  Q.eat(r);
  assert.ok(r.v.echo42.library.includes(id));
  assert.ok(r.v.echo42.stolen.includes(id));
  assert.ok(r.v.echo42.hunger < 30);
  r.screen = "map";
  r.v.echo42.library = [0, 1, 2];
  r.v.echo42.stolen = [];
  for (const i of [0, 1, 2]) Q.memory42(r, i);
  assert.deepEqual(r.v.echo42.stolen, [0, 1]);
  Q.enter(r, { kind: "fight", enemy: 1, lane: 1 });
  r.enemies[0].hp = r.enemies[0].max = 5000;
  for (let j = 0; j < 2; j++) {
    arm(r, "copy0");
    Q.act(r, -2);
  }
  assert.ok(!Q.options42(r).find((a) => a.code === "copy0").ready);
});

test("V42 · parry is exclusive to charge, igniting affects two attack previews", () => {
  const shield = arena(5),
    e = shield.enemies[0];
  e.id = 5;
  e.plan = { turn: 1, type: 0 };
  shield.damage = 20;
  assert.ok(!Q.options42(shield)[0].ready);
  e.plan.type = 1;
  arm(shield, "parry");
  Q.act(shield, -2);
  assert.ok(!shield.v.echo42.queued);
  const fire = arena(0);
  const dmg = Q.skill(fire, -1).damage;
  arm(fire, "ignite");
  assert.ok(Q.skill(fire, -1).damage > dmg);
  Q.act(fire, -1);
  assert.equal(fire.v.echo42.selfFire, 1);
  Q.act(fire, -1);
  assert.equal(fire.v.echo42.selfFire, 0);
});
test("V42 · on-stage organs and shadow actors follow equipment, timeline and effect settings", async () => {
  const { Group } = await import("three");
  const { pathModels } = await import("../app/models42.ts");
  for (const low of [true, false]) {
    for (const p of [0, 6, 9, 11]) {
      const r = arena(p);
      for (let i = 0; i < (p === 11 ? 30 : 1); i += 3) {
        const stage = new Group(),
          hero = new Group(),
          skin = new Group();
        stage.add(hero);
        hero.add(skin);
        if (p === 11) r.v.body = [i, i + 1, i + 2];
        const draw = pathModels(stage, hero, skin, r, low);
        assert.equal(typeof draw, "function");
        draw(r, 0, 0, false);
        if (p === 11) for (const id of r.v.body) assert.ok(stage.getObjectByName("organ-" + id));
        const name = p === 0 ? "living-inferno" : p === 6 ? "sss-corona" : "shadow-echo-2";
        if (p !== 11) assert.equal(stage.getObjectByName(name).visible, false);
        Object.assign(r.v.echo42, { timeline: [0, 3, 7], inferno: 2, momentum: 6 });
        draw(r, 1, 0.5, true);
        if (p !== 11) assert.equal(stage.getObjectByName(name).visible, true);
        stage.updateMatrixWorld();
        stage.traverse((o) => assert.ok(o.matrixWorld.elements.every(Number.isFinite)));
      }
    }
  }
});

test("V42 · life garden needs a companion plant, and shield preview matches the live Adventure boss", () => {
  const plant = arena(7);
  plant.hp = 100;
  plant.v.garden = [
    { kind: 0, age: 3 },
    { kind: 0, age: 3 },
  ];
  const sibling = structuredClone(plant);
  sibling.v.echo42.builds[7] = 2;
  Q.act(plant, -2);
  Q.act(sibling, -2);
  assert.equal(plant.hp - sibling.hp, 6);
  const r = arena(1);
  r.rank[3] = 1;
  r.v.fusionCd = 0;
  r.floor = 10;
  r.enemies = [Q.foe(r, 5, "boss")];
  assert.equal(Q.fusionCrack42(r), 0);
  r.floor = 50;
  r.enemies = [Q.foe(r, 29, "boss")];
  const before = r.enemies[0].shield;
  const crack = Q.fusionCrack42(r);
  assert.ok(crack > 0 && crack < before);
  assert.equal(Q.fusionCrack42({ ...r, mode: 5 }), 0);
  assert.equal(Q.fusionCrack42({ ...r, ascension: 5 }), 0);
  assert.equal(Q.fusionCrack42(r, { ...r.enemies[0], shield: 1 }), 1);
  Q.castFusion(r);
  assert.ok(r.enemies[0].shield <= before - crack);
});

test("V42 · a shielded Adventure boss dampens repeated burst only until the barrier breaks", () => {
  for (const path of [2, 6]) {
    const r = arena(path);
    r.floor = 40;
    r.enemies = [Q.foe(r, 23, "boss")];
    r.hp = 100;
    r.v.rush = path === 2;
    const foe = r.enemies[0],
      s = path * 4;
    assert.equal(Q.fortified42(r, foe), true);
    const guarded = Q.skill(r, s).damage;
    foe.shield = 0;
    assert.equal(Q.fortified42(r, foe), false);
    assert.ok(Q.skill(r, s).damage > guarded);
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as Q from "../app/quest.ts";
import * as T from "three";
import { wild } from "../app/wild.ts";
import { dunes } from "../app/dunes.ts";
import { abyss } from "../app/abyss.ts";
import { form } from "../app/forms.ts";
import { biome } from "../app/biome.ts";

const run = (mode, g = 0) => Q.start(mode, Q.profile(), Q.starters[g], 0, "2026-12-12");
function step(r) {
  switch (r.screen) {
    case "battle": {
      const rootIdx = r.enemies.findIndex((x) => x.id === 3 && r.enemies.some((b) => b.id === 5));
      if (rootIdx >= 0) r.target = rootIdx;
      const foe = r.enemies[r.target];
      if (Q.canEat(r, foe)) {
        Q.eat(r);
        break;
      }
      if (Q.canCastFusion(r)) {
        Q.castFusion(r);
        break;
      }
      if (!r.v.used) {
        if (r.primary === 5) {
          if (r.damage >= 25 && Q.canPrepare(r, 3)) Q.prepare(r, 3);
          else {
            const mt = Q.intent(r, foe).type;
            const idx = mt === 0 ? 0 : mt === 1 ? 1 : 2;
            if (Q.canPrepare(r, idx)) Q.prepare(r, idx);
          }
        } else if (r.primary === 1) {
          if (r.v.ice >= 4 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
          else if (r.v.ice >= 2 && Q.intent(r, foe).type === 1 && Q.canPrepare(r, 1)) Q.prepare(r, 1);
        }
      }
      const options = r.skills
        .concat(-1, -2, -3)
        .map((s) => ({ s, ...Q.skill(r, s) }))
        .filter((o) => !o.reason);
      const charge = r.enemies.some((x) => Q.intent(r, x).type === 1);
      const dodge = Q.intent(r, foe).type === 7;
      const incoming = r.enemies.reduce((acc, x) => acc + Q.intent(r, x).amount, 0);
      const ult = options.find((o) => o.s === -3);
      const guardOpt = options.find((o) => o.guard) || options.find((o) => o.s === -2);
      const best = ult
        ? ult
        : charge && incoming > r.guard + 8 && guardOpt
          ? guardOpt
          : dodge
            ? options.find((o) => o.all) || options.find((o) => o.s === -1)
            : options.filter((o) => !o.guard).sort((a, b) => b.damage - a.damage)[0] || options[0];
      Q.act(r, best.s);
      break;
    }
    case "event":
      Q.event(r, r.room === "camp" && r.hp > 0.8 * r.max ? 1 : 0);
      break;
    case "reward":
      Q.reward(
        r,
        r.hp < 0.72 * r.max ? 0 : Q.specialLoot(r) ? 2 : r.rank[r.primary] < 8 || r.floor % 3 === 0 ? 1 : 2,
      );
      break;
    case "relic":
      Q.takeItem(r, r.options.find((id) => id < 40 || id === 43) ?? r.options[0]);
      break;
    case "map": {
      if (r.v.blessings.length) Q.evolveBuild(r, Q.milestones(r)[0]);
      if (r.v.altar && Q.secondary(r) < 0) Q.bossAltar(r, r.primary === 10 ? 0 : 10);
      if (r.v.pending.length) {
        const s = r.v.pending[0];
        Q.learn(r, Math.floor(s / 4) === r.primary ? s % 4 : -1);
      }
      const paths = Q.routes(r);
      Q.enter(
        r,
        paths.find((n) => n.kind === "camp") ||
          paths.find((n) => n.kind === "shop" && r.gold >= 90) ||
          paths.find((n) => n.kind === "elite" && r.hp > 0.85 * r.max) ||
          paths.find((n) => n.lane === 1) ||
          paths[0],
      );
      break;
    }
    case "oath":
      r.oath = 1;
      r.screen = "map";
      break;
    case "shop":
      for (const id of [...r.options]) {
        if ((id < 40 || id === 43) && r.gold >= Q.price(r, id)) Q.buy(r, id);
      }
      if (r.gold >= 30 && r.hp < r.max * 0.7) {
        r.gold -= 30;
        r.hp = Math.min(r.max, r.hp + 40);
      }
      Q.advance(r);
      break;
  }
}
test("endless runs continue through 4 complete cycles with serializable checkpoints and new oaths", () => {
  let r = run(1, 2);
  const oath = [];
  for (let i = 0; i < 3000 && r.floor <= 245; i++) {
    assert.notEqual(r.screen, "clear");
    assert.notEqual(r.screen, "loss", "lost on floor " + r.floor);
    if (r.screen === "oath") oath.push(r.floor);
    step(r);
    r = JSON.parse(JSON.stringify(r));
  }
  assert.deepEqual(oath, [61, 121, 181, 241]);
  assert.equal(r.floor, 246);
  assert.equal(Q.zone(r), 0);
  assert.ok(r.hp > 0 && r.kills > 150);
});
test("fixed-length journeys all have a reachable terminal state", () => {
  for (const [mode, final] of [
    [0, 60],
    [2, 12],
    [3, 6],
    [4, 18],
    [5, 60],
  ]) {
    const r = run(mode, 2);
    for (let i = 0; i < 1600 && !["loss", "clear"].includes(r.screen); i++) step(r);
    if (mode !== 5) assert.equal(r.screen, "clear");
    assert.ok(["clear", "loss"].includes(r.screen));
    if (r.screen === "clear") assert.equal(r.floor, final);
  }
});
test("daily run is reproducible in another browser regardless of profile upgrades or random seed", () => {
  const p = Q.profile();
  p.talents = [10, 9, 4];
  const a = run(4),
    b = Q.start(4, p, 2, 87, "2026-12-12");
  for (let i = 0; i < 100; i++) {
    step(a);
    step(b);
    assert.deepEqual(a, b);
  }
});
test("all 48 skill variants are learnable, cost MP, and accept legal actions", () => {
  const r = run(0);
  r.rank.fill(5);
  assert.equal(Q.known(r).length, 50);
  for (const s of Q.known(r)) {
    const n = structuredClone(r);
    n.skills[2] = s;
    n.enemies[0].hp = n.enemies[0].max = 10000;
    const a = Q.skill(n, s);
    assert.ok(a.label && Number.isFinite(a.damage));
    if (s >= 0) {
      assert.ok(a.cost > 0);
      n.mp = 0;
      Q.act(n, s);
      assert.equal(n.turn, 1);
      n.mp = n.cap;
    }
    Q.act(n, s);
    assert.equal(n.turn, 2);
    assert.ok(n.hp > 0 && Number.isInteger(n.mp));
  }
});
test("burn heals once per turn even when two enemies are burning", () => {
  const r = run(0);
  r.hp = 80;
  r.enemies.push(structuredClone(r.enemies[0]));
  for (const e of r.enemies) e.burn = 1;
  const incoming = r.enemies.reduce((total, e) => total + Q.intent(r, e).amount, 0);
  Q.act(r, -1);
  assert.equal(r.hp, 80 + 4 - incoming);
  assert.ok(r.enemies.every((e) => e.burn === 0));
  const next = r.enemies.reduce((total, e) => total + Q.intent(r, e).amount, 0);
  Q.act(r, -1);
  assert.equal(r.hp, 80 + 4 - incoming - next);
});
test("lightning weakens only the targeted counter and each summoned pet blocks one damage", () => {
  const r = Q.start(0, Q.profile(), 2, 0, "2026-12-12");
  r.enemies.push(structuredClone(r.enemies[0]));
  const incoming = Q.intent(r, r.enemies[0]).amount;
  Q.act(r, 8);
  assert.equal(r.max - r.hp, Math.ceil(incoming * 0.75) + incoming - 6);
  const s = Q.start(0, Q.profile(), 8, 0, "2026-12-12");
  Q.act(s, 32);
  assert.equal(s.pet, 2);
  assert.equal(s.max - s.hp, incoming - 3);
});
test("Endless starts at Adventure strength and gradually increases enemy stats", () => {
  const normal = run(0);
  const endless = run(1);
  assert.deepEqual(Q.foe(endless, 5, "boss"), Q.foe(normal, 5, "boss"));
  const ratios = [30, 60].map((floor) => {
    endless.floor = normal.floor = floor;
    const a = Q.foe(normal, 5, "boss"),
      b = Q.foe(endless, 5, "boss");
    return [b.hp / a.hp, b.atk / a.atk];
  });
  for (const i of [0, 1]) {
    assert.ok(ratios[0][i] > 1 && ratios[0][i] < ratios[1][i]);
  }
});
test("swarm gives one reward only after the final enemy, every card advances once", () => {
  for (let i = 0; i < 3; i++) {
    const r = run(1);
    r.screen = "map";
    Q.enter(r, { kind: "swarm", enemy: 0, lane: 1 });
    r.hp = 50;
    r.mp = 0;
    r.enemies[0].hp = 1;
    Q.eat(r);
    assert.equal(r.screen, "battle");
    assert.equal(r.enemies.length, 1);
    assert.equal(r.target, 0);
    r.enemies[0].hp = 1;
    Q.act(r, -1);
    assert.equal(r.screen, "reward");
    const hp = r.hp;
    Q.reward(r, i);
    Q.reward(r, i);
    assert.equal(r.screen, "map");
    assert.equal(r.floor, 2);
    assert.ok([r.hp > hp && r.mp === r.cap, r.rank[r.primary] === 3, r.power === 3][i]);
    assert.deepEqual(r.v.body, []);
  }
});
test("shop charges only once and preserves distinct route forecasts", () => {
  const r = run(0);
  Q.advance(r);
  const preview = Q.routes(r, 1);
  r.gold = 200;
  Q.enter(r, { kind: "shop", enemy: 0, lane: 1 });
  const id = r.options[0],
    price = Q.price(r, id);
  Q.buy(r, id);
  Q.buy(r, id);
  assert.equal(r.gold, 200 - price);
  assert.deepEqual(r.relics, [id]);
  Q.advance(r);
  assert.deepEqual(Q.routes(r), preview);
});
test("every creature, form and biome has geometry, animation and a saved low-spec render", () => {
  function verify(m, tag) {
    m.animate(2, 0.3, 1);
    const size = new T.Box3().setFromObject(m.root, true).getSize(new T.Vector3());
    assert.ok(size.y > 0.9 && size.y < 3.5 && size.x > 0.65 && size.z > 0.25, tag);
    assert.ok(fs.existsSync("public/mini/" + tag + ".webp"));
  }
  for (let i = 0; i < 36; i++) verify((i < 12 ? wild : i < 24 ? dunes : abyss)(i, true), "m" + i);
  for (let i = 0; i < 24; i++) verify(form("grove", i >> 1, 1 + (i % 2), -1, true), "f" + i);
  for (let i = 0; i < 3; i++) verify(form(Q.palettes[i], -1, 0, -1, true), "g" + i);
  for (let i = 0; i < 6; i++) {
    const s = new T.Scene();
    biome(s, i, true)(1.2);
    assert.ok(s.children.length > 0);
    assert.ok(fs.existsSync("public/mini/b" + i + ".webp"));
  }
});

test("all 12 paths may start a run and no longer need a guild", () => {
  for (const t of Q.starters) {
    const r = Q.start(0, Q.profile(), t, 0);
    assert.equal(r.primary, t);
    assert.ok(Q.traits[t]);
    assert.equal("g" in r, false);
    assert.deepEqual(Q.known(r), [-1, -2, ...r.skills]);
  }
});
test("portals, secrets and growth cannot mix paths, altars grant at most one secondary", () => {
  for (const t of Q.starters) {
    const r = Q.start(0, Q.profile(), t, 0);
    r.enemies[0].hp = 1;
    Q.act(r, -1);
    Q.reward(r, 1);
    assert.equal(r.v.blessings[0].level, 2);
    assert.equal(r.screen, "map");
    assert.deepEqual(r.forms, [2 * t]);
    Q.evolveBuild(r, Q.milestones(r)[0]);
    assert.equal(r.v.blessings.length, 0);
    for (const kind of ["portal", "secret"]) {
      Q.enter(r, { kind, lane: 1, enemy: 0 });
      Q.event(r, 0);
      assert.equal(Q.secondary(r), -1);
    }
    assert.deepEqual(r.forms, [2 * t, 2 * t + 1]);
    const pair = Q.synergies.find(([a, b]) => a === t || b === t);
    const other = pair[0] === t ? pair[1] : pair[0];
    const slots = [...r.skills];
    Q.enter(r, { kind: "shrine", lane: 2, enemy: 0 });
    Q.event(
      r,
      Q.eventOptions(r).findIndex(([name]) => name === Q.titles[other]),
    );
    assert.equal(Q.secondary(r), other);
    assert.ok(Q.synergy(r, t, other));
    assert.deepEqual(r.skills, slots);
    assert.equal(r.v.pending.length, 2);
    const before = r.power;
    Q.learn(r, -1);
    assert.equal(r.power, before + 2);
    Q.learn(r, 1);
    assert.equal(r.skills[1], 4 * other + 3);
    Q.enter(r, { kind: "shrine", lane: 2, enemy: 0 });
    Q.event(r, 0);
    assert.equal(r.rank.filter(Boolean).length, 2);
    assert.equal(r.rank[other], 2);
    Q.enter(r, { kind: "fight", lane: 1, enemy: 0 });
    Q.act(r, slots[1]);
    assert.equal(r.turn, 1);
  }
});
test("poison synergy heals on devour", () => {
  const r = Q.start(0, Q.profile(), 3, 0);
  r.rank[11] = 1;
  r.hp = 40;
  r.enemies.push(structuredClone(r.enemies[0]));
  r.enemies[0].hp = 1;
  Q.eat(r);
  assert.equal(r.hp, 48);
});
test("boss loot, 3 DNA slots, and a single boss altar unlock", () => {
  const r = run(3, 1);
  for (let i = 0; i < 5; i++) {
    r.enemies[0].hp = 1;
    Q.act(r, -1);
    const id = r.options[0];
    assert.ok(Number.isInteger(id));
    Q.reward(r, 2);
    assert.equal(r.screen, "map");
    assert.ok(r.relics.includes(id));
    assert.equal(r.v.body.length, Math.min(3, i + 1));
    Q.bossAltar(r, 2);
    Q.bossAltar(r, 3);
    assert.deepEqual(Q.supports(r), [2]);
    Q.enter(r, Q.routes(r)[0]);
  }
  assert.deepEqual(r.v.dna, Q.organs.map((_, i) => Number([15, 0, 7, 17, 9].includes(i))));
  Q.equipDNA(r, 15);
  Q.equipDNA(r, 9);
  assert.deepEqual(r.v.body, [0, 7, 9]);
});
test("V8 saves retain the two strongest relevant paths, strip old shortcuts and resume rewards once", () => {
  for (const screen of ["feast", "reward", "relic", "battle", "map"]) {
    const r = run(1);
    r.screen = screen;
    r.rank[1] = 1;
    r.rank[3] = 4;
    r.skills = [-1, -2, r.primary * 4, 4];
    delete r.v.version;
    r.options = [0, 1, 2, 3];
    r.room = screen === "relic" ? "elite" : "fight";
    if (screen !== "battle") r.enemies = [];
    Q.migrate(r);
    assert.deepEqual(Q.supports(r), [3]);
    assert.equal(r.skills.length, 4);
    assert.ok(r.skills.every((s) => s >= 0 && s !== 4));
    const copy = structuredClone(r);
    Q.migrate(r);
    assert.deepEqual(r, copy);
    if (!["battle", "map"].includes(screen)) {
      assert.equal(r.screen, "reward");
      Q.reward(r, 2);
      assert.equal(r.floor, 2);
      assert.equal(r.relics.length, Number(screen === "relic"));
    }
  }
});
test("V9 preserves all original assets and animates each decorated model and spell family", async () => {
  const { outfit } = await import("../app/regalia.ts");
  const { spellStage, sigil } = await import("../app/spells.ts");
  const group = new T.Group(),
    fx = spellStage(group, true);
  assert.deepEqual(
    [
      Q.starters.length,
      Q.modes.length,
      Q.skillNames.flat().length,
      Q.forms.flat().length,
      Q.names.length,
      Q.organs.length,
      Q.relics.length,
    ],
    [12, 7, 48, 24, 61, 30, 50],
  );
  for (const i of Q.starters) {
    sigil(group, i, Q.colors[i], true)(1, 0.5, true);
    for (const type of [i * 4, i * 4 + 2, i * 4 + 3, -3, -4]) {
      for (const progress of [0.11, 0.37, 0.7]) {
        fx.render(
          {
            color: Q.colors[i],
            type,
            path: i,
            guard: type % 4 === 2,
            all: type === -3,
            targets: 2,
            reply: true,
          },
          progress,
          1.41,
          i * 3,
          0,
          true,
        );
        assert.ok(fx.root.children.some((m) => m.count > 0));
        for (const m of fx.root.children) {
          assert.ok(m.count <= m.instanceMatrix.count);
          assert.ok(m.instanceMatrix.array.slice(0, 16 * m.count).every(Number.isFinite));
        }
      }
    }
  }
  fx.render(null, 1, 0, 0, 0, true);
  assert.equal(fx.root.visible, false);
  for (let i = 0; i < 60; i++) {
    const hero = i < 24,
      id = hero ? i >> 1 : i - 24,
      model = hero
        ? form("grove", id, (i % 2) + 1, -1, true)
        : (id < 12 ? wild : id < 24 ? dunes : abyss)(id, true);
    const actor = outfit(model, id, true, hero, (i % 2) + 1);
    for (const phase of [1, 2, 3]) {
      actor.animate(phase, 0.73, phase);
      const bounds = new T.Box3().setFromObject(actor.root, true);
      assert.ok(!bounds.isEmpty() && bounds.getSize(new T.Vector3()).toArray().every(Number.isFinite));
    }
    const key = hero ? "f" + i : "m" + id;
    for (const dir of ["mini", "v9"])
      assert.ok(fs.statSync("public/" + dir + "/" + key + ".webp").size > 1000);
  }
});
test("milestones retain their path across multiple floor awards", () => {
  const r = run(0);
  r.floor = 5;
  r.enemies[0].hp = 1;
  Q.eat(r);
  Q.reward(r, 1);
  assert.equal(r.screen, "map");
  assert.deepEqual(
    r.v.blessings.map((b) => b.level),
    [2, 0],
  );
  Q.evolveBuild(r, 38);
  assert.equal(r.v.blessings.length, 1);
  Q.evolveBuild(r, 39);
  assert.equal(r.v.blessings.length, 0);
  Q.enter(r, { kind: "shrine", lane: 2, enemy: 0 });
  Q.event(r, 0);
  const t = Q.secondary(r);
  Q.enter(r, { kind: "shrine", lane: 2, enemy: 0 });
  Q.event(r, 0);
  assert.equal(r.v.blessings[0].path, t);
  assert.ok(Q.milestones(r).includes(Q.schools(t)[0]));
});

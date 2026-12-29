import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import * as Q from "../app/quest.ts";
import { formation, miniature } from "../app/squad.ts";

function fight(t) {
  const r = Q.start(0, Q.profile(), t, 0, "2026-12-12");
  r.enemies[0].max = r.enemies[0].hp = 100000;
  r.enemies[0].atk = 0;
  return r;
}
test("same run supports all sixteen distinct visible troops, save, fusion, sacrifice, wave damage and next battle", () => {
  let r = fight(8);
  r.rank[8] = 10;
  r.v.mods = [24];
  const scene = new T.Group(),
    squad = formation(scene, true);
  for (let i = 1; i <= 16; i++) {
    if (i > 1) {
      Q.choose(r, (i - 1) % 8);
      if (r.v.kind === 6) Q.recruit(r, 6);
      else Q.act(r, 32);
    }
    assert.equal(r.pet, i);
    squad.draw(r, 0, 0);
    const models = scene.children.filter((m) => m.visible);
    assert.equal(models.length, i);
    assert.equal(new Set(models.map((m) => m.position.toArray().join())).size, i);
    for (const m of models) assert.ok(!new T.Box3().setFromObject(m).isEmpty());
    r = JSON.parse(JSON.stringify(r));
  }
  assert.equal(new Set(scene.children.map((m) => m.geometry)).size, 8);
  Q.recruit(r, 1);
  assert.equal(r.pet, 16);
  Q.prepare(r, 1);
  assert.equal(r.pet, 15);
  assert.equal(r.v.army[0].level, 2);
  Q.act(r, -1);
  Q.prepare(r, 0);
  Q.act(r, -1);
  assert.equal(r.pet, 14);
  const before = structuredClone(r.v.army);
  Q.advance(r);
  Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
  assert.deepEqual(r.v.army, before);
  r.v.army.forEach((u) => (u.hp = 1));
  r.turn = 2;
  r.enemies[0].atk = 45;
  r.enemies[0].hp = 500;
  Q.act(r, -1);
  assert.equal(r.pet, 0);
  squad.draw(r, 0, 0);
  assert.ok(scene.children.every((m) => !m.visible));
  squad.dispose();
  assert.equal(scene.children.length, 0);
  for (let k = 0; k < 20; k++) {
    const g = miniature(k, false);
    g.computeBoundingSphere();
    assert.ok(g.boundingSphere.radius > 0);
    g.dispose();
  }
});
test("army starts at four, learns larger formations and migrates older saves", () => {
  const r = fight(8);
  for (const [level, cap] of [
    [1, 4],
    [2, 6],
    [5, 8],
    [8, 12],
    [10, 12],
  ]) {
    r.rank[8] = level;
    assert.equal(Q.capacity(r), cap);
  }
  delete r.v;
  r.pet = 4;
  Q.migrate(r);
  assert.equal(r.v.army.length, 4);
  r.floor = 10;
  Q.advance(r);
  Q.evolveBuild(r, 24);
  assert.equal(Q.capacity(r), 16);
  assert.equal(r.charge, 100);
});
test("active relics consume the team charge once per encounter, including after reload", () => {
  for (const id of Object.keys(Q.artifacts).map(Number)) {
    const r = fight(8);
    r.relics = [id];
    r.combo = 4;
    r.guard = 22;
    r.charge = 100;
    r.v.prior = -1;
    r.v.history = { hp: r.hp, mp: r.mp, guard: r.guard };
    r.poison = 1;
    assert.ok(Q.artifactReady(r, id), Q.relics[id][0]);
    Q.trigger(r, id);
    assert.equal(r.v.artifact, id);
    const copy = JSON.parse(JSON.stringify(r));
    Q.trigger(copy, id);
    assert.deepEqual(r, copy);
    Q.act(r, -1);
    assert.ok(Number.isFinite(r.hp + r.mp + r.enemies[0].hp));
    assert.equal(r.turn, id === 36 ? 1 : 2);
    Q.advance(r);
    Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
    assert.equal(r.v.played, false);
  }
});
test("heat, crystals, blood, perfect guard, rage, gardening, shadows and DNA have independent decisions", () => {
  const fire = fight(0);
  Q.act(fire, 0);
  Q.act(fire, 0);
  assert.equal(fire.v.heat, 50);
  Q.prepare(fire, 1);
  Q.act(fire, -1);
  assert.equal(fire.v.heat, 0);
  const ice = fight(1);
  Q.act(ice, 4);
  Q.act(ice, 4);
  Q.prepare(ice, 1);
  Q.act(ice, -1);
  assert.equal(ice.v.ice, 0);
  const blood = fight(4);
  blood.mp = 0;
  assert.equal(Q.skill(blood, 16).reason, "");
  Q.act(blood, 16);
  assert.ok(blood.v.blood);
  Q.prepare(blood, 1);
  Q.act(blood, -1);
  assert.equal(blood.v.blood, 0);
  assert.ok(blood.guard > 0);
  const tank = fight(5);
  tank.enemies[0].atk = 20;
  Q.prepare(tank, 0);
  Q.act(tank, -1);
  assert.ok(tank.log.includes("รับถูกจังหวะ!"));
  assert.ok(tank.damage > 0);
  const berserk = fight(6);
  for (let i = 0; i < 5; i++) Q.act(berserk, -1);
  Q.prepare(berserk, 2);
  Q.act(berserk, -1);
  assert.equal(berserk.v.fury, 2);
  const garden = fight(7);
  Q.choose(garden, 2);
  Q.act(garden, 28);
  Q.prepare(garden, 0);
  Q.act(garden, -1);
  Q.act(garden, -1);
  assert.equal(garden.v.garden[0].age, 3);
  Q.prepare(garden, 1);
  Q.act(garden, -1);
  assert.equal(garden.v.garden.length, 0);
  const shadow = fight(9);
  Q.act(shadow, 36);
  Q.prepare(shadow, 0);
  Q.act(shadow, -1);
  assert.equal(shadow.v.copies.length, 0);
  const dna = fight(11);
  dna.enemies[0].hp = 1;
  Q.eat(dna);
  Q.reward(dna, 2);
  assert.deepEqual(dna.v.body, []);
  Q.enter(dna, { kind: "elite", enemy: 0, lane: 0 });
  dna.enemies[0].hp = 1;
  Q.eat(dna);
  Q.reward(dna, 2);
  assert.deepEqual(dna.v.body, [1]); // Wolf fang
});
test("rush is bounded, repeats break chains, all recipes cast, and spellbook survives", () => {
  const r = fight(2);
  Q.prepare(r, 0);
  Q.act(r, 8);
  assert.equal(r.turn, 1);
  Q.act(r, 8);
  assert.equal(r.turn, 2);
  assert.equal(r.v.ap, 4);
  for (const t of [3, 10])
    for (const [code, name] of Object.entries(t === 3 ? Q.potions : Q.spells)) {
      const x = fight(t);
      for (const i of code) Q.choose(x, +i);
      assert.equal(Q.formula(x), name);
      Q.prepare(x, 0);
      Q.act(x, -1);
      assert.equal(x.v.mix, "");
      if (t === 10) assert.ok(x.v.book.includes(code));
    }
});
test("devour feast buffs last two battles, shop rerolls cleanly, and swarm never spawns zone bosses", () => {
  const r = fight(0);
  // Enemy 2 has element 5 (Armor -> +16 guard at battle start)
  r.enemies[0] = Q.foe(r, 2, "fight");
  r.enemies[0].hp = 1;
  Q.eat(r);
  assert.deepEqual(r.v.feast, { id: 2, element: 5, rooms: 2 });
  Q.reward(r, 0);
  Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
  assert.equal(r.v.feastActive, 5);
  assert.equal(r.guard, 7 + 16);
  assert.equal(r.v.feast?.rooms, 1);
  Q.advance(r);
  Q.enter(r, { kind: "fight", enemy: 0, lane: 1 });
  assert.equal(r.v.feastActive, 5);
  assert.equal(r.v.feast, null);
  Q.advance(r);
  // Shop reroll
  r.gold = 50;
  Q.enter(r, { kind: "shop", enemy: 0, lane: 2 });
  assert.equal(Q.rerollCost(r), 15);
  Q.rerollShop(r);
  assert.equal(r.gold, 35);
  assert.equal(r.reroll, 1);
  assert.equal(Q.rerollCost(r), 25);
  Q.advance(r);
  assert.equal(r.reroll, 0);
  // Swarm never spawns boss (id % 6 === 5) even when primary enemy % 6 === 3
  Q.enter(r, { kind: "swarm", enemy: 3, lane: 0 });
  assert.equal(r.enemies.length, 2);
  assert.ok(r.enemies.every((e) => !Q.boss(e.id)));
});
test("all 18 duo fusions and 12 support resonances cast freely, enforce trade-offs, and respect cooldown", () => {
  for (let idx = 0; idx < Q.synergies.length; idx++) {
    const [a, b, name] = Q.synergies[idx];
    const r = fight(a);
    r.rank[b] = 1;
    r.v.fusionCd = 0;
    // Conditional fusions must be blocked until prerequisites are met
    if (idx === 8) {
      r.guard = 0;
      assert.equal(Q.canCastFusion(r), false);
      assert.ok(Q.fusionReason(r).includes("เกราะ"));
      r.guard = 20;
    } else if (idx === 10) {
      r.enemies[0].burn = 0;
      r.enemies[0].venom = 0;
      assert.equal(Q.canCastFusion(r), false);
      assert.ok(Q.fusionReason(r).includes("ไฟ"));
      r.enemies[0].burn = 3;
      r.enemies[0].venom = 6;
    } else if (idx === 17) {
      r.v.army = [];
      r.pet = 0;
      assert.equal(Q.canCastFusion(r), true);
      assert.equal(Q.fusionReason(r), "");
    }
    const info = Q.fusionInfo(r);
    assert.ok(info && info.star && info.title === name, name);
    assert.ok(Q.canCastFusion(r));
    Q.castFusion(r);
    assert.equal(r.turn, 1);
    assert.equal(r.v.fusionCd, 4);
    assert.equal(Q.canCastFusion(r), false);
    assert.ok(Number.isFinite(r.hp + r.mp + r.guard + r.enemies[0].hp));
    if (idx === 8) {
      assert.equal(r.guard, 0);
      assert.ok(r.v.fury >= 2);
    }
    if (idx === 10) {
      assert.equal(r.enemies[0].burn, 0);
      assert.equal(r.enemies[0].venom, 3);
    }
    if (idx === 17) {
      assert.equal(r.pet, 1);
      assert.equal(r.v.army.length, 1);
      assert.equal(r.v.armyRest, 1);
    }
    Q.act(r, -1);
    assert.equal(r.v.fusionCd, 3);
  }
  // Shadow + Devour (idx 15) auto-devours when enemy drops into threshold
  const sd = fight(9);
  sd.rank[11] = 1;
  sd.v.fusionCd = 0;
  sd.enemies[0].max = 100;
  sd.enemies[0].hp = 20;
  Q.castFusion(sd);
  assert.equal(sd.eaten, 1);
  assert.equal(sd.screen, "reward");
  // Non-Lightning primary + Lightning secondary grants combo instead of unusable AP
  const nl = fight(8);
  nl.rank[2] = 1;
  nl.v.fusionCd = 0;
  const apBefore = nl.v.ap;
  Q.castFusion(nl);
  assert.equal(nl.v.ap, apBefore);
  for (let sec = 0; sec < 12; sec++) {
    const prim = Q.starters.find(
      (p) => p !== sec && !Q.synergies.some(([a, b]) => (a === p && b === sec) || (a === sec && b === p)),
    );
    const r = fight(prim);
    r.rank[sec] = 1;
    r.v.fusionCd = 0;
    const info = Q.fusionInfo(r);
    assert.ok(info && !info.star && info.index === sec);
    Q.castFusion(r);
    assert.equal(r.turn, 1);
    assert.equal(r.v.fusionCd, 4);
    assert.ok(Number.isFinite(r.hp + r.mp + r.guard + r.enemies[0].hp));
  }
});
test("V13 rule-bending relics (40-43) and unique boss mechanics work cleanly", () => {
  // Relic 40: Devil Pact (HP instead of MP, +30% skill damage)
  const pact = fight(0);
  pact.relics = [40];
  pact.mp = 0;
  const sk0 = Q.skill(pact, 0);
  assert.equal(sk0.hpCost, true);
  assert.equal(sk0.reason, "");
  const base0 = fight(0);
  assert.ok(sk0.damage > Q.skill(base0, 0).damage);
  // Relic 41: Swarm King Crown (player deals -25%, army hits twice)
  const crown = fight(8);
  crown.relics = [41];
  assert.ok(Q.skill(crown, -1).damage < Q.skill(fight(8), -1).damage);
  // Relic 42: Eternal Heart (blocks healing in battle, revives once at 80% HP)
  const heart = fight(0);
  heart.relics = [42];
  heart.hp = 40;
  Q.act(heart, -2);
  assert.ok(heart.hp <= 40);
  heart.hp = 1;
  heart.guard = 0;
  heart.enemies[0].atk = 500;
  Q.act(heart, -1);
  assert.equal(heart.revived, true);
  assert.ok(heart.hp > 0);
  // Relic 43: Time Rewind Watch restores saved HP/MP/Guard snapshot
  const watch = fight(0);
  watch.relics = [43];
  watch.v.history = { hp: watch.max, mp: watch.cap, guard: 25 };
  watch.hp = 15;
  watch.mp = 0;
  watch.guard = 0;
  watch.poison = 3;
  Q.trigger(watch, 43);
  Q.act(watch, -1);
  assert.equal(watch.poison, 0);
  assert.ok(watch.hp > 50);
  // Boss 5 (Deer King) plants Root Totem on phase 2 and heals while root lives
  const deer = Q.start(0, Q.profile(), 0, 7, "2026-12-22");
  deer.room = "boss";
  deer.enemies = [Q.foe(deer, 5, "boss")];
  deer.enemies[0].atk = 0;
  deer.enemies[0].hp = Math.floor(deer.enemies[0].max * 0.5);
  Q.act(deer, -1);
  assert.equal(deer.enemies.length, 2);
  // Boss 11 (Ice Dragon) evades single-target skills during Charge
  const dragon = Q.start(0, Q.profile(), 0, 7, "2026-12-22");
  dragon.room = "boss";
  dragon.enemies = [Q.foe(dragon, 11, "boss")];
  while (Q.intent(dragon, dragon.enemies[0]).type !== 1) dragon.turn++;
  const hpBefore = dragon.enemies[0].hp;
  Q.act(dragon, 0);
  assert.ok(dragon.log.some((l) => l.includes("บินหลบ")));
  assert.equal(dragon.enemies[0].hp, hpBefore);
  // Boss 35 (Hydra Queen) splits off an independent Hydra Head on phase 2
  const hydra = Q.start(0, Q.profile(), 0, 7, "2026-12-22");
  hydra.room = "boss";
  hydra.enemies = [Q.foe(hydra, 35, "boss")];
  hydra.enemies[0].atk = 0;
  hydra.enemies[0].hp = Math.floor(hydra.enemies[0].max * 0.5);
  Q.act(hydra, -1);
  assert.equal(hydra.enemies.length, 2);
});
test("skill upgrades (+), 6 zone narrative events, ascension modifiers, and run grading work cleanly", () => {
  const r = Q.start(0, Q.profile(), 0, 12345, "2026-12-22", 3);
  assert.equal(r.ascension, 3);
  // Skill upgrade (+) increases damage/block 25% and reduces cost/cooldown
  const s = r.skills[0];
  const before = Q.skill(r, s);
  r.screen = "event";
  r.room = "camp";
  Q.campUpgrade(r, s);
  assert.equal(Q.isUpgraded(r, s), true);
  assert.equal(r.screen, "map");
  const after = Q.skill(r, s);
  assert.ok(after.label.endsWith("+"));
  assert.ok(after.damage > before.damage);
  assert.equal(after.cost, Math.max(1, before.cost - 1));
  // Ascension 3 increases shop prices by 20% and enemy HP by 12%
  const base = Q.start(0, Q.profile(), 0, 12345, "2026-12-22", 0);
  assert.ok(Q.price(r, 0) > Q.price(base, 0));
  assert.ok(Q.foe(r, 0, "fight").hp > Q.foe(base, 0, "fight").hp);
  // All 6 zone narrative events resolve without error
  for (let z = 0; z < 6; z++) {
    const x = Q.start(0, Q.profile(), 0, 100 + z, "2026-12-22", 0);
    x.floor = z * 10 + 3;
    x.gold = 200;
    x.charge=100; x.mp=x.cap;
    x.screen = "map";
    Q.enter(x, { kind: "traveller", lane: 2, enemy: 0 });
    assert.equal(Q.eventOptions(x).length, 4);
    Q.event(x, 2);
    assert.equal(x.screen, "map");
    assert.ok(x.hp > 0 && Number.isFinite(x.hp + x.gold));
  }
  // Grade & ascension unlock on win
  const prof = Q.profile();
  r.screen = "clear";
  assert.equal(Q.runGrade(r).grade, "S+");
  Q.track(prof, r, null);
  assert.equal(prof.ascUnlocked, 1);
});

test("Beta: 24 starred pairs and 42 two-module hybrids work both ways", () => {
  const degrees = Array(12).fill(0);
  const names = new Set();
  assert.equal(Q.hybridModules.length, 12);
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++) {
      const starred = Q.synergies.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
      if (starred) {
        degrees[i]++;
        degrees[j]++;
        continue;
      }
      for (const [p, s] of [
        [i, j],
        [j, i],
      ]) {
        const r = fight(p);
        r.rank[s] = 1;
        r.v.fusionCd = 0;
        r.hp = 60;
        r.mp = 4;
        r.guard = 0;
        r.charge = 0;
        r.dodge = 0;
        const info = Q.fusionInfo(r);
        assert.equal(info.star, false);
        assert.deepEqual(info.pair, [p, s]);
        for (const t of info.pair) {
          assert.ok(info.action.includes(Q.hybridModules[t].tag));
          assert.ok(info.desc.includes(Q.hybridModules[t].desc));
        }
        names.add(info.action);
        const pet = r.pet,
          e = r.enemies[0],
          hp = e.hp;
        Q.castFusion(r);
        const applied = [
          e.burn > 0,
          e.cold > 0,
          r.mp > 4 && e.hp < hp,
          e.venom > 0,
          e.bleed > 0,
          r.guard > 0,
          e.hp < hp,
          r.roots > 0,
          r.pet > pet,
          r.dodge > 0,
          r.charge > 0,
          e.mark > 0,
        ];
        for (const t of [p, s]) assert.ok(applied[t], info.action + " " + t);
        assert.equal(r.turn, 1);
        assert.equal(r.v.fusionCd, 4);
        const after = structuredClone(r);
        Q.castFusion(r);
        assert.deepEqual(r, after);
      }
    }
  assert.deepEqual(degrees, Array(12).fill(4));
  assert.equal(names.size, 84);
});
test("V14: phase two starts below half, changes all six patterns and persists after healing", () => {
  const seen = new Set();
  for (const [z, [seq, hint]] of Q.bossPatterns.entries()) {
    const r = fight(0);
    const e = Q.foe(r, z * 6 + 5, "boss");
    r.enemies = [e];
    r.room = "boss";
    r.worldSeed = 0;
    e.mod = -1;
    e.max = 2000;
    e.hp = 1000;
    e.atk = 0;
    Q.act(r, -2);
    assert.equal(e.phase, 1);
    Q.act(r, -1);
    assert.equal(e.phase, 2);
    assert.equal(e.phaseTurn, r.turn);
    assert.match(hint, /[ก-๙]/);
    const pattern = Array.from(seq, (_, i) => Q.intent({ ...r, turn: r.turn + i }, e).type.toString(12)).join(
      "",
    );
    assert.equal(pattern, seq);
    seen.add(pattern);
    e.hp = e.max;
    Q.act(r, -2);
    assert.equal(e.phase, 2);
  }
  assert.equal(seen.size, 6);
});
test("V14: free fusion crossing half updates the forecast before the next action", () => {
  const r = fight(2);
  r.rank[8] = 1;
  r.v.fusionCd = 0;
  const e = Q.foe(r, 17, "boss");
  r.enemies = [e];
  e.hp = 500;
  e.max = 1000;
  Q.castFusion(r);
  assert.equal(e.phase, 2);
  assert.equal(e.hp, 490);
  assert.equal(r.pet, 1);
  assert.equal(r.turn, 1);
  r.v.fusionCd = 0;
  Q.castFusion(r);
  assert.equal(e.hp, 475);
  assert.equal(r.pet, 1);
});
test("V14: legacy talents, daily fairness and one-time achievements", () => {
  const p = Q.profile();
  p.talents = [3, 2, 1];
  delete p.achievements;
  const r = Q.start(0, p, 0, 8);
  assert.deepEqual(r.talents, [3, 2, 1, 0, 0, 0, 0, 0]);
  r.found = [1];
  Q.track(p, r, r);
  Q.track(p, r, r);
  assert.equal(p.pts, 1);
  assert.deepEqual(p.achievements, [0]);
  p.talents = Array(8).fill(2);
  const b = Q.start(0, p, 1, 8);
  assert.equal(b.cap, 20);
  assert.equal(b.guard, 2);
  assert.equal(b.charge, 4);
  assert.deepEqual(Q.start(4, p, 0, 8).talents, Array(8).fill(0));
});
test("V14: shrine curse grants exactly one new rare relic and respects HP floor", () => {
  const r = fight(4);
  r.room = "shrine";
  r.screen = "event";
  const idx = Q.eventOptions(r).length - 2;
  r.max = 68;
  r.hp = 68;
  Q.event(r, idx);
  assert.equal(r.screen, "event");
  assert.equal(r.relics.length, 0);
  r.max = r.hp = 130;
  Q.event(r, idx);
  assert.equal(r.max, 112);
  assert.equal(r.hp, 112);
  assert.equal(r.relics.length, 1);
  assert.ok(r.relics[0] >= 16);
  assert.equal(r.screen, "map");
  Q.event(r, idx);
  assert.equal(r.max, 112);
});

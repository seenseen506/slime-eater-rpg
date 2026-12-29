import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { Box3, Group } from "three";
import * as Q from "../app/quest.ts";
import { pairIcon } from "../app/ux.ts";
import { feastCharm, landmark } from "../app/expeditionArt.ts";
const run = (mode = 0, starter = 1, seed = 702) => Q.start(mode, Q.profile(), starter, seed, "2026-12-22");
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
const map = (r, floor) => Object.assign(r, { floor, screen: "map", enemies: [], target: 0 });
const enter = (r, lane) => {
  const route = Q.routes(r).find((x) => x.lane === lane);
  assert.ok(route);
  Q.enter(r, route);
};
const win = (r) => {
  r.enemies[0].hp = 1;
  Q.eat(r);
};

test("V27: six training stages start all three phases, never transferring progress", () => {
  for (let z = 0; z < 6; z++)
    for (let p = 1; p <= 3; p++) {
      const r = Q.practice(z, z, p),
        b = r.enemies[0];
      assert.equal(b.id, z * 6 + 5);
      assert.equal(b.phase, p);
      assert.equal(r.rank[z], 5);
      assert.equal(r.v.practice, p);
      const profile = Q.profile();
      r.enemies = [b];
      win(r);
      assert.equal(r.screen, "clear");
      assert.equal(r.score, 0);
      Q.track(profile, r, null);
      assert.deepEqual(profile, Q.profile());
    }
});
test("V27: chapter offsets, all 24 event visuals, delivery, bazaar and local boss bonus", () => {
  const ids = new Set();
  for (let z = 0; z < 6; z++) {
    const seen = new Set();
    for (let seed = 1; seed < 200 && seen.size < 2; seed++) {
      let r = map(run(0, 0, seed), 5 + z * 10);
      r.lane = 0;
      const first = Q.episode(r);
      if (seen.has(first.npc)) continue;
      seen.add(first.npc);
      enter(r, 2);
      assert.equal(r.room, "traveller");
      const art = () => {
        const ep = Q.episode(r);
        ids.add(ep.id);
        const group = new Group();
        const animate = landmark(group, r, z, [], 100 + ep.id);
        animate(0.31);
        assert.ok(!new Box3().setFromObject(group).isEmpty());
      };
      art();
      Q.event(r, 0);
      enter(r, 1);
      win(r);
      assert.equal(r.screen, "reward");
      Q.reward(r, 2);
      r = reload(r);
      assert.ok(r.v.delivered);
      enter(r, 1);
      win(r);
      Q.reward(r, 2);
      enter(r, 2);
      art();
      const next = Q.episode(r);
      assert.ok(next.ready);
      assert.equal(first.npc, next.npc);
      assert.equal(next.id, first.id + 1);
      const gold = r.gold;
      Q.event(r, 0);
      assert.equal(r.gold, gold);
      assert.equal(r.v.friends[first.npc], 1);
      enter(r, 0);
      assert.equal(r.room, "secret");
      r.gold = 270;
      const [a, b] = Q.hiddenStock(r);
      assert.ok(Q.market(r, a));
      assert.ok(!Q.market(r, b));
      assert.equal(r.gold, 145);
      Q.event(r, 0);
      assert.equal(r.floor, z * 10 + 10);
      const normal = structuredClone(r);
      normal.v.helped = -1;
      enter(normal, 1);
      enter(r, 1);
      assert.equal(r.enemies[0].atk, Math.floor(normal.enemies[0].atk * 0.85));
    }
  }
  assert.equal(ids.size, 24);
});
test("V27: missed delivery requires payment, returning customer discount is run-local", () => {
  const r = map(run(), 8);
  enter(r, 2);
  const e = Q.episode(r);
  r.gold = 0;
  Q.event(r, 0);
  assert.equal(r.screen, "event");
  r.v.friends[e.npc] = 2;
  r.gold = 70;
  assert.equal(Q.episode(r).price, 70);
  Q.event(r, 0);
  assert.equal(r.gold, 0);
  assert.equal(r.v.helped, 0);
  assert.equal(Q.episode(run(5), 8), null);
});
test("V27: all new mixed charms have a model, apply the advertised opening and last one fight", () => {
  const checks = [
    (r) => r.guard >= 12 && r.roots === 3,
    (r, e) => r.pet > 0 && e.venom >= 5,
    (r, e) => r.roots === 4 && e.cold === 1,
    (r, e) => r.guard >= 22 && e.cold === 1,
    (r) => r.dodge && r.guard >= 10,
    (r) => r.dodge && r.charge >= 30,
    (r, e) => e.burn >= 4 && r.v.steam,
    (r, e) => e.burn >= 4 && r.charge >= 35,
    (r, e) => e.burn >= 3 && r.hp >= 72,
    (r, e) => e.burn >= 3 && r.mp >= 6,
    (r, e) => e.venom >= 6 && r.hp >= 66,
    (r, e) => e.mark === 3 && r.guard >= 16,
    (r, e) => r.dodge && e.venom >= 4,
    (r) => r.charge >= 25 && r.guard >= 18,
    (r, e) => r.hp >= 75 && e.mark === 3,
  ];
  assert.equal(Q.feastRecipes.length, 18);
  for (const [i, recipe] of Q.feastRecipes.entries()) {
    const [a, b] = recipe.pair;
    assert.equal(Q.feastResult(b, a).recipe, i);
    assert.ok(!new Box3().setFromObject(feastCharm(-1, i, 0)).isEmpty());
    if (i < 3) continue;
    let r = map(run(0, 5), 2);
    r.hp = 50;
    r.mp = 0;
    r.v.feast = { element: b, id: Q.names.findIndex((_, id) => Q.DNA(id) === b), recipe: i, rooms: 1 };
    r = reload(r);
    enter(r, 1);
    assert.equal(r.v.mixActive, i);
    assert.ok(checks[i - 3](r, r.enemies[0]), recipe.name);
    win(r);
    assert.equal(r.v.mixActive, -1);
  }
});
test("V27: short run can immediately complete each offered recipe, daily kits are fair", () => {
  for (const base of Q.quickBases) {
    const r = Q.start(2, Q.profile(), 0, 100, "2026-12-21", 0, base);
    assert.equal(r.rank[0], 2);
    assert.equal(Q.rankGain(r), 3);
    win(r);
    assert.equal(r.v.feast.recipe, Q.feastResult(base, 6).recipe);
    assert.ok(r.v.feast.recipe >= 0);
  }
  const d = "2026-12-21",
    p = Q.profile();
  p.talents.fill(3);
  assert.deepEqual(Q.start(4, p, 7, 1, d, 5), Q.start(4, Q.profile(), 2, 300, d));
});
test("V27: V26 saves keep legacy oath and choices; repeated contracts diminish and stack", () => {
  const old = run(1);
  old.oath = 0;
  for (const k of ["edges", "practice", "friends", "pacts", "wager", "marketFloor", "contract", "helped"])
    delete old.v[k];
  const r = reload(old);
  assert.deepEqual(r.v.edges, {});
  assert.deepEqual(r.v.pacts, [1, 0, 0]);
  r.screen = "oath";
  Q.pledge(r, 1);
  Q.pledge(r, 2);
  assert.deepEqual(r.v.pacts, [1, 1, 0]);
  r.screen = "oath";
  Q.pledge(r, 0);
  assert.deepEqual(reload(r).v.pacts, [2, 1, 0]);
  assert.match(Q.pactLabel(r, 0), /73.3%/);
});
test("V27: workshop charges only once, modifies targeting, splices a real partner, settles stakes", () => {
  let r = map(run(0, 0), 2);
  r.gold = 500;
  const [s, t] = r.skills;
  assert.equal(Q.forgeEdge(r, 48, 1), false);
  assert.ok(Q.forgeEdge(r, s, 2));
  assert.ok(!Q.forgeEdge(r, s, 1));
  assert.ok(Q.forgeEdge(r, t, 1));
  assert.equal(Q.skill(r, s).all, true);
  assert.equal(Q.skill(r, t).all, false);
  r.v.dna[0] = 2;
  assert.ok(!Q.splice(r, 0, 10));
  assert.ok(Q.splice(r, 0, 1));
  assert.ok(!Q.splice(r, 0, 1));
  assert.deepEqual(r.v.dna.slice(0, 2), [1, 1]);
  assert.ok(Q.wager(r, 30));
  assert.ok(!Q.wager(r, 60));
  r = reload(r);
  assert.equal(r.gold, 265);
  enter(r, 1);
  assert.ok(!Q.wager(r, 30));
  win(r);
  assert.equal(r.gold, 325 + Q.victoryGold(r.room));
  assert.equal(r.v.wager, 0);
  Q.reward(r, 2);
  assert.ok(Q.wager(r, 60));
  enter(r, 1);
  r.turn = 4;
  const before = r.gold;
  win(r);
  assert.equal(r.gold, before + Q.victoryGold(r.room));
  assert.equal(r.v.wager, 0);
});
test("V27: nightmare feints signal the counter and stun still wins", () => {
  const r = Q.practice(5, 3, 2);
  r.mode = 5;
  r.turn = 4;
  const boss = r.enemies[0];
  assert.equal(Q.intent(r, boss).type, 1);
  assert.match(Q.bossSignal(r, boss), /70%/);
  const defend = structuredClone(r);
  Q.act(r, -1);
  Q.act(defend, -2);
  assert.ok(r.hp > defend.hp);
  boss.stun = 1;
  assert.equal(Q.intent(r, boss).type, 12);
});
test("V27: every fusion and field icon resolves to a crisp pixel asset", () => {
  const files = new Set();
  const check = (path) => {
    const url = new URL("../public" + path, import.meta.url);
    assert.ok(existsSync(url), path);
    assert.ok(readFileSync(url, "utf8").includes("<svg"));
    files.add(path);
  };
  for (let a = 0; a < 12; a++)
    for (let b = a + 1; b < 12; b++) {
      const k = Q.synergies.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
      const icon = pairIcon(a, b, k);
      assert.equal(icon, pairIcon(b, a, k));
      check(icon);
    }
  assert.equal(files.size, 66);
  for (const [k, n] of Object.entries({ tech: 12, story: 24, elite: 9, oath: 3, weather: 6 }))
    for (let i = 0; i < n; i++) check("/icons/expedition/" + k + i + ".svg");
  for (const k of ["forge", "lab", "wager", "pierce", "fan", "training", "market", "letter"])
    check("/icons/expedition/" + k + ".svg");
  for (let i = 0; i < Q.feastRecipes.length; i++) check("/icons/feasts/" + i + ".svg");
});

test("V27: pixel runs are centred with safe margins on the 24px grid", () => {
  const groups = { tech: 12, story: 24, elite: 9, oath: 3, weather: 6 };
  const paths = Object.entries(groups).flatMap(([k, n]) => Array.from({ length: n }, (_, i) => k + i));
  paths.push("forge", "lab", "wager", "pierce", "fan", "training", "market", "letter");
  for (let a = 0; a < 12; a++)
    for (let b = a + 1; b < 12; b++) {
      if (!Q.synergies.some(([x, y]) => (x === a && y === b) || (x === b && y === a)))
        paths.push("pair" + a + "-" + b);
    }
  const files = paths
    .map((k) => "expedition/" + k)
    .concat(Q.feastRecipes.slice(3).map((_, i) => "feasts/" + (i + 3)));
  assert.equal(files.length, 119);
  for (const file of files) {
    const data = readFileSync(new URL("../public/icons/" + file + ".svg", import.meta.url), "utf8");
    const pts = [...data.matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/g)];
    assert.ok(pts.length > 10, file);
    const xs = pts.flatMap(([, x, , w]) => [+x, +x + +w - 1]),
      ys = pts.map(([, , y]) => +y);
    for (const coords of [xs, ys]) {
      const lo = Math.min(...coords),
        hi = Math.max(...coords);
      assert.ok(lo >= 1 && hi <= 22 && Math.abs(lo + hi - 23) <= 1, file);
    }
  }
});

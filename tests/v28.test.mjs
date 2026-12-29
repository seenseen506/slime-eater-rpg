import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { Box3, Group } from "three";
import * as Q from "../app/quest.ts";
import * as U from "../app/ux.ts";
import { catalog } from "../app/iconBook.ts";
import { bestiary } from "../app/bestiary.ts";
import { graft } from "../app/expeditionArt.ts";
const start = (mode = 0) => Q.start(mode, Q.profile(), 0, 616, "2026-12-22");
const reload = (r) => Q.migrate(JSON.parse(JSON.stringify(r)));
const at = (r, floor) => Object.assign(r, { screen: "map", floor, lane: 1, enemies: [], target: 0 });
function fight(r, lane) {
  const route = Q.routes(r).find((x) => x.lane === lane);
  assert.ok(route);
  Q.enter(r, route);
  assert.equal(r.screen, "battle");
}
function finish(r) {
  for (const e of r.enemies) e.hp = 1;
  for (let i = 0; i < 2 && r.screen === "battle"; i++) Q.eat(r);
  assert.equal(r.screen, "reward");
}
test("V28: all six regions keep their original boss and gate a single optional secret boss behind the mini hunt", () => {
  for (const mode of [0, 1, 5])
    for (let z = 0; z < 6; z++) {
      let r = at(start(mode), z * 10 + 7);
      const base = 36 + z * 4;
      assert.equal(
        Q.routes(r, 2).some((n) => Q.secretBoss(n.enemy)),
        false,
      );
      r.lane = 2;
      fight(r, 0);
      assert.equal(r.last, base + 2);
      finish(r);
      assert.match(r.prize, /เปิดทางบอสลับ/);
      Q.reward(r, 2);
      r = reload(r);
      assert.ok(r.v.dna[19 + z * 2]);
      assert.equal(r.floor, z * 10 + 8);
      fight(r, 0);
      assert.deepEqual(
        r.enemies.map((e) => e.id),
        [base, base + 1],
      );
      assert.ok(Q.linkNote(r).includes(Q.names[base + 1]));
      r.enemies[1].stun = 1;
      assert.equal(Q.linkNote(r), "");
      r.enemies[1].stun = 0;
      finish(r);
      Q.reward(r, 0);
      r = reload(r);
      assert.equal(Q.huntOpen(r), true);
      const options = Q.routes(r);
      assert.ok(options.some((n) => n.kind === "camp"));
      assert.equal(options.filter((n) => Q.secretBoss(n.enemy)).length, 1);
      fight(r, 1);
      assert.equal(r.last, base + 3);
      const before = r.gold;
      finish(r);
      assert.ok(r.gold - before >= 75 + Q.victoryGold("elite"));
      Q.reward(r, 0);
      assert.equal(r.screen, "map");
      assert.equal(Q.huntOpen(r), false);
      assert.equal(Q.routes(r)[0].enemy, z * 6 + 5);
    }
});
test("V28: all 61 species have valid intents, affinities, drops and portraits", () => {
  const r = start(),
    ids = new Set();
  for (let z = 0; z < 6; z++)
    for (const id of Q.speciesIn(z)) {
      assert.equal(Q.speciesZone(id), z);
      ids.add(id);
      const e = Q.foe(r, id, "fight");
      for (let t = 1; t <= 10; t++) {
        r.turn = t;
        const { type, amount, label } = Q.intent(r, e);
        assert.ok(label && Number.isFinite(amount) && Number.isInteger(type), Q.names[id]);
      }
      assert.ok(Q.feastNames[Q.DNA(id)]);
      assert.ok(Q.organs[Q.organFor(id)]);
      assert.ok(existsSync(new URL("../public/v9/m" + id + ".webp", import.meta.url)));
    }
  assert.equal(ids.size, 61);
  assert.equal(ids.size, Q.names.length);
});
test("V28: each new model animates in full and economy quality with stable finite bounds", () => {
  for (const low of [true, false])
    for (let id = 36; id < 61; id++) {
      const m = bestiary(id, low);
      for (const [t, a] of [
        [0, 0],
        [0.56, 1],
        [1.3, 0],
      ]) {
        m.animate(t, a, a ? 3 : 1);
        const bb = new Box3().setFromObject(m.root);
        assert.ok(!bb.isEmpty() && [...bb.min, ...bb.max].every(Number.isFinite), Q.names[id]);
      }
    }
});
test("V28: practice all 18 secret boss phases without altering scores, unlocks or the Boss Rush run", () => {
  for (let z = 0; z < 6; z++)
    for (let phase = 1; phase <= 3; phase++) {
      const r = Q.practice(0, z, phase, true),
        e = r.enemies[0];
      assert.equal(e.id, 39 + z * 4);
      assert.equal(e.phase, phase);
      if (phase > 1) assert.equal(Q.bossSignal(r, e), Q.shadowPatterns[z][1]);
      assert.ok(Q.intent(r, e).label);
      Q.act(r, -2);
      e.hp = 1;
      e.shield = 0;
      Q.eat(r);
      assert.equal(r.screen, "clear");
      const p = Q.profile();
      Q.track(p, r, null);
      assert.deepEqual(p, Q.profile());
      assert.equal(r.score, 0);
    }
});
test("V28: 18-organ saves retain equipment, 12 additional organs have two sources each and visible grafts", () => {
  const old = start();
  old.v.dna = Array(18).fill(0);
  old.v.dna[17] = 3;
  old.v.body = [17];
  delete old.v.keyFloor;
  const r = reload(old);
  assert.equal(r.v.dna.length, 30);
  assert.equal(r.v.keyFloor, -1);
  assert.equal(r.v.dna[17], 3);
  assert.deepEqual(r.v.body, [17]);
  for (let k = 18; k < 30; k++) {
    assert.equal(r.v.dna[k], 0);
    assert.equal(Q.organSources(r, k).length, k === 29 ? 3 : 2);
    const root = new Group();
    graft(root, [k]);
    assert.ok(!new Box3().setFromObject(root).isEmpty());
    assert.ok(Q.organText(k, 4) && Q.organText(k, 1));
  }
  assert.deepEqual(Q.activeMutations(r), []);
  r.primary = 11;
  r.rank[11] = 5;
  for (const [i, m] of Q.mutations.entries()) {
    r.v.body = [...m.pair];
    for (const k of m.pair) r.v.dna[k] = 4;
    assert.ok(Q.activeMutations(r).includes(i));
  }
});
test("V28: complete icon index with descriptions, 66 pair icons, no duplicates, no clipping", () => {
  const entries = catalog(Q, U);
  const dir = new URL("../public/icons/", import.meta.url);
  const all = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".svg"));
  assert.equal(entries.length, 887);
  assert.deepEqual(new Set(entries.map((x) => x.image)), new Set(all.map((f) => "/icons/" + f)));
  assert.equal(entries.filter((x) => x.group === "Fusion").length, 66);
  const data = new Set();
  for (const x of entries) {
    assert.ok(x.name && x.line && x.detail && !x.detail.includes("undefined"), x.image);
    const icon = readFileSync(new URL("../public" + x.image, import.meta.url), "utf8");
    assert.ok(!data.has(icon), x.image);
    data.add(icon);
    assert.match(icon, /viewBox="0 0 24 24"/);
    const rows = [...icon.matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/g)];
    assert.ok(rows.length > 10, x.image);
    for (const pts of [rows.flatMap(([, a, , b]) => [+a, +a + +b - 1]), rows.map(([, , y]) => +y)]) {
      const lo = Math.min(...pts),
        hi = Math.max(...pts);
      assert.ok(lo >= 1 && hi <= 22 && Math.abs(lo + hi - 23) <= 1, x.image);
    }
  }
});

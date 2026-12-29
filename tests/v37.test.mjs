import test from "node:test";
import assert from "node:assert/strict";
import { Group, Vector3 } from "three";
import * as Q from "../app/quest.ts";
import { momentFor, duration, idle, motionTime, reactions } from "../app/motion.ts";
import { impactStage } from "../app/impact.ts";

const playback = { speed: 1, calm: false, instant: false };
const start = (p = 0) => Q.start(0, Q.profile(), p, 109);
test("V37 timing and response telemetry preserve every combat result across paths", () => {
  const poses = new Set();
  for (let path = 0; path < 12; path++) {
    poses.add(JSON.stringify(idle(path, 2, false)));
    assert.equal(idle(path, 3, true).stretch, 1);
    const src = start(path);
    for (const action of [-1, -2, ...src.skills, -3]) {
      src.ult = 100;
      const expected = structuredClone(src);
      Q.act(expected, action);
      for (const options of [1, 1.5, 2, 3]
        .map((speed) => ({ ...playback, speed }))
        .concat([
          { ...playback, calm: true },
          { ...playback, instant: true },
        ])) {
        const run = structuredClone(src),
          actors = [...run.enemies],
          events = [];
        Q.act(run, action, events);
        const ms = duration(options);
        assert.equal(ms, options.instant || options.calm ? 0 : 710 / options.speed);
        for (const heavy of [true, false]) {
          let last = 0;
          for (let i = 0; i <= 10; i++) {
            const t = motionTime((ms * i) / 10, 0, ms, heavy);
            assert.ok(t >= last && t <= 1);
            last = t;
          }
          assert.ok(last > 0.9999);
        }
        reactions(src, actors);
        momentFor(src, run, options, 0, Q);
        assert.deepEqual(run, expected);
      }
    }
  }
  assert.equal(poses.size, 12);
});
test("V37 dodge is an actual response, break and stagger attach to the affected instance", () => {
  const r = start(9),
    events = [];
  r.v.evade = true;
  const old = structuredClone(r);
  const foe = r.enemies[0];
  Q.act(r, -1, events);
  assert.ok(events.some((e) => e.kind === "dodge" && e.foe === foe && !e.lost));
  old.enemies.push(structuredClone(old.enemies[0]));
  const second = { ...foe, broken: true, counterAt: old.turn };
  assert.deepEqual(
    reactions(old, [foe, second]).map((v) => [v.broken, v.stagger]),
    [
      [false, false],
      [true, true],
    ],
  );
});
test("V37 moments only fire on transitions and honor both motion switches", () => {
  const r = start();
  const seen = (run, prior = r) => momentFor(prior, run, playback, 123, Q)?.kind;
  assert.equal(seen(r), undefined);
  for (const id of Q.names.keys()) {
    if (!Q.boss(id)) continue;
    const next = start();
    Object.assign(next.enemies[0], { id, phase: 1 });
    assert.equal(seen(next), "arrival");
    const after = structuredClone(next);
    after.enemies[0].phase = 2;
    assert.equal(seen(after, next), "phase");
    assert.equal(seen(after, after), undefined);
    for (const key of ["calm", "instant"])
      assert.equal(momentFor(next, after, { ...playback, [key]: true }, 0, Q), null);
  }
  for (const rank of [2, 5, 20]) {
    const n = start();
    n.rank[0] = rank;
    assert.equal(seen(n), "evolve");
  }
  for (const id of Q.relics.keys())
    assert.equal(seen({ ...r, relics: [id] }), id >= 32 ? "legend" : undefined);
  assert.equal(seen({ ...r, screen: "reward" }), "victory");
  assert.equal(seen({ ...r, screen: "loss" }), "defeat");
});
test("V37 both tiers draw distinct skill, mutation, duo, modular and cinematic geometry in fixed pools", () => {
  for (const low of [false, true]) {
    const stage = impactStage(new Group(), low);
    const pools = stage.root.children;
    const ids = pools.map((m) => m.geometry.id);
    const h = new Vector3(-1.4, 0.06, 0),
      t = new Vector3(1.4, 0.06, 0);
    function signature(cue, movie) {
      stage.update(cue, 0.47, h, t, true, movie, 0.47);
      assert.ok(stage.root.visible && pools.some((m) => m.count));
      return pools
        .map((m) => {
          assert.ok(m.count <= m.instanceMatrix.count);
          return [
            [m.instanceMatrix, 16],
            [m.instanceColor, 3],
          ]
            .map(([attribute, width]) => {
              if (!m.count) return "";
              const used = attribute.array.subarray(0, width * m.count);
              assert.ok(used.every(Number.isFinite));
              return used.join(",");
            })
            .join("/");
        })
        .join("|");
    }
    const moves = new Set(),
      pairs = new Set(),
      ults = new Set(),
      regular = new Set();
    const r = start();
    let stars = 0;
    for (let path = 0; path < 12; path++) {
      r.primary = path;
      ults.add(signature({ type: -3, path }));
      for (let k = 0; k < 4; k++) {
        const type = 4 * path + k;
        for (const mutation of [undefined, ...Q.skillMutations[type].keys()]) {
          moves.add(signature({ type, path, mutation, guard: k === 2 }));
        }
      }
      for (let secondary = path + 1; secondary < 12; secondary++) {
        r.rank.fill(0);
        r.rank[path] = r.rank[secondary] = 1;
        const info = Q.fusionInfo(r);
        if (info.star) stars++;
        const cue = { type: -3, fusion: info.action, path, secondary };
        regular.add(signature(cue));
        pairs.add(signature({ ...cue, duo: info.star ? info.index : undefined }));
      }
    }
    assert.deepEqual([moves.size, ults.size, regular.size, pairs.size, stars], [192, 12, 66, 66, 24]);
    assert.notEqual(signature({ type: -4, path: 4 }), signature({ type: -4, path: 4, feast: true }));
    const scenes = ["arrival", "phase", "evolve", "legend", "victory", "defeat"].map((kind) =>
      signature(null, { kind, reward: 49 }),
    );
    assert.equal(new Set(scenes).size, 6);
    for (const enabled of [true, false]) {
      stage.update(null, 1, h, t, enabled, { kind: "legend" }, enabled ? 1 : 0.5);
      assert.equal(stage.root.visible, false);
    }
    assert.deepEqual(
      pools.map((m) => m.geometry.id),
      ids,
    );
    for (const pool of pools) {
      pool.dispose();
      pool.geometry.dispose();
    }
    pools[0].material.dispose();
  }
});

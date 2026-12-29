import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import * as Q from "../app/quest.ts";
import { form } from "../app/forms.ts";
import { wild } from "../app/wild.ts";
import { dunes } from "../app/dunes.ts";
import { abyss } from "../app/abyss.ts";
import { bestiary } from "../app/bestiary.ts";
import { outfit } from "../app/regalia.ts";
import { graft } from "../app/expeditionArt.ts";
import { makeVillage } from "../app/village.ts";
import { places } from "../app/hamlet.ts";
import { adaptiveResolution } from "../app/resolution.ts";
import * as Art from "../app/diorama.ts";

function release(root) {
  const resources = new Set();
  root.traverse((m) => {
    if (m.isInstancedMesh) resources.add(m);
    if (m.geometry) resources.add(m.geometry);
    if (m.material) resources.add(m.material);
  });
  for (const item of resources) item.dispose();
}
const actor = (id, low) =>
  id >= 36 ? bestiary(id, low) : outfit((id < 12 ? wild : id < 24 ? dunes : abyss)(id, low), id, low);
function validate(root) {
  root.updateMatrixWorld(true);
  root.traverse((m) => {
    assert.ok(m.matrixWorld.elements.every(Number.isFinite), m.name);
    if (m.isInstancedMesh) assert.ok(m.instanceMatrix.array.every(Number.isFinite));
  });
}
test("V36 · expressions and pixel embroidery on all 48 forms, including low tier", () => {
  for (const low of [true, false])
    for (let id = 0; id < 12; id++)
      for (let stage = 0; stage < 4; stage++) {
        const { root, animate } = form(Q.palettes[Q.palette(id)], id, stage, -1, low);
        const badge = root.getObjectByName("lineage-" + id + "-" + stage);
        assert.ok(badge.count >= 10 && badge.count <= badge.instanceMatrix.count);
        let skin;
        root.traverse((m) => {
          if (m.material?.uniforms?.heart) skin = m.material;
        });
        assert.equal(skin.transparent, !low);
        for (const [name, hit, hp, pain, won] of [
          ["neutral", 0, 1, 0, false],
          ["critical", 0, 0.12, 0, false],
          ["angry", 1, 0.12, 0, false],
          ["hurt", 0, 0.12, 1, false],
          ["joy", 0, 0.12, 0, true],
        ]) {
          Object.assign(root.userData, { pain, won });
          animate(0.8, hit, hp);
          assert.equal(root.userData.expression, name);
          validate(root);
        }
        release(root);
      }
  const starter = form("prism", -1, 0, -1, true);
  starter.animate(0, 0, 1);
  release(starter.root);
});
test("V36 · organ sockets, all legendary tiers and no decorations for ordinary loot", () => {
  const root = new T.Group();
  assert.equal(Art.starMantle(root, [1, 31]), undefined);
  const loot = Q.relics.map((_, i) => i).filter((i) => i >= 32);
  const pulse = Art.starMantle(root, loot);
  assert.deepEqual(root.getObjectByName("legendary-mantle").userData.relics, loot);
  pulse(2, 0.8);
  validate(root);
  release(root);
  for (let id = 0; id < Q.organs.length; id++) {
    const r = new T.Group(),
      ids = [id, (id + 1) % 30, (id + 2) % 30, (id + 3) % 30];
    graft(r, ids);
    ids.forEach((key, slot) => {
      const m = r.getObjectByName("organ-" + key);
      assert.equal(m.userData.slot, slot);
      assert.ok(!new T.Box3().setFromObject(m).isEmpty());
    });
    validate(r);
    release(r);
  }
});
test("V36 · profiles cover 61 enemies, all bosses unfold in phase two and elites gain geometry", () => {
  assert.equal(Art.profiles.length, Q.names.length);
  assert.equal(new Set(Art.profiles.map((v) => v.join())).size, 61);
  for (let id = 0; id < Q.names.length; id++) {
    assert.equal(Art.isSovereign(id), Q.boss(id));
    const root = new T.Group(),
      base = new T.Group();
    const move = Art.decorateFoe(root, id, true, false);
    Art.decorateFoe(base, id, false, true);
    const shape = root.getObjectByName("crest-" + id);
    assert.ok(shape.geometry.attributes.position.count > base.children[0].geometry.attributes.position.count);
    const ids = root.children.map((x) => x.geometry.id);
    for (const phase of [1, 2, 3, 1]) {
      move(0.48, 0.3, phase);
      if (Q.boss(id)) assert.equal(root.children[1].visible, phase >= 2);
      validate(root);
      assert.deepEqual(
        ids,
        root.children.map((x) => x.geometry.id),
      );
    }
    release(root);
    release(base);
  }
});

const layouts = [
  [320, 265],
  [390, 250],
  [768, 480],
  [844, 293],
  [1024, 768],
  [1366, 768],
  [1920, 1080],
];
function inspectBounds(root, pair, boss, tag, attack = false) {
  const bounds = new T.Box3().setFromObject(root, true);
  for (const [w, h] of layouts) {
    const wide = w > 900 && w / h > 1.01;
    const camera = new T.PerspectiveCamera(34, w / h, 0.1, 110);
    camera.zoom = Art.combatFraming(w / h, wide, pair, boss, attack ? 1.125 : 1);
    camera.setViewOffset(w, h, wide ? w * 0.194 : 0, h * (wide ? -0.006 : h < 280 ? -0.075 : -0.035), w, h);
    camera.position.set(0, 3.5, 9);
    camera.lookAt(0, 1.05, 0);
    camera.updateMatrixWorld();
    // Test the actual mesh when a conservative corner is out of bounds.
    let safe = true;
    for (const x of [bounds.min.x, bounds.max.x])
      for (const y of [bounds.min.y, bounds.max.y])
        for (const z of [bounds.min.z, bounds.max.z]) {
          const pt = new T.Vector3(x, y, z).project(camera);
          if (Math.abs(pt.x) >= 0.96 || Math.abs(pt.y) >= 0.96) safe = false;
        }
    if (safe) continue;
    const p = new T.Vector3(),
      mat = new T.Matrix4(),
      local = new T.Matrix4();
    let maxX = 0,
      maxY = 0;
    root.traverseVisible((m) => {
      if (!m.isMesh) return;
      const pos = m.geometry.attributes.position;
      for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) {
        mat.copy(m.matrixWorld);
        if (m.isInstancedMesh) {
          m.getMatrixAt(i, local);
          mat.multiply(local);
        }
        mat.premultiply(camera.matrixWorldInverse).premultiply(camera.projectionMatrix);
        for (let j = 0; j < pos.count; j++) {
          p.fromBufferAttribute(pos, j).applyMatrix4(mat);
          if (Math.abs(p.x) > Math.abs(maxX)) maxX = p.x;
          if (Math.abs(p.y) > Math.abs(maxY)) maxY = p.y;
        }
      }
    });
    p.set(maxX, maxY, 0);
    assert.ok(Math.abs(p.x) < 1 && Math.abs(p.y) < 1, [tag, w, h, p.x, p.y].join(" "));
  }
}
test("V36 · projected combat bounds on seven desktop, tablet and phone layouts", () => {
  for (const low of [true, false])
    for (let id = 0; id < Q.names.length; id++) {
      const m = actor(id, low),
        boss = Q.boss(id);
      const pose = Art.decorateFoe(m.root, id, true, low);
      pose(0.3, 0, boss ? 3 : 1);
      m.animate(0.3, 0, boss ? 3 : 1);
      for (const [pair, i] of [
        [false, 0],
        [true, 0],
        [true, 1],
      ]) {
        const lane = Art.battleSlot(pair, i, boss);
        m.root.scale.setScalar(lane.scale * (boss ? 1.084 : 1));
        m.root.rotation.y = -0.53;
        m.root.position.set(lane.x, id === 11 ? 0.55 : 0.06, lane.z);
        inspectBounds(m.root, pair, boss, "enemy " + id + " " + i);
        pose(2, 1, boss ? 3 : 1);
        m.animate(2, 1, boss ? 3 : 1);
        m.root.rotation.set(0.12, -0.73, 0.12);
        m.root.scale.multiplyScalar(1.035);
        m.root.position.x -= 0.28;
        m.root.position.y += 0.32;
        inspectBounds(m.root, pair, boss, "reply " + id + " " + i);
        pose(0.6, 0, boss ? 3 : 1);
        m.animate(0.6, 0, boss ? 3 : 1);
        m.root.rotation.set(0, -0.53, -0.11);
        m.root.scale.multiplyScalar(1.03);
        m.root.position.x += 0.47;
        m.root.position.y -= 0.32;
        inspectBounds(m.root, pair, boss, "strike " + id + " " + i, true);
        m.root.rotation.set(0, -0.53, 0);
      }
      release(m.root);
    }
  for (const low of [true, false])
    for (let id = 0; id < 12; id++)
      for (let stage = 0; stage < 4; stage++) {
        const m = outfit(form("grove", id, stage, -1, low, true, true, [3, 3, 3, 3]), id, low, true, stage);
        graft(m.root.getObjectByName("gel-body"), [0, 4, 20, 23]);
        Art.starMantle(m.root, [33, 38, 41, 47])(0.5, 0);
        m.animate(0.5, 0, 1);
        m.root.rotation.y = 0.54;
        for (const pair of [false, true]) {
          m.root.scale.setScalar(pair ? 0.834 : 0.89);
          m.root.position.set(pair ? -1.59 : -1.48, 0.06, 0);
          inspectBounds(m.root, pair, false, "hero " + id + " " + stage);
          m.animate(0.38, 1, 1);
          m.root.rotation.z = -0.09;
          m.root.position.x += 0.17;
          m.root.position.y += 0.4;
          m.root.scale.y *= 1.1;
          inspectBounds(m.root, pair, false, "cast " + id + " " + stage, true);
          m.root.rotation.z = 0;
          m.animate(0.5, 0, 1);
        }
        release(m.root);
      }
});
test("V36 · weather batches, dedicated boss scenery and reduced effects", () => {
  for (let z = 0; z < 6; z++)
    for (let w = 0; w < 6; w++)
      for (const low of [true, false]) {
        const root = new T.Group();
        const tick = Art.weatherLayer(root, z, w, low);
        const court = Art.bossCourt(root, 6 * z + 5, low);
        assert.equal(root.children.length, 4);
        const ids = root.children.map((m) => m.geometry.id);
        tick(6, true);
        court(6, 2);
        validate(root);
        tick(8, false);
        assert.equal(root.children[0].visible, false);
        assert.equal(root.children[1].visible, false);
        assert.deepEqual(
          ids,
          root.children.map((m) => m.geometry.id),
        );
        release(root);
      }
});
test("V36 · villagers animate without per-frame geometry creation, then free their buffers", () => {
  for (const tall of [false, true]) {
    const v = makeVillage(tall, places);
    for (const role of ["smith", "courier", "scholar"]) {
      const m = v.scene.getObjectByName(role);
      const before = m.matrixWorld.clone();
      v.pose(0.37);
      validate(v.scene);
      assert.ok(!before.equals(m.matrixWorld));
      v.pose(0.8);
      validate(v.scene);
    }
    let freed = 0;
    const children = v.land.children;
    for (const m of children) m.geometry.addEventListener("dispose", () => freed++);
    v.dispose();
    assert.equal(freed, children.length);
    assert.equal(freed, 5);
  }
});
test("V36 · automatic quality uses a 60 Hz frame budget with sustained recovery", () => {
  const res = adaptiveResolution(60);
  for (let i = 0; i < 40; i++) res.sample(31);
  assert.equal(res.ratio, 1);
  for (let i = 0; i < 120; i++) res.sample(16.7);
  assert.equal(res.ratio, 1.3);
});

test("V36 · combat body clearances for a lunge, recoil and paired depth lanes", () => {
  // Capsule footprints exclude weapons, spell effects and the deliberate swallowing animation.
  for (const pair of [false, true])
    for (const boss of [false, true]) {
      const a = Art.battleSlot(pair, 0, boss),
        b = Art.battleSlot(pair, 1, false);
      const heroX = pair ? -1.59 : -1.48;
      const heroRadius = 1.065 * (pair ? 0.834 : 0.89);
      const bodyRadius = a.scale * (boss ? 1.19 : 1);
      const thrust = pair ? 0.39 : 0.65;
      for (let i = 0; i <= 20; i++) {
        const k = i / 20;
        assert.ok(Math.hypot(a.x - heroX - thrust * k, a.z) > heroRadius + bodyRadius);
        assert.ok(Math.hypot(a.x - heroX - (boss ? 0.55 : 0.75) * k, a.z) > heroRadius + bodyRadius);
        if (pair) {
          assert.ok(Math.hypot(b.x - a.x - 0.75 * k, b.z - a.z) > b.scale + bodyRadius);
          assert.ok(Math.hypot(b.x - a.x - 0.29 * k, b.z - a.z) > b.scale + bodyRadius);
        }
      }
    }
});

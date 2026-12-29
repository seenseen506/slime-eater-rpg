import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { existsSync } from "node:fs";
import { makeVillage } from "../app/village.ts";
import { places } from "../app/hamlet.ts";
import { start, profile, restoreArchive } from "../app/quest.ts";
test("V34.1 · village landmarks and canvas fallback share ground contacts in both orientations", () => {
  assert.equal(new Set(places.map((p) => p.name)).size, 7);
  for (const tall of [true, false]) {
    assert.ok(existsSync("public/legacy34/" + (tall ? "grove" : "valley") + ".webp"));
    const { scene, camera, pose, dispose } = makeVillage(tall, places);
    const points = places.map((p) => (tall ? p.tall : p.wide));
    for (const [x, y] of points) {
      const projected = new Vector3(
        (x / 100 - 0.5) * camera.right * 2,
        0,
        ((y / 100 - 0.5) * camera.top * 2) / 0.6,
      ).project(camera);
      assert.ok(Math.abs((projected.x + 1) * 50 - x) < 1e-6 && Math.abs((1 - projected.y) * 50 - y) < 1e-6);
      assert.ok(x >= 15 && x <= 85 && y <= 80 && y >= 20);
    }
    for (let i = 0; i < 7; i++)
      for (let j = i + 1; j < 7; j++) {
        const dx = Math.abs(points[i][0] - points[j][0]),
          dy = Math.abs(points[i][1] - points[j][1]);
        assert.ok(dx >= (tall ? 30 : 19) || dy >= 21);
      }
    const meshes = scene.children;
    const before = meshes.map((m) => m.geometry.id);
    assert.equal(before.length, 4);
    let freed = 0;
    for (const { geometry } of meshes) {
      geometry.addEventListener("dispose", () => freed++);
      assert.equal(geometry.attributes.position.count, geometry.attributes.color.count);
      assert.ok(geometry.attributes.position.array.every(Number.isFinite));
      assert.ok(geometry.attributes.color.array.every(Number.isFinite));
    }
    for (let i = 0; i < 60; i++) pose(i * 0.15);
    assert.deepEqual(
      meshes.map((m) => m.geometry.id),
      before,
    );
    dispose();
    assert.equal(freed, before.length);
  }
});
test("V34.1 · DNA planning applies only to new Devour journeys, never to daily or previous saves", () => {
  const p = profile(),
    before = start(0, p, 11);
  p.huntTarget = 3;
  assert.equal(start(0, p, 11).v.pinned, 3);
  assert.equal(start(0, p, 1).v.pinned, -1);
  assert.equal(start(4, p, 11).v.pinned, -1);
  assert.equal(before.v.pinned, -1);
  p.huntTarget = 1000;
  p.setTarget = -2;
  restoreArchive(p);
  assert.equal(p.huntTarget, undefined);
  assert.equal(p.setTarget, undefined);
});

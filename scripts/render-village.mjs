// Render the same vertex-coloured orthographic diorama without a GPU for the WebGL fallback.
import { makeVillage } from "../app/village.ts";
import { places } from "../app/hamlet.ts";
import sharp from "sharp";
for (const portrait of [true, false]) {
  const world = makeVillage(portrait, places);
  const width = portrait ? 960 : 1600,
    height = portrait ? 1200 : 1000;
  const image = Buffer.alloc(width * height * 4);
  const zbuffer = new Float32Array(width * height).fill(-Infinity);
  const channel = (n) =>
    Math.round(Math.min(1, n <= 0.0031308 ? 12.92 * n : 1.055 * n ** (1 / 2.4) - 0.055) * 255);
  world.scene.updateMatrixWorld();
  let tris = 0;
  for (const mesh of world.scene.children) {
    const { position, color } = mesh.geometry.attributes;
    const p = position.clone().applyMatrix4(mesh.matrixWorld);
    const pt = (i) => [
      (0.5 + p.getX(i) / (world.camera.right * 2)) * width,
      (0.5 + (0.6 * p.getZ(i) - 0.8 * p.getY(i)) / (world.camera.top * 2)) * height,
      0.6 * p.getY(i) + 0.8 * p.getZ(i),
    ];
    tris += p.count / 3;
    for (let i = 0; i < p.count; i += 3) {
      const [x, y, z] = pt(i),
        [u, v, a] = pt(i + 1),
        [s, t, b] = pt(i + 2);
      const den = (v - t) * (x - s) + (s - u) * (y - t);
      if (Math.abs(den) < 1e-7) continue;
      const r = channel(color.getX(i)),
        g = channel(color.getY(i)),
        bl = channel(color.getZ(i));
      for (
        let iy = Math.max(0, Math.floor(Math.min(y, v, t)));
        iy <= Math.min(height - 1, Math.max(y, v, t));
        iy++
      )
        for (
          let ix = Math.max(0, Math.floor(Math.min(x, u, s)));
          ix <= Math.min(width - 1, Math.max(x, u, s));
          ix++
        ) {
          const l = ((v - t) * (ix + 0.5 - s) + (s - u) * (iy + 0.5 - t)) / den,
            m = ((t - y) * (ix + 0.5 - s) + (x - s) * (iy + 0.5 - t)) / den;
          if (l < 0 || m < 0 || l + m > 1) continue;
          const depth = l * z + m * a + (1 - l - m) * b,
            k = iy * width + ix;
          if (depth < zbuffer[k]) continue;
          zbuffer[k] = depth;
          image[k * 4] = r;
          image[k * 4 + 1] = g;
          image[k * 4 + 2] = bl;
          image[k * 4 + 3] = 255;
        }
    }
  }
  console.log({ width, height, tris });
  await sharp(image, { raw: { width, height, channels: 4 } })
    .webp({ quality: 93 })
    .toFile("public/legacy34/" + (portrait ? "grove" : "valley") + ".webp");
  world.dispose();
}

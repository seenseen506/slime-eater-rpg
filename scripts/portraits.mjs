// Build WebGL fallbacks and the journal's portraits from the game's real Three geometry.
// Run with Node 24: node scripts/portraits.mjs [g0 ... f23 m35 b5]
import * as T from "three";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { outfit } from "../app/regalia.ts";
import { form } from "../app/forms.ts";
import { wild } from "../app/wild.ts";
import { dunes } from "../app/dunes.ts";
import { abyss } from "../app/abyss.ts";
import { bestiary } from "../app/bestiary.ts";
import { biome } from "../app/biome.ts";

const { sqrt, sin, cos, min, max, abs, pow, exp, ceil, floor } = Math;
const clamp = (x) => min(1, max(0, x));
const mix = (x, y, f) => x + (y - x) * f;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const rgb = (x) => (x < 0.0031308 ? 3294.6 * x : 269.025 * pow(x, 1 / 2.4) - 14.025);
const spot = (x, y, a, b, u, v, t) => {
  const c = cos(t),
    s = sin(t);
  const i = (c * (x - a) + s * (y - b)) / u;
  const j = (-s * (x - a) + c * (y - b)) / v;
  const d = i * i + j * j;
  return 0.77 * (1 - smooth(0.79, 1, sqrt(d))) + 0.23 * exp(-0.77 * d);
};
const keys = ["r", "g", "b"];
// The candy body's lighting calculations work in display space, matching the in-game shader.
function candy(uniforms, x, y, z, px, py, pz, out, k) {
  const light = uniforms.light.value,
    heart = uniforms.heart.value,
    shade = uniforms.shade.value;
  const depth = smooth(0.02, 1, z);
  const warm = clamp(0.59 * y - 0.24 * x + 0.25);
  const tick = uniforms.tick.value;
  const wave = py - 0.18 - sin(px * 8 + tick + py * 7) * 0.06 - sin(pz * 17 - tick + px * 8) * 0.037;
  const glow = 0.28 * exp(-12 * abs(wave)) + 0.22 * exp(-30 * abs(wave - 0.105));
  const dark = 0.24 * exp(-19 * abs(z - 0.43));
  const rim = 0.26 * smooth(0.18, 0.8, x - 0.5 * y) * (1 - smooth(0.2, 0.9, z));
  const side = 0.53 * exp(-18 * abs(z - 0.21));
  const edge = 0.62 + 0.38 * smooth(0, 0.13, z);
  const glint = min(
    1,
    1.38 *
      (spot(x, y, -0.48, 0.53, 0.224, 0.091, 0.69) +
        spot(x, y, -0.71, 0.29, 0.055, 0.069, -0.42) +
        0.78 * spot(x, y, 0.59, 0.47, 0.146, 0.057, -0.84) +
        0.7 * spot(x, y, 0.76, 0.22, 0.04, 0.044, 0) +
        0.56 * spot(x, y, -0.91, -0.15, 0.026, 0.173, 0.16)),
  );
  for (let i = 0; i < 3; i++) {
    const h = keys[i];
    let c = mix(shade[h], heart[h], 0.18 + 0.51 * depth + 0.36 * warm);
    c = mix(c, light[h], 0.86 * smooth(0.48, 1, warm)) + glow * light[h];
    c = mix(c, shade[h], dark) + rim * (i ? 0.999 : 0.64) + side * (i ? 0.999 : 0.76);
    out[k + i] = 255 * mix(c * edge, 1, glint);
  }
}
function world(style, u, c, x, y, z, px, py, pz, d, out, k) {
  const sun = u.sun.value,
    haze = u.haze.value,
    sky = u.sky.value,
    shadow = u.shadowTint.value;
  let fog = 1 - exp(-max(d - 10, 0) * 0.065);
  const light = clamp((-0.52 * x + 0.77 * y + 0.36 * z) * 0.76 + 0.33);
  const qx = px + 0.65 * py,
    qz = pz - 0.23 * py;
  const leaves = sin(qx * 3.2 + qz * 2) + sin(qz * 4.7 - qx * 1.3) + 0.65 * sin(qx * 7.5 - qz * 3.7);
  const shafts = u.canopy.value * smooth(-0.55, 1, leaves);
  const ground = 1 - 0.26 * (1 - smooth(-0.48, 0.16, py));
  const back = (1 - clamp(y * 0.26 + z * 0.965)) ** 2 * 0.21;
  for (let i = 0; i < 3; i++) {
    const h = keys[i];
    let col = c[h];
    if (style.HORIZON) {
      col =
        mix(haze[h], sky[h], smooth(-8, 4, py)) +
        sun[h] * (1 - smooth(0.03, 1.6, sqrt((px + 5) ** 2 + (py - 2) ** 2) * 0.12)) * 0.48;
      fog = 0;
    } else if (style.SHINE) {
      col *= 1.24 + 0.16 * cos(pz * 1.4 + px * 1.8);
    } else if (style.LIQUID) {
      const line = sin(px * 13 + pz * 3);
      const ripple = sin(32 * pz + line + 1.6 + sin(px * 4));
      col *= 0.81 + 0.12 * line + 0.13 * ripple;
      col += sun[h] * 0.45 * smooth(0.94, 1, ripple) * smooth(0.35, 0.74, line);
    } else if (style.FALL) {
      const stream = px * 13 + pz * 12,
        bands = sin(stream * 1.62) + sin(stream * 0.43);
      const wash = sin(py * 5 + 2 + bands * 3);
      col *= 1 + 0.18 * bands + 0.21 * wash;
      col += 0.22 * smooth(1.5, 2, bands);
    } else {
      col *= mix([0.42, 0.48, 0.59][i] + shadow[h] * 0.36, 0.57 + sun[h] * 0.86, light);
      col += 0.085 * light * light * sun[h];
      col *= ground * (1 - shafts * 0.26);
      col += sun[h] * max(0, leaves - 1.2) * 0.08 * u.canopy.value + haze[h] * back;
      if (style.GEM)
        col += c[h] * (0.55 + 0.28 * x + 0.29 * y) + 0.4 * pow(clamp(-0.32 * x + 0.3 * y + 0.9 * z), 15);
    }
    out[k + i] = rgb(mix(col, haze[h], fog));
  }
}
function draw(root, camera, w, h, isStage = false) {
  const color = new Uint8ClampedArray(w * h * 4);
  const depth = new Float32Array(w * h).fill(Infinity);
  const vertex = new T.Vector3(),
    normal = new T.Vector3(),
    local = new T.Vector3();
  const projection = new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const im = new T.Matrix4(),
    matrix = new T.Matrix4(),
    normalMatrix = new T.Matrix3(),
    view = new T.Matrix4();
  const base = new T.Color();
  root.updateMatrixWorld(true);
  root.traverseVisible((obj) => {
    if (!obj.isMesh || obj.material.defines?.BEAM) return;
    const geo = obj.geometry,
      mat = obj.material;
    const { position, normal: normals, color: vertexColor } = geo.attributes;
    const idx = geo.index?.array;
    const p = new Float64Array(position.count * 10);
    const spec = mat.specular,
      em = mat.emissive,
      ei = mat.emissiveIntensity;
    const jelly = mat.uniforms?.heart;
    const count = obj.isInstancedMesh ? obj.count : 1;
    for (let b = 0; b < count; b++) {
      if (obj.isInstancedMesh) {
        obj.getMatrixAt(b, im);
        matrix.multiplyMatrices(obj.matrixWorld, im);
        obj.getColorAt(b, base);
      } else {
        matrix.copy(obj.matrixWorld);
        if (mat.color) base.copy(mat.color);
      }
      view.multiplyMatrices(camera.matrixWorldInverse, matrix);
      normalMatrix.getNormalMatrix(isStage ? matrix : view);
      for (let i = 0; i < position.count; i++) {
        const off = i * 10;
        local.fromBufferAttribute(position, i);
        vertex.copy(local).applyMatrix4(matrix);
        normal.fromBufferAttribute(normals, i).applyNormalMatrix(normalMatrix);
        const q = isStage
          ? 1 /
            -(
              view.elements[2] * local.x +
              view.elements[6] * local.y +
              view.elements[10] * local.z +
              view.elements[14]
            )
          : 1;
        if (isStage || jelly) {
          const v = isStage ? vertex : local;
          p[off + 6] = v.x;
          p[off + 7] = v.y;
          p[off + 8] = v.z;
        } else if (vertexColor) {
          p[off + 6] = vertexColor.getX(i);
          p[off + 7] = vertexColor.getY(i);
          p[off + 8] = vertexColor.getZ(i);
        } else {
          p[off + 6] = base.r;
          p[off + 7] = base.g;
          p[off + 8] = base.b;
        }
        vertex.applyMatrix4(projection);
        p[off] = (vertex.x + 1) * w * 0.5 - 0.5;
        p[off + 1] = (1 - vertex.y) * h * 0.5 - 0.5;
        p[off + 2] = vertex.z;
        p[off + 3] = normal.x;
        p[off + 4] = normal.y;
        p[off + 5] = normal.z;
        p[off + 9] = q;
      }
      for (let i = 0; i < (idx?.length ?? position.count); i += 3) {
        const a = 10 * (idx ? idx[i] : i),
          b0 = 10 * (idx ? idx[i + 1] : i + 1),
          c = 10 * (idx ? idx[i + 2] : i + 2);
        if (p[a + 9] < 0 || p[b0 + 9] < 0 || p[c + 9] < 0) continue;
        const ax = p[a],
          ay = p[a + 1],
          bx = p[b0],
          by = p[b0 + 1],
          cx = p[c],
          cy = p[c + 1];
        const x0 = max(0, ceil(min(ax, bx, cx))),
          x1 = min(w - 1, floor(max(ax, bx, cx)));
        const y0 = max(0, ceil(min(ay, by, cy))),
          y1 = min(h - 1, floor(max(ay, by, cy)));
        if (x1 < x0 || y1 < y0) continue;
        const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
        if (abs(det) < 1e-7) continue;
        const ux = (by - cy) / det,
          uy = (cx - bx) / det,
          vx = (cy - ay) / det,
          vy = (ax - cx) / det;
        for (let row = y0; row <= y1; row++) {
          let U = (x0 - cx) * ux + (row - cy) * uy,
            V = (x0 - cx) * vx + (row - cy) * vy;
          for (let col = x0; col <= x1; col++, U += ux, V += vx) {
            const W = 1 - U - V;
            if (U < -1e-6 || V < -1e-6 || W < -1e-6) continue;
            const pixel = row * w + col,
              k = 4 * pixel;
            const z = U * p[a + 2] + V * p[b0 + 2] + W * p[c + 2];
            if (z >= depth[pixel] || z < -1 || z > 1) continue;
            depth[pixel] = z;
            const d = isStage ? 1 / (U * p[a + 9] + V * p[b0 + 9] + W * p[c + 9]) : 1;
            const u = U * p[a + 9] * d,
              v = V * p[b0 + 9] * d,
              wgt = 1 - u - v;
            const interp = (n) => p[a + n] * u + p[b0 + n] * v + p[c + n] * wgt;
            let x = interp(3),
              y = interp(4),
              nz = interp(5);
            const inv = 1 / (sqrt(x * x + y * y + nz * nz) || 1);
            x *= inv;
            y *= inv;
            nz *= inv;
            color[k + 3] = 255;
            if (isStage) {
              world(mat.defines, mat.uniforms, base, x, y, nz, interp(6), interp(7), interp(8), d, color, k);
            } else if (jelly) {
              candy(mat.uniforms, x, y, nz, interp(6), interp(7), interp(8), color, k);
            } else if (mat.isMeshBasicMaterial) {
              for (let j = 0; j < 3; j++) color[k + j] = rgb(interp(j + 6));
            } else {
              const sun = clamp(-0.46 * x + 0.67 * y + 0.59 * nz);
              const top = clamp(0.5 + 0.5 * y);
              const rim = clamp(0.79 * x + 0.45 * y - 0.42 * nz);
              const bounce = clamp(0.15 - 0.56 * y - 0.24 * x);
              const specular = pow(clamp(-0.259 * x + 0.373 * y + 0.891 * nz), mat.shininess || 32);
              for (let j = 0; j < 3; j++) {
                const ch = keys[j];
                const shade =
                  0.29 +
                  top * 0.22 +
                  sun * [0.94, 0.84, 0.71][j] +
                  rim * [0.51, 0.92, 1.12][j] +
                  bounce * [0.29, 0.17, 0.24][j];
                const linear =
                  interp(j + 6) * shade +
                  (em ? em[ch] * ei : 0) +
                  (spec ? spec[ch] * specular : 0) +
                  rim * rim * [0.05, 0.14, 0.22][j];
                color[k + j] = rgb(linear);
              }
            }
          }
        }
      }
    }
  });
  // Local contact shading where accessories overlap the body.
  if (!isStage) {
    const step = w / 384;
    const offsets = [];
    for (let j = 0; j < 17; j++) {
      const r = step * (1 + j * 0.53);
      offsets.push(Math.round(cos(j * 2.4) * r) + Math.round(sin(j * 2.4) * r) * w);
    }
    for (let i = 0; i < w * h; i++) {
      if (!Number.isFinite(depth[i])) continue;
      let occ = 0;
      for (const o of offsets) {
        const delta = depth[i] - depth[i + o];
        if (delta > 0.002 && delta < 0.035) occ++;
      }
      const fade = 1 - occ * 0.018;
      for (let j = 0; j < 3; j++) color[i * 4 + j] *= fade;
    }
  }
  return sharp(Buffer.from(color.buffer), { raw: { width: w, height: h, channels: 4 } });
}
async function portrait(key, i) {
  const hero = key !== "m";
  const baseModel = hero
    ? form(
        ["grove", "ember", "prism"][i % 3],
        key === "g" ? -1 : key === "s" || key === "l" ? i : i >> 1,
        key === "g" || key === "s" ? 0 : key === "l" ? 3 : (i % 2) + 1,
        -1,
        false,
      )
    : i >= 36
      ? bestiary(i, false)
      : (i < 12 ? wild : i < 24 ? dunes : abyss)(i, false);
  const model =
    key === "g" || (!hero && i >= 36)
      ? baseModel
      : outfit(
          baseModel,
          key === "s" || key === "l" ? i : hero ? i >> 1 : i,
          false,
          hero,
          key === "s" ? 0 : key === "l" ? 3 : 1 + (i % 2),
        );
  model.animate(0.58, 0, 1);
  const root = model.root;
  root.rotation.y = hero ? 0 : -0.32;
  root.rotation.x = hero ? 0.065 : 0.125;
  const box = new T.Box3().setFromObject(root, true);
  const center = box.getCenter(new T.Vector3());
  const dim = box.getSize(new T.Vector3());
  const half = max(dim.x, dim.y) * 0.53;
  const cam = new T.OrthographicCamera(-half, half, half, -half, 0.01, 20);
  cam.position.set(center.x, center.y, 9);
  cam.updateMatrixWorld(true);
  return draw(root, cam, 768, 768)
    .resize(384, 384)
    .webp({ quality: 91, alphaQuality: 94 })
    .toFile((key === "g" ? "public/mini/" : "public/v9/") + key + i + ".webp");
}
async function backdrop(i) {
  const scene = new T.Scene();
  const move = biome(scene, i, false);
  move(0.58);
  const cam = new T.PerspectiveCamera(34, 5 / 3, 0.1, 100);
  cam.position.set(0, 3.5, 9);
  cam.lookAt(0, 1.05, 0);
  cam.updateMatrixWorld(true);
  return draw(scene, cam, 1800, 1080, true)
    .resize(1200, 720)
    .flatten({ background: "#" + scene.background.getHexString() })
    .webp({ quality: 87 })
    .toFile("public/mini/b" + i + ".webp");
}
await mkdir("public/v9", { recursive: true });
await mkdir("public/mini", { recursive: true });
const args = process.argv.slice(2);
for (const [type, count] of Object.entries({ l: 12, s: 12, g: 3, f: 24, m: 61, b: 6 })) {
  for (let i = 0; i < count; i++) {
    const tag = type + i;
    if (args.length && !args.includes(tag)) continue;
    const file = type === "b" ? await backdrop(i) : await portrait(type, i);
    console.log(tag, file.size);
  }
}

import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Actor = { root: T.Group; animate: (time: number, strike: number, phase: number) => void };
const gold = 0xffb339,
  ivory = 0xfff1ad,
  deep = 0x33244b,
  teal = 0x4cffe0;
const { cos, sin, PI } = Math;
const jewel = [0x91ff7b, 0x82eeff, 0xff633a, 0x2fffe8, 0xe25cff, 0xff3576];
const element = [
  0xff6b21, 0x77e5ff, 0xffdf37, 0xade938, 0xe42c67, 0x4c98ee, 0xff492f, 0x4dffa1, 0xfe91ec, 0xb586ff,
  0x777bff, 0xff4aac,
];
type V = [number, number, number];

// Batch a sculpted ornament into a single coloured mesh, keeping its animation pivot.
function craft(low: boolean) {
  const parts: T.BufferGeometry[] = [];
  function put(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    a = 0,
  ) {
    const geo = g.index ? g.toNonIndexed() : g;
    if (geo !== g) g.dispose();
    geo.deleteAttribute("uv");
    geo.scale(w, h, d).rotateZ(a).translate(x, y, z);
    const pos = geo.getAttribute("position"),
      shades = new Float32Array(pos.count * 3);
    const col = new T.Color(c);
    for (let j = 0; j < pos.count; j++) col.toArray(shades, 3 * j);
    geo.setAttribute("color", new T.BufferAttribute(shades, 3));
    parts.push(geo);
  }
  const stone = (c: number, x: number, y: number, z: number, w: number, h = w, d = w, a = 0) =>
    put(new T.OctahedronGeometry(), c, x, y, z, w, h, d, a);
  const orb = (c: number, x: number, y: number, z: number, w: number, h = w, d = w, a = 0) =>
    put(new T.SphereGeometry(1, low ? 9 : 16, low ? 6 : 10), c, x, y, z, w, h, d, a);
  const arc = (c: number, x: number, y: number, z: number, r: number, t: number, len = 2 * PI, rot = 0) =>
    put(new T.TorusGeometry(r, t, low ? 5 : 8, low ? 24 : 44, len), c, x, y, z, 1, 1, 1, rot);
  const rod = (c: number, a: V, b: V, r: number) =>
    put(
      new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...a), new T.Vector3(...b)), 1, r, 6, false),
      c,
      0,
      0,
      0,
      1,
    );
  function crest(c: number, x: number, y: number, z: number, s: number) {
    stone(gold, x, y, z, s, s * 1.46, s * 0.59);
    stone(deep, x, y, z + s * 0.23, s * 0.8, s * 1.18, s * 0.55);
    stone(c, x, y, z + s * 0.48, s * 0.61, s * 0.98, s * 0.48);
    stone(ivory, x - s * 0.12, y + s * 0.26, z + s * 0.84, s * 0.18, s * 0.32, s * 0.12, -0.43);
  }
  function finish() {
    const g = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    return new T.Mesh(
      g,
      new T.MeshPhongMaterial({ vertexColors: true, shininess: 44, specular: 0x48394f, side: T.DoubleSide }),
    );
  }
  return { stone, orb, arc, rod, crest, finish };
}

function relic(kind: number, c: number, low: boolean) {
  const { stone, orb, arc, rod, crest, finish } = craft(low);
  const sides = [-1, 1];
  switch (kind) {
    case 0: // phoenix feather
      for (const d of sides)
        for (let j = 0; j < 4; j++)
          stone(
            j % 2 ? c : gold,
            d * (0.14 + j * 0.066),
            0.18 * j,
            0,
            0.14,
            0.38,
            0.08,
            -d * (0.4 + j * 0.09),
          );
      stone(ivory, 0, 0.22, 0.035, 0.15, 0.7, 0.08);
      crest(c, 0, -0.14, 0.1, 0.17);
      break;
    case 1: // frost star
      for (let j = 0; j < 6; j++) {
        const a = (j * PI) / 3;
        stone(c, 0.33 * cos(a), 0.33 * sin(a), 0, 0.094, 0.32, 0.084, a - PI / 2);
        orb(0xffffff, 0.57 * cos(a), 0.57 * sin(a), 0, 0.043);
      }
      arc(0xe9ffff, 0, 0, 0, 0.31, 0.035);
      crest(0x558cff, 0, 0, 0.09, 0.2);
      break;
    case 2: // forked lance
      rod(deep, [0, -0.75, 0], [0, 0.43, 0], 0.064);
      for (const d of sides) {
        rod(gold, [0, 0.1, 0], [0.26 * d, 0.31, 0], 0.045);
        stone(c, 0.26 * d, 0.48, 0, 0.082, 0.27, 0.08);
      }
      stone(ivory, 0, 0.5, 0, 0.125, 0.5, 0.08);
      crest(c, 0, 0.2, 0.08, 0.17);
      stone(gold, 0, -0.7, 0, 0.09, 0.17);
      break;
    case 3: // apothecary
      orb(0xeafafb, 0, 0, 0, 0.385, 0.41, 0.385);
      orb(c, 0, -0.08, 0.1, 0.357, 0.314, 0.348);
      orb(deep, 0, 0.39, 0, 0.16, 0.2, 0.16);
      orb(gold, 0, 0.5, 0, 0.21, 0.075, 0.21);
      orb(0x9a542e, 0, 0.59, 0, 0.122, 0.1);
      for (const d of sides) orb(ivory, d * 0.13, 0.07, 0.405, 0.045);
      crest(c, 0, -0.07, 0.44, 0.13);
      break;
    case 4: // gilded crescent
      arc(gold, 0, 0, 0, 0.43, 0.105, PI * 1.37, PI * 0.31);
      arc(deep, 0, 0.02, 0.032, 0.355, 0.079, PI * 1.24, PI * 0.38);
      stone(c, 0, 0, 0, 0.21, 0.38, 0.18);
      orb(ivory, -0.048, 0.092, 0.15, 0.05);
      for (const d of sides) stone(c, d * 0.215, -0.46, 0, 0.049, 0.13);
      break;
    case 5: // shield
      for (const [i, color] of [gold, deep, c].entries())
        stone(color, 0, 0, i * 0.098, 0.55 - i * 0.09, 0.73 - i * 0.12, 0.21);
      crest(ivory, 0, 0.06, 0.41, 0.21);
      for (const d of sides) orb(ivory, 0.38 * d, 0, 0.16, 0.051);
      break;
    case 6: // double axe
      rod(0x562e42, [0, -0.84, 0], [0, 0.66, 0], 0.073);
      for (const d of sides) {
        stone(deep, d * 0.28, 0.27, 0, 0.35, 0.29, 0.115);
        stone(gold, d * 0.46, 0.27, 0.03, 0.21, 0.53, 0.096, -d * 0.17);
        stone(c, d * 0.42, 0.27, 0.1, 0.14, 0.37, 0.078, -d * 0.17);
      }
      crest(c, 0, 0.27, 0.13, 0.203);
      stone(ivory, 0, -0.8, 0, 0.095, 0.15);
      break;
    case 7:
      for (let j = 0; j < 7; j++) {
        const a = (j * 2 * PI) / 7;
        orb(j % 2 ? 0xff86ab : 0xffdcad, 0.28 * cos(a), 0.28 * sin(a), 0, 0.13, 0.27, 0.077, a - PI / 2);
      }
      orb(gold, 0, 0, 0.1, 0.21);
      for (const d of sides) orb(c, d * 0.185, -0.47, 0, 0.112, 0.279, 0.061, -d);
      break;
    case 8: // winged familiar
      for (const d of sides) {
        for (let i = 0; i < 3; i++)
          orb(ivory, d * (0.38 + 0.04 * i), i * 0.13, 0, 0.28, 0.076, 0.089, d * (0.23 + i * 0.18));
      }
      orb(c, 0, 0, 0.06, 0.351, 0.33, 0.284);
      for (const d of sides) orb(deep, d * 0.11, 0.05, 0.32, 0.035, 0.071, 0.026);
      arc(gold, 0, 0.39, 0, 0.18, 0.036);
      break;
    case 9:
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2;
        stone(0x473963, 0.29 * cos(a), 0.29 * sin(a), 0, 0.18, 0.45, 0.081, a - 1.14);
        stone(c, 0.36 * cos(a), 0.36 * sin(a), 0.048, 0.065, 0.33, 0.06, a - 1.14);
      }
      arc(gold, 0, 0, 0.1, 0.129, 0.046);
      break;
    case 10: // astrolabe
      arc(gold, 0, 0, 0, 0.505, 0.036);
      arc(ivory, 0, 0, 0, 0.39, 0.02);
      for (let j = 0; j < 4; j++) {
        const a = j * PI * 0.5;
        stone(c, 0.5 * cos(a), 0.5 * sin(a), 0, 0.114, 0.225, 0.1, a - PI / 2);
      }
      orb(c, 0, 0, 0, 0.253);
      stone(ivory, 0, 0, 0.22, 0.063, 0.151, 0.061);
      break;
    default:
      arc(gold, 0, 0, 0, 0.48, 0.057);
      orb(deep, 0, 0, 0, 0.445, 0.45, 0.124);
      for (let i = 0; i < 10; i++) {
        const a = i * 0.2 * PI;
        stone(ivory, 0.378 * cos(a), 0.378 * sin(a), 0.103, 0.076, 0.144, 0.05, a - PI / 2);
      }
      orb(c, 0, 0, 0.12, 0.159);
      orb(0x25112b, 0, 0, 0.248, 0.045, 0.119, 0.06);
  }
  return finish();
}

// Six distinct boss silhouettes. Each mantle responds to phase and attack.
function mantle(zone: number, c: number, low: boolean) {
  const { stone, orb, arc, rod, crest, finish } = craft(low);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const p = i / 5,
        x = d * (0.55 + p * 0.64),
        y = 0.96 + 1.34 * p;
      if (zone === 0) {
        rod(0x93452b, [x, y, 0], [x + 0.13 * d, y + 0.27, 0], 0.039);
        orb(i % 2 ? 0x66cd52 : c, x + d * 0.125, y, 0.026, 0.105, 0.238, 0.064, -d * 0.9);
        if (i % 2 === 1) orb(0xff6978, x - 0.09 * d, y + 0.02, 0.04, 0.091);
      } else if (zone === 1) {
        stone(
          i % 2 ? 0x6b94fd : c,
          d * (0.62 + 0.114 * i),
          0.88 + 0.22 * i,
          0,
          0.173,
          0.78,
          0.132,
          -d * (0.93 - 0.103 * i),
        );
        stone(
          0xdcffff,
          d * (0.62 + 0.114 * i),
          0.95 + 0.22 * i,
          0.09,
          0.059,
          0.63,
          0.05,
          -d * (0.93 - 0.103 * i),
        );
      } else if (zone === 2) {
        const a = 0.24 + i * 0.48;
        stone(
          i % 2 ? 0x4f2239 : 0x81283d,
          d * 1.13 * sin(a),
          1.33 + 1.13 * cos(a),
          0,
          0.246,
          0.57,
          0.24,
          -d * a,
        );
        stone(c, d * 1.13 * sin(a), 1.33 + 1.13 * cos(a), 0.199, 0.145, 0.41, 0.132, -d * a);
      } else if (zone === 3) {
        const a = 0.21 + i * 0.27;
        stone(i % 2 ? 0xe58032 : gold, d * 1.02 * sin(a), 1.32 + 1.02 * cos(a), 0, 0.22, 0.48, 0.131, -d * a);
        stone(
          i % 2 ? teal : 0x293564,
          d * 1.13 * sin(a),
          1.32 + 1.13 * cos(a),
          0.09,
          0.092,
          0.256,
          0.09,
          -d * a,
        );
      } else if (zone === 4) {
        stone(
          i % 2 ? 0x824ec2 : 0x541878,
          d * (0.63 + i * 0.1),
          0.81 + i * 0.224,
          0,
          0.18,
          0.66,
          0.11,
          -d * (0.32 + i * 0.11),
        );
        orb(c, d * (0.8 + i * 0.1), 0.95 + i * 0.224, 0.05, 0.064);
      } else {
        const a = 0.22 + i * 0.31;
        stone(0x4a215d, d * sin(a), 1.28 + cos(a), 0, 0.274, 0.79, 0.125, -d * a);
        stone(i % 2 ? gold : c, d * 1.22 * sin(a), 1.28 + 1.22 * cos(a), 0.072, 0.115, 0.456, 0.081, -d * a);
      }
    }
    if (zone === 4 || zone === 0 || zone === 5) {
      for (let j = 0; j < 5; j++) orb(gold, d * 1.22, 1.31 - j * 0.122, 0.047, 0.041);
      crest(c, d * 1.22, 0.657, 0.092, 0.162);
    }
  }
  if (zone === 2 || zone === 3 || zone === 5) arc(gold, 0, 1.32, 0.184, 1.07, 0.046);
  if (zone === 4 || zone === 1) arc(c, 0, 1.3, 0, 1.25, 0.023, PI * 1.34, -0.17 * PI);
  crest(c, 0, 2.53, 0.12, 0.204);
  return finish();
}
const gear = [
  7, 3, 5, 7, 2, 7, 1, 5, 4, 1, 10, 1, 0, 0, 2, 6, 0, 0, 9, 4, 5, 10, 11, 2, 4, 10, 9, 3, 6, 4, 0, 5, 2, 10,
  4, 11,
];
export function outfit(actor: Actor, id: number, low = false, hero = false, stage = 1) {
  const { root, animate } = actor;
  const boss = !hero && id % 6 === 5,
    zone = Math.floor(id / 6),
    kind = hero ? id : gear[id],
    color = hero ? element[id] : jewel[zone];
  const focus = boss ? mantle(zone, color, low) : relic(kind, color, low);
  focus.name = boss ? "phase mantle" : "focus";
  root.add(focus);
  const size = hero
    ? stage >= 2
      ? 0.59
      : stage === 1
        ? 0.46
        : 0.36
    : [2, 6, 9].includes(kind)
      ? 0.48
      : 0.56;
  const x = hero ? 1.12 : [2, 3, 7, 10, 15, 18, 21, 27, 31, 34].includes(id) ? 1.21 : 1.015;
  const side = hero ? 1 : -1;
  const altitude = hero ? 0.85 : [1, 3, 7, 18, 21, 25, 27].includes(id) ? 1.42 : 0.865;
  const mate = hero && stage >= 2 ? focus.clone() : null;
  if (mate) root.add(mate);
  const tints = new Set<T.MeshPhongMaterial>();
  root.traverse((o) => {
    if (o instanceof T.Mesh && o.material instanceof T.MeshPhongMaterial) tints.add(o.material);
  });
  for (const m of tints) {
    // A soft coloured rim follows the actual normals across articulated meshes.
    m.customProgramCacheKey = () => "slime-rim-v1";
    m.onBeforeCompile = (shader) => {
      shader.uniforms.edge9 = { value: new T.Color(color) };
      shader.fragmentShader =
        "uniform vec3 edge9;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
 float fres9=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.8);
 outgoingLight=mix(outgoingLight,outgoingLight+.34*edge9+.09,fres9);
 #include <opaque_fragment>`,
        );
    };
  }
  return {
    root,
    animate(t: number, a: number, p: number) {
      animate(t, a, p);
      if (boss) {
        focus.position.set(0, 0.026 * sin(t * 2) - a * 0.08, -0.56 - 0.12 * a);
        focus.rotation.z = 0.048 * sin(t * 1.1) + a * 0.07;
        focus.scale.setScalar(0.88 + 0.037 * p + 0.026 * sin(t * 2.1) + a * 0.064);
      } else {
        const bob = 0.095 * sin(t * 2.3 + id);
        focus.position.set(side * (x + 0.05 * cos(t * 1.9)), altitude + bob + 0.25 * a, 0.34 + 0.43 * a);
        focus.scale.setScalar(size * (1 + 0.13 * a));
        focus.rotation.set(
          0.06,
          hero ? -0.22 : 0.32,
          (kind === 9 || kind === 10 ? t * 0.83 : side * 0.19) + bob - a * 0.81 * side,
        );
        if (mate) {
          mate.position.set(-x, altitude - bob + 0.16 * a, 0.36 + 0.29 * a);
          mate.scale.setScalar(size * 0.87);
          mate.rotation.set(0.12, 0.14, -focus.rotation.z);
        }
      }
    },
  };
}

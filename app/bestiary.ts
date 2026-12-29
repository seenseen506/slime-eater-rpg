import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Vec = [number, number, number];
type Dye = number | [number, number];
type Joint = T.Group;
type Pose = (time: number, attack: number, phase: number) => void;
const { sin, cos, PI } = Math;
const ink = 0x17132c,
  gold = 0xffb32a,
  ivory = 0xffefce,
  white = 0xffffff,
  rose = 0xff4571,
  teal = 0x35fbd6,
  ice = 0x74efff,
  plum = 0x5f39a4,
  night = 0x252752;
const gilt: Dye = [0xb54d1a, 0xffda56],
  pearl: Dye = [0xa8b4de, 0xfffffd],
  lava: Dye = [0xb11d21, 0xff9f13],
  moss: Dye = [0x0c7956, 0x94ec42],
  frost: Dye = [0x2780cc, 0xa6fdff],
  violet: Dye = [0x502c97, 0xbc71ff];

/** The six outlying habitats. Static ornament is baked into each moving bone. */
export function bestiary(id: number, low = false) {
  if (!Number.isInteger(id) || id < 36 || id > 60) throw new RangeError("Unknown creature");
  const root = new T.Group(),
    motions: Pose[] = [];
  const clay = new T.MeshPhongMaterial({ vertexColors: true, shininess: 26, specular: 0x353048 });
  const light = new T.MeshBasicMaterial({ vertexColors: true });
  const res = low ? 9 : 16;
  const rig = (g: Joint, x = 0, y = 0, z = 0) => {
    const r = new T.Group();
    r.position.set(x, y, z);
    g.add(r);
    return r;
  };
  const fig = rig(root);
  const pair = (fn: (s: number) => void) => {
    fn(-1);
    fn(1);
  };
  function piece(
    parent: Joint,
    geo: T.BufferGeometry,
    color: Dye,
    x: number,
    y: number,
    z: number,
    lit = false,
  ) {
    geo.deleteAttribute("uv");
    const vertices = geo.getAttribute("position"),
      rgb = new T.BufferAttribute(new Float32Array(vertices.count * 3), 3);
    if (!geo.index) geo.setIndex(Array.from({ length: vertices.count }, (_, i) => i));
    const [a, b] = typeof color === "number" ? [color, color] : color;
    const dark = new T.Color(a).multiplyScalar(0.78),
      pale = new T.Color(b),
      v = new T.Color();
    geo.computeBoundingBox();
    const { min, max } = geo.boundingBox!;
    for (let i = 0; i < vertices.count; i++) {
      const k = (vertices.getY(i) - min.y) / Math.max(1e-6, max.y - min.y);
      v.copy(dark).lerp(pale, k);
      rgb.setXYZ(i, v.r, v.g, v.b);
    }
    geo.setAttribute("color", rgb);
    const m = new T.Mesh(geo, lit ? light : clay);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function puff(g: Joint, c: Dye, x: number, y: number, z: number, w: number, h = w, d = w, lit = false) {
    const n = Math.max(w, h, d) < 0.145 ? (low ? 6 : 9) : res;
    const m = piece(g, new T.SphereGeometry(1, n, Math.ceil(n * 0.68)), c, x, y, z, lit);
    m.scale.set(w, h, d);
    return m;
  }
  function shard(g: Joint, c: Dye, x: number, y: number, z: number, w: number, h = w, d = w) {
    const m = piece(g, new T.OctahedronGeometry(), c, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function cone(g: Joint, c: Dye, x: number, y: number, z: number, r: number, h: number, d = r, top = 0) {
    const m = piece(g, new T.CylinderGeometry(top, r, h, res), c, x, y, z);
    m.scale.z = d / r;
    return m;
  }
  function hoop(
    g: Joint,
    c: Dye,
    x: number,
    y: number,
    z: number,
    r: number,
    wire = 0.035,
    horizontal = false,
  ) {
    const m = piece(g, new T.TorusGeometry(r, wire, low ? 5 : 7, low ? 16 : 28), c, x, y, z);
    if (horizontal) m.rotation.x = PI / 2;
    return m;
  }
  function bend(g: Joint, c: Dye, xyz: Vec[], a: number, b = 0.002, swell = 0) {
    const curve = new T.CatmullRomCurve3(xyz.map((v) => new T.Vector3(...v)));
    const n = Math.max(low ? 5 : 9, xyz.length * 2),
      sides = low ? 5 : 8;
    const tube = new T.TubeGeometry(curve, n, 1, sides, false),
      p = tube.getAttribute("position"),
      v = new T.Vector3();
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        center = curve.getPointAt(t),
        radius = a * (1 - t) + t * b + swell * sin(PI * t);
      for (let j = i * (sides + 1); j < (i + 1) * (sides + 1); j++) {
        v.fromBufferAttribute(p, j).sub(center).multiplyScalar(radius).add(center);
        p.setXYZ(j, v.x, v.y, v.z);
      }
    }
    tube.computeVertexNormals();
    return piece(g, tube, c, 0, 0, 0);
  }
  function eye(g: Joint, s: number, x: number, y: number, z: number, size: number, hue: number, fierce = 0) {
    const a = s * x;
    puff(g, ink, a, y, z, size * 1.1, size * 1.21, size * 0.58);
    puff(g, [hue, ink], a, y, z + size * 0.28, size * 0.96, size * 1.07, size * 0.48, true);
    puff(g, ink, a, y + size * 0.1, z + size * 0.61, size * 0.55, size * 0.83, size * 0.25, true);
    puff(
      g,
      white,
      a - size * 0.29,
      y + size * 0.52,
      z + size * 0.82,
      size * 0.27,
      size * 0.28,
      size * 0.14,
      true,
    );
    puff(
      g,
      ivory,
      a + size * 0.38,
      y - size * 0.46,
      z + size * 0.79,
      size * 0.13,
      size * 0.13,
      size * 0.1,
      true,
    );
    if (fierce)
      puff(g, ink, a, y + size * 0.94, z + size * 0.58, size * 1.32, size * 0.23, size * 0.29).rotation.z =
        s * fierce * 0.33;
  }
  function grin(g: Joint, y: number, z: number, size: number) {
    bend(
      g,
      ink,
      [
        [-size, y, z],
        [0, y - 0.22 * size, z + 0.025],
        [size, y, z],
      ],
      0.012,
      0.012,
      0.009,
    );
  }
  function pads(g: Joint, c: Dye, x: number, z: number, r: number) {
    pair((s) => {
      puff(g, c, s * x, r * 0.52, z, r, r * 0.58, r * 1.2);
      for (let i = -1; i <= 1; i++)
        puff(g, ivory, s * x + i * r * 0.42, r * 0.32, z + r * 0.94, r * 0.2, r * 0.235, r * 0.35);
    });
  }
  function diadem(g: Joint, x: number, y: number, z: number, jewel: number, scale = 1) {
    const a = rig(g, x, y, z);
    a.scale.setScalar(scale);
    for (let i = -2; i <= 2; i++) {
      const h = 0.45 - 0.08 * Math.abs(i);
      cone(a, gilt, i * 0.18, h / 2, -0.135 * i * i, 0.13, h, 0.11).rotation.z = -0.25 * i;
      puff(a, gold, i * 0.219, h, -0.135 * i * i, 0.044);
    }
    puff(a, gilt, 0, 0.04, -0.08, 0.46, 0.08, 0.18);
    shard(a, jewel, 0, 0.13, 0.12, 0.084, 0.13, 0.07);
  }
  function ear(g: Joint, s: number, x: number, y: number, z: number, c: Dye, h: number, lining: Dye) {
    const a = rig(g, s * x, y, z);
    a.rotation.z = -s * 0.32;
    cone(a, c, 0, h * 0.44, 0, 0.32 * h, h, h * 0.26);
    cone(a, lining, 0, h * 0.41, 0.114 * h, h * 0.21, h * 0.65, 0.158 * h);
    motions.push((t, k) => (a.rotation.z = -s * (0.31 + 0.055 * sin(t * 3.2 + s) + 0.44 * k)));
  }
  function wing(
    g: Joint,
    s: number,
    x: number,
    y: number,
    z: number,
    c: Dye,
    tip: Dye,
    scale: number,
    up = 0.04,
  ) {
    const w = rig(g, s * x, y, z);
    w.scale.set(s * scale, scale, scale);
    puff(w, c, 0.31, 0.085, 0, 0.49, 0.22, 0.24).rotation.z = 0.24;
    for (let i = 0; i < 5; i++) {
      const u = i / 4;
      bend(
        w,
        [typeof tip === "number" ? tip : tip[1], typeof c === "number" ? c : c[0]],
        [
          [0.08, 0, 0],
          [0.56 - u * 0.22, 0.11 - u * 0.36, 0.03],
          [1.12 - u * 0.63, 0.59 - u * 1.3, -0.18],
        ],
        0.155,
        0.003,
        0.048,
      );
      puff(w, c, 0.52 - u * 0.33, 0.21 - u * 0.46, 0.19, 0.25, 0.103, 0.09).rotation.z = 0.37 - u * 1.24;
    }
    motions.push((t, a, p) => {
      w.rotation.y = -s * (0.33 + 0.32 * sin(3.1 * t) + (p - 1) * 0.08 - 1.02 * a);
      w.rotation.z = s * (up + 0.21 * cos(3.1 * t) + 0.26 * a);
    });
  }
  function tail(
    g: Joint,
    c: Dye,
    tip: Dye,
    s: number,
    x: number,
    y: number,
    z: number,
    len: number,
    lag = 0,
  ) {
    const a = rig(g, x, y, z);
    a.scale.set(s * len, len, len);
    bend(
      a,
      c,
      [
        [0, 0, 0],
        [0.56, 0.17, -0.2],
        [0.73, 0.69, -0.2],
      ],
      0.088,
      0.142,
      0.115,
    );
    bend(
      a,
      tip,
      [
        [0.73, 0.68, -0.2],
        [0.74, 0.89, -0.21],
        [0.87, 1.11, -0.14],
      ],
      0.143,
      0.001,
      0.025,
    );
    motions.push((t, k, p) => {
      a.rotation.z = s * (0.1 * sin(t * 2.5 + lag) + 0.29 * k);
      a.rotation.y = s * (0.23 * cos(t * 2 + lag) + 0.09 * (p - 1));
    });
  }
  function halo(g: Joint, r: number, y: number, z: number, c: Dye) {
    const m = rig(g, 0, y, z);
    hoop(m, gilt, 0, 0, 0, r, 0.043);
    for (let i = 0; i < 8; i++) {
      const t = (PI * i) / 4;
      shard(m, i % 2 ? gold : c, r * sin(t), r * cos(t), 0, 0.08, i % 2 ? 0.12 : 0.215, 0.065).rotation.z =
        -t;
    }
    motions.push((t, a, p) => {
      m.rotation.z = t * (0.18 + 0.08 * p);
      m.scale.setScalar(1 + a * 0.066 + 0.017 * (p - 1));
    });
  }
  function feline(g: Joint, c: Dye, cheek: Dye, hue: number, ears: number) {
    puff(g, c, 0, 0, 0, 0.69, 0.58, 0.56);
    pair((s) => {
      ear(g, s, 0.39, 0.29, 0, c, ears, rose);
      for (let i = 0; i < 2; i++)
        bend(
          g,
          cheek,
          [
            [s * 0.43, -0.06 - i * 0.12, 0.12],
            [s * 0.66, -0.075 - i * 0.13, 0.11],
            [s * (0.8 - i * 0.09), -0.025 - i * 0.21, 0.08],
          ],
          0.14,
        );
      puff(g, cheek, s * 0.127, -0.204, 0.46, 0.213, 0.156, 0.18);
      eye(g, s, 0.286, 0.042, 0.48, 0.153, hue, 1);
    });
    puff(g, ink, 0, -0.125, 0.649, 0.107, 0.065, 0.048);
    grin(g, -0.234, 0.642, 0.096);
  }
  function nod(g: Joint, force = 0.31) {
    const { y, z } = g.position;
    motions.push((t, a) => {
      g.position.y = y + 0.027 * cos(2.65 * t) - 0.058 * a;
      g.position.z = z + force * a;
      g.rotation.x = 0.035 * sin(t * 2.65) + a * 0.26;
      g.rotation.y = 0.073 * sin(t * 1.6 + id);
    });
  }
  switch (id) {
    case 36: {
      // Frog with a water lily and telescoping tongue.
      pads(fig, moss, 0.47, 0.28, 0.27);
      const body = rig(fig, 0, 0.55, 0);
      puff(body, moss, 0, 0, 0, 0.62, 0.48, 0.56);
      const throat = rig(body, 0, -0.035, 0.29);
      puff(throat, [0xc5db49, ivory], 0, 0, 0, 0.53, 0.4, 0.357);
      pair((s) => puff(body, moss, s * 0.593, -0.16, -0.17, 0.239, 0.277, 0.364));
      const head = rig(body, 0, 0.4, 0.128);
      puff(head, moss, 0, 0, 0, 0.787, 0.452, 0.562);
      pair((s) => {
        puff(head, moss, s * 0.422, 0.305, 0.073, 0.275, 0.316, 0.29);
        eye(head, s, 0.41, 0.352, 0.382, 0.178, gold);
        puff(head, 0xff9354, s * 0.5, -0.031, 0.415, 0.099, 0.046, 0.041);
        puff(head, ink, s * 0.075, 0.091, 0.542, 0.025);
      });
      grin(head, -0.063, 0.551, 0.295);
      const tongue = rig(head, 0, -0.125, 0.563);
      bend(
        tongue,
        rose,
        [
          [0, 0, 0],
          [0.116, -0.075, 0.325],
          [0.095, -0.046, 0.77],
        ],
        0.061,
        0.074,
      );
      puff(tongue, 0xff7494, 0.095, -0.046, 0.77, 0.093);
      for (let i = 0; i < 6; i++) {
        const p = rig(head, 0, 0.488, -0.034);
        p.rotation.y = (i * PI) / 3;
        puff(p, [0xf32d70, 0xffb4ea], 0, 0.082, 0.114, 0.08, 0.162, 0.069).rotation.x = 0.83;
      }
      puff(head, gold, 0, 0.63, -0.034, 0.081);
      motions.push((t, a) => {
        body.position.y = 0.55 + 0.032 * sin(t * 3) + 0.21 * a;
        throat.scale.z = 1 + 0.175 * sin(4 * t);
        tongue.visible = a > 0.08;
        tongue.scale.z = Math.max(0.001, a * 1.7);
        head.rotation.x = -0.17 * a;
      });
      break;
    }
    case 37: {
      // Mycelium snail with coiled shell.
      puff(fig, [0x217b7b, 0x85f4bc], 0, 0.203, -0.024, 0.537, 0.202, 0.87);
      const shell = rig(fig, 0, 0.687, -0.252);
      puff(shell, [0x74338e, 0xfb8c56], 0, 0, 0, 0.599, 0.613, 0.635);
      pair((s) => {
        const spiral: Vec[] = [];
        for (let i = 0; i <= 22; i++) {
          const u = i / 22,
            r = 0.053 + 0.421 * u,
            t = u * PI * 3.73;
          spiral.push([s * (0.609 - 0.53 * r * r), r * sin(t), r * cos(t)]);
        }
        bend(shell, 0xffda7d, spiral, 0.031, 0.061);
      });
      for (const d of [-1, 0, 1]) {
        const stalk = rig(shell, d * 0.318, 0.475, 0);
        stalk.rotation.z = -d * 0.51;
        stalk.scale.setScalar(d ? 0.62 : 1);
        cone(stalk, ivory, 0, 0.186, 0, 0.124, 0.43, 0.124, 0.083);
        puff(stalk, [0xc50e48, 0xff692d], 0, 0.409, 0, 0.397, 0.224, 0.395);
        for (let i = 0; i < 7; i++)
          puff(stalk, ivory, 0.29 * cos(i * 0.9), 0.551, 0.29 * sin(i * 0.9), 0.057, 0.029, 0.054);
        puff(stalk, ivory, -0.101, 0.614, 0.093, 0.077, 0.032, 0.09);
      }
      const head = rig(fig, 0, 0.553, 0.569);
      puff(head, [0x2eb284, 0xb8f38f], 0, 0, 0, 0.486, 0.409, 0.427);
      pair((s) => {
        bend(
          head,
          moss,
          [
            [s * 0.228, 0.182, 0.038],
            [s * 0.32, 0.347, 0.106],
            [s * 0.453, 0.51, 0.183],
          ],
          0.076,
          0.046,
        );
        puff(head, [0x29c6ad, 0xdbff71], s * 0.453, 0.501, 0.181, 0.105);
        eye(head, s, 0.215, 0.056, 0.345, 0.12, teal);
      });
      grin(head, -0.089, 0.418, 0.119);
      nod(head, 0.41);
      motions.push((t, a) => {
        shell.rotation.z = 0.065 * sin(2 * t);
        shell.rotation.x = -a * 0.52;
      });
      break;
    }
    case 38: {
      // Twin sickles.
      for (const y of [0, 1])
        pair((s) =>
          bend(
            fig,
            [ink, 0x94ec42],
            [
              [s * 0.12, 0.553, -y * 0.25],
              [s * (0.66 - y * 0.205), 0.558, -y * 0.42],
              [s * (0.76 - y * 0.21), 0.023, 0.34 - y * 0.96],
            ],
            0.095,
            0.031,
            0.01,
          ),
        );
      puff(fig, moss, 0, 0.532, -0.261, 0.427, 0.376, 0.646);
      const spine = rig(fig, 0, 0.506, 0);
      cone(spine, moss, 0, 0.507, 0, 0.253, 1.15, 0.271, 0.144);
      for (let i = 0; i < 3; i++)
        puff(spine, gilt, 0, 0.236 + i * 0.204, 0.113, 0.216 - i * 0.026, 0.118, 0.152);
      const head = rig(spine, 0, 1.124, 0.075);
      puff(head, [0x046347, 0x72fe51], 0, 0.031, 0, 0.587, 0.384, 0.4);
      pair((s) => {
        eye(head, s, 0.374, 0.011, 0.267, 0.138, rose, 1);
        bend(
          head,
          night,
          [
            [s * 0.12, 0.263, 0],
            [s * 0.262, 0.581, 0],
            [s * 0.48, 0.778, -0.15],
          ],
          0.035,
        );
        bend(
          head,
          gilt,
          [
            [s * 0.16, -0.148, 0.276],
            [s * 0.125, -0.31, 0.386],
            [s * 0.016, -0.257, 0.41],
          ],
          0.089,
        );
        const arm = rig(spine, s * 0.215, 0.815, 0);
        bend(
          arm,
          moss,
          [
            [0, 0, 0],
            [s * 0.261, -0.272, 0.132],
            [s * 0.54, 0.26, 0.203],
          ],
          0.098,
          0.117,
          0.038,
        );
        bend(
          arm,
          [0xddffe6, 0x27ffb5],
          [
            [s * 0.54, 0.255, 0.203],
            [s * 0.674, -0.14, 0.531],
            [s * 0.469, -0.609, 0.843],
          ],
          0.144,
          0.006,
          0.037,
        );
        for (let j = 0; j < 3; j++)
          shard(arm, gold, s * 0.625, 0.08 - j * 0.124, 0.31 + j * 0.094, 0.076, 0.049, 0.152).rotation.x =
            -0.32;
        motions.push((t, a) => {
          arm.rotation.x = 0.105 * sin(3 * t + s) + 1.22 * a;
          arm.rotation.y = -s * (0.11 + 0.37 * a);
        });
      });
      shard(head, gold, 0, 0.151, 0.374, 0.073, 0.193, 0.065);
      nod(head, 0.1);
      motions.push((t, a) => (spine.rotation.x = 0.118 + 0.052 * cos(t * 2.9) + 0.473 * a));
      break;
    }
    case 39: {
      // Ancient owl.
      pads(fig, gilt, 0.252, 0.19, 0.205);
      puff(fig, [0x29564d, 0x29b195], 0, 0.789, 0, 0.536, 0.745, 0.48);
      puff(fig, [0xd29648, ivory], 0, 0.792, 0.23, 0.456, 0.585, 0.354);
      for (let i = 0; i < 3; i++)
        pair(
          (s) =>
            (shard(
              fig,
              0x973a2c,
              s * (0.08 + i * 0.058),
              0.5 + i * 0.159,
              0.56,
              0.07,
              0.082,
              0.028,
            ).rotation.z = -s * 0.53),
        );
      const head = rig(fig, 0, 1.455, 0.062);
      puff(head, [0x194057, 0x347e74], 0, 0, 0, 0.683, 0.568, 0.582);
      pair((s) => {
        wing(fig, s, 0.371, 0.997, 0, [0x205f66, 0x5ff9ab], gilt, 0.94, 0.194);
        puff(head, ivory, s * 0.274, 0, 0.349, 0.36, 0.39, 0.204);
        hoop(head, gilt, s * 0.257, 0.052, 0.526, 0.211, 0.032);
        eye(head, s, 0.26, 0.048, 0.536, 0.162, teal, 1);
        bend(
          head,
          moss,
          [
            [s * 0.094, 0.226, 0.401],
            [s * 0.49, 0.391, 0.314],
            [s * 0.791, 0.732, 0.116],
          ],
          0.158,
          0.007,
          0.064,
        );
      });
      bend(
        head,
        gilt,
        [
          [0, 0, 0.534],
          [0, -0.13, 0.705],
          [0, -0.294, 0.625],
        ],
        0.108,
        0.007,
      );
      diadem(head, 0, 0.506, 0.245, teal, 0.92);
      nod(head);
      halo(fig, 0.944, 1.307, -0.5, teal);
      break;
    }
    case 40: {
      pads(fig, gilt, 0.23, 0.195, 0.209);
      puff(fig, [0x213258, 0x2b5ecc], 0, 0.74, 0, 0.57, 0.697, 0.52);
      puff(fig, pearl, 0, 0.7, 0.194, 0.477, 0.566, 0.398);
      const head = rig(fig, 0, 1.35, 0);
      puff(head, [0x163359, 0x478bd7], 0, 0, 0, 0.605, 0.559, 0.542);
      pair((s) => {
        puff(head, white, s * 0.19, -0.057, 0.287, 0.31, 0.355, 0.265);
        eye(head, s, 0.231, 0.016, 0.524, 0.112, ice);
        const flipper = rig(fig, s * 0.462, 0.946, 0);
        puff(flipper, [0x112354, 0x489ad8], s * 0.162, -0.267, 0, 0.147, 0.443, 0.229).rotation.z = s * 0.54;
        motions.push((t, a) => (flipper.rotation.z = s * (0.14 * sin(5 * t) + a * 1.235)));
      });
      puff(head, gilt, 0, -0.093, 0.57, 0.167, 0.079, 0.147);
      hoop(head, 0xed2a4f, 0, -0.326, 0, 0.462, 0.104, true);
      puff(head, 0xdb2243, 0.324, -0.579, 0.39, 0.104, 0.285, 0.068).rotation.z = 0.409;
      for (let i = -1; i <= 1; i++)
        shard(head, frost, i * 0.148, 0.559, 0.106, 0.115, 0.32 - 0.102 * Math.abs(i), 0.107).rotation.z =
          -i * 0.427;
      nod(head, 0.38);
      break;
    }
    case 41: {
      for (const d of [-1, 1])
        pair((s) => {
          puff(fig, night, s * 0.251, 0.253, d * 0.335, 0.126, 0.24, 0.118);
          puff(fig, ink, s * 0.251, 0.112, d * 0.335, 0.163, 0.115, 0.157);
        });
      puff(fig, pearl, 0, 0.717, -0.09, 0.523, 0.532, 0.706);
      const head = rig(fig, 0, 1.052, 0.431);
      puff(head, [0x2f4574, 0x6495d5], 0, 0, 0, 0.47, 0.499, 0.447);
      pair((s) => {
        const v: Vec[] = [];
        for (let j = 0; j < 19; j++) {
          const r = 0.51 - j * 0.023,
            t = PI * 0.81 - j * 0.33;
          v.push([s * (0.544 + r * cos(t)), 0.081 + r * sin(t), -0.12 + j * 0.022]);
        }
        bend(head, frost, v, 0.151, 0.032);
        eye(head, s, 0.212, 0.024, 0.352, 0.112, gold, 1);
        puff(head, ivory, s * 0.073, -0.222, 0.416, 0.133, 0.101, 0.109);
      });
      for (let j = -2; j <= 2; j++) puff(head, pearl, j * 0.15, 0.415 - 0.03 * j * j, 0.106, 0.197);
      puff(head, ink, 0, -0.156, 0.506, 0.096, 0.064, 0.067);
      shard(head, ice, 0, 0.226, 0.425, 0.089, 0.146, 0.056);
      nod(head, 0.548);
      motions.push((t, a) => (head.rotation.x = 0.05 * sin(t * 2) + a * 0.83));
      break;
    }
    case 42: {
      pair((s) => {
        for (const d of [-1, 1]) {
          cone(fig, 0x544075, s * 0.397, 0.315, d * 0.354, 0.223, 0.56, 0.245, 0.181);
          hoop(fig, gilt, s * 0.397, 0.153, d * 0.354, 0.215, 0.046, true);
        }
      });
      puff(fig, [0x372859, 0x9373b2], 0, 0.896, -0.185, 0.772, 0.811, 0.827);
      const head = rig(fig, 0, 1.274, 0.363);
      puff(head, [0x483567, 0x855e94], 0, 0, 0, 0.713, 0.674, 0.602);
      pair((s) => {
        puff(head, [0x453375, 0xaf7dcb], s * 0.633, 0.059, -0.037, 0.391, 0.469, 0.19);
        eye(head, s, 0.33, 0.026, 0.518, 0.129, ice, 1);
        bend(
          head,
          [0x80d3fd, white],
          [
            [s * 0.376, -0.197, 0.378],
            [s * 0.66, -0.414, 0.768],
            [s * 0.868, -0.217, 1.079],
            [s * 0.77, 0.152, 1.159],
          ],
          0.123,
        );
        for (let i = 0; i < 3; i++)
          shard(
            head,
            frost,
            s * (0.199 + 0.18 * i),
            0.48 - 0.072 * i,
            0.293,
            0.164,
            0.453 - 0.057 * i,
            0.139,
          ).rotation.z = -s * (0.175 + i * 0.207);
      });
      shard(head, gold, 0, 0.327, 0.597, 0.157, 0.261, 0.107);
      const trunk = rig(head, 0, 0.019, 0.448);
      bend(
        trunk,
        [0x604785, 0x9473ba],
        [
          [0, 0, 0.06],
          [0, -0.424, 0.357],
          [0.089, -0.756, 0.589],
          [0.21, -0.607, 0.846],
        ],
        0.204,
        0.106,
      );
      puff(trunk, 0x704e97, 0.21, -0.607, 0.846, 0.12);
      hoop(trunk, gilt, 0.212, -0.61, 0.858, 0.113, 0.028).rotation.x = -0.34;
      motions.push((t, a) => {
        trunk.rotation.x = -0.96 * a + 0.063 * sin(t * 3);
        trunk.rotation.z = 0.161 * sin(t * 2.5);
      });
      nod(head, 0.269);
      break;
    }
    case 43: {
      pads(fig, pearl, 0.342, 0.4, 0.215);
      puff(fig, pearl, 0, 0.707, -0.14, 0.553, 0.671, 0.707);
      pair((s) => {
        puff(fig, pearl, s * 0.417, 0.344, -0.375, 0.25, 0.326, 0.325);
        puff(fig, white, s * 0.321, 0.408, 0.331, 0.184, 0.386, 0.216);
        for (let i = 0; i < 3; i++)
          shard(fig, frost, s * (0.35 + 0.12 * i), 0.9 - i * 0.08, 0.107, 0.17, 0.427, 0.123).rotation.z =
            -s * (0.65 + 0.211 * i);
      });
      tail(fig, [0x659bce, white], night, 1, 0.273, 0.287, -0.639, 1.14);
      const head = rig(fig, 0, 1.352, 0.255);
      feline(head, pearl, white, ice, 0.482);
      pair((s) => {
        for (let j = 0; j < 3; j++) {
          puff(
            head,
            night,
            s * (0.179 + j * 0.102),
            0.354 - 0.047 * j,
            0.395,
            0.045,
            0.072,
            0.055,
          ).rotation.z = s * 0.4;
          puff(head, night, s * (0.486 + 0.039 * j), -0.143 - 0.081 * j, 0.383, 0.071, 0.033, 0.048);
        }
      });
      diadem(head, 0, 0.447, 0.252, ice, 0.95);
      hoop(fig, gilt, 0, 0.894, 0.129, 0.434, 0.057, true);
      shard(fig, frost, 0, 0.766, 0.598, 0.131, 0.235, 0.101);
      nod(head, 0.43);
      halo(fig, 0.926, 1.302, -0.505, ice);
      break;
    }
    case 44: {
      // Vent-armored armadillo
      const shell = rig(fig, 0, 0.735, -0.216);
      puff(shell, lava, 0, 0, 0, 0.63, 0.676, 0.803);
      for (let i = -2; i <= 2; i++) {
        const r = 1 - i * i * 0.055;
        puff(shell, [0x301f39, 0x654263], 0, 0.048, i * 0.277, 0.719 * r, 0.7 * r, 0.174);
        shard(shell, [0x802f27, 0xff6e0e], 0, 0.734 * r, i * 0.277, 0.105, 0.243, 0.142).rotation.x = -0.444;
        pair(
          (s) =>
            (shard(shell, 0xff8c1f, s * 0.58 * r, 0.379 * r, i * 0.277, 0.069, 0.145, 0.078).rotation.z =
              -s * 0.947),
        );
      }
      pair((s) => {
        for (const d of [-1, 1]) {
          puff(fig, [0x382038, 0x9c4345], s * 0.419, 0.246, d * 0.484, 0.175, 0.253, 0.192);
          for (let j = -1; j <= 1; j++)
            shard(
              fig,
              ivory,
              s * 0.419 + 0.082 * j,
              0.082,
              d * 0.484 + 0.158,
              0.063,
              0.075,
              0.154,
            ).rotation.x = -0.256;
        }
      });
      const head = rig(fig, 0, 0.596, 0.584);
      puff(head, [0xbd4941, 0xff9a48], 0, 0.092, 0.098, 0.428, 0.426, 0.43);
      pair((s) => {
        ear(head, s, 0.258, 0.361, 0.056, night, 0.385, 0xe46234);
        eye(head, s, 0.233, 0.137, 0.434, 0.104, gold);
      });
      puff(head, 0xffbc6a, 0, -0.092, 0.405, 0.241, 0.176, 0.293);
      puff(head, ink, 0, -0.04, 0.675, 0.127, 0.097, 0.086);
      nod(head, 0.291);
      motions.push((t, a) => {
        shell.rotation.x = 0.704 * a;
        shell.rotation.z = 0.053 * sin(t * 3);
      });
      break;
    }
    case 45: {
      pads(fig, ink, 0.227, 0.023, 0.224);
      const body = rig(fig, 0, 0.655, 0);
      puff(body, [ink, 0x432337], 0, 0, 0, 0.411, 0.607, 0.377);
      shard(body, 0xff471c, 0, -0.073, 0.354, 0.124, 0.211, 0.056);
      pair((s) => {
        const arm = rig(body, s * 0.299, 0.09, 0);
        puff(arm, ink, s * 0.176, -0.18, 0, 0.136, 0.294, 0.155).rotation.z = s * 0.542;
        puff(arm, lava, s * 0.305, -0.349, 0.055, 0.184, 0.187, 0.21);
        motions.push((t, a) => (arm.rotation.x = -(0.367 + 0.289 * sin(t * 2.4 + s) + a * 1.994)));
      });
      const head = rig(body, 0, 0.604, 0);
      puff(head, [0x280f29, 0x55273b], 0, 0, 0, 0.589, 0.487, 0.516);
      pair((s) => {
        bend(
          head,
          [0x703828, 0xfcca45],
          [
            [s * 0.422, 0.25, -0.078],
            [s * 0.681, 0.39, -0.109],
            [s * 0.659, 0.728, 0.059],
          ],
          0.157,
        );
        eye(head, s, 0.261, 0.068, 0.446, 0.159, 0xff4819, 1.24);
        cone(head, ivory, s * 0.149, -0.199, 0.473, 0.046, 0.157).rotation.x = PI;
        bend(
          head,
          0xc2341d,
          [
            [s * 0.368, -0.113, 0.365],
            [s * 0.51, -0.042, 0.334],
            [s * 0.58, 0.014, 0.183],
          ],
          0.03,
        );
      });
      grin(head, -0.126, 0.503, 0.209);
      const fire = rig(head, 0, 0.34, -0.027);
      bend(
        fire,
        lava,
        [
          [0, 0, 0],
          [-0.083, 0.285, 0],
          [0.092, 0.551, 0],
          [0.054, 0.765, -0.055],
        ],
        0.224,
        0.004,
        0.061,
      );
      bend(
        fire,
        [gold, ivory],
        [
          [0, 0.036, 0.132],
          [0.009, 0.236, 0.192],
          [-0.014, 0.439, 0.141],
        ],
        0.095,
        0.003,
        0.016,
      );
      nod(head, 0.232);
      motions.push((t, a) => {
        fire.scale.y = 1 + 0.122 * cos(t * 9) + 0.33 * a;
        fire.rotation.z = 0.091 * sin(t * 6);
        body.rotation.y = 0.263 * sin(t * 3) + 0.424 * a;
      });
      break;
    }
    case 46: {
      pads(fig, 0x4f2833, 0.366, 0.216, 0.252);
      const body = rig(fig, 0, 0.915, 0);
      puff(body, [0x391826, 0x9a3830], 0, -0.143, -0.152, 0.686, 0.758, 0.626);
      hoop(body, gilt, 0, -0.441, -0.055, 0.534, 0.071, true);
      const head = rig(body, 0, 0.476, 0.206);
      puff(head, [0x5f2940, 0xc15334], 0, 0, 0, 0.678, 0.627, 0.55);
      for (let i = -2; i <= 2; i++)
        shard(
          head,
          lava,
          i * 0.178,
          0.544 - 0.044 * Math.abs(i),
          0.024,
          0.188,
          0.535 - 0.091 * Math.abs(i),
          0.29,
        ).rotation.z = -i * 0.32;
      pair((s) => {
        ear(head, s, 0.492, 0.263, -0.095, 0x50212b, 0.461, 0xfb5a47);
        bend(
          head,
          ivory,
          [
            [s * 0.31, -0.263, 0.39],
            [s * 0.556, -0.341, 0.525],
            [s * 0.682, 0.101, 0.591],
          ],
          0.115,
          0.004,
          0.019,
        );
        eye(head, s, 0.29, 0.088, 0.478, 0.131, gold, 1.08);
        puff(body, night, s * 0.555, 0.136, -0.025, 0.339, 0.263, 0.336);
        shard(body, gold, s * 0.75, 0.277, 0.057, 0.117, 0.26, 0.114).rotation.z = -s * 0.881;
      });
      puff(head, 0xfa6756, 0, -0.179, 0.536, 0.315, 0.204, 0.173);
      pair((s) => puff(head, 0x401326, s * 0.11, -0.159, 0.694, 0.056, 0.086, 0.033));
      hoop(head, gilt, 0, -0.335, 0.706, 0.106, 0.026);
      const hammer = rig(body, 0.54, 0.011, 0.064);
      bend(
        hammer,
        0x642626,
        [
          [0, 0, 0],
          [0.342, -0.28, 0.05],
          [0.491, -0.28, 0.314],
        ],
        0.15,
        0.194,
      );
      puff(hammer, 0x77372f, 0.5, -0.274, 0.358, 0.225);
      cone(hammer, 0x8f4c38, 0.5, 0.092, 0.37, 0.067, 1.478, 0.067, 0.069);
      for (const j of [-1, 1]) hoop(hammer, gilt, 0.5, j * 0.466, 0.37, 0.072, 0.029, true);
      const mallet = rig(hammer, 0.5, 0.847, 0.37);
      cone(mallet, night, 0, 0, 0, 0.365, 0.935, 0.356, 0.365).rotation.x = PI / 2;
      for (const d of [-1, 1]) hoop(mallet, lava, 0, 0, 0.359 * d, 0.349, 0.058);
      hoop(mallet, gilt, 0, 0, 0.48, 0.307, 0.041);
      shard(mallet, 0xff5313, 0, 0, 0.482, 0.129, 0.234, 0.033);
      bend(
        body,
        0x5b2b33,
        [
          [-0.618, 0.044, -0.01],
          [-0.856, -0.204, 0.06],
          [-0.69, -0.493, 0.287],
        ],
        0.145,
        0.203,
      );
      nod(head, 0.16);
      motions.push((t, a) => {
        hammer.rotation.z = -0.16 + 0.069 * sin(t * 3) + 0.41 * a;
        hammer.rotation.x = 0.069 * cos(t * 3) + a * 1.49;
        body.rotation.y = -0.277 * a;
      });
      break;
    }
    case 47: {
      // Erupting fortress.
      pair((s) => {
        for (const d of [-1, 1]) {
          cone(fig, [0x281c31, 0x5b3845], s * 0.544, 0.315, d * 0.508, 0.263, 0.579, 0.255, 0.204);
          hoop(fig, lava, s * 0.544, 0.207, d * 0.508, 0.227, 0.047, true);
          for (let j = -1; j <= 1; j++)
            shard(fig, 0xffaf43, s * 0.544 + j * 0.133, 0.086, d * 0.508 + 0.195, 0.083, 0.084, 0.139);
        }
      });
      puff(fig, lava, 0, 0.664, -0.151, 0.923, 0.72, 0.904);
      for (let i = 0; i < 9; i++) {
        const a = (2 * PI * i) / 9;
        const plate = rig(fig, 0.727 * sin(a), 0.768, -0.15 + 0.737 * cos(a));
        plate.rotation.y = a;
        puff(plate, [ink, 0x503d58], 0, 0, 0, 0.26, 0.376, 0.237).rotation.x = -0.51;
        shard(plate, 0xf84a23, 0, 0.071, 0.205, 0.051, 0.129, 0.036);
      }
      cone(fig, [0x352234, 0x7b3b42], 0, 1.288, -0.138, 0.7, 0.7, 0.686, 0.366);
      hoop(fig, lava, 0, 1.627, -0.138, 0.355, 0.077, true);
      const blaze = rig(fig, 0, 1.571, -0.138);
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.152;
        bend(
          blaze,
          lava,
          [
            [a, 0, 0],
            [a * 1.14, 0.286, 0],
            [a * 1.63 + 0.104, 0.689 - Math.abs(a) * 0.85, -0.12],
          ],
          0.128,
          0.004,
          0.044,
        );
      }
      pair((s) => {
        cone(fig, [0x421931, 0x9c5548], s * 0.644, 1.165, -0.202, 0.21, 0.47, 0.192, 0.122).rotation.z =
          -s * 0.383;
        puff(fig, 0xff6f15, s * 0.74, 1.38, -0.202, 0.119);
      });
      const head = rig(fig, 0, 0.658, 0.763);
      puff(head, [0x3c334a, 0x685469], 0, 0, 0, 0.477, 0.421, 0.469);
      pair((s) => {
        eye(head, s, 0.256, 0.064, 0.357, 0.106, gold, 1);
        bend(
          head,
          gilt,
          [
            [s * 0.369, -0.13, 0.239],
            [s * 0.55, 0.007, 0.352],
            [s * 0.633, 0.267, 0.256],
          ],
          0.073,
          0.003,
        );
      });
      puff(head, [0x954655, 0xe59856], 0, -0.118, 0.351, 0.289, 0.181, 0.217);
      grin(head, -0.132, 0.546, 0.183);
      shard(head, lava, 0, 0.242, 0.349, 0.092, 0.149, 0.116);
      nod(head, 0.326);
      motions.push((t, a, p) => {
        blaze.scale.y = 0.78 + 0.159 * p + 0.13 * cos(t * 5) + 0.38 * a;
        blaze.rotation.y = t * 0.51;
      });
      break;
    }
    case 48: {
      pads(fig, night, 0.233, 0.25, 0.143);
      puff(fig, [0x182037, 0x34477a], 0, 0.67, 0, 0.392, 0.637, 0.45);
      cone(fig, gilt, 0, 0.817, 0, 0.463, 0.314, 0.495, 0.313);
      hoop(fig, teal, 0, 0.862, 0, 0.391, 0.027, true);
      shard(fig, 0x0e968d, 0, 0.735, 0.466, 0.13, 0.143, 0.063);
      pair((s) => {
        puff(fig, ink, s * 0.314, 0.387, 0.098, 0.101, 0.338, 0.133).rotation.z = s * 0.114;
        hoop(fig, gilt, s * 0.35, 0.252, 0.1, 0.107, 0.043, true);
      });
      const head = rig(fig, 0, 1.357, 0.006);
      puff(head, [0x12203c, 0x284672], 0, 0, 0, 0.574, 0.507, 0.454);
      pair((s) => {
        ear(head, s, 0.267, 0.293, 0, night, 0.898, gilt);
        eye(head, s, 0.266, 0.039, 0.376, 0.113, teal, 1);
        bend(
          head,
          gold,
          [
            [s * 0.275, -0.109, 0.379],
            [s * 0.496, -0.182, 0.221],
            [s * 0.586, -0.103, 0.069],
          ],
          0.041,
        );
        hoop(head, gilt, s * 0.533, -0.067, 0.026, 0.093, 0.019);
      });
      puff(head, 0x334473, 0, -0.143, 0.429, 0.232, 0.193, 0.362);
      puff(head, ink, 0, -0.061, 0.776, 0.116, 0.079, 0.062);
      shard(head, gilt, 0, 0.326, 0.406, 0.128, 0.194, 0.052);
      shard(head, teal, 0, 0.323, 0.455, 0.061, 0.118, 0.036);
      nod(head, 0.276);
      tail(fig, ink, gilt, 1, 0.179, 0.376, -0.248, 0.744);
      break;
    }
    case 49: {
      const bottle = rig(fig, 0, 0.589, 0);
      for (const d of [-1, 1]) {
        cone(bottle, [0x824784, 0x45c7bf], 0, d * 0.247, 0, 0.062, 0.491, 0.062, 0.331).rotation.x =
          d > 0 ? 0 : PI;
        cone(bottle, gilt, 0, d * 0.517, 0, 0.441, 0.094, 0.441, 0.441);
        cone(bottle, night, 0, d * 0.591, 0, 0.389, 0.067, 0.389, 0.364);
        hoop(bottle, gold, 0, d * 0.447, 0, 0.331, 0.041, true);
      }
      pair((s) => cone(bottle, gilt, s * 0.376, 0, 0, 0.03, 1, 0.03, 0.03));
      for (let i = -2; i <= 2; i++) puff(bottle, gold, 0, i * 0.086, 0.093 + Math.abs(i) * 0.05, 0.028);
      const head = rig(fig, 0, 1.617, 0);
      puff(head, [0x1766ab, 0x61edf1], 0, 0, 0, 0.515, 0.455, 0.44);
      pair((s) => {
        eye(head, s, 0.216, 0.029, 0.389, 0.109, rose, 1);
        bend(
          head,
          plum,
          [
            [s * 0.044, -0.121, 0.432],
            [s * 0.256, -0.172, 0.49],
            [s * 0.415, -0.039, 0.423],
          ],
          0.068,
          0.004,
          0.024,
        );
        puff(head, [0x1b6a99, teal], s * 0.694, -0.289, 0, 0.165, 0.241, 0.189).rotation.z = -s * 0.51;
        hoop(head, gold, s * 0.665, -0.396, 0, 0.158, 0.04, true);
      });
      for (let i = 0; i < 3; i++)
        puff(head, violet, 0, 0.305 + i * 0.089, 0, 0.565 - 0.054 * i, 0.14, 0.494 - i * 0.055).rotation.z =
          0.177 * cos(i * 3);
      hoop(head, gilt, 0, 0.315, 0.471, 0.111, 0.034);
      shard(head, teal, 0, 0.297, 0.524, 0.068, 0.133, 0.044);
      bend(
        head,
        gilt,
        [
          [0, 0.482, 0.08],
          [0.029, 0.721, 0],
          [0.296, 0.94, -0.13],
        ],
        0.096,
        0.008,
        0.049,
      );
      nod(head);
      motions.push((t, a) => {
        bottle.rotation.y = sin(2 * t) * 0.183;
        bottle.rotation.z = PI * a;
      });
      break;
    }
    case 50: {
      const body = rig(fig, 0, 0.736, 0);
      puff(body, [night, 0xb84932], 0, 0.084, 0, 0.452, 0.61, 0.519);
      pair((s) => {
        wing(body, s, 0.311, 0.17, 0, [0x4f2127, 0xf3b23f], pearl, 1.102, 0.29);
        puff(body, gold, s * 0.209, -0.462, 0.176, 0.117, 0.212, 0.121);
        for (let j = -1; j <= 1; j++)
          bend(
            body,
            ink,
            [
              [s * 0.209 + j * 0.062, -0.508, 0.192],
              [s * 0.209 + j * 0.08, -0.623, 0.307],
              [s * 0.209 + j * 0.072, -0.708, 0.293],
            ],
            0.047,
          );
      });
      for (let i = 0; i < 10; i++)
        puff(body, pearl, 0.377 * sin((i * PI) / 5), 0.432, 0.371 * cos((i * PI) / 5), 0.163, 0.206, 0.194);
      const head = rig(body, 0, 0.795, 0.221);
      puff(head, [0xd05439, 0xffb257], 0, 0, 0, 0.435, 0.442, 0.397);
      for (let i = -1; i <= 1; i++)
        shard(head, night, i * 0.119, 0.393, -0.08, 0.114, 0.317 - 0.062 * Math.abs(i), 0.175).rotation.x =
          -0.46;
      pair((s) => eye(head, s, 0.213, 0.051, 0.337, 0.104, rose, 1.51));
      bend(
        head,
        gilt,
        [
          [0, -0.053, 0.334],
          [0, -0.13, 0.628],
          [0, -0.394, 0.599],
        ],
        0.161,
        0.006,
        0.024,
      );
      nod(head, 0.435);
      motions.push((t, a) => (body.rotation.x = 0.046 * sin(t * 2.6) + 0.236 * a));
      break;
    }
    case 51: {
      puff(fig, [0xc37733, 0xf6d093], 0, 0.496, -0.276, 0.619, 0.512, 0.854);
      pair((s) => {
        puff(fig, gilt, s * 0.377, 0.242, 0.431, 0.21, 0.23, 0.671);
        hoop(fig, 0x188d9e, s * 0.377, 0.229, 0.686, 0.213, 0.055);
        for (let j = -1; j <= 1; j++)
          puff(fig, 0xfed688, s * 0.377 + 0.103 * j, 0.171, 1.053, 0.089, 0.12, 0.128);
        wing(fig, s, 0.439, 0.645, -0.342, [0x0b738c, 0x77ead3], gilt, 0.79, 0.613);
      });
      cone(fig, gilt, 0, 0.854, 0.268, 0.572, 0.452, 0.427, 0.471);
      hoop(fig, 0x1479aa, 0, 0.834, 0.267, 0.506, 0.047, true);
      shard(fig, teal, 0, 0.854, 0.752, 0.156, 0.199, 0.101);
      const head = rig(fig, 0, 1.474, 0.399);
      pair((s) => {
        const cloth = rig(head, s * 0.567, -0.091, -0.027);
        cloth.rotation.z = s * 0.159;
        cone(cloth, [0x10305d, 0x2097bb], 0, -0.069, 0, 0.269, 1.146, 0.269, 0.19);
        for (let j = -2; j <= 2; j++)
          hoop(cloth, gilt, 0, j * 0.18 - 0.059, 0, 0.235 - 0.014 * j, 0.036, true);
      });
      feline(head, [0xcb732e, 0xffda82], ivory, teal, 0.432);
      hoop(head, gilt, 0, 0.287, 0, 0.555, 0.065, true);
      shard(head, 0x1f7fc6, 0, 0.327, 0.483, 0.103, 0.18, 0.051);
      diadem(head, 0, 0.511, 0.014, teal, 0.78);
      halo(fig, 0.973, 1.376, -0.428, 0xf7b22f);
      nod(head, 0.329);
      break;
    }
    case 52: {
      const body = rig(fig, 0, 0.677, 0);
      puff(body, [0x101536, 0x433478], 0, 0, 0, 0.468, 0.608, 0.477);
      pair((s) => {
        wing(body, s, 0.309, 0.198, -0.017, [0x171634, 0x6735ac], violet, 0.916, 0.061);
        for (let j = -1; j <= 1; j++)
          bend(
            body,
            ink,
            [
              [s * 0.179 + j * 0.059, -0.387, 0.052],
              [s * 0.179 + j * 0.061, -0.568, 0.283],
              [s * 0.179 + j * 0.072, -0.674, 0.263],
            ],
            0.049,
          );
        hoop(body, gilt, s * 0.179, -0.441, 0.121, 0.113, 0.032, true);
      });
      const head = rig(body, 0, 0.547, 0.217);
      puff(head, [ink, 0x4f3983], 0, 0, 0, 0.503, 0.463, 0.483);
      bend(
        head,
        night,
        [
          [0, 0.294, 0.11],
          [0, 0.471, -0.079],
          [0, 0.607, -0.422],
        ],
        0.176,
        0.002,
        0.037,
      );
      pair((s) => {
        eye(head, s, 0.251, 0.064, 0.371, 0.118, rose, 1.23);
        bend(
          head,
          violet,
          [
            [s * 0.275, 0.158, 0.379],
            [s * 0.473, 0.266, 0.151],
            [s * 0.618, 0.314, -0.063],
          ],
          0.068,
          0.003,
        );
      });
      bend(
        head,
        [0x231338, 0x8067ab],
        [
          [0, -0.048, 0.347],
          [0, -0.087, 0.611],
          [0, -0.245, 0.773],
        ],
        0.162,
        0.007,
      );
      hoop(body, gilt, 0, 0.012, 0.472, 0.068, 0.023);
      shard(body, rose, 0, -0.118, 0.486, 0.082, 0.115, 0.064);
      nod(head, 0.477);
      break;
    }
    case 53: {
      const wax = rig(fig, 0, 0.807, 0);
      puff(wax, [0x411a58, 0x9353a8], 0, -0.39, 0, 0.732, 0.162, 0.715);
      hoop(wax, gilt, 0, -0.345, 0, 0.693, 0.049, true);
      cone(wax, 0x783079, 0, -0.574, 0, 0.099, 0.349, 0.099, 0.445);
      pair((s) => hoop(wax, gilt, s * 0.749, -0.217, 0, 0.136, 0.052));
      cone(wax, [0x73529e, 0xffe2da], 0, 0.123, 0, 0.492, 1.002, 0.487, 0.416);
      puff(wax, 0xf8e6db, 0, 0.594, 0, 0.435, 0.118, 0.439);
      for (let i = 0; i < 9; i++) {
        const t = (2 * PI * i) / 9,
          h = i % 2 ? 0.268 : 0.155;
        puff(wax, [0xd9c2e3, 0xffefd4], 0.414 * sin(t), 0.568 - h * 0.48, 0.415 * cos(t), 0.093, h, 0.091);
      }
      pair((s) => eye(wax, s, 0.207, 0.088, 0.395, 0.124, 0xbca1ff));
      grin(wax, -0.091, 0.465, 0.125);
      puff(wax, ink, 0, 0.771, 0, 0.048, 0.168, 0.044);
      const flame = rig(wax, 0, 0.752, 0);
      bend(
        flame,
        [0x882bd9, 0xf697ff],
        [
          [0, 0, 0],
          [0.042, 0.299, 0],
          [-0.119, 0.616, 0],
          [0.033, 0.867, 0],
        ],
        0.109,
        0.002,
        0.203,
      );
      bend(
        flame,
        [0x85e9ff, white],
        [
          [0, 0.054, 0.094],
          [0.026, 0.226, 0.211],
          [-0.024, 0.476, 0.224],
        ],
        0.072,
        0.003,
        0.053,
      );
      for (let i = 0; i < 3; i++) {
        const w = rig(wax);
        shard(w, 0x8dfce6, 0.847, 0.808, 0.067, 0.065, 0.149, 0.049);
        motions.push((t, a) => {
          w.rotation.y = (i * PI * 2) / 3 + t * 1.661;
          w.rotation.z = 0.107 * sin(t * 2.85 + i);
          w.position.z = a * 0.279;
        });
      }
      motions.push((t, a) => {
        flame.scale.y = 1 + 0.133 * cos(t * 7.62) + 0.45 * a;
        flame.rotation.z = 0.187 * sin(t * 4);
        wax.rotation.x = 0.069 * sin(2 * t) + 0.388 * a;
      });
      break;
    }
    case 54: {
      const cloak = rig(fig, 0, 0.917, 0);
      cone(cloak, [0x41136b, ink], 0, -0.271, 0, 0.624, 1.097, 0.537, 0.197);
      for (let j = 0; j < 9; j++) {
        const a = (2 * PI * j) / 9;
        shard(cloak, 0x641e98, 0.529 * sin(a), -0.672, 0.493 * cos(a), 0.138, 0.321, 0.134);
      }
      const hood = rig(cloak, 0, 0.515, 0.048);
      puff(hood, [0x271337, 0x5e3386], 0, 0, 0, 0.604, 0.606, 0.604);
      bend(
        hood,
        [0x290f47, 0x824ebe],
        [
          [0, 0.093, 0.028],
          [0, 0.549, -0.161],
          [-0.144, 0.819, -0.472],
        ],
        0.504,
        0.003,
        0.029,
      );
      puff(hood, ink, 0, -0.075, 0.297, 0.508, 0.471, 0.387);
      puff(hood, ivory, 0, -0.072, 0.48, 0.405, 0.33, 0.251);
      pair((s) => {
        puff(hood, ink, s * 0.158, -0.039, 0.687, 0.123, 0.143, 0.054).rotation.z = s * 0.337;
        puff(hood, teal, s * 0.156, -0.055, 0.744, 0.036, 0.061, 0.016, true);
        cone(cloak, 0x392363, s * 0.464, 0.038, 0, 0.193, 0.662, 0.203, 0.137).rotation.z = s * 0.704;
      });
      for (let j = -1; j <= 1; j++) puff(hood, pearl, j * 0.098, -0.351, 0.592, 0.044, 0.114, 0.057);
      shard(hood, night, 0, -0.17, 0.732, 0.056, 0.053, 0.021);
      const weapon = rig(cloak, -0.607, -0.146, 0.178);
      puff(weapon, ivory, -0.062, -0.004, 0.043, 0.139);
      cone(weapon, [ink, 0x7d409c], -0.1, 0.458, 0.073, 0.056, 1.932, 0.056, 0.05);
      hoop(weapon, gilt, -0.1, 1.306, 0.094, 0.114, 0.037);
      bend(
        weapon,
        [0x73dacc, 0xe5fff3],
        [
          [-0.088, 1.292, 0.071],
          [-0.437, 1.005, 0.109],
          [-0.697, 0.511, 0.125],
          [-0.624, 0.057, 0.152],
        ],
        0.148,
        0.004,
        0.043,
      );
      bend(
        weapon,
        [0x105059, 0x2ceeac],
        [
          [-0.08, 1.423, 0.071],
          [-0.5, 1.094, 0.109],
          [-0.792, 0.551, 0.161],
          [-0.673, 0.079, 0.154],
        ],
        0.067,
        0.004,
      );
      const orb = rig(cloak, 0.614, -0.102, 0.261);
      puff(orb, teal, 0, 0.142, 0, 0.149, 0.155, 0.15, true);
      hoop(orb, gold, 0, 0.144, 0, 0.191, 0.031).rotation.y = 0.577;
      nod(hood, 0.114);
      motions.push((t, a) => {
        weapon.rotation.x = 0.086 * sin(3 * t) + 1.512 * a;
        weapon.rotation.z = 0.108 + 0.46 * a;
        orb.position.y = -0.091 + 0.078 * cos(3 * t);
        cloak.rotation.y = 0.145 * sin(2 * t) - 0.479 * a;
      });
      break;
    }
    case 55: {
      for (let j = -4; j <= 4; j++) {
        const base = rig(fig, 0, 0.383, -0.43);
        const len = 1.84 - 0.095 * Math.abs(j),
          dye: Dye = Math.abs(j) % 2 ? [0x7036a5, 0xf45eb1] : [0x513398, 0xc886ff];
        base.rotation.z = j * 0.326;
        bend(
          base,
          dye,
          [
            [0, 0, 0],
            [0, len * 0.45, -0.161],
            [0, len * 0.788, -0.041],
          ],
          0.143,
          0.174,
          0.099,
        );
        bend(
          base,
          [0xffaddc, 0xfff9f1],
          [
            [0, len * 0.765, -0.05],
            [0.059, len * 0.939, -0.037],
            [-0.038, len * 1.152, 0.119],
          ],
          0.174,
          0.007,
          0.027,
        );
        motions.push((t, a, p) => {
          base.rotation.z = j * (0.335 + 0.017 * sin(t * 2.337) + 0.012 * (p - 1)) + 0.041 * sin(t * 3 + j);
          base.rotation.x = 0.116 * cos(t * 2 + j) + 0.43 * a;
        });
      }
      pads(fig, ivory, 0.282, 0.431, 0.179);
      puff(fig, [0xdb9adf, 0xfff1fa], 0, 0.705, 0.141, 0.491, 0.619, 0.48);
      pair((s) => {
        puff(fig, white, s * 0.293, 0.462, 0.419, 0.139, 0.346, 0.165);
        hoop(fig, gilt, s * 0.293, 0.296, 0.424, 0.131, 0.038, true);
      });
      const head = rig(fig, 0, 1.239, 0.369);
      feline(head, white, 0xffdfef, 0xf94686, 0.719);
      pair((s) => {
        bend(
          head,
          0xef275e,
          [
            [s * 0.41, 0.044, 0.45],
            [s * 0.557, 0.075, 0.354],
            [s * 0.68, 0.214, 0.219],
          ],
          0.036,
          0.003,
          0.014,
        );
        bend(
          head,
          0xef275e,
          [
            [s * 0.385, -0.096, 0.46],
            [s * 0.578, -0.111, 0.373],
            [s * 0.657, -0.071, 0.264],
          ],
          0.033,
          0.002,
          0.007,
        );
      });
      shard(head, gilt, 0, 0.344, 0.473, 0.129, 0.191, 0.053);
      shard(head, rose, 0, 0.355, 0.525, 0.069, 0.126, 0.032);
      hoop(fig, 0xbf1c5b, 0, 0.862, 0.221, 0.398, 0.073, true);
      puff(fig, gilt, 0, 0.734, 0.662, 0.134);
      bend(
        fig,
        night,
        [
          [-0.11, 0.689, 0.742],
          [0, 0.683, 0.775],
          [0.11, 0.689, 0.742],
        ],
        0.012,
        0.012,
      );
      nod(head, 0.494);
      break;
    }
    case 56: {
      const fish = rig(fig, 0, 0.837, 0.01);
      fish.rotation.y = -0.531;
      puff(fish, [0xa74828, 0xffce5e], 0, 0, -0.15, 0.526, 0.574, 0.853);
      puff(fish, [0xcb6233, 0xffcc71], 0, 0.044, 0.371, 0.573, 0.567, 0.501);
      const rudder = rig(fish, 0, 0.089, -0.637);
      for (let d = 0; d < 2; d++) {
        bend(
          rudder,
          [0x175d68, 0x4be7bc],
          [
            [0, 0, 0],
            [0, 0.057, -0.384],
            [0, d ? 0.489 : -0.376, -0.935],
          ],
          0.218,
          0.009,
          0.015,
        );
      }
      for (let j = 0; j < 4; j++) {
        shard(
          fish,
          0x178f7d,
          0,
          0.52 - j * 0.046,
          0.27 - 0.199 * j,
          0.102,
          0.294 - j * 0.031,
          0.208,
        ).rotation.x = -0.65;
        pair((s) => {
          puff(
            fish,
            j % 2 ? 0xe27130 : gold,
            s * (0.497 - j * 0.047),
            0.161,
            -j * 0.16,
            0.057,
            0.144,
            0.131,
          ).rotation.y = -s * 0.368;
        });
      }
      pair((s) => {
        eye(fish, s, 0.318, 0.111, 0.771, 0.146, teal);
        bend(
          fish,
          gilt,
          [
            [s * 0.118, -0.121, 0.836],
            [s * 0.476, -0.137, 0.904],
            [s * 0.706, 0.029, 0.793],
            [s * 0.661, 0.187, 0.655],
          ],
          0.045,
        );
        const fin = rig(fish, s * 0.408, -0.118, -0.041);
        for (let j = 0; j < 3; j++)
          bend(
            fin,
            [0x146d75, 0x5dffe0],
            [
              [0, 0, 0],
              [s * 0.295, -0.101, -0.147],
              [s * (0.63 - j * 0.119), -0.076 - j * 0.194, -0.404],
            ],
            0.093,
            0.002,
            0.055,
          );
        motions.push((t, a) => (fin.rotation.z = s * (0.364 * sin(4 * t) - a * 0.822)));
      });
      puff(fish, ink, 0, -0.088, 0.872, 0.145, 0.097, 0.019);
      hoop(fish, 0xff733f, 0, -0.092, 0.874, 0.136, 0.039).scale.y = 0.748;
      shard(fish, 0x19a795, 0, 0.354, 0.783, 0.104, 0.174, 0.063);
      motions.push((t, a) => {
        fish.rotation.y = -0.543 + 0.112 * cos(t * 2.279) + 0.466 * a;
        fish.rotation.z = 0.089 * sin(t * 2.18);
        rudder.rotation.y = 0.779 * sin(t * 4.29) + a * 0.63;
      });
      break;
    }
    case 57: {
      const bell = rig(fig, 0, 1, 0);
      hoop(bell, gilt, 0, 0.711, 0, 0.194, 0.068);
      puff(bell, [0x126055, 0x00bea7], 0, 0.265, 0, 0.514, 0.478, 0.502);
      cone(bell, [0x0b4942, 0x139e87], 0, -0.035, 0, 0.627, 0.703, 0.631, 0.515);
      for (let i = 0; i < 3; i++) hoop(bell, gilt, 0, 0.347 - i * 0.341, 0, 0.508 + 0.062 * i, 0.047, true);
      cone(bell, gilt, 0, -0.466, 0, 0.781, 0.224, 0.781, 0.594);
      puff(bell, ink, 0, -0.55, 0, 0.704, 0.078, 0.704);
      const clapper = rig(bell, 0, -0.47, 0);
      puff(clapper, 0xff8132, 0, -0.243, 0, 0.183);
      pair((s) => {
        eye(bell, s, 0.235, 0.146, 0.49, 0.113, gold);
        bend(
          bell,
          0xef3140,
          [
            [s * 0.134, 0.692, 0.018],
            [s * 0.442, 0.64, -0.309],
            [s * 0.803, 0.278, -0.369],
            [s * 0.989, 0.391, -0.143],
          ],
          0.113,
          0.018,
        );
        for (let j = 0; j < 3; j++)
          shard(bell, gold, s * (0.168 + j * 0.169), -0.164, 0.589 - j * 0.077, 0.063, 0.092, 0.047);
      });
      grin(bell, 0.026, 0.563, 0.138);
      motions.push((t, a) => {
        bell.rotation.z = 0.16 * sin(3 * t) - 0.6 * a;
        bell.rotation.x = 0.44 * a;
        clapper.rotation.z = 0.433 * sin(3 * t - 0.65) - 0.409 * a;
      });
      break;
    }
    case 58: {
      const statue = rig(fig, 0, 1.14, 0);
      cone(statue, [0x315b99, 0x45d5c7], 0, -0.408, 0, 0.415, 0.927, 0.396, 0.182);
      for (let i = 0; i < 8; i++) {
        const t = (i * PI) / 4;
        shard(statue, i % 2 ? gilt : pearl, 0.31 * sin(t), -0.699, 0.31 * cos(t), 0.143, 0.376, 0.128);
      }
      cone(statue, gilt, 0, -0.011, 0, 0.237, 0.496, 0.259, 0.531);
      shard(statue, teal, 0, 0.004, 0.433, 0.155, 0.233, 0.089);
      halo(statue, 0.627, 0.657, -0.408, teal);
      const helm = rig(statue, 0, 0.618, 0);
      puff(helm, [0x222040, 0x4e4178], 0, 0, 0, 0.389, 0.414, 0.392);
      pair((s) => {
        wing(statue, s, 0.219, 0.267, -0.183, pearl, gilt, 1.023, 0.344);
        wing(statue, s, 0.199, 0.103, -0.221, pearl, gilt, 0.789, -0.515);
        puff(helm, teal, s * 0.142, 0.003, 0.377, 0.104, 0.042, 0.026, true).rotation.z = s * 0.211;
        puff(helm, pearl, s * 0.311, 0.035, 0.156, 0.145, 0.371, 0.191).rotation.z = -s * 0.285;
        bend(
          helm,
          gilt,
          [
            [s * 0.02, 0.115, 0.379],
            [s * 0.242, 0.186, 0.297],
            [s * 0.54, 0.481, 0.223],
          ],
          0.091,
          0.004,
          0.024,
        );
        puff(statue, gilt, s * 0.404, 0.152, 0.254, 0.214, 0.227, 0.243);
        bend(
          statue,
          pearl,
          [
            [s * 0.433, 0.183, 0.243],
            [s * 0.409, -0.112, 0.377],
            [s * 0.149, -0.063, 0.576],
          ],
          0.124,
          0.094,
        );
      });
      shard(helm, gold, 0, 0.322, 0.293, 0.132, 0.334, 0.169);
      const sword = rig(statue, 0, -0.069, 0.622);
      cone(sword, 0x514576, 0, 0.054, 0, 0.05, 0.441, 0.05, 0.05);
      puff(sword, gilt, 0, 0.27, 0, 0.103);
      puff(sword, gilt, 0, -0.136, 0, 0.356, 0.071, 0.113);
      shard(sword, [0x37dad2, ivory], 0, -0.583, 0, 0.133, 0.53, 0.077);
      shard(sword, gilt, 0, -0.119, 0.07, 0.089, 0.164, 0.084);
      nod(helm, 0.107);
      motions.push((t, a) => {
        sword.rotation.x = -1.419 * a;
        sword.rotation.z = 0.041 * sin(t * 2) + 0.173 * a;
        statue.rotation.y = 0.092 * sin(t * 1.854) - 0.211 * a;
      });
      break;
    }
    case 60: {
      // The Eclipse Monarch floats inside a broken astrolabe. Wings, masks and rings keep separate pivots.
      const disk=rig(fig,0,1.36,-.45)
      hoop(disk,gilt,0,0,0,1.06,.046)
      hoop(disk,rose,0,0,-.04,.95,.019)
      for(let i=0;i<12;i++){
        const socket=rig(disk)
        socket.rotation.z=i*PI/6
        shard(socket,i%3?gilt:rose,0,1.09,0,.06,i%3?.135:.25,.075)
      }
      const body=rig(fig,0,1.2,0)
      const midnight:Dye=[0x1a103d,0x764bc3]
      puff(body,midnight,0,-.08,0,.75,.81,.61)
      puff(body,night,0,.13,.32,.64,.57,.42)
      diadem(body,0,.68,.38,rose,1.1)
      hoop(body,gold,0,-.43,.22,.60,.064,true)
      for(let i=-2;i<=2;i++){
        const t=i*.41
        shard(body,i===0?gilt:violet,sin(t)*.76,-.65+Math.abs(i)*.05,cos(t)*.52,.21,.49-Math.abs(i)*.09,.18).rotation.z=t*.58
      }
      pair(s=>{
        wing(fig,s,.49,1.37,-.25,midnight,gilt,.94,.32)
        wing(fig,s,.5,1.05,-.35,violet,rose,.72,-.48)
        eye(body,s,.254,.14,.686,.133,gold,1)
        bend(body,gilt,[[s*.36,.35,.35],[s*.71,.47,.26],[s*.85,.98,-.06]],.158,.005)
        bend(body,pearl,[[s*.57,.37,.42],[s*.43,-.15,.64],[s*.09,-.32,.76]],.10,.018)
        const moon=rig(fig,s*.95,.72,.34)
        hoop(moon,gilt,0,0,0,.222,.03)
        shard(moon,rose,0,0,0,.143,.18,.143)
        motions.push((t,k,phase)=>{moon.position.y=.7+.16*sin(t*2+s)+.12*(phase-1);moon.position.z=.34+.75*k;moon.rotation.y=t*s})
      })
      shard(body,gold,0,-.32,.76,.174,.226,.1)
      shard(body,rose,0,-.32,.83,.114,.159,.08)
      motions.push((t,k,p)=>{
        disk.rotation.z=t*(.12+.08*p)+k*.55
        disk.rotation.x=.15*sin(t*1.5)
        body.rotation.x=.07*cos(t*1.5)+k*.39
        body.position.z=k*.31
      })
      break
    }
    case 59: {
      halo(fig, 1.046, 1.259, -0.396, gold);
      const tail = rig(fig, 0, 0.636, 0);
      bend(
        tail,
        [0x114f5e, 0x48ccac],
        [
          [0.351, 0.068, 0.066],
          [-0.368, -0.349, 0.462],
          [-0.937, -0.046, 0.072],
          [-0.647, 0.478, -0.387],
          [-0.923, 0.734, -0.206],
        ],
        0.266,
        0.043,
        0.033,
      );
      shard(tail, gilt, -0.924, 0.777, -0.207, 0.093, 0.179, 0.094).rotation.z = 0.734;
      const neck = rig(fig, 0.38, 0.703, 0.074);
      bend(
        neck,
        [0x13646c, 0x52d8a5],
        [
          [0, 0, 0],
          [0.194, 0.358, 0.137],
          [-0.018, 0.732, 0.124],
          [-0.389, 0.974, 0.16],
        ],
        0.27,
        0.226,
        0.061,
      );
      for (let j = 0; j < 5; j++) {
        puff(
          neck,
          j % 2 ? gilt : 0xffdb99,
          0.178 * cos((j - 2) * 0.835) - 0.047 * j,
          0.061 + j * 0.181,
          0.235 + 0.126 * sin(j * 0.737),
          0.201,
          0.124,
          0.114,
        );
        shard(neck, gilt, 0.42 - j * 0.077, 0.25 + j * 0.147, 0.06, 0.115, 0.237, 0.159).rotation.z = -0.842;
      }
      const head = rig(neck, -0.432, 1.096, 0.214);
      puff(head, [0x007877, 0x61eace], 0, 0, 0, 0.542, 0.474, 0.476);
      pair((s) => {
        eye(head, s, 0.259, 0.048, 0.411, 0.131, gold, 1);
        bend(
          head,
          gilt,
          [
            [s * 0.246, 0.32, -0.071],
            [s * 0.476, 0.598, -0.284],
            [s * 0.463, 0.834, -0.385],
          ],
          0.113,
          0.008,
          0.011,
        );
        bend(
          head,
          gilt,
          [
            [s * 0.402, 0.547, -0.196],
            [s * 0.698, 0.643, -0.274],
            [s * 0.717, 0.768, -0.398],
          ],
          0.083,
        );
        for (let i = 0; i < 3; i++) {
          bend(
            head,
            [0x107371, 0x68f0c8],
            [
              [s * 0.291, 0.115 - i * 0.095, 0.081],
              [s * 0.549, 0.203 - i * 0.182, -0.011],
              [s * (0.847 - i * 0.065), 0.396 - i * 0.314, -0.228],
            ],
            0.132,
            0.006,
            0.014,
          );
        }
        bend(
          head,
          gilt,
          [
            [s * 0.139, -0.145, 0.668],
            [s * 0.57, -0.112, 0.847],
            [s * 0.828, 0.012, 0.716],
            [s * 0.957, -0.364, 0.389],
          ],
          0.032,
          0.005,
          0.006,
        );
      });
      puff(head, ivory, 0, -0.192, 0.473, 0.314, 0.174, 0.309);
      pair((s) => puff(head, ink, s * 0.109, -0.116, 0.729, 0.048, 0.027, 0.051));
      grin(head, -0.203, 0.767, 0.125);
      shard(head, rose, 0, 0.313, 0.403, 0.124, 0.228, 0.081);
      nod(head, 0.251);
      motions.push((t, a, p) => {
        tail.rotation.z = 0.121 * sin(t * 2.198) - 0.33 * a;
        neck.rotation.z = 0.121 * sin(t * 2.19 + 0.281);
        neck.rotation.x = 0.341 * a + 0.04 * (p - 1);
      });
      break;
    }
  }
  // Bake every rigid section locally. Negative scale is retained only on the mirrored wing joint.
  function batch(g: Joint) {
    const buckets = new Map<T.Material, T.BufferGeometry[]>();
    for (const child of [...g.children]) {
      if (child instanceof T.Group) batch(child);
      if (!(child instanceof T.Mesh)) continue;
      child.updateMatrix();
      child.geometry.applyMatrix4(child.matrix);
      const mat = child.material as T.Material;
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat)!.push(child.geometry);
      g.remove(child);
    }
    for (const [mat, geos] of buckets) {
      const geometry = geos.length === 1 ? geos[0] : mergeGeometries(geos);
      g.add(new T.Mesh(geometry, mat));
      if (geos.length > 1) for (const geo of geos) geo.dispose();
    }
  }

  const floating = [49, 50, 52, 53, 54, 56, 57, 58, 59, 60].includes(id);
  const rank = id===60?3:(id - 36) % 4;
  const bounds = new T.Box3().setFromObject(fig, true);
  const dims = bounds.getSize(new T.Vector3());
  const scale = Math.min(
    [1.85, 1.96, 2.24, 2.43][rank] / dims.y,
    [2.29, 2.38, 2.68, 2.91][rank] / dims.x,
    2.7 / dims.z,
  );
  const y = (id === 56 ? 0.33 : floating ? 0.215 : 0.018) - scale * bounds.min.y;
  fig.position.y = y;
  fig.scale.setScalar(scale);
  batch(fig);
  function animate(t: number, attack: number, phase: number) {
    const breath = sin(2.8 * t + id);
    fig.position.y = y + (floating ? 0.092 * breath : 0);
    fig.scale.y = scale * (1 + 0.019 * breath - 0.037 * attack);
    for (const pose of motions) pose(t, attack, phase);
  }
  return { root, animate };
}

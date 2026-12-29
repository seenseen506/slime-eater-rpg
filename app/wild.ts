import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Forest and glacier bestiary. Each joint is a local animation pivot. */
type Paint = number | [number, number];
type XYZ = [number, number, number];
type Joint = T.Group;
type Motion = (time: number, strike: number, phase: number) => void;

const ink = 0x18142d,
  cream = 0xfff2ca,
  snow = 0xfffcff,
  sun = 0xffc145,
  jade = 0x40dfa0,
  ice = 0x5ef1ff;
const { sin, cos, PI } = Math;

export function wild(id: number, low = false) {
  const root = new T.Group(),
    motions: Motion[] = [];
  const material = new T.MeshPhongMaterial({ vertexColors: true, shininess: 22, specular: 0x282438 });
  const gloss = new T.MeshPhongMaterial({ vertexColors: true, shininess: 62, specular: 0x705e72 });
  const bright = new T.MeshBasicMaterial({ vertexColors: true });
  const radial = low ? 10 : 18;

  function joint(parent: Joint, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function pair(parent: Joint, build: (side: Joint, s: number) => void) {
    for (const s of [-1, 1]) {
      const side = joint(parent);
      side.scale.x = s;
      build(side, s);
    }
  }
  function mesh(
    parent: Joint,
    g: T.BufferGeometry,
    col: Paint,
    x: number,
    y: number,
    z: number,
    mat: T.Material = material,
  ) {
    const attr = g.getAttribute("position");
    const rgb = new T.BufferAttribute(new Float32Array(attr.count * 3), 3);
    const base = new T.Color(typeof col === "number" ? col : col[0]);
    const top = typeof col === "number" ? base : new T.Color(col[1]);
    g.computeBoundingBox();
    const { min, max } = g.boundingBox!;
    const shade = new T.Color();
    for (let i = 0; i < attr.count; i++) {
      shade.copy(base).lerp(top, T.MathUtils.smoothstep(attr.getY(i), min.y, max.y));
      rgb.setXYZ(i, shade.r, shade.g, shade.b);
    }
    g.setAttribute("color", rgb);
    g.deleteAttribute("uv");
    if (!g.index) g.setIndex(Array.from({ length: attr.count }, (_, i) => i));
    const obj = new T.Mesh(g, mat);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function round(
    g: Joint,
    c: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    m: T.Material = material,
  ) {
    const n = Math.max(w, h, d) < 0.13 ? (low ? 6 : 10) : radial;
    const obj = mesh(g, new T.SphereGeometry(1, n, Math.ceil(n * 0.67)), c, x, y, z, m);
    obj.scale.set(w, h, d);
    return obj;
  }
  function rock(g: Joint, c: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
    const obj = mesh(g, new T.DodecahedronGeometry(1), c, x, y, z);
    obj.scale.set(w, h, d);
    return obj;
  }
  function gem(
    g: Joint,
    c: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d = w,
    glow = false,
  ) {
    const obj = mesh(g, new T.OctahedronGeometry(1), c, x, y, z, glow ? bright : gloss);
    obj.scale.set(w, h, d);
    return obj;
  }
  function turn(
    g: Joint,
    c: Paint,
    x: number,
    y: number,
    z: number,
    profile: [number, number][],
    depth = 1,
    m: T.Material = material,
  ) {
    const l = new T.LatheGeometry(
      profile.map(([r, h]) => new T.Vector2(r, h)),
      radial * 2,
    );
    const obj = mesh(g, l, c, x, y, z, m);
    obj.scale.z = depth;
    return obj;
  }
  // Taper along curved spines to keep each claw, tuft or antler a single continuous shape.
  function curl(g: Joint, c: Paint, p: XYZ[], a: number, b = 0.003, bulge = 0, m: T.Material = material) {
    const n = low ? 6 : 11,
      rings = low ? 6 : 9;
    const curve = new T.CatmullRomCurve3(p.map((v) => new T.Vector3(...v)));
    const tube = new T.TubeGeometry(curve, n, 1, rings, false);
    const pt = new T.Vector3(),
      pos = tube.getAttribute("position");
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        center = curve.getPointAt(t),
        r = a * (1 - t) + b * t + sin(PI * t) * bulge;
      for (let j = i * (rings + 1); j < (i + 1) * (rings + 1); j++) {
        pt.fromBufferAttribute(pos, j).sub(center).multiplyScalar(r).add(center);
        pos.setXYZ(j, pt.x, pt.y, pt.z);
      }
    }
    tube.computeVertexNormals();
    return mesh(g, tube, c, 0, 0, 0, m);
  }
  function disk(g: Joint, c: Paint, x: number, y: number, z: number, r: number, wire: number, light = false) {
    return mesh(
      g,
      new T.TorusGeometry(r, wire, low ? 5 : 8, low ? 22 : 40),
      c,
      x,
      y,
      z,
      light ? bright : gloss,
    );
  }
  function eye(g: Joint, x: number, y: number, z: number, w: number, c: number, mood = 0, tilt = 0.24) {
    const e = joint(g, x, y, z);
    e.rotation.y = tilt;
    e.rotation.z = mood * 0.29;
    e.scale.setScalar(w);
    round(e, ink, 0, 0, 0, 1.08, 1.19, 0.47);
    round(e, [c, ink], 0, -0.02, 0.17, 0.95, 1.04, 0.35, bright);
    round(e, ink, 0, 0.1, 0.39, 0.56, 0.79, 0.23, bright);
    round(e, snow, -0.27, 0.54, 0.61, 0.26, 0.26, 0.1, bright);
    round(e, cream, 0.37, -0.48, 0.55, 0.13, 0.11, 0.06, bright);
    if (mood > 0) round(e, ink, -0.11, 0.95, 0.47, 1.29, 0.27, 0.2).rotation.z = 0.1;
    motions.push((t, a) => {
      e.scale.y = w * (1 - 0.95 * Math.pow(Math.max(0, cos(1.62 * t + id)), 128)) * (1 - 0.16 * a);
    });
    return e;
  }
  function leaf(g: Joint, c: Paint, x: number, y: number, z: number, size: number, angle: number) {
    const l = joint(g, x, y, z);
    l.rotation.z = angle;
    l.scale.setScalar(size);
    turn(
      l,
      c,
      0,
      0,
      0,
      [
        [0, 0],
        [0.13, 0.14],
        [0.25, 0.41],
        [0.22, 0.61],
        [0, 1],
      ],
      0.32,
    );
    curl(
      l,
      0xecffad,
      [
        [0, 0.04, 0.03],
        [0, 0.43, 0.077],
        [0, 0.86, 0.026],
      ],
      0.023,
    );
    return l;
  }
  function crystal(g: Joint, x: number, y: number, z: number, size: number, angle: number) {
    const c = joint(g, x, y, z);
    c.scale.setScalar(size);
    c.rotation.z = angle;
    const shape = new T.CylinderGeometry(0.167, 0.108, 0.66, 5, 1, false);
    shape.computeVertexNormals();
    mesh(c, shape.toNonIndexed(), [0x2351ba, 0x42dcff], 0, 0.33, 0, gloss);
    mesh(c, new T.ConeGeometry(0.167, 0.33, 5), [0x51e9ff, snow], 0, 0.825, 0, gloss);
    gem(c, 0xc5ffff, 0, 0.48, 0.153, 0.027, 0.2, 0.024, true);
    return c;
  }
  function flower(g: Joint, x: number, y: number, z: number, size: number, c: number) {
    for (let i = 0; i < 5; i++) {
      const a = i * PI * 0.4;
      round(
        g,
        c,
        x + sin(a) * size * 0.59,
        y + cos(a) * size * 0.59,
        z,
        size * 0.42,
        size * 0.6,
        size * 0.32,
      ).rotation.z = -a;
    }
    round(g, sun, x, y, z + size * 0.23, size * 0.47);
  }
  const fig = joint(root);
  // Both canine silhouettes have four independently swinging legs. The fox grows a fan of aurora tails.
  if (id === 0 || id === 9) {
    const fox = id === 9;
    const coat: Paint = fox ? [0x87bdfc, snow] : [0x1c284e, 0x577591];
    const light: Paint = fox ? [0xc4e6ff, snow] : [0x96b1c7, cream];
    const dark = fox ? 0x293f88 : 0x14203b;
    const tint = fox ? 0x13c9ee : 0xfc5439;
    const head = joint(fig, 0, 1.31, 0.43);
    round(fig, coat, 0, 0.71, -0.1, 0.5, 0.52, 0.81);
    round(fig, light, 0, 0.77, 0.37, 0.47, 0.5, 0.36);
    round(head, coat, 0, 0, 0, 0.67, 0.57, 0.57);
    if (fox) {
      gem(head, 0xb92963, 0, 0.241, 0.524, 0.057, 0.099, 0.024);
      gem(head, ice, 0, 0.24, 0.55, 0.024, 0.046, 0.016, true);
      curl(
        head,
        light,
        [
          [0, 0.421, 0.083],
          [0.114, 0.655, 0.084],
          [0.196, 0.714, 0.007],
        ],
        0.119,
      );
    } else {
      curl(
        head,
        coat,
        [
          [0, 0.351, 0.138],
          [-0.073, 0.551, 0.089],
          [-0.063, 0.722, -0.183],
        ],
        0.218,
      );
      for (let j = 0; j < 2; j++)
        curl(
          head,
          coat,
          [
            [0.113 + j * 0.069, 0.402, 0.086],
            [0.182 + j * 0.065, 0.576 - j * 0.046, 0.036],
            [0.156 + j * 0.109, 0.632 - j * 0.042, -0.124],
          ],
          0.111,
        );
    }
    round(head, light, 0, -0.19, 0.37, 0.42, 0.3, 0.35);
    round(head, ink, 0, -0.101, 0.702, 0.134, 0.08, 0.065, gloss);
    const jaw = joint(head, 0, -0.29, 0.41);
    round(jaw, ink, 0, 0, 0.11, 0.225, 0.105, 0.151);
    round(jaw, 0xf88798, 0, -0.045, 0.18, 0.103, 0.052, 0.086);
    round(jaw, light, 0, -0.11, 0.065, 0.245, 0.063, 0.17);
    pair(fig, (side, s) => {
      for (const j of [-1, 1]) {
        const foot = joint(side, 0.33, 0.62, -0.12 + j * 0.46);
        round(foot, j < 0 ? coat : light, 0, -0.13, 0, 0.166, 0.36, 0.21);
        round(foot, dark, 0, -0.45, 0, 0.161, 0.184, 0.163);
        round(foot, light, 0, -0.508, 0.077, 0.195, 0.127, 0.209);
        for (const dx of [-0.075, 0.055]) round(foot, dark, dx, -0.54, 0.254, 0.022, 0.054, 0.04);
        motions.push((t, a) => {
          foot.rotation.x = 0.042 * sin(t * 3 + j * s * 1.5) - (j === 1 ? a * (s > 0 ? 1.19 : 0.38) : 0);
        });
      }
      for (let k = 0; k < 3; k++)
        curl(
          side,
          light,
          [
            [0.29, 0.94 - k * 0.1, 0.38],
            [0.45, 0.9 - k * 0.1, 0.48],
            [0.58 - k * 0.1, 0.81 - k * 0.16, 0.47],
          ],
          0.134,
        );
    });
    pair(head, (side, s) => {
      const ear = joint(side, 0.398, 0.315, -0.035);
      turn(
        ear,
        coat,
        0,
        0,
        0,
        [
          [0.16, -0.19],
          [0.243, 0.026],
          [0.2, 0.246],
          [0.057, 0.619],
          [0, 0.667],
        ],
        0.67,
      );
      turn(
        ear,
        fox ? 0xfa9ab3 : dark,
        0,
        0.033,
        0.084,
        [
          [0, -0.06],
          [0.145, 0.05],
          [0.1, 0.272],
          [0, 0.474],
        ],
        0.69,
      ).rotation.x = -0.117;
      curl(
        ear,
        cream,
        [
          [0, 0.042, 0.185],
          [-0.023, 0.142, 0.183],
          [-0.068, 0.236, 0.148],
        ],
        0.07,
      );
      motions.push((t, a) => {
        ear.rotation.z = -0.36 + 0.083 * sin(2.7 * t + s) - a * 0.46;
      });
      for (let j = 0; j < 2; j++)
        curl(
          side,
          light,
          [
            [0.36, -0.115 - j * 0.122, 0.188],
            [0.561, -0.158 - j * 0.116, 0.22],
            [0.837 - j * 0.095, -0.076 - j * 0.217, 0.127],
          ],
          0.172,
        );
      eye(side, 0.291, 0.018, 0.516, fox ? 0.109 : 0.121, fox ? ice : sun, fox ? 0.5 : 1, 0.43);
      curl(
        side,
        fox ? 0xc9345b : cream,
        [
          [0.28, 0.222, 0.49],
          [0.38, 0.26, 0.39],
          [0.46, 0.284, 0.309],
        ],
        0.039,
      );
      curl(
        side,
        snow,
        [
          [0.172, -0.243, 0.621],
          [0.182, -0.326, 0.603],
          [0.166, -0.414, 0.59],
        ],
        0.049,
      );
      if (fox)
        curl(
          side,
          0xc9345b,
          [
            [0.402, -0.137, 0.424],
            [0.517, -0.108, 0.363],
            [0.62, -0.048, 0.252],
          ],
          0.03,
        );
    });
    disk(fig, tint, 0, 0.907, 0.267, 0.48, 0.086).rotation.x = 1.35;
    gem(fig, sun, 0, 0.81, 0.78, 0.135, 0.17, 0.053);
    gem(fig, tint, 0, 0.81, 0.84, 0.072, 0.11, 0.034, true);
    for (let i = 0; i < (fox ? 3 : 1); i++) {
      const tail = joint(fig, 0, 0.69, -0.63);
      const dir = fox ? i - 1 : 1;
      tail.rotation.y = -dir * 1.17;
      curl(
        tail,
        coat,
        [
          [0, 0, 0],
          [0, 0.037, -0.26],
          [0, 0.41, -0.68],
          [0, 0.734, -0.809],
        ],
        0.124,
        0.216,
        0.11,
      );
      curl(
        tail,
        fox ? [0x8feeff, snow] : light,
        [
          [0, 0.685, -0.79],
          [0, 0.89, -0.824],
          [0, 1.27, -0.728],
        ],
        0.225,
        0.006,
        0.052,
      );
      motions.push((t, a) => {
        tail.rotation.x = 0.105 * sin(2.7 * t + i * 0.68) + a * 0.17;
        tail.rotation.z = 0.096 * sin(t * 3 + i) - dir * 0.22;
      });
    }
    motions.push((t, a) => {
      head.rotation.x = 0.055 * sin(t * 2) + a * 0.193;
      jaw.rotation.x = 0.12 + 0.63 * a + 0.12 * sin(3 * t);
      head.position.z = 0.43 + 0.17 * a;
    });
  }

  if (id === 1) {
    const hood = joint(fig, 0, 1.03, 0);
    turn(
      fig,
      [0xd6968d, 0xfff1bb],
      0,
      0,
      0,
      [
        [0, 0.126],
        [0.34, 0.145],
        [0.505, 0.29],
        [0.462, 0.671],
        [0.38, 1.01],
        [0, 1.13],
      ],
      0.93,
    );
    turn(
      hood,
      [0x9227a9, 0xff4773],
      0,
      0,
      0,
      [
        [0, -0.056],
        [0.694, -0.082],
        [0.961, -0.025],
        [1, 0.05],
        [0.927, 0.22],
        [0.817, 0.417],
        [0.615, 0.615],
        [0.365, 0.731],
        [0.08, 0.787],
        [0, 0.785],
      ],
      0.91,
      gloss,
    );
    round(hood, [0xffb777, cream], 0, -0.05, 0, 0.95, 0.139, 0.864);
    for (let k = 0; k < 22; k++) {
      const a = (2 * PI * k) / 22;
      const gill = round(hood, 0xf0a653, 0.662 * sin(a), -0.144, 0.594 * cos(a), 0.026, 0.029, 0.245);
      gill.rotation.y = a;
    }
    for (let i = 0; i < 15; i++) {
      const a = i < 9 ? (i * 2 * PI) / 9 : 0.27 + (i * PI) / 3;
      const r = i < 9 ? 0.922 : 0.628;
      const mark = round(
        hood,
        i % 3 === 0 ? 0xffcd76 : 0xffead9,
        r * sin(a),
        i < 9 ? 0.215 : 0.585,
        r * 0.91 * cos(a),
        i % 2 ? 0.126 : 0.082,
        0.042,
        i % 2 ? 0.127 : 0.082,
      );
      mark.rotation.order = "YXZ";
      mark.rotation.y = a;
      mark.rotation.x = i < 9 ? 1.086 : 0.61;
    }
    round(hood, cream, 0, 0.739, 0, 0.216, 0.064, 0.201);
    leaf(hood, [0x228251, 0xb8ea25], 0, 0.721, 0, 0.337, 0.72);
    leaf(hood, [0x159883, 0x9df456], 0, 0.722, 0, 0.292, -1.039);
    round(fig, 0x73134b, 0, 0.477, 0.447, 0.128, 0.088, 0.021);
    round(fig, 0xff7e8b, 0, 0.439, 0.465, 0.086, 0.041, 0.016);
    pair(fig, (s, k) => {
      eye(s, 0.2, 0.617, 0.407, 0.102, 0x66ee83, 0.67, 0.38);
      round(s, 0xfc9385, 0.327, 0.49, 0.326, 0.08, 0.04, 0.033).rotation.y = 0.65;
      round(s, [0x683451, 0xb75a75], 0.234, 0.155, 0.093, 0.191, 0.16, 0.219);
      const arm = joint(s, 0.4, 0.412, 0.02);
      round(arm, cream, 0.119, 0.067, 0.116, 0.142, 0.174, 0.151);
      round(arm, 0xa83e76, 0.193, 0.178, 0.155, 0.117);
      motions.push((t, a) => {
        arm.rotation.z = 0.38 * sin(t * 3.5 + k) + a * 0.65;
      });
      for (let i = 0; i < 3; i++) {
        const puff = round(
          s,
          i % 2 === 0 ? 0xa0ff43 : 0xe1ec5d,
          0.71,
          0.5,
          0.326,
          0.03 + i * 0.011,
          0.03 + i * 0.011,
          0.03 + i * 0.011,
          bright,
        );
        motions.push((t) => {
          const u = (0.37 * t + i * 0.31 + k * 0.08 + 1) % 1;
          puff.position.set(0.61 + u * 0.45, 0.42 + u * 0.76, 0.31 + sin(t + i) * 0.15);
          puff.scale.setScalar(0.058 * sin(u * PI));
        });
      }
    });
    motions.push((t, a) => {
      hood.rotation.z = 0.068 * sin(t * 2.8);
      hood.rotation.x = -0.1 + a * 0.276;
      hood.scale.y = 1 + 0.057 * sin(t * 4) - 0.26 * a;
    });
  }

  if (id === 2) {
    const body = joint(fig, 0, 0.743, -0.157);
    const shell: Paint = [0x063246, 0x29d9af],
      bronze: Paint = [0xbb541c, 0xffeb74];
    round(body, ink, 0, 0, 0, 0.639, 0.531, 0.86);
    const head = joint(body, 0, 0.028, 0.623);
    round(head, [0x122441, 0x2f6882], 0, 0, 0, 0.525, 0.415, 0.392, gloss);
    curl(
      head,
      bronze,
      [
        [0, 0.22, 0.22],
        [0, 0.45, 0.46],
        [0, 0.762, 0.56],
        [0, 1.104, 0.421],
      ],
      0.131,
      0.035,
      0.038,
      gloss,
    );
    curl(
      head,
      0x133746,
      [
        [0, 0.264, 0.343],
        [0, 0.539, 0.623],
        [0, 0.765, 0.656],
        [0, 1.059, 0.439],
      ],
      0.07,
    );
    gem(head, jade, 0, 0.256, 0.355, 0.102, 0.141, 0.069, true);
    pair(body, (side, s) => {
      const shellJoint = joint(side, 0, 0.106, -0.017);
      round(shellJoint, shell, 0.306, 0.183, -0.078, 0.392, 0.461, 0.789, gloss).rotation.x = 0.195;
      for (let i = 0; i < 3; i++)
        gem(shellJoint, bronze, 0.588, 0.51 - i * 0.154, 0.245 - i * 0.339, 0.099, 0.139, 0.06).rotation.y =
          0.84;
      motions.push((t, a) => {
        shellJoint.rotation.z = 0.056 + 0.068 * sin(3 * t) + a * 0.81;
      });
      for (let i = 0; i < 3; i++) {
        const leg = joint(side, 0.28, -0.089, 0.52 - 0.517 * i);
        const x = 0.47 + 0.109 * sin(i * PI * 0.5),
          z = (1 - i) * 0.147;
        curl(
          leg,
          ink,
          [
            [0, 0, 0],
            [0.326, 0.067, z * 0.59],
            [x, 0.064, z],
          ],
          0.115,
          0.07,
        );
        round(leg, bronze, x, 0.067, z, 0.11, 0.113, 0.104);
        curl(
          leg,
          [0x20223c, 0x176965],
          [
            [x, 0.064, z],
            [x + 0.159, -0.233, z * 1.74],
            [x + 0.248, -0.53, z * 1.82],
            [x + 0.339, -0.66, z * 2.32],
          ],
          0.112,
          0.008,
          0.017,
        );
        motions.push((t, a) => {
          leg.rotation.x = 0.156 * sin(3 * t + i * PI + s * PI * 0.5) - (i === 0 ? a * 0.87 : 0);
        });
      }
    });
    pair(head, (side) => {
      eye(side, 0.297, 0.044, 0.309, 0.114, 0xff752e, 1, 0.497);
      const claw = joint(side, 0.297, -0.145, 0.181);
      curl(
        claw,
        bronze,
        [
          [0, 0, 0],
          [0.126, -0.12, 0.344],
          [-0.014, -0.147, 0.574],
          [-0.216, -0.058, 0.675],
        ],
        0.098,
        0.009,
        0.052,
      );
      curl(
        claw,
        bronze,
        [
          [0.083, -0.141, 0.416],
          [0.014, -0.139, 0.43],
          [-0.066, -0.087, 0.495],
        ],
        0.057,
      );
      curl(
        side,
        bronze,
        [
          [0, 0.893, 0.524],
          [0.112, 1.024, 0.488],
          [0.229, 1.12, 0.43],
        ],
        0.084,
      );
      motions.push((t, a) => {
        claw.rotation.y = 0.136 * sin(t * 3) - a * 0.305;
      });
    });
    motions.push((t, a) => {
      body.rotation.x = 0.03 * sin(t * 3) - a * 0.167;
      body.position.y = 0.743 + 0.163 * a;
    });
  }

  if (id === 3 || id === 7) {
    const cold = id === 7;
    const shell: Paint = cold ? [0x244b9d, 0x77e4fa] : [0x57232b, 0xba7044];
    const dark = cold ? 0x151b51 : 0x381425,
      trim = cold ? ice : sun;
    const crest: Paint = cold ? [0x507bbf, 0xebffff] : [0x16654c, 0x87d626];
    const chest = joint(fig, 0, 1.129, 0);
    if (cold) {
      rock(chest, shell, 0, 0, 0, 0.742, 0.542, 0.477);
      rock(chest, crest, 0, 0.526, 0.02, 0.483, 0.477, 0.401);
      rock(chest, dark, 0, 0.462, 0.144, 0.468, 0.287, 0.358);
      gem(chest, snow, 0, -0.021, 0.465, 0.262, 0.385, 0.176);
      gem(chest, ice, 0, -0.021, 0.613, 0.167, 0.247, 0.061, true);
      for (let j = -1; j <= 1; j++)
        crystal(
          chest,
          j * 0.224,
          0.773 - 0.096 * Math.abs(j),
          -0.05,
          0.632 - 0.156 * Math.abs(j),
          -0.375 * j,
        );
    } else {
      turn(
        chest,
        shell,
        0,
        -0.09,
        0,
        [
          [0, -0.685],
          [0.62, -0.674],
          [0.493, -0.34],
          [0.551, 0.43],
          [0.688, 0.775],
          [0, 0.79],
        ],
        0.828,
      );
      for (let i = 0; i < 13; i++) {
        const b = joint(chest);
        b.rotation.y = (i * PI * 2) / 13;
        curl(
          b,
          i % 2 === 0 ? 0x704128 : 0x8b4b2c,
          [
            [0, -0.676, 0.491],
            [0.023, -0.345, 0.447],
            [0, 0.13, 0.461],
            [-0.053, 0.676, 0.593],
          ],
          0.116,
          0.115,
          -0.041,
        );
      }
      round(chest, dark, 0, 0.119, 0.424, 0.431, 0.238, 0.172);
      for (let j = -2; j <= 2; j++) {
        const x = 0.24 * j;
        rock(chest, crest, x, 0.806 - 0.026 * j * j, 0.118 * cos(j), 0.353, 0.271, 0.375);
        curl(
          chest,
          crest,
          [
            [x, 0.702, 0.316],
            [x, 0.586, 0.536],
            [x, 0.48 + 0.104 * sin(j), 0.527],
          ],
          0.122,
        );
      }
      flower(chest, -0.362, 0.812, 0.476, 0.141, 0xff8282);
      curl(
        chest,
        dark,
        [
          [-0.203, -0.199, 0.509],
          [0, -0.256, 0.579],
          [0.207, -0.201, 0.552],
        ],
        0.032,
        0.031,
      );
    }
    pair(fig, (side, k) => {
      rock(side, shell, 0.298, 0.419, 0, 0.32, 0.36, 0.273);
      rock(side, crest, 0.303, 0.173, 0.074, 0.354, 0.223, 0.414);
      if (!cold) {
        for (let i = 0; i < 3; i++)
          curl(
            side,
            shell,
            [
              [0.31, 0.272, 0.14],
              [0.196 + i * 0.16, 0.103, 0.291],
              [0.068 + i * 0.246, 0.05, 0.463],
            ],
            0.123,
            0.012,
          );
      }
      motions.push((t, a) => {
        side.rotation.x = 0.086 * sin(t * 2 + k) + k * a * 0.23;
      });
    });
    pair(chest, (side, k) => {
      const y = cold ? 0.473 : 0.148,
        z = cold ? 0.472 : 0.57;
      round(side, trim, 0.194, y, z, 0.139, 0.061, 0.041, bright).rotation.z = 0.315;
      round(side, snow, 0.17, y + 0.006, z + 0.036, 0.034, 0.053, 0.018, bright);
      if (!cold) {
        curl(
          side,
          shell,
          [
            [0.389, 0.692, 0.026],
            [0.73, 0.967, 0.041],
            [0.793, 1.254, -0.05],
            [0.998, 1.423, 0.018],
          ],
          0.129,
          0.014,
        );
        curl(
          side,
          shell,
          [
            [0.751, 1.014, 0.043],
            [0.587, 1.257, 0.089],
            [0.601, 1.479, 0.101],
          ],
          0.072,
        );
        leaf(side, crest, 0.721, 1.071, 0.014, 0.342, -1.134);
        leaf(side, crest, 0.608, 1.227, 0.057, 0.335, 0.791);
        leaf(side, crest, 0.81, 1.276, -0.024, 0.243, 0.203);
      }
      const arm = joint(side, 0.716, 0.176, 0.012);
      rock(arm, shell, 0.16, -0.186, 0, 0.279, 0.441, 0.278).rotation.z = 0.27;
      rock(arm, crest, 0.084, 0.148, 0, 0.39, 0.369, 0.385);
      const hand = joint(arm, 0.28, -0.519, 0.131);
      rock(hand, shell, 0, 0, 0, 0.401, 0.387, 0.43);
      for (let i = 0; i < 3; i++) rock(hand, crest, (i - 1) * 0.209, -0.093, 0.309, 0.135, 0.213, 0.173);
      rock(hand, shell, -0.256, 0.117, 0.283, 0.135, 0.194, 0.169);
      if (cold) {
        crystal(arm, 0.189, 0.304, 0, 0.547, -0.571);
        crystal(arm, 0.358, 0.222, 0, 0.436, -1.033);
        gem(hand, ice, 0, 0.113, 0.441, 0.144, 0.066, 0.062, true);
        for (let i = 0; i < 3; i++) {
          const shard = gem(side, crest, 0.5, 0, 0, 0.09, 0.158, 0.097);
          shard.userData.animated = true;
          motions.push((t) => {
            const a = i * 2.094 + t;
            shard.position.set(0.489 + 0.19 * cos(a), -0.529 + 0.067 * sin(a), 0.58 * sin(a));
            shard.rotation.z = a;
          });
        }
      } else {
        leaf(arm, crest, 0.107, 0.35, 0.076, 0.391, -0.721);
        leaf(arm, crest, 0.071, 0.365, 0.076, 0.311, 0.62);
        curl(
          arm,
          crest,
          [
            [0.168, 0.26, 0.243],
            [0.227, 0.002, 0.352],
            [0.131, -0.124, 0.293],
            [0.211, -0.318, 0.341],
          ],
          0.036,
          0.024,
        );
      }
      motions.push((t, a) => {
        arm.rotation.x = 0.24 + 0.102 * sin(t * 2.8 + k) + (k === 1 ? 1.312 : 0.537) * a;
        arm.rotation.z = 0.052 * cos(t * 3 + k) - 0.16 * a;
      });
    });
    motions.push((t, a) => {
      chest.position.y = 1.129 + 0.062 * sin(2 * t);
      chest.rotation.y = 0.059 * sin(t * 2) + 0.421 * a;
    });
  }

  if (id === 4) {
    const bee = joint(fig, 0, 1.15, 0),
      honey: Paint = [0xf67907, 0xffe045];
    const belly = joint(bee, 0, -0.36, -0.325);
    belly.rotation.x = 0.784;
    turn(belly, honey, 0, 0, 0, [
      [0, -0.66],
      [0.311, -0.5],
      [0.411, -0.337],
      [0.491, -0.1],
      [0.479, 0.183],
      [0.32, 0.351],
      [0, 0.418],
    ]);
    for (const [r, h] of [
      [0.479, -0.076],
      [0.392, -0.377],
    ]) {
      turn(belly, ink, 0, h, 0, [
        [r - 0.064, -0.091],
        [r + 0.016, 0.015],
        [r + 0.025, 0.115],
      ]);
    }
    gem(belly, ink, 0, -0.688, 0, 0.105, 0.235, 0.104);
    round(bee, honey, 0, 0.138, 0.176, 0.701, 0.64, 0.631);
    round(bee, cream, 0, -0.063, 0.399, 0.542, 0.367, 0.425);
    round(bee, ink, 0, -0.14, 0.817, 0.069, 0.095, 0.027);
    turn(bee, [0x743815, sun], 0, 0.726, 0.174, [
      [0, 0],
      [0.179, 0],
      [0.246, 0.195],
      [0.12, 0.16],
      [0, 0.111],
    ]);
    gem(bee, 0xf3394d, 0, 0.829, 0.391, 0.071, 0.09, 0.04, true);
    pair(bee, (s, k) => {
      eye(s, 0.288, 0.093, 0.749, 0.154, 0xe49648, 0.25, 0.332);
      round(s, 0xff9869, 0.417, -0.047, 0.669, 0.094, 0.044, 0.032).rotation.y = 0.609;
      curl(
        s,
        ink,
        [
          [0.317, 0.534, 0.26],
          [0.477, 0.88, 0.306],
          [0.737, 1.012, 0.324],
        ],
        0.042,
        0.029,
      );
      round(s, honey, 0.737, 1.012, 0.324, 0.091);
      for (const i of [0, 1]) {
        const wing = joint(s, 0.357, 0.076 - i * 0.18, -0.185);
        const sz = i === 0 ? 1.086 : 0.821;
        wing.scale.set(sz, sz, sz);
        round(wing, [0x53dbff, 0xfffbeb], 0, 0.539, 0, 0.288, 0.544, 0.081, gloss);
        curl(
          wing,
          0xc9ffff,
          [
            [0, 0, 0.02],
            [0, 0.51, 0.08],
            [0, 1.067, 0.021],
          ],
          0.019,
          0.008,
        );
        curl(
          wing,
          snow,
          [
            [0, 0.455, 0.081],
            [0.157, 0.688, 0.074],
            [0.172, 0.933, 0.039],
          ],
          0.016,
        );
        motions.push((t) => {
          wing.rotation.z = -(0.782 + i * 0.895) + 0.18 * sin(18 * t);
          wing.rotation.x = 0.55 * sin(t * 18 + k * 0.073);
        });
      }
      for (let j = 0; j < 3; j++) {
        const paw = joint(s, 0.307, -0.236 - j * 0.145, 0.36 - j * 0.29);
        curl(
          paw,
          ink,
          [
            [0, 0, 0],
            [0.224, -0.13, 0.036],
            [0.285, -0.276, 0.109],
          ],
          0.066,
          0.055,
        );
        round(paw, ink, 0.285, -0.276, 0.117, 0.104, 0.137, 0.133);
        motions.push((t, a) => {
          paw.rotation.x = 0.235 * sin(t * 6 + j) - a;
        });
      }
    });
    motions.push((t, a) => {
      bee.position.y = 1.15 + 0.115 * sin(t * 3.48);
      bee.rotation.x = 0.085 * sin(t * 4.1) + a * 0.272;
    });
  }

  if (id === 5) {
    const ivory: Paint = [0xc0874f, cream],
      gold: Paint = [0xba611b, 0xffef77],
      leafy: Paint = [0x028c73, 0xc1fd64];
    round(fig, ivory, 0, 0.889, -0.097, 0.417, 0.426, 0.754);
    curl(
      fig,
      ivory,
      [
        [0, 0.812, 0.257],
        [0, 1.165, 0.428],
        [0, 1.648, 0.513],
      ],
      0.349,
      0.263,
      0.081,
    );
    round(fig, cream, 0, 1.112, 0.613, 0.292, 0.407, 0.257);
    const head = joint(fig, 0, 1.731, 0.429);
    round(head, ivory, 0, 0, 0, 0.513, 0.471, 0.451);
    round(head, cream, 0, -0.193, 0.274, 0.283, 0.225, 0.309);
    round(head, 0x4c2b41, 0, -0.145, 0.561, 0.132, 0.065, 0.071, gloss);
    gem(head, gold, 0, 0.155, 0.417, 0.119, 0.246, 0.057);
    gem(head, 0x2ae0ad, 0, 0.155, 0.477, 0.067, 0.145, 0.043, true);
    disk(fig, gold, 0, 1.248, 0.484, 0.39, 0.046).rotation.x = 1.291;
    gem(fig, gold, 0, 1.057, 0.871, 0.154, 0.211, 0.046);
    gem(fig, jade, 0, 1.066, 0.924, 0.076, 0.134, 0.046, true);
    const halo = joint(fig, 0, 1.881, -0.331);
    disk(halo, 0xffe392, 0, 0, 0, 1.219, 0.02, true);
    disk(halo, 0xffb235, 0, 0, 0, 1.171, 0.009, true);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      gem(halo, 0xffff90, sin(a) * 1.216, cos(a) * 1.216, 0, 0.036, 0.109, 0.036, true).rotation.z = -a;
    }
    pair(fig, (s, k) => {
      for (const j of [-1, 1]) {
        const leg = joint(s, 0.232, 0.851, j * 0.451 - 0.097);
        curl(
          leg,
          [0x432146, cream],
          [
            [0, 0, 0],
            [0.066, -0.431, -0.049 * j],
            [0.079, -0.769, 0.013],
          ],
          0.163,
          0.072,
        );
        round(leg, 0x361f39, 0.079, -0.759, 0.041, 0.113, 0.12, 0.131);
        disk(leg, gold, 0.074, -0.64, 0.012, 0.097, 0.027).rotation.x = PI / 2;
        motions.push((t, a) => {
          leg.rotation.x = 0.022 * sin(t * 3 + k * j) + (j > 0 ? -0.58 * a : 0);
        });
      }
      for (let j = 0; j < 4; j++)
        leaf(s, leafy, 0.209, 1.337 - j * 0.063, 0.562, 0.58 - 0.022 * j, -1.207 - 0.37 * j);
      flower(s, 0.304, 1.306, 0.722, 0.11, snow);
      for (let i = 0; i < 3; i++) round(s, snow, 0.389, 0.882 + 0.087 * (i % 2), -0.322 + i * 0.185, 0.036);
    });
    pair(head, (s, k) => {
      eye(s, 0.263, -0.013, 0.379, 0.086, 0x1bd896, 0.1, 0.421);
      const ear = joint(s, 0.388, 0.062, 0.01);
      ear.rotation.z = -1.131;
      turn(
        ear,
        ivory,
        0,
        0,
        0,
        [
          [0, 0],
          [0.144, 0.166],
          [0.136, 0.324],
          [0, 0.564],
        ],
        0.66,
      );
      round(ear, 0xe18b69, 0, 0.259, 0.072, 0.094, 0.177, 0.032);
      const rack = joint(s, 0.289, 0.303, 0.033);
      curl(
        rack,
        gold,
        [
          [0, 0, 0],
          [0.233, 0.198, -0.079],
          [0.696, 0.337, -0.114],
          [0.881, 0.64, -0.028],
          [0.946, 0.936, 0.04],
        ],
        0.096,
        0.005,
        0.008,
        gloss,
      );
      curl(
        rack,
        gold,
        [
          [0.283, 0.22, -0.077],
          [0.312, 0.578, -0.031],
          [0.204, 0.884, 0.04],
          [0.246, 1.171, 0.148],
        ],
        0.073,
      );
      curl(
        rack,
        gold,
        [
          [0.307, 0.504, -0.067],
          [0.517, 0.761, 0.023],
          [0.51, 1.024, 0.008],
        ],
        0.066,
      );
      curl(
        rack,
        gold,
        [
          [0.766, 0.375, -0.09],
          [1.072, 0.468, 0.026],
          [1.191, 0.686, 0.05],
        ],
        0.045,
      );
      leaf(rack, leafy, 0.862, 0.589, 0, 0.357, -0.99);
      leaf(rack, leafy, 0.249, 0.222, 0.008, 0.359, 0.872);
      flower(rack, 0.12, 0.113, 0.14, 0.117, 0xffb2b9);
      const rune = gem(rack, 0x71ffdf, 0.691, 0.789, 0.037, 0.076, 0.145, 0.076, true);
      motions.push((t, a, p) => {
        ear.rotation.z = -1.131 + 0.077 * cos(t * 3 + k);
        rune.position.y = 0.79 + 0.07 * cos(t * 3 + k);
        rack.scale.setScalar(0.94 + 0.055 * p + 0.042 * a);
      });
    });
    motions.push((t, a, p) => {
      head.rotation.x = 0.048 * sin(2 * t) + a * 0.692;
      head.position.z = 0.429 + 0.18 * a;
      halo.visible = p > 1;
      halo.rotation.z = 0.16 * t * p;
      halo.scale.setScalar(0.94 + 0.025 * sin(2 * t) + 0.046 * (p - 2));
    });
  }

  if (id === 6) {
    const fur: Paint = [0x9cb4ec, snow],
      scarf: Paint = [0x9a1449, 0xff5948];
    round(fig, fur, 0, 0.618, -0.077, 0.515, 0.526, 0.448);
    round(fig, snow, 0, 0.571, 0.127, 0.397, 0.418, 0.342);
    round(fig, snow, 0.35, 0.379, -0.466, 0.211);
    const head = joint(fig, 0, 1.207, 0.073);
    round(head, fur, 0, 0, 0, 0.628, 0.548, 0.566);
    disk(fig, scarf, 0, 0.887, -0.005, 0.432, 0.115).rotation.x = 1.473;
    curl(
      fig,
      scarf,
      [
        [0.267, 0.846, 0.287],
        [0.671, 0.686, 0.122],
        [0.993, 0.954, -0.182],
      ],
      0.113,
      0.097,
    );
    round(head, 0xe26689, 0, -0.1, 0.57, 0.069, 0.041, 0.035);
    curl(
      head,
      0x4f2e4d,
      [
        [-0.087, -0.163, 0.552],
        [0, -0.181, 0.555],
        [0.093, -0.161, 0.551],
      ],
      0.017,
      0.017,
    );
    const carrot = joint(fig, 0, 0.352, 0.622);
    carrot.rotation.z = 0.893;
    gem(carrot, [0x1b8bde, ice], 0, 0.039, 0, 0.134, 0.271, 0.122);
    for (let i = -1; i <= 1; i++) crystal(carrot, i * 0.039, 0.21, 0, i ? 0.177 : 0.233, -i * 0.62);
    pair(fig, (s, k) => {
      round(s, fur, 0.328, 0.196, 0.011, 0.229, 0.253, 0.358);
      round(s, snow, 0.323, 0.113, 0.261, 0.21, 0.139, 0.263);
      round(s, fur, 0.32, 0.563, 0.342, 0.161, 0.262, 0.164).rotation.z = -0.422;
      round(s, snow, 0.242, 0.436, 0.465, 0.138);
      motions.push((t, a) => {
        s.rotation.x = 0.023 * sin(4 * t + k) - a * 0.18;
      });
    });
    pair(head, (s, k) => {
      const ear = joint(s, 0.243, 0.262, -0.113);
      round(ear, fur, 0, 0.494, 0, 0.195, 0.577, 0.156);
      round(ear, [0xe77da2, 0xffc1dc], 0, 0.539, 0.083, 0.125, 0.422, 0.089);
      motions.push((t, a) => {
        ear.rotation.z = -(k > 0 ? 0.41 : 0.207) + 0.1 * sin(2.6 * t + k) - a * 0.349;
        ear.rotation.x = 0.1 * sin(2 * t + k) - 0.194 * a;
      });
      eye(s, 0.253, -0.022, 0.503, 0.115, 0xad68e7, 0, 0.432);
      round(s, 0xf79fc0, 0.39, -0.135, 0.414, 0.087, 0.043, 0.026).rotation.y = 0.537;
    });
    flower(head, 0.426, 0.336, 0.174, 0.124, ice);
    motions.push((t, a) => {
      head.rotation.z = 0.088 * sin(t * 2.6);
      carrot.rotation.z = 0.893 - 1.08 * a;
    });
  }

  function wings(parent: Joint, dragon: boolean) {
    const edge: Paint = dragon ? [0x192857, 0x347fe1] : [0x201536, 0x694596];
    pair(parent, (s) => {
      const wing = joint(s, dragon ? 0.362 : 0.28, dragon ? 0.887 : 0.136, -0.154);
      const contour = new T.Shape();
      contour.moveTo(0, 0);
      contour.bezierCurveTo(0.096, 0.317, 0.205, 0.614, 0.438, 0.747);
      contour.quadraticCurveTo(0.889, 0.75, 1.271, 0.052);
      contour.quadraticCurveTo(0.998, 0.182, 0.834, -0.128);
      contour.quadraticCurveTo(0.568, 0.01, 0.465, -0.245);
      contour.quadraticCurveTo(0.247, -0.113, 0, -0.361);
      contour.lineTo(0, 0);
      const geo = new T.ExtrudeGeometry(contour, {
        depth: 0.037,
        bevelThickness: 0.012,
        bevelSize: 0.009,
        bevelSegments: 1,
        curveSegments: low ? 4 : 9,
      });
      mesh(wing, geo, dragon ? [0x94ffff, 0x287ada] : [0xff7cb2, 0x952d7c], 0, 0, 0);
      curl(
        wing,
        edge,
        [
          [0, 0, 0.043],
          [0.181, 0.438, 0.045],
          [0.438, 0.747, 0.045],
          [0.848, 0.564, 0.042],
          [1.271, 0.052, 0.034],
        ],
        0.091,
        0.009,
      );
      for (let i = 0; i < 3; i++)
        curl(
          wing,
          edge,
          [
            [0.438, 0.747, 0.05],
            [0.673 - 0.197 * i, 0.41, 0.047],
            [0.834 - 0.388 * i, -0.128 - 0.117 * i, 0.047],
          ],
          0.046,
          0.008,
        );
      curl(
        wing,
        cream,
        [
          [0.43, 0.724, 0.017],
          [0.491, 0.834, 0.028],
          [0.618, 0.913, 0.047],
        ],
        0.061,
      );
      if (dragon) crystal(wing, 0.801, 0.569, 0.043, 0.344, -0.803);
      motions.push((t, a, p) => {
        wing.rotation.y = (dragon ? 0.33 : 0.67) * sin(t * (dragon ? 3.12 : 8.63)) - 0.18 - 0.49 * a;
        wing.rotation.z = (dragon ? 0.24 : 0) + 0.109 * sin(t * (dragon ? 3.12 : 8.63)) + 0.234 * a;
        wing.scale.setScalar(dragon ? 0.833 + p * 0.041 : 0.925);
      });
    });
  }
  if (id === 8) {
    const fur: Paint = [0x271b56, 0x60469f];
    const bat = joint(fig, 0, 1.132, 0.081);
    round(bat, fur, 0, -0.231, -0.058, 0.36, 0.522, 0.357);
    round(bat, 0xf1aad2, 0, -0.351, 0.107, 0.262, 0.373, 0.222);
    const head = joint(bat, 0, 0.158, 0.094);
    round(head, fur, 0, 0, 0, 0.547, 0.49, 0.473);
    round(head, ink, 0, -0.173, 0.425, 0.212, 0.133, 0.052);
    round(head, 0xf486a5, 0, -0.046, 0.459, 0.097, 0.06, 0.039);
    pair(head, (s, k) => {
      const ear = joint(s, 0.313, 0.227, -0.046);
      ear.rotation.z = -0.48;
      turn(
        ear,
        fur,
        0,
        0,
        0,
        [
          [0, -0.149],
          [0.208, 0.064],
          [0.207, 0.241],
          [0.09, 0.61],
          [0, 0.738],
        ],
        0.65,
      );
      turn(
        ear,
        [0xd73b76, 0xffb4b1],
        0,
        0.08,
        0.077,
        [
          [0, 0],
          [0.157, 0.062],
          [0.133, 0.189],
          [0, 0.516],
        ],
        0.58,
      );
      eye(s, 0.228, 0.056, 0.407, 0.126, 0xff9b35, 0.74, 0.368);
      curl(
        s,
        snow,
        [
          [0.132, -0.126, 0.481],
          [0.129, -0.201, 0.491],
          [0.092, -0.304, 0.486],
        ],
        0.047,
      );
      curl(
        s,
        fur,
        [
          [0.27, -0.16, 0.022],
          [0.467, -0.19, 0.031],
          [0.682, -0.103, -0.057],
        ],
        0.119,
      );
      motions.push((t, a) => {
        ear.rotation.z = -0.48 + 0.077 * sin(t * 3.7 + k) - a * 0.195;
      });
    });
    pair(bat, (s) => {
      round(s, fur, 0.171, -0.629, 0.093, 0.104, 0.153, 0.166);
      for (let j = 0; j < 2; j++)
        curl(
          s,
          cream,
          [
            [0.121 + j * 0.083, -0.648, 0.197],
            [0.121 + j * 0.083, -0.713, 0.259],
            [0.121 + j * 0.083, -0.811, 0.268],
          ],
          0.037,
        );
    });
    wings(bat, false);
    motions.push((t, a) => {
      bat.position.y = 1.132 + 0.084 * sin(t * 8.63 - 0.53);
      bat.rotation.x = 0.16 * a;
      head.rotation.z = 0.084 * sin(3 * t);
    });
  }

  if (id === 10) {
    const robe: Paint = [0x3d36ac, 0x7eceff];
    const elf = joint(fig, 0, 1.081, 0);
    turn(
      elf,
      robe,
      0,
      0,
      0,
      [
        [0, -0.702],
        [0.54, -0.702],
        [0.397, -0.463],
        [0.287, -0.224],
        [0.248, 0.134],
        [0, 0.207],
      ],
      0.81,
    );
    disk(elf, snow, 0, -0.644, 0, 0.527, 0.044).rotation.x = PI / 2;
    round(elf, robe, 0, 0.406, 0, 0.62, 0.609, 0.506);
    round(elf, [0x442369, 0x111432], 0, 0.376, 0.232, 0.461, 0.407, 0.309);
    const trim = disk(elf, snow, 0, 0.39, 0.302, 0.461, 0.08);
    trim.scale.y = 0.938;
    gem(elf, ice, 0, 0.766, 0.518, 0.094, 0.174, 0.062, true);
    gem(elf, sun, 0, -0.056, 0.25, 0.083, 0.103, 0.053);
    crystal(elf, 0, 0.874, 0, 0.489, 0);
    for (let i = 0; i < 3; i++)
      gem(elf, ice, 0, -0.215 - i * 0.145, 0.237 + i * 0.044, 0.047, 0.078, 0.063, true);
    pair(elf, (s, k) => {
      round(s, ice, 0.172, 0.363, 0.507, 0.046, 0.101, 0.043, bright).rotation.z = 0.047;
      round(s, snow, 0.159, 0.393, 0.545, 0.023, 0.029, 0.017, bright);
      crystal(s, 0.244, 0.807, 0.013, 0.435, -0.433);
      for (let i = 0; i < 3; i++) {
        crystal(s, 0.341, 0.177, -0.334, 0.963 - i * 0.089, -0.686 - i * 0.581);
        round(s, snow, 0.49 - 0.017 * i, 0.187 - i * 0.136, 0.212, 0.117 - i * 0.012);
      }
      curl(
        s,
        robe,
        [
          [0.174, -0.098, 0.083],
          [0.409, -0.202, 0.125],
          [0.609, -0.123, 0.254],
        ],
        0.145,
        0.161,
      );
      round(s, snow, 0.622, -0.096, 0.278, 0.116);
      if (k === 1) {
        const staff = joint(s, 0.635, -0.081, 0.303);
        curl(
          staff,
          sun,
          [
            [0, -0.634, 0],
            [0, 0, 0],
            [0, 0.728, 0],
          ],
          0.029,
          0.046,
        );
        disk(staff, cream, 0, 0.764, 0, 0.209, 0.027);
        gem(staff, ice, 0, 0.759, 0, 0.095, 0.151, 0.071, true);
        for (let i = 0; i < 6; i++) {
          const a = (i * PI) / 3;
          gem(staff, snow, 0.241 * sin(a), 0.764 + 0.241 * cos(a), 0, 0.029, 0.076, 0.025, true).rotation.z =
            -a;
        }
        motions.push((t, a) => {
          staff.rotation.z = -0.197 + 0.09 * cos(t * 2);
          staff.rotation.x = 0.13 + 1.39 * a;
        });
      }
    });
    for (let i = 0; i < 8; i++) {
      const star = gem(elf, i % 2 ? snow : ice, 0, 0, 0, 0.037, 0.067, 0.029, true);
      motions.push((t) => {
        const a = t * 1.64 + i * 0.785;
        star.position.set(0.741 * cos(a), -0.608 + 0.133 * sin(2 * a), 0.671 * sin(a));
        star.rotation.z = a;
      });
    }
    motions.push((t, a) => {
      elf.position.y = 1.081 + 0.069 * sin(2.6 * t);
      elf.rotation.z = 0.066 * sin(t * 2) + 0.15 * a;
    });
  }

  if (id === 11) {
    const scales: Paint = [0x243591, 0x63bcfd],
      belly: Paint = [0x7ccfea, snow],
      horn: Paint = [0x3265c0, 0xccffff];
    const drake = joint(fig, 0, 0, -0.053);
    round(drake, scales, 0, 0.736, -0.175, 0.543, 0.581, 0.789);
    curl(
      drake,
      scales,
      [
        [0, 0.636, 0.146],
        [0, 1.035, 0.399],
        [0, 1.531, 0.327],
      ],
      0.445,
      0.265,
      0.032,
    );
    for (let i = 0; i < 5; i++) {
      round(
        drake,
        belly,
        0,
        0.548 + 0.185 * i,
        0.475 + 0.136 * sin(i * 0.774),
        0.389 - i * 0.036,
        0.173,
        0.171,
      );
    }
    const tail = joint(drake, 0, 0.52, -0.556);
    curl(
      tail,
      scales,
      [
        [0, 0, 0],
        [0.43, -0.215, -0.522],
        [1.009, -0.234, -0.423],
        [1.143, -0.12, -0.106],
        [1.014, 0.021, 0.382],
      ],
      0.311,
      0.069,
    );
    crystal(tail, 1.019, 0.028, 0.346, 0.427, 0.196).rotation.x = 1.1;
    for (let i = 0; i < 3; i++) crystal(tail, 0.93 + i * 0.087, -0.172, -0.48 + i * 0.187, 0.295, -0.39);
    const head = joint(drake, 0, 1.592, 0.417);
    round(head, scales, 0, 0, 0, 0.573, 0.51, 0.495);
    round(head, [0x367ac7, 0x79e5fa], 0, -0.105, 0.383, 0.392, 0.215, 0.386);
    gem(head, sun, 0, 0.271, 0.419, 0.129, 0.201, 0.066);
    gem(head, snow, 0, 0.276, 0.478, 0.066, 0.134, 0.037, true);
    crystal(head, 0, 0.37, -0.106, 0.473, 0.007);
    const jaw = joint(head, 0, -0.154, 0.214);
    round(jaw, 0x3c174f, 0, -0.125, 0.238, 0.391, 0.114, 0.312);
    round(jaw, belly, 0, -0.194, 0.199, 0.402, 0.129, 0.349);
    round(jaw, 0xfb6ba6, 0, -0.101, 0.318, 0.235, 0.044, 0.219);
    pair(head, (s) => {
      eye(s, 0.328, 0.117, 0.396, 0.116, ice, 1, 0.55);
      round(s, ink, 0.163, -0.069, 0.733, 0.043, 0.036, 0.029);
      curl(
        s,
        snow,
        [
          [0.238, -0.186, 0.669],
          [0.235, -0.272, 0.643],
          [0.208, -0.351, 0.618],
        ],
        0.049,
      );
      curl(
        s,
        horn,
        [
          [0.307, 0.267, -0.067],
          [0.47, 0.565, -0.173],
          [0.476, 0.77, -0.341],
          [0.618, 0.959, -0.435],
        ],
        0.141,
        0.005,
        0.017,
        gloss,
      );
      disk(s, sun, 0.361, 0.382, -0.113, 0.139, 0.027).rotation.x = 1.232;
      for (let i = 0; i < 3; i++)
        crystal(s, 0.413, 0.118 - i * 0.159, 0.036, 0.493 - i * 0.069, -0.989 - i * 0.567);
    });
    pair(drake, (s, k) => {
      for (const j of [-1, 1]) {
        const leg = joint(s, 0.366, 0.633, -0.151 + j * 0.427);
        round(leg, scales, 0.025, -0.153, 0, 0.234, 0.379, 0.227);
        round(leg, scales, 0.024, -0.463, 0.119, 0.245, 0.176, 0.328);
        for (let i = 0; i < 3; i++)
          curl(
            leg,
            cream,
            [
              [0.115 * (i - 1), -0.469, 0.262],
              [0.118 * (i - 1), -0.508, 0.385],
              [0.126 * (i - 1), -0.556, 0.513],
            ],
            0.069,
          );
        motions.push((t, a) => {
          leg.rotation.x = 0.033 * cos(t * 2 + k + j) - a * (j > 0 ? 0.43 : 0);
        });
      }
      crystal(s, 0.306, 1.07, 0.196, 0.371, -0.499);
    });
    wings(drake, true);
    for (let i = 0; i < 7; i++) {
      const spark = gem(drake, ice, 0, 0, 0, 0.057, 0.143, 0.05, true);
      motions.push((t, a, p) => {
        spark.visible = p >= 2;
        const v = t * 1.335 + (i * PI * 2) / 7;
        spark.position.set(
          (1.09 + 0.081 * p) * sin(v),
          1.347 + 0.264 * sin(3 * v) + a * 0.336,
          1.08 * cos(v),
        );
        spark.rotation.z = 0.435 * sin(t * 3 + i);
        spark.scale.y = p === 3 ? 0.211 : 0.131;
      });
    }
    motions.push((t, a, p) => {
      tail.rotation.y = 0.094 * sin(t * 3.43) - a * 0.159;
      jaw.rotation.x = 0.106 + 0.068 * cos(t * 2.33) + a * 0.825 + (p - 1) * 0.073;
      head.position.set(0, 1.592 + 0.032 * sin(t * 2.33) - 0.09 * a, 0.417 + 0.36 * a);
      head.rotation.x = 0.066 * cos(t * 2.33) - a * 0.127;
    });
  }

  // Bake static details into a single draw per material and articulated joint.
  function batch(g: Joint) {
    const buckets = new Map<T.Material, T.BufferGeometry[]>();
    for (const child of [...g.children]) {
      if (child instanceof T.Group) {
        batch(child);
        continue;
      }
      if (!(child instanceof T.Mesh)) continue;
      // Individual moving particles must keep their own transforms.
      if (child.userData.animated || (child.material === bright && child.geometry.type !== "TorusGeometry"))
        continue;
      child.updateMatrix();
      child.geometry.applyMatrix4(child.matrix);
      g.remove(child);
      if (!buckets.has(child.material)) buckets.set(child.material, []);
      buckets.get(child.material)!.push(child.geometry);
    }
    for (const [mat, geos] of buckets) {
      const geo = geos.length === 1 ? geos[0] : mergeGeometries(geos);
      g.add(new T.Mesh(geo, mat));
      if (geos.length > 1) for (const old of geos) old.dispose();
    }
  }
  batch(fig);
  const boss = id === 5 || id === 11;
  const base = new T.Box3().setFromObject(fig, true),
    extent = base.getSize(new T.Vector3());
  const scale = Math.min((boss ? 2.39 : 2.11) / extent.y, (boss ? 2.784 : 2.646) / extent.x);
  const floating = id === 4 || id === 8 || id === 10;
  const baseline = (floating ? (id === 10 ? 0.255 : 0.162) : 0.012) - base.min.y * scale;
  fig.position.y = baseline;
  fig.scale.setScalar(scale);
  function animate(t: number, attack: number, phase: number) {
    fig.scale.y = scale * (1 + 0.016 * sin(2.91 * t + id) - 0.046 * attack);
    fig.position.y = baseline + (id === 6 ? 0.291 * scale * attack : 0);
    for (const act of motions) act(t, attack, phase);
  }
  return { root, animate };
}

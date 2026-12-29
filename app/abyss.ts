import * as T from "three";

type Vec = [number, number, number];
type Node = T.Group;
type Motion = (seconds: number, attack: number, phase: number) => void;

const pi = Math.PI,
  sides = [-1, 1],
  black = 0x160f30,
  coal = 0x2c214d,
  snow = 0xfffbdb,
  ivory = 0xf6dfaf,
  boneShade = 0xad7965,
  azure = 0x45e7ff,
  teal = 0x54ffcc,
  ruby = 0xff3766,
  gold = 0xf6a839,
  glint = 0xffeb89,
  bronze = 0x9b512b,
  slate = 0x424261;

// Build each articulated part in local space. Each joint uses one surface batch
// and, for glowing details, one unlit batch. No global mesh lifetime or texture maps.
function workshop(low: boolean) {
  const quality = low ? 10 : 16;
  const surface = new T.MeshPhongMaterial({
    vertexColors: true,
    specular: 0x383040,
    shininess: 38,
  });
  const luminous = new T.MeshBasicMaterial({ vertexColors: true });
  const batches = new Map<Node, Map<boolean, { p: number[]; n: number[]; c: number[]; f: number[] }>>();
  const moves: Motion[] = [];
  const sphere = new T.SphereGeometry(1, quality, low ? 7 : 11);
  const gem = new T.OctahedronGeometry(1);
  const rock = new T.DodecahedronGeometry(1);
  function joint(parent: Node, ...v: Vec) {
    const j = new T.Group();
    j.position.set(...v);
    parent.add(j);
    return j;
  }
  function add(
    parent: Node,
    g: T.BufferGeometry,
    tint: number,
    origin: Vec = [0, 0, 0],
    size: Vec = [1, 1, 1],
    z = 0,
    glow = false,
    y = 0,
  ) {
    let cache = batches.get(parent);
    if (!cache) {
      cache = new Map();
      batches.set(parent, cache);
    }
    let batch = cache.get(glow);
    if (!batch) {
      batch = { p: [], n: [], c: [], f: [] };
      cache.set(glow, batch);
    }
    const b = batch;
    const c = new T.Color(tint);
    const matrix = new T.Matrix4().makeRotationFromEuler(new T.Euler(0, y, z, "YXZ"));
    matrix.scale(new T.Vector3(...size));
    matrix.setPosition(...origin);
    const normal = new T.Matrix3().getNormalMatrix(matrix);
    const v = new T.Vector3(),
      off = b.p.length / 3;
    const a = g.getAttribute("position"),
      n = g.getAttribute("normal");
    for (let k = 0; k < a.count; k++) {
      v.fromBufferAttribute(a, k).applyMatrix4(matrix);
      b.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, k).applyNormalMatrix(normal);
      b.n.push(v.x, v.y, v.z);
      b.c.push(c.r, c.g, c.b);
    }
    const idx = g.getIndex();
    for (let k = 0; k < (idx?.count ?? a.count); k++) b.f.push(off + (idx ? idx.getX(k) : k));
  }
  function finish() {
    for (const [part, cache] of batches) {
      for (const [glow, b] of cache) {
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(b.p, 3));
        g.setAttribute("normal", new T.Float32BufferAttribute(b.n, 3));
        g.setAttribute("color", new T.Float32BufferAttribute(b.c, 3));
        g.setIndex(b.f);
        part.add(new T.Mesh(g, glow ? luminous : surface));
      }
    }
    batches.clear();
  }
  function ball(
    p: Node,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    angle = 0,
    glow = false,
    turn = 0,
  ) {
    add(p, sphere, c, [x, y, z], [w, h, d], angle, glow, turn);
  }
  function jewel(
    p: Node,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    angle = 0,
    glow = false,
  ) {
    add(p, gem, c, [x, y, z], [w, h, d], angle, glow);
  }
  function block(p: Node, c: number, x: number, y: number, z: number, w: number, h = w, d = w, angle = 0) {
    add(p, rock, c, [x, y, z], [w, h, d], angle);
  }
  // A tapered sweep for tails, horns, claws, cloth trims and rigid spars.
  function sweep(
    p: Node,
    c: number,
    control: Vec[],
    radii: number[] | number,
    glow = false,
    angular = false,
  ) {
    const path = new T.CatmullRomCurve3(control.map((v) => new T.Vector3(...v)));
    const rings = (control.length - 1) * (angular ? 1 : low ? 2 : 4),
      seg = angular ? 6 : low ? 5 : 8;
    const frame = path.computeFrenetFrames(rings, false);
    const xyz: number[] = [],
      faces: number[] = [];
    const point = new T.Vector3();
    for (let i = 0; i <= rings; i++) {
      const u = i / rings,
        at = path.getPointAt(u);
      let radius: number;
      if (typeof radii === "number") radius = radii;
      else {
        const f = u * (radii.length - 1),
          k = Math.min(Math.floor(f), radii.length - 2);
        radius = Math.max(0.001, T.MathUtils.lerp(radii[k], radii[k + 1], f - k));
      }
      for (let j = 0; j < seg; j++) {
        const a = (j * 2 * pi) / seg;
        point
          .copy(at)
          .addScaledVector(frame.normals[i], radius * Math.cos(a))
          .addScaledVector(frame.binormals[i], radius * Math.sin(a));
        xyz.push(point.x, point.y, point.z);
        if (i) {
          const a = (i - 1) * seg + j,
            b = (i - 1) * seg + ((j + 1) % seg);
          faces.push(a, b, a + seg, b, b + seg, a + seg);
        }
      }
    }
    for (let i = 1; i < seg - 1; i++) {
      const end = rings * seg;
      faces.push(0, i + 1, i, end, end + i, end + i + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geo.setIndex(faces);
    geo.computeVertexNormals();
    add(p, geo, c);
  }
  function hoop(
    p: Node,
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    breadth: number,
    horizontal = false,
    glow = false,
  ) {
    const g = new T.TorusGeometry(r, breadth, low ? 4 : 6, low ? 18 : 32);
    if (horizontal) g.rotateX(pi * 0.5);
    add(p, g, c, [x, y, z], [1, 1, 1], 0, glow);
  }
  function plate(p: Node, c: number, coords: [number, number][], z: number, depth = 0.065) {
    const shape = new T.Shape(coords.map(([x, y]) => new T.Vector2(x, y)));
    const geo = new T.ExtrudeGeometry(shape, {
      depth,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 1,
    });
    add(p, geo, c, [0, 0, z]);
  }
  function eye(
    p: Node,
    s: number,
    x: number,
    y: number,
    z: number,
    r: number,
    c: number,
    tilt = 0.26,
    round = false,
  ) {
    const k = round ? 1.19 : 0.67;
    ball(p, black, x * s, y, z, r * 1.17, r * k * 1.32, r * 0.46, s * tilt);
    ball(p, c, x * s, y, z + r * 0.23, r * 0.88, r * k, r * 0.32, s * tilt, true);
    ball(p, black, x * s, y, z + r * 0.51, r * (round ? 0.47 : 0.19), r * k * 0.76, r * 0.1, 0, true);
    ball(p, snow, x * s - 0.21 * r, y + 0.29 * r * k, z + r * 0.59, r * 0.18, r * 0.19, r * 0.09, 0, true);
  }
  function emblem(p: Node, c: number, x: number, y: number, z: number, r: number) {
    jewel(p, bronze, x, y, z, r * 1.18, r * 1.48, r * 0.59);
    jewel(p, gold, x, y, z + 0.025, r * 1.11, r * 1.4, r * 0.56);
    jewel(p, c, x, y, z + 0.05, r * 0.74, r, r * 0.46, 0, true);
    jewel(p, snow, x - r * 0.14, y + r * 0.29, z + 0.067 + r * 0.29, r * 0.2, r * 0.31, r * 0.15, 0, true);
  }
  function crown(p: Node, r: number, y: number, c: number) {
    hoop(p, bronze, 0, y - 0.045, 0, r, 0.062, true);
    hoop(p, gold, 0, y, 0, r, 0.054, true);
    for (let i = 0; i < 8; i++) {
      const a = (i * pi) / 4,
        x = Math.sin(a),
        z = Math.cos(a),
        h = r * (i === 0 ? 1.11 : i % 2 ? 0.59 : 0.83);
      sweep(
        p,
        gold,
        [
          [x * r, y, z * r],
          [x * r * 1.04, y + h * 0.5, z * r * 1.04],
          [x * r * 1.24, y + h, z * r * 1.24],
        ],
        [0.13, 0.082, 0.003],
        false,
        true,
      );
      ball(p, glint, x * r * 1.24, y + h, z * r * 1.24, 0.043);
    }
    emblem(p, c, 0, y + 0.094, r + 0.075, r * 0.27);
  }
  // Hollow mantle with a rippling, scalloped lower edge.
  function robe(p: Node, c: number, trim: number, r: number, h: number, flare: number, waves = 7) {
    const steps = waves * (low ? 4 : 6),
      levels = low ? 4 : 7;
    const vertices: number[] = [],
      faces: number[] = [];
    for (let i = 0; i <= levels; i++) {
      const fraction = i / levels;
      for (let j = 0; j < steps; j++) {
        const a = (j * 2 * pi) / steps;
        const width = r * (1 - fraction * 0.57 + Math.sin(a * waves) * 0.06 * (1 - fraction));
        const v: Vec = [
          width * Math.sin(a),
          (1 - fraction) * flare * (1 + Math.cos(a * waves)) + fraction * h,
          width * Math.cos(a) * 0.79,
        ];
        vertices.push(...v);
        if (i) {
          const k = (i - 1) * steps + j,
            l = (i - 1) * steps + ((j + 1) % steps);
          faces.push(k, l, k + steps, l, l + steps, k + steps);
        }
      }
    }
    const mesh = new T.BufferGeometry();
    mesh.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    mesh.setIndex(faces);
    mesh.computeVertexNormals();
    add(p, mesh, c);
    for (let i = 0; i < waves; i++) {
      const start = (i * steps) / waves;
      const row: Vec[] = [];
      for (let j = start; j <= start + steps / waves; j++) {
        const q = (j % steps) * 3;
        row.push([vertices[q], vertices[q + 1], vertices[q + 2]]);
      }
      sweep(p, trim, row, 0.027);
    }
  }
  function wings(p: Node, kind: "young" | "stone" | "bone", color: number, edge: number) {
    for (const s of sides) {
      const w = joint(p, s * 0.26, 0.02, -0.03);
      const bone = kind === "bone",
        scale = kind === "young" ? 0.67 : 1;
      w.scale.setScalar(scale);
      if (!bone) {
        const shape: [number, number][] = [
          [0.02, 0.01],
          [0.28, 0.66],
          [0.95, 1.03],
          [1.17, 1.1],
          [1.03, 0.77],
          [1.1, 0.28],
          [0.77, 0.39],
          [0.67, 0.12],
          [0.44, 0.23],
          [0.35, -0.055],
        ];
        plate(
          w,
          color,
          shape.map(([x, y]) => [s * x, y]),
          -0.055,
        );
      }
      sweep(
        w,
        edge,
        [
          [0, 0, 0],
          [s * 0.26, 0.65, 0],
          [s * 0.75, 0.95, 0],
          [s * 1.24, 1.16, 0],
        ],
        [0.106, 0.09, 0.056, 0],
      );
      ball(w, edge, s * 0.28, 0.66, 0, 0.118);
      sweep(
        w,
        edge,
        [
          [s * 0.28, 0.66, 0],
          [s * 0.19, 0.8, 0],
          [s * 0.21, 0.95, 0],
        ],
        [0.075, 0.045, 0],
      );
      for (let i = 0; i < 3; i++) {
        const x = 0.35 + i * 0.38;
        sweep(
          w,
          edge,
          [
            [s * (0.26 + i * 0.27), 0.65 + i * 0.16, 0.03],
            [s * (x + 0.025), 0.38 + i * 0.16, 0.05],
            [s * x, -0.1 + i * 0.16, 0.07],
          ],
          [0.058, 0.044, 0.006],
        );
        if (bone) {
          jewel(w, color, s * x, 0.21 + i * 0.15, 0, 0.052, 0.16, 0.052, s * 0.1, true);
          ball(w, boneShade, s * (0.26 + 0.27 * i), 0.65 + 0.16 * i, 0.03, 0.066);
        }
      }
      moves.push((t, a) => {
        w.rotation.y = s * (0.2 + 0.35 * Math.sin(t * (kind === "young" ? 5 : 2)) - 0.6 * a);
        w.rotation.z = s * (0.06 * Math.sin(2 * t) + 0.16 * a);
      });
    }
  }
  return { joint, ball, jewel, block, sweep, hoop, plate, eye, emblem, crown, robe, wings, finish, moves };
}
type Kit = ReturnType<typeof workshop>;

function spirits(id: number, body: Node, k: Kit) {
  const { joint, ball, sweep, eye, hoop, jewel, emblem, robe, moves } = k;
  if (id === 24) {
    const shroud = 0xb2ffee,
      trim = 0x38c1cc;
    const cloth = joint(body, 0, 0.16, 0);
    robe(cloth, shroud, trim, 0.7, 1.26, 0.095);
    ball(body, shroud, 0, 1.26, 0, 0.704, 0.71, 0.574);
    sweep(
      body,
      shroud,
      [
        [0, 1.7, 0],
        [-0.07, 1.91, 0],
        [0.05, 2.07, 0],
        [0.28, 2.14, 0],
      ],
      [0.26, 0.15, 0.075, 0],
    );
    ball(body, trim, 0, 1.25, 0.391, 0.637, 0.551, 0.262);
    ball(body, 0x18234b, 0, 1.244, 0.476, 0.574, 0.471, 0.259);
    const rim = Array.from(
      { length: 21 },
      (_, i): Vec => [0.546 * Math.sin((i * pi) / 10), 1.246 + 0.448 * Math.cos((i * pi) / 10), 0.552],
    );
    sweep(body, trim, rim, 0.036);
    jewel(body, snow, 0, 1.719, 0.561, 0.064, 0.115, 0.031, 0, true);
    for (const s of sides) {
      eye(body, s, 0.241, 1.34, 0.698, 0.115, teal, -0.16, true);
      jewel(body, azure, s * 0.229, 0.493, 0.428, 0.041, 0.081, 0.029, s * 0.239, true);
      ball(body, 0xe483df, s * 0.38, 1.137, 0.669, 0.079, 0.027, 0.021);
      const arm = joint(body, s * 0.47, 0.96, 0.08);
      sweep(
        arm,
        shroud,
        [
          [0, 0, 0],
          [s * 0.21, -0.055, 0.14],
          [s * 0.39, 0.055, 0.25],
          [s * 0.423, 0.214, 0.375],
        ],
        [0.13, 0.185, 0.143, 0.024],
      );
      moves.push((t, a) => {
        arm.rotation.z = s * (0.31 * Math.sin(t * 3 + s) + 0.64 * a);
        arm.rotation.x = 0.64 * a;
      });
    }
    ball(body, black, 0, 1.032, 0.712, 0.128, 0.093, 0.047);
    ball(body, ruby, 0, 0.99, 0.748, 0.082, 0.041, 0.027);
    for (const s of sides) jewel(body, snow, s * 0.074, 1.074, 0.757, 0.034, 0.058, 0.017);
    emblem(body, teal, 0, 0.717, 0.474, 0.118);
    moves.push((t) => {
      cloth.rotation.y = 0.2 * Math.sin(t * 2);
      body.position.y = 0.054 * Math.sin(t * 2.7);
    });
  } else {
    // A lantern spirit orbiting its own detached flame and runic bands.
    const fire = joint(body, 0, 1.04, 0);
    ball(fire, 0x236ccb, 0, 0, 0, 0.5, 0.58, 0.47);
    sweep(
      fire,
      0x247df2,
      [
        [0, 0.18, 0],
        [0.095, 0.52, 0],
        [-0.138, 0.817, 0],
        [0.109, 1.22, 0],
      ],
      [0.41, 0.294, 0.133, 0.001],
    );
    sweep(
      fire,
      azure,
      [
        [0.04, 0.29, 0.23],
        [0.11, 0.53, 0.23],
        [-0.1, 0.81, 0.125],
        [0.035, 1.01, 0.06],
      ],
      [0.21, 0.154, 0.071, 0.001],
      true,
    );
    for (const s of sides) {
      sweep(
        fire,
        0x4ddcf6,
        [
          [s * 0.21, -0.286, 0.04],
          [s * 0.514, 0.022, 0.05],
          [s * 0.47, 0.356, 0],
          [s * 0.646, 0.781, 0],
        ],
        [0.14, 0.125, 0.078, 0.001],
      );
      sweep(
        fire,
        glint,
        [
          [s * 0.195, -0.27, 0.356],
          [s * 0.45, 0.067, 0.3],
          [s * 0.425, 0.405, 0.135],
        ],
        [0.025, 0.071, 0],
        true,
      );
    }
    ball(fire, black, 0, 0, 0.35, 0.307, 0.33, 0.185);
    eye(fire, 1, 0, 0.02, 0.48, 0.204, 0xffb630, 0, true);
    jewel(fire, glint, 0, -0.295, 0.492, 0.052, 0.107, 0.055, 0, true);
    for (const s of sides) {
      const orbit = joint(body, 0, 1.01, 0);
      hoop(orbit, azure, 0, 0, 0, 0.797, 0.017, true, true);
      jewel(orbit, gold, s * 0.79, 0, 0, 0.108, 0.192, 0.097);
      jewel(orbit, snow, s * 0.79, 0, 0.077, 0.044, 0.094, 0.026, 0, true);
      moves.push((t) => {
        orbit.rotation.z = s * 0.426;
        orbit.rotation.x = 0.225;
        orbit.rotation.y = t * 1.15 * s;
      });
    }
    for (let i = 0; i < 3; i++)
      jewel(
        body,
        i === 1 ? gold : azure,
        0,
        0.441 - i * 0.154,
        0,
        0.11 - i * 0.026,
        0.16 - i * 0.029,
        0.1 - i * 0.021,
        0,
        true,
      );
    moves.push((t, a) => {
      body.position.y = 0.105 * Math.sin(t * 2.2);
      fire.rotation.z = 0.13 * Math.sin(t * 3);
      fire.scale.setScalar(1 + 0.19 * a);
    });
  }
}
function wolf(body: Node, k: Kit) {
  const { joint, ball, sweep, eye, plate, jewel, emblem, moves } = k;
  const fur = 0x2e2663,
    mane = 0x7250ba,
    light = 0xb08bff;
  ball(body, fur, 0, 0.736, -0.17, 0.46, 0.511, 0.836);
  const tail = joint(body, 0, 0.696, -0.743);
  for (const s of sides) {
    for (let i = 0; i < 3; i++)
      sweep(
        body,
        mane,
        [
          [s * 0.387, 0.918, -0.069 - i * 0.187],
          [s * 0.462, 0.752, -0.182 - i * 0.185],
          [s * 0.372, 0.658, -0.257 - i * 0.17],
        ],
        [0.081, 0.048, 0.001],
      );
    sweep(
      tail,
      light,
      [
        [0.72, 0.259, s * 0.157 - 0.442],
        [0.884, 0.486, s * 0.157 - 0.331],
        [0.95, 0.779, s * 0.079 - 0.288],
      ],
      [0.122, 0.101, 0.004],
    );
  }
  sweep(
    tail,
    mane,
    [
      [0, 0, 0],
      [0.424, -0.044, -0.247],
      [0.862, 0.24, -0.441],
      [1.016, 0.734, -0.3],
      [0.834, 1.278, -0.255],
    ],
    [0.122, 0.245, 0.27, 0.16, 0],
  );
  sweep(
    tail,
    azure,
    [
      [0.966, 0.539, -0.319],
      [1.005, 0.814, -0.301],
      [0.897, 1.139, -0.24],
      [0.952, 1.38, -0.169],
    ],
    [0.155, 0.143, 0.072, 0.002],
  );
  moves.push((t) => {
    tail.rotation.y = 0.35 * Math.cos(t * 2.4);
    tail.rotation.z = 0.136 * Math.sin(t * 3);
  });
  for (const s of sides) {
    for (const q of sides) {
      const leg = joint(body, s * (q > 0 ? 0.302 : 0.34), 0.739, q * 0.459 - 0.092);
      ball(leg, fur, 0, -0.18, 0, 0.186, 0.373, 0.197);
      ball(leg, coal, 0, -0.433, 0.048, 0.131, 0.217, 0.153);
      ball(leg, mane, 0, -0.623, 0.139, 0.196, 0.135, 0.231);
      for (let i = -1; i <= 1; i++) jewel(leg, azure, i * 0.096, -0.633, 0.322, 0.046, 0.051, 0.084, 0, true);
      moves.push((_, a) => {
        leg.rotation.x = q > 0 ? -a * 0.58 : 0.4 * a;
      });
    }
    for (let i = 0; i < 3; i++)
      sweep(
        body,
        mane,
        [
          [s * 0.22, 1.01, 0.257],
          [s * 0.448, 1.031 - i * 0.15, 0.271],
          [s * (0.712 - 0.062 * i), 1.22 - i * 0.309, 0.176],
        ],
        [0.238, 0.129, 0],
      );
  }
  ball(body, light, 0, 0.866, 0.442, 0.382, 0.405, 0.192);
  emblem(body, azure, 0, 0.78, 0.627, 0.129);
  const h = joint(body, 0, 1.356, 0.372);
  ball(h, fur, 0, 0, 0, 0.587, 0.521, 0.497);
  for (const s of sides) {
    plate(
      h,
      fur,
      [
        [s * 0.162, 0.259],
        [s * 0.577, 0.828],
        [s * 0.588, 0.111],
      ],
      -0.045,
      0.13,
    );
    plate(
      h,
      0xb557dc,
      [
        [s * 0.282, 0.31],
        [s * 0.538, 0.681],
        [s * 0.492, 0.202],
      ],
      0.096,
      0.027,
    );
    for (let j = 0; j < 2; j++)
      sweep(
        h,
        j === 0 ? mane : light,
        [
          [s * 0.327, -0.083, 0.175],
          [s * 0.535, -0.085 - 0.107 * j, 0.159],
          [s * (0.778 - 0.075 * j), 0.073 - j * 0.365, 0.012],
        ],
        [0.158, 0.116, 0],
      );
    eye(h, s, 0.246, 0.061, 0.423, 0.146, azure, 0.32);
    sweep(
      h,
      mane,
      [
        [s * 0.055, 0.165, 0.47],
        [s * 0.261, 0.238, 0.395],
        [s * 0.574, 0.348, 0.19],
      ],
      [0.064, 0.092, 0],
    );
  }
  jewel(h, azure, 0, 0.289, 0.406, 0.059, 0.128, 0.044, 0, true);
  const jaw = joint(h, 0, -0.208, 0.326);
  ball(jaw, light, 0, -0.081, 0.132, 0.234, 0.124, 0.254);
  ball(jaw, black, 0, -0.012, 0.212, 0.222, 0.072, 0.191);
  ball(h, 0xc3abe6, 0, -0.109, 0.462, 0.259, 0.155, 0.299);
  ball(h, black, 0, -0.047, 0.705, 0.145, 0.085, 0.096);
  for (const s of sides) jewel(h, snow, s * 0.16, -0.237, 0.587, 0.045, 0.102, 0.04);
  moves.push((t, a) => {
    jaw.rotation.x = 0.163 + 0.05 * Math.cos(2 * t) + a * 0.56;
    h.rotation.z = 0.084 * Math.sin(t * 2.1);
    h.position.z = 0.372 + a * 0.263;
  });
}
function widow(body: Node, k: Kit) {
  const { joint, ball, sweep, eye, emblem, jewel, moves } = k;
  const dark = 0x301847,
    shell = 0x71329b,
    pink = 0xff287e;
  ball(body, dark, 0, 1.134, -0.348, 0.693, 0.722, 0.73);
  for (const s of sides) {
    for (let i = 0; i < 4; i++) {
      const leg = joint(body, 0.367 * s, 0.761, 0.392 - 0.268 * i);
      leg.rotation.y = s * (i - 1.55) * 0.58;
      const h = 0.456 + Math.sin(i * 0.95) * 0.43;
      sweep(
        leg,
        dark,
        [
          [0, 0, 0],
          [0.501 * s, h * 0.65, 0],
          [0.825 * s, h, 0],
        ],
        [0.13, 0.083, 0.113],
        false,
        true,
      );
      ball(leg, shell, 0.807 * s, h, 0, 0.144);
      jewel(leg, pink, 0.83 * s, h, 0.129, 0.062, 0.081, 0.041, 0, true);
      sweep(
        leg,
        dark,
        [
          [0.844 * s, h, 0],
          [1.036 * s, h - 0.408, 0],
          [1.137 * s, -0.327, 0],
          [1.077 * s, -0.77, 0],
        ],
        [0.122, 0.091, 0.065, 0.004],
      );
      sweep(
        leg,
        pink,
        [
          [0.906 * s, h - 0.104, 0],
          [0.975 * s, h - 0.227, 0],
        ],
        [0.123, 0.112],
        true,
        true,
      );
      moves.push((t, a) => {
        leg.rotation.z = s * (0.044 * Math.sin(5 * t + i * 2 + s) + (i === 0 ? 0.426 : -0.04) * a);
      });
    }
    sweep(
      body,
      shell,
      [
        [s * 0.292, 1.799, -0.351],
        [s * 0.522, 1.521, 0.005],
        [s * 0.522, 1.195, 0.233],
      ],
      [0.064, 0.122, 0.061],
    );
  }
  jewel(body, pink, 0, 1.678, 0.095, 0.162, 0.18, 0.112, 0, true);
  jewel(body, pink, 0, 1.804, -0.175, 0.21, 0.075, 0.176, 0, true);
  for (const s of sides) {
    sweep(
      body,
      pink,
      [
        [s * 0.472, 1.584, -0.134],
        [s * 0.648, 1.344, -0.212],
        [s * 0.67, 1.056, -0.167],
      ],
      [0.034, 0.064, 0.002],
      true,
    );
  }
  const h = joint(body, 0, 0.934, 0.405);
  ball(h, shell, 0, 0, 0, 0.639, 0.563, 0.561);
  ball(h, dark, 0, -0.077, 0.142, 0.587, 0.46, 0.503);
  emblem(h, pink, 0, 0.35, 0.442, 0.124);
  for (const s of sides) {
    eye(h, s, 0.196, -0.036, 0.585, 0.135, pink, 0.213, true);
    for (let i = 0; i < 2; i++) {
      const x = 0.435 - i * 0.123;
      ball(h, black, s * x, 0.085 + i * 0.148, 0.435 + i * 0.051, 0.1);
      ball(h, pink, s * x, 0.085 + i * 0.148, 0.49 + i * 0.051, 0.069, 0.069, 0.058, 0, true);
    }
    const claw = joint(h, s * 0.235, -0.29, 0.291);
    ball(claw, dark, 0, -0.047, 0.073, 0.131, 0.183, 0.121);
    sweep(
      claw,
      ivory,
      [
        [s * 0.024, -0.068, 0.125],
        [s * 0.067, -0.201, 0.226],
        [-s * 0.091, -0.354, 0.312],
      ],
      [0.104, 0.071, 0],
    );
    moves.push((t, a) => {
      claw.rotation.z = s * (0.136 * Math.sin(5 * t) + a * 0.49);
    });
  }
  moves.push((t, a) => {
    h.position.y = 0.934 + 0.051 * Math.sin(3 * t);
    h.position.z = 0.405 + 0.242 * a;
  });
}
function knight(body: Node, k: Kit) {
  const { ball, block, jewel, eye, sweep, joint, emblem, plate, moves } = k;
  const armor = 0x514377,
    iron = 0x9789b6,
    red = 0xb11556;
  const cloak = joint(body, 0, 0.006, -0.44);
  {
    plate(
      cloak,
      red,
      [
        [-0.51, 1.338],
        [-0.84, 0.041],
        [-0.51, 0.196],
        [-0.315, 0.072],
        [0, 0.298],
        [0.31, 0.097],
        [0.52, 0.211],
        [0.87, 0.071],
        [0.5, 1.338],
      ],
      0,
    );
    moves.push((t, a) => {
      cloak.rotation.y = 0.16 * Math.sin(t * 2) + a * 0.236;
    });
  }
  ball(body, black, 0, 0.817, 0, 0.474, 0.517, 0.335);
  for (let i = 0; i < 3; i++)
    block(body, armor, 0, 0.635 + 0.191 * i, 0.064, 0.461 + i * 0.048, 0.173, 0.332 + i * 0.026);
  emblem(body, ruby, 0, 1.021, 0.429, 0.136);
  for (const s of sides) {
    block(body, armor, s * 0.261, 0.277, 0, 0.205, 0.255, 0.233);
    block(body, iron, s * 0.261, 0.181, 0.145, 0.238, 0.172, 0.312);
    ball(body, black, s * 0.536, 0.858, 0, 0.224, 0.325, 0.21);
    block(body, armor, s * 0.591, 1.097, 0, 0.323, 0.298, 0.331);
    block(body, iron, s * 0.627, 1.011, 0.031, 0.312, 0.123, 0.355);
    sweep(
      body,
      armor,
      [
        [s * 0.687, 1.241, 0],
        [s * 0.863, 1.406, 0],
        [s * 0.881, 1.59, 0],
      ],
      [0.143, 0.079, 0],
      false,
      true,
    );
    ball(body, armor, s * 0.636, 0.714, 0.343, 0.213, 0.194, 0.193);
  }
  for (const s of sides) {
    jewel(body, ruby, s * 0.651, 1.156, 0.294, 0.064, 0.098, 0.047, s * 0.248, true);
  }
  const shield = joint(body, -0.652, 0.725, 0.472);
  function herald(c: number, r: number, z: number) {
    const xy: [number, number][] = [
      [0, 0.41],
      [0.35, 0.287],
      [0.345, -0.135],
      [0, -0.56],
      [-0.345, -0.135],
      [-0.35, 0.287],
    ];
    plate(
      shield,
      c,
      xy.map(([x, y]) => [x * r, y * r]),
      z,
      0.043,
    );
  }
  herald(iron, 1, 0);
  herald(coal, 0.87, 0.062);
  emblem(shield, ruby, 0, -0.043, 0.104, 0.187);
  for (const s of sides) {
    jewel(shield, iron, s * 0.214, 0.183, 0.14, 0.052, 0.071, 0.046);
    jewel(shield, iron, s * 0.177, -0.135, 0.14, 0.049, 0.061, 0.046);
  }
  const flame = joint(body, 0.624, 0.784, 0.458);
  sweep(
    flame,
    red,
    [
      [0, 0.1, 0],
      [0.117, 0.376, 0],
      [-0.035, 0.684, 0],
      [0.087, 1.046, 0],
    ],
    [0.089, 0.154, 0.106, 0.002],
  );
  sweep(
    flame,
    ruby,
    [
      [0, 0.107, 0.05],
      [0.097, 0.354, 0.09],
      [-0.026, 0.64, 0.081],
      [0.045, 0.81, 0.051],
    ],
    [0.077, 0.105, 0.049, 0],
    true,
  );
  ball(flame, glint, 0, 0.15, 0.069, 0.124);
  const h = joint(body, 0, 1.64, 0.036);
  ball(h, armor, 0, 0, 0, 0.557, 0.54, 0.469);
  sweep(
    h,
    red,
    [
      [0, 0.435, 0],
      [0.071, 0.685, -0.167],
      [0.528, 0.681, -0.214],
      [0.646, 0.434, -0.293],
    ],
    [0.1, 0.155, 0.113, 0.003],
  );
  plate(
    h,
    iron,
    [
      [-0.501, 0.082],
      [-0.412, -0.297],
      [0, -0.566],
      [0.412, -0.297],
      [0.501, 0.082],
      [0, 0.272],
    ],
    0.348,
    0.082,
  );
  plate(
    h,
    black,
    [
      [-0.452, 0.11],
      [-0.363, -0.075],
      [0, -0.202],
      [0.363, -0.075],
      [0.452, 0.11],
      [0, 0.03],
    ],
    0.453,
    0.025,
  );
  for (const s of sides) {
    eye(h, s, 0.212, -0.023, 0.494, 0.118, ruby, 0.313);
    sweep(
      h,
      iron,
      [
        [s * 0.417, 0.085, 0],
        [s * 0.632, 0.194, 0],
        [s * 0.702, 0.481, -0.046],
      ],
      [0.148, 0.088, 0.002],
      false,
      true,
    );
    for (let i = 0; i < 2; i++)
      jewel(h, black, s * (0.095 + 0.111 * i), -0.311 + 0.064 * i, 0.457, 0.033, 0.105, 0.022, -s * 0.09);
  }
  jewel(h, iron, 0, 0.046, 0.478, 0.068, 0.318, 0.078);
  emblem(h, ruby, 0, 0.252, 0.43, 0.108);
  moves.push((t, a) => {
    flame.rotation.z = -0.394 + 0.104 * Math.sin(t * 3) + 0.245 * a;
    shield.rotation.y = -0.28 + 0.61 * a;
    h.rotation.y = 0.107 * Math.sin(t * 1.8);
  });
}

function king(body: Node, k: Kit) {
  const { ball, jewel, eye, sweep, joint, robe, crown, emblem, hoop, moves } = k;
  const spirit = 0x7538c9;
  const mantle = joint(body, 0, 0.06, 0);
  robe(mantle, spirit, gold, 0.81, 1.282, 0.095);
  ball(body, coal, 0, 0.912, 0.183, 0.464, 0.535, 0.295);
  const halo = joint(body, 0, 1.488, -0.498);
  hoop(halo, gold, 0, 0, 0, 1.012, 0.032);
  for (let i = 0; i < 12; i++) {
    const a = (i * pi) / 6;
    jewel(halo, teal, Math.cos(a) * 1.008, Math.sin(a) * 1.008, 0, 0.05, 0.119, 0.059, a - pi * 0.5, true);
  }
  const h = joint(body, 0, 1.56, 0.075);
  ball(h, black, 0, 0, 0, 0.695, 0.604, 0.549);
  ball(h, ivory, 0, -0.007, 0.156, 0.539, 0.462, 0.46);
  {
    ball(h, boneShade, 0, -0.29, 0.345, 0.362, 0.169, 0.163);
    ball(h, black, 0, -0.289, 0.436, 0.316, 0.121, 0.167);
    for (let i = -2; i <= 2; i++) jewel(h, ivory, i * 0.103, -0.274, 0.601, 0.069, 0.107, 0.04);
    jewel(h, black, 0, -0.134, 0.601, 0.061, 0.089, 0.04);
  }
  crown(h, 0.473, 0.42, teal);
  for (const s of sides) {
    eye(h, s, 0.223, 0.032, 0.554, 0.163, teal, 0.217, true);
    sweep(
      h,
      teal,
      [
        [s * 0.303, 0.049, 0.579],
        [s * 0.488, 0.162, 0.47],
        [s * 0.6, 0.316, 0.293],
      ],
      [0.049, 0.048, 0.001],
      true,
    );
    jewel(h, gold, s * 0.561, -0.204, 0.211, 0.072, 0.218, 0.068);
    hoop(h, gold, s * 0.561, 0.022, 0.205, 0.082, 0.025);
    sweep(
      body,
      spirit,
      [
        [s * 0.201, 0.865, 0.146],
        [s * 0.631, 1.281, 0.04],
        [s * 0.91, 1.684, -0.223],
      ],
      [0.241, 0.211, 0.001],
    );
    sweep(
      body,
      gold,
      [
        [0, 0.85, 0.534],
        [s * 0.484, 1.055, 0.439],
        [s * 0.633, 1.324, 0.21],
      ],
      [0.045, 0.049, 0.041],
    );
    const hand = joint(body, s * 0.903, 0.85, 0.256);
    ball(hand, 0x534085, 0, 0, 0, 0.221, 0.242, 0.19);
    emblem(hand, teal, 0, 0.008, 0.171, 0.114);
    for (let i = -1; i <= 1; i++) {
      const x = i * 0.133;
      sweep(
        hand,
        ivory,
        [
          [x * 0.86, -0.097, 0.046],
          [x * 1.35, -0.247, 0.161],
          [x, -0.413, 0.326],
        ],
        [0.08, 0.053, 0.002],
      );
    }
    const jet = joint(hand, 0, 0.014, 0);
    sweep(
      jet,
      teal,
      [
        [0, 0.093, 0],
        [s * 0.102, 0.378, -0.025],
        [s * 0.031, 0.663, -0.084],
        [s * 0.178, 0.845, -0.168],
      ],
      [0.157, 0.13, 0.068, 0],
      true,
    );
    moves.push((t, a, phase) => {
      jet.scale.y = 0.31 * phase + 0.112 * Math.sin(5 * t + s);
      hand.position.y = 0.825 + 0.127 * Math.sin(t * 2.71 + s) + a * 0.217;
      hand.rotation.z = s * (0.21 + 0.19 * Math.sin(t * 2.33) + a * 0.59);
      hand.position.z = 0.27 + 0.682 * a;
    });
  }
  emblem(body, teal, 0, 0.796, 0.527, 0.194);
  for (const s of sides) {
    sweep(
      mantle,
      gold,
      [
        [0, 0.7, 0.481],
        [s * 0.226, 0.461, 0.51],
        [s * 0.528, 0.288, 0.41],
      ],
      0.018,
    );
    jewel(mantle, gold, s * 0.23, 0.407, 0.52, 0.059, 0.103, 0.047);
    jewel(mantle, teal, s * 0.233, 0.405, 0.552, 0.041, 0.068, 0.025, 0, true);
  }
  moves.push((t, a, phase) => {
    body.position.y = 0.062 * Math.sin(t * 2);
    mantle.rotation.y = 0.185 * Math.cos(t * 2.6);
    h.rotation.z = 0.079 * Math.sin(t * 1.7);
    halo.rotation.z = t * (0.186 + 0.071 * phase);
    halo.scale.setScalar(0.672 + 0.127 * phase + 0.107 * a);
  });
}

function hatchling(body: Node, k: Kit) {
  const { joint, ball, sweep, eye, jewel, wings, moves } = k;
  const skin = 0xed453c,
    rust = 0x97214a,
    honey = 0xffbb43;
  ball(body, skin, 0, 0.669, -0.074, 0.557, 0.589, 0.481);
  for (let j = 0; j < 4; j++) ball(body, honey, 0, 0.369 + j * 0.154, 0.284, 0.37 - 0.021 * j, 0.156, 0.146);
  const w = joint(body, 0, 0.824, -0.319);
  wings(w, "young", honey, rust);
  const tail = joint(body, 0, 0.347, -0.42);
  sweep(
    tail,
    skin,
    [
      [0, 0, 0],
      [0.461, -0.151, -0.246],
      [0.915, 0.014, -0.336],
      [1.114, 0.421, -0.278],
    ],
    [0.31, 0.191, 0.087, 0.014],
  );
  jewel(tail, honey, 1.092, 0.372, -0.279, 0.126, 0.242, 0.112, -0.314);
  const h = joint(body, 0, 1.367, 0.061);
  for (const s of sides) {
    for (let i = 0; i < 3; i++)
      ball(
        h,
        honey,
        s * (0.485 + i * 0.067),
        0.264 - i * 0.084,
        0.37 - i * 0.037,
        0.059 - i * 0.011,
        0.043 - i * 0.007,
        0.044 - i * 0.006,
        -s * 0.561,
      );
    sweep(
      h,
      rust,
      [
        [s * 0.153, 0.262, 0.529],
        [s * 0.238, 0.317, 0.48],
        [s * 0.372, 0.303, 0.427],
      ],
      [0.014, 0.036, 0.016],
    );
  }
  ball(h, skin, 0, 0, 0, 0.723, 0.616, 0.621);
  jewel(h, honey, 0, 0.294, 0.544, 0.072, 0.113, 0.044);
  for (const s of sides) {
    ball(body, skin, 0.416 * s, 0.27, 0.053, 0.239, 0.249, 0.286);
    ball(body, rust, 0.421 * s, 0.175, 0.281, 0.251, 0.148, 0.266);
    for (const i of [-1, 0, 1]) jewel(body, ivory, s * 0.417 + i * 0.115, 0.159, 0.497, 0.062, 0.071, 0.093);
    const arm = joint(body, s * 0.376, 0.931, 0.158);
    ball(arm, skin, s * 0.071, -0.167, 0.038, 0.144, 0.243, 0.143, s * 0.324);
    ball(arm, skin, s * 0.093, -0.313, 0.133, 0.146, 0.14, 0.164);
    moves.push((t, a) => {
      arm.rotation.x = -0.219 - 0.817 * a + 0.138 * Math.cos(2 * t + s);
    });
    plateFin(s);
    sweep(
      h,
      ivory,
      [
        [s * 0.341, 0.374, -0.13],
        [s * 0.498, 0.551, -0.213],
        [s * 0.549, 0.868, -0.325],
      ],
      [0.141, 0.109, 0.004],
    );
    eye(h, s, 0.308, 0.044, 0.519, 0.155, glint, 0.174, true);
    ball(h, 0xfc9093, s * 0.432, -0.14, 0.49, 0.112, 0.048, 0.042);
  }
  function plateFin(s: number) {
    for (let i = 0; i < 3; i++)
      sweep(
        h,
        i === 1 ? honey : rust,
        [
          [s * 0.478, 0.041, -0.079],
          [s * 0.724, 0.169 - i * 0.145, -0.134],
          [s * (0.96 - 0.043 * i), 0.384 - i * 0.355, -0.242],
        ],
        [0.143, 0.088, 0.002],
      );
  }
  for (let i = 0; i < 3; i++)
    jewel(h, honey, (i - 1) * 0.115, 0.496, 0, 0.111, i === 1 ? 0.274 : 0.176, 0.162);
  const jaw = joint(h, 0, -0.298, 0.462);
  ball(jaw, honey, 0, -0.078, 0.066, 0.325, 0.176, 0.282);
  ball(jaw, black, 0, 0.008, 0.151, 0.296, 0.116, 0.236);
  ball(jaw, ruby, 0, -0.043, 0.296, 0.169, 0.037, 0.111);
  ball(h, 0xff734c, 0, -0.155, 0.624, 0.379, 0.193, 0.249);
  for (const s of sides) {
    ball(h, rust, s * 0.122, -0.109, 0.854, 0.039, 0.049, 0.037);
    jewel(h, ivory, s * 0.211, -0.306, 0.78, 0.047, 0.106, 0.052);
  }
  moves.push((t, a) => {
    h.rotation.y = 0.176 * Math.sin(t * 1.83);
    h.rotation.z = 0.073 * Math.cos(t * 2.61);
    jaw.rotation.x = 0.234 + 0.092 * Math.sin(2.14 * t) + a * 0.881;
    tail.rotation.y = 0.252 * Math.sin(t * 2.46);
  });
}

function gargoyle(body: Node, k: Kit) {
  const { joint, block, jewel, eye, sweep, wings, emblem, moves } = k;
  const stone = 0x75819a,
    moss = 0x6a924d,
    amber = 0xff9a13;
  block(body, slate, 0, 0.144, 0, 0.881, 0.169, 0.674);
  block(body, stone, 0, 0.216, 0, 0.856, 0.121, 0.632);
  block(body, stone, 0, 1.005, -0.112, 0.537, 0.731, 0.463);
  const w = joint(body, 0, 1.094, -0.331);
  wings(w, "stone", slate, stone);
  const h = joint(body, 0, 1.608, 0.23);
  block(h, stone, 0, 0, 0, 0.588, 0.492, 0.462);
  for (const s of sides) {
    block(body, slate, s * 0.465, 0.628, -0.149, 0.258, 0.369, 0.267);
    block(body, stone, s * 0.368, 0.986, 0.116, 0.217, 0.561, 0.23, -s * 0.148);
    block(body, stone, s * 0.254, 0.638, 0.273, 0.166, 0.355, 0.173);
    block(body, slate, s * 0.254, 0.39, 0.439, 0.177, 0.143, 0.21);
    for (let i = -1; i < 2; i++) jewel(body, ivory, s * 0.254 + i * 0.119, 0.344, 0.592, 0.049, 0.069, 0.141);
    block(body, moss, s * 0.653, 0.288, -0.187, 0.125, 0.065, 0.156);
    sweep(
      h,
      slate,
      [
        [s * 0.283, 0.213, 0],
        [s * 0.504, 0.435, -0.083],
        [s * 0.484, 0.665, -0.208],
        [s * 0.311, 0.78, -0.309],
      ],
      [0.178, 0.138, 0.076, 0.004],
      false,
      true,
    );
    jewel(h, stone, s * 0.601, 0.17, -0.039, 0.133, 0.368, 0.112, -s * 0.97);
    eye(h, s, 0.228, 0.041, 0.387, 0.14, amber, 0.29);
    block(h, slate, s * 0.215, 0.182, 0.386, 0.263, 0.078, 0.136, s * 0.311);
    block(h, stone, s * 0.311, -0.144, 0.263, 0.176, 0.119, 0.175);
  }
  block(h, slate, 0, -0.303, 0.366, 0.32, 0.184, 0.207);
  block(h, black, 0, -0.269, 0.462, 0.263, 0.093, 0.152);
  block(h, stone, 0, -0.137, 0.421, 0.226, 0.132, 0.141);
  for (const s of sides) {
    jewel(h, ivory, s * 0.211, -0.228, 0.536, 0.056, 0.171, 0.064, s * 0.183);
    jewel(h, black, s * 0.051, -0.106, 0.546, 0.031, 0.052, 0.023);
    block(body, stone, s * 0.212, 1.214, 0.218, 0.261, 0.136, 0.121, -s * 0.212);
    sweep(
      body,
      slate,
      [
        [s * 0.226, 0.89, 0.363],
        [s * 0.086, 0.87, 0.367],
        [0, 0.798, 0.349],
      ],
      [0.032, 0.029, 0.004],
    );
  }
  emblem(body, amber, 0, 1.005, 0.376, 0.141);
  moves.push((t, a) => {
    h.position.y = 1.608 + 0.039 * Math.sin(t * 2) - 0.151 * a;
    h.position.z = 0.23 + 0.446 * a;
    h.rotation.x = 0.182 * Math.sin(2 * t);
  });
}

function guardian(body: Node, k: Kit) {
  const { joint, block, jewel, eye, sweep, hoop, ball, plate, emblem, moves } = k;
  const dark = 0x12515a,
    jade = 0x21989b,
    bright = 0x9afada;
  block(body, dark, 0, 0.887, 0, 0.677, 0.619, 0.419);
  for (let i = 0; i < 3; i++)
    block(body, i === 1 ? gold : jade, 0, 0.703 + 0.184 * i, 0.08, 0.589 + i * 0.062, 0.156, 0.396);
  const sun = joint(body, 0, 1.529, -0.357);
  hoop(sun, gold, 0, 0, 0, 0.75, 0.058);
  for (let i = 0; i < 16; i++) {
    const a = (i * pi) / 8;
    jewel(
      sun,
      i % 2 ? gold : teal,
      0.83 * Math.cos(a),
      0.83 * Math.sin(a),
      0,
      0.071,
      i % 2 ? 0.162 : 0.101,
      0.065,
      a + pi / 2,
      i % 2 === 0,
    );
  }
  const h = joint(body, 0, 1.619, 0.138);
  block(h, jade, 0, 0, 0, 0.514, 0.461, 0.372);
  plate(
    h,
    dark,
    [
      [-0.461, 0.144],
      [-0.387, -0.284],
      [0, -0.468],
      [0.387, -0.284],
      [0.461, 0.144],
      [0, 0.351],
    ],
    0.276,
  );
  plate(
    h,
    gold,
    [
      [-0.461, 0.196],
      [-0.454, 0.311],
      [0, 0.486],
      [0.454, 0.311],
      [0.461, 0.196],
      [0, 0.089],
    ],
    0.311,
  );
  emblem(h, teal, 0, 0.254, 0.394, 0.128);
  for (const s of sides) {
    block(body, dark, s * 0.284, 0.314, 0, 0.245, 0.282, 0.248);
    block(body, gold, s * 0.31, 0.216, 0, 0.272, 0.107, 0.296);
    block(body, jade, s * 0.31, 0.119, 0.061, 0.293, 0.159, 0.312);
    eye(h, s, 0.198, 0.017, 0.357, 0.141, teal, 0.234);
    jewel(h, gold, s * 0.294, -0.207, 0.371, 0.056, 0.177, 0.062, -s * 0.24);
    sweep(
      h,
      gold,
      [
        [s * 0.404, -0.036, 0.079],
        [s * 0.595, 0.193, 0.029],
        [s * 0.624, 0.486, -0.025],
      ],
      [0.129, 0.105, 0.004],
      false,
      true,
    );
    block(body, gold, s * 0.696, 1.236, 0.005, 0.376, 0.269, 0.382);
    block(body, jade, s * 0.696, 1.278, 0.033, 0.323, 0.268, 0.354);
    jewel(body, bright, s * 0.733, 1.46, 0.101, 0.135, 0.359, 0.136, -s * 0.424, true);
    const fist = joint(body, s * 0.873, 0.694, 0.16);
    block(fist, dark, 0, 0, 0, 0.365, 0.387, 0.37);
    block(fist, gold, 0, 0.184, 0, 0.379, 0.118, 0.38);
    block(fist, jade, 0, 0.003, 0.039, 0.345, 0.179, 0.363);
    for (let i = -1; i <= 1; i++) block(fist, jade, i * 0.165, -0.195, 0.217, 0.105, 0.136, 0.142);
    jewel(fist, teal, 0, 0.059, 0.38, 0.071, 0.098, 0.057, 0, true);
    moves.push((t, a) => {
      fist.position.y = 0.715 + 0.083 * Math.sin(t * 2 + s) + a * 0.117;
      fist.position.z = 0.161 + 0.579 * a;
      fist.rotation.z = -s * 0.141;
    });
  }
  block(h, gold, 0, -0.104, 0.421, 0.091, 0.126, 0.084);
  block(h, jade, 0, -0.268, 0.412, 0.169, 0.068, 0.061);
  hoop(body, gold, 0, 1.024, 0.447, 0.252, 0.048);
  ball(body, dark, 0, 1.024, 0.454, 0.252, 0.252, 0.109);
  emblem(body, teal, 0, 1.024, 0.54, 0.163);
  moves.push((t, a) => {
    sun.rotation.z = t * 0.239;
    h.position.y = 1.619 + 0.046 * Math.sin(t * 2);
    sun.scale.setScalar(1 + 0.168 * a);
  });
}
function mage(body: Node, k: Kit) {
  const { joint, robe, ball, sweep, eye, hoop, jewel, emblem, moves } = k;
  const grape = 0x7542c8,
    blue = 0x453f95,
    flame = 0xff6de8;
  const cloak = joint(body, 0, 0.074, 0);
  robe(cloak, blue, gold, 0.59, 1.115, 0.034);
  for (const s of sides) {
    sweep(
      cloak,
      grape,
      [
        [s * 0.213, 1.012, 0.052],
        [s * 0.334, 0.604, 0.144],
        [s * 0.473, 0.089, 0.236],
      ],
      [0.155, 0.168, 0.184],
    );
    sweep(
      cloak,
      gold,
      [
        [s * 0.08, 0.737, 0.286],
        [s * 0.162, 0.515, 0.316],
        [s * 0.256, 0.041, 0.413],
      ],
      0.032,
    );
    ball(body, grape, s * 0.369, 0.891, 0.042, 0.198, 0.314, 0.198, s * 0.88);
    ball(body, black, s * 0.581, 0.824, 0.145, 0.147, 0.133, 0.134);
    jewel(body, glint, s * 0.601, 0.824, 0.273, 0.061, 0.079, 0.049);
  }
  ball(body, black, 0, 1.248, 0.025, 0.416, 0.397, 0.353);
  for (const s of sides) {
    eye(body, s, 0.148, 1.206, 0.329, 0.105, flame, 0.04, true);
    for (let i = 0; i < 2; i++)
      jewel(
        cloak,
        gold,
        s * (0.097 + i * 0.203),
        0.224 + i * 0.144,
        0.419 - i * 0.103,
        0.033,
        0.069,
        0.042,
        s * 0.207,
      );
  }
  const hat = joint(body, 0, 1.479, 0.029);
  ball(hat, gold, 0, -0.014, 0, 0.819, 0.087, 0.684);
  ball(hat, grape, 0, 0.028, 0, 0.834, 0.091, 0.699);
  sweep(
    hat,
    grape,
    [
      [0, 0.027, 0],
      [0, 0.362, 0],
      [-0.121, 0.661, -0.031],
      [-0.341, 0.826, -0.091],
      [-0.666, 0.731, -0.144],
    ],
    [0.464, 0.299, 0.181, 0.104, 0.003],
  );
  hoop(hat, gold, 0, 0.212, 0, 0.381, 0.038, true);
  emblem(hat, flame, 0, 0.198, 0.413, 0.114);
  jewel(hat, gold, -0.668, 0.606, -0.141, 0.075, 0.142, 0.069);
  jewel(hat, gold, -0.09, 0.429, 0.231, 0.051, 0.091, 0.032);
  jewel(hat, glint, -0.168, 0.591, 0.164, 0.031, 0.059, 0.022, 0, true);
  for (const s of sides) {
    sweep(
      hat,
      ivory,
      [
        [s * 0.495, 0.064, 0],
        [s * 0.645, 0.232, 0],
        [s * 0.613, 0.516, -0.094],
      ],
      [0.094, 0.067, 0.001],
    );
  }
  emblem(body, flame, 0, 0.82, 0.369, 0.147);
  const orb = joint(body, -0.729, 0.905, 0.27);
  ball(orb, flame, 0, 0, 0, 0.156, 0.156, 0.156, 0, true);
  hoop(orb, glint, 0, 0, 0, 0.225, 0.019, false, true);
  const staff = joint(body, 0.659, 0.862, 0.245);
  sweep(
    staff,
    bronze,
    [
      [0, -0.776, 0],
      [0, 0.479, 0],
      [0.144, 0.658, -0.039],
    ],
    0.052,
    false,
    true,
  );
  hoop(staff, gold, 0.132, 0.718, 0, 0.218, 0.044);
  for (const s of sides) jewel(staff, gold, 0.137 + s * 0.198, 0.895, 0.019, 0.069, 0.209, 0.063, -s * 0.411);
  jewel(staff, flame, 0.131, 0.719, 0.013, 0.124, 0.201, 0.124, 0, true);
  moves.push((t, a) => {
    cloak.rotation.y = 0.131 * Math.sin(2 * t);
    hat.rotation.z = -0.103 + 0.09 * Math.sin(2 * t);
    staff.rotation.z = -0.133 + 0.137 * Math.cos(t * 2) + a * 0.396;
    orb.rotation.y = t * 1.8;
    orb.position.y = 1.082 + 0.101 * Math.sin(t * 2);
    orb.scale.setScalar(0.795 + 0.14 * Math.sin(t * 3) + a * 0.514);
    body.position.y = 0.074 * Math.sin(2 * t);
  });
}

function skeleton(body: Node, k: Kit) {
  const { joint, ball, sweep, block, eye, wings, jewel, moves } = k;
  const lime = 0xa4ff42;
  const wing = joint(body, 0, 1.033, -0.312);
  wings(wing, "bone", lime, ivory);
  sweep(
    body,
    boneShade,
    [
      [0.836, 0.236, -0.946],
      [0.346, 0.147, -0.751],
      [0, 0.426, -0.419],
      [0, 1.017, -0.189],
      [0, 1.632, 0.122],
    ],
    [0.031, 0.049, 0.098, 0.117, 0.081],
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.267;
    const x = 0.9 * Math.sin(a),
      z = -0.417 - 0.485 * Math.sin(a * 0.75);
    block(
      body,
      ivory,
      x,
      0.312 - 0.155 * Math.sin(a * 2),
      z,
      0.162 - i * 0.013,
      0.131 - i * 0.009,
      0.113 - i * 0.009,
    );
    jewel(body, ivory, x, 0.473 - 0.15 * Math.sin(a * 2), z, 0.049, 0.185 - i * 0.014, 0.063, -0.252);
  }
  ball(body, 0x315853, 0, 0.893, -0.051, 0.316, 0.39, 0.324);
  for (let i = 0; i < 5; i++) {
    const y = 0.664 + i * 0.19,
      z = -0.297 + i * 0.096;
    block(body, ivory, 0, y, z, 0.181, 0.09, 0.198);
    if (i === 4) continue;
    const r = 0.316 + 0.118 * Math.sin(i * 0.891);
    for (const s of sides) {
      sweep(
        body,
        ivory,
        [
          [0, y, z],
          [s * r * 0.93, y + 0.025, z + 0.133],
          [s * r, y - 0.104, 0.145],
          [s * 0.095, y - 0.184, 0.34],
        ],
        [0.092, 0.087, 0.043, 0.011],
      );
    }
  }
  jewel(body, lime, 0, 0.929, 0.293, 0.09, 0.219, 0.088, 0, true);
  for (const s of sides) {
    const x = s * 0.454;
    ball(body, boneShade, x, 0.465, -0.173, 0.134);
    sweep(
      body,
      ivory,
      [
        [s * 0.293, 0.699, -0.197],
        [x, 0.47, -0.195],
        [x, 0.201, 0.156],
      ],
      [0.082, 0.113, 0.072],
      false,
      true,
    );
    block(body, ivory, x, 0.173, 0.184, 0.154, 0.098, 0.131);
    for (let i = -1; i <= 1; i++)
      sweep(
        body,
        ivory,
        [
          [x + i * 0.069, 0.197, 0.189],
          [x + i * 0.101, 0.175, 0.326],
          [x + i * 0.127, 0.076, 0.426],
        ],
        [0.05, 0.043, 0.002],
      );
  }
  const h = joint(body, 0, 1.672, 0.292);
  block(h, ivory, 0, 0, 0, 0.487, 0.427, 0.406);
  for (const s of sides) {
    sweep(
      h,
      ivory,
      [
        [s * 0.285, 0.187, -0.014],
        [s * 0.471, 0.331, -0.216],
        [s * 0.543, 0.668, -0.479],
      ],
      [0.141, 0.083, 0.002],
      false,
      true,
    );
    sweep(
      h,
      boneShade,
      [
        [s * 0.329, -0.091, 0],
        [s * 0.538, -0.044, -0.191],
        [s * 0.774, 0.166, -0.371],
      ],
      [0.127, 0.078, 0.002],
      false,
      true,
    );
    eye(h, s, 0.221, 0.029, 0.362, 0.136, lime, 0.339);
    block(h, ivory, s * 0.241, 0.179, 0.347, 0.21, 0.061, 0.106, s * 0.339);
    block(h, boneShade, s * 0.282, -0.137, 0.216, 0.15, 0.077, 0.186, -s * 0.38);
  }
  block(h, ivory, 0, -0.131, 0.459, 0.241, 0.157, 0.422);
  block(h, black, 0, -0.218, 0.48, 0.163, 0.063, 0.319);
  jewel(h, boneShade, 0, 0.204, 0.371, 0.052, 0.119, 0.048);
  for (const s of sides) {
    sweep(
      h,
      boneShade,
      [
        [s * 0.285, 0.145, 0.287],
        [s * 0.406, 0.27, 0.109],
        [s * 0.459, 0.26, -0.054],
      ],
      [0.035, 0.027, 0.003],
    );
  }
  const jaw = joint(h, 0, -0.194, 0.188);
  block(jaw, boneShade, 0, -0.108, 0.288, 0.205, 0.095, 0.401);
  for (const s of sides) {
    jewel(h, black, s * 0.073, -0.087, 0.813, 0.039, 0.06, 0.047);
    for (let j = 0; j < 4; j++) {
      jewel(h, ivory, s * 0.138, -0.233, 0.316 + j * 0.132, 0.052, 0.082 + 0.069 * (j % 2), 0.05);
      jewel(jaw, ivory, s * 0.131, -0.055, 0.186 + j * 0.121, 0.05, 0.084, 0.047);
    }
  }
  moves.push((t, a) => {
    h.rotation.y = 0.175 * Math.sin(1.751 * t);
    h.position.z = 0.292 + 0.488 * a;
    jaw.rotation.x = 0.21 + 0.15 * Math.sin(3 * t) + 0.6 * a;
  });
}

function hydra(body: Node, k: Kit) {
  const { joint, ball, sweep, jewel, eye, hoop, emblem, crown, plate, moves } = k;
  const scales = 0x5641a3,
    blue = 0x2f2266,
    belly = 0xe4a955,
    fin = 0xe53b84;
  const halo = joint(body, 0, 1.53, -0.669);
  hoop(halo, gold, 0, 0, 0, 1.098, 0.025);
  for (let i = 0; i < 18; i++) {
    const a = (i * pi) / 9;
    jewel(
      halo,
      i % 2 ? ruby : glint,
      1.125 * Math.cos(a),
      1.125 * Math.sin(a),
      0,
      0.049,
      0.132,
      0.053,
      a + pi * 0.5,
      true,
    );
  }
  ball(body, scales, 0, 0.589, 0, 0.692, 0.529, 0.599);
  for (const s of sides) {
    sweep(
      body,
      scales,
      [
        [0, 0.448, -0.23],
        [s * 0.638, 0.341, -0.492],
        [s * 0.959, 0.267, -0.082],
        [s * 0.749, 0.273, 0.481],
        [s * 0.227, 0.269, 0.551],
      ],
      [0.354, 0.297, 0.251, 0.219, 0.113],
    );
    for (let i = 0; i < 4; i++) {
      const a = i * 0.484;
      jewel(
        body,
        gold,
        s * (0.339 + 0.561 * Math.sin(a)),
        0.364,
        0.698 - 0.532 * (1 - Math.cos(a)),
        0.074,
        0.151,
        0.079,
        s * 0.312,
      );
    }
    sweep(
      body,
      belly,
      [
        [0, 0.559, 0.586],
        [s * 0.346, 0.69, 0.461],
        [s * 0.601, 0.856, 0.158],
      ],
      0.058,
    );
  }
  emblem(body, ruby, 0, 0.55, 0.637, 0.171);
  for (const i of [-1, 1, 0]) {
    const center = i === 0;
    const neck = joint(body, i * 0.246, 0.481, 0);
    const control: Vec[] = center
      ? [
          [0, 0, 0.056],
          [-0.07, 0.387, 0.127],
          [0.084, 0.982, 0.036],
          [0, 1.488, 0.097],
        ]
      : [
          [0, 0, 0.025],
          [i * 0.311, 0.211, -0.116],
          [i * 0.784, 0.485, -0.191],
          [i * 0.774, 0.919, -0.126],
          [i * 0.665, 1.157, 0.015],
        ];
    sweep(neck, scales, control, center ? [0.29, 0.287, 0.235, 0.209] : [0.253, 0.222, 0.196, 0.161, 0.154]);
    sweep(
      neck,
      belly,
      control.map(([x, y, z], j) => [x, y, z + (center ? 0.156 : 0.135) - 0.012 * j]),
      center ? [0.173, 0.158, 0.146, 0.117] : [0.144, 0.134, 0.105, 0.088, 0.073],
    );
    const tip = control[control.length - 1];
    const head = joint(neck, ...tip);
    const path = new T.CatmullRomCurve3(control.map((v) => new T.Vector3(...v)));
    for (let j = 0; j < 4; j++) {
      const a = (j + 1) / 6;
      const at = path.getPoint(a + 0.093);
      if (center) {
        for (const s of sides)
          jewel(neck, blue, at.x + s * 0.207, at.y, at.z + 0.092, 0.071, 0.116, 0.067, -s * 0.308);
      } else jewel(neck, gold, at.x + i * 0.173, at.y, at.z, 0.061, 0.097, 0.049, -i * 0.315);
    }
    head.scale.setScalar(center ? 1 : 0.744);
    ball(head, scales, 0, 0.061, 0, 0.458, 0.406, 0.419);
    const fins = joint(head, 0, 0.047, -0.137);
    for (const s of sides) {
      const x = s * 0.226;
      plate(
        fins,
        fin,
        [
          [s * 0.29, 0.244],
          [s * 0.742, 0.474],
          [s * 0.638, 0.161],
          [s * 0.807, 0.071],
          [s * 0.538, -0.033],
          [s * 0.647, -0.271],
          [s * 0.244, -0.178],
        ],
        0,
      );
      for (let j = 0; j < 3; j++)
        sweep(
          fins,
          gold,
          [
            [s * 0.325, 0.084, 0.042],
            [s * (0.752 - 0.038 * j), 0.463 - j * 0.362, 0.101],
          ],
          [0.047, 0.003],
          false,
          true,
        );
      sweep(
        head,
        gold,
        [
          [x, 0.294, -0.174],
          [s * 0.398, 0.483, -0.264],
          [s * 0.455, 0.718, -0.403],
        ],
        [0.126, 0.075, 0.001],
      );
      eye(head, s, 0.197, 0.105, 0.346, 0.126, center ? ruby : teal, 0.289);
      sweep(
        head,
        blue,
        [
          [s * 0.058, 0.175, 0.416],
          [x, 0.254, 0.329],
          [s * 0.478, 0.363, 0.159],
        ],
        [0.046, 0.077, 0.001],
      );
    }
    jewel(head, glint, 0, 0.286, 0.363, 0.043, 0.117, 0.052, 0, true);
    for (const s of sides) {
      jewel(head, gold, s * 0.314, -0.053, 0.274, 0.068, 0.132, 0.083, s * 1.187);
      jewel(head, gold, s * 0.402, -0.051, 0.151, 0.047, 0.104, 0.079, s * 1.175);
    }
    if (center) crown(head, 0.251, 0.377, ruby);
    else jewel(head, ruby, 0, 0.463, 0, 0.104, 0.192, 0.162);
    ball(head, blue, 0, -0.065, 0.401, 0.282, 0.153, 0.268);
    const jaw = joint(head, 0, -0.114, 0.204);
    ball(jaw, belly, 0, -0.091, 0.182, 0.251, 0.113, 0.238);
    ball(jaw, 0x561237, 0, -0.033, 0.21, 0.234, 0.066, 0.214);
    ball(jaw, fin, 0, -0.032, 0.29, 0.166, 0.058, 0.121);
    for (const s of sides) {
      ball(head, black, s * 0.103, -0.025, 0.647, 0.036, 0.048, 0.03);
      jewel(head, ivory, s * 0.172, -0.172, 0.535, 0.047, 0.116, 0.041);
    }
    const breath = joint(jaw, 0, 0.041, 0.34);
    const glow = center ? ruby : teal;
    ball(breath, glow, 0, 0, 0.086, 0.153, 0.136, 0.169, 0, true);
    ball(breath, snow, 0, 0.017, 0.182, 0.11, 0.089, 0.126, 0, true);
    moves.push((t, a, phase) => {
      const intensity = center ? a : a * (i === -1 ? 0.6 : 0.82);
      const wave = t * (1.72 + 0.191 * phase) + i * 1.67;
      neck.rotation.z = 0.068 * Math.sin(wave) + (center ? 0 : i * (0.042 - 0.029 * phase));
      neck.rotation.x = 0.052 * Math.cos(wave) + 0.296 * intensity;
      head.rotation.y = i * 0.197 + 0.156 * Math.cos(wave);
      head.rotation.x = -0.127 * intensity;
      jaw.rotation.x = 0.163 + 0.092 * Math.sin(wave * 2) + 0.066 * phase + intensity * 0.679;
      fins.scale.setScalar(0.669 + 0.126 * phase + 0.121 * intensity);
      breath.scale.setScalar(0.005 + (phase - 1) * 0.084 + intensity * 0.932);
    });
  }
  moves.push((t, a, phase) => {
    halo.rotation.z = t * 0.17 * phase;
    halo.scale.setScalar(0.583 + 0.158 * phase + 0.103 * a);
  });
}

/** Dark forest (24–29) and temple (30–35) miniatures. */
export function abyss(id: number, low = false) {
  const kit = workshop(low),
    root = new T.Group(),
    frame = kit.joint(root, 0, 0, 0),
    body = kit.joint(frame, 0, 0, 0);
  switch (id) {
    case 24:
    case 25:
      spirits(id, body, kit);
      break;
    case 26:
      wolf(body, kit);
      break;
    case 27:
      widow(body, kit);
      break;
    case 28:
      knight(body, kit);
      break;
    case 29:
      king(body, kit);
      break;
    case 30:
      hatchling(body, kit);
      break;
    case 31:
      gargoyle(body, kit);
      break;
    case 32:
      guardian(body, kit);
      break;
    case 33:
      mage(body, kit);
      break;
    case 34:
      skeleton(body, kit);
      break;
    case 35:
      hydra(body, kit);
      break;
    default:
      throw new RangeError("Missing temple or dark forest creature");
  }
  kit.finish();
  const animate = (t: number, attack = 0, phase = 1) => {
    const pulse = 0.017 * Math.sin(2.79 * t + id);
    body.scale.set(1 - pulse * 0.45, 1 + pulse - 0.061 * attack, 1 + attack * 0.066);
    body.position.z = attack * 0.171;
    body.rotation.x = 0.114 * attack;
    for (const m of kit.moves) m(t, attack, phase);
  };
  animate(0);
  const bounds = new T.Box3().setFromObject(body, true),
    size = bounds.getSize(new T.Vector3());
  const boss = id === 29 || id === 35;
  const scale = Math.min((boss ? 2.221 : 2.092) / size.y, (boss ? 2.9 : 2.717) / size.x);
  frame.scale.setScalar(scale);
  frame.position.y =
    (id === 24 || id === 25 || id === 29 || id === 33 ? 0.125 : 0.036) - bounds.min.y * scale;
  return { root, animate };
}

import * as T from "three";

type V = [number, number, number];
type Joint = T.Object3D;
type Animation = (time: number, hit: number, phase: number) => void;
const { cos, sin, PI } = Math;
const black = 0x180f26,
  white = 0xfff6d7,
  orange = 0xff690c,
  sun = 0xffcc30,
  coal = 0x35293e,
  ruby = 0xf43234,
  smoke = 0x544059,
  gold = 0xffbe39,
  jade = 0x1cf7d6,
  blue = 0x1370ae,
  ink = 0x202048;
const sides = [-1, 1];

/** Separate rigs for the volcanic caverns and sunken desert kingdom. */
export function dunes(id: number, low = false) {
  const root = new T.Group();
  const actions: Animation[] = [];
  const paints = new Map<number, T.MeshPhongMaterial>();
  const sphere = new T.SphereGeometry(1, low ? 10 : 18, low ? 7 : 12);
  const stone = new T.DodecahedronGeometry(1);
  const gem = new T.OctahedronGeometry(1);
  const vec = (p: V) => new T.Vector3(...p);

  function group(parent: Joint, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  const rig = group(root);
  const body = group(rig);

  function mesh(parent: Joint, geo: T.BufferGeometry, color: number, p: V, size: V) {
    let mat = paints.get(color);
    if (!mat) {
      const bright = [sun, jade, orange, ruby, white].includes(color);
      mat = new T.MeshPhongMaterial({
        color,
        emissive: color,
        emissiveIntensity: bright ? 0.48 : 0.085,
        shininess: color === gold ? 64 : 28,
        specular: color === gold ? 0x88623a : 0x252029,
      });
      paints.set(color, mat);
    }
    const obj = new T.Mesh(geo, mat);
    obj.position.set(...p);
    obj.scale.set(...size);
    parent.add(obj);
    return obj;
  }
  function oval(
    parent: Joint,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    tilt = 0,
  ) {
    const obj = mesh(parent, sphere, color, [x, y, z], [w, h, d]);
    obj.rotation.z = tilt;
    return obj;
  }
  function rock(
    parent: Joint,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    tilt = 0,
  ) {
    const obj = mesh(parent, stone, color, [x, y, z], [w, h, d]);
    obj.rotation.set(0.18, 0.33, tilt);
    return obj;
  }
  function jewel(parent: Joint, color: number, x: number, y: number, z: number, w: number, h = w, d = w) {
    return mesh(parent, gem, color, [x, y, z], [w, h, d]);
  }
  // Radius samples follow the curved spine of horns, whiskers, bandages and tails.
  function sweep(parent: Joint, color: number, path: V[], r: number[], flat = 1) {
    const curve = new T.CatmullRomCurve3(path.map(vec));
    const n = path.length === 2 ? 1 : (path.length - 1) * (low ? 3 : 5),
      m = low ? 6 : 10;
    const frames = curve.computeFrenetFrames(n, false);
    const pts: number[] = [],
      idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * (r.length - 1),
        k = Math.min(Math.floor(u), r.length - 2);
      const radius = r[k] + (u - k) * (r[k + 1] - r[k]);
      const center = curve.getPointAt(i / n);
      for (let j = 0; j < m; j++) {
        const a = (j * PI * 2) / m;
        const p = center
          .clone()
          .addScaledVector(frames.normals[i], radius * cos(a))
          .addScaledVector(frames.binormals[i], radius * sin(a) * flat);
        pts.push(p.x, p.y, p.z);
        if (i) {
          const b = i * m + j,
            c = i * m + ((j + 1) % m);
          idx.push(b - m, c - m, b, b, c - m, c);
        }
      }
    }
    for (let j = 1; j < m - 1; j++) {
      idx.push(0, j + 1, j, n * m, n * m + j, n * m + j + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return mesh(parent, geo, color, [0, 0, 0], [1, 1, 1]);
  }
  function tooth(parent: Joint, col: number, from: V, to: V, r: number) {
    return sweep(parent, col, [from, to], [r, 0.002]);
  }
  function hoop(
    parent: Joint,
    col: number,
    x: number,
    y: number,
    z: number,
    r: number,
    w: number,
    horizontal = false,
  ) {
    const obj = mesh(
      parent,
      new T.TorusGeometry(r, w, low ? 5 : 8, low ? 14 : 24),
      col,
      [x, y, z],
      [1, 1, 1],
    );
    if (horizontal) obj.rotation.x = PI / 2;
    return obj;
  }
  function eye(parent: Joint, x: number, y: number, z: number, size: number, iris: number, slant = 0) {
    const e = group(parent, x, y, z);
    e.scale.setScalar(size);
    e.rotation.z = slant;
    oval(e, black, 0, 0, 0, 1, 1.16, 0.65);
    oval(e, iris, 0, 0.012, 0.25, 0.85, 0.96, 0.55);
    oval(e, black, 0.025, 0.02, 0.52, 0.43, 0.76, 0.34);
    oval(e, white, -0.225, 0.42, 0.818, 0.225);
    return e;
  }
  function flame(parent: Joint, x: number, y: number, z: number, sz: number, tilt = 0) {
    const f = group(parent, x, y, z);
    const stroke = (c: number, w: number, d: number) =>
      sweep(
        f,
        c,
        [
          [0, 0, d],
          [0.1 * w, 0.37 * w, d],
          [-0.04 * w, 0.74 * w, d],
          [0.12 * w, 1.1 * w, d],
        ],
        [0.14 * w, 0.3 * w, 0.146 * w, 0.001],
      );
    stroke(orange, 1, 0);
    stroke(sun, 0.72, 0.15);
    stroke(white, 0.45, 0.253);
    actions.push((t, a) => {
      f.rotation.z = tilt + 0.06 * sin(5 * t + z * 4);
      f.scale.set(sz, sz * (1 + 0.055 * sin(t * 7 + x * 5) + 0.17 * a), sz);
    });
  }
  function headBob(g: T.Group, rate = 2) {
    const y = g.position.y,
      z = g.position.z;
    actions.push((t, a) => {
      g.rotation.x = 0.042 * sin(rate * t) + 0.22 * a;
      g.rotation.z = 0.046 * sin(t * 1.6);
      g.position.z = z + 0.24 * a;
      g.position.y = y + 0.027 * sin(t * 2.45) - 0.075 * a;
    });
  }
  function hover(height: number, rate = 2.6) {
    actions.push((t, a) => {
      body.position.y = height + 0.082 * sin(rate * t) - a * 0.12;
      body.rotation.x = 0.22 * a;
    });
  }
  function skitter(
    parent: Joint,
    color: number,
    joint: number,
    z: number,
    side: number,
    row: number,
    length: number,
  ) {
    const leg = group(parent, side * 0.34, 0.54, z);
    const elbow: V = [side * length, 0.033, row * 0.11],
      toe: V = [side * (length + 0.18), -0.53, row * 0.27];
    sweep(leg, color, [[0, 0, 0], elbow], [0.092, 0.07]);
    oval(leg, joint, ...elbow, 0.092);
    sweep(leg, color, [elbow, [side * (length + 0.17), -0.23, row * 0.19], toe], [0.087, 0.071, 0.006]);
    actions.push((t, a) => {
      leg.rotation.x = 0.1 * sin(t * 4 + row * 3 + side) + a * row * 0.25;
    });
  }

  if (id === 12) {
    // Frilled lava newt with splayed toes and a curled, swaying tail.
    const tail = group(body, 0, 0.48, -0.41);
    sweep(
      tail,
      0xfb5533,
      [
        [0, 0, 0],
        [-0.48, -0.18, -0.41],
        [-1, 0.08, -0.49],
        [-1.08, 0.55, -0.22],
      ],
      [0.33, 0.26, 0.13, 0.04],
    );
    flame(tail, -1.08, 0.48, -0.21, 0.42, 0.21);
    actions.push((t) => {
      tail.rotation.y = 0.21 * sin(2 * t);
    });
    oval(body, 0xf04434, 0, 0.568, -0.066, 0.554, 0.56, 0.72);
    oval(body, 0xffc876, 0, 0.446, 0.322, 0.416, 0.432, 0.36);
    const head = group(body, 0, 1.215, 0.32);
    headBob(head, 2.7);
    oval(head, 0xfb5836, 0, 0, 0, 0.758, 0.55, 0.618);
    oval(head, 0xffc876, 0, -0.18, 0.112, 0.717, 0.36, 0.553);
    for (const s of sides) {
      oval(body, 0xcc2b33, s * 0.44, 0.284, -0.34, 0.304, 0.268, 0.318);
      for (const k of [-1, 1]) {
        const z = k * 0.42;
        oval(body, 0xfc553a, s * 0.481, 0.24, z, 0.16, 0.29, 0.19, s * 0.17);
        for (let j = -1; j <= 1; j++) {
          oval(body, 0xffa338, s * 0.51 + j * 0.11, 0.069, z + 0.094, 0.074, 0.066, 0.15, -0.12 * j);
        }
      }
      for (let i = -1; i <= 1; i++) {
        const g = group(head, s * 0.62, 0.05 + i * 0.13, -0.074);
        sweep(
          g,
          0xbc1d43,
          [
            [0, 0, 0],
            [s * 0.244, 0.08, 0],
            [s * 0.476, 0.235, 0],
          ],
          [0.087, 0.132, 0.01],
        );
        sweep(
          g,
          orange,
          [
            [0, 0, 0.05],
            [s * 0.276, 0.102, 0.054],
            [s * 0.51, 0.256, 0],
          ],
          [0.054, 0.09, 0.003],
        );
        actions.push((t, a) => {
          g.rotation.z = s * (i * 0.57 + 0.065 * sin(t * 3 + i) - 0.21 * a);
        });
      }
      oval(head, 0xfb5836, s * 0.386, 0.228, 0.219, 0.286, 0.284, 0.278);
      eye(head, s * 0.381, 0.193, 0.465, 0.187, sun);
      for (let k = 0; k < 3; k++) oval(head, gold, s * (0.46 + 0.075 * k), -0.043, 0.542 - k * 0.066, 0.04);
      oval(head, 0x952433, s * 0.077, 0.009, 0.633, 0.024);
    }
    sweep(
      head,
      black,
      [
        [-0.2, -0.137, 0.638],
        [0, -0.217, 0.672],
        [0.2, -0.137, 0.638],
      ],
      [0.017, 0.024, 0.017],
    );
    flame(head, 0, 0.412, -0.14, 0.51);
  }

  if (id === 13) {
    // Ash hound with a glowing undercoat and swept mane.
    const tail = group(body, 0, 0.734, -0.56);
    sweep(
      tail,
      coal,
      [
        [0, 0, 0],
        [0.46, 0.09, -0.4],
        [0.656, 0.5, -0.38],
        [0.739, 0.91, -0.15],
      ],
      [0.121, 0.169, 0.146, 0.01],
    );
    flame(tail, 0.7, 0.68, -0.17, 0.638, -0.27);
    actions.push((t) => {
      tail.rotation.y = 0.43 * sin(3.7 * t);
    });
    oval(body, coal, 0, 0.717, 0, 0.52, 0.493, 0.876);
    for (const s of sides)
      for (const k of sides) {
        const leg = group(body, s * 0.365, 0.813, k * 0.493);
        oval(leg, k > 0 ? smoke : coal, 0, -0.234, 0, 0.21, 0.398, 0.243);
        oval(leg, black, 0, -0.512, 0.024, 0.165, 0.267, 0.159);
        hoop(leg, orange, 0, -0.517, 0.024, 0.151, 0.039, true);
        oval(leg, coal, 0, -0.683, 0.103, 0.225, 0.13, 0.258);
        for (const j of sides)
          tooth(leg, 0xffe3ae, [j * 0.088, -0.682, 0.285], [j * 0.101, -0.762, 0.394], 0.062);
        actions.push((t, a) => {
          leg.rotation.x = s * k * 0.06 * sin(t * 4) - a * (k > 0 ? 0.55 : -0.15);
        });
      }
    const head = group(body, 0, 1.346, 0.398);
    headBob(head);
    oval(head, coal, 0, 0, 0, 0.621, 0.585, 0.517);
    for (const s of sides) {
      sweep(
        head,
        coal,
        [
          [s * 0.366, 0.247, 0],
          [s * 0.555, 0.602, -0.085],
          [s * 0.564, 0.841, -0.212],
        ],
        [0.276, 0.171, 0.014],
      );
      tooth(head, 0xfe5733, [s * 0.403, 0.378, 0.217], [s * 0.558, 0.764, -0.09], 0.147);
      for (let i = 0; i < 3; i++) {
        sweep(
          head,
          i === 1 ? 0xa42334 : 0xff481e,
          [
            [s * 0.36, 0.21 - i * 0.159, 0.086],
            [s * 0.619, 0.235 - i * 0.24, 0.014],
            [s * (0.803 - i * 0.03), 0.45 - i * 0.39, -0.165],
          ],
          [0.159, 0.167, 0.005],
        );
      }
      eye(head, s * 0.273, 0.076, 0.442, 0.153, orange, s * 0.37);
      sweep(
        head,
        black,
        [
          [s * 0.092, 0.12, 0.541],
          [s * 0.285, 0.24, 0.451],
          [s * 0.482, 0.261, 0.323],
        ],
        [0.05, 0.08, 0.02],
      );
      oval(head, 0xf18244, s * 0.14, -0.169, 0.462, 0.236, 0.184, 0.242);
      tooth(head, white, [s * 0.244, -0.286, 0.578], [s * 0.212, -0.477, 0.617], 0.068);
    }
    oval(head, black, 0, -0.071, 0.696, 0.137, 0.102, 0.072);
    const jaw = group(head, 0, -0.268, 0.221);
    oval(jaw, 0x962438, 0, -0.024, 0.219, 0.276, 0.117, 0.206);
    actions.push((t, a) => {
      jaw.rotation.x = a * 0.76 + 0.043 * sin(t * 4);
    });
    flame(head, 0, 0.406, 0.035, 0.427, 0.1);
  }

  if (id === 14) {
    // Bat-winged ember imp. The wing spars and web flap as one joint.
    hover(0.185);
    oval(body, 0xb92238, 0, 0.69, 0, 0.423, 0.474, 0.326);
    oval(body, 0xff873a, 0, 0.626, 0.212, 0.32, 0.351, 0.158);
    const head = group(body, 0, 1.354, 0.031);
    headBob(head);
    oval(head, 0xe73039, 0, 0, 0, 0.612, 0.532, 0.514);
    const tail = group(body, -0.28, 0.472, -0.16);
    sweep(
      tail,
      0xa42642,
      [
        [0, 0, 0],
        [-0.413, -0.274, -0.044],
        [-0.66, -0.176, -0.023],
        [-0.72, 0.038, 0.018],
      ],
      [0.068, 0.055, 0.049, 0.041],
    );
    jewel(tail, orange, -0.72, 0.068, 0.018, 0.135, 0.192, 0.117);
    actions.push((t) => {
      tail.rotation.y = 0.34 * sin(2.6 * t);
    });
    for (const s of sides) {
      const wing = group(body, s * 0.185, 0.811, -0.126);
      const web = new T.Shape();
      web.moveTo(0, 0);
      web.quadraticCurveTo(0.314, 0.641, 0.96, 0.559);
      web.quadraticCurveTo(0.825, 0.329, 0.999, -0.011);
      web.quadraticCurveTo(0.612, 0.178, 0.519, -0.243);
      web.quadraticCurveTo(0.336, -0.093, 0.162, -0.36);
      web.lineTo(0, 0);
      const sheet = new T.ExtrudeGeometry(web, {
        depth: 0.029,
        bevelSize: 0.017,
        bevelThickness: 0.013,
        bevelSegments: 1,
        curveSegments: low ? 4 : 8,
      });
      mesh(wing, sheet, 0x892363, [0, 0, 0], [1, 1, 1]);
      sweep(
        wing,
        coal,
        [
          [0, 0, 0.041],
          [0.418, 0.417, 0.041],
          [0.971, 0.568, 0.041],
        ],
        [0.061, 0.066, 0.022],
      );
      tooth(wing, black, [0.42, 0.411, 0.04], [0.527, -0.246, 0.041], 0.056);
      tooth(wing, white, [0.417, 0.413, 0.042], [0.393, 0.573, 0.042], 0.059);
      wing.scale.x = s;
      actions.push((t, a) => {
        wing.rotation.y = s * (0.218 + 0.481 * sin(t * 6) + a * 0.4);
        wing.rotation.z = s * 0.097 * sin(6 * t + 0.8);
      });
      sweep(
        head,
        coal,
        [
          [s * 0.309, 0.338, -0.064],
          [s * 0.554, 0.489, -0.113],
          [s * 0.609, 0.729, -0.074],
          [s * 0.532, 0.858, 0.071],
        ],
        [0.157, 0.141, 0.081, 0.004],
      );
      hoop(head, gold, s * 0.544, 0.51, -0.113, 0.127, 0.033, true).rotation.z = -s * 0.455;
      tooth(head, 0xbe1e44, [s * 0.458, -0.014, 0], [s * 0.874, 0.161, -0.096], 0.179);
      eye(head, s * 0.252, 0.034, 0.447, 0.153, sun, s * 0.38);
      sweep(
        head,
        black,
        [
          [s * 0.089, 0.061, 0.55],
          [s * 0.247, 0.19, 0.485],
          [s * 0.42, 0.245, 0.31],
        ],
        [0.044, 0.046, 0.004],
      );
      tooth(head, white, [s * 0.146, -0.152, 0.529], [s * 0.143, -0.271, 0.532], 0.041);
      const arm = group(body, s * 0.309, 0.831, 0);
      oval(arm, 0xcf2932, s * 0.152, -0.133, 0.112, 0.14, 0.303, 0.158, s * 0.66);
      oval(arm, black, s * 0.271, -0.286, 0.244, 0.167);
      actions.push((t, a) => {
        arm.rotation.x = -a * 1.23 + 0.144 * sin(t * 3 + s);
      });
      oval(body, coal, s * 0.19, 0.232, 0.087, 0.157, 0.196, 0.17, s * 0.16);
    }
    oval(head, black, 0, -0.192, 0.471, 0.222, 0.084, 0.064, 0.164);
    jewel(head, gold, 0, 0.293, 0.431, 0.066, 0.118, 0.061);
  }

  if (id === 15 || id === 17) {
    // Boulder sentinel vs crowned floating caldera colossus.
    const titan = id === 17;
    const armor = titan ? 0x282039 : 0x584357;
    const seam = titan ? 0xff3919 : orange;
    const torso = group(body, 0, titan ? 1.05 : 0.913, 0);
    rock(torso, seam, 0, 0, 0, 0.638, 0.613, 0.447);
    if (titan) {
      for (let i = 0; i < 3; i++) {
        const h = -0.323 - i * 0.194;
        rock(torso, armor, 0, h, 0, 0.569 - 0.125 * i, 0.207, 0.422 - i * 0.064);
        hoop(torso, orange, 0, h - 0.081, 0, 0.411 - 0.095 * i, 0.045, true);
      }
      const core = group(torso, 0, 0.105, 0.498);
      jewel(core, black, 0, 0, 0, 0.318, 0.422, 0.167);
      jewel(core, orange, 0, 0, 0.107, 0.231, 0.322, 0.137);
      jewel(core, sun, 0, 0, 0.208, 0.118, 0.202, 0.077);
      actions.push((t, a, p) => {
        const k = 0.935 + 0.035 * sin(t * 5) + 0.157 * a + 0.096 * (p - 1);
        core.scale.set(k, k, k);
      });
      for (let i = 0; i < 8; i++) {
        const shard = group(torso);
        rock(shard, armor, 0, 0, 0, 0.083, 0.167, 0.089);
        jewel(shard, sun, 0, 0, 0.074, 0.039, 0.097, 0.03);
        actions.push((t, a, p) => {
          const theta = t * 0.81 + (i * PI) / 4;
          shard.visible = p >= 2;
          shard.position.set(1.08 * cos(theta), -0.64 + 0.18 * sin(theta * 3) + a * 0.16, 0.853 * sin(theta));
          shard.rotation.set(0.3 * t, theta, 0.43 * cos(t * 3 + i));
          shard.scale.setScalar(p >= 3 ? 1.33 : 1);
        });
      }
      actions.push((t, a) => {
        torso.position.y = 1.051 + 0.061 * sin(t * 2) - 0.174 * a;
      });
    } else {
      rock(torso, armor, 0, -0.228, 0.035, 0.616, 0.362, 0.48);
      rock(torso, coal, 0, -0.398, 0.044, 0.531, 0.133, 0.433);
      for (const s of sides) {
        rock(body, coal, s * 0.349, 0.239, 0, 0.341, 0.291, 0.397);
        rock(body, armor, s * 0.352, 0.141, 0.194, 0.359, 0.193, 0.377);
        tooth(body, orange, [s * 0.246, 0.265, 0.41], [s * 0.443, 0.123, 0.545], 0.04);
      }
      actions.push((t) => {
        torso.position.y = 0.909 + 0.031 * sin(2.5 * t);
      });
    }
    const head = group(torso, 0, titan ? 0.692 : 0.62, 0.071);
    headBob(head, 1.9);
    rock(head, armor, 0, 0.04, 0, 0.51, 0.493, 0.467, 0.063);
    rock(head, black, 0, -0.015, 0.304, 0.48, 0.18, 0.151, -0.022);
    rock(head, coal, 0, -0.222, 0.213, 0.416, 0.211, 0.26);
    if (titan) {
      jewel(head, gold, 0, 0.35, 0.332, 0.111, 0.209, 0.122);
      flame(head, 0, 0.387, -0.026, 0.511);
    }
    for (const s of sides) {
      rock(torso, armor, s * 0.291, 0.179, 0.163, 0.396, 0.304, 0.392, s * 0.35);
      rock(head, sun, s * 0.192, 0.03, 0.44, 0.151, 0.065, 0.046, s * 0.32);
      rock(head, coal, s * 0.221, 0.158, 0.31, 0.32, 0.141, 0.158, s * 0.28);
      if (titan) {
        tooth(head, gold, [s * 0.29, -0.258, 0.383], [s * 0.412, -0.032, 0.496], 0.073);
        sweep(
          head,
          0x661e36,
          [
            [s * 0.325, 0.184, 0.063],
            [s * 0.61, 0.377, -0.09],
            [s * 0.729, 0.716, -0.152],
            [s * 0.587, 0.937, -0.09],
          ],
          [0.201, 0.174, 0.127, 0.006],
        );
        sweep(
          head,
          orange,
          [
            [s * 0.547, 0.408, 0.085],
            [s * 0.69, 0.677, -0.023],
            [s * 0.589, 0.942, -0.071],
          ],
          [0.083, 0.072, 0.002],
        );
      } else {
        rock(head, smoke, s * 0.223, 0.382, 0, 0.222, 0.182, 0.251, s * 0.27);
        jewel(torso, sun, s * 0.27, 0.192, 0.541, 0.058, 0.157, 0.049).rotation.z = -s * 0.539;
      }
      const arm = group(torso, s * 0.76, 0.254, 0.019);
      rock(arm, seam, 0, 0, 0, 0.38, 0.362, 0.344);
      rock(arm, armor, s * 0.038, 0.109, 0.005, 0.443, 0.348, 0.439, s * 0.196);
      if (titan) {
        tooth(arm, armor, [s * 0.114, 0.203, 0.023], [s * 0.409, 0.712, -0.096], 0.182);
        flame(arm, 0.025, 0.227, 0.059, 0.355, -s * 0.317);
      } else {
        rock(arm, smoke, s * 0.112, 0.297, -0.031, 0.218, 0.117, 0.193);
      }
      rock(arm, coal, s * 0.064, -0.242, 0.05, 0.268, 0.265, 0.281);
      const fist = group(arm, s * 0.135, -0.609, 0.153);
      rock(fist, seam, 0, 0.048, 0, 0.352, 0.384, 0.334);
      rock(fist, armor, 0, -0.105, 0, 0.403, 0.328, 0.367);
      if (titan) hoop(fist, gold, 0, 0.226, 0, 0.348, 0.064, true);
      for (let k = -1; k <= 1; k++) {
        rock(fist, coal, k * 0.176, -0.047, 0.235, 0.112, 0.205, 0.159);
      }
      actions.push((t, a, p) => {
        arm.rotation.x = -0.119 + 0.095 * sin(t * 2.79 + s) - a * (s === 1 ? 1.37 : 0.79);
        arm.rotation.z = s * (0.091 + 0.062 * cos(t * 2.2) + 0.261 * a);
        if (titan) fist.scale.setScalar(1 + 0.08 * (p - 1) + 0.136 * a);
      });
    }
    if (titan) {
      const corona = group(head, 0, 0.328, -0.039);
      for (let j = -2; j <= 2; j++) {
        const f = group(corona, 0.245 * j, 0, -0.039);
        jewel(f, sun, 0, 0.433, 0, 0.112, 0.568, 0.113);
        f.rotation.z = -j * 0.37;
      }
      actions.push((t, a, p) => {
        corona.visible = p === 3;
        corona.scale.y = 1 + 0.093 * sin(t * 9) + 0.156 * a;
      });
    }
  }

  if (id === 16) {
    hover(0.146, 3.7);
    // Scarlet firebird with articulated pinions and split tail streamers.
    oval(body, 0xd52838, 0, 0.988, 0, 0.384, 0.587, 0.38);
    oval(body, orange, 0, 0.962, 0.179, 0.305, 0.466, 0.262);
    oval(body, sun, 0, 1.091, 0.321, 0.222, 0.319, 0.132);
    const head = group(body, 0, 1.513, 0.154);
    headBob(head);
    oval(head, 0xfc5230, 0, 0, 0, 0.413, 0.412, 0.411);
    const bill = group(head, 0, -0.096, 0.304);
    sweep(
      bill,
      gold,
      [
        [0, 0, 0],
        [0, -0.02, 0.16],
        [0, -0.171, 0.31],
      ],
      [0.162, 0.114, 0.006],
    );
    for (let i = -1; i <= 1; i++) {
      const plume = group(head, i * 0.134, 0.243, -0.029);
      plume.rotation.z = -i * 0.42;
      sweep(
        plume,
        i ? orange : sun,
        [
          [0, 0, 0],
          [0, 0.241, -0.049],
          [0.06, 0.41, -0.224],
          [0.009, 0.679, -0.313],
        ],
        [0.061, 0.131, 0.098, 0.002],
      );
      const tail = group(body, i * 0.121, 0.783, -0.104);
      tail.rotation.z = i * 0.446;
      sweep(
        tail,
        i ? orange : sun,
        [
          [0, 0, 0],
          [0, -0.367, -0.214],
          [0.016, -0.587, -0.514],
          [0, -0.769, -0.863],
        ],
        [0.114, 0.176, 0.103, 0.006],
      );
      actions.push((t, a) => {
        tail.rotation.x = 0.126 * sin(4 * t + i) + a * 0.33;
      });
    }
    for (const s of sides) {
      eye(head, s * 0.193, 0.04, 0.331, 0.119, jade, s * 0.31);
      sweep(
        head,
        sun,
        [
          [s * 0.069, 0.14, 0.388],
          [s * 0.224, 0.187, 0.302],
          [s * 0.471, 0.232, 0.103],
        ],
        [0.022, 0.053, 0.001],
      );
      const wing = group(body, s * 0.21, 1.171, -0.037);
      wing.scale.x = s;
      for (let j = 0; j < 6; j++) {
        const x = 1.177 - j * 0.132;
        const y = 1.02 - j * 0.285;
        sweep(
          wing,
          j % 2 ? 0xfe5933 : 0xff9926,
          [
            [0.014, 0.015, 0],
            [x * 0.56, y * 0.319, 0.066],
            [x * 0.86, y * 0.625, 0.087],
            [x, y, 0.045],
          ],
          [0.092, 0.178, 0.131, 0.004],
          0.66,
        );
      }
      for (let j = 0; j < 4; j++) {
        sweep(
          wing,
          j % 2 ? 0xf72d29 : 0xd4123d,
          [
            [0.008, 0.014, 0.073],
            [0.32, 0.191 - j * 0.124, 0.146],
            [0.788 - j * 0.113, 0.505 - j * 0.238, 0.183],
          ],
          [0.109, 0.162, 0.004],
        );
      }
      sweep(
        wing,
        gold,
        [
          [0.072, 0.016, 0.164],
          [0.281, 0.183, 0.233],
          [0.562, 0.318, 0.223],
        ],
        [0.067, 0.112, 0.002],
      );
      actions.push((t, a) => {
        wing.rotation.x = 0.37 * sin(4.1 * t) + a * 0.36;
        wing.rotation.z = s * (0.27 * sin(4.1 * t) + 0.049 - 0.471 * a);
        wing.rotation.y = -s * (0.249 * sin(t * 4.1) + 0.62 * a);
      });
      const foot = group(body, s * 0.142, 0.607, 0.119);
      oval(foot, orange, 0, -0.079, 0, 0.069, 0.126, 0.072);
      for (const j of sides) tooth(foot, gold, [0, -0.134, 0], [j * 0.079, -0.201, 0.135], 0.053);
    }
  }

  if (id === 18 || id === 23) {
    const emperor = id === 23;
    const shell = emperor ? ink : 0x653881;
    const trim = emperor ? gold : 0x9b59ad;
    const venom = emperor ? ruby : jade;
    oval(body, shell, 0, 0.625, -0.14, 0.534, 0.43, 0.735);
    for (let i = 0; i < 3; i++)
      oval(body, i === 1 ? trim : shell, 0, 0.733, -0.17 - 0.234 * i, 0.514 - 0.071 * i, 0.353, 0.304);
    const head = group(body, 0, 0.804, 0.393);
    headBob(head);
    oval(head, shell, 0, 0, 0, 0.576, 0.424, 0.445);
    for (const s of sides) {
      for (let i = -1; i <= 1; i++)
        skitter(body, shell, trim, -0.185 + i * 0.265, s, i, 0.555 - 0.046 * Math.abs(i));
      eye(head, s * 0.219, 0.04, 0.395, 0.151, venom, s * 0.36);
      tooth(head, white, [s * 0.131, -0.146, 0.37], [s * 0.084, -0.37, 0.47], 0.077);
      const arm = group(body, s * 0.456, 0.667, 0.129);
      sweep(
        arm,
        shell,
        [
          [0, 0, 0],
          [s * 0.382, -0.046, 0.131],
          [s * 0.412, 0.114, 0.574],
        ],
        [0.128, 0.161, 0.175],
      );
      oval(arm, trim, s * 0.37, -0.032, 0.149, 0.177);
      const claw = group(arm, s * 0.402, 0.09, 0.518);
      oval(claw, shell, 0, 0, 0, 0.269, 0.254, 0.269);
      oval(claw, trim, 0, 0.028, 0.174, 0.23, 0.188, 0.12);
      for (const k of sides) {
        const finger = group(claw, k * 0.091, 0.057, 0.166);
        sweep(
          finger,
          shell,
          [
            [0, 0, 0],
            [k * 0.098, 0.089, 0.171],
            [k * 0.116, 0.153, 0.321],
            [k * -0.047, 0.162, 0.498],
          ],
          [0.146, 0.162, 0.093, 0.003],
        );
        tooth(finger, trim, [k * 0.089, 0.111, 0.296], [k * -0.043, 0.117, 0.302], 0.038);
        actions.push((t, a) => {
          finger.rotation.y = k * (0.144 + 0.135 * sin(t * 4 + s) - 0.18 * a);
        });
      }
      actions.push((t, a, p) => {
        arm.rotation.x = -0.25 + 0.158 * sin(2.8 * t + s) + 0.15 * a;
        arm.rotation.y = s * (0.07 + 0.08 * sin(3 * t + s) - 0.23 * a);
        claw.rotation.x = -0.89 + 0.11 * sin(t * 3 + s) + 0.698 * a;
        claw.rotation.z = -s * (0.29 + 0.433 * a);
        claw.scale.setScalar(emperor ? 1 + 0.076 * (p - 1) : 0.946);
      });
      if (emperor) {
        oval(head, gold, s * 0.488, 0.04, 0.056, 0.122, 0.442, 0.152, s * 0.163);
        for (let i = 0; i < 3; i++)
          tooth(
            head,
            trim,
            [s * (0.137 + i * 0.121), 0.245, 0.114],
            [s * (0.128 + i * 0.196), 0.606 - i * 0.067, 0.056],
            0.104,
          );
      }
    }
    if (emperor) {
      jewel(head, trim, 0, 0.402, 0.226, 0.192, 0.251, 0.101);
      jewel(head, ruby, 0, 0.402, 0.307, 0.112, 0.171, 0.082);
      hoop(head, gold, 0, 0.214, 0, 0.477, 0.061, true);
    }
    for (const s of emperor ? sides : [1]) {
      const tail = group(body, s * (emperor ? 0.21 : 0.023), 0.716, -0.543);
      const curve = new T.CatmullRomCurve3(
        [
          [0, 0, 0],
          [s * 0.211, 0.432, -0.246],
          [s * 0.431, 1.006, -0.167],
          [s * 0.381, 1.363, 0.229],
          [s * 0.249, 1.278, 0.668],
        ].map((p) => vec(p as V)),
      );
      for (let j = 0; j < 8; j++) {
        const p = curve.getPointAt(j / 7);
        oval(
          tail,
          j % 2 ? shell : trim,
          p.x,
          p.y,
          p.z,
          0.229 - j * 0.009,
          0.214 - j * 0.005,
          0.219 - j * 0.008,
        );
      }
      sweep(
        tail,
        venom,
        [
          [s * 0.249, 1.278, 0.668],
          [s * 0.186, 1.215, 0.871],
          [s * 0.171, 0.968, 1.013],
        ],
        [0.132, 0.114, 0.004],
      );
      const aura = group(tail, s * 0.249, 1.278, 0.668);
      hoop(aura, venom, 0, 0, 0, 0.222, 0.022);
      actions.push((t, a, p) => {
        tail.rotation.x = 0.111 * sin(t * 2.7 + s) + 0.58 * a;
        tail.rotation.z = s * (0.132 * sin(t * 2.2) + 0.056 * a - (emperor ? 0.05 * p : 0));
        aura.visible = emperor && p >= 2;
        aura.rotation.y = t * 4;
        aura.scale.setScalar(p === 3 ? 1.45 : 1);
        if (emperor) paints.get(ruby)!.emissiveIntensity = p === 3 ? 1 + 0.45 * sin(t * 7) : 0.46;
      });
    }
  }

  if (id === 19) {
    // Spectacled cobra with a ribbed, flared hood and a tasting tongue.
    const green = 0x218783;
    for (let i = 0; i < 2; i++) {
      const ring = hoop(body, i ? green : 0x166266, 0, 0.193 + i * 0.198, 0, 0.591 - i * 0.124, 0.194, true);
      ring.scale.y = 0.774;
    }
    const neck = group(body, 0, 0.35, 0);
    sweep(
      neck,
      green,
      [
        [0, 0, 0],
        [0.138, 0.31, -0.149],
        [-0.103, 0.725, 0.023],
        [0, 1.336, 0.158],
      ],
      [0.274, 0.259, 0.284, 0.306],
    );
    for (let i = 0; i < 6; i++) {
      const u = i / 5;
      oval(
        neck,
        i % 2 ? 0xffca63 : 0xffb335,
        0.116 * cos(u * 5),
        0.225 + 0.173 * i,
        0.132 + 0.165 * u,
        0.186 + 0.034 * u,
        0.129,
        0.096,
      );
    }
    const head = group(neck, 0, 1.353, 0.152);
    oval(head, green, 0, 0, 0.089, 0.537, 0.404, 0.46);
    oval(head, 0xffb434, 0, -0.22, 0.206, 0.437, 0.162, 0.361);
    for (const s of sides) {
      const hood = group(neck, 0, 0.562, -0.122);
      oval(hood, green, s * 0.323, 0.43, 0, 0.412, 0.643, 0.173, -s * 0.38);
      oval(hood, 0x103654, s * 0.435, 0.492, 0.083, 0.283, 0.427, 0.115, -s * 0.31);
      oval(hood, gold, s * 0.47, 0.518, 0.171, 0.149, 0.251, 0.046, -s * 0.31);
      oval(hood, green, s * 0.468, 0.547, 0.205, 0.071, 0.128, 0.026, -s * 0.31);
      actions.push((t, a) => {
        hood.scale.x = 0.965 + 0.038 * sin(t * 2) + 0.112 * a;
      });
      eye(head, s * 0.255, 0.065, 0.471, 0.146, gold, s * 0.28);
      tooth(head, white, [s * 0.186, -0.261, 0.507], [s * 0.152, -0.501, 0.609], 0.063);
      oval(head, black, s * 0.068, -0.08, 0.527, 0.025, 0.047, 0.023, s * 0.56);
    }
    const tongue = group(head, 0, -0.267, 0.511);
    sweep(
      tongue,
      ruby,
      [
        [0, 0, 0],
        [0, -0.034, 0.116],
        [0.01, -0.145, 0.329],
      ],
      [0.046, 0.036, 0.02],
    );
    for (const s of sides) tooth(tongue, ruby, [0.01, -0.145, 0.329], [s * 0.069, -0.183, 0.423], 0.024);
    jewel(head, gold, 0, 0.287, 0.331, 0.095, 0.178, 0.068);
    actions.push((t, a) => {
      neck.rotation.x = 0.029 * sin(t * 3) + 0.451 * a;
      neck.rotation.z = 0.105 * sin(t * 2);
      head.rotation.x = -a * 0.27;
      tongue.scale.z = 0.3 + 0.7 * Math.abs(sin(t * 5));
    });
  }

  if (id === 20) {
    // Bandage wisp with a continuous linen wrap and trailing loose ends.
    const band = [0xe7b873, 0xffe4a4, 0xdca054];
    oval(body, 0x563957, 0, 0.778, 0, 0.406, 0.501, 0.306);
    for (let i = 0; i < 5; i++) {
      oval(body, band[i % 3], 0, 0.459 + i * 0.144, 0, 0.412, 0.146, 0.336, 0.074 * sin(i * 3.5));
    }
    const head = group(body, 0, 1.585, 0.068);
    headBob(head);
    oval(head, black, 0, 0, 0, 0.582, 0.503, 0.516);
    for (let i = -2; i <= 2; i++) {
      if (!i) continue;
      const k = Math.abs(i) === 1;
      oval(
        head,
        band[(i + 3) % 3],
        0,
        0.207 * i,
        0,
        k ? 0.621 : 0.513,
        k ? 0.136 : 0.149,
        k ? 0.552 : 0.434,
        0.062 * i,
      );
    }
    for (const s of sides) {
      oval(head, jade, s * 0.214, 0.01, 0.48, 0.075, 0.123, 0.065, s * 0.28);
      oval(head, white, s * 0.214 - 0.018, 0.054, 0.532, 0.028);
      const arm = group(body, s * 0.359, 1.06, 0);
      for (let i = 0; i < 4; i++)
        oval(arm, band[i % 3], s * i * 0.036, -0.13 * i, 0, 0.147, 0.146, 0.162, s * 0.107);
      oval(arm, ink, s * 0.119, -0.554, 0, 0.132, 0.128, 0.144);
      const leg = group(body, s * 0.207, 0.326, 0);
      oval(leg, 0xd5a368, 0, -0.076, 0, 0.167, 0.249, 0.154);
      oval(leg, band[1], 0, -0.202, 0.082, 0.177, 0.119, 0.223);
      const ribbon = group(head, s * 0.477, -s * 0.18, 0);
      sweep(
        ribbon,
        band[1],
        [
          [0, 0, 0],
          [s * 0.311, 0.056, -0.089],
          [s * 0.456, -0.123, -0.16],
          [s * 0.688, -0.061, -0.22],
        ],
        [0.066, 0.077, 0.079, 0.045],
        0.32,
      );
      actions.push((t, a) => {
        arm.rotation.x = -0.991 - 0.213 * sin(t * 2.7 + s) - 0.675 * a;
        arm.rotation.z = s * (0.131 + 0.341 * a);
        leg.rotation.x = s * 0.245 * sin(2.7 * t);
        ribbon.rotation.z = 0.282 * sin(t * 3.4 + s) - s * 0.589 * a;
      });
    }
    jewel(head, gold, -0.194, 0.302, 0.493, 0.157, 0.182, 0.073);
    jewel(head, jade, -0.194, 0.302, 0.553, 0.086, 0.107, 0.038);
    actions.push((t, a) => {
      body.rotation.z = 0.059 * sin(t * 2.7);
      body.rotation.x = 0.211 * a;
    });
  }

  if (id === 21) {
    // Winged scarab with hinged lapis covers and a gold forked horn.
    hover(0.151, 3.3);
    oval(body, ink, 0, 1.023, -0.113, 0.572, 0.736, 0.445);
    for (let i = 0; i < 4; i++)
      oval(body, i % 2 ? gold : blue, 0, 0.511 + i * 0.126, 0.006, 0.372 + i * 0.044, 0.123, 0.338);
    const head = group(body, 0, 1.449, 0.134);
    headBob(head);
    oval(head, 0x125287, 0, 0, 0, 0.516, 0.417, 0.411);
    sweep(
      head,
      gold,
      [
        [0, 0.047, 0.373],
        [0, 0.415, 0.32],
        [0, 0.637, 0.209],
      ],
      [0.105, 0.118, 0.047],
    );
    for (const s of sides) {
      tooth(head, gold, [0, 0.556, 0.252], [s * 0.204, 0.841, 0.181], 0.079);
      eye(head, s * 0.273, 0.005, 0.332, 0.13, jade, s * 0.468);
      for (let j = -1; j <= 1; j++) {
        const leg = group(body, s * 0.402, 0.809 + j * 0.188, 0.056);
        sweep(
          leg,
          ink,
          [
            [0, 0, 0],
            [s * 0.201, j * 0.046, 0.121],
            [s * 0.296, -0.119, 0.25],
          ],
          [0.072, 0.049, 0.003],
        );
        oval(leg, gold, s * 0.201, j * 0.046, 0.121, 0.062);
        actions.push((t) => {
          leg.rotation.x = 0.266 * sin(t * 4 + j);
        });
      }
      const wing = group(body, s * 0.285, 1.362, -0.133);
      oval(wing, 0xabeced, s * 0.483, -0.059, -0.061, 0.716, 0.208, 0.081, s * 0.13);
      sweep(
        wing,
        0x529bb6,
        [
          [0, 0, 0],
          [s * 0.531, -0.041, 0.011],
          [s * 1.17, 0.038, -0.071],
        ],
        [0.038, 0.024, 0.006],
      );
      const cover = group(body, s * 0.316, 1.377, -0.146);
      oval(cover, gold, s * 0.446, 0.02, 0, 0.644, 0.312, 0.171);
      oval(cover, blue, s * 0.447, 0.03, 0.058, 0.601, 0.28, 0.173);
      oval(cover, jade, s * 0.553, 0.02, 0.202, 0.123, 0.13, 0.03);
      jewel(cover, gold, s * 0.266, -0.008, 0.211, 0.084, 0.154, 0.028);
      actions.push((t, a) => {
        wing.rotation.z = s * (0.376 * sin(t * 12) - 0.399);
        cover.rotation.z = s * (0.521 + 0.065 * sin(t * 3) + 0.614 * a);
        cover.rotation.y = s * 0.271;
      });
    }
    jewel(body, gold, 0, 1.124, 0.321, 0.211, 0.241, 0.115);
    jewel(body, jade, 0, 1.124, 0.401, 0.134, 0.156, 0.078);
  }

  if (id === 22) {
    // Ringworm bursting up through a spray of sandstone.
    for (let i = 0; i < 10; i++) {
      const a = (i * PI) / 5;
      rock(
        body,
        i % 2 ? 0xf0b75e : 0xb36938,
        0.674 * cos(a),
        0.076,
        0.532 * sin(a),
        0.137 + (i % 3) * 0.064,
        0.151,
        0.182,
        0.233 * i,
      );
    }
    const neck = group(body);
    for (let i = 0; i < 6; i++) {
      const g = group(neck, 0.212 * sin(i * 0.971), 0.226 + i * 0.196, -0.21 * sin(i * 0.63));
      oval(g, i % 2 ? 0xd0803c : 0xa7492b, 0, 0, 0, 0.521 - i * 0.021, 0.256, 0.426);
      oval(g, 0xffc674, 0, -0.034, 0.202, 0.33, 0.168, 0.276);
      for (const s of sides)
        tooth(
          g,
          0xffdf9b,
          [s * (0.379 - 0.018 * i), 0.023, 0.013],
          [s * (0.691 - 0.019 * i), 0.204, 0.021],
          0.089,
        );
      actions.push((t, a) => {
        g.position.x = 0.206 * sin(t * 2.677 + i * 0.964) * (1 - a);
      });
    }
    const head = group(neck, 0, 1.435, 0.107);
    oval(head, 0xe18847, 0, 0, 0, 0.626, 0.601, 0.454);
    oval(head, 0x431435, 0, -0.04, 0.246, 0.514, 0.493, 0.331);
    oval(head, black, 0, -0.043, 0.444, 0.312, 0.31, 0.167);
    for (let i = 0; i < 14; i++) {
      const a = (PI * i) / 7;
      const fang = group(head, 0.48 * cos(a), -0.034 + 0.462 * sin(a), 0.435);
      fang.rotation.z = a;
      tooth(fang, white, [0, 0, 0], [-0.207 - (i % 2) * 0.061, 0, 0.172], 0.088);
      actions.push((t, hit) => {
        fang.scale.x = 0.829 + 0.119 * sin(4 * t) + 0.481 * hit;
      });
    }
    for (const s of sides) {
      oval(head, 0xd4823b, s * 0.266, 0.428, 0.172, 0.202);
      eye(head, s * 0.272, 0.434, 0.291, 0.133, sun, s * 0.259);
    }
    actions.push((t, a) => {
      head.position.x = 0.206 * sin(t * 2.677 + 5.246) * (1 - a);
      head.rotation.z = 0.112 * sin(t * 3.16);
      neck.rotation.x = a * 0.465;
      neck.scale.y = 1 + 0.039 * sin(t * 4) + 0.191 * a;
      head.rotation.x = -0.211 * a;
    });
  }

  function animate(t: number, attack: number, phase: number) {
    for (const play of actions) play(t, attack, phase);
  }
  // Fit even the widest wings without changing the caller's root transform.
  animate(0, 0, 1);
  const bounds = new T.Box3().setFromObject(body, true);
  const size = bounds.getSize(new T.Vector3());
  const flying = [14, 16, 17, 21].includes(id);
  const maxWidth = id === 23 || id === 17 ? 2.89 : id === 15 ? 2.49 : 2.62;
  const k = Math.min((flying ? 1.99 : 2.11) / size.y, maxWidth / size.x);
  rig.scale.setScalar(k);
  rig.position.y = -bounds.min.y * k + (flying ? 0.18 : 0);
  return { root, animate };
}

import type { Moment } from "./motion";
import * as T from "three";
import type { Cue } from "./theatre";

// Deep pigments stay legible over water, snow and the existing bright spell cores.
const ink = [
  0xff5824, 0x48c6ff, 0xffc224, 0x97e73d, 0xe53260, 0x4196ff, 0xff392c, 0x19d599, 0xff84cb, 0x8155dd,
  0x668aff, 0xcb5be8,
];
const glint = [
  0xffdc57, 0xc5faff, 0xfffdcf, 0xd8ff64, 0xff96ad, 0x97e6ff, 0xffac35, 0xc9ff70, 0xffda69, 0xe3b8ff,
  0xffbdfe, 0xfba3ff,
];
const { PI, cos, sin } = Math;
const tau = 2 * PI;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

// A swept crescent with a tapered tip at both ends. Rotate in 3D to turn a
// vertical slash into a receding arc or a rising feather.
function crescent(steps: number) {
  const vertices = [],
    indices = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps,
      a = (f - 0.5) * PI * 1.12;
    for (const side of [-1, 1]) {
      const r = 1 + side * 0.071 * sin(f * PI);
      vertices.push(cos(a) * r, sin(a) * r, 0.17 * sin(a * 2));
    }
    const j = i * 2;
    if (i) indices.push(j - 2, j - 1, j, j, j - 1, j + 1);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  return geometry;
}

export function impactStage(parent: T.Group, low: boolean) {
  const root = new T.Group();
  root.name = "Impact · finishers";
  parent.add(root);
  root.visible = false;
  const material = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    toneMapped: false,
  });
  material.forceSinglePass = true;
  const pools = [new T.OctahedronGeometry(1), crescent(low ? 14 : 26), new T.BoxGeometry(2, 2, 2)].map(
    (geo, i) => {
      const mesh = new T.InstancedMesh(geo, material, i === 1 ? 12 : 96);
      mesh.frustumCulled = false;
      mesh.count = 0;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.renderOrder = 2;
      root.add(mesh);
      return mesh;
    },
  );
  const node = new T.Object3D(),
    tint = new T.Color();
  const axis = new T.Vector3(0, 1, 0),
    direction = new T.Vector3();
  function stamp(k: number, c: number) {
    const m = pools[k];
    if (m.count >= m.instanceMatrix.count) return;
    node.updateMatrix();
    m.setMatrixAt(m.count, node.matrix);
    m.setColorAt(m.count++, tint.setHex(c));
  }
  function glyph(
    k: number,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    a = 0,
    rx = 0,
    ry = 0,
  ) {
    node.position.set(x, y, z);
    node.scale.set(w, h, k === 1 ? w : w * 0.65);
    node.rotation.set(rx, ry, a, "ZXY");
    stamp(k, c);
  }
  function stroke(c: number, x: number, y: number, z: number, X: number, Y: number, Z: number, w: number) {
    direction.set(X - x, Y - y, Z - z);
    const len = direction.length();
    if (len < 0.001) return;
    node.position.set((X + x) / 2, (Y + y) / 2, (Z + z) / 2);
    node.scale.set(w, len * 0.51, w * 0.71);
    node.quaternion.setFromUnitVectors(axis, direction.normalize());
    stamp(2, c);
  }
  // Paired strands travel along the strike axis. The two path IDs also control
  // twist count, orbit width and the crest shape at the leading edge.
  function weave(a: number, b: number, p: number, start: T.Vector3, end: T.Vector3, consume: boolean) {
    const steps = low ? 13 : 25;
    for (let j = 0; j < 2; j++) {
      const path = j ? b : a;
      let x = 0,
        y = 0,
        z = 0;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const u = clamp(p * 1.8 - (1 - f) * 0.8);
        const r = (consume ? 1 - u : 0.24 + sin(PI * u)) * (0.42 + 0.035 * (path % 4));
        const angle = PI * j + u * tau * (1 + ((a + b) % 3) * 0.25) - p * 5;
        const X = start.x + (end.x - start.x) * u;
        const Y = start.y + 0.85 + (end.y - start.y) * u + cos(angle) * r;
        const Z = start.z + (end.z - start.z) * u + sin(angle) * r;
        const radius = (0.018 + 0.04 * f) * sin(p * PI);
        if (i) stroke(f > 0.83 ? glint[path] : ink[path], x, y, z, X, Y, Z, radius);
        if (i === steps && u < 1) glyph(0, glint[path], X, Y, Z, radius * 1.8, radius * 3.1, angle);
        x = X;
        y = Y;
        z = Z;
      }
    }
  }
  // One small elemental shape, in world space. No geometry or materials are
  // created while casting. A fusion can call this with either path as lead.
  function sigil(id: number, x: number, y: number, z: number, r: number, a: number) {
    const c = ink[id],
      l = glint[id];
    switch (id) {
      case 0: // Split flame
        glyph(0, c, x, y, z, r * 0.45, r, -0.23);
        glyph(0, l, x + r * 0.32, y - r * 0.16, z + 0.06, r * 0.27, r * 0.64, 0.33);
        break;
      case 1: // Crystal
        for (let i = 0; i < 3; i++) glyph(0, i === 1 ? l : c, x, y, z, r * 0.14, r, a + (i * PI) / 3);
        break;
      case 2: // Lightning
        stroke(c, x + r * 0.44, y + r, z, x - r * 0.34, y, z, 0.18 * r);
        stroke(l, x - r * 0.34, y, z, x + r * 0.34, y, z, 0.19 * r);
        stroke(c, x + r * 0.34, y, z, x - r * 0.41, y - r, z, 0.18 * r);
        break;
      case 3: // Bubbles
        glyph(0, c, x, y, z, r * 0.62, r * 0.62, a);
        glyph(0, l, x - r * 0.32, y + r * 0.58, z + 0.13, r * 0.29, r * 0.29);
        break;
      case 4: // Droplet
        glyph(0, c, x, y, z, 0.5 * r, 0.88 * r, a);
        glyph(1, l, x, y, z, 0.67 * r, 0.8 * r, a);
        break;
      case 5: // Escutcheon
        glyph(2, c, x, y, z, r * 0.55, r * 0.56, 0.785);
        glyph(0, l, x, y, z + r * 0.42, 0.21 * r, 0.57 * r);
        break;
      case 6: // Rake
        for (let i = -1; i <= 1; i++) glyph(0, i ? c : l, x + i * r * 0.42, y, z, r * 0.13, r, 0.56);
        break;
      case 7: // Leaves
        for (const d of [-1, 1])
          glyph(0, d > 0 ? c : l, x + d * 0.36 * r, y, z, r * 0.3, r * 0.72, -d * 0.73);
        break;
      case 8: // Winged familiar
        glyph(0, l, x, y, z, 0.42 * r, 0.56 * r);
        for (const d of [-1, 1])
          glyph(0, c, x + d * 0.68 * r, y + r * 0.18, z, 0.27 * r, r * 0.53, -d * 1.15);
        break;
      case 9:
        glyph(1, c, x, y, z, r, r, a, 0.65);
        glyph(0, l, x, y, z, 0.14 * r, 0.5 * r, a);
        break;
      case 10:
        glyph(1, l, x, y, z, r, r * 0.51, a);
        glyph(0, c, x, y, z, 0.48 * r, 0.48 * r, a);
        break;
      case 11:
        for (const d of [-1, 1])
          glyph(0, d > 0 ? c : l, x + d * 0.37 * r, y, z, 0.24 * r, 0.87 * r, -d * 0.31);
        break;
    }
  }
  function skillMarks(cue: Cue, path: number, p: number, hero: T.Vector3, target: T.Vector3) {
    const k = cue.type % 4,
      focus = cue.guard ? hero : target;
    const t = clamp((p - 0.04) / 0.78),
      pulse = sin(PI * t);
    const reach = clamp(t * 3.2);
    const x = hero.x + (focus.x - hero.x) * reach,
      y = focus.y + 0.96,
      z = focus.z + 0.7;
    const r = (0.44 + 0.62 * reach) * (0.9 + 0.16 * sin(t * PI));
    const n = k === 0 ? 3 : k === 1 ? 6 : k === 2 ? 5 : 4;
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1),
        a = (i / n) * tau + t * 1.7;
      const dx =
        k === 0
          ? -0.74 * f
          : k === 1
            ? cos(a) * r
            : k === 2
              ? Math.sin(f * 2.6 - 1.3) * r
              : (f - 0.5) * r * 1.8;
      const dy =
        k === 0
          ? 0.22 * sin(t * 7 + 3 * f)
          : k === 1
            ? sin(a) * r * 0.74
            : k === 2
              ? cos(f * 2.6 - 1.3) * r
              : (f - 0.5) * 1.35;
      sigil(
        path,
        x + dx,
        y + dy,
        z + (k === 1 ? 0.42 * sin(a) : 0),
        pulse * (k === 0 ? 0.42 - 0.12 * f : k === 3 ? 0.34 : 0.245),
        a,
      );
    }
    const branch = cue.mutation;
    if (branch === undefined || branch < 0) return;
    const color = glint[path];
    for (let j = 0; j < 8; j++) {
      const angle = (j * tau) / 8 + t * 3,
        X = x + cos(angle) * r,
        Y = y + sin(angle) * r * 0.8;
      if (branch === 0) glyph(0, color, X, Y, z, 0.046 * pulse, 0.32 * pulse, angle - PI / 2);
      else if (branch === 1)
        stroke(
          color,
          X,
          Y,
          z,
          x + cos(angle + PI / 4) * r,
          y + sin(angle + PI / 4) * r * 0.8,
          z,
          0.024 * pulse,
        );
      else
        glyph(
          0,
          j % 2 ? ink[path] : color,
          X,
          y + (j - 4) * 0.19 + t * 0.41,
          z + 0.7 * sin(angle),
          0.088 * pulse,
          0.148 * pulse,
          angle,
        );
    }
  }
  // Silhouettes in quest.synergies order. Regular pairs use the two paths
  // on opposing orbits. Star pairs add a dedicated arrangement and crest.
  const crests = [
    ["claw", 6, 0.6],
    ["star", 8, 0.23],
    ["wall", 5, 0.15],
    ["moon", 6, 0.32],
    ["star", 5, 0.68],
    ["fang", 6, 0.45],
    ["moon", 5, 0.66],
    ["fang", 8, 0.32],
    ["claw", 4, -0.42],
    ["bloom", 7, 0.26],
    ["bloom", 8, 0.72],
    ["star", 6, 0.15],
    ["claw", 8, 0.3],
    ["wall", 7, 0.45],
    ["bloom", 5, 0.55],
    ["fang", 4, 0.76],
    ["bloom", 6, 0.18],
    ["star", 7, 0.45],
    ["moon", 7, 0.46],
    ["wall", 6, 0.12],
    ["moon", 8, 0.81],
    ["wall", 8, 0.36],
    ["claw", 5, -0.68],
    ["fang", 10, 0.64],
  ] as const;
  function pairMarks(cue: Cue, a: number, b: number, x: number, y: number, z: number, f: number) {
    const [shape, n, tilt] = cue.duo === undefined ? (["orbit", 4, 0.19] as const) : crests[cue.duo];
    const pulse = sin(PI * f),
      r = 0.6 + 0.64 * pulse;
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1,
        path = side > 0 ? a : b;
      const turn = (i * tau) / n + tilt + f * 1.4,
        u = (2 * i) / (n - 1) - 1;
      let X = r * cos(turn),
        Y = 0.76 * r * sin(turn),
        Z = 0.42 * sin(turn);
      switch (shape) {
        case "claw":
          X = u * r + tilt * (1 - 2 * f);
          Y = u * tilt;
          Z = 0.64;
          break;
        case "star":
          X *= i % 2 ? 1 : 0.65;
          Y *= i % 2 ? 1 : 0.65;
          break;
        case "wall":
          X = u * r;
          Y = (0.93 - Math.abs(u)) * 0.75 * pulse;
          Z = 0.71;
          break;
        case "moon":
          X = 0.62 * r * cos(u * 2.44 + tilt + f * 2);
          Y = r * sin(u * 2.44 + tilt + f * 2);
          break;
        case "fang":
          X = u * r;
          Y = side * r * (1 - f);
          Z = 0.72;
          break;
        case "bloom":
          Y = 0.88 * f - 0.61 + 0.54 * sin(3 * turn);
          Z = 0.84 * sin(turn);
          break;
      }
      sigil(path, x + X, y + Y, z + Z, 0.24 * pulse, turn);
      if (shape !== "orbit")
        glyph(
          0,
          0xffdf79,
          x + X,
          y + Y,
          z + Z,
          0.055 * pulse,
          pulse * (0.23 + tilt * 0.13),
          shape === "claw" ? tilt : turn,
        );
    }
  }
  function cinema(movie: Moment, t: number, hero: T.Vector3, target: T.Vector3) {
    const kind = movie.kind,
      boss = kind === "arrival" || kind === "phase";
    const { x, z } = boss ? target : hero;
    const gold = 0xffd568,
      pulse = sin(PI * t);
    if (kind === "legend") {
      const q = clamp((t - 0.16) * 2.9),
        a = -1.84 * q;
      const X = x + 0.76,
        Y = 0.82 + 0.17 * pulse,
        Z = z + 1.19;
      glyph(2, 0x642343, X, Y, Z, 0.52, 0.24);
      for (const d of [-1, 1]) glyph(2, gold, X + d * 0.34, Y, Z + 0.32, 0.054, 0.25);
      glyph(2, 0x29172d, X, Y, Z + 0.34, 0.12, 0.12);
      glyph(0, gold, X, Y, Z + 0.42, 0.08, 0.1);
      glyph(2, 0xa64752, X, Y + 0.27 - 0.32 * sin(a), Z - 0.32 + 0.32 * cos(a), 0.54, 0.1, 0, a);
      glyph(2, gold, X, Y + 0.27 - 0.64 * sin(a), Z - 0.32 + 0.64 * cos(a), 0.56, 0.06, 0, a);
      glyph(
        0,
        glint[((movie.reward ?? 32) - 32) % glint.length],
        X,
        Y + 0.23 + q * 0.79,
        Z,
        0.24 * q,
        0.35 * q,
        0,
        0,
        t * 7,
      );
      for (let i = 0; i < 10; i++) {
        const b = (i * tau) / 10;
        glyph(
          0,
          gold,
          X + 0.72 * q * cos(b),
          Y + 0.92 * q + 0.6 * q * sin(b),
          Z,
          0.05 * pulse,
          0.2 * pulse,
          b - PI / 2,
        );
      }
      return;
    }
    if (boss) {
      const hue = kind === "arrival" ? 0xffb951 : 0xff4649;
      for (let i = 0; i < 10; i++) {
        const b = (i * tau) / 10,
          r = kind === "arrival" ? 1.28 : 1.62 * t + 0.45;
        const h = pulse * (kind === "arrival" ? 1.02 - 0.71 * sin(b) : 0.27);
        glyph(
          0,
          i % 2 ? hue : 0xffe29c,
          x + cos(b) * r,
          h * 0.52,
          z + sin(b) * r,
          0.094 * pulse,
          h,
          b * 0.06,
        );
      }
      for (let i = 0; i < 3; i++)
        glyph(1, hue, x, 0.14 + t * 0.52, z, 1.5 * pulse, 1.5 * pulse, (i * tau) / 3 - t * 3, PI / 2);
      return;
    }
    const count = kind === "evolve" ? 24 : 12;
    for (let i = 0; i < count; i++) {
      const u = i / count,
        a = u * tau * 2 + t * 5;
      const h =
        kind === "victory"
          ? 1.62 + 0.56 * pulse + 0.18 * (i % 2)
          : kind === "defeat"
            ? 1.61 * (1 - t)
            : 0.15 + 2.37 * u;
      const radius = kind === "victory" ? 0.65 : 1.16;
      glyph(
        0,
        kind === "defeat" ? 0x99a5dc : kind === "evolve" && i % 2 ? 0x64ffde : gold,
        x + radius * cos(a),
        h,
        z + radius * sin(a),
        0.074 * pulse,
        0.19 * pulse,
        a * 0.19,
      );
    }
    if (kind === "evolve")
      for (let i = 0; i < 3; i++)
        glyph(1, i === 1 ? gold : 0xadfff5, x, 0.11 + 2 * t, z, 1.32, 1.32, (i * tau) / 3 + 5 * t, PI / 2);
  }

  function update(
    cue: Cue | null,
    p: number,
    hero: T.Vector3,
    target: T.Vector3,
    enabled: boolean,
    movie?: Moment | null,
    sceneTime = 1,
  ) {
    if (enabled && !cue && movie && sceneTime < 1) {
      root.visible = true;
      for (const pool of pools) pool.count = 0;
      material.opacity = 0.98 * clamp(sceneTime * 8) * clamp((1 - sceneTime) * 5);
      cinema(movie, sceneTime, hero, target);
      flush();
      return;
    }
    root.visible = !!(
      enabled &&
      cue &&
      p >= 0 &&
      p < 0.93 &&
      (cue.type >= 0 ||
        cue.dodged ||
        cue.reactions?.some((r) => r.broken || r.stagger) ||
        cue.type === -3 ||
        cue.type === -4 ||
        cue.crit ||
        cue.guard ||
        cue.fusion)
    );
    if (!root.visible || !cue) return;
    for (const pool of pools) pool.count = 0;
    const path = ink[cue.path] !== undefined ? cue.path : 0;
    const hue = ink[path],
      light = glint[path];
    const x = target.x,
      y = target.y + 0.94,
      z = target.z;
    const f = clamp((p - 0.21) / 0.68),
      s = sin(PI * f),
      burst = clamp((p - 0.27) / 0.58);
    // Reach full opacity on the same frame as the hit stop.
    material.opacity = 0.94 * clamp(p * 8) * clamp((0.93 - p) * 4);
    if (cue.type === -4) {
      if (cue.feast) {
        const radius = 1.38 * (1 - burst),
          turn = burst * 4;
        for (let i = 0; i < 12; i++) {
          const a = turn + (i * tau) / 12;
          glyph(
            0,
            i % 2 ? 0xffde82 : light,
            x + radius * cos(a),
            y + radius * sin(a),
            z + 0.5,
            0.097 * s,
            0.38 * s,
            a - 0.91,
          );
        }
      }
      weave(11, path, clamp(p / 0.88), target, hero, true);
      const q = clamp((p - 0.17) / 0.69);
      for (let i = 0; i < 3; i++) {
        const r = (0.4 + i * 0.22) * (1 - q);
        glyph(
          1,
          i === 1 ? 0xffdf90 : hue,
          hero.x + 0.4,
          hero.y + 0.88,
          0.42,
          r,
          r,
          p * 8 + (i * tau) / 3,
          0,
          0.62,
        );
      }
    } else if (cue.fusion) {
      const other = cue.secondary ?? path;
      pairMarks(cue, path, other, x, y, z, f);
      weave(path, other, clamp(p / 0.57), hero, target, false);
      for (let i = 0; i < 4; i++) {
        const radius = (0.75 + 0.65 * burst) * clamp(f * 6);
        glyph(
          1,
          i % 2 ? ink[other] : hue,
          x,
          y,
          z,
          radius,
          radius * 0.74,
          (i * PI) / 2 + burst * (i % 2 ? -3 : 3),
          i % 2 ? 0.93 : -0.93,
        );
      }
    } else if (cue.type === -3) {
      // Silhouettes of the twelve named ultimates; keep their centres open.
      for (let i = 0; i < 12; i++) {
        const a = (tau * i) / 12 + burst * 0.77;
        const side = i % 2 ? 1 : -1,
          j = Math.floor(i / 2);
        const c = i % 2 ? hue : light;
        switch (path) {
          case 0: {
            // Phoenix wings, rising behind the caster
            const flap = sin(clamp(p * 1.42) * PI);
            glyph(
              0,
              j % 2 ? light : hue,
              hero.x + side * (0.59 + 0.073 * j),
              hero.y + 1.2 + 0.15 * j + 0.25 * flap,
              -0.37,
              0.112 * flap,
              (0.65 + 0.06 * j) * flap,
              -side * (1.84 - 0.18 * j - 0.6 * flap),
            );
            break;
          }
          case 1: {
            // Sixfold frost and paired crystal branches
            const turn = (j * PI) / 3 + burst * 0.3;
            const r = 0.45 + 0.68 * clamp(f * 5);
            const X = x + r * cos(turn),
              Y = y + r * sin(turn);
            if (side > 0) glyph(0, light, X, Y, z - 0.22, 0.072 * s, 0.62 * s, turn - PI / 2);
            glyph(
              0,
              hue,
              X + 0.14 * cos(turn + side * 0.93),
              Y + 0.14 * sin(turn + side * 0.93),
              z - 0.21,
              0.057 * s,
              0.26 * s,
              turn + side * 0.93 - PI / 2,
            );
            break;
          }
          case 2: {
            // Forking sky bolts
            const t = clamp((p - 0.12) / 0.2);
            const u = j / 6,
              v = (j + 1) / 6;
            const bolt = (k: number) => x + side * ((1 - k) * 0.87 + sin(k * 15 + p * 15) * 0.23);
            stroke(
              c,
              bolt(u),
              y + (1 - u * t) * 2.28,
              z - 0.12,
              bolt(v),
              y + (1 - v * t) * 2.28,
              z - 0.12,
              0.043 * sin(PI * clamp(p / 0.67)),
            );
            break;
          }
          case 3: {
            // Erupting caustic bubbles
            const r = 0.65 + 0.72 * burst,
              q = clamp((f - i * 0.016) * 1.27);
            glyph(
              0,
              c,
              x + r * cos(a),
              0.14 + sin(q * PI) * (1 + 0.27 * (i % 5)),
              z + r * sin(a),
              0.14 * s,
              0.17 * s,
              a,
            );
            if (i < 3) glyph(1, c, x, 0.15, z, r, r, a + i * 1.6, PI / 2);
            break;
          }
          case 4: {
            // Blood moon and returning droplets
            if (!i) glyph(1, hue, x, y + 0.38, z - 0.54, 1.04 * s, 1.1 * s, 2.35 + f);
            const q = clamp((p - 0.24 - i * 0.012) * 1.94);
            glyph(
              0,
              c,
              x + (hero.x - x) * q + 0.75 * cos(a) * (1 - q),
              y + sin(q * PI) * 0.98 + 0.65 * sin(a) * (1 - q),
              z * (1 - q),
              s * 0.065,
              s * 0.14,
              PI * q,
            );
            break;
          }
          case 5: {
            // Encircling ramparts on the caster
            const X = hero.x + 1.17 * cos(a),
              Z = hero.z + 1.02 * sin(a);
            const h = (0.28 + 0.38 * (1 - sin(a))) * sin(PI * clamp(p / 0.9));
            glyph(2, hue, X, h * 0.5, Z, 0.125, h * 0.5, a * 0.05, 0, PI / 2 - a);
            glyph(0, light, X, h, Z, 0.13 * s, 0.24 * s);
            break;
          }
          case 6: // Rock shards kicked out by twin claw strikes
            if (j < 3)
              glyph(1, c, x + side * 0.19, y + j * 0.16, z + 0.35, 1.18 * s, 0.29 * s, side * 0.86, 0.36);
            glyph(
              0,
              c,
              x + cos(a) * 1.31 * burst,
              0.13 + s * (i % 4) * 0.23,
              z + sin(a) * burst,
              0.11 * s,
              0.2 * s,
              a * 3,
            );
            break;
          case 7: // Blooming crown of leaves
            glyph(
              0,
              c,
              x + cos(a) * 0.91,
              0.26 + f * (1.4 + 0.43 * sin(a * 3)),
              z + sin(a) * 0.91,
              0.16 * s,
              0.38 * s,
              -cos(a) * 1.17,
              f * 2,
            );
            break;
          case 8: {
            // Lance formation flanking the target
            const q = clamp((p - 0.06 * j) * 2.93);
            const X = x + side * (1.55 - 0.8 * q);
            const Y = y + 0.22 * j + 1.74 * (1 - q);
            glyph(0, light, X, Y, z - 0.48 + 0.13 * j, 0.088 * s, 0.27 * s, -side * 0.5);
            stroke(hue, X, Y, z - 0.48 + 0.13 * j, X + side * 0.33, Y + 0.64, z - 0.48 + 0.13 * j, 0.025 * s);
            break;
          }
          case 9: // Eclipse, closing from opposite sides
            if (j < 2)
              glyph(
                1,
                j ? hue : 0x40146e,
                x + side * (1 - f) * 0.51,
                y,
                z - 0.28 + j * 0.06,
                1.05 - j * 0.09,
                1.05 - j * 0.09,
                (side < 0 ? PI : 0) + f * 4,
                0.3,
              );
            glyph(0, c, x + cos(a) * 1.19, y + sin(a) * 1.02, z - 0.3, 0.07 * s, 0.21 * s, a);
            break;
          case 10: // Supernova with three precessing orbital planes
            if (i < 3) glyph(1, c, x, y, z, 1.42 * s, 1.36 * s, (i * tau) / 3 + f, 0.98 + f * 0.42);
            glyph(
              0,
              c,
              x + cos(a) * (1 + burst * 0.56),
              y + sin(a) * (1 + burst * 0.41),
              z,
              0.063 * s,
              (i % 3 ? 0.21 : 0.61) * s,
              a - PI / 2,
            );
            break;
          case 11: {
            // Closing iris
            const r = 1.52 * (1 - burst);
            glyph(
              0,
              c,
              x + r * cos(a + 3 * f),
              y + r * sin(a + 3 * f),
              z - 0.36 + f * 0.66,
              0.105 * s,
              0.55 * s,
              a + 3 * f + 0.84,
            );
            break;
          }
        }
      }
    } else if (cue.crit) {
      const q = sin(PI * clamp((p - 0.16) / 0.48));
      for (let i = 0; i < 2; i++)
        glyph(
          1,
          i ? 0xffdd65 : 0xff613c,
          x,
          y - 0.12 + i * 0.13,
          z + 0.63,
          1.34 * q,
          0.29 * q,
          -0.73 + p * 0.88,
          0.16,
        );
    }
    if (cue.type >= 0) skillMarks(cue, path, p, hero, target);
    if (cue.reactions?.[cue.target]?.broken) {
      for (let i = 0; i < 12; i++) {
        const a = (i * tau) / 12;
        glyph(
          2,
          i % 2 ? 0xfff5d9 : 0x8edeff,
          x + cos(a) * burst * 1.49,
          y + sin(a) * burst + 0.25 * s,
          z + 0.64,
          0.065 * s,
          0.15 * s,
          a + burst * 6,
        );
      }
    }
    if (cue.dodged && p > 0.46) {
      const q = sin(PI * clamp((p - 0.46) / 0.47));
      for (let i = 0; i < 3; i++)
        glyph(0, 0xd5fcff, hero.x + 0.52, hero.y + 0.72 + i * 0.21, hero.z + 0.45, 0.031 * q, 0.7 * q, 1.38);
    }
    if (cue.guard && cue.reply && p > 0.61) {
      const q = clamp((p - 0.61) / 0.32);
      for (let i = 0; i < 7; i++) {
        const a = (i - 3) * 0.43;
        glyph(
          0,
          i % 2 ? 0xcafaff : 0x42ccff,
          hero.x + 0.69 + q * 0.82 * cos(a),
          hero.y + 0.97 + sin(a) * q,
          hero.z + 0.4,
          0.045 * sin(PI * q),
          0.21 * sin(PI * q),
          a - PI / 2,
        );
      }
    }
    flush();
  }
  function flush() {
    for (const m of pools) {
      m.visible = m.count > 0;
      if (m.visible) {
        m.instanceMatrix.needsUpdate = true;
        m.instanceColor!.needsUpdate = true;
      }
    }
  }
  return { root, update };
}

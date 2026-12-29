import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Run } from "./quest";

// Bake the details of each miniature into one draw call, shared across the formation.
export function miniature(k: number, low = false) {
  const parts: T.BufferGeometry[] = [];
  const round = new T.SphereGeometry(1, low ? 7 : 12, low ? 5 : 8),
    cube = new T.BoxGeometry(2, 2, 2),
    point = new T.ConeGeometry(1, 2, 7);
  const ink = 0x14142b,
    ivory = 0xfff2ce,
    mint = 0x72ffdb,
    gold = 0xffc451;
  function part(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    a: number,
    b = a,
    d = a,
    angle = 0,
  ) {
    const shape = g.clone().scale(a, b, d).rotateZ(angle).translate(x, y, z);
    const color = new T.Color(c);
    const rgb = new Float32Array(shape.getAttribute("position").count * 3);
    for (let j = 0; j < rgb.length; j += 3) color.toArray(rgb, j);
    shape.setAttribute("color", new T.BufferAttribute(rgb, 3));
    parts.push(shape);
  }
  const ball = (...args: Parameters<typeof part> extends [unknown, ...infer A] ? A : never) =>
    part(round, ...args);
  const sides = [-1, 1];
  if (k < 8) {
    const body = [0x819bc7, 0x66787e, 0x3cc3a4, 0x673fbe, 0xed5d31, 0x302152, ivory, 0x8ae6ff][k];
    const wing = [2, 3, 4].includes(k),
      head = k === 1 ? cube : round;
    part(head, body, 0, 0.62, 0, 0.46, 0.41, 0.39);
    part(head, k === 6 ? 0x535474 : body, 0, 0.31, -0.12, 0.34, 0.3, 0.36);
    for (const i of sides) {
      if (k === 1) {
        part(cube, 0x98aaa6, 0.46 * i, 0.35, 0, 0.19, 0.25, 0.26, i * 0.19);
        part(cube, mint, 0.18 * i, 0.72, 0.403, 0.135, 0.042, 0.025, i * 0.2);
      } else {
        ball(k === 5 ? 0xff375c : ink, 0.17 * i, 0.67, 0.36, 0.068, 0.095, 0.044);
        ball(0xffffff, 0.17 * i - 0.012, 0.706, 0.4, 0.022);
      }
      if ([0, 3, 4].includes(k))
        part(point, k === 4 ? gold : body, 0.305 * i, 1, 0, 0.16, 0.26, 0.17, -i * 0.23);
      if (wing) {
        ball(k === 2 ? 0xb7fffa : body, 0.54 * i, 0.66, -0.19, 0.15, 0.47, 0.07, -i * 0.92);
        ball(k === 2 ? ivory : 0xbc91fe, 0.54 * i, 0.47, -0.18, 0.13, 0.29, 0.06, -i * 1.55);
      }
      if (k === 5)
        for (let j = 0; j < 4; j++) {
          part(cube, 0x8f56bd, 0.44 * i, 0.32, j * 0.2 - 0.34, 0.28, 0.052, 0.055, i * 0.45);
          part(cube, ink, 0.73 * i, 0.22, j * 0.21 - 0.34, 0.045, 0.23, 0.048, i * 0.38);
        }
      if (k === 6)
        for (let j = 0; j < 3; j++) part(cube, ivory, i * 0.12, 0.16 + j * 0.105, 0.21, 0.125, 0.03, 0.03);
      if (k !== 7 && k !== 5) ball(k === 0 ? ivory : body, 0.235 * i, 0.113, 0.14, 0.135, 0.11, 0.18);
      if (k === 7) part(point, body, i * 0.21, 0.17, 0, 0.18, 0.23, 0.19, Math.PI);
      if (k === 3 || k === 0) part(point, ivory, 0.111 * i, 0.397, 0.375, 0.045, 0.086, 0.05, Math.PI);
    }
    if (k === 0) {
      ball(ivory, 0, 0.5, 0.38, 0.22, 0.125, 0.15);
      ball(ink, 0, 0.55, 0.52, 0.09, 0.063, 0.045);
    }
    if (k === 2 || k === 7) {
      ball(gold, 0, 1.15, 0, 0.24, 0.05, 0.19);
      ball(mint, 0, 0.33, 0.31, 0.105);
    }
    if (k === 4) {
      ball(gold, 0, 0.48, 0.36, 0.24, 0.12, 0.15);
      for (let j = 0; j < 3; j++) part(point, gold, 0, 0.98 - j * 0.14, -0.17 - j * 0.12, 0.12, 0.21, 0.12);
    }
  } else if (k < 13) {
    const c = [0xff4460, 0x5ec33a, 0xba6aed, gold, 0xed5367][k - 8];
    part(cube, 0x4aab64, 0, 0.35, 0, 0.046, 0.36, 0.046);
    for (const i of sides) ball(0x71d054, i * 0.18, 0.3, 0, 0.24, 0.09, 0.11, 0.55 * i);
    if (k === 10) {
      ball(ivory, 0, 0.58, 0, 0.17, 0.35, 0.17);
      ball(c, 0, 0.85, 0, 0.48, 0.27, 0.46);
      ball(ivory, 0.14, 0.97, 0.36, 0.085);
    } else if (k === 9) {
      ball(c, 0, 0.58, 0, 0.24, 0.58, 0.23);
      for (let i = 0; i < 4; i++) part(point, ivory, 0.21, 0.32 + 0.18 * i, 0.13, 0.05, 0.12, 0.04, -1);
    } else {
      for (let i = 0; i < 8; i++)
        ball(c, 0.26 * Math.cos(i * 0.785), 0.84 + 0.26 * Math.sin(i * 0.785), 0, 0.17, 0.17, 0.11);
      ball(k === 12 ? ink : 0x924927, 0, 0.84, 0.1, 0.245);
      if (k === 12)
        for (const i of sides) part(point, ivory, i * 0.1, 0.9, 0.32, 0.053, 0.125, 0.06, Math.PI);
    }
  } else if (k === 13) {
    part(point, 0x65ddff, 0, 0.64, 0, 0.32, 0.65, 0.34);
    part(point, 0xc4ffff, 0.09, 0.45, 0.13, 0.16, 0.46, 0.15, -0.3);
  } else if (k === 14) {
    ball(0x412966, 0, 0.48, 0, 0.53, 0.5, 0.48);
    for (const i of sides) ball(0xff67ee, i * 0.2, 0.58, 0.44, 0.106, 0.035, 0.04, 0.32 * i);
  } else if (k === 15) {
    for (let i = 0; i < 4; i++)
      ball(0x77d9ff, 0.24 * i, 0.55 + i * 0.06, 0, 0.14, 0.59 - i * 0.1, 0.1, -0.45);
  } else if (k === 16) part(point, ivory, 0, 0, 0, 0.17, 0.41, 0.15, Math.PI);
  else if (k === 17) ball(0x267e63, 0, 0, 0, 1, 0.78, 0.56);
  else if (k === 18) {
    ball(ivory, 0, 0, 0, 0.29);
    ball(0xac54f3, 0, 0, 0.22, 0.155);
  } else for (let i = 0; i < 6; i++) ball(0xee79d9, 0.13 * i, 0.08 * Math.sin(i), 0, 0.21 - 0.019 * i);
  const geo = mergeGeometries(parts);
  for (const g of [...parts, round, cube, point]) g.dispose();
  return geo;
}
const MINI_CACHE = new Map<string, T.BufferGeometry>();
const FLYING_KINDS = new Set([2, 3, 4, 7]);
const Z_LAYERS = [0.95, 1.38, -0.78, -1.24];
const Y_LAYERS = [0.06, 0.04, 0.62, 1.28];
const SIDES = [-1, 1] as const;

function cachedMiniature(kind: number, low: boolean) {
  const key = kind + (low ? ":L" : ":H");
  let g = MINI_CACHE.get(key);
  if (!g) {
    g = miniature(kind, low);
    MINI_CACHE.set(key, g);
  }
  return g;
}

export function formation(scene: T.Group, low: boolean) {
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.57 });
  const models: T.Mesh[] = [];
  let used = 0;
  function show(kind: number, x: number, y: number, z: number, size: number, turn = 0, tilt = 0) {
    const g = cachedMiniature(kind, low);
    let m = models[used++];
    if (!m) {
      m = new T.Mesh(g, material);
      models.push(m);
      scene.add(m);
    }
    if (m.geometry !== g) m.geometry = g;
    m.visible = true;
    m.position.set(x, y, z);
    m.scale.setScalar(size);
    m.rotation.set(0, turn, tilt);
  }
  function draw(r: Run, t: number, strike: number, hasPathModel = false) {
    used = 0;
    const v = r.v;
    const army = v.army;
    const perRow = army.length <= 4 ? 4 : army.length <= 10 ? 5 : 6;
    const spacing = army.length <= 4 ? 0.54 : army.length <= 10 ? 0.44 : 0.38;
    army.forEach((u, i) => {
      const row = Math.floor(i / perRow),
        col = i % perRow,
        count = Math.min(perRow, army.length - perRow * row);
      const x = -1.28 + (col - (count - 1) / 2) * spacing;
      const flying = FLYING_KINDS.has(u.kind);
      const bounce = Math.sin(t * 3 + i) * 0.045;
      const y = Y_LAYERS[row] ?? 1.28;
      const guarding = r.primary === 8 && v.order === 1;
      const lead = guarding && i === 0;
      const attack = guarding && !lead ? 0 : strike;
      const advance = attack * (v.order === 1 ? 0.16 : 0.72);
      const baseScale = army.length <= 3 ? 0.48 : army.length <= 8 ? 0.37 : 0.31;
      show(
        u.kind,
        lead ? -0.24 + advance : x + advance - (guarding ? 0.38 : 0),
        y + (flying ? 0.16 : 0) + Math.abs(bounce) + 0.17 * attack,
        lead ? 0.74 : (Z_LAYERS[row] ?? -1.24),
        baseScale * (1 + 0.1 * (u.level - 1)),
        0.48,
        -attack * 0.23 + bounce,
      );
    });
    if (r.primary === 7)
      v.garden.forEach((c, i) =>
        show(8 + c.kind, -2.85 + i * 0.66, 0.08, -1.08, 0.43 + 0.18 * c.age, 0, Math.sin(t + i) * 0.06),
      );
    if (r.primary === 1)
      for (let i = 0; i < v.ice; i++)
        show(13, -2.84 + i * 0.64, 0.28 + 0.14 * Math.sin(t + i), -1.07, 0.64, 0.3 * t);
    // Full-size socket and echo models replace these lightweight stand-ins.
    if (!hasPathModel && r.primary === 9)
      v.copies.forEach((_, i) =>
        show(14, -2.42 + 0.91 * i + strike, 0.58 + 0.15 * Math.sin(t + i), -1.3, 0.7, 0.32),
      );
    if (!hasPathModel && r.primary === 11)
      for (const id of v.body) {
        const x = -1.43 + 0.49 * strike;
        for (const side of SIDES) {
          if (id === 0)
            show(
              15,
              x + side * 0.78,
              0.62,
              -0.1,
              0.82,
              side < 0 ? Math.PI : 0,
              side * Math.sin(t * 4) * 0.26,
            );
          if (id === 1) show(16, x + 0.35 + side * 0.16, 0.72, 0.87, 0.49);
          if (id === 4)
            show(
              19,
              x + side * 0.82,
              0.56,
              0.3,
              0.82,
              side < 0 ? Math.PI : 0,
              side * (0.65 + 0.22 * Math.sin(t * 3)),
            );
        }
        if (id === 2) show(17, x - 0.24, 0.84, -0.4, 1.18);
        if (id === 3) show(18, x + 0.36, 1.41, 0.6, 0.64, 0.47);
      }
    if (r.primary === 5 && r.guard > 0)
      for (const side of SIDES)
        show(13, -1.35 + side * 0.86, 0.06, 0.67, 0.54 + Math.min(0.53, r.guard / 70), 0, -side * 0.2);
    for (let i = used; i < models.length; i++) models[i].visible = false;
  }
  return {
    draw,
    dispose() {
      for (const m of models) scene.remove(m);
      material.dispose();
    },
  };
}

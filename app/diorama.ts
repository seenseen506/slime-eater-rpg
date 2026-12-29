// V36 · Bake rigid ornamentation once. Only the parent transforms move each frame.
import * as T from "three";
const { sin, cos, PI } = Math;
const gold = 0xffba42,
  ivory = 0xffefac,
  ink = 0x322445;
const tones = [0x6ef4ae, 0x81e8ff, 0xff743f, 0xffcc60, 0xd997ff, 0x48f6db, 0xff56ad];
const dark = [0x216246, 0x2b5ea4, 0x952447, 0x9a472e, 0x63328b, 0x137b82, 0x593582];
const sides = [-1, 1];

class Carving {
  private xyz: number[] = [];
  private rgb: number[] = [];
  private tint = new T.Color();
  // A tapered, faceted lozenge with different highlights on the upper and lower planes.
  cut(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    tilt = 0,
    yaw = 0,
    waist = 0,
  ) {
    const a = cos(tilt),
      b = sin(tilt),
      u = cos(yaw),
      v = sin(yaw);
    this.tint.setHex(c);
    const point = (i: number, light: number) => {
      const dx = i === 0 ? w : i === 2 ? -w : 0,
        dy = i === 4 ? h : i === 5 ? -h : waist * h,
        dz = i === 1 ? d : i === 3 ? -d : 0;
      const xx = dx * a - dy * b;
      this.xyz.push(x + xx * u + dz * v, y + dy * a + dx * b, z + dz * u - xx * v);
      this.rgb.push(this.tint.r * light, this.tint.g * light, this.tint.b * light);
    };
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4,
        k = [0.94, 1.19, 0.82, 0.68][i];
      point(i, k);
      point(4, k);
      point(next, k);
      point(i, k * 0.61);
      point(next, k * 0.61);
      point(5, k * 0.61);
    }
  }
  ring(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    thick: number,
    segments: number,
    flat = false,
    start = 0,
    arc = 2 * PI,
  ) {
    for (let j = 0; j < segments; j++) {
      const a = start + ((j + 0.5) * arc) / segments,
        length = ((r * arc) / segments) * 0.61;
      if (flat) this.cut(c, x + sin(a) * r, y, z + cos(a) * r, length, thick, thick, 0, a);
      else this.cut(c, x + sin(a) * r, y + cos(a) * r, z, length, thick, thick, -a);
    }
  }
  finish(parent: T.Object3D, name: string) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(this.xyz, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(this.rgb, 3));
    const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
    mesh.name = name;
    parent.add(mesh);
    return mesh;
  }
}

// The legendary inventory starts at tier 4. Each jewel carries its own constellation.
const stones = [
  0xff4d72, 0x81ffff, 0xd98aff, 0xfeb74f, 0xef5439, 0xffef91, 0x91a4ff, 0x4ce3ff, 0xff448e, 0xfec358,
  0xff6687, 0xa3ffff, 0xff9654, 0xc598ff, 0x709fff, 0x8bf773, 0xfb67b3, 0xffba52,
];
export function starMantle(hero: T.Group, inventory: number[]) {
  const ids = inventory.filter((i) => i >= 32 && i < 32 + stones.length);
  if (!ids.length) return;
  const painter = new Carving();
  ids.forEach((id, i) => {
    const a = (i - (ids.length - 1) / 2) * Math.min(0.41, 5.9 / ids.length),
      x = 1.154 * sin(a),
      z = -1.105 * cos(a);
    const c = stones[id - 32];
    const y = 0.43 + 0.055 * (i % 2);
    painter.cut(ink, x, y, z, 0.134, 0.26, 0.098, 0, -a);
    painter.cut(gold, x * 1.048, y, z * 1.048, 0.115, 0.238, 0.091, 0, -a);
    painter.cut(c, x * 1.103, y, z * 1.103, 0.082, 0.184, 0.078, 0, -a);
    for (const d of sides)
      painter.cut(
        ivory,
        x * 1.064 + d * 0.16 * cos(a),
        y + 0.084,
        z * 1.064 + d * 0.16 * sin(a),
        0.024,
        0.081,
        0.025,
        -d * 0.54,
        -a,
      );
    for (let j = 0; j < 1 + ((id - 32) % 4); j++)
      painter.cut(c, x, y + 0.32 + 0.113 * j, z, 0.032, 0.049, 0.032);
  });
  const band = painter.finish(hero, "legendary-mantle");
  band.userData.relics = ids;
  return (t: number, attack: number) => {
    band.rotation.y = PI - 0.93 + sin(t * 1.36) * 0.24;
    band.position.y = 0.062 + 0.044 * sin(t * 2) + 0.1 * attack;
    band.scale.setScalar(1 + 0.035 * attack);
  };
}

// Species-specific dorsal profiles. Height, flare and dye are authored in model coordinates.
type Crest = "quill" | "petal" | "plate" | "twig" | "fin" | "comet" | "blade" | "scroll";
export const profiles: readonly [Crest, number, number, number][] = [
  ["quill", 0.83, 1.27, 0x6ab4c1],
  ["petal", 0.92, 0.77, 0xff855a],
  ["plate", 1.02, 0.93, 0xd0ed46],
  ["twig", 1.04, 1.12, 0x9ae33e],
  ["fin", 0.82, 1.24, 0xffcb36],
  ["twig", 1.11, 1.63, 0xffcd60],
  ["petal", 0.76, 0.73, 0xeac1ff],
  ["plate", 1.04, 1.13, 0x81cfff],
  ["blade", 0.94, 0.85, 0xae97ff],
  ["comet", 0.96, 0.87, 0xe8fcff],
  ["scroll", 0.91, 1.21, 0x69efeb],
  ["blade", 1.09, 1.67, 0xa6f6ff],
  ["fin", 0.78, 0.83, 0xff983c],
  ["quill", 0.8, 1.08, 0xff4435],
  ["comet", 0.76, 1.28, 0xffca1d],
  ["plate", 1.1, 0.98, 0xef5540],
  ["fin", 1.02, 1.31, 0xffb248],
  ["plate", 1.22, 1.53, 0xff7f21],
  ["blade", 0.97, 0.64, 0xffb638],
  ["scroll", 0.69, 1.15, 0x4bffcf],
  ["quill", 0.77, 0.91, 0xffe07b],
  ["plate", 1.03, 1.16, 0x3fe2cc],
  ["fin", 0.71, 0.92, 0xe48643],
  ["blade", 1.11, 1.39, 0x79edd7],
  ["comet", 0.73, 0.93, 0xb894ff],
  ["scroll", 0.61, 1.19, 0x66ffed],
  ["quill", 0.89, 1.16, 0xc074ff],
  ["blade", 1.05, 0.61, 0xe959a0],
  ["plate", 0.86, 1.22, 0x9aa2e7],
  ["scroll", 1.06, 1.52, 0xcb75ff],
  ["fin", 0.86, 1.09, 0x54e3c6],
  ["quill", 0.97, 1.21, 0xb8c8d7],
  ["plate", 0.96, 1.18, 0xffd253],
  ["scroll", 0.83, 1.36, 0x80ecff],
  ["blade", 1.04, 1.29, 0xfff5b4],
  ["fin", 1.23, 1.55, 0xf373cd],
  ["petal", 0.78, 0.56, 0x89ed51],
  ["twig", 0.69, 0.83, 0xff887a],
  ["blade", 0.8, 1.39, 0xd1ff72],
  ["quill", 1.06, 1.43, 0xe9ae59],
  ["fin", 0.62, 0.73, 0x94eaff],
  ["scroll", 0.88, 1.18, 0xb397ff],
  ["plate", 0.95, 1.07, 0x7ae1ff],
  ["blade", 0.73, 1.21, 0xbeedff],
  ["plate", 0.75, 0.66, 0xff9b47],
  ["comet", 0.59, 1.12, 0xff6537],
  ["quill", 1.05, 1.04, 0xe94b43],
  ["plate", 1.14, 1.35, 0xff9535],
  ["quill", 0.57, 1.19, 0xffc979],
  ["scroll", 0.61, 0.89, 0x62e4e8],
  ["blade", 1.05, 1.18, 0xffedc0],
  ["fin", 0.94, 1.42, 0xffbf30],
  ["quill", 0.93, 0.69, 0xaa84ff],
  ["comet", 0.61, 0.82, 0x84ffda],
  ["blade", 0.75, 1.32, 0xe477ef],
  ["petal", 1.22, 1.38, 0xfe91da],
  ["fin", 0.88, 0.88, 0xffc35a],
  ["scroll", 0.87, 1.15, 0x92e8ff],
  ["blade", 0.87, 1.42, 0xeeffdf],
  ["twig", 0.98, 1.34, 0x6dffe6],
  ["comet", 1.08, 1.41, 0xf452b9],
];
export function speciesRegion(id: number) {
  return id === 60 ? 6 : id >= 36 ? Math.floor((id - 36) / 4) : Math.floor(id / 6);
}
export function isSovereign(id: number) {
  return id === 60 || (id < 36 ? id % 6 === 5 : id % 4 === 3);
}

export function decorateFoe(root: T.Group, id: number, elite: boolean, low: boolean) {
  const [style, w, y, c] = profiles[id],
    z = speciesRegion(id);
  const boss = isSovereign(id);
  const paint = new Carving();
  for (const d of sides) {
    const x = d * w * 0.79;
    // Anchor the ornaments behind the shoulders, leaving the face and telegraphs clear.
    const base = (
      xx: number,
      yy: number,
      r: number,
      h: number,
      angle: number,
      dye: number,
      depth = -0.42,
    ) => {
      paint.cut(dye, x + d * xx, y + yy, depth, r, h, r * 0.75, -angle * d, 0, -0.28);
    };
    switch (style) {
      case "quill":
        for (let i = 0; i < 3; i++)
          base(i * 0.095, -i * 0.155, 0.091, 0.34 - i * 0.04, 0.74 + i * 0.25, i === 0 ? c : dark[z]);
        break;
      case "petal":
        for (let i = 0; i < 3; i++) base(0.14 * sin(i * 1.1), 0.15 * cos(i * 1.1), 0.123, 0.221, i * 1.1, c);
        base(0, 0, 0.116, 0.125, 0, ivory, -0.32);
        break;
      case "plate":
        for (let i = 0; i < 3; i++)
          base(
            0.09 - i * 0.026,
            0.17 - i * 0.2,
            0.21 - i * 0.029,
            0.255,
            0.39,
            i === 1 ? c : dark[z],
            -0.35 + i * 0.06,
          );
        break;
      case "twig":
        base(0, 0.17, 0.068, 0.407, 0.4, gold);
        base(0.21, 0.27, 0.047, 0.226, 1.07, gold);
        base(0.34, 0.37, 0.074, 0.125, 0.76, c);
        base(0.13, 0.59, 0.088, 0.138, 0.18, c);
        break;
      case "fin":
        for (let i = 0; i < 4; i++)
          base(0.11, 0.165 - i * 0.1, 0.125, 0.384 - i * 0.038, 0.59 + i * 0.43, i % 2 ? dark[z] : c);
        break;
      case "comet":
        for (let i = 0; i < 5; i++)
          base(0.27 * sin(i * 0.55), 0.31 * cos(i * 0.55), 0.095 - 0.013 * i, 0.143 - 0.019 * i, 0.11 * i, c);
        break;
      case "blade":
        base(0.051, 0.031, 0.086, 0.48, 0.68, c);
        base(0.12, -0.23, 0.07, 0.31, 1.34, ivory);
        break;
      case "scroll":
        paint.ring(c, x, y, -0.4, 0.289, 0.047, low ? 10 : 15, false, -d * 1.07, PI * 1.6);
        base(0, 0, 0.073, 0.152, 0, ivory);
        break;
    }
    if (elite) {
      for (let i = 0; i < 3; i++)
        base(0.094 * i, 0.33 - i * 0.092, 0.089, 0.287 - i * 0.028, 0.21 + i * 0.36, gold, -0.19);
      base(0.124, 0.197, 0.125, 0.187, 0, ink, -0.09);
      base(0.124, 0.197, 0.082, 0.144, 0, 0xff436b, -0.028);
    }
  }
  const crest = paint.finish(root, "crest-" + id);
  crest.userData.elite = elite;
  const phase = boss ? ascend(root, z, low) : null;
  return (t: number, attack: number, stage: number) => {
    crest.position.y = 0.036 * sin(t * 2.6 + id) - 0.073 * attack;
    crest.rotation.x = attack * 0.17;
    if (phase) {
      phase.visible = stage >= 2;
      const pulse = 0.028 * sin(t * 2.3) + attack * 0.047;
      phase.scale.set(1 + pulse, stage === 3 ? 1.07 : 1, 1);
      phase.rotation.z = 0.039 * sin(t * 1.8);
    }
  };
}

function ascend(root: T.Group, z: number, low: boolean) {
  const art = new Carving(),
    c = tones[z];
  for (const d of sides) {
    for (let i = 0; i < 5; i++) {
      const a = i * 0.39;
      switch (z) {
        case 0: // bifurcated blooming antlers
          art.cut(gold, d * (0.62 + 0.173 * i), 1.56 + 0.15 * i, -0.59, 0.089, 0.234, 0.074, -d * 0.87);
          art.cut(c, d * (0.6 + 0.17 * i), 1.82 + 0.15 * i, -0.58, 0.093, 0.237, 0.089, 0.25 * d);
          break;
        case 1: // a fan of ice lances
          art.cut(
            i % 2 ? c : ivory,
            d * (0.62 + 0.19 * i),
            2.06 - i * 0.175,
            -0.65,
            0.14,
            0.76 - i * 0.042,
            0.1,
            -d * (0.24 + a * 0.85),
          );
          break;
        case 2: // basalt pauldrons split by a molten seam
          art.cut(dark[z], 1.19 * d, 1.21 + i * 0.21, -0.55, 0.394, 0.326, 0.31, -d * 0.57);
          art.cut(c, 1.43 * d, 1.23 + i * 0.21, -0.3, 0.128, 0.18, 0.08, -d * 0.8);
          break;
        case 3: // two arched scorpion tails
          art.cut(gold, d * (1 + 0.45 * sin(a)), 1.12 + 0.295 * i, -0.66, 0.146, 0.26, 0.125, d * (a - 0.95));
          if (i === 4) art.cut(c, 1.25 * d, 2.56, -0.66, 0.128, 0.39, 0.13, d * 1.11);
          break;
        case 4: // torn spectral veil
          art.cut(
            i % 2 ? c : dark[z],
            d * (0.75 + 0.21 * i),
            1.71 + 0.24 * sin(i * 1.6),
            -0.63,
            0.147,
            0.69 - i * 0.044,
            0.156,
            d * 0.21,
          );
          break;
        case 5: // doubled dragon pinions
          art.cut(
            i % 2 ? gold : c,
            d * (0.85 + 0.146 * i),
            1.97 - 0.24 * i,
            -0.77,
            0.128,
            0.68 - 0.052 * i,
            0.12,
            -d * (0.61 + i * 0.235),
          );
          break;
        default:
          art.cut(ivory, 1.47 * sin(a) * d, 1.55 + 1.18 * cos(a), -0.82, 0.105, 0.28, 0.103, -a * d);
      }
    }
  }
  if (z === 6 || z === 4) art.ring(z === 6 ? gold : c, 0, 1.54, -0.8, 1.35, 0.05, low ? 24 : 44);
  const m = art.finish(root, "phase-two-" + z);
  m.visible = false;
  return m;
}

// The player's weather modifier and regional wildlife are independent.
export function weatherLayer(parent: T.Object3D, region: number, weather: number, low: boolean) {
  const count = low ? 18 : 42;
  const color = [0x81e7ff, 0xd3c6ff, 0xff9679, 0xffef87, 0x9bff7d, 0xffdbac][weather];
  const flakes = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.71, depthWrite: false }),
    count,
  );
  flakes.name = "weather-" + weather;
  flakes.frustumCulled = false;
  flakes.instanceMatrix.setUsage(T.DynamicDrawUsage);
  parent.add(flakes);
  const pivot = new T.Object3D();
  const wind = [-0.27, 0.058, -0.182, 0.099, 0.035, -0.39][weather];
  const shape = [
    [0.016, 0.117, -0.29],
    [0.056, 0.056, 0],
    [0.029, 0.107, 1.07],
    [0.029, 0.092, 0.08],
    [0.126, 0.036, 0.22],
    [0.018, 0.235, -0.85],
  ][weather];
  const wildlife = new Carving();
  const tint = [0xffcb58, 0xe7ffff, 0xff733b, 0xffbc55, 0x8dffcd, 0xfddf8a][region];
  for (let j = 0; j < (low ? 4 : 9); j++) {
    const x = sin(j * 5.3) * 4.5,
      y = 0.81 + sin(j * 4.17) * 1.49,
      z = -3.4 - (j % 3) * 0.55;
    for (const d of sides) {
      if (region === 0) wildlife.cut(tint, x + 0.063 * d, y, z, 0.063, 0.105, 0.014, -d * 0.71);
      if (region === 1)
        for (let k = 0; k < 3; k++) wildlife.cut(tint, x, y, z, 0.018, 0.104, 0.023, (k * PI) / 3);
      if (region === 2)
        wildlife.cut(
          d === 1 ? 0xffcd65 : tint,
          x + 0.026 * d,
          y + 0.025 * d,
          z,
          0.042,
          0.122,
          0.034,
          -d * 0.3,
        );
      if (region === 3) wildlife.cut(tint, x + 0.21 * d, y + 0.014 * d, z, 0.27, 0.024, 0.049, d * 0.13);
      if (region === 4) wildlife.cut(d === 1 ? 0xb26cf8 : tint, x, y + 0.093 * d, z, 0.065, 0.106, 0.062);
      if (region === 5) wildlife.cut(tint, x + 0.106 * d, y, z, 0.133, 0.058, 0.071, d * 0.44);
    }
  }
  const life = wildlife.finish(parent, "habitat-" + region);
  const tick = (time: number, visible: boolean) => {
    life.visible = flakes.visible = visible;
    if (!visible) return;
    life.position.set(sin(time * 0.55) * 0.41, 0.41 + 0.39 * sin(time * 0.77), 0.13 * sin(time));
    for (let i = 0; i < count; i++) {
      const u = (i * 0.618 + time * wind * (0.77 + (i % 5) * 0.095)) % 1;
      const f = u < 0 ? u + 1 : u;
      pivot.position.set(
        ((i * 7.13) % 11) - 5.5 + sin(time * 0.87 + i) * 0.31 + (f - 0.5) * shape[2] * 3.5,
        f * 5.13 - 0.44,
        -1.6 - (i % 9) * 0.54,
      );
      const size = (0.63 + 0.34 * sin(i * 27.1 + time)) * Math.min(1, f * 8, (1 - f) * 8);
      pivot.scale.set(shape[0] * size, shape[1] * size, 0.018 * size);
      pivot.rotation.set(0, 0, shape[2] + (weather === 1 ? time * 0.65 : 0));
      pivot.updateMatrix();
      flakes.setMatrixAt(i, pivot.matrix);
    }
    flakes.instanceMatrix.needsUpdate = true;
  };
  tick(0, true);
  return tick;
}

export function bossCourt(parent: T.Object3D, id: number, low: boolean) {
  const zone = speciesRegion(id),
    c = tones[zone],
    stone = dark[zone];
  const temple = new Carving(),
    fires = new Carving();
  temple.ring(c, 0, 0.024, 0, 2.68, 0.019, low ? 40 : 64, true);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    temple.cut(i % 3 ? c : ivory, 2.83 * sin(a), 0.023, 2.83 * cos(a), 0.086, 0.015, 0.194, 0, a);
  }
  // An open proscenium behind the playable disc. No posts in front of the combatants.
  for (const side of sides) {
    for (let j = 0; j < 2; j++) {
      const x = side * (2.46 + j * 1.17),
        z = -2.69 + j * 0.79,
        h = j ? 1.08 : 1.81;
      temple.cut(ink, x, 0.43, z, 0.54, 0.91, 0.56);
      temple.cut(stone, x, h * 0.49, z, 0.324, h * 0.94, 0.37, 0, 0, 0.19);
      temple.cut(gold, x, h, z, 0.419, 0.181, 0.366);
      for (const d of sides) {
        switch (zone) {
          case 0:
            temple.cut(0x805139, x + d * 0.234, h + 0.25, z, 0.11, 0.64, 0.141, -d * 0.58);
            temple.cut(c, x + d * 0.47, h + 0.61, z, 0.22, 0.41, 0.194, -d * 0.75);
            break;
          case 1:
            temple.cut(c, x + d * 0.21, h + 0.42, z, 0.163, 0.66, 0.24, -d * 0.4, 0, -0.45);
            break;
          case 2:
            temple.cut(0x5d3440, x + d * 0.27, h + 0.22, z, 0.155, 0.46, 0.223, -d * 0.34);
            for (let k = 0; k < 4; k++)
              temple.cut(c, x + d * 0.11, k * 0.21 + 0.44, z + 0.235, 0.033, 0.16, 0.08, d * 0.25);
            break;
          case 3:
            temple.cut(gold, x + d * 0.18, h + 0.42, z, 0.224, 0.731, 0.224, d * 0.245, 0, -0.55);
            temple.cut(ink, x, h + 0.38, z + 0.204, 0.23, 0.101, 0.11);
            break;
          case 4:
            temple.cut(stone, x + d * 0.279, h - 0.1, z, 0.12, 0.692, 0.124, -d * 0.19);
            temple.ring(c, x, h + 0.37, z, 0.394, 0.044, 16, false, d * 1.61, PI * 0.79);
            break;
          case 5:
            for (let k = 0; k < 4; k++)
              temple.cut(
                k % 2 ? c : gold,
                x + d * (0.13 + 0.061 * k),
                h + 0.58 - k * 0.152,
                z,
                0.102,
                0.389,
                0.119,
                -d * (0.31 + 0.3 * k),
              );
            break;
          default:
            temple.ring(c, x, h + 0.52, z, 0.469, 0.05, 20, false, d * 1.57, PI * 0.93);
            break;
        }
      }
      fires.cut(c, x, h + 0.366, z + 0.32, 0.164, 0.302, 0.15);
      fires.cut(ivory, x, h + 0.34, z + 0.46, 0.068, 0.171, 0.078);
    }
  }
  temple.finish(parent, "sanctuary-" + id);
  const flames = fires.finish(parent, "beacons");
  return (t: number, phase: number) => {
    flames.position.y = 0.077 * sin(t * 2.5) + 0.06 * (phase - 1);
    flames.material.color.setHex(phase > 1 ? 0xffb181 : 0xffffff);
  };
}

// Reserve the right edge for the desktop HUD. Pair encounters keep their own depth lanes.
export function combatFraming(aspect: number, wide: boolean, pair: boolean, boss: boolean, zoom = 1) {
  const width = pair ? (boss ? 10.06 : 8.45) : boss ? 8.76 : 7.56;
  const fit = (5.32 * aspect * (wide ? 0.612 : 1)) / width;
  return Math.min((pair ? 0.843 : boss ? 0.872 : 0.925) * zoom, fit);
}
export function battleSlot(pair: boolean, i: number, big: boolean) {
  return pair
    ? { x: i === 0 ? 0.59 : 2.34, z: i === 0 ? -0.94 : 0.56, scale: big ? 0.76 : 0.678 }
    : { x: 1.49, z: 0, scale: big ? 0.937 : 0.946 };
}

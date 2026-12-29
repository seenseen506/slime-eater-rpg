import {
  BoxGeometry,
  HemisphereLight,
  DirectionalLight,
  type Object3D,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DodecahedronGeometry,
  DoubleSide,
  Float32BufferAttribute,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  OrthographicCamera,
  Scene,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import type { places as locations } from "./hamlet";

// Bake flat lighting and the transforms into batches. The island is one draw call.
// X is east, +Z faces the camera. 0.6 Z - 0.8 Y is screen-down.
export function makeVillage(tall: boolean, places: typeof locations) {
  const w = tall ? 12 : 20,
    h = tall ? 15 : 12.5;
  const scene = new Scene(),
    camera = new OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);
  camera.position.set(0, 24, 32);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const cube = new BoxGeometry(),
    stone = new DodecahedronGeometry(0.5),
    rock = new IcosahedronGeometry(0.5),
    gem = new OctahedronGeometry(0.5),
    drum = new CylinderGeometry(0.5, 0.5, 1, 12),
    cone = new CylinderGeometry(0.035, 0.5, 1, 10),
    ring = new TorusGeometry(0.45, 0.05, 6, 28);
  const shapes = [cube, stone, rock, gem, drum, cone, ring];
  const mat = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
  let coords: number[] = [],
    colors: number[] = [];
  const batch = () => {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(coords, 3));
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    coords = [];
    colors = [];
    const m = new Mesh(g, mat);
    scene.add(m);
    return m;
  };
  let seed = 341;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const light = new Vector3(-0.52, 0.8, 0.33).normalize(),
    a = new Vector3(),
    b = new Vector3(),
    c = new Vector3(),
    normal = new Vector3(),
    color = new Color();
  const transform = new Matrix4(),
    basis = new Matrix4(),
    size = new Vector3();
  function origin(x = 0, z = 0, angle = 0, s = 1) {
    basis.makeRotationY(angle).scale(size.setScalar(s)).setPosition(x, 0, z);
  }
  function part(
    g: BufferGeometry,
    tint: string,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    rz = 0,
    rx = 0,
  ) {
    transform.makeRotationZ(rz);
    if (rx) transform.multiply(new Matrix4().makeRotationX(rx));
    transform
      .scale(size.set(sx, sy, sz))
      .setPosition(x, y, z)
      .premultiply(basis);
    color.set(tint);
    const pos = g.getAttribute("position"),
      idx = g.index;
    for (let i = 0; i < (idx?.count ?? pos.count); i += 3) {
      a.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(transform);
      b.fromBufferAttribute(pos, idx ? idx.getX(i + 1) : i + 1).applyMatrix4(transform);
      c.fromBufferAttribute(pos, idx ? idx.getX(i + 2) : i + 2).applyMatrix4(transform);
      coords.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      normal.subVectors(b, a).cross(c.sub(a)).normalize();
      const sun = Math.max(0, normal.dot(light)),
        k = 0.47 + 0.59 * sun + 0.12 * normal.y;
      for (let j = 0; j < 3; j++)
        colors.push(color.r * k * (0.92 + sun * 0.14), color.g * k, color.b * (k * 0.78 + 0.21) + 0.009);
    }
  }
  type Args = [string, number, number, number, number, number, number, number?, number?];
  const box = (...v: Args) => part(cube, ...v),
    ball = (...v: Args) => part(stone, ...v),
    disk = (...v: Args) => part(drum, ...v);
  const bone = "#ffe9b4",
    gold = "#ffb947",
    lightGold = "#ffec84",
    wood = "#9f5332",
    ink = "#422740",
    slate = "#535073",
    ice = "#63f8ec",
    leaf = "#2eaa76";
  const at = places.map((p) => {
    const [x, y] = tall ? p.tall : p.wide;
    return [(x / 100 - 0.5) * w, ((y / 100 - 0.5) * h) / 0.6];
  });
  const rx = w * 0.493,
    rz = h * 0.612;
  // Terraced grassy mesa, basalt columns and hanging vines.
  for (let i = 0; i < 58; i++) {
    const t = (i * Math.PI) / 29,
      x = rx * Math.cos(t),
      z = rz * Math.sin(t);
    const d = 1.1 + rand() * 1.2;
    part(
      rock,
      i % 2 ? "#674470" : "#875070",
      x * 0.91,
      -d * 0.52 - 0.49,
      z * 0.9,
      2,
      d + 1.4,
      2,
      rand() * 0.4,
    );
    if (z > 0 && Math.abs(x) < 1.7) continue;
    ball("#4c9371", x * 0.968, -0.47, z * 0.96, 1.2, 1.1, 1.3);
    ball(i % 2 ? "#76c866" : "#99d661", x * 0.973, -0.22, z * 0.98, 1.03, 0.55, 1.26);
    if (i % 3 === 0) ball(leaf, x * 1.025, -0.91, z * 1.02, 0.28, 1.5, 0.33);
  }
  disk("#875666", 0, -0.92, 0, rx * 2, 1.62, rz * 2);
  disk("#98d961", 0, -0.25, 0, rx * 2.025, 0.5, rz * 2.03);
  disk("#abdf69", 0, 0.005, 0, rx * 1.81, 0.025, rz * 1.78);
  // Meandering trails with uneven pale paving stones.
  for (const [x, z] of at) {
    const n = Math.ceil(Math.hypot(x, z) / 0.34);
    for (let j = 1; j <= n; j++) {
      const p = j / n,
        u = x * p + 0.24 * Math.sin(p * 5),
        v = z * p + 0.18 * Math.cos(p * 6);
      disk("#ecb868", u, 0.021, v, 1, 0.038, 1);
      disk(j % 3 ? "#ffd98c" : "#ffe8a1", u + 0.12 * rand(), 0.042 + rand() * 0.006, v, 0.59, 0.028, 0.4);
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = side * (0.52 + i * 0.29),
        z = rz * 0.95;
      box(i === 0 ? "#a9fffb" : "#49dbee", x, 0.09, z - 0.48, 0.33, 0.18, 2.68);
      box(i === 1 ? "#30b8eb" : "#68efff", x, -1.04, z + 0.75, 0.31, 2.06, 0.3);
      ball("#deffff", x, -1.93, z + 0.8, 0.65, 0.44, 0.7);
    }
  }
  // Pines, berry shrubs and wildflowers along the rim.
  for (let i = 0; i < 79; i++) {
    const t = i * 2.4,
      x = rx * 0.91 * Math.cos(t),
      z = rz * 0.91 * Math.sin(t);
    if (
      (z > 0 && Math.abs(x) < 1.95) ||
      at.some(([u, v]) => Math.hypot(u - x, v - z) < 1.65) ||
      Math.abs(x) < 1.45
    )
      continue;
    const s = 0.52 + rand() * 0.65;
    if (i % 3 === 0 || z < -2) {
      box(wood, x, 0.36, z, 0.14, 0.7, 0.14);
      for (let j = 0; j < 3; j++)
        part(
          cone,
          ["#18745f", "#28ac70", "#78d659"][j],
          x,
          (0.61 + j * 0.34) * s,
          z,
          (1 - j * 0.15) * s,
          0.92 * s,
          (1 - j * 0.15) * s,
        );
    } else ball(i % 2 ? "#54c063" : "#299569", x, 0.2, z, s, 0.7 * s, s);
  }
  for (let i = 0; i < 190; i++) {
    const x = (rand() - 0.5) * rx * 1.77,
      z = (rand() - 0.5) * rz * 1.78;
    if ((x / rx) ** 2 + (z / rz) ** 2 > 0.78 || Math.hypot(x, z) < 1.6) continue;
    box("#61b453", x, 0.09, z, 0.06, 0.21, 0.07, 0.3);
    if (i % 4) part(rock, ["#fffadc", "#ff7e85", "#fff582"][i % 3], x, 0.205, z, 0.18, 0.16, 0.17);
  }
  const base = (i: number, s = 1) => {
    const [x, z] = at[i];
    origin(x, z, -x * 0.044, s * (tall ? 0.88 : 1));
    disk("#6ea954", 0.27, 0.05, -0.18, 3.51, 0.05, 2.74);
    disk("#ba7953", 0, 0.102, 0, 2.94, 0.13, 2.23);
    disk("#ffe095", 0, 0.184, 0, 2.87, 0.08, 2.2);
    for (let j = 0; j < 2; j++)
      box(j ? bone : "#cf9460", 0, 0.08 + j * 0.07, 1.25 - j * 0.17, 1.22 - j * 0.09, 0.13, 0.3);
  };
  function cottage(paint: string, roof: string, trim: string) {
    box(paint, 0, 0.88, 0, 2.17, 1.34, 1.54);
    box(wood, 0, 0.36, 0, 2.28, 0.22, 1.65);
    for (const x of [-1, 1]) {
      box(wood, x, 0.95, 0.78, 0.14, 1.21, 0.14);
      box(wood, x, 0.95, -0.77, 0.14, 1.21, 0.14);
      box(ink, x * 0.69, 1, 0.79, 0.41, 0.55, 0.11);
      box(lightGold, x * 0.69, 1, 0.858, 0.3, 0.4, 0.05);
      box(wood, x * 0.69, 1, 0.903, 0.04, 0.47, 0.035);
    }
    box(ink, 0, 0.75, 0.84, 0.73, 1.12, 0.16);
    for (let i = -1; i <= 1; i++) box(wood, i * 0.19, 0.72, 0.95, 0.17, 0.91, 0.1);
    ball(gold, 0.16, 0.68, 1.04, 0.15, 0.16, 0.1);
    for (let i = 0; i < 5; i++) {
      box(i % 2 ? roof : trim, 0, 1.47 + i * 0.19, 0, 2.77 - i * 0.07, 0.22, 2.1 - i * 0.41);
      for (const x of [-1, 1])
        box(gold, x * (1.32 - i * 0.036), 1.49 + i * 0.19, 0, 0.12, 0.22, 2.12 - i * 0.41);
    }
    box(wood, 0, 2.36, 0, 2.78, 0.15, 0.28);
  }
  // Origin tree. Split roots, tiered jade crown, pendant soul stones.
  base(0, tall ? 1.1 : 1.04);
  disk("#42bea1", 0, 0.26, 0, 2.46, 0.13, 1.88);
  for (const side of [-1, 1]) {
    box(wood, side * 0.56, 0.49, 0.23, 1.19, 0.38, 0.47, -side * 0.32);
    box(wood, side * 0.51, 1.54, 0, 0.42, 1.48, 0.47, -side * 0.82);
    box(gold, side * 1.15, 1.57, 0.45, 0.05, 0.65, 0.05);
    part(gem, ice, side * 1.15, 1.21, 0.45, 0.36, 0.51, 0.36);
  }
  disk(wood, 0, 1.21, 0, 0.72, 2.1, 0.72);
  for (let i = 0; i < 10; i++) {
    const x = Math.cos(i * 2.4),
      z = Math.sin(i * 2.4);
    ball(
      ["#22b875", "#52db7c", "#abeb65"][i % 3],
      x * (i < 6 ? 1 : 0.68),
      2.16 + (i < 6 ? 0 : 0.52),
      z * 0.7,
      1.58,
      1.38,
      1.47,
    );
  }
  ball("#d0f664", 0, 3.04, 0, 1.8, 1.33, 1.45);
  for (let i = 0; i < 9; i++)
    part(
      gem,
      lightGold,
      Math.sin(2.4 * i) * 1.24,
      2.23 + (i % 3) * 0.28,
      1.19 - (i % 2) * 0.16,
      0.2,
      0.34,
      0.2,
    );
  part(gem, gold, 0, 1.11, 0.53, 0.74, 0.91, 0.29);
  part(gem, ice, 0, 1.15, 0.62, 0.48, 0.63, 0.28);
  // Potion laboratory with a glass alembic, brass bands and stopper.
  base(1);
  cottage("#b6f6e4", "#277c93", "#33beba");
  ball("#73f7ee", 0, 2.48, 0, 1.28, 1.25, 1.2);
  disk("#21819c", 0, 2.35, 0, 1.31, 0.2, 1.28);
  disk("#d5fff9", 0, 3.03, 0, 0.54, 0.72, 0.54);
  disk(gold, 0, 3.34, 0, 0.76, 0.18, 0.76);
  disk(wood, 0, 3.51, 0, 0.47, 0.22, 0.47);
  ball("#e6ffea", -0.29, 2.76, 0.45, 0.26, 0.25, 0.22);
  // The smithy with a hot furnace, crossed hammers and vents.
  base(2);
  cottage("#df8960", "#aa3541", "#e95535");
  box(slate, 0.85, 2.28, 0, 0.58, 1.48, 0.56);
  box(ink, 0.85, 3.06, 0, 0.78, 0.28, 0.77);
  box("#ff8646", 0.85, 3.21, 0, 0.52, 0.03, 0.48);
  box("#ff582d", 0, 0.64, 1.04, 0.58, 0.72, 0.08);
  part(cone, "#ffe452", 0, 0.58, 1.13, 0.47, 0.76, 0.33);
  for (const d of [-1, 1]) {
    box(wood, 0.12 * d, 2.35, 0.74, 0.16, 1.62, 0.15, -d * 0.73);
    box(slate, d * 0.61, 2.91, 0.73, 0.88, 0.43, 0.47, -d * 0.73);
    box(gold, d * 0.61, 2.91, 0.735, 0.21, 0.47, 0.49, -d * 0.73);
  }
  // Temple colonnade and an amethyst suspended in its halo.
  base(3);
  for (let j = 0; j < 3; j++)
    box(j === 1 ? gold : bone, 0, 0.25 + j * 0.13, 0, 2.71 - j * 0.23, 0.18, 1.83 - j * 0.12);
  for (const x of [-1, 1])
    for (const z of [-0.46, 0.46]) {
      disk(bone, x * 0.88, 1.38, z, 0.28, 1.66, 0.28);
      for (const y of [0.66, 2.1]) disk(gold, x * 0.88, y, z, 0.46, 0.22, 0.46);
    }
  box(bone, 0, 2.29, 0, 2.61, 0.23, 1.59);
  for (let j = 0; j < 4; j++)
    box(j % 2 ? "#a461de" : "#7046bb", 0, 2.5 + 0.16 * j, 0, 2.86 - j * 0.63, 0.16, 1.86 - j * 0.34);
  part(gem, lightGold, 0, 3.31, 0, 0.45, 0.84, 0.45);
  part(ring, gold, 0, 1.51, 0.74, 1.32, 1.32, 1.32);
  part(gem, "#ed9bff", 0, 1.55, 0.82, 0.78, 1.33, 0.79);
  // Archive with a pitched blue roof and a giant illuminated book.
  base(4);
  cottage(bone, "#38497d", "#4077bb");
  for (const side of [-1, 1]) {
    box("#873045", side * 0.45, 2.41, 0.21, 1.05, 0.21, 1.29, side * 0.29);
    box(bone, side * 0.45, 2.55, 0.21, 0.94, 0.22, 1.21, side * 0.29);
    for (let j = 0; j < 3; j++)
      box("#b68b5c", side * 0.46, 2.683, 0.52 - j * 0.28, 0.61, 0.04, 0.06, side * 0.29);
  }
  box("#fa5943", 0, 2.33, 0.46, 0.18, 0.16, 1.45);
  // Sparring arena, target and red pennants.
  base(5, 1.07);
  disk(wood, 0, 0.3, 0, 2.7, 0.2, 2.2);
  disk("#ffcf76", 0, 0.42, 0, 2.52, 0.07, 2.05);
  for (const d of [-1, 1]) {
    box(wood, d * 1.13, 1.42, -0.41, 0.14, 2.34, 0.14);
    box("#f84746", d * 1.31, 2.18, -0.41, 0.55, 0.74, 0.09);
    part(gem, lightGold, d * 1.13, 2.68, -0.41, 0.25, 0.41, 0.25);
    for (let i = 0; i < 3; i++) box(wood, d * 1.07, 0.66, i * 0.4 - 0.13, 0.18, 0.53, 0.17);
  }
  box(wood, 0, 0.95, 0, 0.25, 1.26, 0.25);
  for (let i = 0; i < 5; i++)
    disk(
      [ink, "#e13836", bone, "#e13836", lightGold][i],
      0,
      1.68,
      i * 0.061,
      1.69 - 0.33 * i,
      0.175,
      1.69 - 0.33 * i,
      0,
      Math.PI / 2,
    );
  // Star gate with concentric stone and light rings.
  base(6, 1.1);
  for (const d of [-1, 1]) {
    box(slate, d * 1.16, 1.22, 0, 0.48, 2.11, 0.69);
    for (const y of [0.52, 2.13]) box(gold, d * 1.16, y, 0, 0.59, 0.19, 0.81);
    part(gem, ice, d * 1.16, 2.59, 0, 0.54, 0.86, 0.57);
  }
  disk("#393baf", 0, 1.49, 0, 2.46, 0.19, 2.46, 0, Math.PI / 2);
  for (let i = 0; i < 4; i++) {
    const d = 2.7 - i * 0.23;
    part(ring, [ink, gold, "#28ebea", "#99ffff"][i], 0, 1.49, 0.19, d, d, d);
  }
  part(gem, lightGold, 0, 2.98, 0.18, 0.71, 0.84, 0.55);
  // Central fountain.
  origin();
  disk("#a77558", 0, 0.15, 0, 3.07, 0.23, 3.07);
  disk(bone, 0, 0.3, 0, 2.87, 0.18, 2.87);
  disk("#2ecbcd", 0, 0.41, 0, 2.55, 0.08, 2.55);
  disk("#86fdef", 0, 0.46, 0, 2.12, 0.03, 2.12);
  const land = batch();
  // Slime and portal are independent batches so motion costs no geometry allocations.
  ball("#50e6af", 0, 0.5, 0, 1.75, 1.46, 1.54);
  ball("#aaffcd", -0.29, 0.92, 0.48, 0.42, 0.23, 0.35);
  for (const x of [-0.31, 0.31]) {
    ball(ink, x, 0.62, 0.7, 0.185, 0.34, 0.15);
    ball("#fffced", x - 0.012, 0.71, 0.78, 0.09, 0.11, 0.08);
    ball("#ff91a5", x * 1.58, 0.46, 0.63, 0.23, 0.13, 0.15);
  }
  box(ink, 0, 0.44, 0.78, 0.17, 0.065, 0.067);
  for (const x of [-0.16, 0.16]) ball("#55d870", x, 1.39, 0, 0.52, 0.21, 0.22, x * 2.8);
  const hero = batch();
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI * 2) / 9;
    part(gem, i % 2 ? lightGold : ice, Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0, 0.17, 0.25, 0.14, a);
  }
  part(gem, "#bafdfd", 0, 0, 0, 0.44, 0.94, 0.35);
  const stars = batch();
  const scale = (tall ? 0.88 : 1) * 1.1;
  stars.scale.setScalar(scale);
  stars.position.set(at[6][0], 1.49 * scale, at[6][1] + 0.39);
  stars.rotation.y = -at[6][0] * 0.044;
  for (let i = 0; i < 49; i++)
    part(
      gem,
      "#fffe9d",
      (rand() - 0.5) * w * 0.82,
      rand() * 2.1 + 0.7,
      (rand() - 0.5) * rz * 1.63,
      0.08,
      0.15,
      0.08,
    );
  const motes = batch();
  // Baked into one moving mesh per villager, as children of the static land.
  const residents: Mesh[] = [];
  function citizen(role: "smith" | "scholar" | "courier", robe: string, hat: string) {
    origin();
    for (const d of [-1, 1]) {
      box(ink, d * 0.133, 0.085, 0.043, 0.181, 0.149, 0.22);
      ball(robe, d * 0.244, 0.411, 0.019, 0.151, 0.34, 0.191, d * 0.27);
      ball(bone, d * 0.266, 0.318, 0.12, 0.114, 0.118, 0.146);
    }
    disk(robe, 0, 0.346, 0, 0.476, 0.433, 0.387);
    disk(wood, 0, 0.302, 0, 0.495, 0.074, 0.402);
    box(gold, 0, 0.309, 0.212, 0.086, 0.081, 0.03);
    ball(ink, 0, 0.665, 0, 0.58, 0.536, 0.537);
    ball("#ffbf8c", 0, 0.655, 0.106, 0.507, 0.452, 0.414);
    for (const d of [-1, 1]) box(ink, 0.094 * d, 0.651, 0.293, 0.056, 0.087, 0.041);
    disk(hat, 0, 0.831, 0, 0.637, 0.091, 0.623);
    if (role === "smith") {
      ball(hat, 0, 0.849, 0, 0.529, 0.298, 0.496);
      box(slate, -0.32, 0.647, 0.19, 0.33, 0.174, 0.196);
      box(wood, -0.322, 0.444, 0.19, 0.062, 0.33, 0.068);
      box(bone, 0, 0.492, 0.23, 0.18, 0.146, 0.105);
    } else if (role === "scholar") {
      part(cone, hat, 0, 1, 0, 0.54, 0.561, 0.542, -0.2);
      part(gem, ice, 0, 0.93, 0.22, 0.117, 0.172, 0.063);
      for (const d of [-1, 1])
        box(d < 0 ? "#c66144" : bone, 0.113 * d, 0.4, 0.313, 0.218, 0.219, 0.051, -d * 0.19);
    } else {
      disk(hat, 0, 0.935, 0, 0.463, 0.19, 0.468);
      box(wood, 0, 0.493, -0.229, 0.539, 0.537, 0.248);
      box(bone, 0.201, 0.414, 0.228, 0.23, 0.152, 0.046, 0.27);
      part(gem, "#dc3b4a", 0.201, 0.414, 0.266, 0.076, 0.072, 0.05);
    }
    const m = batch();
    land.add(m);
    m.name = role;
    m.scale.setScalar(tall ? 0.77 : 0.94);
    residents.push(m);
    return m;
  }
  const smith = citizen("smith", "#b54834", slate),
    reader = citizen("scholar", "#518bd2", "#543395"),
    courier = citizen("courier", "#34865f", "#fe9145");
  // Anvil, coal and a short-lived burst of sparks share the smith's work area.
  const forgeX = at[2][0] + (tall ? 1.61 : 2.32),
    workZ = at[2][1] + 0.85;
  origin(forgeX - 0.25, workZ + 0.315);
  disk(wood, 0, 0.162, 0, 0.45, 0.315, 0.45);
  box(slate, 0, 0.383, 0, 0.573, 0.131, 0.347);
  box("#ff9c2d", 0.041, 0.478, 0, 0.251, 0.066, 0.146);
  const anvil = batch();
  land.add(anvil);
  origin();
  for (let j = 0; j < 6; j++)
    part(
      gem,
      j % 2 ? lightGold : "#ff7634",
      Math.sin(j * 1.98) * 0.215,
      j * 0.071,
      0.105 * Math.cos(j),
      0.041,
      0.107,
      0.036,
      j * 0.31,
    );
  const sparks = batch();
  land.add(sparks);
  for (const s of shapes) s.dispose();
  function pose(t: number) {
    const swing = Math.pow(Math.max(0, Math.sin(t * 4)), 3);
    smith.position.set(forgeX, 0.12, workZ);
    smith.rotation.x = 0.51 * swing;
    sparks.position.set(forgeX - 0.25, 0.486 + 0.287 * swing, workZ + 0.315);
    sparks.scale.setScalar(swing);
    reader.position.set(at[4][0] - (tall ? 1.65 : 2.445), 0.141 + 0.023 * Math.sin(t * 2), at[4][1] + 0.67);
    reader.rotation.y = -0.59 + 0.19 * Math.sin(1.58 * t);
    const stroll = t * 0.82;
    courier.position.set(
      (tall ? 1.39 : 2.29) * Math.sin(stroll),
      0.122 + 0.092 * Math.abs(Math.sin(stroll * 7)),
      2.43 + 0.146 * Math.cos(stroll * 2),
    );
    courier.rotation.y = Math.cos(stroll) * 1.19;
    courier.rotation.z = 0.09 * Math.cos(stroll * 7);
    hero.position.y = 0.52 + 0.1 * Math.sin(t * 2.6);
    hero.scale.y = 1 + 0.06 * Math.cos(t * 2.6);
    stars.rotation.z = t * 0.55;
    motes.position.y = 0.3 * Math.sin(t * 1.67);
    motes.position.x = 0.21 * Math.cos(t * 0.93);
  }
  pose(0);
  return {
    scene,
    camera,
    land,
    hero,
    pose,
    dispose() {
      for (const mesh of [land, hero, stars, motes, ...residents, anvil, sparks]) mesh.geometry.dispose();
      mat.dispose();
    },
  };
}

export function mountVillage(
  canvas: HTMLCanvasElement,
  places: typeof locations,
  tall: boolean,
  calm: boolean,
  quality: number,
  onFailure: () => void,
  visitor?: {
    root: Object3D;
    animate: (t: number, a: number, h: number) => void;
    release: (obj: Object3D) => void;
  },
  battery = false,
) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const village = makeVillage(tall, places);
  let disposed = false;
  if (visitor) {
    village.hero.visible = false;
    const sun = new DirectionalLight(0xfff4d5, 2);
    sun.position.set(-3, 5, 4);
    visitor.root.scale.setScalar(0.8);
    village.scene.add(visitor.root, new HemisphereLight(0xfffbf7, 0xbbe5f1, 1.68), sun);
  }
  let frame = 0,
    then = 0,
    elapsed = 0;
  function draw() {
    if (disposed) return;
    if (visitor) {
      const phase = elapsed * 0.6;
      visitor.animate(elapsed, 0, 1);
      visitor.root.position.set(
        1.2 * Math.sin(phase),
        0.48 + 0.13 * Math.abs(Math.sin(elapsed * 2.4)),
        0.42 * Math.sin(phase * 2),
      );
      visitor.root.rotation.y = 0.45 * Math.cos(phase);
    }
    renderer.render(village.scene, village.camera);
  }
  function resize() {
    renderer.setPixelRatio(
      Math.min(
        quality === 0 ? 1 : 2,
        window.devicePixelRatio,
        1700 / Math.max(canvas.clientHeight, canvas.clientWidth),
      ),
    );
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw();
  }
  const observer = new ResizeObserver(resize);
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (
      document.hidden ||
      canvas.dataset.paused === "true" ||
      now - then < 1000 / (battery || quality === 0 ? 30 : 60) - 0.7
    )
      return;
    elapsed += Math.min(0.08, (now - then) / 1000);
    then = now;
    village.pose(elapsed);
    draw();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    if (visitor) visitor.release(visitor.root);
    renderer.dispose();
    village.dispose();
  }
  function lost(e: Event) {
    e.preventDefault();
    dispose();
    onFailure();
  }
  try {
    canvas.addEventListener("webglcontextlost", lost);
    resize();
    observer.observe(canvas);
    if (!calm) frame = requestAnimationFrame(tick);
  } catch (error) {
    dispose();
    throw error;
  }
  return dispose;
}

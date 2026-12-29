import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Run } from "./quest";

// Every mesh belongs to the stage. Mirrored parts and copies share their buffers
// within that stage, so Theatre.dispose can release each allocation exactly once.
type XYZ = [number, number, number];
const ink = 0x271742,
  gold = 0xffb53f,
  bone = 0xfff1c9,
  jade = 0x5bffc6;
const { sin, cos, PI } = Math;

function sculpt(low: boolean) {
  const parts: T.BufferGeometry[] = [];
  function part(g: T.BufferGeometry, color: number, [x, y, z]: XYZ, size: XYZ = [1, 1, 1], tilt = 0) {
    const shape = g.index ? g.toNonIndexed() : g;
    if (shape !== g) g.dispose();
    shape.deleteAttribute("uv");
    shape
      .scale(...size)
      .rotateZ(tilt)
      .translate(x, y, z);
    const tint = new T.Color(color);
    const rgb = new Float32Array(shape.getAttribute("position").count * 3);
    for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i);
    shape.setAttribute("color", new T.BufferAttribute(rgb, 3));
    parts.push(shape);
  }
  const oval = (color: number, at: XYZ, x: number, y = x, z = x, tilt = 0) =>
    part(new T.SphereGeometry(1, low ? 7 : 11, low ? 5 : 8), color, at, [x, y, z], tilt);
  const jewel = (color: number, at: XYZ, x: number, y = x, z = x, tilt = 0) =>
    part(new T.OctahedronGeometry(), color, at, [x, y, z], tilt);
  const tip = (color: number, at: XYZ, r: number, length: number, tilt = 0) =>
    part(new T.ConeGeometry(1, 1, low ? 6 : 9), color, at, [r, length, r], tilt);
  const cord = (color: number, r: number, ...points: XYZ[]) =>
    part(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
        low ? 6 : 11,
        r,
        low ? 4 : 6,
      ),
      color,
      [0, 0, 0],
    );
  function finish(material: T.Material) {
    const baked = mergeGeometries(parts);
    for (const g of parts) g.dispose();
    return new T.Mesh(baked, material);
  }
  return { part, oval, jewel, tip, cord, finish };
}

// Represent the 30 organs by anatomy rather than another layer of slot icons.
// The local pivot also keeps the organ in place when the slime recoils or eats.
function chimera(skin: T.Object3D, body: readonly number[], low: boolean) {
  const material = new T.MeshPhongMaterial({ vertexColors: true, shininess: 36, specular: 0x544465 });
  const motion: Array<(t: number, strike: number) => void> = [];
  let flank = 0,
    dorsal = 0,
    limb = 0,
    brooch = 0;
  for (const [slot, id] of body.entries()) {
    const socket = new T.Group();
    socket.name = "organ-" + id;
    socket.userData.slot = slot;
    const { part, oval, tip, jewel, cord, finish } = sculpt(low);
    let mirrored = true;
    let tilt = 0,
      flap = 0,
      sway = 0;
    let reach = 0;
    switch (id) {
      case 0: // Dragon wing with a crooked thumb and ribs
      case 10: // Fae wing
      case 16: // Shadow mantle
      case 25: {
        // Sun feather
        const lane = dorsal++;
        socket.position.set(0.69, 1.01 - lane * 0.07, -0.25 + lane * 0.125);
        tilt = -lane * 0.18;
        flap = id === 10 ? 0.2 : 0.11;
        sway = 0.16;
        if (id === 0) {
          const wing = new T.Shape();
          wing.moveTo(0, 0);
          wing.lineTo(0.23, 0.61);
          wing.lineTo(0.83, 0.86);
          wing.quadraticCurveTo(0.62, 0.62, 0.92, 0.23);
          wing.quadraticCurveTo(0.61, 0.38, 0.49, 0.08);
          wing.quadraticCurveTo(0.27, 0.24, 0.09, -0.12);
          wing.closePath();
          part(
            new T.ExtrudeGeometry(wing, { depth: 0.038, bevelEnabled: false, curveSegments: 5 }),
            0x03867d,
            [0, 0, 0],
          );
          cord(0x184158, 0.063, [0, 0, 0.025], [0.23, 0.61, 0.025], [0.83, 0.86, 0.025]);
          for (const [x, y] of [
            [0.92, 0.23],
            [0.49, 0.08],
            [0.09, -0.12],
          ]) {
            cord(jade, 0.023, [0.23, 0.61, 0.062], [x * 0.72, y + 0.26, 0.078], [x, y, 0.05]);
          }
          tip(bone, [0.25, 0.68, 0.04], 0.062, 0.26, -0.23);
          jewel(gold, [0.23, 0.6, 0.085], 0.067, 0.088, 0.068);
        } else if (id === 10) {
          oval(0x1584d1, [0.38, 0.4, 0], 0.235, 0.646, 0.072, -0.78);
          oval(0x96f7fd, [0.38, 0.4, 0.038], 0.176, 0.588, 0.068, -0.78);
          oval(0x4ce7ef, [0.45, 0.07, 0], 0.41, 0.19, 0.075, -0.23);
          jewel(bone, [0.62, 0.63, 0.097], 0.062, 0.146, 0.032, -0.78);
          cord(0x2771c1, 0.017, [0.06, 0.04, 0.074], [0.32, 0.46, 0.11], [0.53, 0.62, 0.094]);
        } else {
          for (let i = 0; i < 4; i++) {
            const a = 0.63 + i * 0.32;
            const c =
              id === 16 ? [0x553fc2, 0x9870ee, 0x3f327b, 0xac82fa] : [gold, 0xffeb81, 0xe88614, 0xffd157];
            jewel(c[i], [0.46 * sin(a), 0.46 * cos(a), 0.055 * i], 0.149, 0.64 - i * 0.061, 0.087, -a);
            jewel(
              id === 16 ? 0xddafff : bone,
              [0.56 * sin(a), 0.56 * cos(a), 0.055 * i + 0.079],
              0.03,
              0.19,
              0.019,
              -a,
            );
          }
        }
        break;
      }
      case 1:
      case 8: {
        const vamp = id === 8;
        socket.position.set(vamp ? 0.277 : 0.15, 0.714, 0.978);
        tip(vamp ? 0xffb4c8 : bone, [0, vamp ? -0.116 : -0.08, 0], 0.066, vamp ? 0.368 : 0.27, PI + 0.11);
        oval(vamp ? 0x8d1c56 : gold, [0, 0, 0.008], 0.072, 0.047, 0.063);
        if (vamp) jewel(0xff215d, [0.019, -0.31, 0], 0.039, 0.069, 0.035);
        break;
      }
      case 18:
        mirrored = false;
        socket.position.set(0, 0.644, 0.993);
        oval(0xf34f89, [0, -0.065, 0.032], 0.101, 0.157, 0.055);
        oval(0xffabbd, [-0.045, -0.11, 0.076], 0.024, 0.061, 0.009);
        break;
      case 21:
        socket.position.set(0.39, 0.377, 0.84);
        cord(bone, 0.086, [0, 0, 0], [0.138, -0.036, 0.18], [0.246, 0.15, 0.26]);
        tip(bone, [0.264, 0.27, 0.266], 0.086, 0.297, -0.09);
        oval(gold, [0.068, -0.037, 0.099], 0.119, 0.109, 0.058);
        break;
      case 3:
        mirrored = false;
        socket.position.set(0, 1.276, 0.682);
        oval(gold, [0, 0, 0], 0.172, 0.17, 0.101);
        oval(ink, [0, 0, 0.062], 0.145, 0.142, 0.091);
        oval(jade, [0, 0, 0.104], 0.106, 0.105, 0.072);
        oval(ink, [0, 0, 0.149], 0.031, 0.103, 0.047);
        oval(bone, [-0.04, 0.04, 0.175], 0.029);
        break;
      case 20:
        socket.position.set(0.675, 1.188, 0.287);
        tip(0x3eabd9, [0.064, 0.214, 0], 0.137, 0.63, -0.414);
        jewel(0xd9fffe, [0.026, 0.231, 0.092], 0.068, 0.242, 0.071, -0.44);
        oval(gold, [0, 0, 0], 0.153, 0.075, 0.14, -0.39);
        break;
      case 2:
      case 7:
      case 13:
      case 22:
      case 29: {
        const n = flank++;
        socket.position.set(0.94 - 0.08 * n, 0.527 + n * 0.175, 0.296 - 0.23 * n);
        const base =
          id === 2 ? 0x51aa6c : id === 7 ? bone : id === 13 ? 0x8cffff : id === 22 ? 0xe14e24 : 0x8460de;
        const edge =
          id === 7 ? 0x765368 : id === 22 ? 0xffb12a : id === 2 ? 0x164b4b : id === 13 ? 0x4375bc : 0xffd86f;
        if (id === 2 || id === 22) {
          oval(edge, [0, 0, 0], 0.223, 0.31, 0.31, 0.2);
          for (let i = -1; i <= 1; i++) {
            jewel(id === 22 ? 0x512746 : base, [0.148, i * 0.153, 0], 0.124, 0.139, 0.322, 0.16);
          }
          jewel(base, [0.099, 0, 0.259], 0.121, 0.201, 0.062);
        } else if (id === 7) {
          for (let i = 0; i < 3; i++) {
            cord(
              i === 1 ? edge : bone,
              0.054,
              [0.01, 0.07 + i * 0.094, -0.094],
              [0.16, i * 0.094, 0.068],
              [0.01, -0.19 + i * 0.094, 0.24],
            );
          }
        } else {
          for (let i = 0; i < 3; i++) {
            const a = 1.18 - i * 0.347;
            jewel(base, [0.14 + i * 0.04, i * 0.15, 0], 0.143, 0.345, 0.166, -a);
            jewel(edge, [0.14 + i * 0.04, i * 0.15, 0.105], 0.077, 0.251, 0.074, -a);
          }
        }
        break;
      }
      case 4:
      case 6:
      case 15:
      case 19:
      case 23:
      case 27: {
        const lane = limb++;
        socket.position.set(0.803, 0.398 + lane * 0.139, 0.31 - lane * 0.18);
        flap = 0.09;
        reach = 0.22;
        if (id === 19) {
          oval(0x14574c, [0.248, -0.084, 0.144], 0.224, 0.186, 0.192);
          for (let i = -1; i <= 1; i++) {
            tip(0xbafa7f, [0.415 + i * 0.092, 0.014, 0.144 + i * 0.1], 0.076, 0.416, -0.797 + i * 0.27);
            oval(gold, [0.277 + i * 0.092, -0.052, 0.144 + i * 0.1], 0.083);
          }
        } else if (id === 23) {
          cord(0x663848, 0.064, [0, 0, 0], [0.29, 0.157, 0.13], [0.424, 0.428, 0.25]);
          part(new T.BoxGeometry(0.457, 0.271, 0.278), 0x8e2441, [0.434, 0.439, 0.24], [1, 1, 1], -0.49);
          part(new T.BoxGeometry(0.332, 0.284, 0.295), 0xff852e, [0.434, 0.439, 0.24], [1, 1, 1], -0.49);
          jewel(0xffed75, [0.434, 0.439, 0.4], 0.079, 0.117, 0.059, -0.49);
        } else if (id === 6) {
          for (let i = -1; i <= 1; i++) {
            const a: XYZ = [0.445 + 0.063 * i, 0.13 + 0.161 * i, 0.19 * i];
            cord(0x493366, 0.042, [0, 0, 0], a, [0.593 + 0.092 * i, -0.21 + 0.066 * i, 0.284 * i]);
            oval(0xbeff47, a, 0.062);
          }
        } else if (id === 27) {
          mirrored = false;
          socket.position.set(-0.727, 0.4, -0.312);
          socket.rotation.y = PI;
          const end: XYZ = [0.49, 0.775, 0.22];
          cord(0x9b4ace, 0.084, [0, 0, 0], [0.58, -0.12, 0.12], [0.888, 0.441, 0.276], end);
          jewel(0xd589ff, end, 0.171, 0.24, 0.136, 0.44);
          jewel(0xffe2fe, [0.45, 0.81, 0.115], 0.086, 0.157, 0.097, 0.44);
        } else {
          const c = id === 4 ? 0x9751e0 : 0x3aa870;
          cord(c, 0.082, [0, 0, 0], [0.39, -0.183, 0.181], [0.654, 0.113, 0.253], [0.515, 0.312, 0.343]);
          if (id === 4) {
            oval(0xb483ff, [0.483, 0.324, 0.35], 0.162, 0.121, 0.123);
            tip(bone, [0.525, 0.455, 0.345], 0.053, 0.173, -0.56);
            oval(ink, [0.43, 0.366, 0.454], 0.028);
          } else {
            oval(0xa4f567, [0.516, 0.383, 0.349], 0.094, 0.24, 0.056, 0.717);
            oval(0x6dd44f, [0.669, 0.33, 0.344], 0.081, 0.2, 0.046, -0.95);
          }
        }
        break;
      }
      // For very small organs, mount the actual specimen on the harness.
      default: {
        mirrored = false;
        const theta = [-0.55, 0.55, -0.9, 0.9][brooch++] ?? 0;
        socket.position.set(Math.sin(theta) * 1.067, 0.398, Math.cos(theta) * 0.969);
        socket.rotation.y = theta;
        oval(ink, [0, 0, 0], 0.171, 0.18, 0.069);
        oval(gold, [0, 0, 0.028], 0.161, 0.166, 0.063);
        oval(ink, [0, 0, 0.053], 0.141, 0.145, 0.059);
        if (id === 5) {
          for (const side of [-1, 1])
            oval(0xff3356, [side * 0.045, 0.014, 0.125], 0.062, 0.114, 0.052, -side * 0.6);
        } else if (id === 9 || id === 11) {
          for (let i = 0; i < 5; i++)
            oval(
              id === 9 ? 0xff89d2 : 0xffedb1,
              [0.064 * sin(i * 2), 0.061 * cos(i * 2), 0.132],
              0.052,
              0.062,
              0.049,
            );
        } else if (id === 17 || id === 24) {
          for (const s of [-1, 1])
            tip(id === 17 ? 0x74ffff : gold, [0, s * 0.047, 0.13], 0.077, 0.103, s === 1 ? PI : 0);
        } else if (id === 28) {
          tip(jade, [0, 0.014, 0.133], 0.101, 0.197);
          oval(bone, [0, -0.092, 0.137], 0.042);
        } else {
          const c = id === 14 ? 0xff652a : id === 26 ? 0x977eff : 0xffef51;
          oval(c, [0, -0.027, 0.137], 0.09, 0.078, 0.06);
          tip(c, [0, 0.04, 0.137], 0.084, 0.171, -0.16);
          jewel(bone, [0, -0.026, 0.188], 0.051, 0.068, 0.022);
        }
      }
    }
    const partMesh = finish(material);
    socket.add(partMesh);
    skin.add(socket);
    // A single named socket owns both halves and tracks the original DNA index.
    const blades = [partMesh];
    if (mirrored) {
      const twin = partMesh.clone();
      for (const m of [twin, partMesh]) m.position.x = socket.position.x;
      twin.position.x *= -1;
      twin.scale.x = -1;
      socket.position.x = 0;
      socket.add(twin);
      blades.push(twin);
    }
    if (flap || reach || sway)
      motion.push((t, strike) => {
        const wave = sin(t * 3.2 + slot * 0.79);
        for (let i = 0; i < blades.length; i++) {
          blades[i].rotation.z = (i === 0 ? 1 : -1) * (tilt + wave * flap + strike * reach);
          if (sway) blades[i].rotation.y = (i === 0 ? 1 : -1) * sway * wave;
        }
      });
  }
  return (t: number, strike: number) => {
    for (const move of motion) move(t, strike);
  };
}

// Three delayed silhouettes share a single baked slime and show the school of
// the recorded move in the gem on their brow. No per-turn geometry changes.
function echoes(actors: T.Group, hero: T.Group, low: boolean) {
  const { part, oval, tip, jewel, finish } = sculpt(low);
  const outline = [
    [0, 0],
    [0.68, 0.014],
    [0.95, 0.165],
    [1, 0.435],
    [0.905, 0.798],
    [0.697, 1.071],
    [0.304, 1.321],
    [0, 1.397],
  ];
  part(
    new T.LatheGeometry(
      outline.map(([x, y]) => new T.Vector2(x, y)),
      low ? 12 : 24,
    ),
    0x39296d,
    [0, 0, 0],
    [1, 1, 0.895],
  );
  oval(0x8046c2, [0, 0.138, 0], 0.963, 0.142, 0.896);
  oval(0xe7baff, [0, 0.084, 0], 0.87, 0.096, 0.818);
  for (const s of [-1, 1]) {
    tip(0xb782ff, [s * 0.573, 1.148, 0], 0.189, 0.716, -s * 0.509);
    oval(ink, [s * 0.316, 0.732, 0.745], 0.278, 0.198, 0.074, s * 0.31);
    oval(0x64fffa, [s * 0.316, 0.74, 0.796], 0.203, 0.09, 0.072, s * 0.31);
    oval(0xf7ffff, [s * 0.264, 0.772, 0.85], 0.047);
    jewel(0xc77dff, [s * 1.032, 0.458, -0.111], 0.105, 0.384, 0.131, -s * 0.574);
  }
  jewel(0xf2bdff, [0, 1.117, 0.59], 0.172, 0.236, 0.119);
  const model = finish(
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.87, depthWrite: false }),
  );
  const gem = new T.OctahedronGeometry(0.13);
  const troupe = Array.from({ length: 3 }, (_, i) => {
    const double = i ? model.clone(false) : model;
    double.name = "shadow-echo-" + i;
    double.visible = false;
    const marker = new T.Mesh(gem, new T.MeshBasicMaterial());
    marker.position.set(0, 1.119, 0.666);
    marker.scale.set(0.84, 1.27, 0.72);
    double.add(marker);
    actors.add(double);
    return { double, marker };
  });
  const colors = [
    0xff7325, 0x6df7ff, 0xffef54, 0x8bea24, 0xef285b, 0x4ca1ff, 0xff4532, 0x45f19a, 0xfe91ec, 0xad6dfd,
    0x7069ff, 0xff4aac,
  ];
  return (r: Run, t: number, strike: number) => {
    const timeline = r.v.echo42?.timeline;
    for (let i = 0; i < troupe.length; i++) {
      const { double, marker } = troupe[i];
      double.visible = !!timeline && i < timeline.length;
      if (!double.visible || !timeline) continue;
      marker.material.color.setHex(colors[Math.floor(timeline[i] / 4)] ?? 0xffed96);
      const side = i === 0 ? -1 : i === 1 ? 1 : 0;
      const bob = sin(t * 2.9 + i * 1.9);
      const pounce = strike * (0.53 + 0.12 * i);
      double.position.copy(hero.position);
      double.position.x += side * 1.039 + pounce;
      double.position.y += (side ? 0.42 : 0.106) + (r.pet ? 0.41 : 0) + 0.07 * bob + 0.27 * pounce;
      double.position.z += side ? 0.43 : 1.062;
      double.rotation.set(0, 0.494, -pounce * 0.32 + bob * 0.064);
      double.scale.set(0.294, 0.294 + 0.022 * bob + 0.05 * pounce, 0.294);
    }
  };
}

function corona(hero: T.Group, rage: boolean, low: boolean) {
  const { part, jewel, finish } = sculpt(low);
  const rim = rage ? 0xff2470 : 0xff5d16,
    core = rage ? 0xffc3ca : 0xffdf64;
  // Two tiers of flame cut from a swept profile; the fury variant is serrated.
  const shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.26, 0.29);
  if (rage) {
    shape.lineTo(0.09, 0.24);
    shape.lineTo(0.31, 0.98);
    shape.lineTo(-0.27, 0.38);
    shape.lineTo(-0.1, 0.42);
  } else {
    shape.quadraticCurveTo(0.14, 0.66, 0.24, 1);
    shape.quadraticCurveTo(-0.09, 0.86, -0.089, 0.474);
    shape.lineTo(-0.264, 0.619);
    shape.quadraticCurveTo(-0.321, 0.296, 0, 0);
  }
  shape.closePath();
  const silhouette = (color: number, at: XYZ, size: XYZ) =>
    part(
      new T.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false, curveSegments: low ? 3 : 6 }),
      color,
      at,
      size,
    );
  silhouette(rim, [0, 0, 0], [1, 1, 1]);
  silhouette(core, [0, 0.061, 0.052], [0.613, 0.591, 1]);
  jewel(core, [0.148, 1.16, 0], 0.057, 0.122, 0.06, 0.19);
  const flame = finish(
    new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  const ring = new T.Group();
  ring.name = rage ? "sss-corona" : "living-inferno";
  ring.visible = false;
  hero.add(ring);
  const tongues = Array.from({ length: low ? 6 : 10 }, (_, i) => {
    const m = i ? flame.clone() : flame;
    ring.add(m);
    return m;
  });
  return (r: Run, t: number, _strike: number, fx: boolean) => {
    ring.visible = fx && (rage ? (r.v.echo42?.momentum ?? 0) >= 6 : (r.v.echo42?.inferno ?? 0) > 0);
    if (!ring.visible) return;
    for (let i = 0; i < tongues.length; i++) {
      const m = tongues[i],
        angle = (2 * PI * i) / tongues.length + t * 0.53;
      const wave = sin(t * 5 + i * 1.49);
      const x = sin(angle),
        z = cos(angle);
      m.position.set(x * 1.142, 0.05 + 0.06 * (1 + wave), z * 1.057);
      m.rotation.set(0, -0.54, 0.085 * wave - 0.32 * x);
      // Keep the part of the corona nearest the camera below the mouth.
      m.scale.set(
        0.814,
        (0.68 + 0.11 * wave + 0.245 * (i % 2)) * (1 - 0.78 * Math.max(0, cos(angle + 0.54))),
        1,
      );
    }
  };
}

type Update = (r: Run, t: number, strike: number, fx: boolean) => void;
export function pathModels(
  actors: T.Group,
  hero: T.Group,
  skin: T.Object3D,
  run: Run,
  low: boolean,
): Update | null {
  if (run.primary === 11 && run.v.body.length) {
    const animate = chimera(skin, run.v.body, low);
    return (_r, t, strike) => animate(t, strike);
  }
  if (run.screen !== "battle") return null;
  if (run.primary === 9) return echoes(actors, hero, low);
  if (run.primary === 0 || run.primary === 6) return corona(hero, run.primary === 6, low);
  return null;
}

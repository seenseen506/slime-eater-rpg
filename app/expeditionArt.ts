import * as T from "three";
import type { Run } from "./quest";

const jade = 0x4ae5ab,
  brass = 0xffbb55,
  wood = 0x7e4431,
  slate = 0x344756,
  ink = 0x102134,
  milk = 0xffebc1;
const gems = [0x66fbb3, 0x83eaff, 0xff6732, 0xffbf54, 0xc286ff, 0x46edcf];
function kit(parent: T.Object3D) {
  const paints = new Map<number, T.MeshStandardMaterial>();
  function mesh(g: T.BufferGeometry, c: number, x: number, y: number, z: number) {
    if (!paints.has(c))
      paints.set(
        c,
        new T.MeshStandardMaterial({
          color: c,
          metalness: c === brass ? 0.5 : 0.1,
          roughness: 0.47,
          emissive: c,
          emissiveIntensity: gems.includes(c) ? 0.5 : 0.075,
          flatShading: true,
        }),
      );
    const m = new T.Mesh(g, paints.get(c));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const box = (c: number, x: number, y: number, z: number, w: number, h: number, d: number) =>
    mesh(new T.BoxGeometry(w, h, d), c, x, y, z);
  const bead = (c: number, x: number, y: number, z: number, r: number) =>
    mesh(new T.IcosahedronGeometry(r, 1), c, x, y, z);
  const spike = (c: number, x: number, y: number, z: number, r: number, h: number) =>
    mesh(new T.ConeGeometry(r, h, 7), c, x, y, z);
  const disk = (c: number, x: number, y: number, z: number, r: number, h: number) =>
    mesh(new T.CylinderGeometry(r, r, h, 12), c, x, y, z);
  return { mesh, box, bead, spike, disk };
}
// One small free-floating charm, separate from the slime's animated eyes and DNA.
export function feastCharm(element: number, recipe: number, tint: number) {
  const charm = new T.Group();
  const { mesh, bead, spike, disk } = kit(charm);
  const leaf = (side: number, y: number, c: number) => {
    const part = bead(c, side * 0.29, y, 0.06, 0.37);
    part.scale.set(0.53, 1.16, 0.34);
    part.rotation.z = side * -0.84;
  };
  const fang = (side: number) => {
    const tooth = spike(milk, side * 0.31, -0.23, 0.09, 0.19, 0.73);
    tooth.rotation.z = Math.PI - side * 0.38;
  };
  if (recipe >= 3) {
    // Two interlocked materials and a silhouette specific to the recipe family.
    const [main, accent] = [
      [0x81cd43, 0xeb7840],
      [0xb1ef39, 0xa66eff],
      [0x75ecdc, 0xe8ffd1],
      [0x48c3fb, milk],
      [0x9960ff, 0x91f4ff],
      [0x7261d7, 0xf57dce],
      [0xe8fcff, 0xff7236],
      [0xff5837, brass],
      [0xb51044, 0xff9437],
      [0xffb51f, 0x71d8ff],
      [0xb43b6b, 0xb0f142],
      [0x639af0, milk],
      [0x864ad0, 0xacea50],
      [0x5e86eb, brass],
      [0xb82449, 0xffacd2],
    ][recipe - 3] ?? [tint, milk];
    const sides = 4 + (recipe % 5);
    const jewel = mesh(new T.OctahedronGeometry(0.52), main, 0, 0, 0);
    jewel.scale.set(0.8, 1.2, 0.6);
    const band = mesh(new T.TorusGeometry(0.43, 0.065, 5, sides), brass, 0, 0, 0.04);
    band.rotation.z = recipe * 0.41;
    for (const d of [-1, 1]) {
      if (recipe % 3 === 0) leaf(d, -0.2, accent);
      if (recipe % 3 === 1) fang(d);
      if (recipe % 3 === 2) spike(accent, d * 0.38, 0.14, 0, 0.17, 0.69).rotation.z = -d * 0.44;
    }
    bead(accent, 0, 0.04, 0.32, 0.17);
  } else if (recipe === 0 || (recipe === -1 && element === 5)) {
    // Faceted shield, inset amethyst and a suspended drop of venom.
    const plate = (size: number, colour: number, depth: number) => {
      const m = mesh(new T.CylinderGeometry(size, size, 0.16, 6), colour, 0, 0, depth);
      m.rotation.x = Math.PI / 2;
      m.scale.z = 1.15;
    };
    plate(0.64, brass, 0);
    plate(0.51, recipe === 0 ? 0x8042ab : slate, 0.12);
    bead(recipe === 0 ? 0xa6ed37 : tint, 0, -0.07, 0.26, 0.25);
    if (recipe === 0) spike(0xa6ed37, 0, 0.18, 0.26, 0.21, 0.42);
  } else if (recipe === 1) {
    for (const side of [-1, 1]) leaf(side, 0.47, jade);
    bead(brass, 0, -0.22, 0, 0.32).scale.z = 0.55;
    for (const n of [-2, -1, 1, 2]) {
      bead(
        milk,
        Math.sign(n) * (Math.abs(n) === 2 ? 0.46 : 0.17),
        Math.abs(n) === 2 ? -0.02 : 0.2,
        0.12,
        0.14,
      ).scale.y = 1.18;
    }
  } else if (recipe === 2 || element === 6) {
    for (const side of [-1, 1]) fang(side);
    bead(recipe === 2 ? slate : wood, 0, 0.24, 0, 0.52).scale.set(1.12, 0.65, 0.61);
    mesh(new T.OctahedronGeometry(0.26), 0xff6732, 0, 0.19, 0.33);
  } else if (element === 3) {
    disk(milk, 0, -0.19, 0, 0.21, 0.54);
    bead(0x9950c3, 0, 0.14, 0, 0.6).scale.y = 0.64;
    for (const side of [-1, 1]) bead(tint, side * 0.22, 0.26, 0.49, 0.107);
  } else if (element === 7) {
    for (const side of [-1, 1]) leaf(side, 0.21, jade);
    bead(brass, 0, -0.18, 0, 0.21);
  } else if (element === 8) {
    for (const side of [-1, 1]) leaf(side, 0.25, milk);
    bead(brass, 0, 0, 0.24, 0.36).scale.y = 1.23;
    disk(ink, 0, 0, 0.24, 0.373, 0.17);
  } else {
    mesh(new T.OctahedronGeometry(0.42), tint, 0, 0, 0).scale.y = 1.45;
    mesh(new T.TorusGeometry(0.51, 0.045, 5, 14), brass, 0, 0, 0).rotation.x = 1.04;
  }
  return charm;
}

export function graft(root: T.Object3D, body: number[]) {
  const palette = [
    jade,
    milk,
    0x64ab69,
    0xffcc41,
    0xb384ff,
    0xff5544,
    0xb3ed50,
    milk,
    0xfe5483,
    0xfc8be1,
    0x78ebff,
    0xf8cc87,
    0xffed5d,
    0x78ccff,
    0xff762c,
    0x6bdc66,
    0x9866de,
    brass,
    0xff87af,
    0x99ed7e,
    0x88edff,
    0xf9e6af,
    0xe64228,
    0xff9b34,
    0xdc8b4d,
    0xffce4d,
    0x8b6dfa,
    0xe18eff,
    0x72f2c8,
    0x8eaaff,
  ];
  // Keep paired fangs below the mouth. Separate overlapping dorsal and flank grafts
  // into sockets; never reposition the hero's ordinary clothing.
  const occupied = new Map<string, number>();
  for (const [i, id] of body.entries()) {
    if (palette[id] === undefined) continue;
    const position =
      id === 1 || id === 8
        ? "jaw"
        : id === 3
          ? "eye"
          : id < 18 && ![0, 2, 4, 7, 10, 15].includes(id)
            ? "top"
            : "side";
    const lane = occupied.get(position) ?? 0;
    occupied.set(position, lane + 1);
    const socket = new T.Group();
    socket.name = "organ-" + id;
    socket.userData.slot = i;
    root.add(socket);
    if (position === "side") {
      socket.rotation.y = [-0.23, 0.31, -0.71, 0.77][lane] ?? 0;
      socket.position.y = [0, 0.23, -0.19, 0.04][lane] ?? 0;
      socket.scale.set(1, 0.91, 0.95);
    } else if (position === "top") {
      socket.position.z = 0.12 - lane * 0.24;
      socket.position.y = 0.04 * lane;
    }
    const { mesh, bead, spike, box } = kit(socket);
    const c = palette[id];
    for (const d of [-1, 1]) {
      if (id === 18) {
        if (d === 1) {
          const tongue = bead(c, 0, 0.577, 0.957, 0.109);
          tongue.scale.set(0.74, 1.25, 0.39);
        }
      } else if (id === 28) {
        bead(brass, d * 0.81, 0.639, 0.684, 0.143);
        spike(c, d * 0.81, 0.748, 0.684, 0.16, 0.275);
        bead(milk, d * 0.81, 0.502, 0.684, 0.049);
      } else if (id === 24 || id === 17) {
        const x = d * 0.987;
        for (const sign of [-1, 1])
          spike(c, x, 0.87 + sign * 0.093, 0.264, 0.114, 0.184).rotation.z = sign > 0 ? Math.PI : 0;
        bead(brass, x, 0.87, 0.264, 0.054);
      } else if (id === 23) {
        const head = box(c, d * 1.09, 1.23, 0.013, 0.38, 0.216, 0.24);
        head.rotation.z = -d * 0.49;
        spike(brass, d * 0.98, 1, 0.013, 0.067, 0.59).rotation.z = -d * 0.49;
      } else if (id >= 18) {
        const h = 0.78;
        const size = 0.19 + (id % 3) * 0.025;
        if ([19, 20, 21].includes(id)) {
          const m = spike(c, d * 0.85, h + 0.19, 0.03, size, 0.78);
          m.rotation.z = -d * (id === 21 ? 2.5 : id === 20 ? 0.36 : 1.16);
          bead(brass, d * 0.75, h, 0.03, size);
        } else if ([22, 25, 29].includes(id)) {
          for (let j = 0; j < 3; j++) {
            const m = bead(j === 0 ? brass : c, d * (0.88 + 0.105 * j), h + 0.16 * j, -0.29, size);
            m.scale.set(0.63, 1.64, 0.5);
            m.rotation.z = -d * (0.56 + 0.27 * j);
          }
        } else {
          for (let j = 0; j < 4; j++) {
            const a = j * 0.52;
            bead(
              j === 3 ? milk : c,
              d * (0.79 + 0.44 * Math.sin(a)),
              h + (id % 2 ? -1 : 1) * 0.31 * (1 - Math.cos(a)),
              -0.08,
              size * (1 - j * 0.18),
            );
          }
        }
      } else if (id === 0 || id === 10) {
        for (let j = 0; j < 3; j++) {
          const m = bead(c, d * (0.9 + j * 0.1), 0.82 + 0.2 * j, -0.27, 0.41);
          m.scale.set(0.43, 1.35, 0.25);
          m.rotation.z = -d * (1.25 - 0.25 * j);
        }
      } else if (id === 1 || id === 8)
        spike(c, d * (id === 1 ? 0.16 : 0.28), 0.564, 0.944, 0.083, id === 1 ? 0.23 : 0.31).rotation.z =
          Math.PI;
      else if (id === 2 || id === 7) {
        for (let j = 0; j < 3; j++) {
          const m = bead(c, d * (0.85 - 0.09 * j), 0.53 + 0.24 * j, -0.12, 0.32);
          m.scale.set(0.68, 0.81, 1.18);
        }
      } else if (id === 4 || id === 15) {
        const p = new T.CatmullRomCurve3([
          new T.Vector3(0.52 * d, 0.39, 0),
          new T.Vector3(1.05 * d, 0.19, 0.21),
          new T.Vector3(1.27 * d, 0.55, 0.39),
          new T.Vector3(1.14 * d, 0.64, 0.38),
        ]);
        mesh(new T.TubeGeometry(p, 12, 0.082, 6, false), c, 0, 0, 0);
        bead(milk, d * 1.14, 0.64, 0.38, 0.098);
      } else if (id === 3) {
        if (d === 1) {
          bead(brass, 0, 1.36, 0.6, 0.17);
          bead(ink, 0, 1.36, 0.74, 0.095);
        }
      } else {
        const x = d * (0.22 + i * 0.16),
          y = 1.56 - i * 0.074;
        spike(c, x, y, 0.12, 0.125, 0.39).rotation.z = -d * (0.18 + i * 0.13);
        bead(c, x * 1.08, y + 0.17, 0.12, id % 2 ? 0.105 : 0.062);
      }
    }
  }
}
export function landmark(parent: T.Object3D, r: Run, z: number, lanes: number[] = [0, 1, 2], sample = -1) {
  const group = new T.Group();
  parent.add(group);
  const { mesh, box, bead, spike, disk } = kit(group);
  const room = r.room,
    gem = gems[z];
  let moving: T.Object3D | undefined;
  const map = r.screen === "map";
  if (map) {
    group.position.set(0, 0, -1.45);
    for (const d of [-1, 0, 1]) {
      if (!lanes.includes(d + 1)) continue;
      for (let j = 1; j < 5; j++)
        disk(j === 4 ? brass : slate, d * j * 0.52, 0.05, -j * 0.49, j === 4 ? 0.49 : 0.26, 0.1);
      const x = d * 2.08;
      disk(ink, x, 0.26, -2, 0.31, 0.35);
      disk(brass, x, 0.45, -2, 0.34, 0.07);
      mesh(new T.OctahedronGeometry(0.28), gem, x, 0.89, -2).scale.y = 1.6;
    }
  } else {
    group.position.set(1.42, 0.03, -0.18);
    group.rotation.y = -0.35;
    disk(slate, 0, 0.03, 0, 1.09, 0.12);
    if (room === "traveller" && sample >= 100) {
      // A courier or a collector. Their equipment changes at the return visit.
      const collector = sample % 4 >= 2,
        returned = sample % 2 === 1;
      const cloth = collector ? 0x39497b : 0x008976;
      disk(brass, 0, 0.13, 0, 1.03, 0.06);
      for (const d of [-1, 1]) {
        bead(wood, d * 0.28, 0.26, 0.13, 0.19).scale.z = 1.4;
        bead(cloth, d * 0.49, 0.73, 0, 0.2).scale.y = 1.46;
        bead(milk, d * 0.52, 0.68, 0.18, 0.135);
      }
      spike(cloth, 0, 0.88, 0, 0.65, 1.28);
      disk(brass, 0, 0.54, 0, 0.47, 0.085);
      bead(ink, 0, 1.23, 0, 0.52).scale.x = 1.13;
      for (const d of [-1, 1])
        bead(returned ? brass : milk, d * 0.19, 1.25, 0.49, 0.06).scale.y = returned ? 0.64 : 1.85;
      disk(cloth, 0, 1.53, 0, 0.79, 0.125);
      disk(brass, 0, 1.62, 0, 0.53, 0.1);
      if (collector) {
        spike(cloth, 0, 1.92, 0, 0.55, 0.75);
        mesh(new T.TorusGeometry(0.155, 0.027, 6, 14), brass, 0.17, 1.26, 0.53);
        disk(wood, -0.72, 0.86, 0.16, 0.046, 1.48);
      } else {
        bead(cloth, 0, 1.64, 0, 0.52).scale.y = 0.65;
        bead(gem, 0.38, 1.97, 0, 0.23).scale.set(0.5, 1.53, 0.36);
        box(wood, 0, 0.79, 0.52, 0.65, 0.4, 0.19);
        box(milk, 0, 0.9, 0.64, 0.43, 0.25, 0.05);
        bead(0xeb493b, 0, 0.88, 0.68, 0.068);
      }
      const x = collector ? -0.72 : 0.82;
      const token = returned ? brass : gem;
      if (z === 0) moving = bead(token, x, 1.6, 0.15, 0.22);
      else if (z === 1) moving = mesh(new T.OctahedronGeometry(0.29), token, x, 1.6, 0.15);
      else if (z === 2) moving = spike(token, x, 1.6, 0.15, 0.23, 0.49);
      else if (z === 3) moving = mesh(new T.TorusGeometry(0.19, 0.062, 5, 9), token, x, 1.6, 0.15);
      else if (z === 4) moving = box(token, x, 1.6, 0.15, 0.3, 0.45, 0.3);
      else moving = mesh(new T.IcosahedronGeometry(0.27), token, x, 1.6, 0.15);
      if (returned) {
        box(wood, 0.75, 0.43, 0.27, 0.56, 0.5, 0.49);
        box(brass, 0.75, 0.65, 0.27, 0.63, 0.09, 0.52);
        box(brass, 0.75, 0.45, 0.55, 0.12, 0.16, 0.06);
      }
    } else if (room === "traveller" && sample === 11) {
      for (const d of [-1, 0, 1]) {
        const x = d * 0.7,
          h = d ? 1.26 : 2.11;
        const tube = disk(0x67efd6, x, 0.22 + h / 2, 0, 0.31, h);
        tube.material = tube.material.clone();
        tube.material.transparent = true;
        tube.material.opacity = 0.24;
        tube.material.depthWrite = false;
        disk(brass, x, h + 0.21, 0, 0.35, 0.11);
        disk(slate, x, 0.19, 0, 0.35, 0.24);
        for (let j = 0; j < 7; j++)
          for (const k of [-1, 1]) {
            const a = j * 0.76;
            bead(
              k === 1 ? jade : 0xff7799,
              x + k * 0.16 * Math.sin(a),
              0.41 + (j * (h - 0.35)) / 6,
              k * 0.16 * Math.cos(a),
              0.085,
            );
          }
      }
    } else if (room === "shop" || room === "traveller") {
      const skin = room === "shop" ? jade : sample >= 0 ? gems[sample % 6] : gem;
      bead(wood, 0, 0.81, 0, 0.43);
      bead(skin, 0, 1.35, 0, 0.46);
      for (const d of [-1, 1]) {
        spike(skin, d * 0.48, 1.42, 0, 0.19, 0.45).rotation.z = -d * 1.25;
        bead(ink, d * 0.17, 1.37, 0.41, 0.065);
        bead(milk, d * 0.17, 1.4, 0.46, 0.021);
        box(wood, d * 0.85, 1.13, 0, 0.09, 2.15, 0.09);
      }
      spike(room === "shop" ? 0x993837 : slate, 0, 1.83, 0, 0.54, 0.61);
      box(wood, 0, 0.44, 0.46, 1.94, 0.65, 0.52);
      box(brass, 0, 0.8, 0.46, 2, 0.08, 0.58);
      for (let j = -3; j <= 3; j++)
        box(j % 2 ? milk : room === "shop" ? 0xd64a37 : gem, j * 0.3, 2.29, 0, 0.3, 0.14, 1.36).rotation.x =
          0.22;
      for (let j = -2; j <= 2; j++) {
        const x = j * 0.32;
        bead(gems[j + 2], x, 0.98, 0.56, 0.15);
        disk(brass, x, 1.14, 0.56, 0.068, 0.11);
      }
    } else if (room === "camp") {
      spike(0xf28d45, 0, 0.75, -0.55, 1, 1.54);
      spike(ink, 0, 0.56, 0.15, 0.47, 1.07);
      for (let j = 0; j < 10; j++)
        bead(wood, 0.42 * Math.sin(j * 0.63), 0.17, 0.58 + 0.42 * Math.cos(j * 0.63), 0.14);
      moving = spike(0xff7125, 0, 0.51, 0.58, 0.34, 0.86);
      spike(0xffd552, 0, 0.44, 0.77, 0.22, 0.62);
    } else if (room === "chest") {
      box(wood, 0, 0.51, 0, 1.49, 0.81, 0.94);
      box(wood, 0, 1.05, -0.36, 1.49, 0.35, 0.93).rotation.x = -0.78;
      for (const d of [-1, 1]) box(brass, d * 0.54, 0.52, 0, 0.12, 0.86, 0.98);
      box(brass, 0, 0.74, 0.51, 0.27, 0.33, 0.09);
      for (let i = 0; i < 14; i++)
        disk(brass, 0.58 * Math.sin(i * 8), 0.9 + 0.16 * Math.sin(i * 0.2), 0.34 * Math.cos(i), 0.145, 0.08);
      moving = mesh(new T.OctahedronGeometry(0.24), gem, 0, 1.58, 0);
    } else if (room === "trial" || room === "elite" || room === "boss") {
      for (const d of [-1, 1]) {
        disk(wood, d * 2.37, 1.25, -1.2, 0.055, 2.5);
        box(room === "trial" ? gem : 0xb42546, d * 2.37, 1.84, -1.2, 0.65, 1.12, 0.08);
        mesh(new T.OctahedronGeometry(0.19), brass, d * 2.37, 1.86, -1.13).scale.y = 1.65;
        spike(brass, d * 2.37, 2.67, -1.2, 0.13, 0.32);
      }
      group.position.set(0, 0, -0.5);
      group.rotation.y = 0;
      group.children[0].visible = false;
    } else {
      for (let j = 0; j < 3; j++) disk(j === 1 ? brass : ink, 0, 0.19 + j * 0.23, 0, 0.81 - j * 0.15, 0.23);
      const color = room === "secret" ? 0xff295e : room === "shrine" ? brass : gem;
      mesh(new T.TorusGeometry(0.76, 0.086, 8, 32), color, 0, 1.5, 0);
      moving = mesh(new T.OctahedronGeometry(0.42), gem, 0, 1.5, 0);
      moving.scale.y = 1.5;
      for (const d of [-1, 1]) {
        disk(milk, d * 0.78, 0.39, 0.37, 0.09, 0.67);
        spike(color, d * 0.78, 0.83, 0.37, 0.07, 0.23);
      }
    }
  }
  return (t: number) => {
    if (moving) {
      moving.rotation.y = t * 1.6;
      moving.position.y = (room === "camp" ? 0.51 : 1.53) + 0.07 * Math.sin(t * (room === "camp" ? 10 : 2));
    }
  };
}

// A targetable basalt chimney with a molten core, independent of the zone's enemy models.
export function lavaVent() {
  const root = new T.Group();
  const { mesh, spike, bead, disk } = kit(root);
  mesh(new T.CylinderGeometry(0.55, 0.92, 1, 8), 0x382638, 0, 0.5, 0);
  disk(0xff6732, 0, 1, 0, 0.53, 0.11);
  disk(0xffcf4d, 0, 1.06, 0, 0.34, 0.08);
  const core = bead(0xff6732, 0, 1.3, 0, 0.24);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      x = Math.cos(a),
      z = Math.sin(a);
    const tooth = spike(i % 2 ? 0x543141 : 0x412635, 0.62 * x, 0.57, 0.62 * z, 0.29, 1.22 + (i % 3) * 0.13);
    tooth.rotation.z = 0.16 * x;
    tooth.rotation.x = -0.16 * z;
    spike(0xff6732, 0.77 * Math.cos(a + 0.39), 0.31, 0.77 * Math.sin(a + 0.39), 0.14, 0.7);
  }
  return {
    root,
    animate(t: number) {
      core.position.y = 1.36 + Math.sin(t * 3) * 0.11;
      core.rotation.y = t;
    },
  };
}

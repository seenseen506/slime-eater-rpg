// Original pixel sprites. Silhouettes use a 16-unit grid, with a 2px halo for accents.
import { mkdirSync, writeFileSync } from "node:fs";
const ink = "25192f",
  light = "fff9df";
const colors = {
  gold: "8f4132 d97b31 ffc442 fff398",
  flame: "861639 d73529 ff6c1a ffd337",
  ice: "313378 246bce 45d6ff cbffff",
  sun: "a33729 e88322 ffde30 fffbc3",
  lime: "22543d 479341 9cea42 eaff7e",
  blood: "790d32 c8193c fa3558 ffa098",
  blue: "24286b 364ca8 538df4 c7faff",
  coral: "7c183d cf3251 ff6758 ffb086",
  mint: "105051 159279 3be693 baffe1",
  violet: "4d1f75 7532c0 c664fb f2bdff",
  dark: "302050 41269a 8953dd e994ff",
  rose: "782559 be3990 fe74c3 ffd8e6",
  sea: "13456c 158ca7 20d8dc b1ffea",
  steel: "373455 666497 a2b8d2 f1ffff",
};
for (const k in colors) colors[k] = colors[k].split(" ");
const { gold: G, steel: S, mint: M, blood: R, ice: I, violet: V, flame: F } = colors;
let grid;
const put = (x, y, c) => grid.set((y + 8) * 40 + x + 8, c);
const coords = (k) => [(k % 40) - 8, Math.floor(k / 40) - 8];
function line(c, ...pts) {
  for (let j = 0; j + 3 < pts.length; j += 2) {
    const [x, y, u, v] = pts.slice(j, j + 4),
      n = Math.max(Math.abs(x - u), Math.abs(y - v), 1);
    for (let i = 0; i <= n; i++) put(Math.round(x + ((u - x) * i) / n), Math.round(y + ((v - y) * i) / n), c);
  }
}
function poly(c, ...pts) {
  for (let y = -2; y < 18; y++) {
    const xs = [];
    for (let j = 0; j < pts.length; j += 2) {
      const x1 = pts[j],
        y1 = pts[j + 1],
        x2 = pts[(j + 2) % pts.length],
        y2 = pts[(j + 3) % pts.length];
      if (y1 > y !== y2 > y) xs.push(x1 + ((x2 - x1) * (y - y1)) / (y2 - y1));
    }
    xs.sort((a, b) => a - b);
    for (let j = 0; j < xs.length; j += 2) for (let x = Math.ceil(xs[j]); x < xs[j + 1]; x++) put(x, y, c);
  }
  line(c, ...pts, ...pts.slice(0, 2));
}
const box = (c, x, y, w, h) => {
  for (let j = y; j < y + h; j++) line(c, x, j, x + w - 1, j);
};
function orb(c, x, y, r, h = r) {
  for (let i = -h; i <= h; i++) {
    const d = Math.floor((r + 0.35) * Math.sqrt(1 - (i / (h + 0.3)) ** 2));
    line(c, x - d, y + i, x + d, y + i);
  }
}
function layer(fn, outline = ink) {
  const base = grid;
  grid = new Map();
  fn();
  const top = grid;
  grid = base;
  if (outline) for (const k of top.keys()) for (const d of [-40, -1, 1, 40]) grid.set(k + d, outline);
  for (const [k, c] of top) grid.set(k, c);
}
function glint(x, y, c = G[3], n = 1) {
  line(c, x - n, y, x + n, y);
  line(c, x, y - n, x, y + n);
  put(x, y, light);
}
function gem(p, x, y, r) {
  poly(p[0], x, y - r, x + r, y, x, y + r, x - r, y);
  poly(p[2], x, y - r, x + r, y, x, y + 1, x - r, y);
  line(p[3], x, y - r, x - r, y, x, y + 1);
  put(x - 1, y - 1, light);
}
function coin(p, x, y, r) {
  orb(p[0], x, y, r);
  orb(p[3], x, y - 1, r - 1);
  orb(p[1], x, y, r - 2);
  orb(p[2], x, y + 1, r - 3);
  line(light, x - 2, y - r + 2, x, y - r + 2);
}
const glyphs = {
  aurora() {
    for (let x = 0; x < 17; x++) {
      const y = Math.round(4 + 2.7 * Math.sin(x * 0.42));
      const c = [V, I, M, I, V][Math.floor(x / 4)];
      line(c[0], x, y + 8, x, y + 6);
      line(c[1], x, y + 5, x, y + 3);
      line(c[2], x, y + 2, x, y);
      put(x, y, c[3]);
    }
    glint(4, 2);
    glint(11, 1, light);
    glint(8, 9, M[3], 2);
  },
  sword(p) {
    line(G[0], 1, 15, 6, 10);
    line(G[2], 0, 14, 5, 9);
    poly(p[1], 4, 8, 11, 1, 15, 0, 14, 4, 7, 11);
    poly(p[3], 4, 8, 11, 1, 15, 0, 6, 9);
    line(light, 6, 7, 11, 2);
    line(G[1], 2, 7, 8, 13);
    line(G[3], 2, 6, 9, 13);
    gem(p, 5, 10, 2);
    box(G[2], 0, 13, 3, 3);
    put(0, 13, light);
  },
  fist(p) {
    poly(p[0], 1, 7, 5, 2, 13, 3, 15, 8, 11, 14, 4, 14);
    for (let i = 0; i < 4; i++) {
      const x = i * 4,
        y = [4, 1, 0, 2][i];
      box(p[1], x, y, 3, 8);
      box(p[2], x, y, 3, 5);
      box(p[3], x, y, 2, 2);
    }
    line(p[2], 3, 9, 9, 7, 10, 9, 5, 11);
    line(light, 3, 8, 8, 7);
    box(G[1], 4, 13, 8, 3);
    box(G[3], 4, 13, 8, 1);
  },
  fire(p) {
    poly(p[0], 1, 7, 4, 9, 3, 4, 6, 6, 7, 0, 11, 4, 12, 8, 15, 5, 14, 12, 10, 15, 5, 15, 1, 12);
    poly(p[2], 2, 9, 5, 10, 4, 6, 7, 8, 8, 2, 11, 7, 11, 10, 14, 8, 12, 13, 6, 14, 3, 12);
    poly(p[3], 5, 11, 7, 12, 9, 7, 11, 12, 9, 14, 6, 14);
    line(light, 8, 11, 7, 13, 9, 13);
  },
  bolt(p) {
    poly(p[0], 7, 1, 14, 0, 10, 6, 15, 6, 2, 16, 6, 10, 0, 10);
    poly(p[2], 7, 1, 14, 0, 8, 7, 14, 6, 4, 14, 7, 8, 1, 9);
    line(p[3], 1, 9, 7, 1, 12, 1);
    line(light, 7, 8, 10, 8);
  },
  heart(p) {
    poly(p[0], 0, 4, 3, 1, 5, 1, 8, 4, 11, 1, 13, 1, 16, 4, 16, 8, 8, 16, 0, 8);
    poly(p[2], 0, 4, 3, 1, 5, 1, 8, 4, 11, 1, 13, 1, 15, 4, 14, 8, 7, 13, 1, 7);
    line(p[3], 2, 6, 2, 4, 4, 2, 5, 2);
    line(light, 3, 4, 4, 3);
    put(12, 3, p[3]);
  },
  drop(p) {
    poly(p[0], 8, 0, 14, 9, 13, 13, 10, 15, 6, 15, 2, 12, 2, 9);
    poly(p[2], 8, 0, 13, 9, 11, 12, 6, 13, 3, 10);
    line(p[3], 4, 10, 5, 7, 8, 2);
    line(light, 5, 9, 6, 7);
    put(10, 12, p[3]);
  },
  shield(p) {
    poly(G[1], 0, 2, 8, 0, 16, 2, 15, 10, 8, 16, 1, 10);
    line(G[3], 1, 9, 0, 2, 8, 0, 16, 2);
    poly(p[0], 2, 4, 8, 2, 14, 4, 13, 9, 8, 14, 3, 9);
    poly(p[2], 2, 4, 8, 2, 8, 13, 3, 9);
    line(p[3], 3, 7, 3, 4, 7, 3);
    line(p[1], 13, 5, 12, 9, 9, 12);
  },
  tower(p) {
    box(p[0], 2, 4, 13, 12);
    box(p[2], 2, 4, 7, 11);
    for (const x of [1, 7, 13]) box(p[3], x, 0, 3, 5);
    box(p[2], 1, 4, 15, 3);
    box(G[2], 1, 6, 15, 1);
    box(p[0], 6, 11, 5, 5);
    box(ink, 7, 10, 3, 6);
    line(p[1], 2, 9, 5, 9);
    put(4, 8, p[0]);
    box(p[1], 11, 11, 3, 1);
    box(G[3], 2, 14, 3, 2);
    box(G[2], 12, 14, 3, 2);
  },
  cross(p) {
    box(p[0], 0, 5, 16, 6);
    box(p[0], 5, 0, 6, 16);
    box(p[2], 1, 5, 14, 5);
    box(p[2], 5, 0, 5, 15);
    line(p[3], 1, 5, 5, 5, 5, 0, 9, 0);
    glint(7, 6, light, 2);
  },
  star(p) {
    poly(p[0], 8, 0, 10, 5, 16, 7, 11, 10, 8, 16, 5, 10, 0, 7, 6, 5);
    poly(p[2], 8, 0, 10, 6, 16, 7, 9, 9, 8, 14, 6, 9, 0, 7, 6, 5);
    glint(8, 7, p[3], 3);
    glint(8, 7, light);
  },
  moon(p) {
    orb(p[0], 8, 8, 8);
    orb(p[2], 7, 7, 7);
    orb(p[3], 6, 6, 5);
    for (const k of [...grid.keys()]) {
      const [x, y] = coords(k);
      if ((x - 11) ** 2 + (y - 4) ** 2 < 48) grid.delete(k);
    }
    glint(12, 4, G[2], 2);
    put(4, 9, light);
  },
  leaf(p) {
    poly(p[0], 2, 12, 2, 6, 6, 2, 15, 0, 14, 9, 10, 13, 4, 14);
    poly(p[2], 2, 12, 3, 6, 6, 3, 15, 0, 4, 13);
    line(p[1], 5, 13, 12, 6, 12, 10, 9, 12);
    line(p[3], 0, 15, 12, 3);
    line(light, 4, 7, 6, 5);
    line(p[3], 5, 10, 5, 7);
    line(p[2], 7, 9, 10, 9);
  },
  crown(p) {
    poly(G[0], 0, 2, 5, 7, 8, 0, 11, 7, 16, 2, 14, 14, 2, 14);
    poly(G[2], 0, 2, 5, 8, 8, 0, 11, 8, 16, 2, 14, 11, 2, 11);
    line(G[3], 2, 11, 0, 2, 5, 8, 8, 0);
    box(G[3], 2, 13, 12, 1);
    gem(p, 8, 9, 3);
    for (const x of [0, 8, 16]) glint(x, x === 8 ? 0 : 2);
  },
  tooth(p) {
    poly(p[0], 0, 1, 8, 3, 16, 1, 14, 10, 10, 16, 11, 7, 5, 7, 6, 16, 2, 11);
    for (const x of [1, 11]) {
      line(p[2], x, 3, x + 4, 3);
      poly(p[3], x, 4, x + 3, 5, x === 1 ? 5 : 11, 13);
    }
    line(p[2], 5, 4, 9, 4);
  },
  coin() {
    coin(G, 8, 8, 8);
    gem(G, 8, 8, 4);
    line(light, 6, 8, 8, 6);
  },
  bag(p) {
    poly(p[0], 2, 0, 13, 0, 10, 5, 15, 10, 14, 14, 11, 16, 3, 15, 0, 12, 1, 9, 5, 5);
    orb(p[1], 7, 10, 6, 5);
    orb(p[2], 5, 9, 4);
    box(G[2], 4, 4, 8, 2);
    box(p[2], 5, 1, 6, 2);
    gem(G, 8, 10, 4);
    glint(6, 9);
  },
  book(p) {
    box(G[0], 1, 0, 14, 16);
    box(G[3], 2, 11, 13, 4);
    box(p[1], 1, 0, 14, 13);
    box(p[2], 2, 0, 2, 13);
    line(G[3], 5, 0, 14, 0, 14, 2);
    gem(G, 9, 6, 4);
    box(R[2], 9, 12, 3, 5);
    put(2, 1, light);
  },
  eye(p) {
    poly(p[1], 0, 8, 5, 3, 11, 3, 16, 8, 11, 13, 5, 13);
    poly(light, 1, 8, 5, 5, 11, 5, 15, 8, 11, 11, 5, 11);
    orb(p[2], 8, 8, 4);
    orb(p[0], 8, 8, 2, 3);
    box(light, 6, 6, 2, 2);
    line(G[2], 8, 0, 8, 2);
    put(3, 1, G[3]);
    put(13, 1, G[3]);
  },
  dna(p) {
    for (let y = 1; y < 16; y += 3) line(S[2], 3, y, 13, y);
    for (const j of [-1, 1])
      for (let y = 0; y <= 16; y++) {
        const x = 8 + j * Math.round(5 * Math.cos((y * Math.PI) / 8));
        const c = j < 0 ? p : G;
        box(c[0], x - 1, y, 3, 2);
        line(c[2], x - 1, y, x + 1, y);
        put(x - 1, y, c[3]);
      }
  },
  skull(p) {
    orb(p[1], 8, 7, 8, 7);
    orb(p[2], 7, 6, 7, 6);
    box(p[2], 4, 10, 9, 5);
    for (const x of [5, 11]) orb(ink, x, 8, 2);
    put(8, 11, p[0]);
    for (const x of [6, 10]) box(p[0], x, 13, 1, 2);
    line(p[3], 2, 4, 5, 1, 9, 1);
    glint(5, 3);
  },
  potion(p) {
    orb(p[0], 8, 10, 7, 6);
    orb(p[2], 8, 10, 6, 5);
    box(p[3], 5, 3, 7, 4);
    box(G[1], 4, 0, 9, 3);
    box(G[3], 4, 0, 9, 1);
    box(S[3], 4, 4, 9, 1);
    box(p[1], 4, 11, 9, 3);
    line(light, 3, 10, 4, 8);
    glint(10, 10, p[3]);
  },
  target(p) {
    orb(G[1], 8, 8, 7);
    orb(S[3], 8, 8, 6);
    orb(p[2], 8, 8, 5);
    orb(ink, 8, 8, 3);
    gem(p, 8, 8, 2);
    for (let i = 0; i <= 3; i++) {
      put(8, i, G[2]);
      put(8, 16 - i, G[2]);
      put(i, 8, G[2]);
      put(16 - i, 8, G[2]);
    }
  },
  flower(p) {
    for (const [x, y] of [
      [8, 3],
      [3, 7],
      [13, 7],
      [5, 12],
      [11, 12],
    ]) {
      orb(p[0], x, y, 3);
      orb(p[2], x, y - 1, 3);
      glint(x - 1, y - 2, p[3]);
    }
    coin(G, 8, 8, 4);
  },
  egg(p) {
    orb(p[0], 8, 9, 7);
    orb(p[2], 8, 8, 6, 8);
    orb(p[3], 6, 6, 3, 5);
    line(light, 5, 6, 6, 3);
    line(p[1], 2, 9, 5, 11, 8, 8, 11, 11, 14, 8);
    gem(G, 8, 13, 2);
  },
  snow(p) {
    for (const [x, y] of [
      [0, 8],
      [8, 0],
      [2, 2],
      [14, 2],
    ]) {
      line(p[1], x, y, 16 - x, 16 - y);
      glint(x, y, p[3]);
      glint(16 - x, 16 - y, p[3]);
    }
    gem(p, 8, 8, 5);
    glint(8, 8, light);
  },
  ring(p) {
    orb(p[0], 8, 8, 8);
    orb(p[2], 8, 7, 7);
    for (const k of [...grid.keys()]) {
      const [x, y] = coords(k);
      if ((x - 8) ** 2 + (y - 8) ** 2 < 28) grid.delete(k);
    }
    glint(3, 3, p[3]);
    glint(13, 13, p[3]);
  },
  dice(p) {
    box(p[0], 1, 3, 15, 13);
    box(p[2], 0, 1, 14, 13);
    line(p[3], 0, 11, 0, 2, 1, 1, 13, 1);
    for (const x of [2, 9]) for (const y of [3, 10]) box(ink, x, y, 3, 2);
    gem(G, 7, 7, 2);
  },
  tree(p) {
    poly(G[0], 2, 16, 7, 11, 6, 6, 10, 6, 9, 11, 14, 16);
    line(G[2], 5, 14, 8, 11, 8, 6);
    for (const [x, y] of [
      [3, 7],
      [13, 7],
      [8, 4],
    ]) {
      orb(p[1], x, y, 4);
      orb(p[2], x - 1, y - 1, 3);
      glint(x - 1, y - 2, p[3]);
    }
    gem(G, 8, 7, 3);
  },
};
function stamp(name, p, x = 8, y = 8, scale = 1, flip = 1) {
  const base = grid;
  grid = new Map();
  glyphs[name](p);
  const art = grid;
  grid = base;
  for (const [k, c] of art) {
    const [u, v] = coords(k);
    put(Math.round(x + (u - 8) * scale * flip), Math.round(y + (v - 8) * scale), c);
  }
}
function wings(p) {
  for (const d of [-1, 1]) {
    for (let j = 2; j >= 0; j--) {
      const x = 8 + d * (9 - j),
        y = j * 4;
      poly(p[0], x, y, x, 4 + y, 8 + 3 * d, y + 9, 8, y + 7);
      poly(p[2], x, y, x, 2 + y, 8 + 3 * d, y + 7, 8, y + 5);
      line(p[3], x, y, 8 + 4 * d, y + 3);
    }
  }
}
function render(path, spec) {
  const [shape, palette, frame, mark, accent] = spec.split(" "),
    p = colors[palette],
    secondary = colors[accent] ?? G;
  grid = new Map();
  let size = 1;
  if (frame === "crest") {
    layer(() => {
      poly(G[0], 0, 3, 8, -1, 16, 3, 16, 11, 8, 17, 0, 11);
      line(G[3], 0, 9, 0, 3, 8, -1, 16, 3);
      line(G[2], 0, 11, 8, 17, 16, 11, 16, 4);
      poly("19273c", 1, 4, 8, 1, 15, 4, 15, 10, 8, 15, 1, 10);
      for (const d of [-1, 1]) {
        const x = 8 + 8 * d;
        poly(G[1], x, 7, x + d, 4, x + d, 10, x, 12);
        put(x, 6, light);
      }
      glint(8, 0);
      put(8, 16, light);
    });
    size = 0.64;
  } else if (frame === "wing") {
    layer(() => wings(G));
    size = 0.74;
  } else if (frame === "speed") {
    layer(() => {
      for (const j of [0, 1, 2]) {
        const y = 3 + j * 5;
        poly(G[1], -1, y, 10, y, 8, y + 3, 3, y + 2);
        line(G[3], -1, y, 9, y);
      }
    });
    size = 0.86;
  } else if (frame === "halo") {
    layer(() => stamp("ring", G, 8, 8, 1.1));
    size = 0.75;
  } else if (frame === "pair") {
    for (const d of [-1, 1]) layer(() => stamp(shape, d < 0 ? p : secondary, 8 + 4 * d, 8 + 2 * d, 0.59, d));
  } else if (frame === "comet") {
    layer(() => {
      poly(F[1], 0, 9, 8, 0, 7, 4, 17, -1, 13, 9, 16, 7, 9, 16);
      line(G[3], 3, 9, 14, 1);
      line(G[2], 8, 10, 15, 3);
    });
    size = 0.72;
  } else if (frame === "ribbon") {
    layer(() => {
      for (const d of [-1, 1]) {
        poly(R[0], 8, 7, 8 + d * 6, 8, 8 + d * 8, 17, 8 + d * 4, 15, 8 + d * 2, 17);
        line(R[2], 8 + d * 3, 9, 8 + d * 5, 14);
      }
    });
    size = 0.86;
  } else if (frame === "horn") {
    layer(() => {
      for (const d of [-1, 1]) {
        poly(G[1], 8 + d * 9, 0, 8 + d * 6, 5, 8, 7, 8 + d * 7, 10);
        line(G[3], 8 + d * 9, 0, 8 + d * 6, 6);
      }
    });
    size = 0.81;
  }
  if (frame !== "pair")
    layer(() =>
      stamp(
        shape,
        p,
        frame === "speed" ? 10 : frame === "comet" ? 5 : 8,
        frame === "comet" ? 11 : frame === "ribbon" ? 6 : 8,
        size,
      ),
    );
  if (frame === "key" || frame === "flash" || frame === "wing" || frame === "halo") {
    layer(() => {
      glint(0, 2, G[2]);
      glint(16, 13, G[3]);
      put(15, 0, light);
    });
  }
  if (mark && mark !== "x")
    layer(() =>
      stamp(
        mark,
        secondary,
        frame === "center" ? 8 : 13,
        frame === "center" ? 8 : 13,
        frame === "center" ? 0.5 : 0.55,
      ),
    );
  const pts = [...grid.keys()].map(coords);
  const offset = (axis) => {
    const v = pts.map((a) => a[axis]),
      lo = Math.min(...v),
      hi = Math.max(...v);
    if (hi - lo > 21) throw Error(path + " " + lo + " " + hi);
    return Math.floor((23 - lo - hi) / 2);
  };
  const dx = offset(0),
    dy = offset(1);
  const runs = new Map();
  for (let y = 1; y < 23; y++)
    for (let x = 1; x < 23; ) {
      const at = (u) => grid.get((y - dy + 8) * 40 + u - dx + 8);
      const c = at(x);
      let j = x + 1;
      while (j < 23 && at(j) === c) j++;
      if (c) runs.set(c, (runs.get(c) ?? "") + "M" + x + " " + y + "h" + (j - x) + "v1h-" + (j - x) + "z");
      x = j;
    }
  const paths = Array.from(runs, ([c, d]) => '<path fill="#' + c + '" d="' + d + '"/>').join("");
  writeFileSync(
    "public/" + path + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
      paths +
      "</svg>\n",
  );
}
mkdirSync("public/icons/legacy", { recursive: true });
const paths = [
  "fire flame",
  "snow ice",
  "bolt sun",
  "skull lime",
  "drop blood",
  "shield blue",
  "fist coral",
  "leaf mint",
  "crown violet",
  "moon dark",
  "star rose",
  "tooth sea",
];
paths.forEach((s, i) => render("legacy34/crest" + i, s + " crest"));
const mastery = [
  "fire flame halo",
  "tower ice flash snow ice",
  "bolt sun speed",
  "skull lime horn drop lime",
  "shield blood center drop blood",
  "shield blue wing",
  "heart coral horn",
  "flower mint flash leaf mint",
  "crown violet wing",
  "moon dark pair x violet",
  "star rose pair x ice",
  "dna sea halo",
  "sword coral wing",
  "shield blue center star ice",
  "bolt sea pair x sun",
  "heart blood flash cross mint",
  "star sun comet",
  "star ice wing",
  "tree mint halo",
];
const gifts = [
  "book sea flash sword steel",
  "aurora mint plain star rose",
  "shield sea center eye sun",
  "dna rose flash star ice",
  "fire violet wing",
  "crown rose flash",
  "star sun ribbon",
];
const branches = [
  [
    "sword steel flash",
    "fist coral speed",
    "sword blood speed",
    "target flame flash",
    "bolt coral halo",
    "star flame pair x coral",
    "skull coral flash sword steel",
    "fire flame speed",
    "sword flame horn",
    "sword coral plain drop blood",
    "bolt sun wing sword steel",
    "sword blood halo drop ice",
  ],
  [
    "shield blue flash",
    "ring ice center drop sea",
    "shield sea center cross ice",
    "cross mint flash",
    "tower steel plain crown sun",
    "shield ice center bolt sun",
    "heart coral plain shield steel",
    "shield blue horn",
    "sword ice plain shield blue",
    "potion lime plain cross steel",
    "tower blue wing",
    "heart blood wing",
  ],
  [
    "drop sea halo",
    "ring violet flash",
    "fist violet plain drop ice",
    "drop ice wing",
    "star violet pair x ice",
    "drop flame pair x ice",
    "drop sea plain cross ice",
    "star violet flash",
    "shield violet center drop ice",
    "book violet plain bolt ice",
    "star violet comet",
    "shield violet halo drop sea",
  ],
  [
    "tooth steel flash",
    "tooth rose plain heart blood",
    "tooth sea plain drop sea",
    "tooth violet plain star sun",
    "coin sun plain tooth steel",
    "target rose plain tooth steel",
    "potion rose plain heart blood",
    "tooth rose horn crown sun",
    "star rose plain coin sun",
    "dna sea flash",
    "heart rose halo tooth steel",
    "target blood wing shield ice",
  ],
  [
    "coin sun flash",
    "coin sun pair x sun",
    "target sun plain coin sun",
    "bag coral flash",
    "skull sun plain coin sun",
    "dice steel plain coin sun",
    "bag mint plain heart blood",
    "bag sun plain coin sun",
    "crown blood plain coin sun",
    "book sun plain star rose",
    "dice sea wing",
    "coin sun halo leaf mint",
  ],
  [
    "egg mint flash",
    "leaf lime plain heart blood",
    "book mint plain drop sea",
    "star mint plain coin sun",
    "tree sea plain drop ice",
    "leaf mint pair x lime",
    "dna mint plain shield sea",
    "crown mint plain sword steel",
    "flower rose plain cross mint",
    "book coral plain crown sun",
    "dna ice wing",
    "egg mint halo bolt sun",
  ],
];
for (const [dir, list] of [
  ["mastery/", mastery],
  ["legacy/gift", [null, ...gifts]],
  ["legacy/node", branches.flat()],
])
  list.forEach((s, i) => {
    if (s) render("icons/" + dir + i, s);
  });

// A different silhouette for each tier and a zone-coloured motif for regional discoveries.
const zoneArt = ["leaf mint", "snow ice", "fire flame", "star sun", "moon dark", "crown blood"];
const honorArt = [
  ...paths.map((s) => s + " ribbon"),
  ...paths.map((s) => s + " wing crown sun"),
  ...paths.map((s) => s + " halo star rose"),
  ...zoneArt.map((s) => s + " ribbon eye sea"),
  ...zoneArt.map((s) => s + " horn tooth steel"),
  ...zoneArt.map((s) => s + " halo dna sea"),
  ...["sword flame", "shield ice", "book violet", "tooth rose", "bag sun", "egg mint"].map(
    (s) => s + " ribbon crown sun",
  ),
  "coin sun ribbon",
  "bag mint ribbon",
  "crown sea ribbon coin sun",
  "potion ice ribbon",
  "potion mint ribbon",
  "potion rose ribbon crown sun",
  "egg ice ribbon",
  "egg violet ribbon",
  "egg sun ribbon crown sun",
  "dna lime ribbon",
  "dna ice ribbon",
  "dna violet ribbon",
  "dna sun ribbon crown blood",
  "bolt ice ribbon",
  "skull flame ribbon",
  "star mint ribbon",
  "moon dark ribbon star flame",
  "leaf lime ribbon",
  "leaf sun ribbon",
  "tower sea ribbon",
  "tower violet ribbon",
  "tower sun ribbon crown blood",
];
honorArt.forEach((s, i) => render("icons/achievement/" + (i + 18), s));
const fashion = [
  "flower blood halo",
  "drop sea ribbon",
  "leaf mint center star sun",
  "crown violet halo",
  "moon dark center star violet",
  "leaf mint wing",
  "snow ice wing",
  "moon dark wing",
  "fire flame wing",
  "flower rose wing",
  "drop ice flash",
  "tree lime flash",
  "skull flame horn",
  "skull dark horn",
  "crown sun flash",
  "star sun flash",
  "drop ice halo",
  "fire coral halo",
  "flower rose halo",
  "moon violet halo",
];
mkdirSync("public/icons/style", { recursive: true });
fashion.forEach((s, i) => render("icons/style/" + i, s));

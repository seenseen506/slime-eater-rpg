// Rebuild the V30 pixel landscapes and storybook dioramas with Node. No external assets.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { deflateSync, crc32 } from "node:zlib";
const base = "public/world/";
mkdirSync(base, { recursive: true });
const uint = (n) => {
  const a = Buffer.alloc(4);
  a.writeUInt32BE(n);
  return a;
};
function block(name, data) {
  const b = Buffer.concat([Buffer.from(name), data]);
  return Buffer.concat([uint(data.length), b, uint(crc32(b))]);
}
function save(name) {
  const raw = Buffer.alloc(H * (W * 4 + 1));
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (px[y][x]) raw.writeUInt32BE(parseInt(px[y][x] + "ff", 16), y * (W * 4 + 1) + x * 4 + 1);
  writeFileSync(
    base + name + ".png",
    Buffer.concat([
      Buffer.from("89504e470d0a1a0a", "hex"),
      block("IHDR", Buffer.concat([uint(W), uint(H), Buffer.from([8, 6, 0, 0, 0])])),
      block("IDAT", deflateSync(raw)),
      block("IEND", Buffer.alloc(0)),
    ]),
  );
}
let W, H, px, seed;
const start = (w, h, n) => {
  W = w;
  H = h;
  seed = n;
  px = Array.from({ length: h }, () => Array(w).fill(""));
};
const rand = (n) => Math.floor(((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * n);
function box(x, y, w, h, c) {
  x = Math.round(x);
  y = Math.round(y);
  for (let j = Math.max(0, y); j < Math.min(H, y + h); j++)
    if (x < W && x + w > 0) px[j].fill(c, Math.max(0, x), Math.min(W, x + Math.round(w)));
}
function oval(x, y, w, h, c) {
  for (let j = -h; j <= h; j++) {
    const s = Math.round(w * Math.sqrt(1 - (j / (h + 0.3)) ** 2));
    box(x - s, y + j, 2 * s + 1, 1, c);
  }
}
function peak(x, y, w, h, c, l, flat = 0) {
  for (let i = 0; i <= h; i++) {
    const d = Math.round((w * i) / h) + flat;
    box(x - d, y + i, 2 * d + 1, 1, c);
    if (l) box(x - d, y + i, d + Math.round(i * 0.13), 1, l);
  }
}
function star(x, y, c) {
  box(x - 1, y, 3, 1, c);
  box(x, y - 1, 1, 3, c);
}
function stamp(rows, colors, x, y) {
  rows.forEach((r, i) =>
    [...r].forEach((ch, j) => {
      if (colors[ch]) box(x + j, y + i, 1, 1, colors[ch]);
    }),
  );
}
function icon(path, x, y, scale = 1) {
  const raw = readFileSync("public/icons/" + path + ".svg", "utf8");
  for (const [, c, d] of raw.matchAll(/fill="#(\w+)" d="([^"]+)"/g))
    for (const [, a, b, w] of d.matchAll(/M(\d+) (\d+)h(\d+)v1/g))
      box(x + scale * a, y + scale * b, scale * w, scale, c);
}
// The heart uses a symmetric silhouette and keeps its cleft clear at 16px.
start(24, 24, 1);
const heart = [
  "...####......####...",
  "..#pppp#....#pppp#..",
  ".#pwwppp#..#pppppp#.",
  "#pwpppppr##rppppppr#",
  "#pwpppprrrrrrpppppr#",
  "#ppppprrrrrrrrppprr#",
  "#ppprrrrrrrrrrrrrrd#",
  "#prrrrrrrrrrrrrrrdd#",
  ".#rrrrrrrrrrrrrrdd#.",
  ".#rrrrrrrrrrrrrddd#.",
  "..#rrrrrrrrrrrddd#..",
  "...#rrrrrrrrrddd#...",
  "....#rrrrrrrddd#....",
  ".....#rrrrrddd#.....",
  "......#rrrddd#......",
  ".......#rddd#.......",
  "........#dd#........",
  ".........##.........",
];
stamp(heart, { "#": "45182e", p: "ff8190", w: "fff9dc", r: "f63856", d: "ba1f49" }, 2, 3);
const strokes = new Map();
px.forEach((row, y) =>
  row.forEach((color, x) => {
    if (color) strokes.set(color, (strokes.get(color) || "") + "M" + x + " " + y + "h1v1h-1z");
  }),
);
writeFileSync(
  "public/icons/hud/heart.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
    [...strokes].map(([k, v]) => '<path fill="#' + k + '" d="' + v + '"/>').join("") +
    "</svg>\n",
);
const actors = [
  [
    "...bb...........bb...",
    "...bob.........bob...",
    "..boobbgggggggbsoob..",
    "..bossbggyygggbssob..",
    "..booggyyyyyyygggob..",
    "...bgggggggggggggb...",
    ".bbgggggyyHyygggggb..",
    "bgggggggggggggggggggb",
    ".bbbbbbbbbbbbbbbbbbb.",
    "..boooooowwwoooooob..",
    "..booobboowoobbooob..",
    ".boowwbwwwowwwbwwoob.",
    ".bwwwwwwwbbbwwwwwwwb.",
    "..bwwwwwwwbwwwwwwwb..",
    "...bbwwwbbbbbwwwbb...",
    "...bggbbbbbbbbgggb...",
    "..bgggggyyygggggggb..",
    ".bggogggyyygggggoogb.",
    ".boowgggbbbggggwwoob.",
    "..bbbbbgggggggbbbbb..",
    "....bboobbbbboobb....",
    ".....bbb.....bbb.....",
  ],
  [
    "............bbb...w..",
    "........bbbbggb..ww..",
    "......bbgggygb..wyb..",
    ".....bgggygggb.wyb...",
    "....bgggggggggbbb....",
    "...bgggggggggggb.....",
    "..bgggggggyyygggb....",
    ".bggggyybbbbbyyggb...",
    "bgggybbdddddddbbggb..",
    "bgggbdddddddddddbgb..",
    "bgggbddwwddddwwdbgb..",
    ".bggbddwyddddwydbgb..",
    "..bgbddddddddddbbgb..",
    "...bbbooooooooobbb...",
    "....boooorrrroob.....",
    "...bggboorrrrobgb..y.",
    "..bgggbbboooobgggb.y.",
    ".bgggbggbyyybgggbby..",
    ".bggbbbgbbybbgbbbyb..",
    "bgggbbbbbbbbbbbybb...",
    "bbbbbbwwbbbbwwbbb....",
    ".....bbb....bbb......",
  ],
  [
    "......b.......b......",
    ".....byb.....byb.....",
    ".....bybbbbbbyb......",
    "....bbwwwwwwwbb......",
    "...bwwwwHHwwwwwb.....",
    "..bwwwHHyyHHwwwwb....",
    "..bwwHHHyyHHHwwwb....",
    ".bwwHHbbbbbbHHHwwb...",
    ".bwwbbdddddddbbwwb...",
    "bwwbdddddddddddbwwb..",
    "bwwbddHHdddHHddbwwb..",
    "bwwbddHwdddHwddbwwb..",
    "bHwbdddddddddddbwHb..",
    ".bHbbdddddddddbbHb...",
    "..bbgbbbbbbbbbgbb....",
    "...bggHHHyHHHggb.....",
    "..bgggggyyygggggb....",
    ".bgggggggygggggggb...",
    "bHggbggggggggbggHHb..",
    ".HHbbHggggggHbbHHb...",
    "..b.bHHgHHgHHb.b.....",
    ".....bbHbbHbb........",
  ],
];
function npc(n, x, y) {
  stamp(
    actors[n],
    {
      b: "201530",
      o: "e97938",
      s: "ffc5ae",
      w: "ffefd0",
      H: "80f9ee",
      d: "322242",
      y: "ffd453",
      g: ["9c3541", "258267", "7944b8"][n],
      r: "b33827",
    },
    x,
    y,
  );
}
for (let i = 0; i < 3; i++) {
  start(24, 24, 1);
  npc(i, 2, 1);
  save("npc" + i);
}
const skies = [
  "166f86 5abfa9 ffdf91 83c58c 429376 286356 173f43 0e2633 83d355 f5fe9d",
  "2b4e9c 589eda b9f4ff 8dbfe9 518dca 316399 243761 151c48 83edff eeffff",
  "562956 b93b49 f98953 cd4e40 922c38 5b2436 331c34 21172f ff592d ffe079",
  "aa4c65 f09662 ffe09a d17351 b04d46 873342 56243e 331b31 ffad45 fff5b9",
  "291949 754194 dc74b4 9955a2 663479 422454 281b41 13132e c457ff 7ffff5",
  "362767 a25f9d ffd087 c07588 915081 522964 33234d 171737 ffa844 fff9bd",
].map((x) => x.split(" "));
function landscape(z, s) {
  start(240, 80, 3421 + z * 241 + s * 103);
  const [sky, mid, haze, far, rock, dusk, leaf, ink, pop, glow] = skies[z];
  for (let y = 0; y < 80; y++) box(0, y, 240, 1, y < 9 ? sky : y < 25 ? mid : haze);
  for (let i = 0; i < 36; i++) {
    const x = rand(245),
      y = rand(33);
    box(x, y, 4 + rand(35), 1 + rand(3), y > 22 ? mid : y > 9 ? sky : mid);
  }
  const sunX = [77, 146, 70, 161, 85, 132][z];
  oval(sunX, 21, 13, 13, glow);
  if (z === 4) oval(sunX - 5, 17, 12, 12, mid);
  for (let i = 0; i < 46; i++) box(rand(240), rand(25), 1, 1, glow);
  for (let i = 0; i < 22; i++) {
    let x = rand(242),
      y = 18 + rand(24);
    peak(x, y, 30, 30, rock, far);
  }
  if (z === 2) {
    peak(145, 16, 73, 43, dusk, rock, 12);
    box(133, 15, 25, 3, glow);
    for (let i = 0; i < 17; i++) oval(140 - i * 2, 12 - i, 7 + rand(8), 2 + rand(6), dusk);
    for (let i = 0; i < 9; i++) {
      let x = 134 + rand(22);
      for (let j = 0; j < 15 + rand(20); j++) {
        box(x, 18 + j, 2, 1, j < 8 ? glow : pop);
        x += rand(3) - 1 + (x < 143 ? -1 : 1);
      }
    }
  }
  if (z === 3)
    for (const [x, y] of [
      [49, 27],
      [79, 13],
      [104, 32],
      [188, 27],
    ])
      peak(x, y, 45, 40, dusk, rock);
  if (z === 1)
    for (const x of [40, 88, 186, 208]) {
      const y = 7 + rand(12);
      peak(x, y, 29, 42, dusk, rock);
      peak(x, y, 10, 14, pop, glow);
    }
  if (z === 5 || z === 4)
    for (const [x, y] of [
      [55, 19],
      [78, 29],
      [163, 27],
      [182, 12],
      [205, 27],
    ]) {
      box(x - 7, y, 15, 50, dusk);
      for (let j = 0; j < 3; j++) {
        const b = y + 10 * j;
        peak(x, b - 6, 13, 7, leaf);
        box(x - 14, b - 1, 29, 2, pop);
        box(x - 13, b, 27, 2, ink);
        for (let i = -1; i <= 1; i++) box(x + i * 4 - 1, b + 4, 2, 4, glow);
      }
      box(x, y - 11, 1, 7, ink);
      box(x - 1, y - 12, 3, 3, glow);
    }
  for (let x = 0; x < 240; x++) {
    const y = 50 + Math.round(3 * Math.sin(x / 15)) - rand(3);
    box(x, y, 1, 30, leaf);
    if (z === 0 || z === 4) {
      if (x % 5 === 0) {
        let h = rand(24) + 7;
        box(x, y - h, 2, h, leaf);
        oval(x, y - h, 6, 6, dusk);
        oval(x + 1, y - h - 3, 5, 3, rock);
      }
    }
    if (z === 1 && x % 9 === 0) peak(x, y - rand(19) - 8, 6, 24, leaf);
  }
  box(0, 55, 240, 25, z === 2 ? pop : z === 3 ? rock : dusk);
  for (let i = 0; i < 190; i++) {
    let y = 55 + rand(25);
    box(rand(240), y, rand(14) + 1, 1, rand(5) ? rock : glow);
  }
  for (const side of [0, 1]) {
    const off = side ? 239 : 0,
      sign = side ? -1 : 1;
    for (let i = 0; i < 14; i++) {
      const x = off + sign * rand(52);
      oval(x, 65 + rand(13), 8 + rand(20), 6 + rand(10), ink);
    }
    if (z === 0 || z === 4) {
      for (let y = 0; y < 74; y++) {
        const x = off + sign * (8 + Math.round(7 * Math.sin(y / 16)));
        box(x - 10, y, 21, 1, ink);
        box(x + sign * 9, y, 3, 1, dusk);
      }
      for (let i = 0; i < 50; i++) {
        const x = off + sign * rand(72),
          y = rand(19) - Math.round(Math.abs(x - off) / 4);
        oval(x, y, 8 + rand(10), 5 + rand(5), i < 20 ? rock : i < 35 ? leaf : ink);
      }
      for (let i = 0; i < 10; i++) {
        const x = off + sign * rand(58);
        box(x, 0, 1, 15 + rand(24), leaf);
      }
    } else {
      for (let i = 0; i < 8; i++) {
        const x = off + sign * rand(34),
          y = rand(45);
        if (z === 3 || z === 5) {
          box(x - 4, y, 10, 66, ink);
          box(x - 6, y, 14, 5, leaf);
          box(x - 6, y, 14, 1, pop);
          box(x - 5, y + 9, 12, 1, rock);
        } else peak(x, y, 11, 63, ink, leaf);
      }
    }
    for (let i = 0; i < 26; i++) {
      const x = off + sign * rand(65),
        y = 60 + rand(20);
      if (z === 1 || z === 2) peak(x, y - rand(10), 4, 14, rock, pop);
      else {
        oval(x, y, 6, 3, leaf);
        box(x - 2, y - 2, 4, 1, pop);
        if (i % 2) box(x, y - 3, 2, 2, glow);
      }
    }
  }
  for (let i = 0; i < 24; i++) star(rand(238), rand(70), glow);
}
const props = [
  ["plants/p0", "core/potion", "relics/r31", "plants/p4"],
  ["relics/r15", "relics/r31", "relics/r26", "relics/r7"],
  ["expedition/forge", "hud/heart", "atlas/burn", "relics/r17"],
  ["relics/r43", "hud/mana", "dna/d4", "atlas/mini"],
  ["relics/r19", "mech/m9", "relics/r33", "relics/r0"],
  ["relics/r21", "core/potion", "rooms/chest", "relics/r27"],
];
for (let z = 0; z < 6; z++) {
  landscape(z, 0);
  save("zone" + z);
  const [sky, mid, haze, far, rock, dusk, leaf, ink, pop, glow] = skies[z];
  const scene = (name, key, actor, n) => {
    landscape(z, n);
    oval(120, 79, 74, 14, ink);
    oval(120, 71, 63, 8, leaf);
    oval(120, 68, 53, 6, dusk);
    for (let i = 0; i < 80; i++) box(72 + rand(93), 66 + rand(11), 1 + rand(4), 1, rand(2) ? rock : leaf);
    if (name === "gate") {
      for (let i = 0; i < 4; i++) oval(120, 62, 42 - i * 6, 50 - i * 6, [ink, dusk, pop, ink][i]);
      for (let i = 0; i < 5; i++) {
        box(100 - i * 4, 55 + i * 4, 40 + i * 8, 4, leaf);
        box(100 - i * 4, 55 + i * 4, 40 + i * 8, 1, far);
      }
      for (const x of [69, 161]) {
        box(x, 24, 12, 43, ink);
        box(x - 2, 24, 16, 6, leaf);
        box(x - 2, 24, 16, 2, pop);
        star(x + 6, 36, glow);
      }
      icon("rooms/portal", 108, 27);
      npc(2, 94, 45);
    } else {
      const x = actor >= 0 ? 134 : 120;
      oval(x, 66, 31, 4, ink);
      box(x - 17, 56, 35, 11, leaf);
      box(x - 20, 54, 41, 4, ink);
      box(x - 19, 55, 39, 1, glow);
      oval(x, 36, 24, 23, dusk);
      oval(x, 36, 23, 22, pop);
      oval(x, 36, 22, 21, ink);
      for (let j = 0; j < 20; j++) {
        let a = (2 * Math.PI * j) / 20;
        box(x + Math.cos(a) * 26, 35 + Math.sin(a) * 25, 2, 2, glow);
      }
      icon(key, x - 24, 11, 2);
      if (actor >= 0) {
        oval(89, 68, 17, 3, ink);
        npc(actor, 80, 45);
      }
      for (const side of [0, 1]) {
        const xx = side ? 180 : 56;
        box(xx, 46, 3, 22, ink);
        box(xx - 3, 43, 9, 5, leaf);
        oval(xx + 1, 40, 3, 5, pop);
        oval(xx + 1, 42, 1, 3, glow);
        star(xx, 31, glow);
      }
      star(x - 24, 25, glow);
      star(x + 23, 46, glow);
    }
    save("z" + z + "-" + name);
  };
  scene("gate", "", 2, 44);
  for (let j = 0; j < 5; j++)
    scene("story" + j, j ? props[z][j - 1] : "events/e" + z, [0, 1, 2, 1, 0][j], j + 1);
  for (let j = 0; j < 4; j++) scene("letter" + j, "expedition/story" + (z * 4 + j), j < 2 ? 1 : 0, j + 15);
  for (const [j, key] of ["shop", "camp", "shrine", "secret", "portal", "chest"].entries())
    scene(key, "rooms/" + key, [0, -1, 2, 0, 2, -1][j], j + 23);
  scene("merchant", "expedition/letter", 0, 37);
  scene("hunter", "atlas/mark", 1, 38);
}

// V31. Each ending gets its own skyline, silhouetted subjects and medal.
mkdirSync("public/finale", { recursive: true });
const night31 = "211332",
  light31 = "fff4bd",
  sun31 = "ffc54b";
function blob31(x, y, hue) {
  oval(x, y, 11, 9, night31);
  oval(x, y, 10, 8, hue);
  box(x - 6, y - 5, 4, 2, "fff5e7");
  for (const a of [-1, 1]) box(x + 4 * a, y - 1, 2, 4, night31);
  box(x - 1, y + 3, 3, 1, night31);
}
for (let i = 0; i < 4; i++) {
  landscape([5, 0, 5, 4][i], 80 + i);
  if (i === 0) {
    oval(120, 27, 18, 18, light31);
    for (let j = 0; j < 12; j++) box(120 + rand(19) - 9, 56 + j * 2, 5 + rand(17), 1, sun31);
    for (const side of [-1, 1])
      for (let j = 0; j < 4; j++) {
        const x = 120 + side * (40 + 18 * j),
          y = 23 - rand(15);
        box(x - 5, y, 11, 65, "352344");
        box(x - 7, y, 15, 4, "8b3e49");
        box(x - 7, y, 15, 1, sun31);
        star(x, y + 9, light31);
      }
  } else if (i === 1) {
    for (let j = 0; j < 7; j++) {
      let x = 35 + j * 28,
        y = 34 + rand(7);
      box(x, y, 21, 20, "723038");
      peak(x + 10, y - 10, 14, 12, "b35225", "e58042");
      box(x + 3, y + 6, 4, 6, light31);
      box(x + 14, y + 6, 4, 6, light31);
    }
    box(0, 52, 240, 20, "ab7241");
    for (let j = 0; j < 50; j++) box(rand(240), 52 + rand(18), rand(10), 1, "754338");
  } else {
    for (let y = 0; y < 48; y++)
      box(0, y, 240, 1, ["151230", "251546", "472269", "6a3787"][Math.floor(y / 12)]);
    for (let j = 0; j < 90; j++) {
      const x = rand(238),
        y = rand(46);
      if (j % 8 === 0) star(x, y, light31);
      else box(x, y, 1, 1, "ffd59a");
    }
    if (i === 2) {
      for (let j = 0; j < 14; j++) {
        const x = rand(230),
          y = rand(36);
        for (let k = 0; k < 9; k++) box(x + k, y - k, 2, 1, k < 5 ? "ffe58d" : "d081e6");
        star(x, y, light31);
      }
      oval(120, 24, 15, 15, light31);
      oval(126, 20, 14, 14, "432967");
    } else {
      for (let j = 0; j < 18; j++) {
        const a = (j * Math.PI) / 9;
        for (let d = 24; d < 32 + 5 * (j % 2); d++)
          box(120 + d * Math.sin(a), 32 + d * Math.cos(a), 2, 2, sun31);
      }
      oval(120, 32, 24, 24, "ee6654");
      oval(120, 32, 22, 22, light31);
      oval(120, 32, 20, 20, night31);
      blob31(120, 33, "ef96fa");
      icon("hud/crown", 108, 6);
    }
  }
  for (let j = 0; j < 8; j++) box(55 + j * 5, 78 - j * 2, 130 - j * 10, 2, j % 2 ? night31 : "462643");
  if (i < 3) blob31(120, 55, ["9aeeac", "67f5d4", "c189ff"][i]);
  if (i === 0) icon("plants/p0", 135, 42);
  if (i === 1) {
    npc(0, 79, 41);
    npc(1, 139, 41);
    icon("expedition/letter", 105, 19);
  }
  if (i === 2) npc(2, 82, 41);
  save("../finale/ending" + i);
}
for (let n = 0; n < 8; n++) {
  start(24, 24, n);
  const shade = ["ff804c", "3dd2ab", "7e7ff5", "be58e2", "56a3ff", "ed4574", "ed9a37", "ba3c67"][n];
  oval(11, 11, 10, 10, night31);
  oval(11, 11, 9, 9, sun31);
  oval(11, 11, 8, 8, "8b4839");
  oval(11, 11, 7, 7, shade);
  for (let j = 0; j < 4; j++)
    star(11 + Math.sin((j * Math.PI) / 2) * 9, 11 + Math.cos((j * Math.PI) / 2) * 9, light31);
  const shapes = [
    ["..x.x..", ".x...x.", "..xxx..", "xx...xx", "x.xxx.x", "xxxxxxx"],
    ["xxxxxxx", "xx...xx", "x.x.x.x", "x..x..x", "x.....x", "xxxxxxx"],
    ["..xx...", ".xx....", "xx.....", "xx....x", ".xx..xx", "..xxxx."],
    ["..xxx..", ".x...x.", "x..x..x", "x.xxx.x", ".x...x.", "..xxx.."],
    ["..xx...", ".x..x..", "x...xxx", "xxx...x", "..x..x.", "...xx.."],
    ["x.....x", ".x...x.", "..xxx..", "..xxx..", ".x...x.", "x.....x"],
    ["xxxxxxx", ".x...x.", "..x.x..", "...x...", "..x.x..", ".xxxxx.", "xxxxxxx"],
    ["x..x..x", "xxxxxxx", "..xxx..", "...x...", "..xxx..", "...x...", "..xxx.."],
  ];
  for (const [x, y, c] of [
    [8, 9, night31],
    [8, 8, light31],
  ])
    stamp(shapes[n], { x: c }, x, y);
  const paths = new Map();
  px.forEach((row, y) =>
    row.forEach((c, x) => {
      if (c) paths.set(c, (paths.get(c) || "") + "M" + x + " " + y + "h1v1h-1z");
    }),
  );
  writeFileSync(
    "public/icons/" + (n === 7 ? "modes/m6" : "achievement/" + (11 + n)) + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
      [...paths].map(([c, d]) => '<path fill="#' + c + '" d="' + d + '"/>').join("") +
      "</svg>\n",
  );
}

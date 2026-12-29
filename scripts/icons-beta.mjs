// Generate 75 crisp 16-bit Pixel Art RPG icons (24x24 pixel grid, crispEdges) for Slime Eater 1.0 Beta:
// - 37 Branch icons: public/icons/branches/b0.svg .. b36.svg
// - 24 Duo Fusion icons: public/icons/fusions/f0.svg .. f23.svg
// - 6 Zone Event icons: public/icons/events/e0.svg .. e5.svg
// - 8 Permanent Talent icons: public/icons/talents/t0.svg .. t7.svg
// Run: node scripts/icons-beta.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../public/icons");

// Same 12 path palettes as scripts/icons.mjs for visual consistency
const P = [
  { l: "#fff09c", m: "#ff8533", d: "#bf2c1b", b1: "#3b1718", b2: "#1c0c13" }, // 0 Fire
  { l: "#e0fbff", m: "#5cd8ff", d: "#1f68c4", b1: "#112b4a", b2: "#091628" }, // 1 Ice
  { l: "#fff8b8", m: "#ffd238", d: "#cc7008", b1: "#382810", b2: "#1a130b" }, // 2 Lightning
  { l: "#e0ff8c", m: "#8ee63e", d: "#27822e", b1: "#16341a", b2: "#0a1912" }, // 3 Poison
  { l: "#ffc2cf", m: "#ff5476", d: "#991536", b1: "#3c1021", b2: "#1b0913" }, // 4 Blood
  { l: "#d6ebff", m: "#62a4ff", d: "#2251b0", b1: "#13264a", b2: "#0a1326" }, // 5 Armor
  { l: "#ffcbb0", m: "#ff5538", d: "#991b14", b1: "#3e1313", b2: "#1c0a0e" }, // 6 Berserk
  { l: "#c7ffd9", m: "#46de94", d: "#147a52", b1: "#10362a", b2: "#081b18" }, // 7 Flora
  { l: "#ffdcf5", m: "#ff94e2", d: "#b03695", b1: "#38163a", b2: "#180b1f" }, // 8 Summoner
  { l: "#e8d4ff", m: "#b072ff", d: "#5824b0", b1: "#261346", b2: "#110922" }, // 9 Shadow
  { l: "#d6e6ff", m: "#78a2ff", d: "#304ac2", b1: "#16204c", b2: "#0a0f26" }, // 10 Arcane
  { l: "#f6ceff", m: "#de70ff", d: "#7d1fb0", b1: "#331147", b2: "#140922" }, // 11 Devour
];

function renderSvg(px) {
  const W = px.length;
  const rects = [];
  for (let y = 0; y < W; y++) {
    let x = 0;
    while (x < W) {
      const c = px[y][x];
      if (!c) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < W && px[y][x + w] === c) w++;
      rects.push(`<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`);
      x += w;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges">${rects.join("")}</svg>`;
}

function pixelSvg(pal, grid, opts = {}) {
  const { dual = null, goldRim = false } = opts;
  const W = 24;
  const px = Array.from({ length: W }, () => Array(W).fill(null));
  const set = (x, y, c) => {
    if (x >= 0 && x < W && y >= 0 && y < W && c) px[y][x] = c;
  };
  const outline = "#0a0e18";
  const palB = dual || pal;

  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const dx = Math.min(x, W - 1 - x);
      const dy = Math.min(y, W - 1 - y);
      if (dx + dy < 2) continue;
      const sideB = dual && x + y >= W;
      const cur = sideB ? palB : pal;
      const rimHi = goldRim ? "#fff5a8" : cur.l;
      const rimLo = goldRim ? "#b45309" : cur.d;
      if (dx === 0 || dy === 0 || (dx === 1 && dy === 1)) {
        set(x, y, outline);
      } else if (dx === 1 || dy === 1 || (dx === 2 && dy === 2)) {
        set(x, y, x + y < W ? rimHi : rimLo);
      } else {
        const dist = Math.hypot(x - 11.5, y - 11.5);
        const bg = dist < 6.5 ? cur.b1 : dist < 8.6 && (x + y) % 2 === 0 ? cur.b1 : cur.b2;
        set(x, y, bg);
      }
    }
  }

  const map = {
    o: outline,
    d: pal.d,
    m: pal.m,
    l: pal.l,
    D: palB.d,
    M: palB.m,
    L: palB.l,
    w: "#ffffff",
    g: "#ffe26a",
    r: "#ff5c7c",
    c: "#66e8ff",
    p: "#4de38c",
  };

  const h = grid.length;
  const ox = 4,
    oy = 4;
  for (let y = 0; y < h; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x] === "." || row[x] === " ") continue;
      for (const [nx, ny] of [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ]) {
        if (ny < 0 || ny >= h || nx < 0 || nx >= row.length || grid[ny][nx] === "." || grid[ny][nx] === " ") {
          set(ox + nx, oy + ny, outline);
        }
      }
    }
  }
  for (let y = 0; y < h; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== "." && ch !== " " && map[ch]) set(ox + x, oy + y, map[ch]);
    }
  }
  return renderSvg(px);
}

// 12 distinct 16x16 motif templates for branches (3-4 variations per path via distinct motifs)
const MOTIFS = {
  flameLoop: [
    ".......ll.......",
    "......lmml......",
    ".....lmwwml.....",
    "....dmmwwmmd....",
    "...dmmllllmmd...",
    "..dmmll..llmmd..",
    "..dml......lmd..",
    "..dm..gggg..md..",
    "..dm..gwwg..md..",
    "..dml......lmd..",
    "..dmmll..llmmd..",
    "...dmmllllmmd...",
    "....ddmmmmdd....",
    ".....dddddd.....",
    "................",
    "................",
  ],
  novaBlast: [
    ".......ll.......",
    "..l....mm....l..",
    "...m..lwwl..m...",
    "....mmwwwwmm....",
    "...lmwwwwwwml...",
    "..dmwwggggwwmd..",
    ".lmwwgwwwwgwwml.",
    "llwwgwggggwgwwll",
    ".lmwwgwwwwgwwml.",
    "..dmwwggggwwmd..",
    "...lmwwwwwwml...",
    "....mmwwwwmm....",
    "...m..lwwl..m...",
    "..d....mm....d..",
    ".......dd.......",
    "................",
  ],
  wings: [
    "................",
    ".ll..........ll.",
    ".lmml......lmml.",
    ".dmmml....lmmmd.",
    "..dmmml..lmmmd..",
    "..dmmwmlmwmmmd..",
    "...dmmwwwwmmd...",
    "....dmwggwmd....",
    "...dmmwwwwmmd...",
    "..dmmllwwllmmd..",
    "..dmll.mm.llmd..",
    "...dd..mm..dd...",
    ".......dd.......",
    "................",
    "................",
    "................",
  ],
  crystalShield: [
    ".......ll.......",
    ".....llmmll.....",
    "...llmmwwmmll...",
    "..lmmwwwwwwmml..",
    "..dmwwllllwwmd..",
    "..dmwlmmmmllmd..",
    "..dmwlmmmmllmd..",
    "..dmwlmwwmllmd..",
    "...dmwlmwmlmd...",
    "...ddmwmmlmdd...",
    "....ddmmmmdd....",
    ".....ddmmdd.....",
    "......dddd......",
    ".......dd.......",
    "................",
    "................",
  ],
  shatter: [
    ".....ll..ll.....",
    "....lmm..mml....",
    "..ll.dm..md.ll..",
    ".lmm..w..w..mml.",
    "..dm...ww...md..",
    "......lwwl......",
    "...ll.mwwm.ll...",
    "..lmm.mggm.mml..",
    "...dd.mwwm.dd...",
    "......lwwl......",
    "..dm...ww...md..",
    ".lmm..d..d..mml.",
    "..dd.dm..md.dd..",
    "....dmm..mmd....",
    ".....dd..dd.....",
    "................",
  ],
  boltChain: [
    "........lll.....",
    ".......lmml.....",
    "......lmmw......",
    ".....lmmwl......",
    "....lmmwll......",
    "...lmmwlllll....",
    "..lmmwwwwwwml...",
    "..ddddmmwwmml...",
    "......lmmwll....",
    ".....lmmwl......",
    "....lmmwl.......",
    "...lmmwl........",
    "..lmmw..........",
    "..ddd...........",
    "................",
    "................",
  ],
  vialDrop: [
    "......llll......",
    "......dmm d.....".replace(" ", ""),
    "......dmm d.....".replace(" ", ""),
    ".....dlmml d....".replace(" ", ""),
    "....dlmwwmld....",
    "...dlmwwwwmld...",
    "..dlmwwllwwmld..",
    "..dmwllllllwmd..",
    "..dmlmmmmmmlmd..",
    "..dmlmwwwwmlmd..",
    "..dmlmmmmmmlmd..",
    "...dmmmmmmmmd...",
    "....dddddddd....",
    "................",
    "................",
    "................",
  ],
  fangs: [
    "................",
    "..ll........ll..",
    ".lmml......lmml.",
    ".dmmml....lmmmd.",
    "..dmmml..lmmmd..",
    "..dmmmllllmmmd..",
    "...dmmwwwwmmd...",
    "...dmww..wwmd...",
    "....dmw..wmd....",
    "....dmw..wmd....",
    ".....dw..wd.....",
    ".....dd..dd.....",
    "......d..d......",
    "................",
    "................",
    "................",
  ],
  crownFort: [
    "................",
    "..ll..llll..ll..",
    "..mm..mwwm..mm..",
    "..mm..mwwm..mm..",
    "..mmmmmmmmmmmm..",
    "..mwwllllllwwm..",
    "..mwlmmmmmmlwm..",
    "..mwlmmggmmlwm..",
    "..mwlmggggmlwm..",
    "..mwlmmggmmlwm..",
    "..dmmmmmmmmmml..",
    "..dddddddddddd..",
    "...dddddddddd...",
    "................",
    "................",
    "................",
  ],
  sprout: [
    ".......ll.......",
    "......lmml......",
    "..ll..lmwl..ll..",
    ".lmml.dmwd.lmml.",
    ".dmwwldmmdlwwmd.",
    "..dmwwdmmldwmd..",
    "...ddmdmmddmd...",
    "......dmm.......",
    "......dmm.......",
    ".....dlmml......",
    "....dlmwwml.....",
    "...dddddddddd...",
    "................",
    "................",
    "................",
    "................",
  ],
  skullBurst: [
    "....llllllll....",
    "...lmmmmmmmml...",
    "..lmmwwwwwwmml..",
    "..dmwwllllwwmd..",
    "..dmwlmmmmllmd..",
    "..dmwloooloold..",
    "..dmwloooloold..",
    "..dmwlmmmmllmd..",
    "...dmwlmwmlmd...",
    "....dmmwwmmd....",
    "....dmdmdmdd....",
    "....dmdmdmdd....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
  ],
  eyeSigil: [
    "................",
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmwwwwwwmml..",
    ".lmwwlmmmmllwml.",
    "lmwwlmggggmlwwml",
    "lmwwlmgwwgmlwwml",
    "lmwwlmggggmlwwml",
    ".lmwwlmmmmllwml.",
    "..dmmwwwwwwmmd..",
    "...ddmmmmmmdd...",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
  ],
  dualOrb: [
    "................",
    "....llll........",
    "...lmmmmll......",
    "..lmwwwwmml.....",
    "..dmwwllwwmL....",
    "..dmwlmmllMML...",
    "...dmwmmMWWWML..",
    "....ddmMWLLWWMD.",
    ".....dMMWLLMMMD.",
    ".....dMMMWWMMMD.",
    "......DMMMMMMMD.",
    ".......DDDDDDD..",
    "................",
    "................",
    "................",
    "................",
  ],
  dualClash: [
    "..ll........LL..",
    ".lmml......LMML.",
    "..dmml....LMMD..",
    "...dmml..LMMD...",
    "....dmmlLMMD....",
    ".....dmwwMD.....",
    "....lmwwwwML....",
    "...lmwwggwwML...",
    "....lmwwwwML....",
    ".....dmwwMD.....",
    "....dmmlLMMD....",
    "...dmml..LMMD...",
    "..dmml....LMMD..",
    ".dddd......DDDD.",
    "................",
    "................",
  ],
  dualStar: [
    ".......lL.......",
    "......lmML......",
    ".....lmwwML.....",
    "..ll.dmwwMD.LL..",
    ".lmmldmwwMDLMM..",
    "..dmmwwggwwMMD..",
    "...dmwwggwwMD...",
    "...dmwwggwwMD...",
    "..dmmwwggwwMMD..",
    ".lmmldmwwMDLMM..",
    "..dd.dmwwMD.DD..",
    ".....dmwwMD.....",
    "......dmMD......",
    ".......dD.......",
    "................",
    "................",
  ],
  starBadge: [
    ".......ll.......",
    "......lmml......",
    ".....lmwwml.....",
    "....lmwwwwml....",
    ".llllmwwwwmllll.",
    "..lmmwwggwwmml..",
    "...dmwwggwwmd...",
    "....dmwwwwmd....",
    "...dmwwllwwmd...",
    "..dmwl....lwmd..",
    "..dml......lmd..",
    "..dd........dd..",
    "................",
    "................",
    "................",
    "................",
  ],
};

// 37 branches: map each branch index to [pathId, motif]
const BRANCH_SPECS = [
  // 0 Fire (0..2)
  [0, "flameLoop"], [0, "novaBlast"], [0, "wings"],
  // 1 Ice (3..5)
  [1, "crystalShield"], [1, "shatter"], [1, "novaBlast"],
  // 2 Lightning (6..8)
  [2, "boltChain"], [2, "novaBlast"], [2, "shatter"],
  // 3 Poison (9..11)
  [3, "vialDrop"], [3, "skullBurst"], [3, "sprout"],
  // 4 Blood (12..14)
  [4, "vialDrop"], [4, "crystalShield"], [4, "wings"],
  // 5 Armor (15..17)
  [5, "crownFort"], [5, "shatter"], [5, "crystalShield"],
  // 6 Berserk (18..20)
  [6, "skullBurst"], [6, "fangs"], [6, "flameLoop"],
  // 7 Flora (21..23)
  [7, "sprout"], [7, "starBadge"], [7, "fangs"],
  // 8 Summoner (24..27 — 4 branches!)
  [8, "crownFort"], [8, "wings"], [8, "skullBurst"], [8, "novaBlast"],
  // 9 Shadow (28..30)
  [9, "fangs"], [9, "eyeSigil"], [9, "boltChain"],
  // 10 Arcane (31..33)
  [10, "eyeSigil"], [10, "novaBlast"], [10, "crystalShield"],
  // 11 Devour (34..36)
  [11, "fangs"], [11, "skullBurst"], [11, "sprout"],
];

// 24 Duo Fusion pairs (matching Q.synergies 0..23)
const FUSION_PAIRS = [
  [0, 6], [0, 10], [1, 5], [1, 9], [2, 10], [3, 11],
  [4, 9], [4, 11], [5, 6], [7, 8], [0, 3], [1, 2],
  [4, 6], [5, 7], [8, 3], [9, 11], [7, 10], [2, 8],
  [0, 4], [1, 7], [2, 9], [3, 5], [6, 8], [10, 11],
];
const FUSION_MOTIFS = ["dualClash", "dualStar", "dualOrb"];

// 6 Zone Events (zones 0..5)
const EVENT_SPECS = [
  [7, "sprout"],        // 0 น้ำพุพฤกษาโบราณ
  [1, "crystalShield"], // 1 ช่างแกะสลักผลึกเหมันต์
  [0, "flameLoop"],     // 2 เตาหลอมไททัน
  [2, "starBadge"],     // 3 คาราวานพ่อค้าสุริยัน
  [9, "eyeSigil"],      // 4 วิญญาณนักปราชญ์ต้องสาป
  [11, "crownFort"],    // 5 แท่นศิลามังกรบรรพกาล
];

// 8 Permanent Talents (groups: บุก, บุก, ป้องกัน, ป้องกัน, ทรัพยากร, ทรัพยากร, คอมโบ, คอมโบ)
const TALENT_SPECS = [
  [6, "fangs"],         // 0 โจมตีเริ่มต้น
  [0, "novaBlast"],     // 1 พลังสกิล
  [5, "crystalShield"], // 2 HP สูงสุด
  [1, "crownFort"],     // 3 เกราะเปิดศึก
  [7, "sprout"],        // 4 ทอง/เสบียง
  [10, "vialDrop"],     // 5 มานาเริ่มต้น
  [2, "boltChain"],     // 6 ชาร์จไม้ตาย
  [11, "eyeSigil"],     // 7 คริติคอล/กลืนกิน
];

async function run() {
  for (const dir of ["branches", "fusions", "events", "talents"]) {
    await mkdir(path.join(root, dir), { recursive: true });
  }
  for (let i = 0; i < BRANCH_SPECS.length; i++) {
    const [p, m] = BRANCH_SPECS[i];
    await writeFile(path.join(root, "branches", `b${i}.svg`), pixelSvg(P[p], MOTIFS[m]));
  }
  for (let i = 0; i < FUSION_PAIRS.length; i++) {
    const [a, b] = FUSION_PAIRS[i];
    const motif = FUSION_MOTIFS[i % FUSION_MOTIFS.length];
    await writeFile(
      path.join(root, "fusions", `f${i}.svg`),
      pixelSvg(P[a], MOTIFS[motif], { dual: P[b], goldRim: true }),
    );
  }
  for (let i = 0; i < EVENT_SPECS.length; i++) {
    const [p, m] = EVENT_SPECS[i];
    await writeFile(path.join(root, "events", `e${i}.svg`), pixelSvg(P[p], MOTIFS[m], { goldRim: true }));
  }
  for (let i = 0; i < TALENT_SPECS.length; i++) {
    const [p, m] = TALENT_SPECS[i];
    await writeFile(path.join(root, "talents", `t${i}.svg`), pixelSvg(P[p], MOTIFS[m]));
  }
  console.log("Generated 75 Slime Eater 1.0 Beta SVG icons successfully.");
}

run();

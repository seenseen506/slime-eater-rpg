// Generate 138 crisp 16-bit Pixel Art RPG icons (24x24 pixel grid, crispEdges).
// Run: node scripts/icons.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../public/icons");

// Palettes: { l: light, m: main, d: deep, b1: bgLight, b2: bgDark }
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

const RARITY = [
  { l: "#f1f5f9", m: "#b8c7d9", d: "#5b6e84", b1: "#1d293a", b2: "#0d1522" }, // 0 Common
  { l: "#ccfce0", m: "#4ade80", d: "#15803d", b1: "#113325", b2: "#091915" }, // 1 Uncommon
  { l: "#d8f0ff", m: "#38bdf8", d: "#0369a1", b1: "#102c46", b2: "#081626" }, // 2 Rare
  { l: "#f0e0ff", m: "#c084fc", d: "#7e22ce", b1: "#2a1446", b2: "#120922" }, // 3 Epic
  { l: "#fff2b3", m: "#fbbf24", d: "#b45309", b1: "#3f260a", b2: "#1c1107" }, // 4 Legendary
];

const ACTIVE_RELICS = new Set([0, 1, 3, 4, 5, 6, 7, 11, 13, 14, 16, 20, 25, 29, 33, 36, 43]);

// Render a 16x16 ASCII sprite onto a 24x24 notched pixel-art RPG medallion frame
function pixelSvg(pal, grid, opts = {}) {
  const { ultimate = false, active = false, role = -1 } = opts;
  const W = 24;
  const px = Array.from({ length: W }, () => Array(W).fill(null));
  const set = (x, y, c) => {
    if (x >= 0 && x < W && y >= 0 && y < W && c) px[y][x] = c;
  };

  const outline = "#0a0e18";
  const rimHi = ultimate ? "#fff5a8" : pal.l;
  const rimMid = ultimate ? "#f59e0b" : pal.m;
  const rimLo = ultimate ? "#92400e" : pal.d;

  if (!opts.floating) {
    // 1. Notched pixel medallion frame + subtle dithered pixel backdrop
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const dx = Math.min(x, W - 1 - x);
        const dy = Math.min(y, W - 1 - y);
        if (dx + dy < 2) continue; // notched 16-bit corners
        if (dx === 0 || dy === 0 || (dx === 1 && dy === 1)) {
          set(x, y, outline);
        } else if (dx === 1 || dy === 1 || (dx === 2 && dy === 2)) {
          set(x, y, x + y < W ? rimHi : rimLo);
        } else if (ultimate && (dx === 2 || dy === 2)) {
          set(x, y, (x + y) % 2 === 0 ? rimMid : rimLo);
        } else {
          // Soft pixel radial + checkerboard dither backdrop
          const dist = Math.hypot(x - 11.5, y - 11.5);
          const bg = dist < 6.5 ? pal.b1 : dist < 8.6 && (x + y) % 2 === 0 ? pal.b1 : pal.b2;
          set(x, y, bg);
        }
      }
    }
    // Subtle corner pixel gleam for ultimates
    if (ultimate) {
      for (const [cx, cy] of [
        [3, 3],
        [20, 3],
        [3, 20],
        [20, 20],
      ])
        set(cx, cy, "#fff7b8");
    }
  }
  // 2. Blit 16x16 sprite with auto dark pixel outline around non-empty cells
  const map = {
    o: outline,
    d: pal.d,
    m: pal.m,
    l: pal.l,
    w: "#ffffff",
    g: "#ffe26a",
    r: "#ff5c7c",
    b: "#b87e4c",
    e: "#131024",
    c: "#66e8ff",
    p: "#4de38c",
  };
  const h = grid.length;
  const ox = 4,
    oy = 4;
  // Auto-outline pass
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
  // Foreground pixel pass
  for (let y = 0; y < h; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== "." && ch !== " " && map[ch]) set(ox + x, oy + y, map[ch]);
    }
  }

  // 3. Crisp pixel corner badges (Role for skills / Active bolt for relics)
  if (role === 1) {
    // AoE 3-pixel cluster top-right
    for (const [bx, by, c] of [
      [18, 3, outline],
      [19, 3, outline],
      [20, 3, outline],
      [17, 4, outline],
      [21, 4, outline],
      [18, 5, outline],
      [19, 5, outline],
      [20, 5, outline],
      [19, 4, "#ffffff"],
      [18, 4, pal.l],
      [20, 4, pal.l],
    ])
      set(bx, by, c);
  } else if (role === 2) {
    // Guard pixel shield pip
    for (const [bx, by, c] of [
      [18, 3, "#ffffff"],
      [19, 3, "#ffffff"],
      [20, 3, "#ffffff"],
      [18, 4, pal.m],
      [19, 4, "#ffffff"],
      [20, 4, pal.m],
      [19, 5, pal.l],
    ])
      set(bx, by, c);
  } else if (role === 3) {
    // Finisher golden pixel star
    for (const [bx, by, c] of [
      [19, 2, "#ffe678"],
      [18, 3, "#ffe678"],
      [19, 3, "#ffffff"],
      [20, 3, "#ffe678"],
      [19, 4, "#f59e0b"],
    ])
      set(bx, by, c);
  }
  if (active) {
    // Active relic golden pixel lightning pip
    for (const [bx, by, c] of [
      [19, 2, outline],
      [20, 2, outline],
      [18, 3, outline],
      [21, 3, outline],
      [18, 4, outline],
      [21, 4, outline],
      [18, 5, outline],
      [20, 5, outline],
      [19, 6, outline],
      [19, 3, "#fff59e"],
      [20, 3, "#ffe066"],
      [19, 4, "#ffe066"],
      [20, 4, "#f59e0b"],
      [19, 5, "#ffe066"],
    ])
      set(bx, by, c);
  }

  // 4. RLE merge contiguous pixels per row into compact crisp <rect> tags
  const paths = new Map();
  let x0 = W,
    y0 = W,
    x1 = 0,
    y1 = 0;
  for (let y = 0; y < W; y++) {
    let x = 0;
    while (x < W) {
      const c = px[y][x];
      if (!c) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < W && px[y][x + run] === c) run++;
      paths.set(c, (paths.get(c) || "") + `M${x} ${y}h${run}v1H${x}z`);
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x + run);
      y1 = Math.max(y1, y + 1);
      x += run;
    }
  }
  const size = Math.max(x1 - x0, y1 - y0, 16);
  const box = opts.floating ? `${(x0 + x1 - size) / 2} ${(y0 + y1 - size) / 2} ${size} ${size}` : "0 0 24 24";
  const rects = [...paths].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" shape-rendering="crispEdges">${rects}</svg>`;
}

// =========================================================
// 16x16 Hand-Crafted Pixel Art Sprites
// =========================================================
const S = {
  fireball: [
    ".........ll.....",
    "........lmm.....",
    "......llmmm.....",
    ".....lmmmml.....",
    "....mmlllmml....",
    "...mllwwlmmmd...",
    "..mmlwwwllmmmd..",
    "..mmlwwllmmmdd..",
    "..mmllllmmmmdd..",
    "..dmmmmmmmmddd..",
    "..ddmmmmmmdddd..",
    "...dddmmddddd...",
    "....dddddddd....",
    ".....dddddd.....",
    "................",
    "................",
  ],
  embers: [
    "....l.......l...",
    "...lml.....lml..",
    "...mmd.....mmd..",
    "....d...l...d...",
    ".......lwl......",
    "..l....mmd....l.",
    ".lml....d....lml",
    ".mmd.........mmd",
    "..d....l......d.",
    "......lwl.......",
    "...l..mmd...l...",
    "..lml..d...lml..",
    "..mmd......mmd..",
    "...d...l....d...",
    "......lml.......",
    ".......d........",
  ],
  shield: [
    "......llll......",
    "...lllmmmmlll...",
    "..lmmwwmmmmmml..",
    "..lmwwmmmmmmmd..",
    "..lmwmmllmmmdd..",
    "..lmmmllllmmdd..",
    "..dmmllwwllmdd..",
    "..dmmmllllmmdd..",
    "..ddmmmmmmmmdd..",
    "...ddmmmmmmdd...",
    "...dddmmmmddd...",
    "....dddmmddd....",
    ".....dddddd.....",
    "......dddd......",
    ".......dd.......",
    "................",
  ],
  sunburst: [
    ".......ww.......",
    "..l....ll....l..",
    "...l..lmml..l...",
    "....llmmmmll....",
    "...lmmllllmml...",
    "..lmmlwwwwlmml..",
    ".wmmlwwwwwlmmmw.",
    ".wmmlwwwwwlmmmw.",
    "..lmmlwwwwlmml..",
    "...lmmllllmml...",
    "....llmmmmll....",
    "...l..lmml..l...",
    "..l....ll....l..",
    ".......ww.......",
    "................",
    "................",
  ],
  spear: [
    "............www.",
    "...........wllw.",
    "..........wllmm.",
    ".........wllmm..",
    "........wllmm...",
    ".......wllmm....",
    "......wllmm.....",
    ".....wllmm......",
    "....wllmm.......",
    "...wllmm........",
    "..wllmm.........",
    "..llmd..........",
    ".lldd...........",
    ".ldd............",
    "dd..............",
    "................",
  ],
  snowflake: [
    ".......ww.......",
    "...l...ll...l...",
    "....l..mm..l....",
    "..l..l.mm.l..l..",
    "...ll.lmml.ll...",
    ".....llwwll.....",
    ".wlllmmwwmmlllw.",
    "..dmmmwwwwmmmd..",
    ".....llwwll.....",
    "...ll.lmml.ll...",
    "..l..l.mm.l..l..",
    "....l..mm..l....",
    "...l...ll...l...",
    ".......ww.......",
    "................",
    "................",
  ],
  crystal: [
    ".......ll.......",
    "......lwwl......",
    ".....lwwmml.....",
    "....lwwmmmml....",
    "...lwwmmmmddl...",
    "..lwwmmmmddddl..",
    "..lwwmmmmddddl..",
    "..lmmmmmmddddl..",
    "...dmmmmmdddd...",
    "....dmmmmddd....",
    ".....dmmmdd.....",
    "......dmdd......",
    ".......dd.......",
    "................",
    "................",
    "................",
  ],
  shatter: [
    "......lw........",
    ".....lwmd...l...",
    ".....lmdd..lwl..",
    "..l...dd...mmd..",
    ".lwl........d...",
    ".mmd...lw.......",
    "..d...lwwl..l...",
    "......lwmd.lwl..",
    "...l...dd..mmd..",
    "..lwl.......d...",
    "..mmd....lw.....",
    "...d....lwmd....",
    "........lmdd....",
    ".........dd.....",
    "................",
    "................",
  ],
  bolt: [
    ".........www....",
    "........wlll....",
    ".......wllmm....",
    "......wllmm.....",
    ".....wllmm......",
    "....wllmm.......",
    "...wllllmmmmm...",
    "...llllllmmmm...",
    "........llmm....",
    ".......llmm.....",
    "......llmm......",
    ".....llmm.......",
    "....llmm........",
    "...llmd.........",
    "..lldd..........",
    "................",
  ],
  chain: [
    ".ww.............",
    "wllw............",
    ".llmm...........",
    "...mmll.........",
    ".....llmm.......",
    "......mmww......",
    ".......wllw.....",
    ".......llmm.....",
    "........mmll....",
    "..........llmm..",
    "...........mmww.",
    "............wllw",
    ".............ww.",
    "................",
    "................",
    "................",
  ],
  dome: [
    ".....llllll.....",
    "...llwwwwwwll...",
    "..lwwmmmmmmwwl..",
    ".lwm..wll..mmwl.",
    ".lm..wll....mml.",
    ".lm..llllm..mml.",
    ".lm....llm..mml.",
    ".lm...llm...mml.",
    ".dm..lld....mmd.",
    ".dmm.......mmmd.",
    "..dmmmmmmmmmmd..",
    "...ddmmmmmmdd...",
    ".....dddddd.....",
    "................",
    "................",
    "................",
  ],
  cloudBolt: [
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmmmmmmmmml..",
    ".lmmmmmmmmmmmml.",
    ".dmmmmmmmmmmmmd.",
    "..dddddddddddd..",
    "......www.......",
    ".....wllmm......",
    "....wllmmmm.....",
    ".......llmm.....",
    "......llmm......",
    ".....llmd.......",
    "....lldd........",
    "................",
    "................",
    "................",
  ],
  droplet: [
    ".......ll.......",
    "......lmml......",
    ".....lmmmml.....",
    "....lmmllmml....",
    "...lmmwllmmml...",
    "..lmmwwlmmmmml..",
    "..mmwwlmmmmmmd..",
    "..mmwllmmmmmdd..",
    "..mmllmmmmmmdd..",
    "..dmmmmmmmmddd..",
    "...dmmmmmmddd...",
    "....dddddddd....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
  ],
  cloud: [
    "....ll....ll....",
    "...lmml..lmml...",
    "....dd....dd....",
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmllmmmmmml..",
    ".lmmlwmmmmmmmml.",
    ".lmmmmmmmmmmmml.",
    ".dmmmmmmllmmmmd.",
    ".ddmmmmmmmmmmdd.",
    "..dddddddddddd..",
    "....l......l....",
    "...lml....lml...",
    "....d......d....",
    "................",
    "................",
  ],
  fangs: [
    ".dmmmmmmmmmmmmd.",
    ".dmmllllllllmmd.",
    "..ddwll..llwdd..",
    "...dwwl..lwwd...",
    "...dwwl..lwwd...",
    "...dwwm..mwwd...",
    "....dwm..mwd....",
    "....dwm..mwd....",
    "....dm....md....",
    "....dm....md....",
    "....r......r....",
    "...rwr....rwr...",
    "...rrr....rrr...",
    "....r......r....",
    "................",
    "................",
  ],
  heart: [
    "................",
    "..llll....llll..",
    ".lmmmmll.lmmmml.",
    "lmmwwmmlmmmmmmd.",
    "lmwwmmmmmmmmmmdd",
    "lmwmmmmmmmmmmmdd",
    "lmmmmmmmmmmmmmdd",
    ".dmmmmmmmmmmmdd.",
    "..dmmmmmmmmmdd..",
    "...dmmmmmmmdd...",
    "....dmmmmmdd....",
    ".....dmmmdd.....",
    "......dmdd......",
    ".......dd.......",
    "................",
    "................",
  ],
  seaHeart: [
    ".......cc.......",
    "..cccc....cccc..",
    ".cwwwwcc.cmmmmc.",
    "cwccwwccmmmmmmcd",
    "cwcmmmmmmmmmmmcd",
    "cmmmmmmwwmmmmmcd",
    ".cmmmmwccwmmccd.",
    "..cmmmmwwmmccd..",
    "...cmmmmmmccd...",
    "....cmmmmccd....",
    ".....cmmccd.....",
    "......cccd......",
    "....cc....cc....",
    "..cc..cccc..cc..",
    "................",
    "................",
  ],
  eternalHeart: [
    "....gg....gg....",
    "..grrrg..grrrg..",
    ".grwwwrggrrrrrd.",
    "grwwrrrmmrrrrrrd",
    "grwrrrgwwgrrrrrd",
    "grrrrgwggwgrrrrd",
    ".grrrrgwwgrrrdd.",
    "..drrrrggrrrdd..",
    "...drrrrrrrdd...",
    "....drrrrrdd....",
    ".....drrrdd.....",
    "......drdd......",
    "....gg.dd.gg....",
    "...g........g...",
    "................",
    "................",
  ],
  moon: [
    "......llllll....",
    "....llmmmmll....",
    "...lmmwwwll.....",
    "..lmmwwll.......",
    "..lmmwll........",
    ".lmmwll....r.r..",
    ".lmmml....rrrrr.",
    ".lmmml....rrrrr.",
    ".dmmml.....rrr..",
    "..dmmml.....r...",
    "..dmmmml........",
    "...dmmmmmll.....",
    "....ddmmmmmmll..",
    "......dddddddd..",
    "................",
    "................",
  ],
  tower: [
    "..ll..llll..ll..",
    "..mm..mmmm..mm..",
    "..mmmmmmmmmmmm..",
    "..mllllllllllm..",
    "..mmmmmmmmmmmm..",
    "..dmmmmmmmmmmdd.",
    "..dmmmmmmmmmmdd.",
    "..dmmmddddmmmdd.",
    "..dmmdeeeedmmdd.",
    "..dmmdeeeedmmdd.",
    "..dmmdeeeedmmdd.",
    "..dmmdeeeedmmdd.",
    "..dddddddddddd..",
    "................",
    "................",
    "................",
  ],
  fist: [
    "................",
    "....ll.ll.ll....",
    "...lmmlmmlmml...",
    "..lmmmmmmmmmml..",
    "..lmwwmmmmmmmd..",
    ".llmmmmmmmmmmdd.",
    ".lmmllmmmmmmmdd.",
    ".dmmmmmmmmmmmdd.",
    "..dmmmmmmmmmdd..",
    "...dmmmmmmmdd...",
    "....dddddddd....",
    "....dmmmmmmdd...",
    "....dddddddd....",
    "................",
    "................",
    "................",
  ],
  slash: [
    "ww............ww",
    "wll..........llw",
    ".llm........mll.",
    "..lmm......mml..",
    "...lmm....mml...",
    "....lmm..mml....",
    ".....lwwwwl.....",
    ".....lwwwwl.....",
    "....mml..lmm....",
    "...mml....lmm...",
    "..mml......lmm..",
    ".mll........llm.",
    "llw..........wll",
    "ww............ww",
    "................",
    "................",
  ],
  helm: [
    ".ll..........ll.",
    "..ll........ll..",
    "..lml......lml..",
    "...lmmllllmml...",
    "...lmmmmmmmml...",
    "..lmmllmmllmml..",
    "..lmmwwmmwwmml..",
    "..dmmmmmmmmmmdd.",
    "..dmmddmmddmmdd.",
    "...dmmmmmmmmdd..",
    "....dmmmmmmdd...",
    ".....dmmmmdd....",
    "......dddd......",
    "................",
    "................",
    "................",
  ],
  sprout: [
    "................",
    "..llll....llll..",
    ".lmmmml..lmmmml.",
    ".lmwwmml.lmmmml.",
    "..dmmmmllmllmd..",
    "...ddmmmmmmdd...",
    "......dmmdd.....",
    ".......mm.......",
    ".......mm.......",
    "......lmml......",
    ".....lm..ml.....",
    "....lm.mm.ml....",
    "...dd..dd..dd...",
    "................",
    "................",
    "................",
  ],
  tree: [
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmwwmmmmmml..",
    ".lmmwmmmmmmmmml.",
    ".lmmmmmmmmmmmml.",
    ".dmmmmmmmmmmmmd.",
    "..ddmmmmmmmmdd..",
    ".....ddbbdd.....",
    "......bbbb......",
    "......bbbb......",
    "......bbbb......",
    ".....bbbbbb.....",
    "....bbbbbbbb....",
    "................",
    "................",
    "................",
  ],
  horn: [
    "...........ll...",
    "..........lwwl..",
    ".........lwwmml.",
    "........lmmmml..",
    ".......lmmmml...",
    "......lmmmml....",
    ".....lmmmml.....",
    "....lmmmml......",
    "...lmmmml.......",
    "..lmmmd.........",
    ".lmmd...........",
    ".mmd............",
    "dd..............",
    "................",
    "................",
    "................",
  ],
  wisps: [
    "......llll......",
    ".....lmmmml.....",
    ".....lmelml.....",
    ".....dmmmmdd....",
    "......dddd......",
    "................",
    "..llll....llll..",
    ".lmmmml..lmmmml.",
    ".lmelml..lmelml.",
    ".dmmmmdd.dmmmmdd",
    "..dddd....dddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  slimes: [
    "......gggg......",
    ".....g.gg.g.....",
    ".....gggggg.....",
    "....llllllll....",
    "...lmmwwwwmml...",
    "..lmmwmmmmmmml..",
    "..lmmemmmmemml..",
    "..lmmmmmmmmmml..",
    ".llmrmmmmmrmmll.",
    "lmmemmmmmmmmemml",
    "lmmmmmmmmmmmmmmd",
    "dmmmmmmmmmmmmmdd",
    ".dddddddddddddd.",
    "................",
    "................",
    "................",
  ],
  kunai: [
    "...........www..",
    "..........wllw..",
    ".........wllmm..",
    "........wllmm...",
    ".......wllmm....",
    "......wllmm.....",
    ".....wllmm......",
    "....wllmd.......",
    ".....mmd........",
    "....lld.........",
    "...lld..........",
    "..lld...........",
    ".ll.............",
    "l..l............",
    ".ll.............",
    "................",
  ],
  hood: [
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmmmmmmmmml..",
    "..lmmeeeeeemml..",
    ".lmmmeeeeeemmml.",
    ".lmmegeeeegemml.",
    ".lmmmeeeeeemmml.",
    ".lmmmmmmmmmmmml.",
    ".dmmmmmmmmmmmmd.",
    ".dmmmmmmmmmmmmd.",
    ".ddmmmmmmmmmmdd.",
    "..dd..dddd..dd..",
    "................",
    "................",
    "................",
    "................",
  ],
  target: [
    ".......ll.......",
    ".....llmmll.....",
    "...ll..mm..ll...",
    "..l....mm....l..",
    "..l...lggl...l..",
    ".l...lggggl...l.",
    ".l..lggwwggl..l.",
    "llllggwwwwggllll",
    ".l..lggwwggl..l.",
    ".l...lggggl...l.",
    "..l...lggl...l..",
    "..l....mm....l..",
    "...ll..mm..ll...",
    ".....llmmll.....",
    ".......ll.......",
    "................",
  ],
  star: [
    ".......ww.......",
    "......wllw......",
    "......lmml......",
    ".....lmmmml.....",
    ".wwwwmmwwmmwwww.",
    "..lllmmwwmmlll..",
    "...lmmwwwwmml...",
    "....lmmmmmml....",
    "....lmmllmml....",
    "...lmml..lmml...",
    "..lmml....lmml..",
    "..ddd......ddd..",
    "................",
    "................",
    "................",
    "................",
  ],
  vortex: [
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmm......mml..",
    ".lm..lleell..ml.",
    ".lm.leeeeeel.ml.",
    "lm..leeeeeel..ml",
    "lm..leeeeeel..ml",
    "lm..leeeeeel..ml",
    ".lm.leeeeeel.ml.",
    ".lm..lleell..ml.",
    "..lmm......mml..",
    "...llmmmmmmll...",
    ".....llllll.....",
    "................",
    "................",
    "................",
  ],
  jaws: [
    "....llllllll....",
    "..llmmmmmmmmll..",
    ".lmmmmmmmmmmmml.",
    ".dmmw..ww..wmmd.",
    "..ddw..ww..wdd..",
    "....w..gg..w....",
    "......gggg......",
    "......gggg......",
    "....w..gg..w....",
    "..ddw..ww..wdd..",
    ".lmmw..ww..wmmd.",
    ".lmmmmmmmmmmmml.",
    "..ddmmmmmmmmdd..",
    "....dddddddd....",
    "................",
    "................",
  ],
  potion: [
    "......bbbb......",
    "......bbbb......",
    ".....llllll.....",
    "......lmml......",
    ".....lmmmml.....",
    "....lmmwwmml....",
    "...lmmwmmmmml...",
    "..lmmwmmmmmmml..",
    "..lmmmmmmmmmml..",
    "..dmmmmmmmmmmdd.",
    "..dmmmmmmmmmmdd.",
    "...dmmmmmmmmdd..",
    "....dddddddd....",
    "................",
    "................",
    "................",
  ],
  sword: [
    "............ww..",
    "...........wllw.",
    "..........wllmm.",
    ".........wllmm..",
    "........wllmm...",
    ".......wllmm....",
    "......wllmm.....",
    "..gg.wllmm......",
    "...ggllmm.......",
    "....gggg........",
    "...bb..gg.......",
    "..bb............",
    ".gg.............",
    "................",
    "................",
    "................",
  ],
  crown: [
    "................",
    ".......gg.......",
    ".g....gggg....g.",
    ".gg..gwwwwg..gg.",
    ".ggg.gggggg.ggg.",
    ".gggggggggggggg.",
    ".gggrggggggrggg.",
    ".gggggrrrgggggg.",
    ".gggggggggggggg.",
    ".gllllllllllllg.",
    ".dddddddddddddd.",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  swarmCrown: [
    "..p..........p..",
    ".ppp...gg...ppp.",
    ".pmp..gwwg..pmp.",
    "..g..gggggg..g..",
    ".ggg.ggppgg.ggg.",
    ".ggggggppgggggg.",
    ".ggpgggrrgggpgg.",
    ".gggggggggggggg.",
    ".gllllllllllllg.",
    ".dddddddddddddd.",
    "..pp...pp...pp..",
    ".pmmp.pmmp.pmmp.",
    ".pppp.pppp.pppp.",
    "................",
    "................",
    "................",
  ],
  skull: [
    ".ll..........ll.",
    "..ll........ll..",
    "...llllllllll...",
    "..lmmmmmmmmmml..",
    ".lmmwwmmmmmmmmml",
    ".lmmmmmmmmmmmmml",
    ".lmmmeemmmeemmml",
    ".lmmmeemmmeemmml",
    ".dmmmmmmmmmmmmmd",
    "..dmmmmmmmmmmd..",
    "...dmmememmmdd..",
    "...dmmememmmdd..",
    "....ddddddddd...",
    "................",
    "................",
    "................",
  ],
  camp: [
    ".......ll.......",
    "......lmml......",
    ".....lmmmml.....",
    "....lmmwwmml....",
    "...lmmwwwwmml...",
    "..lmmwwllwwmml..",
    "..lmmwllllwmml..",
    "..dmmllllllmmd..",
    "...dmmmmmmmmdd..",
    "..bbbddddddbbb..",
    ".bbbb......bbbb.",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  bag: [
    ".....gggggg.....",
    "......gggg......",
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmwwmmmmmml..",
    ".lmmwmmmmmmmmml.",
    ".lmmmmggggmmmml.",
    ".lmmmggwwggmmml.",
    ".lmmmmggggmmmml.",
    ".dmmmmmmmmmmmmd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
  ],
  chest: [
    "................",
    "..llllllllllll..",
    ".lmmmmmmmmmmmml.",
    ".lmwwmmmmmmmmml.",
    ".gggggggggggggg.",
    ".dmmmmggggmmmmd.",
    ".dmmmmgwwgmmmmd.",
    ".dmmmmggggmmmmd.",
    ".dmmmmmmmmmmmmd.",
    ".dmmmmmmmmmmmmd.",
    ".dddddddddddddd.",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  hourglass: [
    "..gggggggggggg..",
    "...llmmmmmmll...",
    "...lmmwwwwmml...",
    "....lmmwwmml....",
    ".....lmmmmll....",
    "......lmll......",
    ".......ll.......",
    "......lmll......",
    ".....lmggml.....",
    "....lmggggml....",
    "...lmggggggml...",
    "...dmmmmmmmmdd..",
    "..gggggggggggg..",
    "................",
    "................",
    "................",
  ],
  eye: [
    "................",
    "................",
    "....llllllll....",
    "..llwwwwwwwwll..",
    ".lwwwlmmmmllwwl.",
    "lwwwlmmggmmlwwwl",
    "lwwlmmgeegmmlwwl",
    "lwwlmmgeegmmlwwl",
    "lwwwlmmggmmlwwwl",
    ".lwwwlmmmmllwwl.",
    "..ddwwwwwwwwdd..",
    "....dddddddd....",
    "................",
    "................",
    "................",
    "................",
  ],
  wings: [
    ".ll..........ll.",
    "lmml........lmml",
    "lmmml......lmmml",
    ".lmmml....lmmml.",
    ".lmmmml..lmmmml.",
    "..lmmmmllmmmml..",
    "..dmmmmggmmmmd..",
    "...dmmmggmmmd...",
    "..dmmmddddmmmd..",
    ".dmmdd....ddmmd.",
    ".ddd........ddd.",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  wolf: [
    "..ll........ll..",
    "..lml......lml..",
    "..lmml....lmml..",
    "..lmmmmmmmmmml..",
    ".lmmwwmmmmmmmml.",
    ".lmmemmmmmmemml.",
    ".lmmmmllllmmmml.",
    ".dmmmllwwllmmmd.",
    "..dmmlllellmmdd.",
    "...dmmllllmmdd..",
    "....dddddddd....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  bat: [
    "................",
    ".....ll..ll.....",
    ".ll..lmmmmll..ll",
    "lmml.lmmmmml.lmm",
    "lmmmlmmmmmmlmmml",
    "dmmmmmgmmgmmmmmd",
    ".dmmmmmmmmmmmmd.",
    "..ddmmmmmmmmdd..",
    "....ddmmmmdd....",
    "......dddd......",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  ghost: [
    "....llllllll....",
    "...lmmmmmmmml...",
    "..lmmwwmmmmmml..",
    "..lmmwmmmmmmml..",
    "..lmmemmmmemml..",
    "..lmmemmmmemml..",
    "..lmmmmmmmmmml..",
    "..lmmmmmmmmmml..",
    "..dmmmmmmmmmmdd.",
    "..dmmmdmmmdmmdd.",
    "..dmdd.dmd.dmdd.",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  cactus: [
    "......gggg......",
    "......lmml......",
    ".....lmmmml.....",
    ".ll..lmmmml..ll.",
    "lmml.lmmmml.lmml",
    "lmml.lmmmml.lmml",
    "lmmmmmmmmmmmmmmd",
    ".dddmmmmmmmmddd.",
    ".....lmmmml.....",
    ".....lmmmml.....",
    ".....dmmmmdd....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
  ],
  mushroom: [
    "....llllllll....",
    "..llmmmmmmmmll..",
    ".lmmwwmmmmwwmml.",
    "lmmmwwmmmmwwmmml",
    "lmmmmmmmmmmmmmml",
    "dmmmmmmmmmmmmmmd",
    ".ddddwwwwwwdddd.",
    ".....wwwwww.....",
    ".....wwwwww.....",
    ".....wwbbww.....",
    ".....bbbbbb.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  ring: [
    "......gggg......",
    ".....gwwwwg.....",
    "......gggg......",
    "....llllllll....",
    "...lmm....mml...",
    "..lm........ml..",
    "..lm........ml..",
    "..lm........ml..",
    "..dm........md..",
    "...dmm....mmd...",
    "....dddddddd....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  egg: [
    "......llll......",
    ".....lmmmml.....",
    "....lmmwwmml....",
    "...lmmwmmmmml...",
    "...lmmmmmmmmml..",
    "..lmmlmmmmmmml..",
    "..lmmllmmllmml..",
    "..dmmmllllmmmd..",
    "..dmmmmmmmmmmdd.",
    "...dmmmmmmmmdd..",
    "....dddddddd....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  furnace: [
    "....dddddddd....",
    "..ddmmmmmmmmdd..",
    ".dmmddddddddmmd.",
    ".dmd..llll..dmd.",
    ".dmd.lwwwwl.dmd.",
    ".dmd.lwwmml.dmd.",
    ".dmd.lmmmml.dmd.",
    ".dmd..lmml..dmd.",
    ".dmd.gggggg.dmd.",
    ".dmmddddddddmmd.",
    ".dmmmmmmmmmmmmd.",
    "..dddddddddddd..",
    "..dd........dd..",
    "................",
    "................",
    "................",
  ],
  cauldron: [
    "....l..l...l....",
    ".....l...l......",
    "...llllllllll...",
    "..llwwwwwwwwll..",
    ".dddddddddddddd.",
    "..dmmmmmmmmmmdd.",
    ".dmmmwmmmmmmmmd.",
    ".dmmwmmmmmmmmmd.",
    ".dmmmmmmmmmmmmd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "...dd......dd...",
    "..rr..rrrr..rr..",
    "...rrrrrrrrrr...",
    "................",
    "................",
  ],
  chalice: [
    "..llllllllllll..",
    "..lmmwwwwwwmml..",
    "...lmmmmmmmml...",
    "...dmmmmmmmmdd..",
    "....dmmmmmmdd...",
    ".....dmmmmdd....",
    "......gggg......",
    "......gggg......",
    "......gggg......",
    ".....gggggg.....",
    "...gggggggggg...",
    "..gggggggggggg..",
    "................",
    "................",
    "................",
    "................",
  ],
  dnaHelix: [
    "..ll........cc..",
    "...ll......cc...",
    "....llggggcc....",
    ".....ll..cc.....",
    "......llcc......",
    ".....cc..ll.....",
    "....ccggggll....",
    "...cc......ll...",
    "..cc........ll..",
    "...cc......ll...",
    "....ccggggll....",
    ".....cc..ll.....",
    "......ccll......",
    ".....ll..cc.....",
    "....llggggcc....",
    "...ll......cc...",
  ],
  magicCircle: [
    "....llllllll....",
    "..ll........ll..",
    ".l....gggg....l.",
    ".l...g....g...l.",
    "l...g..ww..g...l",
    "l..g..wllw..g..l",
    "l.g..wlwwlw..g.l",
    "l.g.gwwwwwwg.g.l",
    "l.g.gwwwwwwg.g.l",
    "l.g..wlwwlw..g.l",
    "l..g..wllw..g..l",
    "l...g..ww..g...l",
    ".l...g....g...l.",
    ".l....gggg....l.",
    "..ll........ll..",
    "....llllllll....",
  ],
  vial: [
    "......bbbb......",
    ".....llllll.....",
    "......lmml......",
    "......lmml......",
    ".....lmwwml.....",
    "....lmwmmmml....",
    "....lmwmmmml....",
    "....lmmmmmml....",
    "....lmmmmmml....",
    "....dmmmmmmdd...",
    "....dmmmmmmdd...",
    ".....dmmmmdd....",
    "......dddd......",
    "................",
    "................",
    "................",
  ],
  runeFire: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmmllllllmmdd.",
    "..dmml.ww.lmmdd.",
    "..dmm.wllw.mmdd.",
    "..dmm.wllw.mmdd.",
    "..dmm..ww..mmdd.",
    "..dmm.lwwl.mmdd.",
    "..dmm.l..l.mmdd.",
    "..dmml....lmmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
  ],
  runeIce: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmm..ww..mmdd.",
    "..dmml.ww.lmmdd.",
    "..dmm.lwwl.mmdd.",
    "..dmmwwwwwwmmdd.",
    "..dmm.lwwl.mmdd.",
    "..dmml.ww.lmmdd.",
    "..dmm..ww..mmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  runeWind: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmm.wwww.mmdd.",
    "..dmmw....wmmdd.",
    "..dmm..www.mmdd.",
    "..dmm.w....mmdd.",
    "..dmm.wwww.mmdd.",
    "..dmm....w.mmdd.",
    "..dmm.www..mmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  runeLight: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmm..gg..mmdd.",
    "..dmm.gwwg.mmdd.",
    "..dmmgwwwwgmmdd.",
    "..dmm.gwwg.mmdd.",
    "..dmm..gg..mmdd.",
    "..dmm..gg..mmdd.",
    "..dmm.gggg.mmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  runeWater: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmm..ww..mmdd.",
    "..dmm.wllw.mmdd.",
    "..dmmwllllwmmdd.",
    "..dmmwllllwmmdd.",
    "..dmm.wllw.mmdd.",
    "..dmm..ww..mmdd.",
    "..dmmw.ww.wmmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  runeDark: [
    "....dddddddd....",
    "...dmmmmmmmmdd..",
    "..dmm.llll.mmdd.",
    "..dmml.ee.lmmdd.",
    "..dmm.eeee.mmdd.",
    "..dmm.eeee.mmdd.",
    "..dmm.ewwl.mmdd.",
    "..dmml.ll.lmmdd.",
    "..dmm..ll..mmdd.",
    "..dmmmmmmmmmmdd.",
    "...ddddddddddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  soilBed: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "......p..p......",
    ".......pp.......",
    "..bbbbbbbbbbbb..",
    ".bbddddddddddbb.",
    ".bddddddddddddb.",
    ".bbddddddddddbb.",
    "..bbbbbbbbbbbb..",
    "................",
    "................",
    "................",
    "................",
  ],
  parryLight: [
    ".....llllll.....",
    "...llwwwwwwll...",
    "..lwwmmmmmmwwl..",
    "..lwm..ww..mml..",
    "..lm..wllw..ml..",
    "..lm.wllllw.ml..",
    "..lm..wllw..ml..",
    "..dm...ww...md..",
    "..dmm......mmd..",
    "...ddmmmmmmdd...",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  parryCharge: [
    "..gggggggggggg..",
    "..gllllllllllg..",
    "..glmmwwwwmmlg..",
    "..glmwggggwmlg..",
    "..glmggwwggmlg..",
    "..glmmggggmmlg..",
    "..gdmmmmmmmmdd..",
    "...gdmmmmmmdd...",
    "....gdmmmmdd....",
    ".....gdmmdd.....",
    "......gddd......",
    ".......dd.......",
    "................",
    "................",
    "................",
    "................",
  ],
  counterBlast: [
    ".......gg.......",
    "..l...gwwg...l..",
    "...l.gwwwwg.l...",
    "....lwwmmwwl....",
    "..llwmmwwmmwll..",
    ".gwwwmwwwwmwwwg.",
    "..llwmmwwmmwll..",
    "....lwwmmwwl....",
    "...l.gwwwwg.l...",
    "..l...gwwg...l..",
    ".......gg.......",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  shadowPair: [
    "..llll....llll..",
    ".lmmmml..lmmmml.",
    ".lmeeml..lmeeml.",
    ".lmggml..lmggml.",
    ".lmmmml..lmmmml.",
    ".dmmmmdd.dmmmmdd",
    ".dmmmmdd.dmmmmdd",
    ".ddmmddd.ddmmddd",
    "..dddd....dddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
};

// Map each of the 48 skills (12 paths * 4) to a tailored 16x16 pixel sprite
const SKILL_SPRITES = [
  // 0 Fire
  S.fireball,
  S.embers,
  S.shield,
  S.sunburst,
  // 1 Ice
  S.spear,
  S.snowflake,
  S.shield,
  S.shatter,
  // 2 Lightning
  S.bolt,
  S.chain,
  S.dome,
  S.cloudBolt,
  // 3 Poison
  S.droplet,
  S.cloud,
  S.shield,
  S.shatter,
  // 4 Blood
  S.fangs,
  S.embers,
  S.heart,
  S.moon,
  // 5 Armor
  S.shield,
  S.dome,
  S.tower,
  S.crystal,
  // 6 Berserk
  S.fist,
  S.vortex,
  S.helm,
  S.slash,
  // 7 Flora
  S.sprout,
  S.embers,
  S.shield,
  S.tree,
  // 8 Summoner
  S.horn,
  S.wisps,
  S.crown,
  S.slimes,
  // 9 Shadow
  S.kunai,
  S.slash,
  S.hood,
  S.target,
  // 10 Arcane
  S.star,
  S.embers,
  S.dome,
  S.vortex,
  // 11 Devour
  S.spear,
  S.ring,
  S.dome,
  S.jaws,
];

const ULT_SPRITES = [
  S.wings,
  S.snowflake,
  S.bolt,
  S.cloud,
  S.moon,
  S.tower,
  S.sunburst,
  S.tree,
  S.crown,
  S.slash,
  S.star,
  S.vortex,
];

const CORE_SPECS = {
  slam: [{ l: "#d8fff8", m: "#48e8d8", d: "#0c8f99", b1: "#0e353e", b2: "#071922" }, S.slimes],
  guard: [{ l: "#e0f7ff", m: "#60d4ff", d: "#1a75d2", b1: "#102f4e", b2: "#071628" }, S.shield],
  devour: [P[11], S.jaws],
  heal: [P[7], S.heart],
  power: [RARITY[4], S.sword],
  relic: [RARITY[4], S.crystal],
  potion: [P[3], S.potion],
  rune: [P[10], S.crystal],
};

const ROOM_SPECS = {
  fight: [P[6], S.sword],
  swarm: [P[0], S.slash],
  elite: [P[4], S.skull],
  boss: [RARITY[4], S.crown],
  camp: [P[0], S.camp],
  shop: [RARITY[4], S.bag],
  shrine: [P[1], S.crystal],
  chest: [P[9], S.chest],
  portal: [P[10], S.vortex],
  traveller: [P[7], S.hood],
  secret: [P[11], S.eye],
  trial: [P[2], S.hourglass],
};

const DNA_SPECS = [
  [P[7], S.wings],
  [P[6], S.fangs],
  [P[5], S.shield],
  [P[11], S.eye],
  [P[3], S.jaws],
  [P[0], S.heart],
  [P[3], S.vial],
  [P[5], S.skull],
  [P[4], S.bat],
  [P[10], S.dnaHelix],
  [P[1], S.wings],
  [P[8], S.egg],
  [P[2], S.runeLight],
  [P[1], S.runeIce],
  [P[0], S.runeFire],
  [P[7], S.runeWater],
  [P[9], S.ghost],
  [P[2], S.hourglass],
];

const UNIT_SPECS = [
  [P[5], S.wolf],
  [RARITY[0], S.tower],
  [P[8], S.wisps],
  [P[9], S.bat],
  [P[0], S.wings],
  [P[3], S.skull],
  [RARITY[0], S.helm],
  [P[1], S.ghost],
];

const PLANT_SPECS = [
  [P[7], S.sprout],
  [P[7], S.cactus],
  [P[3], S.mushroom],
  [P[2], S.sunburst],
  [P[4], S.jaws],
];

const RELIC_SPRITES = [
  S.fangs,
  S.crystal,
  S.dome,
  S.bag,
  S.droplet,
  S.eye,
  S.sprout,
  S.wings,
  S.fireball,
  S.kunai,
  S.snowflake,
  S.tree,
  S.vortex,
  S.shield,
  S.star,
  S.shield,
  S.ring,
  S.wings,
  S.ring,
  S.heart,
  S.shield,
  S.crown,
  S.star,
  S.slash,
  S.crown,
  S.spear,
  S.hourglass,
  S.wings,
  S.bag,
  S.crystal,
  S.sunburst,
  S.egg,
  S.heart,
  S.crystal,
  S.eye,
  S.star,
  S.tower,
  S.crown,
  S.hourglass,
  S.seaHeart,
  S.skull,
  S.swarmCrown,
  S.eternalHeart,
  S.hourglass,
];

const MECH_EMBLEMS = [
  [P[0], S.furnace], // 0 Fire Furnace
  [P[1], S.crystal], // 1 Ice Crystals
  [P[2], S.bolt], // 2 Lightning AP
  [P[3], S.cauldron], // 3 Poison Cauldron
  [P[4], S.chalice], // 4 Blood Chalice
  [P[5], S.tower], // 5 Armor Bastion
  [P[6], S.helm], // 6 Berserk Rage
  [P[7], S.sprout], // 7 Flora Garden
  [P[8], S.crown], // 8 Summoner Army
  [P[9], S.shadowPair], // 9 Shadow Clones
  [P[10], S.magicCircle], // 10 Arcane Magic Circle
  [P[11], S.dnaHelix], // 11 Devour DNA Lab
];

const RUNE_SPECS = [
  [P[0], S.runeFire], // 0 ไฟ
  [P[1], S.runeIce], // 1 น้ำแข็ง
  [P[7], S.runeWind], // 2 ลม
  [P[2], S.runeLight], // 3 แสง
  [P[5], S.runeWater], // 4 น้ำ
  [P[9], S.runeDark], // 5 มืด
];

const REAGENT_SPECS = [
  [P[3], S.vial], // 0 เขียว
  [P[9], S.vial], // 1 ม่วง
  [P[4], S.vial], // 2 แดง
];

const STANCE_SPECS = [
  [P[5], S.parryLight], // 0 รับเบา
  [RARITY[4], S.parryCharge], // 1 รับชาร์จ
  [P[9], S.dome], // 2 รับพิเศษ
  [P[2], S.counterBlast], // 3 สวนกลับ
  [P[5], S.tower], // 4 สร้างป้อม
];

const DIM_PAL = { l: "#5c768a", m: "#324959", d: "#1b2b38", b1: "#111f2b", b2: "#09131c" };

const TOKEN_SPECS = {
  flame_lit: [P[0], S.fireball],
  flame_dim: [DIM_PAL, S.fireball],
  ice_lit: [P[1], S.crystal],
  ice_dim: [DIM_PAL, S.crystal],
  ap_lit: [P[2], S.bolt],
  ap_rush: [P[1], S.bolt],
  ap_dim: [DIM_PAL, S.bolt],
  blood_drop: [P[4], S.droplet],
  rage_skull: [P[6], S.skull],
  soil_empty: [{ l: "#7cd49c", m: "#5a3d2b", d: "#2e1e15", b1: "#132920", b2: "#0a1714" }, S.soilBed],
  stealth_cloak: [P[9], S.hood],
  dna_empty: [DIM_PAL, S.dnaHelix],
};

async function run() {
  const dirs = ["skills", "ult", "core", "rooms", "dna", "units", "plants", "relics", "mech"];
  for (const d of dirs) await mkdir(path.join(root, d), { recursive: true });
  let count = 0;

  for (let s = 0; s < 48; s++) {
    const p = Math.floor(s / 4);
    await writeFile(
      path.join(root, "skills", `s${s}.svg`),
      pixelSvg(P[p], SKILL_SPRITES[s], { floating: true }),
    );
    count++;
  }
  for (let u = 0; u < 12; u++) {
    await writeFile(path.join(root, "ult", `u${u}.svg`), pixelSvg(P[u], ULT_SPRITES[u], { floating: true }));
    count++;
  }
  for (const [name, [pal, spr]] of Object.entries(CORE_SPECS)) {
    await writeFile(path.join(root, "core", `${name}.svg`), pixelSvg(pal, spr, { floating: true }));
    count++;
  }
  for (const [name, [pal, spr]] of Object.entries(ROOM_SPECS)) {
    await writeFile(path.join(root, "rooms", `${name}.svg`), pixelSvg(pal, spr));
    count++;
  }
  for (let i = 0; i < DNA_SPECS.length; i++) {
    await writeFile(
      path.join(root, "dna", `d${i}.svg`),
      pixelSvg(DNA_SPECS[i][0], DNA_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < UNIT_SPECS.length; i++) {
    await writeFile(
      path.join(root, "units", `u${i}.svg`),
      pixelSvg(UNIT_SPECS[i][0], UNIT_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < PLANT_SPECS.length; i++) {
    await writeFile(
      path.join(root, "plants", `p${i}.svg`),
      pixelSvg(PLANT_SPECS[i][0], PLANT_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < 44; i++) {
    const tier = Math.min(4, Math.floor(i / 8));
    await writeFile(
      path.join(root, "relics", `r${i}.svg`),
      pixelSvg(RARITY[tier], RELIC_SPRITES[i], { active: ACTIVE_RELICS.has(i) }),
    );
    count++;
  }
  // 38 Bespoke Class Mechanic Assets
  for (let i = 0; i < MECH_EMBLEMS.length; i++) {
    await writeFile(
      path.join(root, "mech", `m${i}.svg`),
      pixelSvg(MECH_EMBLEMS[i][0], MECH_EMBLEMS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < RUNE_SPECS.length; i++) {
    await writeFile(
      path.join(root, "mech", `rune${i}.svg`),
      pixelSvg(RUNE_SPECS[i][0], RUNE_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < REAGENT_SPECS.length; i++) {
    await writeFile(
      path.join(root, "mech", `reag${i}.svg`),
      pixelSvg(REAGENT_SPECS[i][0], REAGENT_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (let i = 0; i < STANCE_SPECS.length; i++) {
    await writeFile(
      path.join(root, "mech", `stance${i}.svg`),
      pixelSvg(STANCE_SPECS[i][0], STANCE_SPECS[i][1], { floating: true }),
    );
    count++;
  }
  for (const [name, [pal, spr]] of Object.entries(TOKEN_SPECS)) {
    await writeFile(path.join(root, "mech", `${name}.svg`), pixelSvg(pal, spr, { floating: true }));
    count++;
  }
  console.log(`Generated ${count} crisp 16-bit Pixel Art RPG icons in public/icons/`);
}

run();

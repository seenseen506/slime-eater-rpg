// Unified 16-bit Pixel Art RPG Asset Pack for Slime Eater 1.0 Beta Polish
// Generates 67 crisp 24x24 pixel-art SVGs (shape-rendering="crispEdges"):
// - 11 Unified Pixel Art Achievement Badges: public/icons/achievement/0..10.svg
// - 19 Unified Pixel Art Mastery Emblems:    public/icons/mastery/0..18.svg
// - 13 Enemy Intent Micro-Icons:             public/icons/intent/i0..i12.svg
// -  6 Boss Signature Crests:                public/icons/boss/b0..b5.svg
// -  6 Portable Shop & Supply Icons:         public/icons/shop/s0..s5.svg
// -  6 Zone Biome Emblems:                   public/icons/biomes/z0..z5.svg
// -  6 Game Mode Emblems:                    public/icons/modes/m0..m5.svg
// Run: node scripts/icons-polish.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../public/icons");

const P = [
  { l: "#fff09c", m: "#ff8533", d: "#bf2c1b", b1: "#3b1718", b2: "#1c0c13" }, // 0 Fire
  { l: "#e0fbff", m: "#5cd8ff", d: "#1f68c4", b1: "#112b4a", b2: "#091628" }, // 1 Ice
  { l: "#fff8b8", m: "#ffd238", d: "#cc7008", b1: "#382810", b2: "#1a130b" }, // 2 Lightning
  { l: "#e0ff8c", m: "#8ee63e", d: "#27822e", b1: "#16341a", b2: "#0a1912" }, // 3 Poison
  { l: "#ffc2cf", m: "#ff5476", d: "#991536", b1: "#3c1021", b2: "#1b0913" }, // 4 Blood
  { l: "#d6ebff", m: "#62a4ff", d: "#2251b0", b1: "#13264a", b2: "#0a1326" }, // 5 Armor
  { l: "#ffcbb0", m: "#ff5538", d: "#991b14", b1: "#3e1313", b2: "#1c0a0e" }, // 6 Berserk
  { l: "#c7ffd9", m: "#46de94", d: "#147a52", b1: "#10362a", b2: "#081b18" }, // 7 Flora
  { l: "#ffdcf5", m: "#ff94e2", d: "#b03695", b1: "#38163a", b2: "#180b1f" }, // 8 Summon
  { l: "#e8d4ff", m: "#b072ff", d: "#5824b0", b1: "#261346", b2: "#110922" }, // 9 Shadow
  { l: "#d6e6ff", m: "#78a2ff", d: "#304ac2", b1: "#16204c", b2: "#0a0f26" }, // 10 Arcane
  { l: "#f6ceff", m: "#de70ff", d: "#7d1fb0", b1: "#331147", b2: "#140922" }, // 11 Devour
];

const GOLD = { l: "#fff7b8", m: "#ffcf4d", d: "#b45309", b1: "#3d280e", b2: "#1c1208" };
const CRIMSON = { l: "#ffd0d8", m: "#ff526d", d: "#99142c", b1: "#3d101c", b2: "#1a0810" };

function renderSvg(px) {
  const W = px.length;
  const byColor = new Map();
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
      const d = `M${x} ${y}h${w}v1H${x}z`;
      byColor.set(c, (byColor.get(c) || "") + d);
      x += w;
    }
  }
  const paths = [...byColor.entries()].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges">${paths}</svg>`;
}

function pixelSvg(pal, grid, opts = {}) {
  const { goldRim = false, crimsonRim = false, noFrame = false } = opts;
  const W = 24;
  const px = Array.from({ length: W }, () => Array(W).fill(null));
  const set = (x, y, c) => {
    if (x >= 0 && x < W && y >= 0 && y < W && c) px[y][x] = c;
  };
  const outline = "#0a0e18";

  if (!noFrame) {
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const dx = Math.min(x, W - 1 - x);
        const dy = Math.min(y, W - 1 - y);
        if (dx + dy < 2) continue;
        const rimHi = goldRim ? "#fff5a8" : crimsonRim ? "#ff9fb0" : pal.l;
        const rimLo = goldRim ? "#b45309" : crimsonRim ? "#8f1228" : pal.d;
        if (dx === 0 || dy === 0 || (dx === 1 && dy === 1)) {
          set(x, y, outline);
        } else if (dx === 1 || dy === 1 || (dx === 2 && dy === 2)) {
          set(x, y, x + y < W ? rimHi : rimLo);
        } else {
          const dist = Math.hypot(x - 11.5, y - 11.5);
          const bg = dist < 6.5 ? pal.b1 : dist < 8.6 && (x + y) % 2 === 0 ? pal.b1 : pal.b2;
          set(x, y, bg);
        }
      }
    }
  }

  const map = {
    o: outline,
    d: pal.d,
    m: pal.m,
    l: pal.l,
    w: "#ffffff",
    g: "#ffe26a",
    G: "#b45309",
    r: "#ff5c7c",
    c: "#66e8ff",
    p: "#4de38c",
    v: "#c888ff",
  };

  const h = grid.length;
  const ox = Math.floor((W - grid[0].length) / 2);
  const oy = Math.floor((W - h) / 2);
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

// 16x16 pixel art sprites
const G = {
  // Path & Mastery Symbols
  flame: [
    ".......ll.......",
    "......lmwl......",
    ".....lmmml......",
    "....dmmwmml.....",
    "...dmmwwmmmd....",
    "...dmmwwmmmd....",
    "..dmmwggwmmmd...",
    "..dmmggggmmmd...",
    "..dmggwwggmmd...",
    "..dmggwwggmmd...",
    "...dmmggmmmd....",
    "....ddmmmdd.....",
    ".....ddddd......",
    "................",
    "................",
    "................",
  ],
  snowflake: [
    ".......ll.......",
    ".....l.mm.l.....",
    "......lmml......",
    "..l...dwwd...l..",
    ".lmd..mwwm..dml.",
    "..dmmlwwwwlmmd..",
    "...dwwwwwwwwd...",
    "....mwwggwwm....",
    "...dwwwwwwwwd...",
    "..dmmlwwwwlmmd..",
    ".lmd..mwwm..dml.",
    "..l...dwwd...l..",
    "......lmml......",
    ".....l.mm.l.....",
    ".......ll.......",
    "................",
  ],
  bolt: [
    "........lll.....",
    ".......lwwl.....",
    "......lwwm......",
    ".....lwwm.......",
    "....lwwm........",
    "...lwwmmmmll....",
    "..lwwwwwwwwl....",
    "..ddddmmwwm.....",
    "......lwwm......",
    ".....lwwm.......",
    "....lwwd........",
    "...lwwd.........",
    "..lwwd..........",
    "..ddd...........",
    "................",
    "................",
  ],
  flask: [
    ".....llllll.....",
    "......mmmm......",
    "......dmmw......",
    "......dmmw......",
    ".....dmmmmw.....",
    "....dmmllmmw....",
    "...dmllwwllmd...",
    "..dmlwmmmmwlmd..",
    "..dmmmmggmmmmd..",
    "..dmmgmmmmgmmd..",
    "..dmmmmmmmmmm...",
    "...dddddddddd...",
    "................",
    "................",
    "................",
    "................",
  ],
  blood: [
    ".......ll.......",
    "......lwwl......",
    ".....lwwmml.....",
    "....lwwmmmml....",
    "...dwwmmmmmm....",
    "..dwwmmmmmmmd...",
    "..dwmmmmmmmmd...",
    "..dmmmmmmmmmd...",
    "..dmmmmmmmmmd...",
    "..dmmrmmmmrmd...",
    "...dmmmmmmmd....",
    "....ddmmmdd.....",
    "......ddd.......",
    "................",
    "................",
    "................",
  ],
  shield: [
    ".......ll.......",
    "....lllwwlll....",
    "..llmmwwwwmmll..",
    "..dmmwmmmmwmmd..",
    "..dmmwmmmmwmmd..",
    "..dmmwmmmmwmmd..",
    "..dmmwggggwmmd..",
    "..dmmwmmmmwmmd..",
    "...dmmwwwwmmd...",
    "...dmmmmmmmmd...",
    "....dmmmmmmd....",
    ".....dmmmmd.....",
    "......dmmd......",
    ".......dd.......",
    "................",
    "................",
  ],
  axes: [
    "..lll......lll..",
    ".lwwwl....lwwwl.",
    ".lmmwd....dwmml.",
    "..dmmwd..dwmmd..",
    "...ddmwdwmdd....",
    ".....dwwwwd.....",
    "......dwwd......",
    ".....dwwwwd.....",
    "....dmw..wmd....",
    "...dmw....wmd...",
    "..dgg......ggd..",
    "..dd........dd..",
    "................",
    "................",
    "................",
    "................",
  ],
  leaf: [
    "..........llll..",
    "........llwwwl..",
    "......llmmwwml..",
    ".....lmmmwmmmd..",
    "....lmmmwmwmmd..",
    "...lmmmwmmwmmd..",
    "...dmmwmmmmmd...",
    "..dmmwmmmmmmd...",
    "..dmwmmmmmmd....",
    "..dwmmmmmdd.....",
    "..dwdddd........",
    ".dw.............",
    ".d..............",
    "................",
    "................",
    "................",
  ],
  paw: [
    "....ll....ll....",
    "...lwwl..lwwl...",
    "...dmm....mmd...",
    ".ll..........ll.",
    "lwwl..llll..lwwl",
    "dmm..lwwwwl..mmd",
    "....lmmmmmml....",
    "...lmmmmmmmml...",
    "...dmmmmmmmmd...",
    "...dmmggggmmd...",
    "....ddmmmmdd....",
    "......dddd......",
    "................",
    "................",
    "................",
    "................",
  ],
  moon: [
    "......llll......",
    "....llwwwwl.....",
    "...lwwmmmml.....",
    "..lwwmddd.......",
    "..lwmd......g...",
    "..lwmd.....ggg..",
    "..lwmd......g...",
    "..lwwd..........",
    "..lwwm..........",
    "...lwwm...ll....",
    "....lwwmmlwl....",
    ".....dwwwwd.....",
    ".......ddd......",
    "................",
    "................",
    "................",
  ],
  star: [
    ".......ll.......",
    ".......ww.......",
    "......lwwl......",
    ".....lmmmm......",
    "....lmmwwmml....",
    ".lllmmwwwwmmlll.",
    "lwwwwwwggwwwwwwl",
    ".dddmmwwwwmmddd.",
    "....dmmwwmmd....",
    ".....dmmmm......",
    "......dwwd......",
    ".......dd.......",
    "................",
    "................",
    "................",
    "................",
  ],
  dna: [
    "...ll......ll...",
    "...lwl....lwl...",
    "....mwl..lwm....",
    "....dwwllwwd....",
    ".....dwwwwd.....",
    "....lwwddwwl....",
    "...lwm....mwl...",
    "...lwlgggglwl...",
    "...lwm....mwl...",
    "....lwwddwwl....",
    ".....dwwwwd.....",
    "....dwwllwwd....",
    "....mwl..lwm....",
    "...lwl....lwl...",
    "...dd......dd...",
    "................",
  ],
  // Achievements & Mastery extras
  slime: [
    "................",
    ".....llllll.....",
    "...llwwwwwwll...",
    "..lwwmmmmmmmml..",
    ".lwwmmmmmmmmmml.",
    ".lwmmommmmommml.",
    ".dmmmoommmoommd.",
    ".dmmmmmmmmmmmmd.",
    ".dmmmmwmmwmmmmd.",
    ".dmmmmmwwmmmmmd.",
    "..dmmmmmmmmmmd..",
    "...dddddddddd...",
    "................",
    "................",
    "................",
    "................",
  ],
  gem: [
    "....llllllll....",
    "...lwwwwwwwwl...",
    "..lwwmmmmmmwwl..",
    ".lwwmwwwwwwmwwl.",
    ".dmmwmmmmmmwmmd.",
    "..dmmwmmmmwmmd..",
    "...dmmwwwwmmd...",
    "....dmmwwmmd....",
    ".....dmmmm......",
    "......dmmd......",
    ".......dd.......",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  crown: [
    "................",
    ".......gg.......",
    "..gg..gwwg..gg..",
    "..gwg.gmmg.gwg..",
    "..gmmggmmggmmg..",
    "..gmmmmmmmmmmg..",
    "..gmrggcggrmmg..",
    "..gmmmmmmmmmmg..",
    "..GGGGGGGGGGGG..",
    "..gggggggggggg..",
    "...GGGGGGGGGG...",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  trophy: [
    "...gggggggggg...",
    ".gggwwwwwwwwggg.",
    "gg.gmmmmmmmmg.gg",
    "gg.gmmggggmmg.gg",
    ".gggmmmmmmmmggg.",
    "...gmmmmmmmmg...",
    "....gmmmmmmg....",
    ".....ggmmgg.....",
    "......gmmg......",
    "......gmmg......",
    "....ggmmmmgg....",
    "...gggggggggg...",
    "...GGGGGGGGGG...",
    "................",
    "................",
    "................",
  ],
  peak: [
    ".......gg.......",
    "......gwwg......",
    "......gmmg......",
    "......d..d......",
    ".....lwwl.......",
    "....lwwwwl......",
    "...lwwmmmml..l..",
    "..lwwmmmmmllwwl.",
    ".lwwmmmmmmmwmml.",
    "dmmmmmmmmmmmmmmd",
    "dddddddddddddddd",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  compass: [
    ".....llllll.....",
    "...llmmmmmmll...",
    "..lmmggggggmml..",
    ".lmg...ll...gml.",
    ".lmg..lwwl..gml.",
    ".lmg.lwwwwl.gml.",
    ".lmg.drwwrd.gml.",
    ".lmg..drrd..gml.",
    ".lmg...dd...gml.",
    "..lmmggggggmml..",
    "...llmmmmmmll...",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
  ],
  temple: [
    ".......gg.......",
    ".....ggwwgg.....",
    "...ggmmmmmmgg...",
    ".gggggggggggggg.",
    "..dww.dwwd.wwd..",
    "..dmm.dmmd.mmd..",
    "..dmm.dmmd.mmd..",
    "..dmm.dmmd.mmd..",
    "..dmm.dmmd.mmd..",
    ".gggggggggggggg.",
    "GGGGGGGGGGGGGGGG",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  infinity: [
    "................",
    "................",
    "..llll....llll..",
    ".lwwwwl..lwwwwl.",
    "lww..wwllww..wwl",
    "dmm...wwww...mmd",
    "dmm...wwww...mmd",
    "dmm..mmddmm..mmd",
    ".dmmmm....mmmmd.",
    "..dddd....dddd..",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  sword: [
    "...........lll..",
    "..........lwwwl.",
    ".........lwwwml.",
    "........lwwwmd..",
    ".......lwwwmd...",
    "......lwwwmd....",
    "..gg.lwwwmd.....",
    "...ggwwwmd......",
    "....ggwmd.......",
    "...gGGgg........",
    "..gGG..gg.......",
    ".gGG............",
    ".dd.............",
    "................",
    "................",
    "................",
  ],
  skull: [
    "....llllllll....",
    "...lwwwwwwwwl...",
    "..lwwwwwwwwwwl..",
    "..lwwmmmmmmwwl..",
    "..lwmoommoomwl..",
    "..lwmoommoomwl..",
    "..lwwmmoommwwl..",
    "...dwwmmmmwwd...",
    "....dwmwmwmd....",
    "....dwmwmwmd....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  heart: [
    "................",
    "..llll....llll..",
    ".lwwwwl..lwwwwl.",
    "lwwmmmmllmmmmmml",
    "lwmmmmmmmmmmmmml",
    "dmmmmmmmmmmmmmmd",
    ".dmmmmmmmmmmmmd.",
    "..dmmmmmmmmmmd..",
    "...dmmmmmmmmd...",
    "....dmmmmmmd....",
    ".....dmmmmd.....",
    "......dmmd......",
    ".......dd.......",
    "................",
    "................",
    "................",
  ],
  horn: [
    "..........lll...",
    ".........lwwwl..",
    "........lwwmml..",
    ".......lwwmmmd..",
    ".....llwwmmmd...",
    "...llwwwmmmd....",
    "..lwwwmmmdd.....",
    ".lwwmmmdd.......",
    ".dggmdd.........",
    "..ddd...........",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  wing: [
    "........llllll..",
    "......llwwwwwwl.",
    "....llwwwmmmmml.",
    "...lwwwmmmmmmdd.",
    "..lwwwmmmmdd....",
    ".lwwwmmmmd......",
    ".lwwmmmmmll.....",
    ".dwwmmmmmmwl....",
    "..dwwmmmmdd.....",
    "...dwwmmll......",
    "....ddd.........",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  chain: [
    ".....llllll.....",
    "....lwwwwwwl....",
    "....lwddddwl....",
    "....lwl..lwl....",
    "....lwl..lwl....",
    "....lwwwwwwl....",
    ".....ddwwdd.....",
    "....lwwwwwwl....",
    "....lwl..lwl....",
    "....lwl..lwl....",
    "....lwddddwl....",
    "....lwwwwwwl....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
  ],
  fang: [
    "..ll........ll..",
    "..lwl......lwl..",
    "..lwwl....lwwl..",
    "..lwwml..lmwwl..",
    "...dwwm..mwwd...",
    "...dwwm..mwwd...",
    "....dwm..mwd....",
    "....drd..drd....",
    ".....r....r.....",
    ".....r....r.....",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  shatter: [
    "....lll..lll....",
    "..llwww..wwwll..",
    ".lwwmmd..dmmwwl.",
    ".dmmmd.gg.dmmmd.",
    "..dmmd.gg.dmmd..",
    "...dd.gwwg.dd...",
    "..lmd..gg..dml..",
    ".dmmmd....dmmmd.",
    "..dmmmd..dmmmd..",
    "...ddmd..dmdd...",
    ".....dd..dd.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  anvil: [
    "................",
    "................",
    ".llllllllllllll.",
    "lwwwwwwwwwwwwwwl",
    ".dddmmmmmmmmddd.",
    "....dmmmmmmg....",
    ".....dmmmmg.....",
    "....dmmmmmmg....",
    "...dmmmmmmmmg...",
    "..gggggggggggg..",
    "..GGGGGGGGGGGG..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  scroll: [
    "...gggggggggg...",
    "..gwwwwwwwwwwg..",
    "..gwwmmmmmmwwg..",
    "..gwwdmmmmwwdg..",
    "..gwwmmmmmmwwg..",
    "..gwwdmmmmwwdg..",
    "..gwwmmmmmmwwg..",
    "..gwwwwwwwwwwg..",
    "...gggggggggg...",
    "....GGGGGGGG....",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  hourglass: [
    "..gggggggggggg..",
    "...gwwwwwwwwg...",
    "....dwmmmmwd....",
    ".....dwmmwd.....",
    "......dggd......",
    "......dggd......",
    ".....dwggwd.....",
    "....dwggggwd....",
    "...gwwwwwwwwg...",
    "..gggggggggggg..",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  calendar: [
    "...gg......gg...",
    "..gggggggggggg..",
    "..gmmmmmmmmmmg..",
    "..gwwwwwwwwwwg..",
    "..gwggwggwggwg..",
    "..gwwwwwwwwwwg..",
    "..gwggwrrwggwg..",
    "..gwwwwwwwwwwg..",
    "..gwggwggwggwg..",
    "..gwwwwwwwwwwg..",
    "..GGGGGGGGGGGG..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  // Boss Crests
  antler: [
    ".ll..........ll.",
    "..lwl..ll..lwl..",
    "...mwl.ww.lwm...",
    "..lmmw.mm.wmml..",
    "...dmmwmmwmmd...",
    "....dmmmmmm.....",
    ".....dmmmm......",
    "....dmmggmmd....",
    "...dmmggggmmd...",
    "....dmmmmmmd....",
    ".....ddmmdd.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  dragon: [
    "....ll....ll....",
    "...lwwl..lwwl...",
    "..lwwmmllmmwwl..",
    ".lwwmmmmmmmmwwl.",
    ".dwmmgmmmmgmmwd.",
    "..dmmmmmmmmmm...",
    "...dmmwwwwmmd...",
    "..lmmmmmmmmmml..",
    ".lwwdmmmmmmddwl.",
    "..dd..dddd..dd..",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  scorpion: [
    ".......llll.....",
    "......lwwwwl....",
    ".....lwwmmmml...",
    ".....dwm..mmd...",
    "..........mmd...",
    "...ll....lmmd...",
    "..lwwl..lmmmd...",
    "..dmmwllmmmmd...",
    "...dmmmmmmmmd...",
    "....dmmmmmm.....",
    ".....dddddd.....",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  hydra: [
    "..ll...ll...ll..",
    ".lwwl.lwwl.lwwl.",
    ".dmmw.dmmw.dmmw.",
    "..dmm.dmmd.mmd..",
    "...dmmdmmdmmd...",
    "....dmmmmmm.....",
    "....dmmggmmd....",
    "...dmmmmmmmmd...",
    "...dddddddddd...",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  refresh: [
    ".....llllll.....",
    "...llwwwwwwll...",
    "..lwwmddddmwwl..",
    "..lwmd....dmwl..",
    "..lwl......lwl..",
    "..lwllll........",
    "..lwwwwl....ll..",
    "......dd...lwwl.",
    "........llllwwl.",
    "..lwl......lwl..",
    "..lwmd....dmwl..",
    "..lwwmddddmwwl..",
    "...llwwwwwwll...",
    ".....dddddd.....",
    "................",
    "................",
  ],
  sparkle: [
    ".......ll.......",
    "......lwwl......",
    "......lwwl......",
    ".....lmmmm......",
    "...llmmwwmmll...",
    ".llwwwwggwwwwll.",
    "...ddmmwwmmdd...",
    ".....dmmmm......",
    "......dwwd......",
    "......dwwd......",
    ".......dd.......",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
};

async function run() {
  const dirs = ["achievement", "mastery", "intent", "boss", "shop", "biomes", "modes"];
  for (const d of dirs) await mkdir(path.join(root, d), { recursive: true });

  let count = 0;

  // 1. Unified 11 Pixel Art Achievement Badges (gold-rimmed)
  const achSpecs = [
    [P[7], G.slime],
    [P[2], G.gem],
    [P[9], G.crown],
    [P[0], G.trophy],
    [P[1], G.peak],
    [P[5], G.compass],
    [P[11], G.dna],
    [P[2], G.temple],
    [P[8], G.infinity],
    [P[4], G.sword],
    [P[6], G.sparkle],
  ];
  for (let i = 0; i < achSpecs.length; i++) {
    const [pal, sprite] = achSpecs[i];
    await writeFile(path.join(root, "achievement", `${i}.svg`), pixelSvg(pal, sprite, { goldRim: true }));
    count++;
  }

  // Dedicated generator also keeps the matching Origin and permanent rewards in sync.
  await import("./legacy-art.mjs");
  count+=19;

  // 3. 13 Enemy Intent Micro-Icons (i0..i12)
  const intentSpecs = [
    [P[6], G.sword], // 0 Attack
    [CRIMSON, G.skull], // 1 Charge (Danger!)
    [P[5], G.shield], // 2 Guard
    [P[7], G.heart], // 3 Heal
    [P[3], G.flask], // 4 Poison
    [P[8], G.horn], // 5 Summon
    [P[10], G.bolt], // 6 Drain MP
    [P[1], G.wing], // 7 Dodge / Flight
    [P[9], G.chain], // 8 Skill Lock / CD
    [P[11], G.gem], // 9 Element Shift
    [P[4], G.fang], // 10 Leech
    [P[0], G.shatter], // 11 Armor Break
    [P[1], G.snowflake], // 12 Stun / Frozen
  ];
  for (let i = 0; i < intentSpecs.length; i++) {
    const [pal, sprite] = intentSpecs[i];
    await writeFile(path.join(root, "intent", `i${i}.svg`), pixelSvg(pal, sprite, { crimsonRim: i === 1 }));
    count++;
  }

  // 4. 6 Boss Signature Crests (b0..b5)
  const bossSpecs = [
    [P[7], G.antler], // 0 Forest Deer King
    [P[1], G.dragon], // 1 Ice Dragon
    [P[0], G.flame], // 2 Volcano Titan
    [P[2], G.scorpion], // 3 Desert Scorpion
    [P[9], G.chain], // 4 Cursed King
    [P[11], G.hydra], // 5 Hydra Queen
  ];
  for (let i = 0; i < bossSpecs.length; i++) {
    const [pal, sprite] = bossSpecs[i];
    await writeFile(path.join(root, "boss", `b${i}.svg`), pixelSvg(pal, sprite, { crimsonRim: true }));
    count++;
  }

  // 5. 6 Portable Shop & Supply Icons (s0..s5)
  const shopSpecs = [
    [P[4], G.heart], // s0 HP Potion
    [P[10], G.flask], // s1 MP Elixir
    [GOLD, G.crown], // s2 Revive Talisman
    [P[11], G.dna], // s3 DNA / Dust
    [P[0], G.anvil], // s4 Skill Forge / Blessing Swap
    [P[2], G.scroll], // s5 Reroll / Relic Forge
  ];
  for (let i = 0; i < shopSpecs.length; i++) {
    const [pal, sprite] = shopSpecs[i];
    await writeFile(path.join(root, "shop", `s${i}.svg`), pixelSvg(pal, sprite, { goldRim: i === 2 }));
    count++;
  }

  // 6. 6 Zone Biome Emblems (z0..z5)
  const biomeSpecs = [
    [P[7], G.leaf], // z0 Forest
    [P[1], G.snowflake], // z1 Snow/Ice
    [P[0], G.flame], // z2 Volcano
    [P[2], G.peak], // z3 Desert
    [P[9], G.moon], // z4 Cursed Woods
    [P[11], G.temple], // z5 Dragon Temple
  ];
  for (let i = 0; i < biomeSpecs.length; i++) {
    const [pal, sprite] = biomeSpecs[i];
    await writeFile(path.join(root, "biomes", `z${i}.svg`), pixelSvg(pal, sprite));
    count++;
  }

  // 7. 6 Game Mode Emblems (m0..m5)
  const modeSpecs = [
    [P[7], G.compass], // m0 Adventure
    [P[10], G.infinity], // m1 Endless
    [P[1], G.hourglass], // m2 Short Run
    [GOLD, G.crown], // m3 Boss Rush
    [P[2], G.calendar], // m4 Daily
    [CRIMSON, G.skull], // m5 Nightmare
  ];
  for (let i = 0; i < modeSpecs.length; i++) {
    const [pal, sprite] = modeSpecs[i];
    await writeFile(path.join(root, "modes", `m${i}.svg`), pixelSvg(pal, sprite, { goldRim: i === 3, crimsonRim: i === 5 }));
    count++;
  }

  console.log(`Generated ${count} unified crisp 16-bit Pixel Art RPG assets in public/icons/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

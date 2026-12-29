// Cozy Warm Parchment & Burnished Bronze 9-Slice Pixel GUI Generator
// Inspired by "Simple Pixel GUI #1" — crisp 1px espresso outline (#482b24),
// warm parchment cream (#fbe7d0 / #fff7e8), peach inner bevel (#efc4a6),
// riveted bronze corner brackets (#9e634c / #c2846a / #593129), brass clasps (#f0c488).
// Generates true 9-slice border-image SVGs (public/ui/gui/*.svg) + warm-outlined HUD icons!
// Run: node scripts/gui-parchment.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const guiDir = path.resolve(__dirname, "../public/ui/gui");
const hudDir = path.resolve(__dirname, "../public/icons/hud");

function renderPx(grid, pal) {
  const H = grid.length;
  const W = grid[0].length;
  const byColor = new Map();
  for (let y = 0; y < H; y++) {
    let x = 0;
    while (x < W) {
      const ch = grid[y][x];
      const c = pal[ch];
      if (!c) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < W && grid[y][x + w] === ch) w++;
      const d = `M${x} ${y}h${w}v1H${x}z`;
      byColor.set(c, (byColor.get(c) || "") + d);
      x += w;
    }
  }
  const paths = [...byColor.entries()].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges">${paths}</svg>`;
}

// 1) 24x24 9-slice Panel with heavy riveted bronze L-brackets (slice: 8)
// Matches the main Hero HUD frame in "Simple Pixel GUI #1"
const PANEL_GRID = [
  ".oooooo..........oooooo.",
  "oBBBBBBooooooooooBBBBBB.",
  "oBllllBppppppppppBllllBo",
  "oBlgglBphhhhhhhhpBlgglBo",
  "oBllllBphcccccccpBllllBo",
  "oBddddBphcccccccpBddddBo",
  "oBBBBBophcccccccpBBBBBBo",
  ".ooooohphcccccccpphoooo.",
  ".opphhphcccccccccpphppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".opphccccccccccccccpppo.",
  ".ooooohphcccccccpphoooo.",
  "oBBBBBophcccccccpBBBBBBo",
  "oBllllBphcccccccpBllllBo",
  "oBlgglBpsssssssspBlgglBo",
  "oBllllBpsssssssspBllllBo",
  "oBddddBddddddddddBddddBo",
  "oBBBBBBooooooooooBBBBBB.",
  ".oooooo..........oooooo.",
];

// 2) 18x18 9-slice Card with neat bronze corner studs (slice: 5)
// Matches the Coin/Gem/Clock plaques and clean parchment RPG cards
const CARD_GRID = [
  "..oooooooooooooo..",
  ".oBBoBBBBBBBBooBo.",
  "oBglphhhhhhhhhlgBo",
  "oBllphccccccccglBo",
  "oBopphccccccccpoBo",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  ".opphccccccccccpo.",
  "oBoppssssssssspoBo",
  "oBllpsssssssssglBo",
  "oBgdppppppppppdgBo",
  ".oBBoBBBBBBBBooBo.",
  "..oooooooooooooo..",
];

// 3) 20x12 9-slice Copper Progress Bar Track with Brass Bands (slice: 4 7)
// Matches the copper-framed HP/MP/XP gauges at bottom-left of "Simple Pixel GUI #1"
const BAR_TRACK_GRID = [
  ".oooooooooooooooooo.",
  "oBBBbgBbbbbbbBgbBBBo",
  "oBllbgBddddddBgbllBo",
  "oBllbgBooooooBgbllBo",
  "oBddbgBo....oBgbddBo",
  "oBddbgBo....oBgbddBo",
  "oBddbgBo....oBgbddBo",
  "oBddbgBo....oBgbddBo",
  "oBddbgBooooooBgbddBo",
  "oBddbgBddddddBgbddBo",
  "oBBBbgBbbbbbbBgbBBBo",
  ".oooooooooooooooooo.",
];

// 4) 18x18 9-slice Bronze Shelf / Pedestal Button (slice: 5)
const SHELF_GRID = [
  "..oooooooooooooo..",
  ".oBBBBBBBBBBBBBBo.",
  "oBllllllllllllllBo",
  "oBlhhhhhhhhhhhhlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlhccccccccccdlBo",
  "oBlddddddddddddlBo",
  "oBddddddddddddddBo",
  "oBBBBBBBBBBBBBBBBo",
  ".oDDDDDDDDDDDDDDo.",
  "..oooooooooooooo..",
];

const PAL_CREAM = {
  o: "#482b24", // Deep warm espresso pixel outline
  B: "#9e634c", // Burnished bronze mid
  l: "#d6a080", // Sunlit copper highlight
  d: "#663a2e", // Deep bronze shade
  D: "#47231e", // Underside drop bronze
  g: "#f4d593", // Warm brass rivet
  p: "#efc4a6", // Inner peach trim
  h: "#fef6e8", // Top-left cream highlight
  c: "#fbe7d0", // Main warm parchment cream
  s: "#edd0b4", // Bottom parchment bevel shade
  b: "#a36752", // Bar copper mid
};

const PAL_BRONZE = {
  o: "#351b18",
  B: "#6e3e32",
  l: "#b87a60",
  d: "#4d2720",
  D: "#381a16",
  g: "#ffd88a",
  p: "#b87b62",
  h: "#d4987e",
  c: "#9e624d",
  s: "#7d4838",
  b: "#8c5442",
};

const PAL_GOLD = {
  o: "#3b2018",
  B: "#a86424",
  l: "#ffd978",
  d: "#6e3a10",
  D: "#4d2608",
  g: "#fff4b8",
  p: "#f0b854",
  h: "#fff7c8",
  c: "#ffe184",
  s: "#eab146",
  b: "#c98530",
};

const PAL_CRIMSON = {
  o: "#331418",
  B: "#8f323b",
  l: "#d96c75",
  d: "#5c1b23",
  D: "#401017",
  g: "#ffd27a",
  p: "#cc787a",
  h: "#ffe3dc",
  c: "#f7cfc8",
  s: "#e3a69e",
  b: "#a6404a",
};

const PAL_CYAN = {
  o: "#242230",
  B: "#546b8a",
  l: "#9ac6e8",
  d: "#354661",
  D: "#232e42",
  g: "#ffe08a",
  p: "#b8d6e8",
  h: "#f2fbff",
  c: "#e2f3fa",
  s: "#c6e0ed",
  b: "#6b87a8",
};

const PAL_DARK_PARCHMENT = {
  o: "#482b24",
  B: "#7a493b",
  l: "#b57b63",
  d: "#522b23",
  D: "#381c17",
  g: "#e3b674",
  p: "#cfa086",
  h: "#f5dec4",
  c: "#e8cbb0",
  s: "#d4ae92",
  b: "#9e634c",
};

// Warm espresso-outlined HUD icons matching "Simple Pixel GUI #1"
const WARM_HUD_PAL = {
  o: "#482b24", // Espresso outline matching reference GUI!
  w: "#fff9ec",
  c: "#45b8f2",
  C: "#1e6eb3",
  g: "#ffcf4d",
  G: "#b86b14",
  r: "#eb4657",
  R: "#9e1c2e",
  p: "#4ad968",
  P: "#1c8a3d",
  v: "#b569e6",
  V: "#6b2b9e",
  s: "#d6a080",
  S: "#7a4638",
  k: "#fbe7d0",
};

const HUD_SPRITES = {
  pause: [
    "................",
    "..oooo....oooo..",
    ".okwwko..okwwko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".okssko..okssko.",
    ".oSSSSo..oSSSSo.",
    "..oooo....oooo..",
    "................",
    "................",
    "................",
  ],
  sound_on: [
    "................",
    "......oo........",
    ".....owo...oo...",
    "....okso....oo..",
    "..oookso..oo.oo.",
    ".oksswso...oo.oo",
    ".oksswso..o.oo.o",
    ".oksswso..o.oo.o",
    ".oksswso...oo.oo",
    "..oookso..oo.oo.",
    "....okso....oo..",
    ".....oSo...oo...",
    "......oo........",
    "................",
    "................",
    "................",
  ],
  sound_off: [
    "................",
    "......oo........",
    ".....owo........",
    "....okSo..oo..oo",
    "..oookSo...oooo.",
    ".okSSwSo....oo..",
    ".okSSwSo...oooo.",
    ".okSSwSo..or..ro",
    ".okSSwSo..o....o",
    "..oookSo........",
    "....okSo........",
    ".....oSo........",
    "......oo........",
    "................",
    "................",
    "................",
  ],
  settings: [
    "......oooo......",
    ".....okssko.....",
    "..ooooksskoooo..",
    ".oksswwsswwssko.",
    ".oksSooooooSsko.",
    "..oSo.o..o.oSo..",
    "oooko.o..o.okooo",
    "oksso.o..o.ossko",
    "oSSSo.o..o.oSSSo",
    "..oSo.o..o.oSo..",
    ".oksSooooooSsko.",
    ".oksswwsswwssko.",
    "..ooooksskoooo..",
    ".....oSSSSo.....",
    "......oooo......",
    "................",
  ],
  codex: [
    "................",
    "..oooooooooooo..",
    ".ogkkkkkkkkkkgo.",
    ".ogwkkkkkkkkwgo.",
    ".ogksssssssskgo.",
    ".ogkkkkkkkkkkgo.",
    ".ogksssssssskgo.",
    ".ogkkkkkkkkkkgo.",
    ".ogkssssssrrkgo.",
    ".ogkkkkkkkkrrgo.",
    ".ogGGGGGGGGGGgo.",
    ".oGwwwwwwwwwwGo.",
    ".oGGGGGGGGGGGGo.",
    "..oooooooooooo..",
    "................",
    "................",
  ],
  coin: [
    "................",
    ".....oooooo.....",
    "...ooggggggoo...",
    "..oggwwwwwwggo..",
    "..ogwggggggwgo..",
    ".ogwggwwwwggwgo.",
    ".ogwggwGGwggwgo.",
    ".ogwggwGGwggwgo.",
    ".ogwggwGGwggwgo.",
    ".ogwggwwwwggwgo.",
    "..oggggggggggo..",
    "..oGGGGGGGGGGoo.",
    "...ooGGGGGGoo...",
    ".....oooooo.....",
    "................",
    "................",
  ],
  trophy: [
    "................",
    ".....oooooo.....",
    "...ooccccccoo...",
    "..occwwwwwwcco..",
    "..ocwccccccwco..",
    ".ocwccwwwwccwco.",
    ".ocwccccccccwco.",
    ".occcccCCCCCCco.",
    "..occcCCCCCCco..",
    "...occCCCCCCo...",
    "....oCCCCCCo....",
    ".....ooCCoo.....",
    ".......oo.......",
    "................",
    "................",
    "................",
  ],
  heart: [
    "................",
    "..oooo....oooo..",
    ".orrrro..orrrro.",
    "orwwrrroorrrrro.",
    "orwrrrrrrrrrrrro",
    "orrrrrrrrrrrrrro",
    "orrrrrrrrrrrrrro",
    ".orrrrrrrrrrrro.",
    "..orrrrrrrrrro..",
    "...orrrrrrrro...",
    "....orrrrrro....",
    ".....oRRRRo.....",
    "......oRRo......",
    ".......oo.......",
    "................",
    "................",
  ],
  mana: [
    ".......oo.......",
    "......owwo......",
    ".....owccwo.....",
    "....owccccwo....",
    "...owccccccwo...",
    "..owwcccccccwo..",
    "..owccccccccwo..",
    "..occcccccccco..",
    "..occcwwwwccco..",
    "..occcccccccco..",
    "...oCCCCCCCCo...",
    "....oCCCCCCo....",
    ".....oooooo.....",
    "................",
    "................",
    "................",
  ],
  shield: [
    "......oooo......",
    "...ooowwwwooo...",
    "..owccccccccwo..",
    "..owccwwwwccwo..",
    "..owccwCCwccwo..",
    "..owccwCCwccwo..",
    "..owccggggccwo..",
    "..owccccccccwo..",
    "...oCCCCCCCCo...",
    "...oCCCCCCCCo...",
    "....oCCCCCCo....",
    ".....oCCCCo.....",
    "......oCCo......",
    ".......oo.......",
    "................",
    "................",
  ],
  bag: [
    ".....oooooo.....",
    "....osssssso....",
    "...ooskwwksoo...",
    "..osssssssssso..",
    "..oswwwwwwwwso..",
    ".osssssssssssso.",
    ".ossssoSSosssso.",
    ".ossssoggosssso.",
    ".ossssoGGoosssso",
    ".osssssssssssso.",
    ".oSSSSSSSSSSSSo.",
    "..oSSSSSSSSSSo..",
    "...oooooooooo...",
    "................",
    "................",
    "................",
  ],
  log: [
    "..oooooooooooo..",
    ".okwwwwwwwwwwko.",
    ".okwsssssssswko.",
    ".okwSwwwwwSwko..",
    ".okwsssssssswko.",
    ".okwSwwwwwSwko..",
    ".okwsssssssswko.",
    ".okwSwwwSSSwko..",
    ".okwsssssssswko.",
    ".okwwwwwwwwwwko.",
    ".oSSSSSSSSSSSSo.",
    "..oooooooooooo..",
    "................",
    "................",
    "................",
    "................",
  ],
  crown: [
    "................",
    ".......oo.......",
    "..oo..oggo..oo..",
    ".oggo.oggo.oggo.",
    ".ogggogggoggggo.",
    ".ogwggggggggwgo.",
    ".oggrggccggrggo.",
    ".oggggggggggggo.",
    ".oGGGGGGGGGGGGo.",
    ".oggggggggggggo.",
    "..oooooooooooo..",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  chain_lock: [
    ".....oooooo.....",
    "....oswwwwso....",
    "...osS....Sso...",
    "...osS....Sso...",
    "..oooooooooooo..",
    ".oggggggggggggo.",
    ".ogwwwwwwwwwwgo.",
    ".ogggooGGooGGgo.",
    ".ogggooGGooGGgo.",
    ".oggggooGGGGGgo.",
    ".ogGGGGGGGGGGgo.",
    "..oooooooooooo..",
    "................",
    "................",
    "................",
    "................",
  ],
};

async function main() {
  await mkdir(guiDir, { recursive: true });
  await mkdir(hudDir, { recursive: true });

  await writeFile(path.join(guiDir, "panel-cream.svg"), renderPx(PANEL_GRID, PAL_CREAM));
  await writeFile(path.join(guiDir, "panel-bronze.svg"), renderPx(PANEL_GRID, PAL_BRONZE));
  await writeFile(path.join(guiDir, "panel-crimson.svg"), renderPx(PANEL_GRID, PAL_CRIMSON));
  await writeFile(path.join(guiDir, "card-cream.svg"), renderPx(CARD_GRID, PAL_CREAM));
  await writeFile(path.join(guiDir, "card-warm.svg"), renderPx(CARD_GRID, PAL_DARK_PARCHMENT));
  await writeFile(path.join(guiDir, "card-bronze.svg"), renderPx(CARD_GRID, PAL_BRONZE));
  await writeFile(path.join(guiDir, "card-gold.svg"), renderPx(CARD_GRID, PAL_GOLD));
  await writeFile(path.join(guiDir, "card-crimson.svg"), renderPx(CARD_GRID, PAL_CRIMSON));
  await writeFile(path.join(guiDir, "card-cyan.svg"), renderPx(CARD_GRID, PAL_CYAN));
  await writeFile(path.join(guiDir, "bar-track.svg"), renderPx(BAR_TRACK_GRID, PAL_CREAM));
  await writeFile(path.join(guiDir, "shelf-btn.svg"), renderPx(SHELF_GRID, PAL_BRONZE));

  for (const [name, grid] of Object.entries(HUD_SPRITES)) {
    await writeFile(path.join(hudDir, `${name}.svg`), renderPx(grid, WARM_HUD_PAL));
  }

  console.log("Generated 11 true 9-slice Cozy Parchment/Bronze Pixel GUI frames + 14 warm-outlined HUD icons");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

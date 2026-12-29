import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "public", "icons", "modes");

function gridSvg(rows, pal) {
  const h = rows.length;
  const w = rows[0].length;
  const byColor = new Map();
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      const ch = rows[y][x];
      if (ch === "." || !pal[ch]) {
        x++;
        continue;
      }
      let end = x + 1;
      while (end < w && rows[y][end] === ch) end++;
      const color = pal[ch];
      const seg = `M${x} ${y}h${end - x}v1H${x}z`;
      byColor.set(color, (byColor.get(color) || "") + seg);
      x = end;
    }
  }
  const paths = [...byColor.entries()]
    .map(([fill, d]) => `<path fill="${fill}" d="${d}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${paths}</svg>`;
}

const O = "#482b24"; // Espresso pixel outline matching Simple Pixel GUI #1

const modes = {
  // m0: Adventure — Folded Cozy Pixel Map (directly inspired by Simple Pixel GUI #1 map icon!)
  m0: gridSvg(
    [
      "................",
      "..oooo.oooo.oo..",
      ".oGGGGooBBGoGGoo",
      ".oGLLGoBBBGoGLGo",
      ".oGGGGooBBGoGGGo",
      ".oGggGoBbbGoGggo",
      ".oGggGooBBGoGggo",
      ".oGGYGGooBGoGGGo",
      ".oGYYYYGoBBoGggo",
      ".oGGYGGooBBoGGGo",
      ".oGggGooBBBooGgo",
      ".oGGGGooBBGooGGo",
      ".oGggGoBBBGoGggo",
      ".ooGGooBBGooGGoo",
      "...ooo.oooo.oo..",
      "................",
    ],
    {
      o: O,
      G: "#58b848",
      L: "#a8ed72",
      g: "#317a34",
      B: "#3ea4f2",
      b: "#9be4ff",
      Y: "#f4d593",
    },
  ),
  // m1: Endless — Glowing Golden Infinity Amulet
  m1: gridSvg(
    [
      "................",
      "................",
      "................",
      "..oooo....oooo..",
      ".oYYYYo..oYYYYo.",
      "oYYLLYYooYYLLYYo",
      "oYLooLYYYYLooLYo",
      "oYooooYYYYooooYo",
      "oYooooGYYGooooYo",
      "oYGooGYYYYGooGYo",
      "oGGGGGGooGGGGGG.",
      ".oGGGGooooGGGGo.",
      "..oooo....oooo..",
      "................",
      "................",
      "................",
    ],
    {
      o: O,
      L: "#fff8c4",
      Y: "#ffd447",
      G: "#c9741c",
    },
  ),
  // m2: Short Run — Burnished Bronze & Sky-Sand Pixel Hourglass
  m2: gridSvg(
    [
      "................",
      "..oooooooooooo..",
      ".oBBBBBBBBBBBBo.",
      "..ooCCCCCCCCoo..",
      "...oCLLLLLLCo...",
      "...oCLLSSLLCo...",
      "....oCSSSSCo....",
      ".....oCSSCo.....",
      ".....oCSSCo.....",
      "....oCLLSSCo....",
      "...oCLLSSSSCo...",
      "...oCSSSSSSCo...",
      "..ooCCCCCCCCoo..",
      ".oBBBBBBBBBBBBo.",
      "..oooooooooooo..",
      "................",
    ],
    {
      o: O,
      B: "#d6a080",
      C: "#9e634c",
      L: "#e6f6ff",
      S: "#ffd447",
    },
  ),
  // m3: Boss Rush — Royal Golden Crown with Ruby Gem
  m3: gridSvg(
    [
      "................",
      ".......oo.......",
      "......oLLo......",
      ".oo...oYYo...oo.",
      "oLLo.oYYYYo.oLLo",
      "oYYo.oYRRXo.oYYo",
      "oYYYoYYYYYYoYYYo",
      "oYYYYYYRRYYYYYYo",
      "oYLYYYYYYYYYYLYo",
      "oYYGGGGGGGGGGYYo",
      ".oGGGGGGGGGGGGo.",
      ".oYLYYGRRGYYLYo.",
      ".oGGGGGGGGGGGGo.",
      "..oooooooooooo..",
      "................",
      "................",
    ],
    {
      o: O,
      L: "#fff7c2",
      Y: "#ffd447",
      G: "#b86b18",
      R: "#ff4f5e",
      X: "#b81d30",
    },
  ),
  // m4: Daily — Cozy Red Pixel Clock (directly inspired by Simple Pixel GUI #1 red clock!)
  m4: gridSvg(
    [
      "................",
      "..ooo......ooo..",
      ".oRRRo....oRRRo.",
      ".oRRooooooooRRo.",
      "..ooRRRRRRRRoo..",
      ".oRRWWWWWWWWWRo.",
      ".oRWWWWWooWWWWRo",
      ".oRWWWWWooWWWWRo",
      ".oRWWWWWoooWWWRo",
      ".oRWWWWWWoooWWRo",
      ".oRWWWWWWWWWWWRo",
      ".oRRWWWWWWWWWRo.",
      "..ooRRRRRRRRoo..",
      "..oDRo....oDRo..",
      "..ooo......ooo..",
      "................",
    ],
    {
      o: O,
      R: "#e0463c",
      D: "#992122",
      W: "#fef6e8",
    },
  ),
  // m5: Nightmare — Crimson-Eyed Bone Skull Emblem
  m5: gridSvg(
    [
      "................",
      "....oooooooo....",
      "..ooWWWWWWWWoo..",
      ".oWWLLLLLLLLWWo.",
      ".oWLLWWWWWWLLWo.",
      "oWWLWWWWWWWWLWWo",
      "oWWooRWWWWooRWWo",
      "oWWoRRWWWWoRRWWo",
      "oWWoooWWWWoooWWo",
      ".oWWWWWooWWWWWo.",
      ".oSSWWWWWWWWSSo.",
      "..ooSWWWWWWS oo.".replace(" ", ""),
      "...oSWoWWoWSo...",
      "...oSSoSSoSSo...",
      "....oooooooo....",
      "................",
    ],
    {
      o: O,
      L: "#fffcf5",
      W: "#f5e3cc",
      S: "#c79e83",
      R: "#ff334b",
    },
  ),
};

for (const [name, svg] of Object.entries(modes)) {
  fs.writeFileSync(path.join(dir, `${name}.svg`), svg);
}
console.log("Generated 6 warm espresso-outlined pixel mode icons in public/icons/modes/");

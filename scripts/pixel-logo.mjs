// Custom stepped lettering. Draw the extrusion, outline, bands and highlights separately.
import { writeFileSync } from "node:fs";
const glyphs = {
  S: ["011111", "110000", "110000", "011110", "000011", "000011", "111110"],
  L: ["11000", "11000", "11000", "11000", "11000", "11000", "11111"],
  I: ["1111", "0110", "0110", "0110", "0110", "0110", "1111"],
  M: ["1100011", "1110111", "1111111", "1101011", "1100011", "1100011", "1100011"],
  E: ["11111", "11000", "11000", "11110", "11000", "11000", "11111"],
  A: ["011110", "110011", "110011", "111111", "110011", "110011", "110011"],
  T: ["111111", "001100", "001100", "001100", "001100", "001100", "001100"],
  R: ["111110", "110011", "110011", "111110", "111100", "110110", "110011"],
};
let x = 20,
  tiles = [];
for (const letter of "SLIME EATER") {
  if (letter === " ") {
    x += 4;
    continue;
  }
  let g = glyphs[letter];
  g.forEach((s, y) =>
    [...s].forEach((v, i) => {
      if (v === "1") tiles.push([x + i * 2, 4 + y * 2, x < 82]);
    }),
  );
  x += 2 * g[0].length + 2;
}
const inks = [
  "#fffbd0",
  "#bcff69",
  "#5cf672",
  "#18d986",
  "#028ea1",
  "#133974",
  "#0b142b",
  "#ffe991",
  "#ffca49",
  "#ff9631",
  "#e3572f",
  "#962d48",
];
let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x + ' 25" shape-rendering="crispEdges">';
for (let pass = 0; pass < 5; pass++) {
  const bands = inks.map(() => "");
  for (const [a, b, s] of tiles) {
    const i =
      pass === 0
        ? 6
        : pass === 1
          ? s
            ? 5
            : 11
          : pass === 2
            ? 6
            : pass === 3
              ? s
                ? 4
                : 10
              : b === 4
                ? 0
                : (s ? 1 : 7) + (b > 8 ? 1 : 0) + (b > 12 ? 1 : 0);
    const pad = [2, 1, 2, 0, 0][pass],
      w = 2 + 2 * pad;
    bands[i] +=
      "M" + (a - pad) + " " + (b - pad + [4, 4, 0, 2, 0][pass]) + "h" + w + "v" + w + "h-" + w + "z";
  }
  for (const [i, d] of bands.entries()) if (d) svg += '<path fill="' + inks[i] + '" d="' + d + '"/>';
}
svg +=
  '<path fill="#0b142b" d="M0 12H2V8H5V6H8V4H6V0H11V3H14V1H18V6H15V8H17V11H19V20H17V22H2V20H0Z"/><path fill="#66ff91" d="M2 13H4V9H7V8H13V10H15V13H17V19H2Z"/><path fill="#13b9a1" d="M2 16H5V18H14V16H17V20H2Z"/><path fill="#92f145" d="M8 2h2v3H8zM11 5h4V3h2v3h-6z"/><path fill="#12112c" d="M6 12h2v4H6zM12 12h2v4H12zM9 16h2v1H9z"/><path fill="#fff8d6" d="M4 11h2v2H4zM6 9h3v2H6zM81 1h1v2h2v1h-2v2h-1V4h-2V3h2Z"/></svg>';
writeFileSync("public/arcade.svg", svg);

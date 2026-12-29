import { mkdir, writeFile } from "node:fs/promises";
import { colors } from "../app/quest.ts";
const symbols = [
  "M32 12C39 25 52 29 45 45Q32 56 19 45Q13 33 25 24L24 34Q32 27 32 12ZM32 31Q23 42 32 46Q41 42 32 31Z",
  "M32 12V52M15 22L49 42M15 42L49 22M26 17L32 23L38 17M26 47L32 41L38 47M16 29L24 27L22 19M48 29L40 27L42 19M16 35L24 37L22 45M48 35L40 37L42 45",
  "M36 12L17 35H29L25 52L48 26H34Z",
  "M25 15H39M28 15V27L16 44Q15 49 21 49H43Q49 49 47 44L36 27V15M23 35H41M30 42H31",
  "M32 12Q15 33 18 41C23 55 43 54 46 40Q48 32 32 12ZM24 35Q22 41 29 44",
  "M32 14L48 20Q49 43 32 51Q15 43 16 20ZM32 21V42L41 25Z",
  "M16 15L29 27L23 33L13 22ZM48 15L35 27L41 33L51 22ZM24 43L43 24M40 43L21 24M16 34L27 45M37 45L48 34",
  "M16 47Q28 32 40 25M22 41Q9 23 47 16Q50 52 22 41ZM32 34V26M30 36L39 37",
  "M23 36Q32 24 41 36C54 51 33 46 32 46C18 51 14 45 23 36ZM16 29L18 32M26 20L27 24M38 20L37 24M48 29L46 32",
  "M36 14C9 12 7 53 36 50Q47 48 51 38C30 47 20 22 36 14ZM43 19V31M37 25H49",
  "M32 11L37 26L52 32L37 38L32 53L27 38L12 32L27 26ZM19 15V23M15 19H23",
  "M22 14C22 34 42 30 42 50M42 14C42 34 22 30 22 50M23 18H41M26 25H38M26 39H38M23 46H41",
  "M15 38Q13 19 31 16Q50 19 49 38Q48 48 32 48Q16 48 15 38ZM25 29V32M39 29V32M27 38Q32 43 37 38",
  "M13 25L22 16H42L51 25L32 49ZM13 25H51M32 16L25 25L32 49L39 25Z",
  "M14 19L24 29L32 14L40 29L50 19L45 42H19ZM21 48H43",
  "M22 15H42V25Q42 36 32 37Q22 36 22 25ZM22 20H14Q14 31 24 31M42 20H50Q50 31 40 31M32 37V46M23 47H41",
  "M11 44L26 20L36 35L43 26L54 44ZM26 20V11L38 15L26 18",
  "M46 18L37 37L18 46L27 27ZM32 14V10M14 32H10M32 50V54M50 32H54M31 32H33",
  "M13 29L32 14L51 29ZM18 34V43M28 34V43M37 34V43M46 34V43M14 48H50",
  "M32 32C4 0 4 64 32 32C60 0 60 64 32 32Z",
  "M14 16L26 28M14 24L22 32L30 24L22 16M26 28L46 48M18 48L45 21M44 32L50 15L35 27Z",
  "M13 40L25 28L32 35L49 18M36 18H49V31M15 48H49",
  "M15 42L44 13L50 14L49 21L21 49ZM16 31L33 48",
  "M19 32H45M32 19V45",
  "M16 24L32 15L48 24L32 33ZM16 32L32 41L48 32M16 40L32 49L48 40",
  "M14 33Q16 16 33 16Q47 17 49 33L39 24M49 33L53 20M50 37Q41 55 22 46L15 38M15 38L15 49M15 38L26 37",
];
for (const type of ["achievement", "mastery"]) {
  const ach = type === "achievement",
    folder = "public/icons/" + type;
  await mkdir(folder, { recursive: true });
  for (const [i, glyph] of (ach
    ? [12, 13, 14, 15, 16, 17, 11, 18, 19, 20, 21]
    : [...colors.keys(), 22, 5, 2, 23, 10, 24, 25]
  ).entries()) {
    const c = colors[ach ? [7, 2, 9, 0, 1, 5, 11, 2, 8, 4, 6][i] : i % 12];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 104" width="96" height="104"><defs><linearGradient id="rim" x2=".25" y2="1"><stop stop-color="#fffbd3"/><stop offset=".36" stop-color="#ffc75f"/><stop offset=".62" stop-color="#ac5727"/><stop offset="1" stop-color="#ffe594"/></linearGradient><radialGradient id="g" cy=".2" r=".85"><stop stop-color="${c}"/><stop offset=".6" stop-color="#143547"/><stop offset="1" stop-color="#061224"/></radialGradient></defs>
${ach ? `<path d="M25 56L14 99L34 90L43 101L51 62L55 101L67 90L83 99L69 54Z" fill="${c}" stroke="#162638" stroke-width="4"/>` : ""}
<g transform="translate(48 ${ach ? 43 : 52})"><path d="${ach ? "M0 -42L39 -26L36 12L23 31L0 43L-23 31L-36 12L-39 -26Z" : "M0 -47L35 -33L46 0L35 33L0 47L-35 33L-46 0L-35 -33Z"}" fill="url(#rim)" stroke="#10182b" stroke-width="3"/><circle r="34" fill="url(#g)" stroke="#422648" stroke-width="3"/><circle r="31" stroke="${c}" stroke-dasharray="1.8 4.7" stroke-width="2" fill="none"/>
<path d="M-6 -35L0 -42L6 -35L0 -30Z" fill="${c}" stroke="#753e21"/>
<g transform="translate(-32 -32)" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${symbols[glyph]}" stroke="#04172c" stroke-width="8"/><path d="${symbols[glyph]}" stroke="${c}" stroke-width="4.8"/><path d="${symbols[glyph]}" transform="translate(0 -1)" stroke="#fff8cc" stroke-width="1.8"/></g>
<path fill="#fff6bb" d="M-30 -29L-28 -23L-22 -21L-28 -19L-30 -12L-32 -19L-39 -21L-32 -23Z"/></g></svg>`;
    await writeFile(folder + "/" + i + ".svg", svg);
  }
}

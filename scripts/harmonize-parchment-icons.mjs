// Harmonize all Pixel Art SVG icons in public/icons/ with the Cozy Parchment & Espresso GUI palette
// Replaces harsh cold-black pixel outlines (#0a0e18 / #070b14) with warm espresso (#482b24)
// and warms dark rim shadow corners so all 350+ icons sit naturally on warm cream parchment!
// Run: node scripts/harmonize-parchment-icons.mjs
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const iconsRoot = path.resolve(__dirname, "../public/icons");

const COLOR_MAP = [
  [/#0a0e18/gi, "#482b24"],
  [/#070b14/gi, "#482b24"],
  [/#0b1124/gi, "#452722"],
  [/#091628/gi, "#2c2a3a"],
  [/#0a1326/gi, "#2e2836"],
  [/#0a0f26/gi, "#2d2638"],
  [/#140922/gi, "#382130"],
  [/#110922/gi, "#342030"],
  [/#180b1f/gi, "#3d222e"],
  [/#081b18/gi, "#253328"],
  [/#0a1912/gi, "#273322"],
  [/#1a130b/gi, "#3d291c"],
  [/#1c0c13/gi, "#3e221f"],
  [/#1b0913/gi, "#3d1f21"],
  [/#1c0a0e/gi, "#3d1f1d"],
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  let updated = 0;
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "hud") continue; // already freshly crafted in warm espresso palette
      updated += await walk(full);
    } else if (e.name.endsWith(".svg")) {
      const src = await readFile(full, "utf8");
      let out = src;
      for (const [re, rep] of COLOR_MAP) out = out.replace(re, rep);
      if (out !== src) {
        await writeFile(full, out, "utf8");
        updated++;
      }
    }
  }
  return updated;
}

const total = await walk(iconsRoot);
console.log(`Harmonized ${total} Pixel Art SVG icons to Cozy Parchment & Espresso palette`);

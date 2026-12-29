// Bundle the small, frequently reused wardrobe and mastery sprites as SVG paths.
// Re-run after changing the source art. No SVG markup is injected into the DOM.
import { readFileSync, writeFileSync } from "node:fs";
const art = {};
for (const [group, prefix, start, end] of [
  ["crest", "legacy34/crest", 0, 12],
  ["gift", "icons/legacy/gift", 1, 8],
  ["scarf", "icons/style/", 0, 5],
]) {
  for (let i = start; i < end; i++) {
    const file = new URL("../public/" + prefix + i + ".svg", import.meta.url);
    const svg = readFileSync(file, "utf8");
    const paths = Array.from(svg.matchAll(/<path fill="(#[0-9a-f]+)" d="([^"]+)"\s*\/>/gi), (m) => [
      m[1],
      m[2],
    ]);
    if (
      !svg.includes('viewBox="0 0 24 24"') ||
      !paths.length ||
      paths.length !== svg.split("<path").length - 1
    )
      throw new Error("Unexpected art format " + file);
    art[group + i] = paths;
  }
}
const rows = Object.entries(art).map(([id, p]) => "  " + id + ": " + JSON.stringify(p) + ",");
writeFileSync(
  new URL("../app/pixel381.ts", import.meta.url),
  "// Generated from public SVGs by node scripts/pixel381.mjs\nexport const pixels: Record<string, [string, string][]> = {\n" +
    rows.join("\n") +
    "\n};\n",
);

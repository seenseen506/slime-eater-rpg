import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { hudIcon } from "../app/ux.ts";

const app = (name) => readFileSync(new URL("../app/" + name, import.meta.url), "utf8");
const root = new URL("../public/atlas40/", import.meta.url);
test("V40.1 · menu, reward and HUD pixel art is local, referenced and scalable", () => {
  const source = app("page.tsx") + app("academy.tsx") + app("ux.ts");
  const assets = readdirSync(root).filter((f) => f.endsWith(".svg"));
  assert.ok(assets.length >= 14);
  assert.equal(hudIcon("heart"), "/atlas40/heart.svg");
  for (const file of assets) {
    assert.ok(source.includes("/atlas40/" + file), file);
    const svg = readFileSync(new URL(file, root), "utf8");
    assert.match(svg, /viewBox="0 0 [1-9]\d* [1-9]\d*"/, file);
    assert.match(svg, /shape-rendering="crispEdges"/, file);
    assert.doesNotMatch(svg, /<(?:script|foreignObject)\b|href="(?!#)/i, file);
    for (const [, id] of svg.matchAll(/href="#([^"]+)"/g)) assert.ok(svg.includes('id="' + id + '"'), id);
  }
});

function light(hex) {
  const rgb = hex
    .match(/[\da-f]{2}/gi)
    .map((pair) => parseInt(pair, 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
test("V40.1 · journal palette has at least 4.5:1 text contrast on paper, jade and the action color", () => {
  const css = app("atlas40.css");
  const colors = Object.fromEntries(
    [...css.matchAll(/--(\w+):\s*(#[0-9a-f]{6});/gi)].map(([, key, value]) => [key, light(value)]),
  );
  for (const [bright, dark] of [
    ["paper38", "ink38"],
    ["paper38", "pine38"],
    ["sun38", "ink38"],
    ["mint38", "night40"],
    ["frost40", "jade40"],
  ]) {
    assert.ok((colors[bright] + 0.05) / (colors[dark] + 0.05) >= 4.5, bright + " on " + dark);
  }
});

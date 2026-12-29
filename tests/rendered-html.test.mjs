import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

test("renders the playable game home without development preview metadata", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.match(html, /<title>Slime Eater RPG/);
  assert.doesNotMatch(html, /กิลด์/);
  assert.match(html, /เลือกเซฟ/);
  assert.match(html, /SLIME EATER · 1\.0 BETA · V42\.2/);
  for (let i = 0; i < 24; i++)
    assert.ok(existsSync(new URL("../public/v9/f" + i + ".webp", import.meta.url)));
  const previews = [...html.matchAll(/<link[^>]*href="(\/v9\/f\d+\.webp)"/g)];
  assert.ok(previews.length <= 1, "the title uses at most one evolution preview");
  for (const [, file] of previews) assert.ok(html.includes('src="' + file + '"'), "unused preload " + file);
  for (const image of ["brand", "grove", "journal", "save"]) assert.ok(html.includes("/atlas40/" + image + ".svg"));
  assert.match(html, /เซฟ 1/);
  assert.match(html, /เซฟ 2/);
  assert.match(html, /ปลดล็อกครบทุกอย่าง/);
});

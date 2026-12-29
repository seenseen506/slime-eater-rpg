import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { attachInterface, battleFrame, tipPosition, nextFocus, padAction } from "../app/interface38.ts";
import * as Q from "../app/quest.ts";

const screens = [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1280, 720],
  [1280, 800],
  [1920, 1080],
];
const css = fs.readFileSync(new URL("../app/interface38.css", import.meta.url), "utf8");

test("V38 · combat row budget and hit targets at six viewport sizes across all paths", () => {
  assert.equal(Q.titles.length, 12);
  for (const [w, h] of screens)
    for (const path of Q.titles.keys()) {
      const f = battleFrame(w, h, path);
      const inner = f.stacked ? Math.min(0.96 * w, 630) : Math.min(0.42 * w, 642);
      const skillWidth = (inner - f.gap) / 2;
      const basicWidth = f.stacked ? (skillWidth - f.gap) / 2 : skillWidth;
      assert.ok(basicWidth >= 44);
      assert.ok(f.deck >= (f.stacked ? 92 + 48 + 4 + 3 : 44 + 94 + 44 + 12));
      assert.equal(f.header + f.instrument + 44 * 2 + f.gap * 3 + f.deck, f.panel);
      assert.ok(f.stacked ? h - f.panel >= 340 : f.panel + 80 <= h);
      assert.ok((inner - 12 - 4 * (Q.actions[path].length - 1)) / Q.actions[path].length >= 44);
      if (path === 10) {
        const art = w <= 520 ? Math.min(90, Math.max(44, inner - 12 - 280)) : 1.5 * f.gauge;
        assert.ok(inner - 12 - 6 - art >= 6 * 44 + 5 * 2);
        assert.ok(f.gauge >= 90);
      }
      assert.match(css, new RegExp('\\[data-path="' + path + '"\\]'));
    }
  assert.match(css, /min-height: 44px/);
  assert.match(css, /scale: none/);
});
test("V38 · Thai tooltip bounds include visual viewport offsets", () => {
  for (const [w, h] of screens) {
    for (const left of [0, w / 2, w - 44])
      for (const top of [0, h / 2, h - 44]) {
        const anchor = { left: left + 13, top: top + 24, width: 44, height: 44 };
        const tip = tipPosition(anchor, 330, 140, { left: 13, top: 24, width: w, height: h });
        assert.ok(tip.left >= 21 && tip.left + 330 <= w + 5);
        assert.ok(tip.top >= 32 && tip.top + 140 <= h + 16);
        assert.ok(tip.top > anchor.top + 44 || tip.top + 140 < anchor.top);
      }
  }
});
test("V38 · keyboard spatial focus and controller mappings", () => {
  const boxes = [
    { left: 5, top: 10, width: 140, height: 44 },
    { left: 149, top: 10, width: 140, height: 44 },
    { left: 5, top: 59, width: 140, height: 44 },
    { left: 149, top: 59, width: 140, height: 44 },
  ];
  assert.equal(nextFocus([], 0, "up"), -1);
  assert.equal(nextFocus(boxes, -1, "left"), 0);
  for (const [i, dir, j] of [
    [0, "right", 1],
    [1, "down", 3],
    [2, "right", 3],
    [3, "up", 1],
    [1, "left", 0],
    [0, "left", 0],
  ])
    assert.equal(nextFocus(boxes, i, dir), j);
  for (const [idx, action] of [
    [0, "select"],
    [1, "back"],
    [3, "info"],
    [4, "prev"],
    [5, "next"],
    [9, "pause"],
    [12, "up"],
    [13, "down"],
    [14, "left"],
    [15, "right"],
  ]) {
    assert.equal(padAction({ buttons: { [idx]: { pressed: true } }, axes: [] }), action);
  }
  for (const [axes, expected] of [
    [[0, 0], null],
    [[0.23, -0.4], null],
    [[-1, 0], "left"],
    [[0, 1], "down"],
  ])
    assert.equal(padAction({ buttons: [], axes }), expected);
});
test("V38 · main palette text pairings meet WCAG AA normal text contrast", () => {
  const colors = Object.fromEntries(
    [...css.matchAll(/--(\w+)38:\s*(#[0-9a-f]{6});/g)].map(([, name, hex]) => [name, hex]),
  );
  function lum(name) {
    const hex = colors[name] ?? name;
    const c = hex
      .substring(1)
      .match(/../g)
      .map((v) => Number.parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
  }
  for (const [ink, surface] of [
    ["ink", "paper"],
    ["ink", "vellum"],
    ["ink", "sun"],
    ["muted", "paper"],
    ["muted", "vellum"],
    ["paper", "pine"],
    ["paper", "deep"],
    ["mint", "pine"],
    ["sun", "deep"],
    ["sun", "pine"],
    ["#872324", "#dfd4bb"],
    ["#123d45", "paper"],
    ["#c8d2cc", "#102926"],
    ["#ebebd3", "#273c38"],
    ["#175046", "paper"],
    ["#27715c", "paper"],
    ["#75439c", "paper"],
    ["#754213", "paper"],
  ]) {
    const x = lum(ink),
      y = lum(surface);
    const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    assert.ok(ratio >= 4.5, ink + " on " + surface + " = " + ratio);
  }
});

test("V38 · touch hold survives focus transfer, suppresses activation and cancels on drag", () => {
  const saved = new Map();
  const mock = (key, value) => {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { configurable: true, value });
  };
  let tip, remove;
  const listeners = new Map();
  const timers = new Map();
  let id = 0;
  class Button {
    dataset = { tip: "ลองค้าง" };
    attrs = new Map([["aria-describedby", "original"]]);
    isConnected = true;
    closest(selector) {
      return selector.includes("[data-tip]") ? this : null;
    }
    getAttribute(key) {
      return this.attrs.get(key);
    }
    setAttribute(key, value) {
      this.attrs.set(key, value);
    }
    contains(node) {
      return node === this;
    }
    getBoundingClientRect() {
      return { left: 10, top: 120, width: 100, height: 44 };
    }
  }
  const el = new Button();
  const down = () =>
    listeners.get("pointerdown")({ target: el, pointerType: "touch", clientX: 30, clientY: 22 });
  const run = () => {
    for (const fn of [...timers.values()]) fn();
    timers.clear();
  };
  try {
    mock("HTMLElement", Button);
    mock("document", {
      createElement: () => ({
        setAttribute() {},
        style: {},
        remove() {
          tip = null;
        },
        offsetWidth: 150,
        offsetHeight: 40,
      }),
      addEventListener(name, handler) {
        listeners.set(name, handler);
      },
      querySelector(selector) {
        return selector === "main.quest" ? el : null;
      },
      hidden: true,
      body: {
        appendChild(node) {
          tip = node;
        },
      },
    });
    mock("window", {
      visualViewport: { offsetTop: 0, offsetLeft: 0, width: 360, height: 800 },
      addEventListener() {},
      setTimeout(fn) {
        timers.set(++id, fn);
        return id;
      },
    });
    mock("clearTimeout", (key) => timers.delete(key));
    mock("cancelAnimationFrame", () => {});
    remove = attachInterface();
    down();
    listeners.get("focusout")();
    run();
    assert.equal(tip.textContent, "ลองค้าง");
    assert.equal(el.getAttribute("aria-describedby"), "original guide38");
    listeners.get("pointerup")();
    let stopped = false;
    listeners.get("click")({
      target: el,
      detail: 1,
      stopImmediatePropagation() {
        stopped = true;
      },
      preventDefault() {},
    });
    assert.ok(stopped);
    down();
    listeners.get("pointermove")({ pointerType: "touch", clientX: 30, clientY: 37 });
    run();
    assert.equal(tip, null);
    assert.equal(el.getAttribute("aria-describedby"), "original");
    listeners.get("pointercancel")();
    down();
    listeners.get("pointerup")();
    run();
    assert.equal(tip, null);
  } finally {
    remove?.();
    for (const [key, d] of saved)
      if (d) Object.defineProperty(globalThis, key, d);
      else delete globalThis[key];
  }
});

test("V38.1 · every bundled sprite matches its original artwork", async () => {
  const { pixels } = await import("../app/pixel381.ts");
  const groups = { crest: "legacy34/crest", scarf: "icons/style/", gift: "icons/legacy/gift" };
  assert.equal(Object.keys(pixels).length, 24);
  for (const [id, paths] of Object.entries(pixels)) {
    const [, group, index] = /^(crest|scarf|gift)(\d+)$/.exec(id);
    const svg = fs.readFileSync(new URL("../public/" + groups[group] + index + ".svg", import.meta.url), "utf8");
    const source = [...svg.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].map(([, fill, d]) => [fill, d]);
    assert.ok(source.length > 0);
    assert.deepEqual(paths, source, id + " changed, run node scripts/pixel381.mjs");
  }
});

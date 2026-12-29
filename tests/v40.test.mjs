import test from "node:test";
import assert from "node:assert/strict";
import * as Q from "../app/quest.ts";
import { openDialog, tipPosition, dismissDialog } from "../app/interface38.ts";
import { translator } from "../app/i18n.ts";

test("V40 · Escape/cancel releases the modal and returns focus to the original launcher", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "document");
  try {
    for (const kind of ["onKeyDownCapture", "onCancel"]) {
      const sequence = [];
      const owner = {
        isConnected: true,
        focus() {
          sequence.push("focus");
        },
      };
      Object.defineProperty(globalThis, "document", { configurable: true, value: { activeElement: owner } });
      const close = openDialog({
        showModal() {
          document.activeElement = {};
          sequence.push("open");
        },
        close() {
          sequence.push("close");
        },
      });
      const actions = dismissDialog(close);
      actions.onKeyDownCapture({ key: "a" });
      actions[kind]({
        key: "Escape",
        preventDefault() {
          sequence.push("prevent");
        },
        stopPropagation() {
          sequence.push("stop");
        },
      });
      assert.deepEqual(sequence, ["open", "prevent", "stop", "close", "focus"]);
    }
  } finally {
    if (previous) Object.defineProperty(globalThis, "document", previous);
    else delete globalThis.document;
  }
});
test("V40 · Origin Tree rightmost tip flips or clears the canopy inside the modal", () => {
  for (const [w, h] of [
    [1280, 800],
    [1280, 720],
    [390, 844],
    [320, 568],
  ]) {
    const width = Math.min(w * 0.92, 620);
    const frame = { left: (w - width) / 2, top: 0.08 * h, width, height: 0.84 * h };
    const node = { left: frame.left + width - 110, top: frame.top + 135, width: 88, height: 60 };
    const tree = { left: frame.left + 10, top: node.top, width: width - 20, height: 290 };
    const tw = Math.min(330, width - 16);
    const pos = tipPosition(node, tw, 95, frame, tree);
    assert.ok(tw >= 224 && pos.left >= frame.left + 8 && pos.left + tw <= frame.left + width - 7.9);
    assert.ok(pos.top >= tree.top && pos.top + 95 <= frame.top + frame.height - 8);
    if (w === 1280) assert.ok(pos.left + tw < node.left);
    if (w === 390) assert.ok(pos.top >= tree.top + tree.height);
  }
});
test("V40 · tutorial can reject a mistimed action and resolve all three reward options", () => {
  for (const choice of [0, 1, 2]) {
    const r = Q.firstAdventure();
    const start = structuredClone(r);
    assert.equal(Q.lessonStep(r, -1), false);
    assert.deepEqual(r, start);
    assert.equal(Q.firstHint(r), "charge");
    for (const action of [-2, -1, -4, choice]) assert.equal(Q.lessonStep(r, action), true);
    assert.equal(r.screen, "map");
    assert.equal(r.score, 0);
    assert.equal(r.floor, 2);
    assert.equal(r.eaten, 1);
    assert.equal(Q.firstAdventure().hp, start.hp);
  }
});
test("V40 · all twelve suggested builds, DNA and enemy tiers in training remain unranked", () => {
  for (const id of Q.starters) {
    const second = Q.recommendedPartner[id];
    const a = Q.practice(id, 0, 1, false, { level: 1, second, organ: 2 });
    const b = Q.practice(id, 0, 1, false, { level: 5, second, organ: 2 });
    assert.equal(Q.secondary(a), second);
    assert.ok(Q.fusionInfo(a).star);
    assert.equal(new Set(a.skills).size, 4);
    assert.ok(a.enemies[0].atk < b.enemies[0].atk && a.enemies[0].max < b.enemies[0].max);
    assert.equal(a.v.dna[2], 2);
    const p = Q.profile(),
      before = structuredClone(p);
    Q.track(p, a, null);
    assert.deepEqual(p, before);
    assert.notEqual(translator("en")(Q.titles[id]), Q.titles[id]);
  }
});
test("V40 · defeat summary uses the actual lethal response, not the initial target", () => {
  const r = Q.start(0, Q.profile(), 0, 401);
  r.hp = 1;
  r.guard = 0;
  r.enemies[0].plan = { turn: 1, type: 1 };
  Q.act(r, -1);
  assert.equal(r.screen, "loss");
  assert.match(r.defeat.cause, /ชาร์จ/);
  assert.match(r.defeat.advice, /เกราะเจล/);
});

test("V40 · Adventure pressure starts in zone two and boss intent telegraphs actual phase damage", () => {
  const r = Q.start(0, Q.profile(), 0, 401);
  r.floor = 10;
  assert.equal(Q.bossSurge(r), 0);
  assert.equal(Q.foe(r, 5, "boss").shield, 0);
  r.floor = 20;
  const first = Q.bossSurge(r);
  assert.ok(first > 0);
  r.floor = 50;
  assert.ok(Q.bossSurge(r) > first);
  const boss = Q.foe(r, 29, "boss");
  assert.ok(boss.shield > 0);
  boss.phase = 2;
  boss.plan = { turn: r.turn, type: 1 };
  const damage = Q.intent(r, boss).amount;
  assert.ok(damage > Q.intent({ ...r, ascension: 1 }, boss).amount);
  for (const mode of [1, 2, 3, 4, 5, 6]) assert.equal(Q.bossSurge({ ...r, mode }), 0);
  assert.equal(Q.bossSurge({ ...r, ascension: 5 }), 0);
});

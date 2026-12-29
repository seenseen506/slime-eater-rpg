import test from "node:test";
import assert from "node:assert/strict";
import { scores, scene39, conductor } from "../app/score39.ts";
import { createMixer, cues39, playEffect, uiEvent } from "../app/soundscape.ts";
import { practice } from "../app/quest.ts";

function engine() {
  const notes = [],
    gains = [],
    sources = [];
  function param() {
    function record(value, t) {
      assert.ok(Number.isFinite(t) && Number.isFinite(value));
      notes.push(value);
      this.value = value;
    }
    return {
      value: 0,
      cancelScheduledValues() {},
      setTargetAtTime: record,
      setValueAtTime: record,
      linearRampToValueAtTime: record,
      exponentialRampToValueAtTime: record,
    };
  }
  function node() {
    return {
      connect() {},
      disconnect() {
        this.off = true;
      },
      gain: param(),
      frequency: param(),
      Q: param(),
      threshold: param(),
      ratio: param(),
      playbackRate: param(),
      start(t = 0) {
        this.at = t;
        sources.push(this);
      },
      stop(t) {
        assert.ok(t > this.at);
        this.end = t;
      },
    };
  }
  const ctx = {
    state: "running",
    sampleRate: 24000,
    currentTime: 0,
    destination: {},
    createGain() {
      const n = node();
      gains.push(n);
      return n;
    },
    createBiquadFilter: node,
    createOscillator: node,
    createBufferSource: node,
    createDynamicsCompressor: node,
    createBuffer: (_, len) => ({ getChannelData: () => new Float32Array(len) }),
    async resume() {
      this.state = "running";
    },
    async suspend() {
      this.state = "suspended";
    },
    async close() {
      this.state = "closed";
    },
  };
  return { ctx, notes, gains, sources };
}

test("V39 · 17 original themes and each zone's three battle intensities", () => {
  assert.equal(scores.length, 17);
  assert.equal(new Set(scores.map((s) => s.line.join())).size, 17);
  assert.equal(scene39("menu").track, 0);
  assert.equal(scene39("town").track, 1);
  assert.equal(scene39("ending").track, 16);
  assert.equal(scene39("run", 5, true, { id: 60, phase: 1 }).track, 15);
  for (let z = 0; z < 6; z++) {
    assert.equal(scene39("run", z).track, z + 2);
    assert.deepEqual(scene39("run", z, true), { track: z + 2, intensity: 1 });
    for (let phase = 1; phase <= 3; phase++) {
      const fight = practice(0, z, phase, false);
      assert.deepEqual(scene39("run", z, true, fight.enemies[0]), {
        track: z + 8,
        intensity: Math.min(3, phase + 1),
      });
      assert.equal(scene39("run", z, true, { id: 39 + 4 * z, phase }).track, 14);
    }
  }
});
test("V39 · audio clock schedules all 17 scores through a loop and does not restart on phase change", () => {
  for (const [track, s] of scores.entries()) {
    assert.equal(s.line.length, 32);
    assert.equal(s.roots.length, 8);
    const { ctx, gains, sources } = engine(),
      music = conductor(ctx, ctx.destination);
    try {
      music.set({ track, intensity: 0 });
      const count = gains.length;
      music.set({ track, intensity: 3 });
      assert.equal(gains.length, count);
      const duration = (32 * 60) / s.bpm;
      music.scheduleThrough(duration + 0.24);
      assert.ok(sources.every((x) => Number.isFinite(x.end)));
      assert.ok(sources.some((x) => Math.abs(x.at - duration - 0.02) < 0.0001));
      ctx.currentTime = duration;
      music.set({ track: (track + 1) % 17, intensity: 1 });
      ctx.currentTime += 1.21;
      music.scheduleThrough();
      assert.ok(gains[0].off);
    } finally {
      music.close();
    }
  }
});
test("V39 · distinct 48 skills, 32 UI cues, 16 foe cues and six boss entrances", () => {
  const { ctx, notes } = engine();
  const sig = (name, p = 0, s = 0) => {
    notes.length = 0;
    playEffect(ctx, ctx.destination, name, p, s);
    return notes.join();
  };
  const distinct = (n, fn) => assert.equal(new Set(Array.from({ length: n }, (_, i) => fn(i))).size, n);
  distinct(48, (i) => sig("skill", Math.floor(i / 4), i % 4));
  distinct(16, (i) => sig(i < 8 ? "enemy" : "wound", i % 8));
  distinct(6, (i) => sig("boss", i));
  const ui = Object.keys(cues39);
  assert.ok(ui.length >= 30 && ui.every(uiEvent));
  distinct(ui.length, (i) => sig(ui[i]));
});
test("V39 · voice budget, repeat suppression, hidden tabs, independent channels and mute", () => {
  const { ctx, gains, sources } = engine();
  const mix = createMixer(ctx);
  const prefs = {
    audio: true,
    ambient: false,
    music: false,
    uiAudio: true,
    uiLevel: 65,
    masterLevel: 100,
    effectsLevel: 80,
  };
  mix.mix(prefs, 0);
  const events = [];
  for (let i = 0; i < 24; i++) {
    const j = gains.length;
    mix.effect("skill", Math.floor(i / 4), i % 4);
    events.push(gains[j]);
    ctx.currentTime += 0.01;
  }
  assert.equal(events.filter((e) => !e.off).length, 16);
  let n = sources.length;
  mix.effect("skill", 5, 3);
  assert.equal(sources.length, n);
  mix.mix({ ...prefs, uiAudio: false }, 0);
  mix.effect("tap");
  assert.equal(sources.length, n);
  mix.effect("crit");
  assert.ok(sources.length > n);
  mix.hide();
  n = sources.length;
  mix.effect("enemy");
  assert.equal(sources.length, n);
  mix.wake();
  mix.mix({ ...prefs, audio: false }, 0);
  mix.effect("strike");
  assert.equal(sources.length, n);
  mix.effect("tap");
  assert.ok(sources.length > n);
  mix.mix({ ...prefs, masterLevel: 0 }, 0);
  n = sources.length;
  mix.effect("coin");
  assert.equal(sources.length, n);
  mix.close();
  assert.equal(ctx.state, "closed");
});

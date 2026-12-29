// Original eight-bar phrases. Chord roots and melody are scale degrees, not semitones.
// Two contrasting four-bar sentences, with a varied answer on alternate loops.
const major = [0, 2, 4, 5, 7, 9, 11],
  minor = [0, 2, 3, 5, 7, 8, 10],
  dune = [0, 1, 4, 5, 7, 8, 10],
  frost = [0, 2, 3, 5, 7, 9, 10];
type Voice = "bell" | "flute" | "horn" | "reed" | "strings" | "choir";
function piece(
  title: string,
  key: number,
  bpm: number,
  scale: number[],
  voice: Voice,
  roots: string,
  line: string,
) {
  return {
    title,
    key,
    bpm,
    scale,
    voice,
    roots: [...roots].map(Number),
    line: [...line.replaceAll(" ", "")].map((c) => (c === "-" ? -1 : Number(c))),
  };
}
export const scores = [
  piece("หยดแรกของรุ่งเช้า", 60, 88, major, "bell", "05314230", "2-47 6-42 103- 4-12 5754 2-31 4021 0---"),
  piece("ขนมปังริมบึง", 55, 98, major, "flute", "03543140", "42-4 56-4 21-0 13-1 56-8 75-3 4241 20--"),
  piece("ทางเดินใต้ใบไม้", 60, 104, frost, "flute", "03150360", "02-4 53-2 31-3 50-- 42-7 65-3 1241 0---"),
  piece("ประกายใต้ธารน้ำแข็ง", 62, 76, minor, "bell", "05236410", "7--4 5-23 4--2 13-- 6-45 2--7 321- 0---"),
  piece("เตาหลอมใต้พิภพ", 50, 116, minor, "horn", "00630540", "00-4 2-04 63-2 31-- 07-4 55-3 41-2 0---"),
  piece("คาราวานใต้ดาว", 57, 102, dune, "reed", "01340160", "41-0 14-5 31-3 4--- 71-4 51-0 61-3 10--"),
  piece("เงาในดงหนาม", 56, 84, minor, "strings", "06251640", "0--1 62-1 43-- 5-24 1-31 6--4 21-6 0---"),
  piece("วิหารเหนือเมฆ", 53, 92, frost, "choir", "03425640", "0-24 5--7 6-41 2--- 5-78 64-2 1431 0---"),
  piece("เขากวางสะเทือนป่า", 55, 132, frost, "horn", "03560340", "0424 5357 85-4 6131 0742 5653 1421 0-40"),
  piece("คมเขี้ยวเหมันต์", 58, 126, minor, "strings", "05163540", "7471 5253 14-6 4216 3587 5425 4161 0-20"),
  piece("หัวใจหินหนืด", 50, 146, minor, "horn", "06053640", "0024 6613 0740 5532 3103 6246 4412 0-04"),
  piece("พิษในพายุทราย", 52, 138, dune, "reed", "01431060", "0141 5131 4045 3141 8175 4104 6361 0-10"),
  piece("สัญญาแห่งราตรี", 57, 124, minor, "choir", "05261430", "0247 5854 2742 6164 1358 7424 3123 0-60"),
  piece("จ้าวเวหา", 55, 142, frost, "horn", "03645240", "4074 5358 6746 4214 5875 7421 4361 0-74"),
  piece("หลังประตูต้องห้าม", 51, 128, dune, "strings", "01650140", "0171 4151 6261 5831 0407 1851 4131 0-10"),
  piece("สุริยคราสสุดท้าย", 50, 150, minor, "choir", "05260340", "0478 5753 2427 6134 7074 5835 4164 0-70"),
  piece("กลับบ้านกันเถอะ", 60, 72, major, "bell", "03514230", "2-47 8-75 4-20 1--- 57-4 2-31 4021 0---"),
];
export type Scene39 = { track: number; intensity: number };
export function scene39(
  place: "menu" | "town" | "run" | "ending",
  zone = 0,
  battle = false,
  boss?: { id: number; phase: number },
): Scene39 {
  if (place !== "run") return { track: place === "menu" ? 0 : place === "town" ? 1 : 16, intensity: 0 };
  if (battle && boss)
    return { track: boss.id === 60 ? 15 : boss.id >= 36 ? 14 : 8 + zone, intensity: boss.phase >= 2 ? 3 : 2 };
  return { track: 2 + zone, intensity: battle ? 1 : 0 };
}
const timbres: Record<Voice, [OscillatorType, number, number]> = {
  bell: ["sine", 0.006, 2.01],
  flute: ["sine", 0.055, 2],
  horn: ["triangle", 0.045, 1.005],
  reed: ["triangle", 0.022, 3],
  strings: ["triangle", 0.085, 1.008],
  choir: ["sine", 0.115, 1.498],
};
export function conductor(ctx: AudioContext, out: AudioNode) {
  type Part = { index: number; group: GainNode; step: number; next: number; power: number; release: number };
  let current: Part | undefined, timer: ReturnType<typeof setInterval> | undefined;
  const parts = new Set<Part>();
  function tick(horizon = 0.18) {
    const now = ctx.currentTime;
    for (const p of parts) {
      if (now >= p.release) {
        p.group.disconnect();
        parts.delete(p);
        continue;
      }
      const song = scores[p.index],
        beat = 60 / song.bpm;
      if (p.next < now) p.next = now + 0.012;
      while (p.next < Math.min(now + horizon, p.release)) {
        const t = p.next,
          n = p.step++,
          bar = Math.floor(n / 8) % 8,
          i = n % 8,
          root = song.roots[bar];
        p.next += beat / 2;
        const hz = (d: number) =>
          440 * 2 ** ((song.key + song.scale[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7) - 69) / 12);
        function play(
          freq: number,
          at: number,
          len: number,
          amp: number,
          type: OscillatorType = "sine",
          attack = 0.008,
          fall = false,
        ) {
          const src = ctx.createOscillator(),
            g = ctx.createGain();
          src.type = type;
          src.frequency.setValueAtTime(freq, at);
          if (fall) src.frequency.exponentialRampToValueAtTime(42, at + len * 0.78);
          g.gain.setValueAtTime(0.0001, at);
          g.gain.linearRampToValueAtTime(amp, at + Math.min(attack, len * 0.28));
          if (attack > 0.03) g.gain.linearRampToValueAtTime(amp * 0.68, at + len * 0.68);
          g.gain.exponentialRampToValueAtTime(0.0001, at + len);
          src.connect(g);
          g.connect(p.group);
          src.onended = () => {
            src.disconnect();
            g.disconnect();
          };
          src.start(at);
          src.stop(at + len + 0.01);
        }
        const lead = song.line[bar * 4 + (i >> 1)];
        if (i % 2 === 0 && lead >= 0) {
          const [type, attack, harm] = timbres[song.voice],
            duration = beat * (song.line[(bar * 4 + (i >> 1) + 1) % 32] < 0 ? 1.9 : 1.04);
          play(hz(lead), t, duration, 0.085, type, attack);
          play(hz(lead) * harm, t + 0.01, duration * 0.9, 0.024, "sine", attack);
          if (i === 6 || n % 128 >= 64) play(hz(lead) * 2, t + 0.014, beat * 0.4, 0.011, "square");
        }
        // A quiet answering bell, a brushed village guitar and a breathing choir.
        if (i % 2 === 0 && lead >= 0) {
          if (song.voice === "bell") {
            play(hz(lead) * 3.013, t, 0.17, 0.013);
            play(hz(lead), t + beat * 0.74, beat * 0.83, 0.016);
          }
          if (song.voice === "choir") {
            play(hz(lead) * 0.995, t + 0.016, beat * 1.48, 0.024, "triangle", 0.13);
            play(hz(lead) * 2.005, t + 0.032, beat * 1.29, 0.017, "sine", 0.11);
          }
        }
        if (p.index === 1 && (i === 2 || i === 5)) {
          for (const [k, d] of [0, 4, 7, 9].entries()) {
            const f = hz(root + d - 7);
            play(f, t + k * 0.014, beat * 0.95, 0.038, "triangle");
            play(f * 2.008, t + k * 0.014, 0.11, 0.012);
          }
        }
        if (i === 0) {
          for (const d of [0, 2, 4])
            play(hz(root + d - 7), t + 0.014 * d, beat * 4.3, 0.024, "triangle", 0.19);
        }
        if (i % 4 === 0) play(hz(root - 14 + (i === 4 ? 4 : 0)), t, beat * 1.88, 0.093, "triangle", 0.025);
        const arp = [0, 4, 2, 7, 4, 2, 7, 4];
        if (i % 2 || p.power > 1) play(hz(root + arp[(i + bar * 2) % 8]), t, beat * 0.72, 0.026, "triangle");
        if (p.power > 0) {
          if (i % 4 === 0 || (p.power === 3 && i === 7)) play(151, t, 0.22, 0.115, "sine", 0.003, true);
          else if (i % 4 === 2) play(278, t, 0.12, 0.034, "triangle", 0.004, true);
          if (p.power >= 2 && i % 2) play(2030, t, 0.054, 0.008, "square");
          if (p.power === 3) {
            play(hz(root + (i % 2 ? 4 : 0) - 7), t, beat * 0.46, 0.04, "sawtooth", 0.045);
            if (i === 2 || i === 6) play(182, t, 0.19, 0.081, "sine", 0.004, true);
          }
        }
      }
    }
    if (!parts.size) {
      clearInterval(timer);
      timer = undefined;
    }
  }
  function set(scene?: Scene39) {
    if (scene && current?.index === scene.track) {
      current.power = scene.intensity;
      return;
    }
    const now = ctx.currentTime;
    if (current) {
      const g = current.group.gain;
      if (g.cancelAndHoldAtTime) g.cancelAndHoldAtTime(now);
      else {
        const value = g.value;
        g.cancelScheduledValues(now);
        g.setValueAtTime(value, now);
      }
      current.release = now + (scene ? 1.2 : 0.06);
      g.linearRampToValueAtTime(0, current.release);
    }
    current = undefined;
    if (scene) {
      const group = ctx.createGain();
      group.connect(out);
      group.gain.setValueAtTime(0, now);
      group.gain.linearRampToValueAtTime(1, now + (parts.size ? 1.2 : 0.32));
      current = {
        group,
        index: scene.track,
        step: 0,
        next: now + 0.02,
        power: scene.intensity,
        release: Infinity,
      };
      parts.add(current);
      while (parts.size > 2) {
        const first = parts.values().next().value!;
        first.group.disconnect();
        parts.delete(first);
      }
      timer ??= setInterval(() => tick(), 55);
      tick();
    }
  }
  function preview() {
    if (!current) return;
    const s = scores[current.index],
      now = ctx.currentTime;
    for (const [i, d] of s.line
      .filter((x) => x >= 0)
      .slice(0, 4)
      .entries()) {
      const t = now + i * 0.15,
        g = ctx.createGain(),
        src = ctx.createOscillator();
      src.frequency.value = 440 * 2 ** ((s.key + s.scale[d % 7] + Math.floor(d / 7) * 12 - 57) / 12);
      src.type = timbres[s.voice][0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.067, t + 0.019);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      src.connect(g);
      g.connect(current.group);
      src.start(t);
      src.stop(t + 0.35);
      src.onended = () => {
        src.disconnect();
        g.disconnect();
      };
    }
  }
  return {
    set,
    preview,
    scheduleThrough: tick,
    close() {
      clearInterval(timer);
      timer = undefined;
      current = undefined;
      for (const p of parts) p.group.disconnect();
      parts.clear();
    },
  };
}

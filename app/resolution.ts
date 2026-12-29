// Only the 3D drawing buffer changes. Text, touch targets and scene objects stay full-size.
export function adaptiveResolution(targetFPS?: number) {
  const slow = targetFPS ? 1350 / targetFPS : 47,
    fast = targetFPS ? 1070 / targetFPS : 37;
  const ratios = [0.82, 1, 1.3];
  let tier = 2,
    elapsed = 0,
    frames = 0;
  return {
    get ratio() {
      return ratios[tier];
    },
    sample(ms: number) {
      if (ms <= 0 || ms > 500) {
        elapsed = frames = 0;
        return false;
      }
      elapsed += ms;
      frames++;
      // React to sustained slowness. Require a longer stable period before increasing.
      const mean = elapsed / frames;
      if (frames < (mean > slow ? 40 : 120)) return false;
      elapsed = frames = 0;
      const previous = tier;
      if (mean > slow) tier = Math.max(0, tier - 1);
      else if (mean < fast) tier = Math.min(ratios.length - 1, tier + 1);
      return tier !== previous;
    },
  };
}

// Bound fill rate on high-DPI tablets without scaling text, hit areas or manual quality presets.
export function drawingRatio(w: number, h: number, dpr: number, cap: number, automatic: boolean) {
  const budget = automatic ? Math.sqrt(1450000 / Math.max(1, w * h)) : cap;
  return Math.min(cap, dpr, 2050 / Math.max(w, h, 1), budget);
}
export function studioZoom(aspect: number, level = 0) {
  return Math.min([1.33, 1.25, 1.14, 1.04][level] ?? 1.04, Math.max(0.1, aspect) * 1.12);
}

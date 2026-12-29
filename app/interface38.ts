// These dimensions also drive the six viewport regression fixtures. Reserve
// the same space on every turn, even when a spell completes or a boss dies.
export function battleFrame(width: number, height: number, path: number) {
  const stacked = width <= 900 || width / height <= 1.01;
  const spell = path === 10 || path === 3;
  const gauge = spell ? 92 : stacked ? 72 : 84;
  const instrument = gauge + 100;
  const gap = stacked ? 4 : 6;
  const header = stacked ? 0 : 66 + gap;
  const panel = stacked
    ? Math.round(Math.max(instrument + 252, Math.min(height * 0.53, 525)))
    : Math.min(height - 80, 824);
  const deck = panel - header - 44 - 44 - instrument - 3 * gap;
  return { stacked, panel, header, gauge, gap, instrument, deck };
}
type Box = Pick<DOMRect, "left" | "top" | "width" | "height">;
export type Direction = "up" | "down" | "left" | "right";
export function nextFocus(boxes: Box[], at: number, dir: Direction) {
  if (at < 0 || !boxes[at]) return boxes.length ? 0 : -1;
  const horizontal = dir === "left" || dir === "right";
  const sign = dir === "left" || dir === "up" ? -1 : 1;
  const origin = boxes[at];
  let best = Infinity,
    index = at;
  for (const [i, b] of boxes.entries()) {
    const dx = b.left - origin.left + (b.width - origin.width) / 2;
    const dy = b.top - origin.top + (b.height - origin.height) / 2;
    const along = (horizontal ? dx : dy) * sign;
    if (along < 3) continue;
    const across = Math.abs(horizontal ? dy : dx);
    const gap = Math.max(0, across - (horizontal ? b.height + origin.height : b.width + origin.width) / 2);
    const score = along + across * 0.7 + gap * 3;
    if (score < best) {
      best = score;
      index = i;
    }
  }
  return index;
}
export function openDialog(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  const owner = typeof document === "undefined" ? null : (document.activeElement as HTMLElement | null);
  dialog.showModal();
  return () => {
    dialog.close();
    if (owner?.isConnected) owner.focus?.({ preventScroll: true });
  };
}
export function dismissDialog(close: () => void) {
  function cancel(e: { preventDefault(): void; stopPropagation(): void }) {
    e.preventDefault();
    e.stopPropagation();
    close();
  }
  return {
    onCancel: cancel,
    onKeyDownCapture(e: KeyboardEvent | import("react").KeyboardEvent<HTMLDialogElement>) {
      if (e.key === "Escape" && !("nativeEvent" in e ? e.nativeEvent : e).isComposing) cancel(e);
    },
  };
}
export function tipPosition(anchor: Box, width: number, height: number, viewport: Box, tree?: Box) {
  const minX = viewport.left + 8,
    minY = viewport.top + 8;
  const x = anchor.left + (anchor.width - width) / 2;
  const above = anchor.top - height - 10;
  const maxX = viewport.left + viewport.width - width - 8;
  const maxY = viewport.top + viewport.height - height - 8;
  if (tree) {
    // Keep node tips off the branch tabs. Prefer the opposite side on the first row.
    const left = anchor.left - width - 10,
      right = anchor.left + anchor.width + 10;
    const top = Math.max(minY, tree.top);
    if (left >= minX || right <= maxX) {
      return {
        left: left >= minX ? left : right,
        top: Math.min(maxY, Math.max(top, anchor.top + (anchor.height - height) / 2)),
      };
    }
    if (above < top && tree.top + tree.height + height + 18 <= viewport.top + viewport.height) {
      return { left: Math.max(minX, Math.min(x, maxX)), top: tree.top + tree.height + 8 };
    }
  }
  const y = above >= Math.max(minY, tree?.top ?? minY) ? above : anchor.top + anchor.height + 10;
  return {
    left: Math.max(minX, Math.min(x, viewport.left + viewport.width - width - 8)),
    top: Math.max(minY, Math.min(y, viewport.top + viewport.height - height - 8)),
  };
}
type PadAction = Direction | "select" | "back" | "info" | "pause" | "prev" | "next";
export function padAction(p: Pick<Gamepad, "buttons" | "axes">): PadAction | null {
  const hit = (k: number) => p.buttons[k]?.pressed;
  if (hit(1)) return "back";
  if (hit(0)) return "select";
  if (hit(3)) return "info";
  if (hit(9)) return "pause";
  if (hit(4)) return "prev";
  if (hit(5)) return "next";
  if (hit(12) || p.axes[1] < -0.58) return "up";
  if (hit(13) || p.axes[1] > 0.58) return "down";
  if (hit(14) || p.axes[0] < -0.58) return "left";
  if (hit(15) || p.axes[0] > 0.58) return "right";
  return null;
}

// One tooltip across the title, village, combat and native top-layer dialogs.
export function attachInterface() {
  if (typeof document === "undefined") return;
  const controller = new AbortController();
  const signal = controller.signal;
  const tip = document.createElement("div");
  tip.id = "guide38";
  tip.className = "guide38";
  tip.setAttribute("role", "tooltip");
  let described: HTMLElement | null = null,
    hovered: HTMLElement | null = null;
  let pressing = false;
  let pending: number | undefined,
    held: HTMLElement | null = null;
  let startX = 0,
    startY = 0,
    mouseTitle = "";
  const find = (target: EventTarget | null) =>
    target instanceof HTMLElement || target instanceof SVGElement
      ? target.closest<HTMLElement>("[data-tip], [title], [aria-description], button[aria-label]")
      : null;
  const scope = () =>
    document.querySelector<HTMLElement>("main.quest dialog[open]") ??
    document.querySelector<HTMLElement>("main.quest");
  function dismiss() {
    clearTimeout(pending);
    if (described) {
      const refs = (described.getAttribute("aria-describedby") ?? "")
        .split(" ")
        .filter((x) => x && x !== tip.id);
      if (refs.length) described.setAttribute("aria-describedby", refs.join(" "));
      else described.removeAttribute("aria-describedby");
    }
    described = null;
    tip.remove();
  }
  function reset() {
    dismiss();
    if (hovered && mouseTitle && !hovered.hasAttribute("title")) hovered.title = mouseTitle;
    hovered = null;
    mouseTitle = "";
  }
  function reveal(el: HTMLElement, explicit = false) {
    dismiss();
    if (!scope()?.contains(el) || !el.isConnected || (!explicit && el.closest(".site341"))) return;
    const message =
      el.dataset.tip ||
      el.title ||
      (hovered === el ? mouseTitle : "") ||
      el.getAttribute("aria-description") ||
      el.getAttribute("aria-label") ||
      (explicit ? el.textContent : "");
    if (!message || (!explicit && message.trim() === el.textContent?.trim())) return;
    tip.textContent = message;
    const parent = el.closest("dialog") ?? document.body;
    parent.appendChild(tip);
    const box = el.getBoundingClientRect();
    const v = window.visualViewport;
    const frame = {
      left: v?.offsetLeft ?? 0,
      top: v?.offsetTop ?? 0,
      width: v?.width ?? innerWidth,
      height: v?.height ?? innerHeight,
    };
    const bounds = el.closest("dialog")?.getBoundingClientRect();
    if (bounds) {
      const left = Math.max(frame.left, bounds.left),
        top = Math.max(frame.top, bounds.top);
      frame.width = Math.min(frame.left + frame.width, bounds.right) - left;
      frame.height = Math.min(frame.top + frame.height, bounds.bottom) - top;
      frame.left = left;
      frame.top = top;
    }
    // Fixed boxes shrink to their remaining width if measured at a previous right-edge position.
    tip.style.left = tip.style.top = "0px";
    tip.style.width = Math.min(330, frame.width - 16) + "px";
    tip.style.minWidth = Math.min(224, frame.width - 16) + "px";
    const origin = tip.getBoundingClientRect?.();
    const tree = el.closest(".canopy343")?.getBoundingClientRect();
    const pos = tipPosition(box, tip.offsetWidth, tip.offsetHeight, frame, tree);
    tip.style.left = pos.left - (origin?.left ?? 0) + "px";
    tip.style.top = pos.top - (origin?.top ?? 0) + "px";
    described = el;
    el.setAttribute(
      "aria-describedby",
      [el.getAttribute("aria-describedby"), tip.id].filter(Boolean).join(" "),
    );
  }
  function inspect(el: HTMLElement) {
    if (described === el) reset();
    else reveal(el, true);
  }
  document.addEventListener(
    "pointerover",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const el = find(e.target);
      if (!el || hovered === el) return;
      reset();
      hovered = el;
      mouseTitle = el.title;
      if (mouseTitle) el.removeAttribute("title");
      pending = window.setTimeout(() => reveal(el), 360);
    },
    { signal },
  );
  document.addEventListener(
    "pointerout",
    (e) => {
      if (hovered && !(e.relatedTarget instanceof Node && hovered.contains(e.relatedTarget))) reset();
    },
    { signal },
  );
  document.addEventListener(
    "focusin",
    (e) => {
      const el = find(e.target);
      if (!pressing && el?.matches(":focus-visible") && !el.closest("[data-pad38]")) {
        dismiss();
        pending = window.setTimeout(() => reveal(el), 450);
      }
    },
    { signal },
  );
  // On touch, the old button can blur after the new pointerdown has started
  // its hold timer. The release or scroll event owns cancellation in that case.
  document.addEventListener(
    "focusout",
    () => {
      if (!pressing) dismiss();
    },
    { signal },
  );
  document.addEventListener(
    "pointerdown",
    (e) => {
      reset();
      held = null;
      document.querySelector("[data-pad38]")?.removeAttribute("data-pad38");
      pressing = e.pointerType !== "mouse";
      if (!pressing) return;
      const el = find(e.target);
      // Skills and buildings already open their own detail panel on hold.
      if (!el || el.closest(".card12,.site341,input,select")) return;
      startX = e.clientX;
      startY = e.clientY;
      pending = window.setTimeout(() => {
        reveal(el);
        if (described === el) held = el;
      }, 450);
    },
    { capture: true, signal },
  );
  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" && Math.hypot(startX - e.clientX, startY - e.clientY) > 10)
        clearTimeout(pending);
    },
    { passive: true, signal },
  );
  document.addEventListener(
    "pointerup",
    () => {
      pressing = false;
      clearTimeout(pending);
    },
    { signal },
  );
  document.addEventListener(
    "pointercancel",
    () => {
      pressing = false;
      held = null;
      reset();
    },
    { signal },
  );
  document.addEventListener(
    "click",
    (e) => {
      if (held && e.detail && held.contains(e.target as Node)) {
        e.stopImmediatePropagation();
        e.preventDefault();
        held = null;
        return;
      }
      reset();
      held = null;
    },
    { capture: true, signal },
  );
  document.addEventListener("scroll", reset, { capture: true, signal, passive: true });
  window.addEventListener("resize", reset, { signal });
  document.addEventListener("close", reset, { capture: true, signal });
  window.addEventListener(
    "blur",
    () => {
      pressing = false;
      held = null;
      reset();
    },
    { signal },
  );
  function move(dir: Direction) {
    const root = scope();
    if (!root) return;
    const items = Array.from(
      root.querySelectorAll<HTMLElement>(
        'button:enabled,summary,select:enabled,textarea:enabled,input:enabled:not([type=hidden]),[tabindex="0"]',
      ),
    ).filter(
      (el) =>
        el.getClientRects().length && getComputedStyle(el).visibility === "visible" && !el.closest("[inert]"),
    );
    const current = items.indexOf(document.activeElement as HTMLElement);
    const to = nextFocus(
      items.map((el) => el.getBoundingClientRect()),
      current,
      dir,
    );
    const el = items[to];
    if (!el || current === to) return;
    reset();
    document.querySelector("[data-pad38]")?.removeAttribute("data-pad38");
    el.setAttribute("data-pad38", "");
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.isComposing || e.defaultPrevented) return;
      const active = document.activeElement;
      if (
        e.key === "Escape" &&
        described &&
        !document.querySelector("dialog[open]") &&
        !document.querySelector(".hint9[data-skippable]")
      ) {
        e.stopPropagation();
        e.preventDefault();
        reset();
        return;
      }
      if (e.key === "F1" && active instanceof HTMLElement && scope()?.contains(active)) {
        e.preventDefault();
        inspect(active);
        return;
      }
      reset();
      if (active?.matches("select,input,textarea,[contenteditable]")) return;
      if (e.key === "Tab") document.querySelector("[data-pad38]")?.removeAttribute("data-pad38");
      if (e.key.startsWith("Arrow") && (!scope()?.matches(".fighting") || e.altKey)) {
        e.preventDefault();
        e.stopPropagation();
        move(e.key.slice(5).toLowerCase() as Direction);
      }
    },
    { signal },
  );
  function perform(action: PadAction) {
    const root = scope();
    if (!root) return;
    const el = document.activeElement;
    if (action === "back" || action === "pause") {
      if (described) {
        reset();
        return;
      }
      const close = root.querySelector<HTMLElement>(
        '.x6,header button[aria-label*="ปิด"],.hint9[data-skippable],.pause6:enabled,.tailor345 header button,.hud341 button:first-child,.switch34 button:first-child',
      );
      if (close) close.click();
      else if (root instanceof HTMLDialogElement)
        root.dispatchEvent(new Event("cancel", { cancelable: true }));
      return;
    }
    if (action === "next" || action === "prev") {
      if (root.matches(".fighting"))
        window.dispatchEvent(
          new KeyboardEvent("keydown", { key: action === "next" ? "ArrowRight" : "ArrowLeft" }),
        );
      else (root.querySelector(".inside6") ?? root).scrollBy(0, action === "next" ? 190 : -190);
      return;
    }
    if (!(el instanceof HTMLElement) || !root.contains(el) || el === root) {
      move("down");
      return;
    }
    if (action === "info") {
      inspect(el);
      return;
    }
    if (action === "select") {
      if (el.matches("select")) return;
      el.click();
      return;
    }
    if (
      (action === "left" || action === "right") &&
      (el instanceof HTMLSelectElement || el.matches("input[type=range]"))
    ) {
      const delta = action === "left" ? -1 : 1;
      if (el instanceof HTMLSelectElement)
        el.selectedIndex = Math.min(el.options.length - 1, Math.max(0, el.selectedIndex + delta));
      else if (el instanceof HTMLInputElement) el.stepUp(delta);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    move(action);
  }
  let last: PadAction | null = null,
    repeatAt = 0,
    frame = 0;
  function poll(time: number) {
    frame = 0;
    if (document.hidden) return;
    let pads: Gamepad[];
    try {
      pads = Array.from(navigator.getGamepads()).filter((p): p is Gamepad => !!p?.connected);
    } catch {
      // Embedded pages may deny the Gamepad API. Leave other inputs active.
      return;
    }
    if (!pads.length) {
      last = null;
      return;
    }
    const key = pads.map(padAction).find(Boolean) ?? null;
    if (key && (key !== last || (["left", "right", "up", "down"].includes(key) && time >= repeatAt))) {
      perform(key);
      repeatAt = time + (key !== last ? 380 : 155);
    }
    last = key;
    frame = requestAnimationFrame(poll);
  }
  function listen() {
    if (!frame && !document.hidden && typeof navigator.getGamepads === "function")
      frame = requestAnimationFrame(poll);
  }
  window.addEventListener("gamepadconnected", listen, { signal });
  document.addEventListener("visibilitychange", listen, { signal });
  listen();
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    reset();
  };
}

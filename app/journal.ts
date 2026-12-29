import * as Q from "./quest";
import { level as volume } from "./soundscape";
import { readRun } from "./expedition";
import type { Preferences } from "./theatre";

export const prefs: Preferences = {
  audio: true,
  music: true,
  masterLevel: 100,
  uiLevel: 65,
  uiAudio: true,
  quality: 1,
  battery: false,
  leftHand: false,
  simple: false,
  language: "th",
  fx: true,
  speed: 1,
  calm: false,
  instant: false,
  camera: true,
  textSize: 1,
  muted: false,
  ambient: true,
  effectsLevel: 80,
  musicLevel: 60,
  ambientLevel: 45,
};
export const fileIds = [1, 2, 3, 4, 5, 6] as const;
export type FileId = (typeof fileIds)[number];
export const isFileId = (v: unknown): v is FileId => fileIds.includes(v as FileId);
export const unlockAt = [0, 0, 1, 3, 5, 10] as const;
export const courseAt = [0, 1, 3, 5, 10] as const;
export const modeAt = [0, 10, 1, 5, 3, 10, 5] as const;
export type Training = { guided: boolean; cleared: number; lesson: number; reward: number; drills: number[] };
export function training(guided = false): Training {
  return { guided, cleared: 0, lesson: 0, reward: 1, drills: [] };
}
export type Data = {
  training?: Training;
  hintsSeen?: string[];
  backupPrompt?: "pending" | "done";
  schemaVersion?: number;
  p: Q.Profile;
  slots: (Q.Run | null)[];
  options: Preferences;
};
const blank = (): Data => ({
  schemaVersion: 35,
  p: Q.profile(),
  slots: Q.modes.map(() => null),
  options: prefs,
});

// Older journals track the floor entered, which is one more than the floor cleared.
export function adventureClears(d: Data) {
  const run = d.slots[0];
  const records = (d.p.archive ?? []).filter((entry) => entry.mode === 0);
  return Math.min(
    60,
    Math.max(
      0,
      ...[
        d.training?.cleared ?? 0,
        d.p.wins[0] ? 60 : 0,
        run && run.mode === 0 && !run.v?.practice ? run.floor - (run.screen === "clear" ? 0 : 1) : 0,
        ...records.map((entry) => entry.floor - (entry.won ? 0 : 1)),
      ].filter(Number.isSafeInteger),
    ),
  );
}
export function trackTraining(d: Data, n: Q.Run) {
  if (n.mode !== 0 || n.v.practice) return;
  const before = d.training ?? training();
  const cleared = Math.min(60, Math.max(before.cleared, n.floor - (n.screen === "clear" ? 0 : 1)));
  d.training = { ...before, cleared };
}
function readTraining(raw?: Training): Training {
  const t = training(raw?.guided === true);
  if (raw) {
    const bounded = (n: number, limit: number) => Number.isInteger(n) && n >= 0 && n <= limit;
    if (bounded(raw.cleared, 60)) t.cleared = raw.cleared;
    if (bounded(raw.lesson, 4)) t.lesson = raw.lesson;
    if (bounded(raw.reward, 2)) t.reward = raw.reward;
    if (Array.isArray(raw.drills)) t.drills = [...new Set(raw.drills.filter((n) => bounded(n, 4)))];
  }
  return t;
}

function readJournal(raw: string | null): Data | null {
  if (!raw) return null;
  try {
    const value: Data = JSON.parse(raw);
    if (
      (value?.schemaVersion ?? 0) > 35 ||
      !Array.isArray(value?.slots) ||
      ![6, Q.modes.length].includes(value.slots.length) ||
      !Array.isArray(value.p?.records) ||
      !value.options ||
      typeof value.options !== "object"
    )
      return null;
    const base = Q.profile();
    const p = { ...base, ...value.p, legacy: value.p.legacy, talents: Q.normalizeTalents(value.p.talents) };
    if (Object.entries(base).some(([k, v]) => Array.isArray(v) && !Array.isArray(p[k as keyof Q.Profile])))
      return null;
    Q.restoreArchive(p);

    return {
      schemaVersion: 35,
      training: readTraining(value.training),
      hintsSeen: Array.isArray(value.hintsSeen)
        ? value.hintsSeen.filter((k) => typeof k === "string").slice(0, 32)
        : [],
      backupPrompt:
        value.backupPrompt === "pending" || value.backupPrompt === "done" ? value.backupPrompt : undefined,
      p,
      slots: Q.modes.map((_, i) => value.slots[i] ?? null),
      options: {
        ...prefs,
        ...value.options,
        masterLevel: volume(value.options.masterLevel, 100),
        uiLevel: volume(value.options.uiLevel, 65),
        uiAudio: value.options.uiAudio ?? value.options.audio !== false,
        language: value.options.language === "en" ? "en" : "th",
        simple: value.options.simple === true,
        ambient: value.options.ambient ?? value.options.audio !== false,
        effectsLevel: volume(value.options.effectsLevel, 80),
        musicLevel: volume(value.options.musicLevel, 60),
        ambientLevel: volume(value.options.ambientLevel, 45),
        speed: [1, 1.5, 2, 3].includes(value.options.speed) ? value.options.speed : 1,
      },
    };
  } catch {
    return null;
  }
}
function restoreSlot(n: Q.Run | null, mode: number) {
  if (!n || n.mode !== mode || n.v?.practice) return null;
  try {
    return Q.migrate(n);
  } catch {
    return null;
  }
}
export function fileKey(file: FileId) {
  if (!isFileId(file)) throw Error("Unknown profile");
  return "slime-journal-v6" + (file === 1 ? "" : "-slot" + file);
}
export const playerKey = (file: FileId) => (file === 1 ? "slime-player-name" : fileKey(file) + "-player");
const unlockKey = "slime-adventure-unlocks";
export const lastFileKey = "slime-last-profile";
function persistedClears(db: SaveStore) {
  const n = Number(db.getItem(unlockKey));
  return Number.isInteger(n) && n >= 0 && n <= 60 ? n : 0;
}
function rememberClears(file: FileId, d: Data, db: SaveStore) {
  if (file === 2) return;
  try {
    const count = adventureClears(d);
    if (count > persistedClears(db)) db.setItem(unlockKey, String(count));
  } catch {} // The per-slot milestone is also in the journal.
}
export function unlockedFloor(files: (Session | null)[], db?: SaveStore) {
  let known = 0;
  try {
    known = persistedClears(db ?? localStorage);
  } catch {}
  return Math.max(known, ...files.map((s) => (s && s.file !== 2 ? adventureClears(s.d) : 0)));
}
export function canOpenFile(s: Session | null, cleared: number) {
  return !!s && (s.exists || cleared >= unlockAt[s.file - 1]);
}
// A platform adapter can hydrate a local snapshot before opening a slot and sync
// on writes. The journal owns serialization, validation, keys and backup recovery.
export type SaveStore = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function writeRecent(file: FileId, idx: number, db: SaveStore = localStorage) {
  db.setItem(fileKey(file) + "-recent", String(idx));
}
export function writeFile(file: FileId, data: Data, idx: number, db: SaveStore = localStorage) {
  const key = fileKey(file),
    snapshot = JSON.stringify(data);
  db.setItem(key, snapshot);
  writeRecent(file, idx, db);
  rememberClears(file, data, db);
  try {
    db.setItem(key + "-backup", snapshot);
    return true;
  } catch {
    return false;
  }
}
export function offerBackup(data: Data, previous: Q.Run | null, next: Q.Run) {
  if (
    !data.backupPrompt &&
    previous?.mode === 0 &&
    previous.room === "boss" &&
    previous.floor === 10 &&
    previous.screen === "reward" &&
    next.floor === 11 &&
    next.mode === 0 &&
    !next.v.practice
  )
    data.backupPrompt = "pending";
}
export function readFile(file: FileId, db: SaveStore = localStorage) {
  const key = fileKey(file);
  const raw = db.getItem(key),
    copy = db.getItem(key + "-backup");
  const primarySave = readJournal(raw),
    backup = readJournal(copy);
  if ((raw !== null || copy !== null) && !primarySave && !backup) throw Error("unreadable file");
  const d = primarySave ?? backup ?? blank();
  if (!primarySave && !backup) {
    if (file === 2) d.p = Q.unlockedProfile();
    else if (file === 1) d.p.best = Number(db.getItem("slime-best")) || 0;
    d.training = training(file !== 2 && !d.p.best);
    d.options = {
      ...prefs,
      simple: file !== 2 && !d.p.best,
      speed: file !== 2 && !d.p.best ? 1.5 : 1,
      adaptive: typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches,
      calm:
        (file === 1 && db.getItem("slime-calm") === "1") ||
        (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches),
      uiAudio: file !== 1 || db.getItem("slime-audio") !== "0",
      audio: file !== 1 || db.getItem("slime-audio") !== "0",
    };
  }
  Q.restoreLegacy(d.p, file === 2);
  Q.restoreResearch(d.p, file === 2);
  Q.restoreHonors(d.p, file === 2);
  let recovered = !primarySave && !!backup;
  const recent = Number(db.getItem(key + "-recent")) || 0;
  d.slots = d.slots.map((n, i) => {
    // A null slot is a finished journey. Never revive it from an older copy.
    if (!n) return null;
    const current = restoreSlot(n, i);
    if (current || !primarySave || !backup) return current;
    const other = restoreSlot(backup.slots[i], i);
    if (other && (n.worldSeed == null || n.worldSeed === other.worldSeed)) {
      recovered = true;
      return other;
    }
    return null;
  });
  d.training = { ...(d.training ?? training()), cleared: file === 2 ? 0 : adventureClears(d) };
  const idx = d.slots[recent] ? recent : Math.max(0, d.slots.findIndex(Boolean));
  return {
    file,
    exists: !!(primarySave || backup),
    d,
    idx,
    recovered,
    classic: file === 1 && !!readRun(db.getItem("slime-expedition-v4")),
    player: file === 2 ? "" : db.getItem(playerKey(file)) || "",
  };
}
export type Session = ReturnType<typeof readFile> & { deviceClears?: number };

// Portable copies contain only one save's progress, checkpoints, settings and recent mode.
export type Transfer = { file: FileId; d: Data; idx: number; created: number };
const format = "slime-eater/journal/1";
const invalid = "ไฟล์เซฟไม่สมบูรณ์ หรือเป็นไฟล์ที่เกมรุ่นนี้ไม่รองรับ";
export const maxJournalSize = 8 * 1024 * 1024;
async function digest(raw: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("");
}
export async function exportJournal({ file, d, idx }: Pick<Session, "d" | "file" | "idx">) {
  const payload = JSON.stringify({ file, d, idx, created: Date.now() });
  return JSON.stringify({ format, payload, checksum: await digest(payload) });
}
function checkedJournal(raw: string, file: FileId) {
  const d = readJournal(raw);
  if (!d) throw Error(invalid);
  const { p, options: o } = d;
  if (
    ![p.xp, p.best, p.pts, p.runs, p.depth].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    ![0, 1, 2].includes(o.quality) ||
    ![0, 1, 2].includes(o.textSize) ||
    !p.seen.every((n) => Number.isInteger(n) && Q.names[n]) ||
    !p.items.every((n) => Number.isInteger(n) && Q.relics[n])
  )
    throw Error(invalid);
  Q.restoreLegacy(p, file === 2);
  Q.restoreResearch(p, file === 2);
  Q.restoreHonors(p, file === 2);
  d.slots = d.slots.map((n, i) => {
    if (n === null) return null;
    const r = restoreSlot(n, i);
    if (
      !r ||
      !Number.isFinite(r.hp) ||
      !Number.isFinite(r.max) ||
      !r.enemies.every((e) => e && Q.names[e.id] && Number.isFinite(e.hp))
    )
      throw Error(invalid);
    return r;
  });
  return d;
}
export async function decodeTransfer(raw: string): Promise<Transfer> {
  try {
    if (raw.length > maxJournalSize) throw Error(invalid);
    const container = JSON.parse(raw);
    if (
      container?.format !== format ||
      typeof container.payload !== "string" ||
      container.checksum !== (await digest(container.payload))
    )
      throw Error(invalid);
    const { file, d, idx, created } = JSON.parse(container.payload);
    if (
      !isFileId(file) ||
      !Number.isInteger(idx) ||
      !Q.modes[idx] ||
      !Number.isSafeInteger(created) ||
      !Array.isArray(d?.slots) ||
      d.slots.length !== Q.modes.length
    )
      throw Error(invalid);
    return { file, d: checkedJournal(JSON.stringify(d), file), idx, created };
  } catch {
    throw Error(invalid);
  }
}
export function previousTransfer(file: FileId, db: SaveStore = localStorage): Transfer | null {
  const copy = db.getItem(fileKey(file) + "-before-import");
  if (!copy) return null;
  const { raw, idx, created } = JSON.parse(copy);
  return { file, d: checkedJournal(raw, file), idx, created };
}
export function installTransfer(t: Transfer, db: SaveStore = localStorage) {
  const key = fileKey(t.file),
    saved = db.getItem(key),
    backup = db.getItem(key + "-backup");
  const previous = readJournal(saved) ? saved : (backup ?? saved);
  const checked = checkedJournal(JSON.stringify(t.d), t.file);
  const raw = JSON.stringify(checked);
  const recent = key + "-recent",
    index = db.getItem(recent);
  const rollback = key + "-before-import";
  const restore = (k: string, value: string | null) =>
    value === null ? db.removeItem(k) : db.setItem(k, value);
  const prior = db.getItem(rollback);
  // Write the original checkpoint first. localStorage.setItem either succeeds completely or throws.
  try {
    if (previous)
      db.setItem(rollback, JSON.stringify({ raw: previous, idx: Number(index) || 0, created: Date.now() }));
    db.setItem(recent, String(t.idx));
    db.setItem(key, raw);
  } catch {
    restore(rollback, prior);
    restore(recent, index);
    throw Error("พื้นที่ไม่พอหรือเขียนเซฟไม่ได้ · เซฟเดิมยังอยู่");
  }
  rememberClears(t.file, checked, db);
  try {
    db.setItem(key + "-backup", raw);
    return true;
  } catch {
    return false;
  }
}

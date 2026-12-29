import { NextResponse } from "next/server";
import { dayKey } from "../../quest";

export const dynamic = "force-dynamic";

type Entry = {
  id: number;
  mode: number;
  day: string;
  player: string;
  path: number;
  secondary: number;
  score: number;
  floor: number;
  ascension: number;
  seed: number;
  createdAt: number;
};

// Local fallback store when running without Cloudflare D1 binding
const memoryBoard: Entry[] = [];
let nextId = 100;

const MODE_MAX_FLOOR = [60, 9999, 12, 6, 18, 60, 12] as const;

function fallbackEntries(mode: number, day: string): Entry[] {
  return memoryBoard
    .filter((e) => e.mode === mode && (mode !== 4 || e.day === day))
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
}

async function tryD1() {
  try {
    const [{ getDb }, { leaderboard }, { and, desc, eq }] = await Promise.all([
      import("../../../db"),
      import("../../../db/schema"),
      import("drizzle-orm"),
    ]);
    const db = getDb();
    return { db, leaderboard, and, desc, eq };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawMode = Number(searchParams.get("mode") ?? 4);
  const mode = Number.isInteger(rawMode) && rawMode >= 0 && rawMode < MODE_MAX_FLOOR.length ? rawMode : 4;
  const day = searchParams.get("day") || dayKey();

  const d1 = await tryD1();
  if (d1) {
    try {
      const where =
        mode === 4
          ? d1.and(d1.eq(d1.leaderboard.mode, 4), d1.eq(d1.leaderboard.day, day))
          : d1.eq(d1.leaderboard.mode, mode);
      const rows = await d1.db
        .select()
        .from(d1.leaderboard)
        .where(where)
        .orderBy(d1.desc(d1.leaderboard.score))
        .limit(20);
      return NextResponse.json({ source: "d1", entries: rows });
    } catch {
      // Fall through to local store if table is not yet migrated
    }
  }

  return NextResponse.json({ source: "local", entries: fallbackEntries(mode, day) });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Entry>;
    const mode = Number(body.mode);
    if (!Number.isInteger(mode) || mode < 0 || mode >= MODE_MAX_FLOOR.length) {
      return NextResponse.json({ ok: false, error: "Invalid mode" }, { status: 400 });
    }
    const maxFloor = MODE_MAX_FLOOR[mode];
    const floor = Math.round(Number(body.floor));
    const score = Math.round(Number(body.score));
    const ascension = mode === 4 ? 0 : Math.max(0, Math.min(5, Math.round(Number(body.ascension) || 0)));
    const maxPlausibleScore = Math.max(25000, floor * 3200 * (1 + ascension * 0.25));
    if (!Number.isFinite(floor) || floor < 1 || floor > maxFloor) {
      return NextResponse.json({ ok: false, error: "Invalid floor" }, { status: 400 });
    }
    if (!Number.isFinite(score) || score < 0 || score > maxPlausibleScore) {
      return NextResponse.json({ ok: false, error: "Invalid score" }, { status: 400 });
    }
    const path = Number(body.path);
    const secondary = Number(body.secondary);
    if (!Number.isInteger(path) || path < 0 || path > 11) {
      return NextResponse.json({ ok: false, error: "Invalid path" }, { status: 400 });
    }
    const cleanSecondary = Number.isInteger(secondary) && secondary >= -1 && secondary <= 11 ? secondary : -1;
    const rawDay = typeof body.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.day) ? body.day : dayKey();

    if (
      mode === 4 &&
      (rawDay !== dayKey() ||
        body.day !== rawDay ||
        Number(body.seed) !== Number(rawDay.replaceAll("-", "")) ||
        Number(body.ascension ?? 0) !== 0)
    ) {
      return NextResponse.json(
        { ok: false, error: "Daily challenge expired or mismatched" },
        { status: 400 },
      );
    }
    const entry: Entry = {
      id: nextId++,
      mode,
      day: rawDay,
      player:
        typeof body.player === "string" && body.player.trim()
          ? body.player.trim().slice(0, 24)
          : "นักกลืนกินนิรนาม",
      path,
      secondary: cleanSecondary,
      score,
      floor,
      ascension,
      seed: Math.max(0, Math.min(999999999, Math.round(Number(body.seed) || 0))),
      createdAt: Date.now(),
    };

    const d1 = await tryD1();
    if (d1) {
      try {
        await d1.db.insert(d1.leaderboard).values({
          mode: entry.mode,
          day: entry.day,
          player: entry.player,
          path: entry.path,
          secondary: entry.secondary,
          score: entry.score,
          floor: entry.floor,
          ascension: entry.ascension,
          seed: entry.seed,
          createdAt: entry.createdAt,
        });
        return NextResponse.json({ ok: true, source: "d1", entry });
      } catch {
        // Fallback to local store
      }
    }

    memoryBoard.push(entry);
    return NextResponse.json({ ok: true, source: "local", entry });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}

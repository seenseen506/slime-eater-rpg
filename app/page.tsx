"use client";
import { useRef, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  Settings,
  Shield,
  Flame,
  Leaf,
  Gem,
  Check,
  Swords,
  Trophy,
  Infinity as Orbit,
  Compass,
  Skull,
  Crown,
  Timer,
  CalendarDays,
  Footprints,
  Volume2,
  VolumeX,
  X,
  Heart,
  Coins,
  Backpack,
  House,
  ScrollText,
  ShoppingBag,
  Gift,
  Sun,
  Snowflake,
  Zap,
  FlaskConical,
  HeartPulse,
  Bot,
  Moon,
  Sparkles,
  Rotate3d,
  TentTree,
  HandCoins,
  DoorOpen,
  RefreshCw,
  ScanEye,
  Lock,
  Plus,
  PawPrint,
  Pause,
} from "lucide-react";
import * as Q from "./quest";
import { attachInterface, battleFrame, openDialog, dismissDialog } from "./interface38";
import { duration, momentFor, reactions, type Moment } from "./motion";
import { translator, modeHelpEN, tips40, type Language } from "./i18n";
import { places } from "./hamlet";
import { Honors, ResearchLab, LegacyPanel, PixelArt, badgeImage } from "./legacy";
import { glyph, catalog, commandIcon } from "./iconBook";
import * as UX from "./ux";
import { createMixer, cues39 } from "./soundscape";
import { conductor, scene39, scores, type Scene39 } from "./score39";
import type { SoundEvent } from "./soundscape";
import Theatre, { dispose, type Cue, type Preferences } from "./theatre";
import MechanicConsole, { Instrument, PathDetail, BuildChooser42, Prep42 } from "./mechanic";
import {
  maxJournalSize,
  readFile,
  prefs,
  fileKey,
  writeFile,
  writeRecent,
  offerBackup,
  type Session,
  type Data,
  type FileId,
  fileIds,
  isFileId,
  canOpenFile,
  unlockedFloor,
  unlockAt,
  playerKey,
  lastFileKey,
  modeAt,
  courseAt,
  training,
  trackTraining,
  type Training,
  exportJournal,
  decodeTransfer,
  installTransfer,
  previousTransfer,
  type Transfer,
} from "./journal";

import { StartBook, ArchiveLessons, Drill421, chapters, type Arrival } from "./academy";

const signs = [
  Flame,
  Snowflake,
  Zap,
  FlaskConical,
  HeartPulse,
  Shield,
  Swords,
  Leaf,
  Bot,
  Moon,
  Sparkles,
  Orbit,
];
const modeIcons = [Compass, Orbit, Timer, Crown, CalendarDays, Skull, Trophy];
const roomIcons = {
  fight: Swords,
  swarm: PawPrint,
  boss: Crown,
  elite: Skull,
  camp: TentTree,
  shrine: Sun,
  shop: ShoppingBag,
  portal: DoorOpen,
  traveller: HandCoins,
  secret: ScanEye,
  trial: Timer,
  chest: Gift,
};
const rarity = ["ทั่วไป", "พิเศษ", "หายาก", "มหากาพย์", "ตำนาน"];
const rarityColor = ["#e0e8f4", "#81f6a5", "#74d6ff", "#d5a2ff", "#ffcf60"];
type Panel =
  | "lesson40"
  | "course421"
  | "drill421"
  | "guide40"
  | "journeys349"
  | "honors345"
  | "lab341"
  | "forge341"
  | "temple341"
  | "icons"
  | "feasts"
  | "training"
  | "workshop"
  | "mastery"
  | "origin"
  | "paths"
  | "pack"
  | "skillInfo"
  | "evolution"
  | "learn"
  | "altar"
  | "tactics"
  | "artifacts"
  | "battleGuide"
  | "options"
  | "codex"
  | "starter"
  | "enemy"
  | "forge"
  | "reset"
  | "pause"
  | null;
type BoardEntry = {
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
};
const numbers = (n: number) => n.toLocaleString("en-US");
const src = (id: number) => "/v9/m" + id + ".webp";
const pathLabel = (t: number) => {
  const title = Q.titles[t] || "";
  return title.startsWith("สาย") ? title : "สาย" + title;
};
const randomSeed = () => (crypto.getRandomValues(new Uint32Array(1))[0] ?? 0) % 100000000;
const nowMs = () => performance.now();
function tier(i: number) {
  return Math.min(4, Math.floor(i / 8));
}
function Icon({ id }: { id: number }) {
  const I = signs[id] || Sparkles;
  return <I color={Q.colors[id]} />;
}
function HudSymbol({ name }: { name: "pause" | "sound" | "mute" | "gear" }) {
  return (
    <svg
      className="hud-symbol"
      aria-hidden="true"
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      {name === "pause" ? (
        <path d="M3 2h5v16H3zM12 2h5v16h-5z" />
      ) : name === "gear" ? (
        <path
          fillRule="evenodd"
          d="M8 0h4v3h2V2h3v1h1v3h-1v2h3v4h-3v2h1v3h-1v1h-3v-1h-2v3H8v-3H6v1H3v-1H2v-3h1v-2H0V8h3V6H2V3h1V2h3v1h2zM8 6h4v1h1v1h1v4h-1v1h-1v1H8v-1H7v-1H6V8h1V7h1z"
        />
      ) : (
        <>
          <path d="M1 7h4V5h2V3h2V2h1v16H9v-1H7v-2H5v-2H1z" />
          {name === "sound" ? (
            <path d="M12 6h2v2h1v4h-1v2h-2v-2h1V8h-1zM15 3h2v2h1v2h1v6h-1v2h-1v2h-2v-2h1v-2h1V7h-1V5h-1z" />
          ) : (
            <path fill="#ffb17f" d="M12 6h2v2h1v1h1V8h1V6h2v3h-2v2h2v3h-2v-2h-1v-1h-1v1h-1v2h-2v-3h2V9h-2z" />
          )}
        </>
      )}
    </svg>
  );
}
function Heading({ children }: { children: ReactNode }) {
  return (
    <h1 className="q-title">
      <i />
      {children}
      <i />
    </h1>
  );
}
type BenchProps = { run: Q.Run; update: (fn: (next: Q.Run) => void) => void };
function BloomBench({ run, update }: BenchProps) {
  const [id, select] = useState(run.skills.find((s) => !Q.branchOf(run, s)) ?? run.skills[0]);
  const [choice, pick] = useState(-1);
  const active = Q.branchOf(run, id),
    left = Q.bloomsLeft(run),
    ready = !active && left > 0;
  const chosen = Q.skillMutations[id]?.[choice];
  if (!run.skills.includes(id)) return <p>ยังไม่มีสกิลให้กลาย</p>;
  return (
    <div className="bench292">
      <p>
        <b>
          กลายสกิลฟรี · เหลือ {left}/{Q.bloomLimit(run)}
        </b>{" "}
        {Q.bloomLimit(run) < 4 && " · เพิ่มอีก 1 ที่ชั้น " + ((Math.floor((run.floor - 1) / 5) + 1) * 5 + 1)}
      </p>
      <div className="slots292">
        {run.skills.map((s) => (
          <button
            key={s}
            aria-pressed={s === id}
            onClick={() => {
              select(s);
              pick(-1);
            }}
          >
            <img alt="" src={UX.battleIcon(run, s)} />
            {Q.skill(run, s).label}
            {Q.branchOf(run, s) ? " ✦" : ""}
          </button>
        ))}
      </div>
      <div className="root292">
        <img alt="" src={UX.skillIcon(id)} />
        <b>{Q.skill(run, id).label}</b>
        <small>{UX.skillShortDesc(id, run.primary === 4)}</small>
      </div>
      <div className="leaves292">
        {Q.skillMutations[id].map((branch, j) => (
          <button
            key={j}
            aria-pressed={active ? branch === active : choice === j}
            disabled={!ready}
            onClick={() => pick(j)}
          >
            <img alt="" src={UX.bloomIcon(id, j)} />
            <span>
              {active === branch ? "✓ " : ""}
              {branch.name}
              <small>{branch.detail}</small>
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {active ? (
          <p>✦ ใช้อยู่ · {active.name}</p>
        ) : ready && chosen ? (
          <button
            className="begin27"
            onClick={() => {
              update((n) => Q.chooseBloom(n, id, choice));
              pick(-1);
            }}
          >
            ยืนยัน {chosen.name} · ใช้ 1 สิทธิ์
          </button>
        ) : (
          <p>{ready ? "เลือก 1 กิ่งแล้วกดยืนยัน" : "สิทธิ์เต็มแล้ว"}</p>
        )}
      </div>
      <small>
        ล็อกกิ่งตลอดรอบ เรียนทับสกิลแล้วได้สิทธิ์คืน · ผลเสริมเกิดครั้งเดียวเมื่อท่าโดนเป้าหลัก คิด %
        จากดาเมจก่อนคริติคอล
      </small>
    </div>
  );
}
function SetBench({ run, update, target = -1 }: BenchProps & { target?: number }) {
  const [index, select] = useState(() =>
    Q.relicSets[target]
      ? target
      : Q.relicSets.reduce((best, _, i) => (Q.setCount(run, i) > Q.setCount(run, best) ? i : best), 0),
  );
  const set = Q.relicSets[index],
    count = Q.setCount(run, index);
  return (
    <div className="bench292">
      <div className="sets292">
        {Q.relicSets.map((entry, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => select(i)}>
            <img alt="" src={UX.relicIcon(entry.ids[3])} />
            <span>
              {entry.name}
              <small>{Q.setCount(run, i)}/4 ชิ้น</small>
            </span>
          </button>
        ))}
      </div>
      <div className="bonus292" aria-live="polite">
        {[set.two, set.three].map((text, i) => (
          <p key={i} data-active={count >= i + 2}>
            {count >= i + 2 ? "✓" : "◇"} {i + 2} ชิ้น · {text}
          </p>
        ))}
      </div>
      <small>
        หาชิ้นแรกจากร้านหรือรางวัล มี 1 ชิ้นสร้างชิ้นทั่วไปได้ มี 2 ชิ้นสร้างตำนานประจำเซตได้
        โบนัสทำงานอัตโนมัติ
      </small>
      {set.ids.map((id) => {
        const got = !!Q.has(run, id),
          price = Q.forgePrice(id),
          need = id >= 44 ? 2 : 1;
        return (
          <button
            className="deal27"
            key={id}
            disabled={got || count < need || run.gold < price}
            onClick={() => update((n) => Q.forgePiece(n, id))}
          >
            <img src={UX.relicIcon(id)} alt="" />
            <span>
              {id >= 44 ? "★ " : ""}
              {Q.relics[id][0]} ·{" "}
              {got
                ? "✓ มีแล้ว"
                : count < need
                  ? "ต้องมี " + need + " ชิ้น"
                  : (run.gold < price ? "ขาด " + (price - run.gold) : "สร้าง " + price) + " ทอง"}
              <small>{Q.relics[id][1]}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function setProgressHint(run: Q.Run, id: number, pin?: number) {
  const set = Q.relicSetOf(id);
  if (!set || run.relics.includes(id)) return "";
  const index = Q.relicSets.indexOf(set);
  const next = Q.setCount(run, index) + 1;
  const bonus = next === 2 ? set.two : next === 3 ? set.three : "";
  return (
    (index === pin ? "★ ปักหมุด · " : "✦ ") +
    "เซต" +
    set.name +
    " " +
    (next - 1) +
    " → " +
    next +
    "/4" +
    (bonus ? " · เปิดโบนัส " + bonus : "")
  );
}
function Item({ id, run, pin }: { id: number; run?: Q.Run; pin?: number }) {
  const t = tier(id);
  const active = !!Q.artifacts[id];
  return (
    <>
      <div className="item-icon item-art" style={{ color: rarityColor[t] }}>
        <img alt="" src={UX.relicIcon(id)} />
      </div>
      <div>
        <b style={{ color: rarityColor[t] }}>
          {Q.relics[id][0]} · {rarity[t]}
          <em className={"tag10 " + (active ? "tag-act" : "tag-pas")}>{active ? "กดใช้" : "ติดตัว"}</em>
        </b>
        <small>{Q.relics[id][1]}</small>
        {Q.relicSetOf(id) && (
          <small className={run ? "effect349" : undefined}>
            {run ? setProgressHint(run, id, pin) : "✦ เซต" + Q.relicSetOf(id)?.name}
          </small>
        )}
      </div>
    </>
  );
}
function foeChips(e: Q.Foe) {
  const chips: [string, string][] = [];
  if (e.phase > 1) chips.push(["phase", Q.phases[e.phase - 1]]);
  if (e.stun) chips.push(["stun", "แช่แข็ง " + e.stun + " ตา"]);
  if (e.smog) chips.push(["smog", "ควันพิษ 1 ตา"]);
  if (e.shield) chips.push(["shield", "เกราะ " + e.shield]);
  if (e.cold) chips.push(["cold", "เย็น " + e.cold + "/3"]);
  if (e.burn) chips.push(["burn", "ไฟ " + e.burn]);
  if (e.venom) chips.push(["venom", "พิษ " + e.venom]);
  if (e.bleed) chips.push(["bleed", "เลือดไหล " + e.bleed + " ตา"]);
  if (e.mark) chips.push(["mark", "รอยล่า " + e.mark + " ตา"]);
  return chips;
}
function Terms({ ids }: { ids: number[] }) {
  const terms = [...new Set(ids)].map((i) => UX.keywords[i]).filter(Boolean);
  return terms.length ? (
    <div className="terms348">
      {terms.map((t) => (
        <details key={t.term}>
          <summary>{t.term}</summary>
          <p>{t.desc}</p>
        </details>
      ))}
    </div>
  ) : null;
}
function compareSkill(r: Q.Run, id: number, s: number) {
  const a = Q.skill(r, id),
    b = Q.skill(r, s);
  const diff = (n: number) => (n > 0 ? "+" + n : String(n));
  return (
    [
      a.damage !== b.damage ? "ตี " + diff(b.damage - a.damage) : "",
      a.block !== b.block ? "เกราะ " + diff(b.block - a.block) : "",
      a.hpCost !== b.hpCost
        ? "ใช้ " + b.cost + (b.hpCost ? " HP" : " MP")
        : a.cost !== b.cost
          ? (b.hpCost ? "HP " : "MP ") + diff(b.cost - a.cost)
          : "",
      a.cooldown !== b.cooldown ? "เวลาพัก " + diff(b.cooldown - a.cooldown) + " ตา" : "",
    ]
      .filter(Boolean)
      .join(" · ") || "ค่าพื้นฐานเท่าเดิม"
  );
}
function bar(n: number, max: number, k: string, mark?: number, loss = 0) {
  return (
    <div className={"q-bar " + k}>
      <i style={{ width: Math.min((n / max) * 100, 100) + "%" }} />
      {loss > 0 && (
        <span
          className="loss348"
          style={{ left: (100 * (n - loss)) / max + "%", width: (100 * loss) / max + "%" }}
        />
      )}
      {!!mark && <em style={{ left: (mark / max) * 100 + "%" }} />}
    </div>
  );
}
function stat(e: Q.Foe) {
  return [
    e.phase > 1 ? Q.phases[e.phase - 1] : "",
    e.shield ? "เกราะ " + e.shield : "",
    e.cold ? "เย็น " + e.cold + "/3" : "",
    e.bleed ? "เลือดไหล " + e.bleed : "",
    e.burn ? "ไฟ " + e.burn : "",
    e.venom ? "พิษ " + e.venom : "",
    e.mark ? "รอยล่า " + e.mark : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
function description(s: number, r: Q.Run) {
  const a = Q.skill(r, s);
  return s === -1
    ? "โจมตีและฟื้น 3 MP"
    : s === -2
      ? "รับเกราะ ถ้าศัตรูชาร์จจะกัน 87% พร้อมรับ 2 คอมโบและ 3 MP"
      : Q.perks[a.t] +
        (a.k === 1 ? " · โจมตีหมู่" : a.k === 2 ? " · ป้องกัน" : a.k === 3 ? " · ใช้คอมโบทั้งหมด" : "") +
        (a.cooldown ? " · พัก " + a.cooldown + " ตา" : "");
}
function formImage(path: number, level: number) {
  return (
    "/v9/" + (level === 3 ? "l" + path : level === 0 ? "s" + path : "f" + (path * 2 + level - 1)) + ".webp"
  );
}
const sigil = (name: string) => "/icons/expedition/" + name + ".svg";
function routeArt(r: Q.Run, kind: Q.Room, f = r.floor) {
  const ep = kind === "traveller" && Q.episode(r, f);
  return ep ? sigil("story" + ep.id) : kind === "secret" ? sigil("market") : UX.roomIcon(kind);
}
const recipeArt = (index: number) => "/icons/feasts/" + index + ".svg";
const feastArt = (item: NonNullable<ReturnType<typeof Q.feastStatus>>) =>
  item.recipe >= 0 ? recipeArt(item.recipe) : UX.mechIcon(item.element);

function IconBook({ back }: { back: () => void }) {
  const [entries] = useState(() =>
    catalog(Q, UX).map((e) => ({
      ...e,
      image: e.image === "/icons/hud/heart.svg" ? UX.hudIcon("heart") : e.image,
      terms: [e.name, e.line, e.group, e.detail].join(" ").toLowerCase(),
    })),
  );
  const [query, search] = useState(""),
    [group, setGroup] = useState("สกิล"),
    [selected, select] = useState("");
  const term = query.trim().toLowerCase();
  const matches = entries.filter((e) => (term ? e.terms.includes(term) : e.group === group));
  const focus = matches.find((e) => e.image === selected) ?? matches[0];
  return (
    <section className="folio28">
      <div className="head28">
        <button onClick={back}>กลับคลัง</button>
        <h2>คู่มือไอคอน</h2>
      </div>
      <div className="search28">
        <select
          aria-label="หมวดไอคอน"
          value={group}
          onChange={(e) => {
            setGroup(e.target.value);
            search("");
            select("");
          }}
        >
          {[...new Set(entries.map((item) => item.group))].map((key) => (
            <option key={key}>{key}</option>
          ))}
        </select>
        <input
          type="search"
          aria-label="ค้นหาไอคอน"
          placeholder="ค้นหาทุกหมวด"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            select("");
          }}
        />
      </div>
      {focus ? (
        <>
          <div className="focused28" aria-live="polite">
            <img alt="" src={focus.image} />
            <div>
              <small>{focus.group === focus.line ? focus.group : focus.group + " · " + focus.line}</small>
              <h3>{focus.name}</h3>
              <p>{focus.detail}</p>
            </div>
          </div>
          <div className="tiles28" key={group + term}>
            {matches.map((entry) => (
              <button
                key={entry.image}
                data-tip={entry.name + " · " + entry.detail}
                aria-pressed={focus === entry}
                onClick={() => select(entry.image)}
              >
                <img alt="" src={entry.image} loading="lazy" />
                <span>{entry.name}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <p>ไม่พบไอคอน ลองค้นหาชื่อสายหรือชื่อท่า</p>
      )}
    </section>
  );
}
function FeastBook({ run, profile }: { run: Q.Run | null; profile: Q.Profile }) {
  const status = run && Q.feastStatus(run);
  const [filter, choose] = useState(0);
  const indices = Q.feastRecipes
    .map((_, i) => i)
    .filter(
      (i) =>
        filter === 0 ||
        (filter === 1
          ? Q.feastRecipes[i].pair.some((el) => el === status?.element)
          : !profile.recipes?.includes(i)),
    );
  const matches = (i: number) => Q.feastRecipes[i].pair.some((el) => el === status?.element);
  indices.sort((a, b) => Number(matches(b)) - Number(matches(a)));
  return (
    <section className="feast-book">
      <h3>
        สูตรผสมแก่น · ค้นพบ {profile.recipes?.length ?? 0}/{Q.feastRecipes.length}
      </h3>
      <p>กลืนเหยื่อหนึ่งตัว แล้วกลืนคู่ของมันใน 2 ศึกถัดไป สลับลำดับได้ สูตรจะทำงานในศึกหน้าเพียงศึกเดียว</p>
      {status && (
        <div className="book-current">
          <img src={feastArt(status)} alt="" />
          <span>
            <b>
              {status.name} ·{" "}
              {status.rooms ? "เหลือ " + status.rooms + " ศึก" : status.spent ? "ใช้แล้ว" : "กำลังทำงาน"}
            </b>
            {status.tip}
          </span>
        </div>
      )}
      <div className="ways27">
        {["ทั้งหมด", "เข้าคู่ได้", "ยังไม่พบ"].map((label, i) => (
          <button key={i} aria-pressed={filter === i} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      {!indices.length && (
        <p>
          {filter === 1 ? "เก็บแก่นธรรมดาจากการกลืนก่อน แล้วดูคู่ที่เข้ากันได้ที่นี่" : "ค้นพบครบทุกสูตรแล้ว"}
        </p>
      )}
      {indices.map((i) => {
        const recipe = Q.feastRecipes[i];
        const known = profile.recipes?.includes(i);
        const match = recipe.pair.some((el) => el === status?.element);
        return (
          <article key={recipe.name} data-recipe={i} data-match={match}>
            <header>
              <img src={recipeArt(i)} alt="" />
              <b>{recipe.name}</b>
              <span>{known ? "✓ ค้นพบแล้ว" : "ยังไม่เคยผสม"}</span>
            </header>
            <div className="feast-pair">
              {recipe.pair.map((el, k) => {
                const example = Q.names.findIndex((_, id) => Q.DNA(id) === el);
                return (
                  <div key={el} data-have={status?.element === el}>
                    {k === 1 && <strong>+</strong>}
                    <img src={src(example)} alt="" />
                    <span>
                      <b>{Q.feastNames[el]}</b>
                      {Q.names[example]}
                    </span>
                  </div>
                );
              })}
            </div>
            <p>{recipe.tip}</p>
            {match && (
              <small>
                มี{status?.name}แล้ว · ล่า{Q.feastNames[recipe.pair.find((el) => el !== status?.element)!]}ต่อ
              </small>
            )}
          </article>
        );
      })}
      <p>
        ใช้แก่นธรรมดาที่ติดตัวตอนเข้าศึกกับเหยื่อตัวสุดท้ายที่กลืน ถ้าไม่เข้าคู่จะได้แก่นใหม่ 2 ศึก
        แก่นผสมใช้ผสมต่อไม่ได้
      </p>
      <p>
        ลองในผจญภัย Seed 751 กลืนตามลำดับชั้น 1–6
        <br />
        หมาป่า → ด้วง → เห็ด → ด้วง → ต้นไม้ → ผึ้ง
      </p>
    </section>
  );
}

function encounterPreview(r: Q.Run, node: Q.Route) {
  if (!["fight", "swarm", "elite", "trial", "boss"].includes(node.kind)) return null;
  const ids = node.kind === "swarm" ? [node.enemy, Q.swarmCompanion(r, node.enemy)] : [node.enemy];
  const organ = ["elite", "trial", "boss"].includes(node.kind) ? Q.organFor(node.enemy, r) : null;
  const elements = [...new Set(ids.map(Q.DNA))];
  return { ids, organ, elements };
}
function routeLoot(r: Q.Run, node: Q.Route, current: boolean) {
  const preview = encounterPreview(r, node);
  if (!preview)
    return node.kind === "traveller"
      ? (Q.episode(r)?.title ?? Q.story(r).title)
      : node.kind === "secret"
        ? "ตลาดลับ · ซื้อสมบัติได้ 1 ชิ้น"
        : "";
  const drop = preview.organ;
  const essences = preview.elements
    .map((i) => {
      const result = current ? Q.feastPreview(r, i) : Q.feastResult(-1, i);
      return (
        (result.recipe !== undefined ? Q.feastNames[i] + " → " : "") +
        result.name +
        " " +
        result.rooms +
        " ศึก · " +
        result.tip
      );
    })
    .join(" / ");
  return (
    (Q.secretBoss(node.enemy)
      ? "โบนัส 75 ทอง · "
      : Q.miniBoss(node.enemy) && Q.span(r) === 10
        ? "เปิดทางบอสลับ · "
        : "") +
    (Q.huntPin(r, preview.ids) ? Q.huntPin(r, preview.ids) + " · " : "") +
    (Q.noDevour(r) ? "อดอาหาร · กลืนไม่ได้" : "กลืนรับ " + essences) +
    (drop === null
      ? ""
      : " · การ์ดทองให้ DNA " + Q.organs[drop] + (node.kind === "trial" ? " เมื่อชนะใน 6 ตา" : ""))
  );
}
// Floor-specific decorations are deterministic. Looking ahead must never roll an encounter.
const vista = (r: Q.Run, key?: string) =>
  "/world/" + (key ? "z" + Q.zone(r) + "-" + key : "zone" + Q.zone(r)) + ".png";
const npcImage = (actor: number) => "/world/npc" + actor + ".png";
const accents = ["#91fcca", "#a3e8ff", "#ffac75", "#ffdd89", "#e2b3ff", "#ffce76"];
const bends = [
  [-10, 7, 10, -8],
  [7, -11, 6, -3],
  [-9, -3, 5, 10],
  [8, 0, -8, -2],
  [0, -9, 4, 8],
  [-6, 5, -6, 5],
];
function WorldVisit({ run, update }: BenchProps) {
  const [open, set] = useState(false);
  const ep = Q.encounter30(run),
    note = Q.worldNote(run);
  if (!ep)
    return note ? (
      <p className="track30" role="status">
        <img alt="" src={sigil("letter")} />
        {note}
      </p>
    ) : null;
  const name = Q.worldCast[ep.actor],
    sub = ["ตรานำทาง", "ตามรอยทางลับ", Q.underways[Q.zone(run)][0]][ep.actor];
  return (
    <section className="visit30">
      <button type="button" className="talk30" aria-expanded={open} onClick={() => set(!open)}>
        <img src={npcImage(ep.actor)} alt="" />
        <strong>
          {name}
          <small>{sub}</small>
        </strong>
        <span>
          {open ? "พับเก็บ" : "พูดคุย"} {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="story30">
          <img className="scene30" src={vista(run, ["merchant", "hunter", "gate"][ep.actor])} alt="" />
          <p>{ep.story}</p>
          {ep.options.map(({ title, detail, locked }, i) => (
            <button key={i} disabled={locked} onClick={() => update((n) => Q.resolveWorld(n, i))}>
              {title}
              <small>
                {detail}
                {locked ? " · ทองไม่พอ" : ""}
              </small>
            </button>
          ))}
          <small>เดินทางต่อได้เลยหากต้องการข้าม</small>
        </div>
      )}
    </section>
  );
}
function EventScene({ run: r }: { run: Q.Run }) {
  const ep = Q.episode(r);
  const key = r.room === "traveller" ? (ep ? "letter" + (ep.id % 4) : "story" + Q.storyIndex(r)) : r.room;
  return <img className="scene30" alt="" src={vista(r, key)} />;
}

function Atlas({ run: r, focus, calm }: { run: Q.Run; focus?: number | null; calm: boolean }) {
  const step = Q.span(r),
    first = Math.floor((r.floor - 1) / step) * step + 1,
    end = first + step - 1;
  const port = useRef<HTMLDivElement>(null);
  const [inspect, setInspect] = useState<{ floor: number; node: Q.Route } | null>(null);
  useEffect(() => {
    if (port.current) port.current.scrollTop = (end - r.floor) * 91 - port.current.clientHeight + 160;
    setInspect(null);
  }, [end, r.floor]);
  const rows = Array.from({ length: step }, (_, i) => {
    const floor = end - i;
    const nodes = Q.routes({ ...r, lane: 1 }, floor - r.floor);
    return {
      floor,
      nodes:
        floor === r.floor && r.screen === "map"
          ? nodes.map((node) => ({ ...node, kind: Q.previewRoom(r, node) }))
          : nodes,
    };
  });
  const reachable = Q.routes(r);
  const marker = r.screen === "map" ? r.floor - 1 : r.floor;
  const detail = inspect?.node;
  const z = Q.zone(r);
  const bend = (floor: number, lane: number) => (floor % step === 0 ? 0 : bends[z][(floor + lane) % 4]);
  const xPos = (floor: number, lane: number) => 50 + lane * 100 + bend(floor, lane);
  const actor = inspect ? Q.worldActor(r, inspect.floor) : -1;
  return (
    <div
      className={"atlas15" + (calm ? " still" : "")}
      style={
        {
          "--accent30": accents[z],
          backgroundImage: "linear-gradient(#1114276e,#0e1a2aca),url(" + vista(r) + ")",
        } as CSSProperties
      }
    >
      <div className="atlasTitle">
        <b>
          {Q.zones[Q.zone(r)]} · {first}–{end}
        </b>
        <small>แตะจุดเพื่อสำรวจ ↑</small>
      </div>
      <div className="atlasScroll" ref={port}>
        <div style={{ height: step * 91 + 46, position: "relative" }}>
          <svg viewBox={"0 0 300 " + (step * 91 + 46)} preserveAspectRatio="none" aria-hidden="true">
            {rows.flatMap(({ floor, nodes }, i) =>
              nodes.flatMap((node) =>
                (rows[i + 1]?.nodes ?? [{ lane: 1 }]).map((from) => {
                  if (
                    floor !== 3 &&
                    !(step === 10 && floor % 10 === 7) &&
                    !Q.episode(r, floor) &&
                    floor % step !== step - 1 &&
                    Math.abs(from.lane - node.lane) > 1
                  )
                    return null;
                  const visited =
                    r.v.trail[floor] === node.lane && (floor === first || r.v.trail[floor - 1] === from.lane);
                  const lit =
                    (floor === r.floor && from.lane === r.lane && (focus == null || focus === node.lane)) ||
                    (floor === r.floor + 1 && focus === from.lane);
                  const y = 49 + i * 91;
                  return (
                    <path
                      key={floor + "-" + node.lane + "-" + from.lane}
                      d={`M ${xPos(floor, node.lane)} ${y} C ${xPos(floor, node.lane)} ${y + 54},${xPos(floor - 1, from.lane)} ${y + 37},${xPos(floor - 1, from.lane)} ${y + 91}`}
                      stroke={visited ? "#ffd582" : lit ? accents[z] : "#ffebc18a"}
                      strokeWidth={visited || lit ? 3 : 1.4}
                      strokeDasharray={visited ? undefined : "4 5"}
                    />
                  );
                }),
              ),
            )}
          </svg>
          {rows.map(({ floor, nodes }, i) => (
            <div className="atlasRow" key={floor} style={{ top: i * 91 + 4 }}>
              <small>{floor}</small>
              {nodes.map((node) => {
                const depth = Q.dungeonLevel(r, floor, node.lane);
                const visitor = node.lane === 1 ? Q.worldActor(r, floor) : -1;
                const active = floor === r.floor && reachable.some((n) => n.lane === node.lane);
                const done = r.v.trail[floor] === node.lane;
                const here = marker === floor && done;
                const boss = node.kind === "boss" || Q.secretBoss(node.enemy) || Q.miniBoss(node.enemy);
                return (
                  <button
                    type="button"
                    key={node.lane}
                    style={{
                      gridColumn: node.lane + 1,
                      position: "relative",
                      left: bend(floor, node.lane) + "%",
                    }}
                    onClick={() => setInspect({ floor, node })}
                    className={
                      (done ? "done" : active ? "open" : "locked") +
                      (boss ? " final" : "") +
                      (active && focus === node.lane ? " light" : "")
                    }
                    aria-label={"สำรวจชั้น " + floor + " " + Q.rooms[node.kind][0]}
                    aria-pressed={inspect?.floor === floor && detail?.lane === node.lane}
                  >
                    <img
                      alt=""
                      src={
                        here
                          ? formImage(r.primary, Q.formLevel(r))
                          : boss
                            ? src(node.enemy)
                            : routeArt(r, node.kind, floor)
                      }
                    />
                    {visitor >= 0 && (
                      <i className="pin30" title={Q.worldCast[visitor]}>
                        <img alt="" src={npcImage(visitor)} />
                      </i>
                    )}
                    <span>
                      {here
                        ? "คุณอยู่ที่นี่"
                        : depth
                          ? "ทางลับ " + depth + "/2"
                          : Q.rankTitle(node.enemy) || Q.rooms[node.kind][0]}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
          {marker < first && (
            <img className="atlasStart" src={formImage(r.primary, Q.formLevel(r))} alt="คุณอยู่ที่นี่" />
          )}
        </div>
      </div>
      <div className="atlasNote" aria-live="polite">
        {inspect && detail ? (
          <>
            ชั้น {inspect.floor} · {Q.rankTitle(detail.enemy) || Q.rooms[detail.kind][0]} ·{" "}
            {["boss", "fight", "elite", "trial", "swarm"].includes(detail.kind)
              ? Q.names[detail.enemy] + " · "
              : ""}
            {UX.roomMeta[detail.kind].risk}
            {actor >= 0 && <small>พบ {Q.worldCast[actor]} ที่แผนที่ชั้นนี้</small>}
            {!!Q.dungeonLevel(r, inspect.floor, detail.lane) && (
              <small>
                {Q.underways[z][0]} · {Q.underways[z][2]}
              </small>
            )}
            <small>
              {routeLoot(
                { ...r, floor: inspect.floor },
                detail,
                r.screen === "map" && inspect.floor === r.floor,
              ) || UX.roomMeta[detail.kind].tag}
            </small>
          </>
        ) : (
          <>
            ทอง · ผ่านแล้ว　เขียว · ไปได้　เทา · ยังไปไม่ได้<small>เลือกการ์ดเส้นทางเพื่อเดินทาง</small>
          </>
        )}
      </div>
    </div>
  );
}

function EndingArt({ id }: { id: number }) {
  const [name, , story] = Q.finales[id];
  return (
    <article className="ending31">
      <img src={"/finale/ending" + id + ".png"} alt="" />
      <b>{name}</b>
      <p>{story}</p>
    </article>
  );
}
function EndingBook({ profile: p }: { profile: Q.Profile }) {
  return (
    <section className="book31">
      <h3>บันทึกปลายทาง · {p.endings.length}/4</h3>
      <p>
        ผจญภัยและฝันร้าย · ชนะบอสลับหรือผ่านดันเจียนลับครบสองห้อง รับตราคราส 1 ดวง สะสม 2
        ดวงในรอบเดียวเพื่อเปิดอีกทางบนชั้น 60
      </p>
      <p>แต่ละฉากจบและเหรียญใหม่ให้แต้มพรสวรรค์ถาวร +1 ครั้งแรก</p>
      {Q.finales.map(([, hint], i) =>
        p.endings.includes(i) ? (
          <EndingArt key={i} id={i} />
        ) : (
          <div className="seal31" key={i}>
            <img src="/icons/achievement/11.svg" alt="" />
            <span>
              <b>ฉากจบที่ {i + 1} · ยังไม่พบ</b>
              <br />
              {hint}
            </span>
          </div>
        ),
      )}
      <h3>เหรียญชาเลนจ์ · {p.medals.length}/3</h3>
      {Q.challenges.map(([name, rule], i) => (
        <div key={i} className="seal31" data-earned={p.medals.includes(i)}>
          <img src={"/icons/achievement/" + (15 + i) + ".svg"} alt="" />
          <span>
            <b>
              {p.medals.includes(i) ? "✓ " : ""}
              {name}
            </b>
            <br />
            {rule}
          </span>
        </div>
      ))}
    </section>
  );
}
function BuildSummary({ b }: { b: Q.RunSummary }) {
  return (
    <div className="build31">
      {b.gains && <Wallet value={b.gains} gain />}
      {b.gains &&
        Array.isArray(b.masteryGains) &&
        b.masteryGains.map((g) => (
          <small key={g.id}>
            {Q.titles[g.id]} · ความชำนาญ +{g.xp} XP · Lv.{g.after}
          </small>
        ))}
      <b>
        {Q.titles[b.primary]} Lv.{b.levels[0]}
        {b.secondary >= 0 && " × " + Q.titles[b.secondary] + " Lv." + b.levels[1]}
        {b.fusion && " · " + b.fusion}
      </b>
      <small>
        พลัง {b.power} · โค่น {b.kills} · กลืน {b.eaten} · ตราคราส {b.seals}
      </small>
      <div className="kit31">
        {b.skills.map(({ id, plus, branch, edge }) => (
          <span key={id}>
            <img alt="" src={branch >= 0 ? UX.bloomIcon(id, branch) : UX.skillIcon(id, b.primary)} />
            <span>
              {Q.skillNames[Q.path(id)][id % 4]}
              {plus ? " +" : ""}
              {branch >= 0 && <small>{Q.skillMutations[id][branch].name}</small>}
              {edge > 0 && <small>{Q.edgeText(id, edge)}</small>}
            </span>
          </span>
        ))}
      </div>
      {!!b.organs.length && (
        <div className="kit31">
          {b.organs.map(({ id, level }) => (
            <span key={id}>
              <img alt="" src={UX.organIcon(id)} />
              {Q.organs[id]} Lv.{level}
            </span>
          ))}
        </div>
      )}
      {!!b.relics.length && (
        <div className="kit31">
          {b.relics.map((id) => (
            <span key={id}>
              <img alt="" src={UX.relicIcon(id)} />
              {Q.relics[id][0]}
            </span>
          ))}
        </div>
      )}
      <small>
        {b.day} · Seed {b.seed}
        {b.asc > 0 ? " · ท้าทาย Lv." + b.asc : ""}
        {b.finale >= 0 ? " · " + Q.finales[b.finale][0] : ""}
      </small>
    </div>
  );
}
function Archive31({ p }: { p: Q.Profile }) {
  return (
    <section className="book31">
      <p>บันทึก {Q.historyLimit} รอบล่าสุดที่จบบนเครื่องนี้ตั้งแต่ V31 · แตะเพื่อดูบิลด์</p>
      {!p.archive.length && <div className="seal31">เมื่อชนะหรือแพ้ครั้งแรก บิลด์ของคุณจะปรากฏที่นี่</div>}
      {p.archive.map((b, i) => (
        <details key={i}>
          <summary>
            {b.won ? "ชนะ" : "แพ้"} · {Q.modes[b.mode][0]} {b.mode === 6 ? Q.challenges[b.challenge][0] : ""}{" "}
            · ชั้น {b.floor}
            <small>
              {Q.titles[b.primary]} · {b.grade} · {numbers(b.score)} คะแนน · {b.day}
            </small>
          </summary>
          <BuildSummary b={b} />
        </details>
      ))}
    </section>
  );
}

const resources = [
  ["essence", "เอสเซนส์"],
  ["crystals", "ผลึกวิญญาณ"],
  ["research", "แต้มวิจัย"],
] as const;
function Wallet({ value, gain = false }: { value: Q.Wallet; gain?: boolean }) {
  return (
    <div className="funds34">
      {resources.map(([key, name]) => (
        <span key={key} title={name}>
          <img src={"/legacy34/" + key + ".svg"} alt={name} />
          <strong>
            {gain ? "+" : ""}
            {numbers(value[key])}
          </strong>
        </span>
      ))}
    </div>
  );
}
function VillageMap({
  profile,
  starter,
  saveKey,
  shortcuts,
  reveal = 10,
  options,
  visit,
  paused,
}: {
  options: Preferences;
  profile: Q.Profile;
  starter: number;
  saveKey: string;
  shortcuts: ReactNode;
  reveal?: number;
  visit: (i: number) => void;
  paused: boolean;
}) {
  const tr = translator(options.language);
  const [tall, layout] = useState(
    () => typeof matchMedia !== "function" || matchMedia("(max-aspect-ratio: 21/20)").matches,
  );
  const canvas = useRef<HTMLCanvasElement>(null);
  const [online, ready] = useState(false);
  const [epoch, retry] = useState(0),
    [tip, showTip] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    held = useRef(false);
  const seenKey = saveKey + "-visits";
  const counts = [
    profile.pts,
    profile.essence.length,
    profile.items.length,
    profile.forms.length,
    profile.seen.length,
  ];
  const [seen, record] = useState<number[]>(() => {
    try {
      const n = JSON.parse(localStorage.getItem(seenKey) || "[]");
      return Array.isArray(n) ? n : [];
    } catch {
      return [];
    }
  });
  const hints = [
    "จัดพรสวรรค์ถาวร · ว่าง " + profile.pts + " แต้ม",
    "วิจัย DNA · มี " + profile.wallet.research + " แต้มวิจัย",
    "ปักหมุดเซตสมบัติ · พบ " + profile.items.length + " ชิ้น",
    "ชมร่าง 3D · พบ " + profile.forms.length + " ร่าง",
    "สมุดสะสม · พบศัตรู " + profile.seen.length + " ชนิด",
    "ลองบิลด์โดยไม่กระทบเซฟ",
    "เลือกสายและโหมดผจญภัย",
  ];
  const look = profile.dress!.pieces.join(","),
    { palette, charm } = profile.legacy!.paths[starter];
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const m = matchMedia("(max-aspect-ratio: 21/20)");
    const orient = () => layout(m.matches);
    m.addEventListener?.("change", orient);
    return () => m.removeEventListener?.("change", orient);
  }, []);
  useEffect(() => {
    const el = canvas.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    try {
      if (!el.getContext("webgl2", { alpha: true, antialias: true })) return;
    } catch {
      return;
    }
    let stop: (() => void) | undefined,
      closed = false;
    const restored = () => {
      if (!closed) retry((n) => n + 1);
    };
    el.addEventListener("webglcontextrestored", restored);
    Promise.all([import("./village"), import("./forms")])
      .then(([{ mountVillage }, { form }]) => {
        if (closed) return;
        const model = form(
          Q.palettes[Q.palette(starter)],
          starter,
          0,
          -1,
          true,
          palette,
          charm,
          look.split(",").map(Number),
        );
        stop = mountVillage(
          el,
          places,
          tall,
          options.calm,
          options.battery ? 0 : options.quality,
          () => ready(false),
          { ...model, release: dispose },
          options.battery,
        );
        ready(true);
      })
      .catch(() => {
        if (!closed) ready(false);
      });
    return () => {
      closed = true;
      el.removeEventListener("webglcontextrestored", restored);
      stop?.();
    };
  }, [tall, options.calm, options.quality, options.battery, starter, look, palette, charm, epoch]);
  return (
    <>
      <div className="islandFit381" data-tall={tall}>
        <section
          className="island341"
          aria-label={tr("อาคารหมู่บ้าน")}
          data-tall={tall}
          style={{
            backgroundImage: online ? "none" : "url(/legacy34/" + (tall ? "grove" : "valley") + ".webp)",
          }}
        >
          <canvas
            key={epoch}
            aria-hidden
            data-paused={paused}
            ref={canvas}
            style={{ opacity: online ? 1 : 0 }}
          />
          {places.map(({ name, wide, tall: compact }, i) => {
            if (reveal < [10, 1, 5, 3, 0, 0, 0][i]) return null;
            const [x, y] = tall ? compact : wide;
            return (
              <button
                key={name}
                className="site341"
                data-index={i}
                style={{ left: x + "%", top: y + "%" }}
                aria-label={tr(name)}
                aria-description={hints[i]}
                data-new={counts[i] > (seen[i] ?? 0)}
                onPointerEnter={(ev) => {
                  if (ev.pointerType === "mouse") showTip(i);
                }}
                onFocus={() => showTip(i)}
                onBlur={() => showTip(-1)}
                onPointerDown={(ev) => {
                  held.current = false;
                  clearTimeout(timer.current);
                  if (ev.pointerType !== "mouse")
                    timer.current = setTimeout(() => {
                      held.current = true;
                      showTip(i);
                    }, 350);
                }}
                onPointerLeave={(ev) => {
                  clearTimeout(timer.current);
                  if (ev.pointerType === "mouse") showTip(-1);
                }}
                onPointerCancel={() => clearTimeout(timer.current)}
                onPointerUp={() => clearTimeout(timer.current)}
                onContextMenu={(e) => e.preventDefault()}
                onClick={(ev) => {
                  if (ev?.detail && held.current) {
                    held.current = false;
                    return;
                  }
                  showTip(-1);
                  if (i < counts.length && counts[i] !== seen[i]) {
                    const next = [...seen];
                    next[i] = counts[i];
                    record(next);
                    try {
                      localStorage.setItem(seenKey, JSON.stringify(next));
                    } catch {}
                  }
                  visit(i);
                }}
              >
                <span>{tr(name)}</span>
              </button>
            );
          })}
        </section>
      </div>
      <div className="villageTools348">
        <small aria-live="polite">{hints[tip] ?? tr("แตะอาคารเพื่อเข้า · กดค้างดูข้อมูล")}</small>
        {shortcuts}
      </div>
    </>
  );
}
function VillagePlanner({
  profile,
  save,
  lab,
}: {
  profile: Q.Profile;
  save: (id: number) => void;
  lab: boolean;
}) {
  const current = (lab ? profile.huntTarget : profile.setTarget) ?? -1;
  const [id, select] = useState(current >= 0 ? current : 0);
  const set = Q.relicSets[id],
    match = Q.mutations.find((m) => m.pair.includes(id));
  return (
    <section className="planner341">
      <h2>{lab ? "ห้องทดลอง" : "โรงตีเหล็ก"}</h2>
      <p>
        {lab
          ? "เลือก DNA เพื่อดูแหล่งล่าและผลเมื่อพัฒนา"
          : "เลือกเซตที่อยากประกอบ แล้วดูชิ้นส่วนที่ยังขาดในสมุดสะสม"}
      </p>
      <div className="choices341" data-lab={lab}>
        {(lab ? Q.organs : Q.relicSets.map((s) => s.name)).map((name, i) => (
          <button key={i} title={name} aria-label={name} aria-pressed={id === i} onClick={() => select(i)}>
            <img alt="" src={lab ? UX.organIcon(i) : UX.relicIcon(Q.relicSets[i].ids[3])} />
            {!lab && name}
            {current === i && <span>★</span>}
          </button>
        ))}
      </div>
      <div className="plan341" aria-live="polite">
        {lab ? (
          <>
            <b>{Q.organs[id]}</b>
            <p>
              Lv.1 · {Q.organText(id, 1)}
              <br />
              Lv.4 · {Q.organText(id, 4)}
            </p>
            <b>แหล่งล่า</b>
            <div className="prey341">
              {Q.names.map(
                (name, k) =>
                  Q.organFor(k) === id && (
                    <span key={k}>
                      <img alt="" src={src(k)} />
                      {name}
                      {profile.essence.includes(k) ? " ✓" : ""}
                    </span>
                  ),
              )}
            </div>
            {match && (
              <p>
                จับคู่ {Q.organs[match.pair.find((n) => n !== id)!]} · {match.name}
                <br />
                {match.tip}
              </p>
            )}
          </>
        ) : (
          <>
            <b>
              {set.name} · พบแล้ว {set.ids.filter((k) => profile.items.includes(k)).length}/4
            </b>
            <p>
              2 ชิ้น · {set.two}
              <br />3 ชิ้น · {set.three}
            </p>
            {set.ids.map((k) => (
              <div className="piece341" key={k}>
                <img alt="" src={UX.relicIcon(k)} />
                <span>
                  {profile.items.includes(k) ? "✓ " : ""}
                  {Q.relics[k][0]} · {Q.forgePrice(k)} ทอง<small>{Q.relics[k][1]}</small>
                </span>
              </div>
            ))}
          </>
        )}
      </div>
      <p>
        {lab
          ? "ปักหมุดบนเส้นทางของสายกลืนกินเมื่อเริ่มรอบใหม่ ยกเว้นรายวัน"
          : "เปิดแท็บเซตสมบัติในโรงช่างที่เซตนี้ ใช้ทองสร้างในรอบเมื่อมีชิ้นแรก ตำนานต้องมี 2 ชิ้น"}
      </p>
      <button className="main-action" onClick={() => save(current === id ? -1 : id)}>
        {current === id ? "ถอนหมุด" : lab ? "ปักหมุด DNA" : "ปักหมุดเซต"}
      </button>
    </section>
  );
}
function DownloadSave({
  source,
  onSaved,
}: {
  source: Pick<Session, "d" | "idx" | "file">;
  onSaved?: () => void;
}) {
  const tr = translator(source.d.options.language);
  const [error, setError] = useState(false);
  return (
    <>
      <button
        className="transfer348"
        onClick={async () => {
          try {
            const raw = await exportJournal(source);
            const url = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "Slime-Eater-Save-" + source.file + "-" + Q.dayKey() + ".json";
            document.body.appendChild(link);
            link.click();
            link.remove();
            onSaved?.();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            setError(false);
          } catch {
            setError(true);
          }
        }}
      >
        {tr("ดาวน์โหลดเซฟ")} {source.file}
      </button>
      {error && <small role="alert">ดาวน์โหลดไม่ได้ ลองเปิดในเบราว์เซอร์หลัก</small>}
    </>
  );
}
function SaveDesk({
  files,
  cleared,
  close,
  refresh,
}: {
  files: (Session | null)[];
  cleared: number;
  close: () => void;
  refresh: () => void;
}) {
  const [candidate, set] = useState<Transfer | null>(null),
    [note, say] = useState(""),
    [busy, wait] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => openDialog(ref.current), []);
  return (
    <dialog className="saveDesk348" ref={ref} {...dismissDialog(close)} aria-label="จัดการเซฟ">
      <header>
        <h2>จัดการเซฟ</h2>
        <button onClick={close} aria-label="ปิดหน้าจัดการเซฟ">
          ×
        </button>
      </header>
      <p>
        ไฟล์เก็บความคืบหน้า รอบค้าง และการตั้งค่าของช่องนั้น ใช้ย้ายเครื่องได้โดยนำกลับเข้าช่องเดิมเท่านั้น
      </p>
      {files.map((s, i) => {
        const file = fileIds[i];
        if (!canOpenFile(s, cleared) && s) return null;
        let canUndo = false;
        try {
          canUndo = !!localStorage.getItem(fileKey(file) + "-before-import");
        } catch {}
        return (
          <section key={file}>
            <b>
              เซฟ {file} · {file === 2 ? "ทดลองบิลด์" : "การผจญภัยของฉัน"}
            </b>
            {s && (
              <small>
                Lv.{Q.level(s.d.p)} · {s.d.p.achievements?.length} เหรียญ · {s.d.slots.filter(Boolean).length}{" "}
                รอบค้าง
              </small>
            )}
            <div>
              {s && <DownloadSave source={s} />}
              {canUndo && (
                <button
                  disabled={busy}
                  onClick={() => {
                    try {
                      const prev = previousTransfer(file);
                      if (!prev) throw Error();
                      set(prev);
                      say("ตรวจข้อมูลก่อนย้อนกลับ");
                    } catch {
                      say("อ่านสำเนาเดิมไม่ได้");
                    }
                  }}
                >
                  ย้อนก่อนนำเข้า
                </button>
              )}
            </div>
          </section>
        );
      })}
      <label className="file348">
        {busy ? "กำลังตรวจเซฟ…" : "เลือกไฟล์เซฟ .json เพื่อนำเข้า"}
        <input
          aria-label="เลือกไฟล์เซฟ"
          type="file"
          accept=".json,application/json"
          disabled={busy}
          onChange={async (e) => {
            const f = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            if (!f) return;
            wait(true);
            set(null);
            say("");
            try {
              if (f.size > maxJournalSize) throw Error("ไฟล์ใหญ่เกิน 8 MB");
              set(await decodeTransfer(await f.text()));
            } catch (err) {
              say(err instanceof Error ? err.message : "อ่านไฟล์ไม่ได้");
            } finally {
              wait(false);
            }
          }}
        />
      </label>
      {note && <p role="status">{note}</p>}
      {candidate && (
        <section className="confirm348">
          <b>แทนที่เซฟ {candidate.file} บนเครื่องนี้?</b>
          <p>
            {new Date(candidate.created).toLocaleString("th-TH")} · Lv.{Q.level(candidate.d.p)} ·{" "}
            {candidate.d.p.achievements?.length} เหรียญ
          </p>
          <small>
            {candidate.d.slots
              .map((r, i) => (r ? Q.modes[i][0] + " ชั้น " + r.floor : ""))
              .filter(Boolean)
              .join(" · ") || "ไม่มีรอบค้าง"}
          </small>
          <p>จะเก็บสำเนาก่อนนำเข้าครั้งล่าสุดไว้ 1 ชุด</p>
          <div>
            <button onClick={() => set(null)}>ยกเลิก</button>
            <button
              onClick={() => {
                try {
                  const backup = installTransfer(candidate);
                  refresh();
                  set(null);
                  say(
                    "นำเข้าเซฟ " +
                      candidate.file +
                      " แล้ว" +
                      (backup ? "" : " · พื้นที่ไม่พอสำหรับสำเนาสำรอง"),
                  );
                } catch {
                  say("นำเข้าไม่ได้ โปรดตรวจไฟล์และพื้นที่ว่าง");
                }
              }}
            >
              ยืนยันแทนที่เซฟ {candidate.file}
            </button>
          </div>
        </section>
      )}
    </dialog>
  );
}

type AudioRef = { current: ReturnType<typeof createMixer> | null };
function useGameAudio(audio: AudioRef, o: Preferences, z: number, scene: Scene39) {
  const { track, intensity } = scene;
  useEffect(() => {
    audio.current?.mix(o, z, { track, intensity });
  }, [audio, o, z, track, intensity]);
  return function unlock() {
    if (typeof AudioContext === "undefined" || typeof document === "undefined" || document.hidden) return;
    try {
      if (!audio.current) {
        audio.current = createMixer(new AudioContext(), conductor);
        audio.current.mix(o, z, scene);
      }
      audio.current.wake();
      return audio.current;
    } catch {
      return;
    }
  };
}
function useLanguage(language: Language = "th") {
  useEffect(() => {
    if (typeof document !== "undefined" && document.documentElement) document.documentElement.lang = language;
  }, [language]);
  return translator(language);
}
function Title({
  enter,
  audio,
  lastFile,
}: {
  lastFile: FileId;
  enter: (s: Session, a: Arrival) => void;
  audio: AudioRef;
}) {
  const [files, setFiles] = useState<(Session | null)[]>([]);
  const [desk, manage] = useState(false);
  const [active, setActive] = useState<FileId>(lastFile);
  const [cleared, setCleared] = useState(0);
  function refresh() {
    const snapshots = fileIds.map((id) => {
      try {
        return readFile(id);
      } catch {
        return null;
      }
    });
    const highest = unlockedFloor(snapshots);
    let last = lastFile;
    try {
      const prev = Number(localStorage.getItem(lastFileKey));
      if (isFileId(prev)) last = prev;
    } catch {}
    setFiles(snapshots);
    setCleared(highest);
    setActive(
      canOpenFile(snapshots[last - 1], highest)
        ? last
        : (snapshots.find((f) => canOpenFile(f, highest))?.file ?? 1),
    );
  }
  useEffect(() => {
    refresh();
    window.addEventListener?.("storage", refresh);
    return () => window.removeEventListener?.("storage", refresh);
  }, [lastFile]);
  const selected = files[active - 1];
  const checkpoint = selected?.d.slots[selected.idx];
  const path = checkpoint?.primary ?? 11;
  const o = selected?.d.options ?? prefs;
  useLanguage(o.language);
  const unlock = useGameAudio(audio, o, -1, scene39("menu"));
  return (
    <main
      onPointerDownCapture={() => unlock()}
      onKeyDownCapture={() => unlock()}
      className={"quest title34 ui38" + (o.calm ? " still" : "")}
    >
      <Theatre
        title
        g={Q.palette(path)}
        starter={path}
        pieces={selected?.d.p.dress?.pieces}
        preview={checkpoint ? Q.formLevel(checkpoint) : 2}
        run={null}
        options={o}
        cue={null}
        paused={desk}
        onTarget={() => {}}
      />
      <div className="sky-shade" />
      <div className="brand40">
        <img src="/atlas40/brand.svg" alt="Slime Eater" />
        <span>RPG</span>
      </div>
      <StartBook
        active={active}
        cleared={cleared}
        files={files}
        language={o.language}
        manage={() => manage(true)}
        enter={(session, arrival) => {
          unlock()?.mix(session.d.options, 0, scene39("town"));
          enter({ ...session, deviceClears: cleared }, arrival);
        }}
      />
      {desk && <SaveDesk files={files} cleared={cleared} close={() => manage(false)} refresh={refresh} />}
    </main>
  );
}
function Studio({
  p,
  o,
  picked,
  exit,
  sound,
}: {
  p: Q.Profile;
  o: Preferences;
  picked: number;
  exit: (dress?: Q.Dress) => void;
  sound: () => void;
}) {
  const [draft, set] = useState(p.dress ?? Q.plainDress()),
    [section, select] = useState(0),
    [path, model] = useState(picked),
    [level, stage] = useState(0);
  const earned = p.achievements ?? [],
    count = earned.length;
  const entry = p.legacy!.paths[path];
  const locked = draft.pieces.findIndex((id, i) => Q.wardrobe[i][id][1] > count);
  const title = Q.achievements[draft.title];
  return (
    <main className={"quest studio345 ui38" + (o.calm ? " still" : "")} data-path={path}>
      <div className="mirror345">
        <Theatre
          studio
          g={Q.palette(path)}
          aurora={entry.palette}
          crown={entry.charm}
          pieces={draft.pieces}
          starter={path}
          preview={level}
          run={null}
          options={o}
          paused={false}
          cue={null}
          onTarget={() => {}}
        />
        <div className="name345">
          {title && (
            <>
              <img alt="" src={"/icons/achievement/" + draft.title + ".svg"} />
              {title.name}
            </>
          )}
          {!title && "ลากสไลม์เพื่อหมุน"}
        </div>
      </div>
      <section className="tailor345">
        <header>
          <h1>ห้องแต่งตัว</h1>
          <span>◆ {count}/100</span>
          <button onClick={() => exit()}>ยกเลิก</button>
        </header>
        <div className="fitting345">
          <div className="pair345">
            <select aria-label="สายตัวอย่าง" value={path} onChange={(e) => model(+e.target.value)}>
              {Q.titles.map((name, i) => (
                <option key={i} value={i}>
                  {pathLabel(i)}
                </option>
              ))}
            </select>
            <select aria-label="ร่างตัวอย่าง" value={level} onChange={(e) => stage(+e.target.value)}>
              {[1, 2, 5, 20].map((n, i) => (
                <option key={i} value={i}>
                  ลองร่าง Lv.{n}
                </option>
              ))}
            </select>
          </div>
          <div className="rail345">
            {Q.dressSlots.map((name, i) => (
              <button
                key={name}
                aria-pressed={i === section}
                onClick={() => {
                  select(i);
                  sound();
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="swatches345">
            {Q.wardrobe[section].map(([name, n], i) => (
              <button
                key={name}
                aria-pressed={draft.pieces[section] === i}
                onClick={() => {
                  const pieces = [...draft.pieces];
                  pieces[section] = i;
                  set({ ...draft, pieces });
                  sound();
                }}
              >
                {i === 0 ? (
                  <span aria-hidden>∅</span>
                ) : section === 0 ? (
                  <PixelArt name={"scarf" + (i - 1)} size={48} />
                ) : (
                  <img alt="" src={"/icons/style/" + (section * 5 + i - 1) + ".svg"} />
                )}
                <b>{name}</b>
                <small>
                  {n > count
                    ? "ลอง · " + n + " เหรียญ"
                    : draft.pieces[section] === i
                      ? "✓ เลือกอยู่"
                      : "ใช้ได้"}
                </small>
              </button>
            ))}
          </div>
          <label>
            ฉายา
            <select
              aria-label="เลือกฉายา"
              value={draft.title}
              onChange={(e) => set({ ...draft, title: +e.target.value })}
            >
              <option value={-1}>ไม่แสดง</option>
              {earned.map((id) => (
                <option key={id} value={id}>
                  {Q.achievements[id].name}
                </option>
              ))}
            </select>
          </label>
          <small aria-live="polite">
            {locked < 0
              ? "ใช้ทุกสายและทุกร่างในเซฟนี้ · ไม่มีผลต่อค่าสถานะ"
              : "กำลังลอง " +
                Q.wardrobe[locked][draft.pieces[locked]][0] +
                " · ขาดอีก " +
                (Q.wardrobe[locked][draft.pieces[locked]][1] - count) +
                " เหรียญ"}
          </small>
        </div>
        <footer>
          <button onClick={() => set(Q.plainDress())}>คืนชุดพื้นฐาน</button>
          {locked < 0 ? (
            <button className="apply345" onClick={() => exit(Q.fitDress(p, draft))}>
              บันทึกชุด
            </button>
          ) : (
            <button
              onClick={() => {
                set(Q.fitDress(p, draft));
                select(locked);
              }}
            >
              ถอดของที่ยังล็อก
            </button>
          )}
        </footer>
      </section>
    </main>
  );
}

function FirstLesson({
  language,
  exit,
  guide,
  progress,
  onAdvance,
  start,
}: {
  language?: Language;
  exit: () => void;
  guide: () => void;
  progress: Training;
  onAdvance: (count: number, action: number) => void;
  start?: () => void;
}) {
  const [demo, setDemo] = useState(() => {
    const n = Q.firstAdventure();
    if (progress.lesson < 4)
      for (const action of [-2, -1, -4].slice(0, progress.lesson)) Q.lessonStep(n, action);
    return n;
  });
  const [feedback, say] = useState("");
  const tr = translator(language);
  const en = language === "en";
  const wolf = demo.enemies[0];
  const step = demo.screen === "reward" ? 4 : demo.screen === "map" ? 5 : demo.turn;
  const text = [
    [
      "หมาป่าชาร์จ! ลองใช้เกราะเจลในเทิร์นนี้เพื่อลดความเสียหาย",
      "The wolf is charging. Use Gel shield to defend this turn.",
    ],
    [
      "พ้นท่าชาร์จแล้ว ลองกระแทกเมือกเพื่อลด HP ให้ถึงขีดม่วง",
      "Charge blocked! Bash the wolf down to the purple mark.",
    ],
    [
      "HP อยู่ในระยะแล้ว กลืนเพื่อชนะและรับแก่นไปใช้ในศึกหน้า",
      "In range! Devour to win and claim a core for the next fight.",
    ],
    tips40.reward,
    [
      "พร้อมแล้ว! ใช้เกราะรับท่าหนัก แล้วกลืนเมื่อ HP ถึงขีดม่วง",
      "Ready! Block heavy attacks and devour at the purple mark.",
    ],
  ][step - 1][en ? 1 : 0];
  function perform(action: number) {
    const copy = structuredClone(demo);
    if (!Q.lessonStep(copy, action)) {
      say(en ? "Try the highlighted move. No turn spent." : "ลองท่าที่มีดาวกำกับได้เลย ยังไม่เสียเทิร์น");
      return;
    }
    say(
      step === 4
        ? (en ? "Reward" : "ได้รับ") +
            " · " +
            (action === 0
              ? "+" + (copy.hp - demo.hp) + " HP"
              : action === 1
                ? tr("เพลิง") + " Lv." + copy.rank[0]
                : "+" + (copy.power - demo.power) + " ATK")
        : "",
    );
    setDemo(copy);
    onAdvance(step, action);
  }
  const options =
    step === 4 ? ["ย่อยสลาย", "กลืนกินเพื่อเติบโต", "ดูดซับพลัง"] : ["เกราะเจล", "กระแทกเมือก", "กลืนกิน"];
  return (
    <section className="lesson40">
      <h2>
        {tr("บทฝึกแรก")} · {Math.min(step, 4)}/4
      </h2>
      <div className="steps421" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} data-done={step > i} data-active={step === i}>
            {(en ? ["Guard", "Bash", "Devour", "Reward"] : ["ป้องกัน", "โจมตี", "กลืนกิน", "รางวัล"])[i - 1]}
          </span>
        ))}
      </div>
      <small>
        {en
          ? "Practice · Your run and score stay unchanged."
          : "สนามจำลอง · ฝึกได้โดยไม่กระทบรอบจริงและคะแนน"}
      </small>
      <div className="lessonStage40">
        <div>
          <img src={formImage(0, 0)} alt="" />
          <b>
            HP {demo.hp}/{demo.max}
          </b>
        </div>
        {wolf ? (
          <div>
            <b>
              {tr(Q.intent(demo, wolf).label)} {Q.intent(demo, wolf).amount}
            </b>
            <img src={src(wolf.id)} alt={Q.names[wolf.id]} />
            <div className="lessonBar40">
              <i style={{ width: (100 * wolf.hp) / wolf.max + "%" }} />
              <em style={{ left: (100 * Q.threshold(demo, wolf)) / wolf.max + "%" }} />
            </div>
            <b>
              HP {wolf.hp} · {tr("กลืนกิน")} ≤ {Q.threshold(demo, wolf)}
            </b>
          </div>
        ) : (
          <div>
            <img src={UX.hudIcon("crown")} alt="" />
            <b>{step === 4 ? tr("เลือก 1 จาก 3") : "✓"}</b>
          </div>
        )}
      </div>
      <p aria-live="polite">{text}</p>
      {step < 5 ? (
        options.map((name, i) => (
          <button
            className="line-choice"
            data-best={step === i + 1}
            aria-label={tr(name)}
            key={name}
            onClick={() => perform(step === 4 ? i : [-2, -1, -4][i])}
          >
            <img
              className="stamp27"
              alt=""
              src={
                step === 4
                  ? [UX.coreIcon("heal"), formImage(0, 1), UX.coreIcon("power")][i]
                  : UX.skillIcon([-2, -1, -4][i], 0)
              }
            />
            <b>
              {step === i + 1 ? "★ " : ""}
              {tr(name)}
            </b>
            <small>
              {step === 4
                ? ["HP / MP", "Lv. +1", "ATK +2"][i]
                : i === 0
                  ? "+" + Q.skill(demo, -2).block
                  : i === 1
                    ? "−" + Q.skill(demo, -1).damage
                    : "≤ " + Q.threshold(demo, wolf)}
            </small>
          </button>
        ))
      ) : (
        <>
          {start && (
            <button className="main-action" onClick={start}>
              {en ? "Start Adventure" : "เริ่มผจญภัย"}
            </button>
          )}
          <button className={start ? "minor" : "main-action"} onClick={guide}>
            {tr("คู่มือ 12 สาย")}
          </button>
        </>
      )}
      {feedback && <p role="status">{feedback}</p>}
      {step < 5 && (
        <button className="minor" onClick={exit}>
          {tr("ข้ามบทฝึก")}
        </button>
      )}
    </section>
  );
}
export default function Page() {
  useEffect(attachInterface, []);
  const audio = useRef<ReturnType<typeof createMixer> | null>(null);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const visibility = () => (document.hidden ? audio.current?.hide() : audio.current?.wake());
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      audio.current?.close();
      audio.current = null;
    };
  }, []);
  const [lastFile, remember] = useState<FileId>(1);
  const [arrival, arrive] = useState<Arrival>("town");
  const [session, select] = useState<Session | null>(null);
  return session ? (
    <Game
      audio={audio}
      key={session.file}
      session={session}
      arrival={arrival}
      leave={() => {
        remember(session.file);
        select(null);
      }}
    />
  ) : (
    <Title
      lastFile={lastFile}
      audio={audio}
      enter={(next, entry) => {
        try {
          localStorage.setItem(lastFileKey, String(next.file));
        } catch {}
        arrive(entry);
        select(next);
      }}
    />
  );
}
function SettingsSections({ tr, children }: { tr: (key: string) => string; children: ReactNode[] }) {
  const [group, setGroup] = useState(0);
  return (
    <div className="settings40">
      <div role="group" className="sections40" aria-label={tr("ตั้งค่าเกม")}>
        {["ภาพและเกม", "เสียง", "ข้อมูลเซฟ"].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-controls={"settings40-" + i}
            aria-pressed={group === i}
            onClick={() => setGroup(i)}
          >
            <img alt="" src={["/atlas40/display.svg", "/atlas40/sound.svg", "/atlas40/save.svg"][i]} />
            {tr(label)}
          </button>
        ))}
      </div>
      {children.map((part, i) => (
        <section key={i} id={"settings40-" + i} hidden={group !== i}>
          {part}
        </section>
      ))}
    </div>
  );
}
function Game({
  session,
  leave,
  audio,
  arrival,
}: {
  audio: AudioRef;
  session: Session;
  leave: () => void;
  arrival: Arrival;
}) {
  const { file, d, idx, classic } = session;
  const key = fileKey(file);
  const [data, setData] = useState<Data>(d),
    [bad, setBad] = useState(false);
  const [r, show] = useState<Q.Run | null>(arrival === "continue" ? d.slots[idx] : null),
    [m, mode] = useState(idx),
    [starter, startAs] = useState(d.slots[idx]?.primary ?? (d.training?.guided ? 0 : 11));
  const [node, setNode] = useState(0),
    [held, setHeld] = useState(0);
  const [aim, setAim] = useState<number | null>(null);
  function aiming(s: number) {
    const show = () => setAim(s),
      hide = () => setAim(null);
    return {
      onFocus: show,
      onBlur: hide,
      onPointerEnter: show,
      onPointerDown: show,
      onPointerLeave: hide,
      onPointerCancel: hide,
      onPointerUp: hide,
    };
  }
  const hold = useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    didHold = useRef(false);
  function cancelHold() {
    clearTimeout(hold.current);
  }
  useEffect(() => cancelHold, []);
  const [guidePath, setGuidePath] = useState(11);
  const [practiceBuild, configure] = useState<Q.PracticeBuild>({ level: 3, second: -1, organ: -1 });
  const [drill, chooseDrill] = useState(1);
  const [panel, open] = useState<Panel>(
      arrival === "training" ? "lesson40" : arrival === "lessons" ? "course421" : null,
    ),
    [bench, setBench] = useState(0),
    [bossZone, setBossZone] = useState(0),
    [hiddenBoss, setHiddenBoss] = useState(false),
    [phase, setPhase] = useState(1),
    [base, setBase] = useState(5),
    [tab, setTab] = useState(0),
    [subTab, setSubTab] = useState(0),
    [msg, message] = useState(session.recovered ? "กู้ข้อมูลจากเซฟสำรองแล้ว" : ""),
    [hoverLane, setHoverLane] = useState<number | null>(null),
    [ascension, setAscension] = useState(0),
    [challenge, setChallenge] = useState(idx === 6 ? (d.slots[6]?.v.trialCode ?? 0) : 0),
    [seedText, setSeedText] = useState(""),
    [showSeed, setShowSeed] = useState(false),
    [playerName, setPlayerName] = useState(session.player),
    [submitted, setSubmitted] = useState(false),
    [boardMode, setBoardMode] = useState(4),
    [board, setBoard] = useState<BoardEntry[]>([]),
    [offline, setOffline] = useState(false),
    [boardLoading, setBoardLoading] = useState(false);
  const [cue, setCue] = useState<Cue | null>(null),
    [busy, wait] = useState(false);
  const [moment, showMoment] = useState<Moment | null>(null);
  const finishNow = useRef<(() => void) | null>(null);
  const extraAudio = useRef<ReturnType<typeof setTimeout>[]>([]);
  const modal = useRef<HTMLDialogElement>(null);
  const controls = useRef<HTMLElement>(null);
  const lock = useRef(false),
    timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const { p, options: o, slots } = data;
  const lessons = data.training ?? training();
  const guiding = file !== 2 && lessons.guided && lessons.cleared < 10;
  const highestChapter = file === 2 ? 4 : courseAt.filter((f) => lessons.cleared >= f).length - 1;
  function saveTraining(patch: Partial<Training>) {
    if (file !== 2) store({ ...data, training: { ...lessons, ...patch } });
  }
  function completeDrill(id: number, patch: Partial<Training> = {}) {
    saveTraining({ ...patch, drills: [...new Set([...lessons.drills, id])] });
  }
  function showAll() {
    store({ ...data, training: { ...lessons, guided: false }, options: { ...o, simple: false } });
  }
  function study(id: number) {
    if (id > highestChapter) return;
    chooseDrill(id);
    open(id === 0 ? "lesson40" : "drill421");
  }
  const tr = useLanguage(o.language);
  const [styles42, setStyles42] = useState(() => Array<number>(12).fill(0));
  const [picker, setPicker] = useState(0),
    [collectionFilter, setCollectionFilter] = useState(0);
  const [preview, setPreview] = useState(0);
  const [dressing, dressUp] = useState(false);
  const wasDressing = useRef(false);
  useEffect(() => {
    if (!dressing && wasDressing.current && typeof document !== "undefined")
      document.querySelector<HTMLElement>("[data-dress]")?.focus();
    wasDressing.current = dressing;
  }, [dressing]);
  const [town, setTown] = useState(arrival !== "continue"),
    [statue, setStatue] = useState(starter),
    [trainee, setTrainee] = useState(starter);
  const inVillage = town && !r;
  const saved = slots[m],
    z = r ? Q.zone(r) : 0,
    fight = r?.screen === "battle",
    end = r && (r.screen === "clear" || r.screen === "loss");
  const e = r?.enemies[r.target],
    form = r ? Q.formLevel(r) : 0;
  const picked = m === 4 ? Q.dailyPath(Q.dayKey()) : starter;
  const active = r?.primary ?? picked;
  const pathEntry = p.legacy!.paths[picked],
    permanentLevel = Q.pathLevel(pathEntry.xp);
  function previewPath(t: number) {
    if (m === 4) mode(0);
    startAs(t);
    setPreview(0);
    setPicker(0);
    setTown(false);
    open(null);
    sfx("evolve");
  }
  const g = Q.palette(active);
  const heroName = form === 3 ? Q.legends[active] : form ? Q.forms[active][form - 1] : pathLabel(active);
  const feast = r && Q.feastStatus(r);
  const portrait = formImage(active, form);
  const lev = Q.level(p);
  const stars = Q.synergies.filter(([a, b]) => r && Q.synergy(r, a, b));
  function notify(text: string) {
    message(text);
  }
  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => message(""), 2400);
    return () => clearTimeout(id);
  }, [msg]);
  useEffect(() => {
    return () => {
      clearTimeout(timeout.current);
      extraAudio.current.forEach(clearTimeout);

      clearTimeout(hold.current);
    };
  }, []);
  function store(d: Data, idx = m) {
    setData(d);
    try {
      const copied = writeFile(file, d, idx);
      setBad(false);
      if (!copied) notify("บันทึกเกมแล้ว แต่พื้นที่ไม่พอสำหรับเซฟสำรอง");
    } catch {
      setBad(true);
    }
  }
  const sounding = !o.muted && (o.audio || o.music || o.ambient || o.uiAudio);
  const boss = r?.enemies.find((foe) => Q.boss(foe.id) && foe.hp > 0);
  const scene = scene39(
    r ? (r.screen === "clear" ? "ending" : "run") : inVillage ? "town" : "menu",
    z,
    fight,
    boss,
  );
  const unlock = useGameAudio(audio, o, z, scene);
  function sfx(event: SoundEvent, path = active, other = -1) {
    if (!sounding) return;
    try {
      unlock()?.effect(event, path, other);
    } catch {}
  }
  const previousPanel = useRef<Panel>(null);
  useEffect(() => {
    if (previousPanel.current !== panel) {
      const event = panel && Object.hasOwn(cues39, panel) ? (panel as SoundEvent) : panel ? "tap" : "back";
      audio.current?.effect(event);
      previousPanel.current = panel;
    }
  }, [panel, audio]);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const cancel = () => {
      if (document.hidden) {
        extraAudio.current.forEach(clearTimeout);
        extraAudio.current = [];
      }
    };
    document.addEventListener("visibilitychange", cancel);
    return () => document.removeEventListener("visibilitychange", cancel);
  }, []);
  const panelOpen = !!panel;
  useEffect(() => (panelOpen ? openDialog(modal.current) : undefined), [panelOpen]);
  useEffect(() => {
    if (!panel) return;
    modal.current?.scrollTo(0, 0);
    modal.current?.querySelector?.<HTMLElement>(".inside6")?.scrollTo?.(0, 0);
    modal.current?.querySelector?.<HTMLElement>(".x6")?.focus({ preventScroll: true });
  }, [panel]);
  useEffect(() => {
    window.scrollTo(0, 0);
    controls.current?.scrollTo?.(0, 0);
  }, [r?.screen, r?.floor, inVillage]);
  const combatPath = fight ? r?.primary : undefined;
  useEffect(() => {
    const host = controls.current?.parentElement;
    if (!host || combatPath === undefined || typeof ResizeObserver === "undefined") return;
    const fit = () => {
      const frame = battleFrame(host.clientWidth, host.clientHeight, combatPath);
      host.style.setProperty("--panel38", frame.panel + "px");
      host.style.setProperty("--gauge38", frame.gauge + "px");
      host.style.setProperty("--row38", frame.gap + "px");
    };
    const observer = new ResizeObserver(fit);
    observer.observe(host);
    fit();
    return () => {
      observer.disconnect();
      for (const token of ["--panel38", "--gauge38", "--row38"]) host.style.removeProperty(token);
    };
  }, [combatPath]);
  function train() {
    setCue(null);
    open(null);
    const practice = Q.practice(trainee, bossZone, phase, hiddenBoss, practiceBuild);
    showMoment(momentFor(null, practice, o, nowMs(), Q));
    show(practice);
    sfx("boss", Q.zone(practice));
  }
  function apply(n: Q.Run, prev: Q.Run | null = r) {
    showMoment(momentFor(prev, n, o, nowMs(), Q));
    if (n.screen === "loss") sfx("loss");
    else if (n.screen === "clear") sfx("win");
    else if (prev?.screen === "battle" && n.screen === "reward") sfx(n.room === "boss" ? "win" : "coin");
    else if (
      prev?.screen === "battle" &&
      n.enemies.some((x) => Q.boss(x.id) && x.phase > (prev.enemies.find((y) => y.id === x.id)?.phase ?? 3))
    )
      sfx("phase");
    else if (prev && Q.formLevel(n) > Q.formLevel(prev)) sfx("evolve");
    else if (
      prev &&
      n.screen === "battle" &&
      n.turn === prev.turn &&
      ((!prev.v.used && n.v.used) || (n.v.played && !prev.v.played))
    )
      sfx("equip");
    if (n.v.practice) {
      show(n);
      return;
    }
    // Only the current run and profile can change. Other slots are immutable snapshots.
    const next = { ...data, slots: [...slots], p: structuredClone(p) };
    Q.track(next.p, n, prev);
    offerBackup(next, prev, n);
    trackTraining(next, n);
    const unlocked = unlockAt.indexOf(next.training?.cleared as (typeof unlockAt)[number]);
    if (
      file !== 2 &&
      unlocked > 1 &&
      next.training!.cleared > lessons.cleared &&
      (session.deviceClears ?? 0) < next.training!.cleared
    ) {
      notify(
        o.language === "en"
          ? "Save " + (unlocked + 1) + " unlocked"
          : "เปิดเซฟ " + (unlocked + 1) + " แล้ว · ดูได้ที่หน้าเริ่มเกม",
      );
    }
    const viewed = prev && o.simple && Q.firstHint(prev);
    if (
      viewed &&
      !data.hintsSeen?.includes(viewed) &&
      (prev?.turn !== n.turn || prev.screen !== n.screen || prev.floor !== n.floor)
    )
      next.hintsSeen = [...(data.hintsSeen ?? []), viewed];
    const finished = n.screen === "loss" || n.screen === "clear";
    next.slots[n.mode] = finished ? null : n;
    if (Q.level(next.p) > lev) notify("เลเวล " + Q.level(next.p) + " · ได้รับแต้มพรสวรรค์");
    const fresh = next.p.achievements?.filter((id) => !p.achievements?.includes(id)) ?? [];
    if (fresh.length) sfx("achievement");
    else if (Q.level(next.p) > lev) sfx("levelUp");
    if (prev && n.relics.length > prev.relics.length) {
      const added = n.relics.find((id) => !prev.relics.includes(id)) ?? 0;
      sfx(tier(added) === 4 ? "legendary" : tier(added) >= 2 ? "rare" : "loot");
    }
    if (fresh.length) {
      const talent = fresh.filter((id) => id < 18).length;
      notify(
        "ฉายาใหม่ · " +
          Q.achievements[fresh[0]].name +
          (fresh.length > 1 ? " และอีก " + (fresh.length - 1) : "") +
          (talent ? " · แต้มพรสวรรค์ +" + talent : ""),
      );
    }
    store(next, n.mode);
    show(n);
  }
  function update(edit: (n: Q.Run) => void) {
    if (!r || busy || end) return;
    const n = structuredClone(r);
    edit(n);
    apply(n);
  }
  function launch(customSeed?: number) {
    setTown(false);
    open(null);
    setCue(null);
    setSubmitted(false);
    const parsed =
      customSeed !== undefined
        ? customSeed
        : seedText.trim()
          ? Math.abs(parseInt(seedText.replace(/\D/g, ""), 10) || 0) || randomSeed()
          : randomSeed();
    const n = Q.start(
      m,
      p,
      picked,
      parsed,
      Q.dayKey(),
      m === 4 ? 0 : ascension,
      base,
      challenge,
      styles42[m === 4 ? Q.dailyPath(Q.dayKey()) : picked],
    );
    apply(n, null);
    sfx("route");
  }
  useEffect(() => {
    if (panel !== "codex" || r || tab !== 0 || subTab !== 1) return;
    let live = true;
    const runFetch = async () => {
      await Promise.resolve();
      if (!live) return;
      setBoardLoading(true);
      setBoard([]);
      setOffline(false);
      try {
        const res = await fetch("/api/leaderboard?mode=" + boardMode + "&day=" + Q.dayKey());
        if (!res.ok) throw Error("offline");
        const json = (await res.json()) as { source?: string; entries?: BoardEntry[] };
        if (!Array.isArray(json.entries)) throw Error("bad board");
        if (live) {
          setBoard(json.entries);
          setOffline(json.source !== "d1");
        }
      } catch {
        if (live) setOffline(true);
      } finally {
        if (live) setBoardLoading(false);
      }
    };
    void runFetch();
    return () => {
      live = false;
    };
  }, [panel, r, tab, subTab, boardMode]);
  async function submitScore(n: Q.Run) {
    if (file === 2 || n.v.practice || submitted || typeof fetch !== "function") return;
    const clean = playerName.trim() || "นักกลืนกินนิรนาม";
    try {
      localStorage.setItem(playerKey(file), clean);
    } catch {}
    try {
      const res = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: n.mode,
          day: n.day,
          player: clean,
          path: n.primary,
          secondary: Q.secondary(n),
          score: n.score,
          floor: n.floor,
          ascension: n.ascension || 0,
          seed: n.worldSeed,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        const result = (await res.json()) as { source?: string };
        notify(
          result.source === "d1"
            ? "ส่งคะแนนขึ้นตารางอันดับแล้ว!"
            : "ตารางอันดับในเครื่อง (Offline) · บันทึกชั่วคราว",
        );
        sfx("win");
      } else notify(n.mode === 4 && n.day !== Q.dayKey() ? "หมดเวลาส่งคะแนนรายวันแล้ว" : "ส่งคะแนนไม่สำเร็จ");
    } catch {
      notify("ตารางอันดับในเครื่อง (Offline) · ส่งคะแนนไม่ได้");
    }
  }
  function resume(n: Q.Run) {
    setTown(false);
    if (n.mode === 6) setChallenge(n.v.trialCode);
    setAim(null);
    startAs(n.primary);
    setHoverLane(null);
    // Save the active pointer immediately, even if the user reloads before taking a turn.
    try {
      writeRecent(file, n.mode);
    } catch {
      notify("จำโหมดล่าสุดไม่ได้");
    }
    setCue(null);
    showMoment(null);
    mode(n.mode);
    open(null);
    show(n);
    sfx("select");
  }
  function home() {
    setCue(null);
    showMoment(null);
    show(null);
    open(null);
    if (r && !r.v.practice) startAs(r.primary);
    sfx("select");
  }
  // Compute the command once; both the timer and manual skip consume this same result.
  function present(n: Q.Run, phrase: Cue) {
    showMoment(null);
    const ms = duration(o);
    if (!ms) {
      apply(n);
      return;
    }
    lock.current = true;
    wait(true);
    setCue({ ...phrase, ms });
    const finish = () => {
      if (finishNow.current !== finish) return;
      finishNow.current = null;
      clearTimeout(timeout.current);
      extraAudio.current.forEach(clearTimeout);
      extraAudio.current = [];
      setCue(null);
      lock.current = false;
      wait(false);
      apply(n);
    };
    finishNow.current = finish;
    timeout.current = setTimeout(finish, ms);
  }
  function act(s: number) {
    setAim(null);
    if (!r || !e || lock.current) return;
    const n = structuredClone(r);
    const original = [...n.enemies];
    const responses: Q.ResponseEvent[] = [];
    if (s === -4) Q.eat(n);
    else Q.act(n, s, responses);
    if (
      n.turn === r.turn &&
      n.screen === r.screen &&
      n.v.chain.length === r.v.chain.length &&
      n.v.artifact === r.v.artifact &&
      n.v.freeBolt === r.v.freeBolt &&
      n.eaten === r.eaten
    )
      return;
    const target = n.enemies.find((a) => a === original[r.target]);
    const sk = s === -4 ? { t: 11, guard: false } : Q.skill(r, s);
    const replies = responses.filter((event) => event.kind !== "evade");
    const isCrit = s !== -4 && n.v.lastCrit;
    const isWeak = s !== -4 && s !== -2 && Q.weak[e.element] === sk.t;
    const blockedAmt = replies.reduce((sum, event) => sum + event.blocked, 0);
    const healedAmt = Math.max(0, n.hp - r.hp);
    const source = replies.find((event) => event.lost > 0) ?? replies[0];
    const replySource = source ? original.indexOf(source.foe) : -1;
    const feedback = reactions(r, original);
    const phrase: Cue = {
      target: r.target,
      token: nowMs(),
      type: s,
      mutation: s >= 0 ? r.v.blooms[s] : undefined,
      reactions: feedback,
      dodged: replies.some((event) => event.kind === "dodge"),
      hitTaken: replies.reduce((sum, event) => sum + event.lost, 0),
      evaded: responses.filter((event) => event.kind === "evade").map((event) => original.indexOf(event.foe)),
      feast:
        s === -4 &&
        (Q.boss(e.id) || e.mod >= 0 || Q.miniBoss(e.id) || Q.feastPreview(r, e.element).recipe !== undefined),
      path: s === -4 ? e.element : sk.t,
      runes:
        s !== -4 && r.primary === 10 && r.v.used && r.v.special === Q.actions[10][0] ? r.v.mix : undefined,
      guard: sk.guard,
      all: s !== -4 && Q.skill(r, s).all,
      targets: r.enemies.length,
      reply: replySource >= 0,
      source: Math.max(0, replySource),
      color: Q.colors[s === -4 ? e.element : sk.t] || "#8df5ff",
      amount: Math.max(0, e.hp - (target?.hp || 0)),
      lost: Math.max(0, r.hp - n.hp),
      finish: !target,
      crit: isCrit,
      weak: isWeak,
      healed: healedAmt,
      blocked: blockedAmt,
      devoured: s === -4,
    };
    const effect =
      s === -4 ? "eat" : s === -3 ? "ultimate" : sk.guard ? "guard" : s === -1 ? "strike" : "skill";
    sfx(s >= 0 ? "skill" : effect, sk.t, s >= 0 ? s % 4 : -1);
    if (target?.broken && !e.broken) sfx("break");
    else if (phrase.amount > 0) sfx("wound", e.id);
    if (source) sfx("enemy", source.foe.id);
    if (n.pet > r.pet) sfx("pet");
    if (o.audio && !o.muted && duration(o)) {
      if (isCrit)
        extraAudio.current.push(setTimeout(() => audio.current?.effect("crit", sk.t, -1), 220 / o.speed));
      if (phrase.hitTaken)
        extraAudio.current.push(
          setTimeout(
            () => audio.current?.effect("hurt", source?.foe.element ?? e.element, -1),
            480 / o.speed,
          ),
        );
    }
    present(n, phrase);
  }
  function triggerFusion() {
    if (!r || !e || lock.current || !Q.canCastFusion(r)) return;
    const info = Q.fusionInfo(r)!;
    const n = structuredClone(r);
    const actors = [...n.enemies];
    const original = n.enemies[n.target];
    Q.castFusion(n);
    const target = n.enemies.find((a) => a === original);
    const dealt = e.hp - (target?.hp || 0);
    const healedAmt = Math.max(0, n.hp - r.hp);
    const secPath = Q.secondary(r);
    const phrase: Cue = {
      reactions: reactions(r, actors),
      duo: info.star ? info.index : undefined,
      target: r.target,
      token: nowMs(),
      type: -3,
      path: r.primary,
      secondary: secPath,
      guard: false,
      all: true,
      targets: r.enemies.length,
      reply: false,
      source: 0,
      color: info.star ? "#ffd966" : Q.colors[secPath] || "#8df5ff",
      amount: Math.max(0, dealt),
      lost: 0,
      finish: !target,
      crit: false,
      fusion: (info.star ? "★ " : "") + info.action,
      healed: healedAmt,
    };
    sfx("fusion", r.primary, secPath);
    if (o.instant || o.calm) notify((info.star ? "★ ผสาน " : "ผสาน ") + info.action + "!");
    present(n, phrase);
  }
  const keyHandlerRef = useRef<(ev: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyHandlerRef.current = (ev: KeyboardEvent) => {
      if (dressing && ev.key === "Escape" && !ev.isComposing) {
        ev.preventDefault();
        dressUp(false);
        return;
      }
      if (ev.defaultPrevented || (ev.key === "Escape" && ev.repeat)) return;
      if (!panel && ev.key === "Escape" && finishNow.current) {
        ev.preventDefault();
        finishNow.current();
        return;
      }
      if (!r || r.screen !== "battle" || panel || busy || lock.current) return;
      if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat || ev.isComposing || ev.defaultPrevented) return;
      const target = ev.target as HTMLElement | null;
      if (target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? ""))
        return;
      const k = ev.key.toLowerCase();
      if (k === "escape") {
        ev.preventDefault();
        open("pause");
      } else if (k === "arrowright" || k === "arrowleft") {
        if (r.enemies.length > 1) {
          ev.preventDefault();
          update((x) => {
            x.target = (x.target + (k === "arrowleft" ? -1 : 1) + x.enemies.length) % x.enemies.length;
          });
        }
      } else if (k === "q") {
        ev.preventDefault();
        act(-1);
      } else if (k === "w") {
        ev.preventDefault();
        act(-2);
      } else if (k === "e") {
        ev.preventDefault();
        act(-4);
      } else if (k === "r") {
        ev.preventDefault();
        act(-3);
      } else if (k === "f") {
        ev.preventDefault();
        triggerFusion();
      } else if (k === " " && target?.tagName !== "BUTTON") {
        ev.preventDefault();
        open("tactics");
      } else if (["1", "2", "3", "4"].includes(k)) {
        const s = r.skills[Number(k) - 1];
        if (s !== undefined) {
          ev.preventDefault();
          act(s);
        }
      }
    };
  });
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    const onKey = (ev: KeyboardEvent) => keyHandlerRef.current(ev);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  function change(patch: Partial<Preferences>) {
    if (patch.instant || patch.calm) showMoment(null);
    const next = { ...o, ...patch };
    const engine = unlock();
    engine?.mix(next, z);
    store({
      ...data,
      options: next,
      training: patch.simple === undefined ? lessons : { ...lessons, guided: file !== 2 && patch.simple },
    });
  }
  function openCodex(mainTab = 0, innerTab = 0) {
    setTab(mainTab);
    setSubTab(innerTab);
    setCollectionFilter(0);
    open("codex");
  }
  function chooseMode(i: number) {
    mode(i);
    sfx("select");
  }
  function pageTitle() {
    if (!r) return null;
    const law = Q.ruleText(r);
    const weather = Q.weather(r);
    return (
      <div className="q-floor">
        <div>
          <b className="biome-hdr17">
            <img className="biome-ico17" alt="" src={UX.biomeIcon(z)} />
            {r.screen === "battle" && Q.dungeonLevel(r, r.floor, r.lane) ? Q.underways[z][0] : tr(Q.zones[z])}
          </b>
          <span>
            {r.v.practice ? tr("ฝึกบอส") : tr(Q.modes[r.mode][0])} · {tr("ชั้น")} {r.floor}
            {Q.length(r) ? " / " + Q.length(r) : " / ∞"}
          </span>
        </div>
        <div className="q-track">
          {Array.from({ length: Q.span(r) }, (_, i) => (
            <i key={i} className={i <= (r.floor - 1) % Q.span(r) ? "passed" : ""} />
          ))}
        </div>
        <button
          className="weather-link"
          data-tip={Q.modifiers[weather] + " · " + Q.rules[weather] + (law ? " · " + law.join(" · ") : "")}
          onClick={() => openCodex(2, 0)}
        >
          <img className="stamp27" alt="" src={sigil("weather" + weather)} />
          <strong>
            {Q.modifiers[weather]}
            {law && r.screen === "battle" ? " · " + law[0] : ""}
          </strong>
          <span>{Q.rules[weather]}</span>
        </button>
        {law && r.screen !== "battle" && (
          <div className="law31">
            <b>{law[0]}</b> · {law[1]}
            {r.mode === 1 && (
              <small>
                {tr("ชั้น")} {Math.ceil(r.floor / 10) * 10 + 1} ·{" "}
                {Q.tides[(Q.tideAt(r) + 1) % Q.tides.length][0]}
              </small>
            )}
          </div>
        )}
      </div>
    );
  }
  function pressureBar(n: Q.Run, foe: Q.Foe, move: number | null) {
    const cap = Q.breakCap(foe);
    const plan =
      move === null || Q.skill(n, move).reason ? null : Q.impactPlan(n, move, foe, Q.skill(n, move));
    const value = foe.broken ? cap : foe.pressure || 0;
    const rest = (foe.safeThrough ?? 0) - n.turn + 1;
    const status = foe.exposed
      ? "เปิดช่อง +35%"
      : rest > 0
        ? "พัก " + rest + " ตา"
        : plan?.breaks
          ? "เสียตา!"
          : value + (plan?.gain ? "+" + plan.gain : "") + "/" + cap;
    return (
      <span
        className="pressure35"
        data-ready={!!foe.exposed || !!plan?.breaks}
        title="เสียสมดุลเต็มหลอด ศัตรูเสียหนึ่งตาและรับดาเมจเพิ่ม 35% ในการโจมตีถัดไป"
      >
        <em>เบรก</em>
        <span className="track35" aria-hidden="true">
          <i style={{ width: Math.min(100, ((value + (plan?.gain || 0)) / cap) * 100) + "%" }} />
          <i style={{ width: Math.min(100, (value / cap) * 100) + "%" }} />
        </span>
        <em>{status}</em>
      </span>
    );
  }
  function fieldAction(n: Q.Run) {
    const z = Q.zone(n),
      field = Q.terrain[z],
      reason = Q.terrainReason(n);
    return (
      <section className="field35">
        <img src={UX.biomeIcon(z)} alt="" />
        <div>
          <b>{field[0]}</b>
          <p>{field[1]}</p>
        </div>
        <button
          disabled={busy || !!reason}
          onClick={() => {
            sfx("equip");
            update(Q.useTerrain);
            open(null);
          }}
        >
          {reason || "ใช้สนาม"}
        </button>
        <small>ใช้ได้ศึกละครั้ง · ใช้แทนคำสั่งเตรียมของสาย ไม่จบเทิร์น</small>
      </section>
    );
  }
  function newTip(n: Q.Run) {
    const key = o.simple && Q.firstHint(n);
    return key && !data.hintsSeen?.includes(key) ? tips40[key][o.language === "en" ? 1 : 0] : "";
  }
  function battle(n: Q.Run, a: Q.Foe) {
    const result = Q.feastPreview(n, a.element);
    const mixed = result.recipe !== undefined;
    const leader = n.enemies.find((x) => Q.boss(x.id));
    const hungry = Q.canEat(n, a),
      limit = Q.threshold(n, a);
    const charge = n.enemies.some((x) => Q.intent(n, x).type === 1 && !Q.feint(n, x));
    const dodge = Q.intent(n, a).type === 7;
    const web = Q.scorpionTarget(n);
    const warning = web !== undefined && !(leader === a && hungry);
    const hintTone = warning
      ? "charge"
      : hungry
        ? "devour"
        : charge
          ? "charge"
          : dodge
            ? "dodge"
            : n.v.used
              ? "armed"
              : n.charge >= 100
                ? "ult"
                : n.combo === 4
                  ? "combo"
                  : "normal";
    const signal = leader
      ? Q.bossSignal(n, leader)
      : Q.linkNote(n) || (Q.miniBoss(a.id) ? Q.miniTips[Q.speciesZone(a.id)] : "");
    const borrowedHead = a.role === "toxin" ? "พิษ +12" : a.role === "regen" ? "ราก 3 ตา" : "";
    const counterFor = (s: number) => {
      const k = Q.skill(n, s);
      if (busy || k.reason) return;
      for (const x of n.enemies) {
        const plan = Q.impactPlan(n, s, x, k);
        if (plan.counter || plan.breaks || plan.window)
          return plan.breaks ? "เบรก" : plan.counter || "จุดอ่อน";
      }
    };
    const counterProps = (s: number) => {
      const label = counterFor(s);
      return {
        "data-counter35": label,
        "aria-description": label
          ? label === "เบรก"
            ? "ศัตรูจะเสียหนึ่งตา"
            : "สวนได้ · " + label
          : undefined,
      };
    };
    const focus =
      aim === null || busy || panel || Q.skill(n, aim).reason
        ? null
        : Q.impactPlan(n, aim, a, Q.skill(n, aim));
    const advice =
      focus && (focus.gain || focus.counter)
        ? [
            focus.counter,
            focus.gain ? "เบรก +" + focus.gain : "",
            focus.breaks ? "ศัตรูเสีย 1 ตา" : "",
            focus.mp ? "+2 MP" : "",
          ]
            .filter(Boolean)
            .join(" · ")
        : hungry
          ? ""
          : a.exposed
            ? "เปิดช่อง · โจมตีครั้งถัดไปแรงขึ้น 35%"
            : Q.feint(n, a) && Q.intent(n, a).type === 1
              ? "ท่าหลอก! ตีสวนลดแรงโจมตี 70%"
              : !charge && Q.intent(n, a).type === 5
                ? "ใช้ท่าปิดคอมโบ · เบรกเพิ่ม 15"
                : "";
    const detailed = warning
      ? "ใยพิษเล็ง " + Q.skill(n, web).label + " · ใช้ท่านี้หรือตั้งรับ"
      : borrowedHead && hungry
        ? "กลืนรับ" + borrowedHead + " · คงแก่นเดิม"
        : a.role === "vent"
          ? "ทำลายปล่อง · ลดชาร์จ 45% กลืนไม่ได้"
          : advice ||
            signal ||
            (hungry
              ? (mixed ? "ผสม" + result.name : "กลืนได้ทันที") + " · " + result.short
              : charge
                ? "ชาร์จแรง! เกราะเจลกัน 87% · คอมโบ +2"
                : dodge
                  ? "ศัตรูหลบ · ใช้กระแทกเมือกหรือตีหมู่"
                  : n.v.used
                    ? (n.v.special || "คำสั่งสาย") + " พร้อม · เลือกสกิล"
                    : n.charge >= 100
                      ? "ไม้ตายพร้อม · ตีหมู่ทะลุเกราะฟรี"
                      : n.combo === 4
                        ? "คอมโบเต็ม · ใช้ท่าปิดเพื่อเพิ่มดาเมจ"
                        : leader && leader.phase >= 2
                          ? Q.patternFor(leader.id)[1]
                          : Q.noDevour(n)
                            ? "อดอาหาร · โค่นศัตรูด้วยการโจมตี"
                            : mixed
                              ? "HP ≤ " + limit + " · กลืนผสม" + result.name + " 1 ศึก"
                              : feast && feast.recipe >= 0 && !feast.spent && feast.recipe === 2
                                ? "เขี้ยวศิลา · ตั้งรับให้ตรงตาที่โดนตีเพื่อสวนกลับ"
                                : "ลด HP ถึงขีดม่วง " + limit + " เพื่อกลืนรับ" + result.name);
    const enHint =
      o.language === "en" && !warning && !advice && !signal && !Q.noDevour(n) && a.role !== "vent"
        ? hungry
          ? tips40.bite[1]
          : charge
            ? tips40.charge[1]
            : dodge
              ? "Evading · Bash or use an area skill"
              : "Devour at HP ≤ " + limit + " · Bash restores 3 MP"
        : "";
    const hint = (!warning && !advice && newTip(n)) || enHint || detailed;
    return (
      <>
        <div className="q-turn">
          <b>
            {tr("เทิร์น")} {n.turn}
            {n.mode === 6 && n.v.trialCode === 2 ? " / 8" : n.room === "trial" ? " / 6" : ""}
            {(n.ascension || 0) > 0 && <em className="asc-pill13">ท้าทาย Lv.{n.ascension}</em>}
          </b>
          <button
            type="button"
            className="guide-button"
            onClick={() => open("battleGuide")}
            aria-label={tr("วิธีเล่น")}
          >
            <img src="/atlas40/inspect.svg" width="23" height="23" alt="" /> <em>{tr("วิธีเล่น")}</em>
          </button>
          <button
            className="field-button35"
            aria-label={"ใช้สนาม · " + Q.terrain[Q.zone(n)][0]}
            title={Q.terrain[Q.zone(n)].join(" · ")}
            disabled={busy}
            data-ready={!Q.terrainReason(n)}
            onClick={() => open("tactics")}
          >
            <img src={UX.biomeIcon(Q.zone(n))} alt="" />
          </button>
          <button
            className="speed32"
            aria-label={tr("ความเร็วต่อสู้")}
            data-tip="เปลี่ยนความเร็ว 1× · 1.5× · 2× · 3×"
            disabled={busy}
            onClick={() =>
              change({
                instant: false,
                speed: o.instant || o.speed >= 3 ? 1 : o.speed === 1 ? 1.5 : o.speed === 1.5 ? 2 : 3,
              })
            }
          >
            {o.instant ? "ข้าม" : o.speed + "×"}
          </button>
          <span
            aria-label={"คอมโบ " + n.combo + " จาก 4"}
            title="สะสมคอมโบจากการโจมตี/กันชาร์จ แล้วใช้ท่าปิดคอมโบเพื่อทำดาเมจเพิ่ม"
          >
            <em className="combo-label35">{tr("คอมโบ")}</em>
            {[1, 2, 3, 4].map((i) => (
              <i key={i} className={i <= n.combo ? "filled" : ""} />
            ))}
          </span>
          <button onClick={() => openCodex(2, 1)} aria-label="บันทึกการต่อสู้" title="บันทึกการต่อสู้">
            <img className="hud-px17" alt="" src={UX.hudIcon("log")} />
          </button>
        </div>
        {leader && (
          <div className="boss-quote13" role="status" title={UX.bossQuotes[leader.id]?.[leader.phase - 1]}>
            <Crown />
            <span>
              <b>
                {leader.phase === 1
                  ? "ต่ำกว่า 50% จะเข้าเฟส 2"
                  : "เฟส " + leader.phase + " · " + Q.intent(n, leader).label}
              </b>{" "}
              · {signal || Q.patternFor(leader.id)[1]}
            </span>
          </div>
        )}
        <button
          type="button"
          className="hint9"
          data-skippable={busy || undefined}
          data-tone={hintTone}
          aria-label={busy ? tr("ข้ามแอนิเมชัน") : hint}
          onClick={() => (busy ? finishNow.current?.() : open("enemy"))}
          title={busy ? tr("ข้ามแอนิเมชัน") : hint}
        >
          <img
            className="tactic28"
            alt=""
            src={
              Q.linkNote(n)
                ? glyph("link")
                : Q.secretBoss(a.id)
                  ? glyph("hidden")
                  : Q.miniBoss(a.id)
                    ? glyph("mini")
                    : hungry
                      ? UX.coreIcon("devour")
                      : UX.intentIcon(Q.intent(n, a).type)
            }
          />
          <span aria-live="polite">
            {!busy && !warning && n.v.body.includes(3)
              ? "ตาหน้า " + Q.intent({ ...n, turn: n.turn + 1 }, a).label + " · "
              : ""}
            {busy ? tr("แตะข้ามแอนิเมชัน") : hint}
          </span>
        </button>
        <MechanicConsole
          language={o.language}
          n={n}
          busy={busy || !!panel}
          onOpenTactics={() => open("tactics")}
          onOpenArtifacts={() => open("artifacts")}
          onUpdate={update}
          onTriggerFusion={triggerFusion}
        />
        <div className="deck12" data-left={!!o.leftHand}>
          <div className="deck-head12">
            <span>{tr("คำสั่งออกศึก")}</span>
            <small>{tr("เลือก 1 ท่า · กดค้างที่สกิลเพื่อดูรายละเอียด")}</small>
          </div>
          <div className="basics9">
            {[-1, -2].map((s) => {
              const k = Q.skill(n, s);
              return (
                <button
                  key={s}
                  disabled={busy || !!k.reason}
                  {...counterProps(s)}
                  className={(charge || warning) && k.guard ? "hot" : ""}
                  {...aiming(s)}
                  title={description(s, n)}
                  onClick={() => act(s)}
                >
                  <img className="basic-art10" alt="" src={UX.skillIcon(s, n.primary)} />
                  <div>
                    <b>
                      <span className="long32">{tr(k.label)}</span>
                      <span className="short32">{s === -1 ? tr("โจมตี") : tr("ตั้งรับ")}</span>{" "}
                      <kbd className="key10">{s === -1 ? "Q" : "W"}</kbd>
                    </b>
                    <small>
                      <span className="long32">
                        {s === -1
                          ? (o.language === "en" ? "Hit " : "ตี ") + k.damage + " · +3 MP"
                          : warning
                            ? tr("กันใยพิษ")
                            : charge
                              ? tr("เกราะ") + " +" + k.block + " · กันชาร์จ!"
                              : tr("เกราะ") + " +" + k.block}
                      </span>
                      <span className="short32">
                        {s === -1
                          ? k.damage + " · +3 MP"
                          : warning
                            ? tr("กันใยพิษ")
                            : charge
                              ? tr("กันชาร์จ")
                              : "+" + k.block}
                      </span>
                    </small>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="q-skills" role="group" aria-label={tr("สกิลพร้อมใช้ 4 ช่อง")}>
            {[0, 1, 2, 3].map((i) => {
              const s = n.skills[i];
              if (s === undefined)
                return (
                  <div className="empty9" key={i}>
                    <img className="hud-px17" alt="" src={UX.hudIcon("chain_lock")} />
                    {o.language === "en"
                      ? n.rank[n.primary] < i
                        ? "Unlock Lv." + i
                        : "Slot " + (i + 1) + " · Empty"
                      : n.rank[n.primary] < i
                        ? "เปิดที่ Lv." + i
                        : "ช่อง " + (i + 1) + " · รอเรียนท่า"}
                  </div>
                );
              const k = Q.skill(n, s);
              const color = Q.colors[k.t] || "#89dbff";
              const isWeak = Q.weak[a.element] === k.t;
              const comboReady = k.k === 3 && n.combo >= 3;
              const up = Q.isUpgraded(n, s);
              return (
                <button
                  {...counterProps(s)}
                  aria-disabled={!!k.reason || busy}
                  disabled={busy}
                  key={i}
                  data-tip={[k.label, k.reason, UX.skillShortDesc(s, n.primary === 4), description(s, n)]
                    .filter(Boolean)
                    .join(" · ")}
                  {...aiming(s)}
                  data-cooling={n.cd[s] > 0}
                  onPointerDown={() => {
                    setAim(s);
                    cancelHold();
                    didHold.current = false;
                    hold.current = setTimeout(() => {
                      didHold.current = true;
                      setHeld(s);
                      open("skillInfo");
                    }, 450);
                  }}
                  onPointerUp={() => {
                    cancelHold();
                    setAim(null);
                  }}
                  onPointerLeave={() => {
                    cancelHold();
                    setAim(null);
                  }}
                  onPointerCancel={() => {
                    cancelHold();
                    setAim(null);
                  }}
                  onContextMenu={(ev) => ev.preventDefault()}
                  onClick={(ev) => {
                    if (ev?.detail && didHold.current) return;
                    if (k.reason) {
                      sfx("error");
                      setHeld(s);
                      open("skillInfo");
                      return;
                    }
                    act(s);
                  }}
                  data-role={k.k}
                  data-threatened={warning && s === web ? "true" : undefined}
                  data-locked={k.reason ? "true" : undefined}
                  className={
                    "card12" +
                    (up ? " upgraded13" : "") +
                    ((charge || warning) && k.guard ? " hot" : comboReady ? " combo-hot10" : "")
                  }
                  style={{ "--skill": color } as CSSProperties}
                >
                  <div className="card12-top">
                    <img
                      className="skill-art10"
                      alt={Q.branchOf(n, s)?.name ?? ""}
                      src={UX.battleIcon(n, s)}
                    />
                    <div className="card12-title">
                      <b>
                        {n.primary === 2 ? (s % 2 ? "− " : "+ ") : ""}
                        {tr(k.label)}
                        {Q.branchOf(n, s) ? "✦" : ""} <kbd className="key10">{i + 1}</kbd>
                      </b>
                      <div className="card12-tags">
                        <em className={"pill10 role-" + k.k}>
                          {n.v.edges[s] === 1
                            ? tr("เจาะ")
                            : n.v.edges[s] === 2
                              ? tr("หมู่")
                              : tr(["เดี่ยว", "หมู่", "กัน", "คอมโบ"][k.k])}
                        </em>
                        <em className={"pill10 " + (isWeak ? "weak" : "eff")}>
                          {warning && s === web
                            ? "ใยพิษเล็ง"
                            : isWeak
                              ? "ชนะธาตุ +35%"
                              : UX.quickEffect(k.t, k.k, n.power, n.primary, n.v.kind).replace(
                                  /^(คอมโบ|หมู่) · /,
                                  "",
                                )}
                        </em>
                      </div>
                    </div>
                    <div className="card12-num">
                      <strong aria-label={k.guard ? "เกราะ " + k.block : "ดาเมจ " + k.damage}>
                        {k.guard ? "+" + k.block : k.damage}
                      </strong>
                      <small className={"cost10" + (k.hpCost ? " hp" : k.reason ? " lock" : "")}>
                        {k.reason && (
                          <span className="short32">
                            {n.cd[s] > 0
                              ? "พัก " + n.cd[s]
                              : k.reason.includes("MP")
                                ? "ขาด MP"
                                : k.reason.includes("HP")
                                  ? "ขาด HP"
                                  : "ดูเหตุผล"}
                          </span>
                        )}
                        {k.reason ? (
                          <span className="long32">{k.reason}</span>
                        ) : k.cost ? (
                          <>
                            <img
                              className="resource-glyph"
                              alt={k.hpCost ? "HP" : "MP"}
                              src={UX.hudIcon(k.hpCost ? "heart" : "mana")}
                            />
                            {k.cost}
                            {k.borrowed ? "+ยืม " + k.borrowed : ""}
                          </>
                        ) : k.borrowed ? (
                          "ยืม " + k.borrowed
                        ) : (
                          "ฟรี"
                        )}
                      </small>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="q-specials">
            <button
              onClick={() => act(-4)}
              disabled={!hungry || busy}
              aria-label={tr("กลืนกิน")}
              aria-description={borrowedHead || result.name + " " + result.rooms + " ศึก · " + result.tip}
              title={borrowedHead || result.name + " · " + result.tip}
              data-recipe={borrowedHead ? undefined : result.recipe}
              className={hungry ? "hot" : ""}
            >
              <img
                className="special-art10"
                alt=""
                src={
                  !borrowedHead && result.recipe !== undefined
                    ? recipeArt(result.recipe)
                    : UX.skillIcon(-4, n.primary)
                }
              />
              <div>
                <b>
                  {tr("กลืนกิน")} <kbd className="key10">E</kbd>
                </b>
                <small>
                  <span className="long32">
                    {Q.noDevour(n)
                      ? tr("ถูกผนึก")
                      : a.role === "vent"
                        ? tr("กลืนไม่ได้")
                        : hungry
                          ? borrowedHead || result.name + " · " + result.rooms + " ศึก"
                          : "HP ≤ " + limit}
                  </span>
                  <span className="short32">
                    {Q.noDevour(n)
                      ? tr("ถูกผนึก")
                      : a.role === "vent"
                        ? tr("กลืนไม่ได้")
                        : hungry
                          ? tr("พร้อม")
                          : "HP ≤ " + limit}
                  </span>
                </small>
              </div>
            </button>
            <button
              aria-label={tr(Q.ultimateName(n)) + " · " + tr("ไม้ตาย") + " " + n.charge + "%"}
              title={Q.ultimateName(n) + (n.v.awaken ? " · " + Q.ultGifts[n.primary] : "")}
              {...counterProps(-3)}
              {...aiming(-3)}
              onClick={() => act(-3)}
              disabled={n.charge < 100 || busy}
              className={"ultimate " + (n.charge >= 100 ? "hot" : "")}
            >
              <img className="special-art10" alt="" src={UX.skillIcon(-3, n.primary)} />
              <div>
                <b>
                  <span className="long32">{tr(Q.ultimateName(n))}</span>
                  <span className="short32">{tr("ไม้ตาย")}</span> <kbd className="key10">R</kbd>
                </b>
                <small>
                  <span className="long32">
                    {n.charge < 100
                      ? tr("ไม้ตาย") + " " + n.charge + "%"
                      : "พร้อม! ตีหมู่ " + Q.skill(n, -3).damage}
                  </span>
                  <span className="short32">
                    {n.charge < 100 ? n.charge + "%" : "หมู่ " + Q.skill(n, -3).damage}
                  </span>
                </small>
              </div>
              <i style={{ width: n.charge + "%" }} />
            </button>
          </div>
        </div>
        <button className="last-log" onClick={() => openCodex(2, 1)}>
          <img className="hud-px17 sm" alt="" src={UX.hudIcon("log")} />
          <span>{n.log.at(-1)}</span>
        </button>
      </>
    );
  }
  function altar(n: Q.Run, bonus = false) {
    const second = Q.secondary(n);
    return (
      <>
        {second < 0 && <p className="muted">เลือกสายรองได้ 1 สายตลอดรอบ · ทุกคู่มีท่าผสาน · ★ ท่าพิเศษ</p>}
        <div className="altar9">
          {(second < 0 ? Q.starters.filter((t) => t !== n.primary) : [second]).map((t, i) => {
            const pairIdx = Q.synergies.findIndex(
              ([a, b]) => (a === n.primary && b === t) || (a === t && b === n.primary),
            );
            const pair = pairIdx >= 0 ? Q.synergies[pairIdx] : null;
            const fus = pairIdx >= 0 ? Q.duoFusions[pairIdx] : Q.hybridPair(n.primary, t);
            return (
              <button
                key={t}
                className={pair ? "star-altar11" : ""}
                title={(pair ? pair[3] + " · " : "") + "คำสั่งผสาน: " + fus[0] + " (" + fus[1] + ")"}
                onClick={() => {
                  update((x) => (bonus ? Q.bossAltar(x, t) : Q.event(x, i)));
                  open(null);
                }}
              >
                <img className="m-hdr-px14 lg" alt="" src={UX.pairIcon(n.primary, t, pairIdx)} />
                <div>
                  <b>{second < 0 ? tr(Q.titles[t]) : "อัป" + pathLabel(t) + " +1"}</b>
                  <small>{pair ? "★ " + pair[2] + " · " + fus[0] : "ผสาน: " + fus[0]}</small>
                  <small className="fusion-detail14">{fus[1]}</small>
                  {second < 0 && <small className="hybridAltar42">ติดตัว · {Q.hybrid42(n.primary, t)}</small>}
                </div>
              </button>
            );
          })}
          {!bonus && (
            <button
              className="curse14"
              disabled={Q.eventOptions(n).at(-2)?.[2]}
              onClick={() =>
                update((x) => {
                  Q.event(x, Q.eventOptions(x).length - 2);
                  notify("รับ " + x.prize + " · HP สูงสุด −18");
                })
              }
            >
              <img className="m-hdr-px14 lg" alt="" src={UX.hudIcon("crown")} />
              <div>
                <b>คำสาปโลหิต</b>
                <small>HP สูงสุด −18 จนจบรอบ แลกสมบัติหายากขึ้นไป</small>
              </div>
            </button>
          )}
          {!bonus && (
            <button onClick={() => update((x) => Q.event(x, Q.eventOptions(x).length - 1))}>
              <img className="m-hdr-px14 lg" alt="" src={sigil("weather3")} />
              <div>
                <b>ขอพร</b>
                <small>HP สูงสุด +12 · ฟื้น 25</small>
              </div>
            </button>
          )}
        </div>
      </>
    );
  }
  function workLink(n: Q.Run) {
    return (
      <button
        className="work-link27"
        onClick={() => {
          setBench(3);
          open("workshop");
        }}
      >
        <img src={sigil("forge")} alt="" />
        โรงช่าง{Q.bloomsLeft(n) ? " · " + Q.bloomsLeft(n) : n.v.wager ? " · " + n.v.wager : ""}
      </button>
    );
  }
  function playMenu(n: Q.Run) {
    if (n.v.practice && end)
      return (
        <div className="practice-end27">
          <img src={src(n.last)} alt="" />
          <Heading>{n.screen === "loss" ? "จบการฝึก" : "ผ่านการฝึก"}</Heading>
          <p>
            {Q.names[n.last]} · เฟส {n.v.practice} · {n.turn} ตา
          </p>
          <p>{Q.patternFor(n.last)[1]}</p>
          <button className="main-action" onClick={train}>
            ฝึกซ้ำ
          </button>
          <button
            className="minor"
            onClick={() => {
              if (!r?.v.practice) setTrainee(picked);
              open("training");
            }}
          >
            เปลี่ยนบอสหรือเฟส
          </button>
          <button className="minor" onClick={home}>
            กลับหน้าแรก
          </button>
        </div>
      );
    switch (n.screen) {
      case "battle":
        return battle(n, n.enemies[n.target]);
      case "oath":
        return (
          <>
            <Heading>Endless · รอบที่ {Q.cycle(n) + 1}</Heading>
            <p className="muted">สะสมสัญญาข้ามรอบ · เลือกซ้ำได้ ผลเพิ่มน้อยลงทุกครั้ง</p>
            {Q.oaths.map(([label], i) => (
              <button
                key={i}
                className="line-choice"
                onClick={() =>
                  update((x) => {
                    Q.pledge(x, i);
                  })
                }
              >
                <img className="modal-art10" src={sigil("oath" + i)} alt="" />
                <div>
                  <b>
                    {label} · ระดับ {Q.pactCount(n, i) + 1}
                  </b>
                  <small>{Q.pactLabel(n, i)}</small>
                </div>
              </button>
            ))}
          </>
        );
      case "map": {
        const currentRoutes = Q.routes(n);
        const teaching = guiding && n.mode === 0 && !n.v.practice;
        // Offer each lesson beside the first route after its milestone. It remains in the journal.
        const newLesson =
          lessons.guided &&
          file !== 2 &&
          n.mode === 0 &&
          !n.v.practice &&
          highestChapter > 0 &&
          n.floor === courseAt[highestChapter] + 1 &&
          !lessons.drills.includes(highestChapter);
        const lessonTitle = chapters[highestChapter];
        const step = Q.span(n);
        const toBoss = (step - (n.floor % step)) % step;
        const bossId = Q.zone(n) * 6 + 5;
        const activeLane = hoverLane ?? (currentRoutes.length === 1 ? currentRoutes[0].lane : null);
        return (
          <>
            <div className="route-heading">
              <Heading>{tr("เลือกเส้นทาง")}</Heading>
              {(!teaching || lessons.cleared >= 3) && (
                <button type="button" className="recipe-link" onClick={() => open("feasts")}>
                  <img src={recipeArt(feast && feast.recipe >= 0 ? feast.recipe : 0)} alt="" />
                  สูตรแก่น {p.recipes?.length ?? 0}/{Q.feastRecipes.length}
                </button>
              )}
            </div>
            {newLesson ? (
              <button type="button" className="mapLesson421" onClick={() => study(highestChapter)}>
                <img src={lessonTitle[2]} alt="" />
                <span>
                  <b>
                    {o.language === "en" ? "Practice · " : "ลองฝึก · "}
                    {lessonTitle[o.language === "en" ? 1 : 0]}
                  </b>
                  <small>
                    {newTip(n) ||
                      (o.language === "en" ? "Optional · Your run is safe" : "ฝึกได้โดยไม่เสียเทิร์น")}
                  </small>
                </span>
                <span aria-hidden="true">›</span>
              </button>
            ) : (
              newTip(n) && <p className="coach40">{newTip(n)}</p>
            )}
            {data.backupPrompt === "pending" && !n.v.practice && (
              <aside className="backup40">
                <span>{tr("ผ่านเขตแรกแล้ว! เก็บสำเนาเซฟไว้เผื่อเปลี่ยนเครื่องได้เลย")}</span>
                <DownloadSave
                  source={{ d: { ...data, backupPrompt: "done" }, idx: m, file }}
                  onSaved={() => store({ ...data, backupPrompt: "done" })}
                />
                <button className="minor" onClick={() => store({ ...data, backupPrompt: "done" })}>
                  {tr("ไว้ก่อน")}
                </button>
              </aside>
            )}
            {Q.routeNote(n) && (
              <div className="route-note27">
                <img alt="" src={sigil(n.v.wager ? "wager" : "letter")} />
                {Q.routeNote(n)}
              </div>
            )}
            <div
              className="map-bar10 panorama30"
              style={{ "--vista30": "url(" + vista(n) + ")" } as CSSProperties}
            >
              <span>
                <Crown />
                {toBoss === 0
                  ? n.floor === 60 && Q.hasFinalRoute(n)
                    ? "เลือกบอสปลายทาง"
                    : "ชั้นนี้พบ บอส " + Q.names[bossId] + "!"
                  : "อีก " + toBoss + " ชั้นถึงบอส " + Q.names[bossId]}
              </span>
              <div className="map-bar-btns10">
                <button type="button" onClick={() => openCodex(3, 0)}>
                  <Compass />
                  แผนที่ทั้งเขต
                </button>
              </div>
            </div>
            {[0, 5].includes(n.mode) && (n.v.seals > 0 || n.floor % 10 === 6 || n.floor >= 55) && (
              <button className="trail31" onClick={() => openCodex(3, 4)}>
                <img alt="" src="/icons/achievement/13.svg" />
                ตราคราส {n.v.seals}/2 ·{" "}
                {Q.hasFinalRoute(n) ? "เปิดทางลับชั้น 60 แล้ว" : "ล่าบอสลับหรือผ่านดันเจียน"} ›
              </button>
            )}
            <WorldVisit key={"world" + n.floor} run={n} update={update} />
            {!!(n.v.blessings.length || n.v.pending.length || n.v.altar) && (
              <div className="choices9">
                {!!n.v.blessings.length && (
                  <button onClick={() => open("evolution")}>
                    <Sparkles />
                    เลือกพลังวิวัฒนาการ{n.v.blessings.length > 1 ? " ×" + n.v.blessings.length : ""}
                  </button>
                )}
                {!!n.v.pending.length && (
                  <button onClick={() => open("learn")}>
                    <Plus />
                    ท่าใหม่ · {Q.skill(n, n.v.pending[0]).label} · เลือกช่องหรือรับพลัง
                  </button>
                )}
                {n.v.altar && (
                  <button onClick={() => open("altar")}>
                    <img className="stamp27" alt="" src={sigil("weather3")} />
                    พรบอส · เลือกสายรอง
                  </button>
                )}
              </div>
            )}
            <div className="map-list">
              {currentRoutes.map((node) => {
                const depth = Q.dungeonLevel(n, n.floor, node.lane);
                const kind = Q.previewRoom(n, node);
                const meta = UX.roomMeta[kind];
                const preview = encounterPreview(n, { ...node, kind });
                const meals = preview?.elements.map((el) => Q.feastPreview(n, el)) ?? [];
                const match = meals.find((m) => m.recipe !== undefined);
                return (
                  <button
                    className={"line-choice map-card10 " + kind}
                    data-tip={UX.laneNames[node.lane] + " · " + Q.rooms[kind].join(" · ")}
                    data-underway={depth || undefined}
                    data-recipe={match?.recipe}
                    data-rare={
                      preview && (node.enemy === 60 || Q.secretBoss(node.enemy))
                        ? "hidden"
                        : preview && Q.miniBoss(node.enemy)
                          ? "mini"
                          : undefined
                    }
                    key={node.lane}
                    onMouseEnter={() => setHoverLane(node.lane)}
                    onMouseLeave={() => setHoverLane(null)}
                    onFocus={() => setHoverLane(node.lane)}
                    onBlur={() => setHoverLane(null)}
                    onClick={() => {
                      setHoverLane(null);
                      sfx(Q.boss(node.enemy) ? "boss" : "mapStep", Q.zone(n));
                      setCue(null);
                      update((x) => Q.enter(x, node));
                    }}
                  >
                    {preview ? (
                      <img alt="" src={src(node.enemy)} />
                    ) : (
                      <img className="room-art10" alt="" src={routeArt(n, kind)} />
                    )}
                    <div>
                      <div className="map-head10">
                        <b>
                          {preview && Q.rankTitle(node.enemy) ? Q.rankTitle(node.enemy) : Q.rooms[kind][0]}
                          {preview && " · " + preview.ids.map((i) => Q.names[i]).join(" + ")}
                        </b>
                        {currentRoutes.length > 1 && (
                          <em className="lane-pill10">{UX.laneNames[node.lane]}</em>
                        )}
                      </div>
                      {preview ? (
                        <div className="hunt-preview">
                          {!!depth && (
                            <span className="underground30">
                              {Q.underways[Q.zone(n)][0]} {depth}/2 · {Q.underways[Q.zone(n)][2]} ·{" "}
                              {depth === 1 ? "โบนัส 35 ทอง" : "รับสมบัติพิเศษ"}
                            </span>
                          )}
                          {Q.secretBoss(node.enemy) && (
                            <span className="rare28">โบนัส 75 ทอง · {Q.shadowNames[Q.zone(n)]}</span>
                          )}
                          {Q.miniBoss(node.enemy) && (
                            <span className="rare28">
                              {Q.span(n) === 10
                                ? "ชนะเปิดบอสลับชั้น " + (n.floor + 2)
                                : Q.miniTips[Q.zone(n)]}
                            </span>
                          )}
                          {kind === "swarm" && node.enemy >= 36 && (
                            <span className="rare28">
                              <img alt="" src={glyph("link")} />
                              {Q.names[preview.ids[1]]} · {Q.linkTips[Q.zone(n)]}
                            </span>
                          )}
                          {Q.huntPin(n, preview.ids) && (
                            <span className="pin26">{Q.huntPin(n, preview.ids)}</span>
                          )}
                          {node.enemy === 60 && (
                            <span className="rare28">ตั้งรับตอนชาร์จ · วิธีปิดฉากเปลี่ยนตอนจบ</span>
                          )}
                          {Q.noDevour(n) ? (
                            <span>อดอาหาร · ต้องเอาชนะด้วยการต่อสู้</span>
                          ) : match ? (
                            meals.map((m, i) => (
                              <span
                                key={preview.elements[i]}
                                className={m.recipe === undefined ? "" : "mix-match"}
                              >
                                <img
                                  alt=""
                                  src={
                                    m.recipe === undefined ? UX.skillIcon(-4, n.primary) : recipeArt(m.recipe)
                                  }
                                />
                                {m.recipe === undefined
                                  ? "กลืนรับ"
                                  : Q.feastNames[preview.elements[i]] + " → "}
                                {m.name} · {m.rooms} ศึก
                              </span>
                            ))
                          ) : (
                            <span>
                              <img alt="" src={UX.skillIcon(-4, n.primary)} />
                              กลืนรับ{meals.map((m) => m.name).join(" หรือ ")} · 2 ศึก
                            </span>
                          )}
                          {preview.organ !== null ? (
                            <span className="hunt-dna">
                              <img alt="" src={UX.organIcon(preview.organ)} />
                              {kind === "trial" ? "ชนะใน 6 ตา · " : ""}การ์ดทอง · DNA{" "}
                              {Q.organs[preview.organ]}
                            </span>
                          ) : (
                            <small>
                              {Q.victoryGold(kind, n)} ทอง ·{" "}
                              {kind === "swarm" ? "การ์ดเติบโต +2 ระดับ" : "เลือก 1 จาก 3 การ์ด"}
                            </small>
                          )}
                        </div>
                      ) : (
                        <small>
                          {kind === "traveller"
                            ? (Q.episode(n)?.title ?? Q.story(n).title)
                            : kind === "secret"
                              ? "ตลาดลับ · สมบัติหายาก 125 ทอง"
                              : meta.tag}
                        </small>
                      )}
                    </div>
                    {preview && (
                      <img
                        className="room-badge10"
                        alt=""
                        src={
                          Q.miniBoss(node.enemy)
                            ? glyph("mini")
                            : Q.secretBoss(node.enemy)
                              ? glyph("hidden")
                              : UX.roomIcon(kind)
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <Prep42 language={o.language} n={n} edit={update} />
            <div className="nav16 hub27" data-intro={teaching && lessons.cleared < 5}>
              <button
                onClick={() => {
                  setNode(4);
                  open("mastery");
                }}
              >
                <img alt="" src={"/icons/mastery/" + n.primary + ".svg"} />
                <span className="runMastery381">
                  Mastery ในรอบ <span>· {Q.masteryLeft(n)} แต้ม</span>
                </span>
              </button>
              <button
                onClick={() => {
                  setTab(0);
                  open("pack");
                }}
              >
                <img alt="" src={UX.shopIcon("heal")} />
                ร้านพกพา · {n.gold}
              </button>
              {(!teaching || lessons.cleared >= 5) && workLink(n)}
            </div>
            <Atlas key={n.floor} run={n} focus={activeLane} calm={o.calm} />
            {n.quest > 0 && <p className="q-tip">งานล่า · ชนะอีก {n.quest} ครั้งเพื่อรับ 140 ทอง</p>}
          </>
        );
      }
      case "relic":
        return (
          <>
            <Heading>สมบัติโบราณ</Heading>
            <p className="muted">เลือก 1 ชิ้น มีผลตลอดรอบนี้</p>
            {n.options.map((id) => (
              <button
                className="line-choice"
                key={id}
                onClick={() => {
                  sfx("loot");
                  update((x) => Q.takeItem(x, id));
                }}
              >
                <Item id={id} run={n} pin={p.setTarget} />
              </button>
            ))}
          </>
        );
      case "reward": {
        const t = n.primary,
          current = n.rank[t],
          next = current + Q.rankGain(n),
          id = n.options[0];
        const gained = Q.pathSkills(t, next).filter((s) => Q.unlockRanks[s % 4] > current);
        const loot = Q.specialLoot(n);
        const form = next >= 5 ? 1 : 0;
        const unlock =
          current < 20 && next >= 20
            ? Q.legends[t]
            : current < (form ? 5 : 2) && next >= 2
              ? Q.forms[t][form]
              : null;
        const gains = [unlock, ...gained.map((s) => Q.skillNames[t][s % 4])].filter(Boolean);
        const organ = Q.organFor(n.last, n);
        const { before: prior, after, dust } = Q.organGain(n, organ);
        const autoEquip = loot && !n.v.body.includes(organ) && n.v.body.length < Q.dnaSlots(n);
        const active = Q.activeMutations(n);
        const newMutations = autoEquip
          ? Q.activeMutations({ ...n, v: { ...n.v, body: [...n.v.body, organ] } }).filter(
              (i) => !active.includes(i),
            )
          : [];
        const upcoming = [2, ...Q.masteryLevels].find((level) => level > next);
        const sustain = Q.sustainPreview(n);
        const bonus = Q.victoryBonus(n);
        const strength = (lv: number) => ((Q.rankBonus(lv) + (lv >= 20 ? 0.15 : 0)) * 100).toFixed(1) + "%";
        const fullStats = !sustain.hp && !sustain.mp;
        const cards = [
          [
            "ย่อยสลาย",
            fullStats
              ? "HP และ MP เต็มหลังรับรางวัล"
              : "HP " + n.hp + " → " + sustain.after + " · MP " + n.mp + " → " + n.cap,
            fullStats
              ? "เลือกเติบโตหรือดูดซับพลัง"
              : [sustain.hp && "ฟื้น " + sustain.hp + " HP", sustain.mp && "เติม " + sustain.mp + " MP"]
                  .filter(Boolean)
                  .join(" · "),
          ],
          [
            Q.noDevour(n) ? tr("เติบโต") : tr("กลืนกินเพื่อเติบโต"),
            pathLabel(t) + " · Lv." + current + " → " + next,
            [
              "โบนัสสาย " + strength(current) + " → " + strength(next),
              Q.earned(next) > Q.earned(current) ? "Mastery +" + (Q.earned(next) - Q.earned(current)) : "",
              ...gains,
              upcoming &&
                "อีก " +
                  (upcoming - next) +
                  " ระดับถึง" +
                  (upcoming === 2 ? "ร่างถัดไป" : upcoming === 5 ? "ร่างถัดไปและ Mastery" : "แต้ม Mastery"),
            ]
              .filter(Boolean)
              .join(" · "),
          ],
          [
            "ดูดซับพลัง",
            (id === undefined ? "โจมตี +2 จนจบรอบ" : Q.relics[id][0]) +
              (loot
                ? " · DNA " +
                  Q.organs[organ] +
                  (prior === 0 ? " ใหม่ Lv." + after : prior < 4 ? " Lv." + prior + " → " + after : " Lv.4") +
                  (dust ? " · เศษยีน +" + dust : "")
                : ""),
            [
              id !== undefined && Q.relics[id][1],
              id !== undefined && setProgressHint(n, id, p.setTarget),
              loot && prior < 4 && Q.organText(organ, after),
              loot && !n.v.body.includes(organ) && (autoEquip ? "ใส่ให้อัตโนมัติ" : "เก็บเข้าคลัง"),
              ...newMutations.map((i) => "เปิดกลายพันธุ์ " + Q.mutations[i].name),
            ]
              .filter(Boolean)
              .join(" · "),
          ],
        ];
        const cardArts = ["/atlas40/recover.svg", "/atlas40/grow.svg", "/atlas40/power.svg"];
        return (
          <>
            <Heading>{Q.noDevour(n) ? tr("เลือกรางวัลการต่อสู้") : tr("เลือกผลลัพธ์การกลืนกิน")}</Heading>
            <p className="muted">
              {n.prize} · โจมตี +{bonus.power}
              {bonus.max > 0 && " · HP สูงสุด +" + bonus.max} · {tr("เลือก 1 จาก 3")}
            </p>
            {feast && feast.rooms > 0 && (
              <div
                className="carried-feast"
                data-recipe={feast.recipe >= 0 ? feast.recipe : undefined}
                role="status"
              >
                <img src={feastArt(feast)} alt="" />
                <span>
                  <b>
                    {feast.recipe >= 0 && "ผสมสำเร็จ · "}
                    {feast.name} · อีก {feast.rooms} ศึก
                  </b>{" "}
                  {feast.tip}
                </span>
              </div>
            )}
            {newTip(n) && <p className="coach40">{newTip(n)}</p>}
            {cards.map(([name, desc, extra], i) => (
              <button
                className={"line-choice card9 card9-" + i + (i === 0 && fullStats ? " muted-card10" : "")}
                data-tip={[name, desc, extra].filter(Boolean).join(" · ")}
                key={i}
                disabled={i === 0 && fullStats}
                onClick={() => {
                  sfx(i === 0 ? "heal" : i === 1 ? "equip" : "loot");
                  update((x) => Q.reward(x, i));
                }}
              >
                <img alt="" loading="eager" className="reward-art10" src={cardArts[i]} />
                <div>
                  <b>{tr(name)}</b>
                  <small>{desc}</small>
                  {i === 0 && <small>{extra}</small>}
                  {i === 1 && gains.length > 0 && <small>{gains.join(" · ")}</small>}
                  {i === 2 && id !== undefined && <small>{Q.relics[id][1]}</small>}
                </div>
              </button>
            ))}
            <details className="compare40" key={n.floor}>
              <summary>
                <img src="/atlas40/inspect.svg" alt="" />
                {tr("เปรียบเทียบผลรางวัล")}
              </summary>
              {cards.map(([name, desc, extra], i) => (
                <div key={i}>
                  <img
                    alt=""
                    src={
                      i === 1
                        ? formImage(t, next >= 20 ? 3 : next >= 5 ? 2 : next >= 2 ? 1 : 0)
                        : i === 2 && id !== undefined
                          ? UX.relicIcon(id)
                          : cardArts[i]
                    }
                  />
                  <div>
                    <b>{tr(name)}</b>
                    <p>{extra || desc}</p>
                  </div>
                </div>
              ))}
            </details>
          </>
        );
      }
      case "shop":
        return (
          <>
            <Heading>ตลาดพเนจร</Heading>
            <div className="cash32">
              <img src={UX.hudIcon("coin")} alt="" />
              {numbers(n.gold)} ทอง{" "}
              <span>
                ซื้อได้ {n.options.filter((id) => n.gold >= Q.price(n, id)).length} จาก {n.options.length}{" "}
                ชิ้น
              </span>
            </div>
            <EventScene run={n} />
            {workLink(n)}
            {n.options.map((id) => (
              <button
                className="line-choice"
                key={id}
                disabled={n.gold < Q.price(n, id)}
                onClick={() => {
                  sfx("buy");
                  update((x) => Q.buy(x, id));
                }}
              >
                <Item id={id} run={n} pin={p.setTarget} />
                <span>
                  <Coins /> {Q.price(n, id)}
                  <small>
                    {n.gold >= Q.price(n, id)
                      ? "เหลือ " + (n.gold - Q.price(n, id))
                      : "ขาด " + (Q.price(n, id) - n.gold)}
                  </small>
                </span>
              </button>
            ))}
            <div className="shop-extras10">
              <button
                className="line-choice"
                disabled={n.gold < 30 || n.hp === n.max}
                onClick={() => {
                  sfx("buy");
                  update((x) => {
                    x.gold -= 30;
                    x.hp = Math.min(x.hp + 40, x.max);
                  });
                }}
              >
                <img className="modal-art10" alt="" src={UX.coreIcon("heal")} />
                <div>
                  <b>น้ำยาฟื้นพลัง</b>
                  <small>ฟื้น 40 HP</small>
                </div>
                <span>30 ทอง</span>
              </button>
              <button
                className="line-choice"
                disabled={n.gold < Q.rerollCost(n)}
                onClick={() => {
                  sfx("buy");
                  update(Q.rerollShop);
                }}
              >
                <RefreshCw />
                <div>
                  <b>สุ่มสินค้าใหม่</b>
                  <small>รีเฟรชสมบัติ 3 ชิ้น</small>
                </div>
                <span>{Q.rerollCost(n)} ทอง</span>
              </button>
            </div>
            <button className="main-action" onClick={() => update(Q.advance)}>
              เดินทางต่อ
            </button>
          </>
        );
      case "event": {
        if (n.room === "shrine")
          return (
            <>
              <Heading>แท่นบูชา</Heading>
              <EventScene run={n} />
              {altar(n)}
            </>
          );
        const ep = n.room === "traveller" ? Q.episode(n) : null;
        const ze = ep ?? (n.room === "traveller" ? Q.story(n) : null);
        const canForge = n.room === "camp" && n.skills.some((s) => Q.canUpgradeSkill(n, s));
        return (
          <>
            <Heading>{ze ? ze.title : Q.rooms[n.room][0]}</Heading>
            <EventScene run={n} />
            {ep ? (
              <div className="letter27">
                <img alt="" src={sigil("story" + ep.id)} />
                <div>
                  <b>
                    {Q.travellers[ep.npc]} · {ep.late ? "บทส่งท้าย" : "รับงาน"}
                  </b>
                  {ep.visits > 0 && <small>จำเจ้าได้แล้ว · ช่วยกันมา {ep.visits} เขต</small>}
                  <p>{ep.story}</p>
                </div>
              </div>
            ) : (
              ze && <p className="event-story13">{ze.story}</p>
            )}
            {n.room === "secret" && (
              <>
                <div className="letter27">
                  <img src={sigil("market")} alt="" />
                  <div>
                    <b>ตลาดลับ · {n.gold} ทอง</b>
                    <p>
                      {n.v.marketFloor === n.floor
                        ? "ซื้อแล้ว · เลือกสายด้านล่างเพื่อไปต่อ"
                        : Q.hiddenStock(n).length
                          ? "ซื้อได้ 1 ชิ้น หรือเลือกเพิ่มระดับด้านล่างเพื่อผ่าน"
                          : "ไม่มีสมบัติเหลือขาย"}
                    </p>
                  </div>
                </div>
                {Q.hiddenStock(n).map((id) => (
                  <button
                    key={id}
                    className="line-choice"
                    disabled={n.gold < Q.marketPrice}
                    onClick={() => update((x) => Q.market(x, id))}
                  >
                    <img alt="" className="modal-art10" src={UX.relicIcon(id)} />
                    <div>
                      <b>
                        {Q.relics[id][0]} · {Q.marketPrice} ทอง
                      </b>
                      <small>{Q.relics[id][1]}</small>
                    </div>
                  </button>
                ))}
                <h3>เลือกสายรับ 2 ระดับ</h3>
              </>
            )}
            {n.room === "camp" && n.primary === 3 && <Prep42 language={o.language} n={n} edit={update} />}
            {Q.eventOptions(n).map(([label, desc, disabled], i) => (
              <button
                key={i}
                className={"line-choice" + (ze && i === 2 ? " zone-opt13" : "")}
                disabled={disabled}
                onClick={() => {
                  sfx(ze && i === 2 ? "loot" : "select");
                  update((x) => Q.event(x, i));
                }}
              >
                {ep ? (
                  <img
                    alt=""
                    className="modal-art10"
                    src={
                      i === 0
                        ? sigil(ep.late ? "market" : "letter")
                        : i === 1
                          ? UX.coreIcon("heal")
                          : ep.npc
                            ? sigil("lab")
                            : UX.hudIcon("coin")
                    }
                  />
                ) : ze && i === 2 ? (
                  <img className="modal-art10" alt="" src={UX.zoneEventIcon(Q.zone(n))} />
                ) : (
                  <img
                    className="modal-art10"
                    alt=""
                    src={
                      n.room === "secret"
                        ? UX.mechIcon([n.primary, ...Q.supports(n)][i])
                        : i === 0
                          ? UX.roomIcon(n.room)
                          : i === 1
                            ? UX.hudIcon("coin")
                            : UX.mechIcon(n.primary)
                    }
                  />
                )}
                <div>
                  <b>{label}</b>
                  <small>{desc}</small>
                </div>
              </button>
            ))}
            {n.room === "camp" && (
              <button className="line-choice zone-opt13" disabled={!canForge} onClick={() => open("forge")}>
                <Flame />
                <div>
                  <b>ตีบวกสกิล (+)</b>
                  <small>
                    {canForge
                      ? "เลือก 1 สกิล · เพิ่มพลัง +25% และลด MP/คูลดาวน์ -1"
                      : "สกิลทั้งหมดถูกตีบวกครบแล้ว"}
                  </small>
                </div>
              </button>
            )}
          </>
        );
      }
      default: {
        const grade = Q.runGrade(n);
        const sec = Q.secondary(n);
        const fus = Q.fusionInfo(n);
        return (
          <div className="ending summary-card13">
            {Q.finaleId(n) >= 0 && <EndingArt id={Q.finaleId(n)} />}
            {n.mode === 6 && (
              <div className="seal31" data-earned={n.screen === "clear"}>
                <img src={"/icons/achievement/" + (15 + n.v.trialCode) + ".svg"} alt="" />
                {Q.challenges[n.v.trialCode][0]} ·{" "}
                {n.screen === "clear"
                  ? "พิชิตชาเลนจ์"
                  : n.prize === "หมดเวลา 8 เทิร์น"
                    ? n.prize
                    : "ลองอีกครั้ง"}
              </div>
            )}
            <div className="sum-head13">
              <img className="sum-avatar13" alt="" src={portrait} />
              <div>
                <b className="sum-title13">{n.screen === "clear" ? "พิชิตครบทุกเขต!" : "จบการผจญภัย"}</b>
                <small>
                  {Q.modes[n.mode][0]}
                  {(n.ascension || 0) > 0 ? " · ท้าทาย Lv." + n.ascension : ""} · ชั้น {n.floor} · {heroName}
                </small>
                {sec >= 0 && (
                  <small>
                    สายรอง: {Q.titles[sec]}
                    {fus ? " · " + (fus.star ? "★ " : "") + fus.action : ""}
                  </small>
                )}
              </div>
              <div className="grade-badge13" style={{ "--gc": grade.color } as CSSProperties}>
                <strong>{grade.grade}</strong>
                <span>{grade.label}</span>
              </div>
            </div>
            {n.screen === "loss" && n.defeat && (
              <div className="recap40">
                <b>
                  เทิร์น {n.turn} · {n.defeat.cause}
                </b>
                <p>{n.defeat.advice}</p>
                <button
                  className="minor"
                  onClick={() => {
                    setGuidePath(n.primary);
                    open("guide40");
                  }}
                >
                  {tr("คู่มือ 12 สาย")}
                </button>
              </div>
            )}
            <div className="sum-score13">
              <strong>{numbers(n.score)}</strong>
              <span>คะแนน (สถิติ {numbers(p.records[m])})</span>
            </div>
            <div className="sum-stats13">
              <span>ชนะ {n.kills} ตัว</span>
              <span>กลืน {n.eaten} ครั้ง</span>
              <span>ไม้ตาย {n.ult} ครั้ง</span>
              <span>สมบัติ {n.relics.length} ชิ้น</span>
            </div>
            {!n.v.practice && n.v.settled && (
              <div className="payout34">
                <b>รางวัลถาวร · เซฟ {file}</b>
                {p.dress!.title >= 0 && <small>ฉายา · {Q.achievements[p.dress!.title].name}</small>}
                <Wallet value={Q.earnings(n)} gain />
                {n.v.masteryGains.map((g) => (
                  <small key={g.id}>
                    Path Mastery · {Q.titles[g.id]} +{g.xp} XP · Lv.{g.before}
                    {g.after > g.before ? " → " + g.after : ""}
                    {Q.pathLevels
                      .map((l, i) => (l > g.before && l <= g.after ? " · ปลด" + Q.pathGifts[i] : ""))
                      .join("")}
                  </small>
                ))}
                <small>
                  รวมแล้ว · เอสเซนส์ {numbers(p.wallet.essence)} · ผลึกวิญญาณ {numbers(p.wallet.crystals)} ·
                  แต้มวิจัย {numbers(p.wallet.research)}
                </small>
                {!!n.v.badges.length && (
                  <small>
                    ความสำเร็จใหม่ · {n.v.badges.map((id) => Q.achievements[id].name).join(" · ")}
                  </small>
                )}
              </div>
            )}
            <BuildSummary b={Q.summary(n)} />
            <div className="sum-seed13">
              <span>Seed: {n.worldSeed}</span>
              <button
                type="button"
                onClick={() => {
                  try {
                    navigator.clipboard?.writeText(String(n.worldSeed));
                  } catch {}
                  notify("คัดลอก Seed " + n.worldSeed + " แล้ว!");
                }}
              >
                คัดลอก Seed
              </button>
              {n.mode !== 4 && (
                <button type="button" onClick={() => launch(n.worldSeed)}>
                  เล่น Seed ซ้ำ
                </button>
              )}
            </div>
            {file !== 2 ? (
              <div className="sum-board13">
                <input
                  type="text"
                  maxLength={24}
                  placeholder="ชื่อผู้เล่นสำหรับตารางอันดับ"
                  value={playerName}
                  onChange={(ev) => setPlayerName(ev.target.value)}
                />
                <button type="button" disabled={submitted} onClick={() => submitScore(n)}>
                  {submitted ? "ส่งแล้ว ✓" : "ส่งขึ้นตารางอันดับ"}
                </button>
              </div>
            ) : (
              <p>เซฟ 2 · บันทึกสถิติในเครื่องเท่านั้น</p>
            )}
            <button
              className="minor"
              onClick={() => {
                home();
                setTown(true);
              }}
            >
              กลับหมู่บ้าน
            </button>
            <button className="main-action" onClick={home}>
              กลับหน้าเลือกสาย
            </button>
          </div>
        );
      }
    }
  }
  const unfinished = slots.filter((x): x is Q.Run => !!x);
  function village() {
    const enterGate = () => {
      setTown(false);
      sfx("route");
    };
    function visit(i: number) {
      sfx("select");
      switch (i) {
        case 0:
          open("origin");
          break;
        case 1:
          open("lab341");
          break;
        case 2:
          open("forge341");
          break;
        case 3:
          open("temple341");
          break;
        case 4:
          openCodex(3, 0);
          break;
        case 5:
          setTrainee(picked);
          open("training");
          break;
        case 6:
          setTown(false);
          break;
      }
    }
    return (
      <>
        <header className="hud341">
          <button disabled={bad} aria-label={tr("เปลี่ยนเซฟ")} onClick={leave}>
            ‹ {tr("เซฟ")} {file}
          </button>
          <button aria-label={tr("ทรัพยากรถาวร")} onClick={() => openCodex(0, 0)}>
            <Wallet value={p.wallet} />
          </button>
          <button
            aria-label={tr("เสียง")}
            aria-pressed={!!sounding}
            onClick={() =>
              change(
                sounding
                  ? { muted: true }
                  : {
                      muted: false,
                      ...(!o.audio && !o.music && !o.ambient && !o.uiAudio ? { audio: true } : {}),
                    },
              )
            }
          >
            <HudSymbol name={sounding ? "sound" : "mute"} />
          </button>
          <button aria-label={tr("ตั้งค่าเกม")} onClick={() => open("options")}>
            <HudSymbol name="gear" />
          </button>
        </header>
        <div className="villageTitle345">
          <h1 className="townName341">{Q.achievements[p.dress!.title]?.name ?? tr("หมู่บ้านสไลม์")}</h1>
          <button aria-label={tr("ห้องแต่งตัว")} data-dress onClick={() => dressUp(true)}>
            <img src="/icons/style/3.svg" alt="" />
            {tr("แต่งตัว 3D")}
          </button>
        </div>
        <VillageMap
          reveal={guiding ? lessons.cleared : 10}
          options={o}
          visit={visit}
          paused={!!panel}
          profile={p}
          starter={picked}
          saveKey={key}
          shortcuts={
            <>
              <button className="intro40" onClick={() => open(file === 2 ? "lesson40" : "course421")}>
                <img src="/atlas40/play.svg" alt="" />{" "}
                {file === 2
                  ? tr("บทฝึกแรก")
                  : (o.language === "en" ? "Lessons " : "บทเรียน ") + lessons.drills.length + "/5"}
              </button>
              {(!guiding || lessons.cleared >= 3) && (
                <button aria-label="ทางลัดความชำนาญสาย" onClick={() => open("paths")}>
                  <img src={formImage(picked, 0)} alt="" />
                  Lv.{permanentLevel}
                </button>
              )}
              {(!guiding || lessons.cleared >= 1) && (
                <button aria-label="ทางลัดเหรียญรางวัล" onClick={() => open("honors345")}>
                  <img src="/icons/achievement/99.svg" alt="" />
                  {p.achievements!.length}/100
                </button>
              )}
            </>
          }
        />
        <footer className="dock341">
          <button onClick={enterGate}>
            <img className="gate40" src="/atlas40/flag.svg" alt="" />
            {tr("เลือกสายและโหมด")}
          </button>
          {unfinished.length > 0 && (
            <button
              className="journeys349"
              aria-label={tr("ดูรอบค้างทั้งหมด")}
              onClick={() => open("journeys349")}
            >
              <span>
                {tr("รอบค้าง")} <b>{unfinished.length}</b>
              </span>
            </button>
          )}
          <button className="quick341" onClick={() => (saved ? resume(saved) : launch())}>
            <img src={formImage(saved?.primary ?? picked, saved ? Q.formLevel(saved) : 0)} alt="" />
            <span>
              <b>{saved ? tr("เล่นต่อ") + " · " + tr("ชั้น") + " " + saved.floor : tr("เริ่มผจญภัย")}</b>
              <small>
                {tr(Q.modes[m][0])} · {tr(Q.titles[saved?.primary ?? picked])}
              </small>
            </span>
          </button>
        </footer>
      </>
    );
  }
  function lobby() {
    return (
      <>
        <div className="setupScroll40">
          <div className="switch34">
            <button
              onClick={() => {
                setTown(true);
                sfx("select");
              }}
            >
              <House /> {tr("หมู่บ้าน")}
            </button>
            <button aria-label={tr("เปลี่ยนเซฟ")} disabled={busy || bad} onClick={leave}>
              ‹ {tr("เซฟ")} {file} · {tr("เปลี่ยน")}
            </button>
            <button aria-label={tr("ทรัพยากรถาวร")} onClick={() => openCodex(0, 0)}>
              <Wallet value={p.wallet} />
            </button>
          </div>
          <div className="pick32" aria-label="ตั้งค่ารอบ">
            <button
              onClick={() => setPicker(0)}
              aria-pressed={picker === 0}
              aria-label={tr("เลือกสายเริ่มต้น")}
            >
              <img src={formImage(picked, 0)} alt="" />
              <span>
                {tr("สาย")}
                <b>{tr(Q.titles[picked])}</b>
              </span>
            </button>
            <button
              onClick={() => setPicker(1)}
              aria-pressed={picker === 1}
              aria-label={tr("เลือกโหมดการเล่น")}
            >
              <img src={UX.modeIcon(m)} alt="" />
              <span>
                {tr("โหมด")}
                <b>{tr(Q.modes[m][0])}</b>
              </span>
            </button>
          </div>
          <div className="pickPane32" data-visible={picker === 0}>
            <Heading>{m === 4 ? tr("สายประจำวัน") : tr("เลือกสายเริ่มต้น")}</Heading>
            {guiding && (
              <div className="more421">
                <span>
                  {o.language === "en"
                    ? lessons.cleared
                      ? "More modes open as you play"
                      : "Clear floor 1 for 12 paths and builds"
                    : lessons.cleared
                      ? "ผ่านชั้นเพิ่มเพื่อเปิดโหมดใหม่"
                      : "ผ่านชั้น 1 เพื่อเปิด 12 สายและบิลด์"}
                </span>
                <button type="button" onClick={showAll}>
                  {o.language === "en" ? "Show all" : "แสดงทั้งหมด"}
                </button>
              </div>
            )}
            <div className="path-grid" data-intro={guiding && !lessons.cleared}>
              {Q.starters
                .filter((t) => !guiding || lessons.cleared >= 1 || [0, 5, 11, picked].includes(t))
                .map((t) => (
                  <button
                    key={t}
                    data-tip={tr(Q.titles[t]) + " · " + Q.fieldGuide[t]}
                    disabled={m === 4 && t !== picked}
                    aria-pressed={picked === t}
                    style={{ "--path": Q.colors[t] } as CSSProperties}
                    onClick={() => {
                      startAs(t);
                      sfx("skill", t);
                    }}
                  >
                    <img alt="" src={formImage(t, 0)} />
                    <b>{tr(Q.titles[t])}</b>
                    {picked === t && <Check />}
                  </button>
                ))}
            </div>
            {(!guiding || lessons.cleared >= 1) && (
              <BuildChooser42
                language={o.language}
                p={picked}
                selected={styles42[picked]}
                choose={(i) => setStyles42((prev) => prev.map((b, t) => (t === picked ? i : b)))}
              />
            )}
            <div className="lobby-preview12">
              <div className="trait-line">
                <img
                  className="m-hdr-px14"
                  alt=""
                  src={"/paths42/b" + picked + "-" + styles42[picked] + ".svg"}
                />
                <em className={"diff10 diff-" + UX.pathGuides[picked].diffTone}>
                  {UX.pathGuides[picked].difficulty}
                </em>
                <span>
                  {tr(Q.mechanics[picked])} · {UX.pathGuides[picked].role}
                </span>
              </div>
              <div className="lobby-skills12 path-art28">
                {[0, 1, 2, 3].map((k) => (
                  <img
                    key={k}
                    alt=""
                    title={Q.skillNames[picked][k] + " — " + UX.skillShortDesc(picked * 4 + k, picked === 4)}
                    src={UX.skillIcon(picked * 4 + k, picked)}
                  />
                ))}
                <img alt="" title={Q.ultNames[picked] + " (ไม้ตาย)"} src={UX.skillIcon(-3, picked)} />
                <button type="button" onClick={() => openCodex(1, 0)}>
                  {tr("ดูสกิลทั้งหมด")}
                </button>
              </div>
            </div>
            <div className="actions345">
              <button
                className="rank343"
                onClick={() => {
                  setGuidePath(picked);
                  open("guide40");
                }}
              >
                <img src="/atlas40/journal.svg" alt="" /> {tr("คู่มือ 12 สาย")}
              </button>
              <button className="rank343" onClick={() => open("lesson40")}>
                <img src="/atlas40/play.svg" alt="" /> {tr("บทฝึกแรก")}
              </button>
            </div>
            <details className="preparation40">
              <summary>
                <img src="/atlas40/star.svg" alt="" />
                <b>{tr("เตรียมบิลด์")}</b>
                <span>
                  Lv.{permanentLevel} · DNA {Q.budgetUsed(p.research!)}/{Q.dnaBudget}
                </span>
              </summary>
              <div>
                <div className="actions345">
                  <button className="rank343" data-dress onClick={() => dressUp(true)}>
                    <img src="/icons/style/9.svg" alt="" />
                    {tr("แต่งตัว 3D")}
                  </button>
                  <button className="rank343" aria-label={tr("ความสำเร็จ")} onClick={() => open("honors345")}>
                    <img src="/icons/achievement/99.svg" alt="" />
                    {tr("เหรียญ")} {p.achievements!.length}/100
                  </button>
                </div>
                <button className="rank343" onClick={() => open("paths")}>
                  {permanentLevel >= 3 && <img src={badgeImage(picked)} alt="" />}
                  <span>
                    {permanentLevel === 30 ? Q.pathTitles[picked] : "Path Mastery"} · Lv.{permanentLevel}
                  </span>
                  <span>{m === 4 ? "รายวัน · ค่ามาตรฐาน" : tr("จัดสาย ›")}</span>
                </button>
                <button className="rank343" onClick={() => open("lab341")}>
                  <img src="/legacy34/research.svg" alt="" />
                  <span>{tr("DNA เริ่มต้น")}</span>
                  <span>
                    {m === 4
                      ? "รายวัน · ค่ามาตรฐาน"
                      : tr("งบ") +
                        " " +
                        Q.budgetUsed(p.research!) +
                        "/" +
                        Q.dnaBudget +
                        " · " +
                        tr("จัดชุด ›")}
                  </span>
                </button>
              </div>
            </details>
          </div>
        </div>
        <footer className="startDock40" aria-label={tr("โหมดการเล่น")}>
          <div className="pickPane32" data-visible={picker === 1}>
            <div className="row-label">
              <b>{tr("โหมดการเล่น")}</b>
              <small>
                {m === 1
                  ? "สูงสุด " + p.depth + " ชั้น"
                  : m === 4
                    ? saved?.day || Q.dayKey()
                    : tr("สถิติ") + " " + numbers(p.records[m])}
              </small>
            </div>
            <div className="mode-list" data-intro={guiding && !lessons.cleared}>
              {Q.modes.map(([name], i) =>
                guiding && modeAt[i] > lessons.cleared && i !== m && !slots[i] ? null : (
                  <button key={i} aria-pressed={i === m} onClick={() => chooseMode(i)}>
                    <img className="mode-ico17" alt="" src={UX.modeIcon(i)} />
                    {tr(name)}
                    {slots[i] && <i aria-label="มีเซฟ" />}
                  </button>
                ),
              )}
            </div>
            <div className="modeDetails40">
              {m === 6 && (
                <section className="challenges31">
                  <div>
                    {Q.challenges.map(([name], i) => (
                      <button key={i} aria-pressed={challenge === i} onClick={() => setChallenge(i)}>
                        <img src={"/icons/achievement/" + (15 + i) + ".svg"} alt="" />
                        {p.medals.includes(i) ? "✓ " : ""}
                        {tr(name)}
                      </button>
                    ))}
                  </div>
                  <p>{Q.challenges[challenge][1]}</p>
                  {saved && <small>เซฟร่วม 1 ช่อง · เล่นต่อ {Q.challenges[saved.v.trialCode][0]}</small>}
                </section>
              )}
              <p className="mode-copy">
                {o.language === "en" ? modeHelpEN[m] : Q.modes[m][1]}
                {m === 2 && " · กลืนหมาป่าตัวแรกเพื่อผสม" + Q.feastResult(base, 6).name}
                {m === 4 && " · " + Q.dailyKit(Q.dayKey()).label + " · งดพรสวรรค์ถาวร"}
              </p>
              {m === 3 && (
                <button
                  className="work-link27"
                  onClick={() => {
                    if (!r?.v.practice) setTrainee(picked);
                    open("training");
                  }}
                >
                  <img src={sigil("training")} alt="" />
                  ฝึกบอส · เลือกเฟสได้
                </button>
              )}
              {m === 2 && (
                <div className="ways27 bases27" aria-label="เลือกแก่นเริ่มต้น">
                  {Q.quickBases.map((id) => (
                    <button key={id} onClick={() => setBase(id)} aria-pressed={id === base}>
                      <img src={UX.mechIcon(id)} alt="" />
                      {Q.feastNames[id]}
                    </button>
                  ))}
                </div>
              )}
              {m !== 4 && (
                <div className="lobby-meta13">
                  <div className="asc-row13">
                    <button
                      type="button"
                      className="asc-cycle13"
                      title={Q.ascensions[ascension][1]}
                      onClick={() => {
                        const maxLv = Math.max(1, p.ascUnlocked || 0);
                        setAscension((v) => (v + 1) % (maxLv + 1));
                      }}
                    >
                      <Crown />
                      <b>{Q.ascensions[ascension][0]}</b>
                      <small>{Q.ascensions[ascension][1]}</small>
                    </button>
                    <button
                      type="button"
                      className="seed-toggle13"
                      aria-pressed={showSeed}
                      onClick={() => setShowSeed((v) => !v)}
                    >
                      {seedText.trim() ? "Seed: " + seedText.trim() : tr("ใส่ Seed")}
                    </button>
                  </div>
                  {!!Q.hardGuard(m, ascension, picked) && (
                    <small className="guard346">
                      {tr(Q.titles[picked])} ·{" "}
                      {
                        [
                          "ระเบิดไฟ",
                          "",
                          "ใช้สกิลสายฟ้าหลังจบชุด",
                          "ปรุงยา",
                          "",
                          "",
                          "",
                          "",
                          "",
                          "",
                          "",
                          "เร่งรอยล่า",
                        ][picked]
                      }{" "}
                      · เกราะ {Q.hardGuard(m, ascension, picked) > 0 ? "+" : ""}
                      {Q.hardGuard(m, ascension, picked)}
                    </small>
                  )}
                  {showSeed && (
                    <div className="seed-box13">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="กรอกเลข Seed เพื่อเล่นด่านเดียวกับเพื่อน"
                        value={seedText}
                        onChange={(ev) => setSeedText(ev.target.value)}
                      />
                      {seedText && (
                        <button type="button" onClick={() => setSeedText("")}>
                          ล้าง
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          {saved ? (
            <>
              <button className="main-action" onClick={() => resume(saved)}>
                <Footprints />
                {tr("เล่นต่อ")} · {tr(Q.titles[saved.primary])} · {tr("ชั้น")} {saved.floor}
              </button>
              <button className="minor" onClick={() => open("reset")}>
                {o.language === "en" ? (
                  "New run · " + tr(Q.titles[picked])
                ) : (
                  <>เริ่มรอบใหม่ด้วย{pathLabel(picked)}</>
                )}
              </button>
            </>
          ) : (
            <button className="main-action" onClick={() => launch()}>
              <Swords />
              {tr("เริ่มผจญภัย")}
            </button>
          )}
          {classic && (
            <a href="/classic" className="classic">
              เล่นต่อจากเซฟดั้งเดิม 8 ชั้น
            </a>
          )}
        </footer>
      </>
    );
  }
  function switcher(list: string[]) {
    return (
      <div className="switcher">
        {list.map((s, i) => (
          <button key={i} aria-pressed={tab === i} onClick={() => setTab(i)}>
            {s}
          </button>
        ))}
      </div>
    );
  }
  function subSwitcher(list: string[]) {
    return (
      <div className="switcher sub-switch12">
        {list.map((s, i) => (
          <button key={i} aria-pressed={subTab === i} onClick={() => setSubTab(i)}>
            {s}
          </button>
        ))}
      </div>
    );
  }
  function journalSection() {
    const showItem = (seen: boolean) => collectionFilter === 0 || (collectionFilter === 1 ? seen : !seen);
    return (
      <>
        {subSwitcher([
          "ศัตรู (" + p.seen.length + "/" + Q.names.length + ")",
          "ร่าง (" + p.forms.length + "/36)",
          "สมบัติ (" + p.items.length + "/" + Q.relics.length + ")",
          "สูตรแก่น (" + (p.recipes?.length ?? 0) + "/" + Q.feastRecipes.length + ")",
          "ฉากจบ",
        ])}
        {subTab < 3 && (
          <div className="filters32">
            {["ทั้งหมด", "ค้นพบแล้ว", "ยังขาด"].map((label, i) => (
              <button key={i} aria-pressed={collectionFilter === i} onClick={() => setCollectionFilter(i)}>
                {label}
              </button>
            ))}
          </div>
        )}
        {subTab === 3 && <FeastBook run={r} profile={p} />}
        {subTab === 4 && <EndingBook profile={p} />}
        {subTab === 0 && (
          <>
            <p>
              พบแล้ว {p.seen.length} / {Q.names.length} · กลืนกิน {p.essence.length} ชนิด
            </p>
            <p className="hunt-intro28">
              <img alt="" src={glyph("hidden")} /> ในผจญภัย Endless และฝันร้าย ชนะมินิบอสชั้นที่ 7 ของเขต
              เพื่อพบบอสลับชั้นที่ 9
            </p>
            {Q.zones.map(
              (name, i) =>
                Q.speciesIn(i).some((id) => showItem(p.seen.includes(id))) && (
                  <section key={i}>
                    <h3>{name}</h3>
                    <div className="portraits species28">
                      {Q.speciesIn(i).map((id, k) => {
                        const seen = p.seen.includes(id);
                        if (!showItem(seen)) return null;
                        return (
                          <div key={k} className={seen ? "seen" : "unseen10"}>
                            <img src={src(id)} alt="" loading="lazy" />
                            <b>{seen ? Q.names[id] : "???"}</b>
                            {Q.rankTitle(id) && <small className="tier28">{Q.rankTitle(id)}</small>}
                            <small>
                              {p.essence.includes(id) ? "กลืนแล้ว" : seen ? "พบแล้ว" : "ยังไม่พบ"}
                            </small>
                            {seen && <small className="codex-drop">DNA {Q.organs[Q.organFor(id)]}</small>}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ),
            )}
          </>
        )}
        {subTab === 1 && (
          <>
            <p>เปิดแล้ว {p.forms.length} / 36 · สะสมพลังถึง Lv.2, 5 และ 20</p>
            <div className="portraits growth15">
              {Q.forms.flatMap((pair, t) =>
                ["ร่างแรก", ...pair, Q.legends[t]].map(
                  (name, stage) =>
                    showItem(!stage || p.forms.includes(stage === 3 ? 24 + t : t * 2 + stage - 1)) && (
                      <div
                        className={
                          !stage || p.forms.includes(stage === 3 ? 24 + t : t * 2 + stage - 1) ? "seen" : ""
                        }
                        key={t + "-" + stage}
                      >
                        <img src={formImage(t, stage)} alt="" loading="lazy" />
                        <b>{name}</b>
                        <small>
                          {Q.titles[t]} · Lv.{[1, 2, 5, 20][stage]}
                        </small>
                      </div>
                    ),
                ),
              )}
            </div>
          </>
        )}
        {subTab === 2 && (
          <>
            <p>
              ครอบครองแล้ว {p.items.length} / {Q.relics.length} ชิ้น
            </p>
            {Q.relics.map(
              (a, i) =>
                showItem(p.items.includes(i)) && (
                  <div className="entry6" key={i}>
                    <Item id={i} />
                    {p.items.includes(i) ? <Check /> : <Lock />}
                  </div>
                ),
            )}
          </>
        )}
      </>
    );
  }
  function guideLink() {
    return (
      <div className="guide-link28">
        <h2>คลังข้อมูล</h2>
        <button type="button" onClick={() => open("icons")}>
          <img src={glyph("book")} alt="" />
          คู่มือไอคอน
        </button>
      </div>
    );
  }
  function codex() {
    const roomOrder: Q.Room[] = [
      "fight",
      "swarm",
      "elite",
      "boss",
      "camp",
      "shop",
      "shrine",
      "chest",
      "portal",
      "traveller",
      "secret",
      "trial",
    ];
    if (r) {
      const step = Q.span(r);
      const startFl = Math.floor((r.floor - 1) / step) * step + 1;
      const maxFl = Q.length(r) ? Math.min(Q.length(r), startFl + step - 1) : startFl + step - 1;
      return (
        <>
          {guideLink()}
          {switcher(["บิลด์ & สกิล", "วิวัฒนาการ", "คำศัพท์ & กฎ", "แผนที่ & สมุด"])}
          {tab === 0 && (
            <>
              <div className="loadout32">
                <img src={portrait} alt="" />
                <div>
                  <b>
                    {Q.titles[r.primary]} Lv.{r.rank[r.primary]}
                    {Q.secondary(r) >= 0
                      ? " × " + Q.titles[Q.secondary(r)] + " Lv." + r.rank[Q.secondary(r)]
                      : ""}
                  </b>
                  <span>
                    {Q.fusionInfo(r)?.action || Q.mechanics[r.primary]} · DNA {r.v.body.length}/
                    {Q.dnaSlots(r)} · สมบัติ {r.relics.length}
                  </span>
                </div>
              </div>
              <div className="stat-strip12">
                <span>โจมตี +{r.power + r.talents[1]}</span>
                <span>
                  HP {r.hp}/{r.max}
                </span>
                <span>
                  MP {r.mp}/{r.cap}
                </span>
                {Q.oaths.map(
                  ([name], i) =>
                    Q.pactCount(r, i) > 0 && (
                      <span key={i}>
                        {name} ×{Q.pactCount(r, i)}
                      </span>
                    ),
                )}
              </div>
              <h3>สกิลพร้อมใช้ · {r.skills.length}/4</h3>
              {r.skills.map((s, i) => {
                const k = Q.skill(r, s);
                return (
                  <div className="entry6" key={s}>
                    <img className="entry-art10" alt="" src={UX.battleIcon(r, s)} />
                    <div>
                      <b>
                        {i + 1} · {k.label}{" "}
                        <em className={"pill10 role-" + k.k}>
                          {r.v.edges[s] === 1 ? "เจาะ" : r.v.edges[s] === 2 ? "กวาด" : UX.roleTag[k.k]}
                        </em>
                      </b>
                      <small>{UX.skillShortDesc(s, r.primary === 4)}</small>
                      {Q.branchOf(r, s) && (
                        <small>
                          ✦ {Q.branchOf(r, s).name} · {Q.branchOf(r, s).detail}
                        </small>
                      )}
                      <small>
                        {k.guard ? "เกราะ +" + k.block : "โจมตี " + k.damage} ·{" "}
                        {k.cost ? "ใช้ " + k.cost + (k.hpCost ? " HP" : " MP") : "ฟรี"}
                        {k.cooldown ? " · พัก " + k.cooldown + " ตา" : ""}
                      </small>
                    </div>
                  </div>
                );
              })}
              {fight && (
                <button className="minor" onClick={() => open("artifacts")}>
                  เปิดใช้สมบัติในศึกนี้
                </button>
              )}
              <h3>พรที่เลือก</h3>
              {!r.v.mods.length && !r.v.extra && (
                <p>ยังไม่มีพรที่เลือก · รับพรได้เมื่อวิวัฒนาการและทุก 5 ชั้น</p>
              )}
              {r.v.extra > 0 && <p>ขยายกองทัพ · เพิ่มที่ว่าง +{r.v.extra} ช่อง</p>}
              {r.v.mods.map((i) => (
                <p key={i}>{Q.branches[i].join(" · ")}</p>
              ))}
              <h3>สมบัติที่ใช้อยู่ · {r.relics.length}</h3>
              {Q.relicSets.map((set, i) => {
                const n = Q.setCount(r, i);
                return (
                  n > 0 && (
                    <p key={i}>
                      ✦ {set.name} {n}/4 · {n >= 2 ? "✓" : "◇"} 2 ชิ้น {set.two} · {n >= 3 ? "✓" : "◇"} 3 ชิ้น{" "}
                      {set.three}
                    </p>
                  )
                );
              })}
              {!r.relics.length && <p>ล่าศัตรูชั้นยอดหรือหาซื้อจากตลาดพเนจร</p>}
              {r.relics.map((i) => (
                <div className="entry6" key={i}>
                  <Item id={i} />
                  {i === 31 && <span>ชั้น {r.egg}</span>}
                  {i === 32 && r.revived && <span>ใช้แล้ว</span>}
                </div>
              ))}
              {library(r)}
            </>
          )}
          {tab === 1 && (
            <>
              <p>
                สลับสายหลักบนแผนที่เพื่อเปลี่ยนกลไก ร่าง และท่าไม้ตาย เริ่มที่ Lv.1 และวิวัฒนาการที่ Lv.2,
                Lv.5 และ Lv.20
              </p>
              <button
                className="minor"
                onClick={() => {
                  setNode(4);
                  open("mastery");
                }}
              >
                Mastery ในรอบ · {Q.masteryLeft(r)} แต้ม
              </button>
              <div className="portraits growth15">
                {["ร่างแรก", ...Q.forms[r.primary], Q.legends[r.primary]].map((name, i) => (
                  <div
                    key={i}
                    className={i <= Q.formLevel(r) ? "seen" : ""}
                    aria-current={i === Q.formLevel(r)}
                  >
                    <img src={formImage(r.primary, i)} alt={name} />
                    <b>{name}</b>
                    <small>Lv.{[1, 2, 5, 20][i]}</small>
                    {i === Q.formLevel(r) && <small>ร่างปัจจุบัน</small>}
                  </div>
                ))}
              </div>
              {r.v.body.length === 4 && <small>สลับสายแล้ว DNA ช่องที่ 4 จะกลับเข้าคลัง</small>}
              {r.rank.map(
                (v, i) =>
                  v > 0 && (
                    <button
                      key={i}
                      className="line-choice"
                      disabled={r.screen !== "map"}
                      aria-pressed={i === r.primary}
                      onClick={() =>
                        update((x) => {
                          Q.switchPath(x, i);
                        })
                      }
                    >
                      <img src={formImage(i, v >= 20 ? 3 : v >= 5 ? 2 : v >= 2 ? 1 : 0)} alt="" />
                      <div>
                        <b>
                          {Q.titles[i]} · Lv.{v}
                        </b>
                        <small>
                          {Q.mechanics[i]} · ไม้ตาย {Q.ultNames[i]}
                        </small>
                      </div>
                      {i === r.primary && <Check />}
                    </button>
                  ),
              )}
              <h3>
                สายรอง ·{" "}
                {Q.supports(r)
                  .map((i) => Q.titles[i])
                  .join(" + ") || "ปลดล็อกที่แท่นบูชาหรือหลังชนะบอส"}
              </h3>
              {(() => {
                const fus = Q.fusionInfo(r);
                return (
                  fus && (
                    <div className="entry6">
                      <img
                        className="entry-art10"
                        alt=""
                        src={UX.pairIcon(fus.pair[0], fus.pair[1], fus.star ? fus.index : -1)}
                      />
                      <div>
                        <b>
                          {fus.star ? "★ ท่าผสานพิเศษ: " : "คำสั่งผสาน: "}
                          {fus.action} ({fus.title})
                        </b>
                        <small>
                          {fus.desc} · กดฟรีไม่เสียเทิร์น (คีย์ F · พัก {fus.cooldown} ตา)
                        </small>
                      </div>
                    </div>
                  )
                );
              })()}
              <h3>คอมโบข้ามสาย · {stars.length}</h3>
              <p>จับคู่สายหลักและสายรองเพื่อเปิดคอมโบอัตโนมัติ + ปลดล็อกท่าผสานพิเศษ</p>
              {Q.synergies.map(([a, b, name, info], idx) => (
                <div className="entry6" key={name}>
                  <Icon id={a} />
                  <Icon id={b} />
                  <div>
                    <b>
                      {name} · {Q.titles[a]} + {Q.titles[b]}
                    </b>
                    <small>{info}</small>
                    <small>
                      ★ ท่าผสาน: {Q.duoFusions[idx][0]} — {Q.duoFusions[idx][1]}
                    </small>
                  </div>
                  {Q.synergy(r, a, b) ? <Check /> : <Lock />}
                </div>
              ))}
            </>
          )}
          {tab === 2 && (
            <>
              {subSwitcher(["คำศัพท์ & กฎ", "บันทึกการต่อสู้"])}
              {subTab === 0 && (
                <>
                  <div className="kw-card10">
                    <em className="chip10 c-phase">สภาพอากาศเขตนี้ · {Q.modifiers[Q.weather(r)]}</em>
                    <p>{Q.rules[Q.weather(r)]}</p>
                    {Q.ruleText(r) && <p>{Q.ruleText(r)!.join(" · ")}</p>}
                  </div>
                  <div className="kw-card10">
                    <em className="chip10 c-pet">กลไกสายหลัก · {Q.mechanics[r.primary]}</em>
                    <p>{Q.instructions[r.primary]}</p>
                  </div>
                  {(
                    [
                      ["combat", "ระบบการต่อสู้"],
                      ["status", "สถานะและเอฟเฟกต์"],
                      ["build", "การสร้างบิลด์และไอเทม"],
                    ] as const
                  ).map(([grp, heading]) => (
                    <section key={grp}>
                      <h3>{heading}</h3>
                      {UX.keywords
                        .filter((kw) => kw.group === grp)
                        .map((kw) => (
                          <div className="kw-card10" key={kw.term}>
                            <em className={"chip10 c-" + kw.tone}>{kw.term}</em>
                            <p>{kw.desc}</p>
                          </div>
                        ))}
                    </section>
                  ))}
                </>
              )}
              {subTab === 1 && (
                <>
                  <h3>บันทึกการต่อสู้ล่าสุด</h3>
                  {!r.log.length && <p>ยังไม่มีบันทึกในห้องนี้</p>}
                  {r.log
                    .slice()
                    .reverse()
                    .map((l, i) => (
                      <p key={i}>{l}</p>
                    ))}
                </>
              )}
            </>
          )}
          {tab === 3 && (
            <>
              {subSwitcher(["แผนที่ทั้งเขต", "12 ห้องแผนที่", "สมุดสะสม", "สูตรแก่น", "ฉากจบ"])}
              {subTab === 3 && <FeastBook run={r} profile={p} />}
              {subTab === 4 && <EndingBook profile={p} />}
              {subTab === 0 && (
                <>
                  <p>
                    {Q.zones[Q.zone(r)]} (ชั้น {startFl}–{maxFl}) · บอส: {Q.names[Q.zone(r) * 6 + 5]}
                  </p>
                  <Atlas run={r} calm={o.calm} />
                  {step === 10 && (
                    <section className="itinerary30">
                      <b>เส้นทางลับ · {Q.underways[Q.zone(r)][0]}</b>
                      <small>เลือกคุยกับตัวละครบนหน้าเลือกเส้นทางก่อนเดินต่อ</small>
                      {Q.worldCast.map((name, i) => (
                        <div key={i}>
                          <img alt="" src={npcImage(i)} />
                          <span>
                            ชั้น {startFl + 1 + 2 * i} · {name}
                            <small>
                              {
                                [
                                  "ซื้อตรา 25 ทอง หรือรับเสบียงฟรี",
                                  "แสดงตรา หรือรับคำท้าแล้วชนะ 1 ศึกในสองชั้น",
                                  "เปิดทางกลาง 2 ชั้น หรือขอพรสำหรับบอส",
                                ][i]
                              }
                            </small>
                          </span>
                        </div>
                      ))}
                      <small>
                        ในดันเจียน · {Q.underways[Q.zone(r)][2]} · ผ่านห้องแรกรับ 35 ทอง
                        ผ่านห้องที่สองรับสมบัติ
                      </small>
                    </section>
                  )}
                </>
              )}
              {subTab === 1 && (
                <>
                  <p>
                    แผนที่มี 3 เลน (ซ้าย / กลาง / ขวา) เดินตรงหรือเฉียงไปเลนติดกันได้
                    และก่อนชั้นบอสจะเปิดทุกทาง
                  </p>
                  {roomOrder.map((kind) => {
                    const meta = UX.roomMeta[kind];
                    return (
                      <div className="entry6" key={kind}>
                        <img className="entry-art10" alt="" src={UX.roomIcon(kind)} />
                        <div>
                          <b>
                            {Q.rooms[kind][0]} <em className="rm-risk10">{meta.risk}</em>
                          </b>
                          <small>{meta.tag}</small>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
              {subTab === 2 && (
                <>
                  <p>
                    ศัตรู {p.seen.length}/{Q.names.length} (กลืน {p.essence.length}) · ร่าง {p.forms.length}
                    /36 · สมบัติ {p.items.length}/{Q.relics.length}
                  </p>
                  {Q.zones.map((name, i) => (
                    <section key={i}>
                      <h3>{name}</h3>
                      <div className="portraits species28">
                        {Q.speciesIn(i).map((id, k) => {
                          const seen = p.seen.includes(id);
                          return (
                            <div key={k} className={seen ? "seen" : "unseen10"}>
                              <img src={src(id)} alt="" loading="lazy" />
                              <b>{seen ? Q.names[id] : "???"}</b>
                              {Q.rankTitle(id) && <small className="tier28">{Q.rankTitle(id)}</small>}
                              <small>
                                {p.essence.includes(id) ? "กลืนแล้ว" : seen ? "พบแล้ว" : "ยังไม่พบ"}
                              </small>
                              {seen && (
                                <small className="codex-drop">DNA {Q.organs[Q.organFor(id, r)]}</small>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </>
              )}
            </>
          )}
        </>
      );
    }
    // Lobby Unified Codex
    const previewSkills = [-1, -2, active * 4, active * 4 + 1, active * 4 + 2, active * 4 + 3, -4, -3];
    return (
      <>
        {guideLink()}
        {switcher(["นักผจญภัย", "สกิลสายนี้", "คำศัพท์ & กฎ", "สมุดสะสม"])}
        {tab === 0 && (
          <>
            {subSwitcher(["โปรไฟล์ & พรสวรรค์", "ตารางอันดับ", "ประวัติ"])}
            {subTab === 2 && <Archive31 p={p} />}
            {subTab === 0 && (
              <>
                <p>
                  นักผจญภัย Lv.{lev} · {numbers(p.xp)} / {numbers(lev * lev * 100)} XP · แต้มพรสวรรค์ {p.pts}{" "}
                  · ปลดล็อกท้าทาย Lv.{Math.max(1, p.ascUnlocked || 0)}/5
                </p>
                {bar(p.xp - (lev - 1) ** 2 * 100, (2 * lev - 1) * 100, "mana")}
                <div className="payout34">
                  <b>ทรัพยากรถาวร · เซฟ {file}</b>
                  <Wallet value={p.wallet} />
                  <small>
                    เอสเซนส์จากชั้นที่ไปถึง · ผลึกวิญญาณจากบอส ชาเลนจ์และความสำเร็จใหม่ ·
                    แต้มวิจัยจากการกลืนและเก็บ DNA
                  </small>
                  <small>
                    ได้รับเมื่อจบรอบทั้งแพ้และชนะ ยกเว้นการฝึก ใช้เอสเซนส์เพิ่มแต้มต้นกำเนิด
                    หรือใช้ผลึกฝึกสายที่เลือก ใช้แต้มวิจัยเพิ่มดาว DNA ที่ห้องทดลอง
                  </small>
                </div>
                <div className="entries343">
                  <button onClick={() => open("lab341")}>
                    <img alt="" src="/legacy34/research.svg" />
                    วิจัย DNA · {p.research!.stars.reduce((a, b) => a + b, 0)}/305 ดาว
                  </button>
                  <button onClick={() => open("origin")}>
                    <img alt="" src="/icons/mastery/18.svg" />
                    ต้นไม้ต้นกำเนิด · {p.legacy!.kit.nodes.length}/72
                  </button>
                  <button onClick={() => open("paths")}>
                    <img alt="" src={badgeImage(picked)} />
                    Path Mastery · Lv.{permanentLevel}
                  </button>
                </div>
                <Honors p={p} edit={editProfile} />
                <h3>สถิติ · เล่นจบ {p.runs} รอบ</h3>
                <p>
                  สถิติสูงสุด {numbers(p.best)} คะแนน · Endless ชั้น {p.depth}
                </p>
                {Q.modes.map(([name], i) => (
                  <div className="entry6" key={name}>
                    <div>
                      <b>{name}</b>
                      <small>{i === 1 ? "ชั้น " + p.depth : "ชนะ " + p.wins[i] + " รอบ"}</small>
                    </div>
                    <span>{numbers(p.records[i])} คะแนน</span>
                  </div>
                ))}
              </>
            )}
            {subTab === 1 && (
              <>
                <div className="switcher sub-switch12">
                  {[
                    [4, "รายวัน (" + Q.dayKey() + ")"],
                    [1, "Endless"],
                    [0, "ผจญภัย"],
                    [5, "ฝันร้าย"],
                    [6, "ชาเลนจ์"],
                  ].map(([id, label]) => (
                    <button
                      key={String(id)}
                      aria-pressed={boardMode === id}
                      onClick={() => setBoardMode(Number(id))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {offline && (
                  <p role="status" className="offline14">
                    ตารางอันดับในเครื่อง (Offline) · คะแนนอาจไม่ถูกเก็บถาวร
                  </p>
                )}
                {boardLoading && <p>กำลังโหลดตารางอันดับ...</p>}
                {!offline && !boardLoading && !board.length && (
                  <p>ยังไม่มีคะแนนในหมวดนี้ — เล่นจบรอบแล้วส่งคะแนนเป็นคนแรก!</p>
                )}
                {board.map((row, idx) => (
                  <div className="entry6" key={row.id}>
                    <span className="rank-num13">#{idx + 1}</span>
                    <img className="entry-art10" alt="" src={UX.skillIcon(-3, row.path)} />
                    <div>
                      <b>
                        {row.player} {row.ascension > 0 && <em className="asc-pill13">Lv.{row.ascension}</em>}
                      </b>
                      <small>
                        {pathLabel(row.path)}
                        {row.secondary >= 0 ? " + " + Q.titles[row.secondary] : ""} · ชั้น {row.floor}
                      </small>
                    </div>
                    <span>{numbers(row.score)}</span>
                  </div>
                ))}
              </>
            )}
          </>
        )}
        {tab === 1 && (
          <>
            <div className="kw-card10 exhibit29">
              <div className="sequence29" aria-label={"ระดับพลัง" + Q.mechanics[active]}>
                {[0, 1, 2, 3].map((k) => (
                  <img key={k} width={96} height={64} src={"/paths/p" + active + "-" + k + ".svg"} alt="" />
                ))}
              </div>
              <em className="chip10 c-pet">
                {pathLabel(active)} · {Q.mechanics[active]}
              </em>
              <p>{Q.instructions[active]}</p>
              <p>แตะภาพประจำสายในสนามเพื่อขยายและดูคำสั่ง</p>
            </div>
            <h3>สกิลประจำ{pathLabel(active)}</h3>
            {previewSkills.map((s) => {
              const t = s < 0 ? active : Math.floor(s / 4);
              const k = s < 0 ? -1 : s % 4;
              const label =
                s === -1
                  ? "กระแทกเมือก"
                  : s === -2
                    ? "เกราะเจล"
                    : s === -3
                      ? Q.ultNames[active] + " (ไม้ตาย)"
                      : s === -4
                        ? "กลืนกิน"
                        : Q.skillNames[t][k];
              return (
                <div className="entry6" key={s}>
                  <img className="entry-art10" alt="" src={UX.skillIcon(s, active)} />
                  <div>
                    <b>
                      {label} {k >= 0 && <em className={"pill10 role-" + k}>{UX.roleTag[k]}</em>}
                    </b>
                    <small>{UX.skillShortDesc(s, active === 4)}</small>
                  </div>
                </div>
              );
            })}
          </>
        )}
        {tab === 2 && (
          <>
            {(
              [
                ["combat", "ระบบการต่อสู้"],
                ["status", "สถานะและเอฟเฟกต์"],
                ["build", "การสร้างบิลด์และไอเทม"],
              ] as const
            ).map(([grp, heading]) => (
              <section key={grp}>
                <h3>{heading}</h3>
                {UX.keywords
                  .filter((kw) => kw.group === grp)
                  .map((kw) => (
                    <div className="kw-card10" key={kw.term}>
                      <em className={"chip10 c-" + kw.tone}>{kw.term}</em>
                      <p>{kw.desc}</p>
                    </div>
                  ))}
              </section>
            ))}
            <h3>ห้องบนแผนที่ (12 แบบ)</h3>
            {roomOrder.map((kind) => {
              const meta = UX.roomMeta[kind];
              return (
                <div className="entry6" key={kind}>
                  <img className="entry-art10" alt="" src={UX.roomIcon(kind)} />
                  <div>
                    <b>
                      {Q.rooms[kind][0]} <em className="rm-risk10">{meta.risk}</em>
                    </b>
                    <small>{meta.tag}</small>
                  </div>
                </div>
              );
            })}
          </>
        )}
        {tab === 3 && journalSection()}
      </>
    );
  }
  function library(n: Q.Run) {
    const v = n.v;
    return (
      <>
        <h3>
          คลัง DNA · {v.body.length}/{Q.dnaSlots(n)}
        </h3>
        {n.primary === 11 && (
          <div className="mut15">
            <div className="field26">
              <label>
                ปักหมุดล่า DNA{" "}
                <select
                  value={v.pinned}
                  onChange={(ev) => {
                    const k = Number(ev.currentTarget.value);
                    update((x) => {
                      x.v.pinned = k;
                    });
                  }}
                >
                  <option value={-1}>ไม่ปักหมุด</option>
                  {Q.organs.map((name, k) => (
                    <option key={k} value={k}>
                      {name} · Lv.{v.dna[k]}
                    </option>
                  ))}
                </select>
              </label>
              {v.pinned >= 0 && (
                <p>
                  แหล่งล่า · {Q.organSources(n, v.pinned).join(" / ")}
                  <br />
                  คู่กลายพันธุ์ ·{" "}
                  {Q.mutations
                    .filter((m) => m.pair.includes(v.pinned))
                    .flatMap((m) =>
                      m.pair
                        .filter((k) => k !== v.pinned)
                        .map((k) => Q.organs[k] + (v.dna[k] ? " ✓" : " · ยังขาด")),
                    )
                    .join(" / ") || "ไม่มีคู่"}
                </p>
              )}
            </div>
            <b>ล่า {v.hunts}/3 · กลืนเป้าที่มีรอยล่าเพื่อเก็บ DNA</b>
            <small>Lv.2 เพิ่มช่องที่ 4 · Lv.5 ใช้คู่แรกที่ครบ · Mastery ยีนคู่เปิด 2 คู่</small>
            {Q.mutations.map((m, i) => (
              <details key={m.name}>
                <summary>
                  <img className="stamp27" alt="" src={glyph("mut" + i)} />{" "}
                  {Q.activeMutations(n).includes(i) ? "✦ ใช้งาน · " : ""}
                  {m.name} · {m.pair.map((k) => Q.organs[k]).join(" + ")}
                </summary>
                {m.tip}
              </details>
            ))}
          </div>
        )}
        <p>
          รับจากการ์ดทองของชั้นยอด บอส และบททดสอบที่ชนะใน 6 ตา ได้ซ้ำจะเพิ่มระดับจนถึง Lv.4
          ส่วนเกินกลายเป็นเศษยีน ใส่ครบ 3 ชิ้นเริ่มศึกด้วยเกราะ +2
          {v.body.length >= Q.dnaSlots(n)
            ? " · ช่องเต็ม แตะชิ้นที่ใส่อยู่เพื่อถอดก่อน"
            : " · แตะเพื่อถอดหรือใส่"}
        </p>
        {!n.dropVersion && <p>รอบนี้เริ่มก่อน V24 และยังใช้แหล่ง DNA เดิม</p>}
        {Q.organs
          .map((_, i) => i)
          .sort((a, b) => Number(!!v.dna[b]) - Number(!!v.dna[a]))
          .map((i) => (
            <button
              className="line-choice dna-entry"
              disabled={
                !v.dna[i] || (fight && v.used) || (!v.body.includes(i) && v.body.length >= Q.dnaSlots(n))
              }
              aria-pressed={v.body.includes(i)}
              key={i}
              onClick={() => update((x) => Q.equipDNA(x, i))}
            >
              <img className="modal-art10" alt="" src={UX.organIcon(i)} />
              <div>
                <b>
                  {Q.organs[i]} · {v.dna[i] ? "Lv." + v.dna[i] : "ยังไม่มี"}
                  {v.body.includes(i) && " · ใส่อยู่"}
                </b>
                <small>{Q.organText(i, v.dna[i])}</small>
                {v.dna[i] > 0 && v.dna[i] < 4 && <small>ถัดไป · {Q.organText(i, v.dna[i] + 1)}</small>}
                <small className="codex-drop">พบจาก {Q.organSources(n, i).join(" · ")}</small>
              </div>
              {v.body.includes(i) && <Check />}
            </button>
          ))}
      </>
    );
  }
  function tactics(n: Q.Run) {
    const p = n.primary,
      v = n.v,
      mix = p === 3 || p === 10,
      words = p === 3 ? Q.reagents : Q.runes;
    const press = (i: number) => {
      update((x) => Q.prepare(x, i));
      open(null);
    };
    function loadRecipe(code: string) {
      if (v.used || !code.startsWith(v.sealed)) return;
      update((x) => {
        x.v.mix = code;
      });
      modal.current?.scrollTo(0, 0);
      modal.current?.querySelector?.(".inside6")?.scrollTo(0, 0);
    }
    const list = p === 3 ? Q.potions : Q.spells;
    const buttons = (data: string[], sel: number, fn: (i: number) => void) => (
      <div className="pick8">
        {data.map((label, i) => (
          <button key={label} aria-pressed={i === sel} onClick={() => fn(i)}>
            {label}
          </button>
        ))}
      </div>
    );
    const guide = UX.pathGuides[p];
    return (
      <>
        <h2 className="tac-title14" style={{ color: Q.colors[p] }}>
          <img className="m-hdr-px14 lg" alt="" src={"/paths42/p" + p + ".svg"} />
          {Q.mechanics[p]} · {Q.meter(n)}
        </h2>
        {n.screen === "battle" && fieldAction(n)}
        <p className="break-tip35">
          เบรก{pathLabel(p)} +3 · {Q.pathBreakTips[p]}
        </p>
        <PathDetail
          language={o.language}
          n={n}
          edit={update}
          close={() => open(null)}
          openDNA={() => document.getElementById("organ-library29")?.scrollIntoView({ block: "start" })}
        />
        {p === 11 && <section id="organ-library29">{library(n)}</section>}
        {mix && (
          <>
            <h3>
              {p === 10
                ? "สมุดคาถา · " + Object.keys(list).length + " สูตรพิเศษจาก 216 สูตร"
                : "ตำราปรุงยา · " + Object.keys(list).length + " สูตร"}
            </h3>
            <p>เลือกสูตรเพื่อจัดส่วนผสม แล้วกด{p === 3 ? "ปรุงยา" : "ร่ายคาถา"}ก่อนออกท่า</p>
            <div className="pick8 recipes29">
              {Object.entries(list).map(([code, name]) => (
                <button
                  key={code}
                  disabled={v.used || !code.startsWith(v.sealed)}
                  aria-pressed={v.mix === code}
                  onClick={() => loadRecipe(code)}
                >
                  <div className="mix-icons14">
                    {[...code].map((c, j) => (
                      <img
                        key={j}
                        className="m-btn-px14"
                        alt=""
                        src={p === 3 ? UX.reagentIcon(+c) : UX.runeIcon(+c)}
                      />
                    ))}
                    <b>
                      {v.book.includes(code) ? "★ " : ""}
                      {name}
                    </b>
                  </div>
                  <small>{Q.recipes[code]}</small>
                </button>
              ))}
            </div>
            {p === 10 && v.book.some((code) => !list[code]) && (
              <>
                <h3>คาถาผสานที่เคยใช้</h3>
                <div className="pick8">
                  {v.book
                    .filter((code) => !list[code])
                    .map((code) => (
                      <button
                        key={code}
                        disabled={v.used || !code.startsWith(v.sealed)}
                        onClick={() => loadRecipe(code)}
                      >
                        {[...code].map((c) => words[+c]).join(" + ")}
                      </button>
                    ))}
                </div>
              </>
            )}
          </>
        )}
        <div className="field26">
          <b>
            <img className="stamp27" src={sigil("tech" + p)} alt="" /> เทคนิค{pathLabel(p)} ·{" "}
            {Q.fieldStatus(n) || Q.mechanics[p]}
          </b>
          <p>{Q.fieldGuide[p]}</p>
          {p === 9 && <p>เมื่อหลบการโจมตี ได้เกราะ 2 ต่อท่าที่บันทึกไว้ และชาร์จไม้ตาย 6%</p>}
          {p === 4 && (
            <p>
              HP หลังจ่ายค่าท่า ก่อนดูดคืน ·{" "}
              {n.skills
                .map((id) => Q.skill(n, id))
                .map((a) => a.label + " " + Math.max(0, n.hp - (a.hpCost ? a.cost : 0)))
                .join(" · ")}
            </p>
          )}
          {p === 9 && v.copies.length >= 2 && (
            <p>
              ลำดับย้อนเงา ·{" "}
              {v.copies
                .slice()
                .reverse()
                .map((id) => Q.skill(n, id).label)
                .join(" → ")}
            </p>
          )}
        </div>
        <div className="step-cards10">
          <div>
            <b>1. วิธีสะสมพลัง</b>
            <small>{guide.chargeTip}</small>
          </div>
          <div>
            <b>2. วิธีใช้งาน (กดฟรีก่อนออกสกิล)</b>
            <small>{guide.spendTip}</small>
          </div>
        </div>
        <p className="detail-copy10">{Q.instructions[p]} · แตะค้างที่สกิลเพื่อดูรายละเอียด</p>
        {p === 0 && (
          <p>
            ระบาย 25° ขึ้นไป ฟื้น 5 MP และรับเกราะ {Q.furnaceGuard(n, true)} · จุดระเบิด 50° ขึ้นไป
            โจมตีหมู่และรับเกราะ {Q.furnaceGuard(n, false)} ·
            ระเบิดไฟบนเป้าหมายด้วยท่าปิดเพื่อรับเกราะเสริมสูงสุด 16
          </p>
        )}
        {p === 2 && <p>ใช้ท่าป้องกันหรือท่าซ้ำเพื่อจบชุด พักแล้วเก็บได้สูงสุด 2 AP สำหรับเทิร์นหน้า</p>}
        {p === 5 && (
          <p>
            ท่าที่จะเจอ ·{" "}
            {n.enemies.map((e) => ["โจมตี", "ชาร์จ"][Q.intent(n, e).type] || "พิเศษ").join(" / ")} ·
            รับเบาใช้กับโจมตีปกติ
          </p>
        )}
        {p === 8 && (
          <>
            <h3>เลือกตัวที่จะเรียก · {Q.units[v.kind]}</h3>
            <div className="units8 summons422">
              {Q.units.map((name, i) => (
                <button
                  key={name}
                  className="unit-btn10"
                  aria-pressed={i === v.kind}
                  onClick={() => update((x) => Q.choose(x, i))}
                >
                  <img className="unit-art10" alt="" src={UX.unitIcon(i)} />
                  <div>
                    <b>{name}</b>
                    <small>{Q.roles[i]}</small>
                  </div>
                </button>
              ))}
            </div>
            <h3>คำสั่งกองทัพ · เกราะเสริม +{Q.formationGuard(n)}</h3>
            {buttons(Q.orders, v.order, (i) =>
              update((x) => {
                x.v.order = i;
              }),
            )}
            <p>
              บุกกระจายการโจมตี · คุ้มกันรับแทน 45% · รุมเป้าที่เลือก กองทัพขยายเป็น 6 / 8 / 12 ตัวที่ Lv.2 /
              5 / 8 เลือกพรฝูงมหึมาแล้วถึง Lv.10 จะเรียกได้ 16 ตัว
            </p>
          </>
        )}
        {p === 7 && (
          <>
            <h3>เมล็ดที่เลือก · {Q.plants[v.seed]}</h3>
            <div className="units8">
              {Q.plants.map((label, i) => (
                <button
                  key={label}
                  className="unit-btn10"
                  aria-pressed={i === v.seed}
                  onClick={() => update((x) => Q.choose(x, i))}
                >
                  <img className="unit-art10" alt="" src={UX.plantIcon(i)} />
                  <div>
                    <b>{label}</b>
                    <small>{["ฟื้นเลือด", "เกราะหนาม", "สะสมพิษ", "ผลิต MP", "โจมตี"][i]}</small>
                  </div>
                </button>
              ))}
            </div>
            <p>เก็บเกี่ยวแล้วได้เกราะ +{Q.harvestGuard(n)} ต่อครั้ง</p>
            {v.garden.map((c, i) => (
              <p key={i}>
                {Q.plants[c.kind]} · {c.age === 3 ? "พร้อมเก็บ" : c.age + "/3"}
              </p>
            ))}
          </>
        )}
        {p === 9 && (
          <p>
            บันทึก · {v.copies.map((id) => Q.skill(n, id).label).join(" → ") || "ยังไม่มีท่า"}{" "}
            {v.hidden ? " · ซ่อนตัว" : ""}
          </p>
        )}
        {!mix && (
          <>
            <h3>{v.used ? "เลือกแล้ว · " + v.special : "เลือกหนึ่งคำสั่ง (ฟรี) ก่อนออกสกิล"}</h3>
            <div className="act-cards10" data-path={p}>
              {Q.actions[p].map((actName, i) => (
                <button
                  key={actName}
                  className={p === 5 || p === 8 ? "unit-btn10" : ""}
                  disabled={!Q.canPrepare(n, i)}
                  onClick={() => press(i)}
                >
                  <img className="unit-art10" alt="" src={commandIcon(p, i)} />
                  <div>
                    <b>{actName}</b>
                    <small>{guide.actionTips[i]}</small>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
        {v.army.length > 0 && (
          <>
            <h3>
              รายชื่อกองทัพ · {n.pet}/{Q.capacity(n)}
            </h3>
            <div className="units8">
              {v.army.map((u, i) => (
                <div key={i} className="unit-btn10">
                  <img className="unit-art10" alt="" src={UX.unitIcon(u.kind)} />
                  <div>
                    {Q.units[u.kind]} · Lv.{u.level}
                    <small>
                      {u.hp}/{u.max} HP
                    </small>
                    {bar(u.hp, u.max, "hp")}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </>
    );
  }
  function relicPanel(n: Q.Run) {
    const ids = n.relics.filter((i) => Q.artifacts[i]);
    return (
      <>
        <h2>เปิดใช้สมบัติ</h2>
        <p>เลือกหนึ่งชิ้นต่อการต่อสู้ ใช้แล้วพร้อมอีกครั้งในศึกหน้า สมบัติแบบติดตัวทำงานอัตโนมัติ</p>
        {n.v.played && <p>ใช้สิทธิ์ในศึกนี้แล้ว</p>}
        {!ids.length && <p>ยังไม่มีสมบัติแบบกดใช้ รับจากตลาด ด่านชั้นยอด หรือบอส</p>}
        {ids.map((id) => (
          <button
            key={id}
            className="line-choice"
            disabled={!Q.artifactReady(n, id)}
            onClick={() => {
              update((x) => Q.trigger(x, id));
              open(null);
              notify("เปิดใช้ " + Q.relics[id][0]);
            }}
          >
            <Item id={id} />
          </button>
        ))}
        <button className="minor" onClick={() => openCodex(0, 0)}>
          ดูสมบัติทั้งหมดในคลังข้อมูล
        </button>
      </>
    );
  }
  const editProfile = (apply: (profile: Q.Profile) => void, notice?: string) => {
    const d = structuredClone(data);
    apply(d.p);
    Q.awardAchievements(d.p);
    store(d);
    sfx(
      panel === "lab341"
        ? "research"
        : panel === "origin"
          ? "talent"
          : panel === "paths"
            ? "mastery"
            : dressing
              ? "wardrobe"
              : "equip",
    );
    const newId = d.p.achievements?.[p.achievements?.length ?? 0];
    if (newId !== undefined) {
      sfx("achievement");
      notify("ฉายาใหม่ · " + Q.achievements[newId].name);
    } else if (notice) notify(notice);
  };
  let modalBody: ReactNode = null;
  switch (panel) {
    case "temple341":
      modalBody = (
        <section className="planner341">
          <h2>วิหารวิวัฒนาการ</h2>
          <p>ค้นพบแล้ว {p.forms.length}/36 ร่าง · เลือกสายแล้วแตะร่างเพื่อชมโมเดล 3D</p>
          <div className="choices341">
            {Q.starters.map((t) => (
              <button key={t} aria-pressed={statue === t} onClick={() => setStatue(t)}>
                <img alt="" src={formImage(t, 0)} />
                {Q.titles[t]}
              </button>
            ))}
          </div>
          <div className="forms341">
            {["ร่างแรก", ...Q.forms[statue], Q.legends[statue]].map((name, i) => {
              const seen = i === 0 || p.forms.includes(i === 3 ? 24 + statue : statue * 2 + i - 1);
              return (
                <button
                  key={i}
                  onClick={() => {
                    if (m === 4) mode(0);
                    startAs(statue);
                    setPreview(i);
                    setPicker(0);
                    setTown(false);
                    open(null);
                    sfx("evolve");
                  }}
                >
                  <img src={formImage(statue, i)} alt="" />
                  <b>{name}</b>
                  <small>
                    Lv.{[1, 2, 5, 20][i]} · {seen ? "ค้นพบแล้ว" : "ดูตัวอย่าง"}
                  </small>
                </button>
              );
            })}
          </div>
          <p>ดูตัวอย่างได้ทุกร่าง การเริ่มรอบยังใช้กติกาของโหมดที่เลือก</p>
        </section>
      );
      break;
    case "honors345":
      modalBody = <Honors p={p} edit={editProfile} />;
      break;
    case "lab341":
    case "forge341": {
      const planner = (
        <VillagePlanner
          key={panel}
          lab={panel === "lab341"}
          profile={p}
          save={(id) => {
            const d = structuredClone(data);
            if (panel === "lab341") d.p.huntTarget = id;
            else d.p.setTarget = id;
            store(d);
            sfx("equip");
            notify(id < 0 ? "ถอนหมุดแล้ว" : "ปักหมุดแล้ว");
          }}
        />
      );
      modalBody =
        panel === "lab341" ? (
          <ResearchLab p={p} edit={editProfile}>
            {planner}
          </ResearchLab>
        ) : (
          planner
        );
      break;
    }
    case "origin":
    case "paths":
      modalBody = (
        <LegacyPanel
          p={p}
          paths={panel === "paths"}
          initial={picked}
          edit={editProfile}
          preview={previewPath}
        />
      );
      break;
    case "mastery": {
      if (!r) break;
      const path = r.primary,
        lv = r.rank[path],
        spent = r.v.mastery[path] ?? [],
        left = Q.masteryLeft(r),
        list = Q.masteryNodes(path);
      modalBody = (
        <>
          <h2>Mastery ในรอบ · {Q.titles[path]}</h2>
          <div className="masterHead">
            <img src={formImage(path, Q.formLevel(r))} alt="" />
            <div>
              <b>
                Lv.{lv} · เหลือ {left} / {Q.earned(lv)} แต้ม
              </b>
              <small>ได้ 1 แต้มที่ Lv.5 · 7 · 10 · 15 · 20</small>
              <small>เลือกแล้วอยู่จนจบรอบ · สลับสายแล้วยังเก็บบิลด์ไว้</small>
            </div>
          </div>
          <div className="tree16" style={{ "--gem": Q.colors[path] } as CSSProperties}>
            {list.map(([name, tip], i) => (
              <button
                type="button"
                key={i}
                className={i === 4 ? "signature16" : ""}
                onClick={() => setNode(i)}
                aria-pressed={node === i}
                data-owned={spent.includes(i)}
              >
                <img src={"/icons/mastery/" + [12, 13, 14, 15, path, 16, 17][i] + ".svg"} alt="" />
                <span>
                  {name}
                  <small>{spent.includes(i) ? "✓ เรียนแล้ว" : "Lv." + [5, 5, 7, 7, 10, 15, 15][i]}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="selection16">
            <b>{list[node][0]}</b> · {list[node][1]}
            <button
              className="minor"
              disabled={!!Q.masteryReason(r, node)}
              onClick={() => {
                update((x) => Q.master(x, node));
                sfx("equip");
              }}
            >
              {Q.masteryReason(r, node) || "เรียน 1 แต้ม · " + left + " → " + (left - 1)}
            </button>
          </div>
          <small>Lv.20 · {Q.legends[path]} · โบนัสโจมตีของสายเพิ่มอีก 15 จุดเปอร์เซ็นต์</small>
        </>
      );
      break;
    }
    case "pack": {
      if (!r) break;
      const n = r,
        v = n.v,
        stock = Q.stockDNA(n),
        id = v.offer;
      function sale(k: Q.Service, label: string, tip: string, i = -1, j = -1, disabled = false) {
        const cost = Q.costs[k];
        return (
          <button
            key={k + i + "-" + j}
            className="line-choice"
            disabled={disabled || n.gold < cost || Q.outOfStock(n, k)}
            onClick={() => {
              update((x) => {
                if (Q.service(x, k, i, j)) {
                  sfx("coin");
                  notify(k === "forge" ? x.log.at(-1)! : label + " สำเร็จ");
                }
              });
            }}
          >
            <img className="modal-art10" alt="" src={UX.shopIcon(k, k === "blessing" ? j : i, n.primary)} />
            <div>
              <b>{label}</b>
              <small>
                {tip}
                {Q.premium(k) ? " · ใช้สิทธิ์เขต" : ""}
              </small>
            </div>
            <span>{cost ? cost + " ทอง" : "2 เศษยีน"}</span>
          </button>
        );
      }
      modalBody = (
        <>
          <h2>ร้านพกพา · {n.gold} ทอง</h2>
          <small>เศษยีน {v.dust} · สมบัติที่ตลาดตามทางถูกกว่า 20 ทอง</small>
          <small>
            ยาเลือด {Q.outOfStock(n, "heal") ? "หมดแล้ว" : "เหลือ 1 ขวด"} ในเขตนี้ ·
            หลังบอสแรกใช้สิทธิ์ได้เขตละ 1 ครั้ง เลือกตีบวก {Q.costs.skill} ทอง อัป DNA {Q.costs.dna} ทอง
            หรือซื้อยันต์ {Q.costs.life} ทอง
          </small>
          <b>
            {n.floor <= Q.span(n)
              ? "ปลดล็อกสิทธิ์หลังบอสแรก"
              : Q.outOfStock(n, "skill")
                ? "ใช้สิทธิ์เขตนี้แล้ว"
                : "สิทธิ์เขตนี้เหลือ 1 ครั้ง"}
          </b>
          {switcher(["เสบียง", "DNA", "ตีบวก", "สมบัติ"])}
          {tab === 0 && (
            <>
              {sale(
                "heal",
                "ยาเพิ่มเลือด",
                "HP " + n.hp + " → " + Math.min(n.max, n.hp + 40),
                -1,
                -1,
                n.hp >= n.max,
              )}
              {sale("supply", "เติม MP", n.mp + " → " + n.cap, -1, -1, n.mp >= n.cap)}
              {sale(
                "life",
                "ยันต์คืนชีพ",
                v.insured
                  ? "มีแล้ว"
                  : v.insuranceUsed
                    ? "ใช้ไปแล้ว"
                    : "ฟื้น 40% HP อัตโนมัติ · ซื้อได้ครั้งเดียวต่อรอบ",
                -1,
                -1,
                v.insured || v.insuranceUsed,
              )}
            </>
          )}
          {tab === 1 && (
            <>
              {sale(
                "rare",
                Q.organs[stock] + " · ของประจำชั้น",
                Q.organText(stock, Q.organGain(n, stock).after),
                stock,
                -1,
                v.serviceFloor === n.floor || v.dna[stock] >= 4,
              )}
              <small>DNA เกิน Lv.4 เปลี่ยนเป็นเศษยีน ใช้ 2 ชิ้นแทนทอง</small>
              {v.dna.map((l, i) =>
                l > 0 && l < 4 ? (
                  <div key={i} className="shopDNA16">
                    {sale(
                      "dna",
                      Q.organs[i] + " · Lv." + l + " → " + (l + 1),
                      Q.organText(i, l) + " → " + Q.organText(i, l + 1),
                      i,
                    )}
                    {v.dust >= 2 && sale("dust", "ใช้เศษยีนแทนทอง", Q.organs[i], i)}
                  </div>
                ) : null,
              )}
            </>
          )}
          {tab === 2 && (
            <>
              {n.skills.map((s) => {
                const a = Q.skill(n, s);
                const copy = structuredClone(n);
                Q.upgradeSkill(copy, s);
                const b = Q.skill(copy, s);
                return sale(
                  "skill",
                  a.label,
                  Q.isUpgraded(n, s)
                    ? "ตีบวกแล้ว"
                    : "โจมตี " +
                        a.damage +
                        " → " +
                        b.damage +
                        " · ค่าใช้ " +
                        a.cost +
                        " → " +
                        b.cost +
                        " · พัก " +
                        a.cooldown +
                        " → " +
                        b.cooldown,
                  s,
                  -1,
                  Q.isUpgraded(n, s),
                );
              })}
              <h3>เปลี่ยนพรสายหลัก</h3>
              <small>ต้องมีพรและมีตัวเลือกที่ยังไม่ได้รับ</small>
              {Q.schools(n.primary)
                .filter((i) => v.mods.includes(i))
                .flatMap((i) =>
                  Q.schools(n.primary)
                    .filter((j) => !v.mods.includes(j))
                    .map((j) =>
                      sale("blessing", Q.branches[i][0] + " → " + Q.branches[j][0], Q.branches[j][1], i, j),
                    ),
                )}
            </>
          )}
          {tab === 3 && (
            <>
              {id >= 0 && !n.relics.includes(id) && (
                <button
                  className="line-choice"
                  disabled={n.gold < Q.price(n, id) + 20}
                  onClick={() => update((x) => Q.buyOffer(x))}
                >
                  <Item id={id} run={n} pin={p.setTarget} />
                  <span>{Q.price(n, id) + 20} ทอง</span>
                </button>
              )}
              {sale(
                "reroll",
                "สุ่มสินค้าชิ้นใหม่",
                "ค่าซื้อสมบัติแยกจากค่าสุ่ม",
                -1,
                -1,
                Q.relics.every((_, i) => i === id || n.relics.includes(i)),
              )}
              <h3>หลอมสมบัติ</h3>
              <small>เลือกรายการเพื่อแลกสมบัติระดับต่ำกับของระดับมหากาพย์ขึ้นไป</small>
              {n.relics
                .filter((i) => i < 24)
                .map((i) =>
                  sale(
                    "forge",
                    Q.relics[i][0],
                    "เสียชิ้นนี้ → รับสมบัติสุ่ม 1 ชิ้น",
                    i,
                    -1,
                    Q.relics.every((_, k) => k < 24 || n.relics.includes(k)),
                  ),
                )}
            </>
          )}
        </>
      );
      break;
    }
    case "skillInfo": {
      if (r) {
        const k = Q.skill(r, held);
        const preview = Q.previewStrike(r, held);
        modalBody = (
          <>
            <h2>
              <img alt="" className="detail-icon" src={UX.battleIcon(r, held)} /> {k.label}
            </h2>
            <div className="stat-strip12">
              <span>ดาเมจ {k.damage}</span>
              {k.guard && <span>เกราะ +{k.block}</span>}
              <span>
                ใช้ {k.cost} {k.hpCost ? "HP" : "MP"}
              </span>
              <span>{k.cooldown ? "พัก " + k.cooldown + " ตา" : "ใช้ได้ทุกตา"}</span>
            </div>
            {preview && e && (
              <div className="preview348">
                <b>
                  {Q.foeLabel(e)} · {preview.dodge ? "จะหลบท่านี้" : e.hp + " → ≈" + preview.hp + " HP"}
                </b>
                {bar(e.hp, e.max, "foe6", Q.noDevour(r) ? undefined : Q.threshold(r, e), preview.damage)}
                {pressureBar(r, e, held)}
                <small>
                  เฉพาะการตีหลัก{preview.blocked ? " · เกราะรับ " + preview.blocked : ""} ·
                  ไม่รวมคริติคอลสุ่มและผลต่อเนื่อง
                </small>
              </div>
            )}
            {k.reason && <p>ยังใช้ไม่ได้ · {k.reason}</p>}
            {Q.branchOf(r, held) && (
              <p>
                <b>✦ {Q.branchOf(r, held).name}</b> · {Q.branchOf(r, held).detail}
              </p>
            )}
            {r.v.edges[held] && (
              <p>
                <b>ตีแยกสาย</b> · {Q.edgeText(held, r.v.edges[held])}
              </p>
            )}
            <p>{UX.skillShortDesc(held, r.primary === 4)}</p>
            <p>{description(held, r)}</p>
            <Terms
              ids={[
                [6, 7, -1, 8, 9, 11, -1, 13, -1, 12, -1, 10][k.t],
                k.guard ? 11 : -1,
                k.k === 3 ? 0 : -1,
                e && Q.weak[e.element] === k.t ? 4 : -1,
                preview?.dodge ? 12 : -1,
              ]}
            />
          </>
        );
      }
      break;
    }

    case "icons":
      modalBody = <IconBook back={() => open("codex")} />;
      break;
    case "course421":
      modalBody = (
        <>
          <ArchiveLessons t={lessons} full={file === 2} language={o.language} select={study} />
          {guiding && (
            <button
              type="button"
              className="minor"
              onClick={() => {
                showAll();
                open(null);
              }}
            >
              {o.language === "en" ? "Show all game systems" : "แสดงระบบเกมทั้งหมด"}
            </button>
          )}
        </>
      );
      break;
    case "drill421":
      modalBody = (
        <Drill421
          key={drill}
          id={drill}
          language={o.language}
          done={() => completeDrill(drill)}
          back={() => open("course421")}
        />
      );
      break;
    case "lesson40":
      modalBody = (
        <FirstLesson
          progress={lessons}
          onAdvance={(count, action) => {
            sfx(count === 4 ? "win" : "select");
            if (lessons.lesson === 4) return;
            if (count === 4) completeDrill(0, { lesson: 4, reward: action });
            else saveTraining({ lesson: count });
          }}
          start={!r && file !== 2 && m === 0 && !saved ? () => launch() : undefined}
          language={o.language}
          exit={() => open(null)}
          guide={() => {
            setGuidePath(11);
            open("guide40");
          }}
        />
      );
      break;
    case "guide40": {
      const partner = Q.recommendedPartner[guidePath];
      const pair = Q.synergies.find(
        ([a, b]) => (a === guidePath && b === partner) || (a === partner && b === guidePath),
      );
      modalBody = (
        <section className="lesson40">
          <h2>{tr("คู่มือ 12 สาย")}</h2>
          <p>คู่เริ่มต้น · กลืนกินกับดูดเลือดเพื่อฟื้น HP หรือเกราะกับพฤกษาเพื่อรับแล้วสวน</p>
          <div className="guideGrid40">
            {Q.starters.map((id) => (
              <button key={id} aria-pressed={id === guidePath} onClick={() => setGuidePath(id)}>
                <img src={formImage(id, 0)} alt="" />
                {tr(Q.titles[id])}
              </button>
            ))}
          </div>
          <div className="guideBuild40">
            <img src={UX.mechIcon(guidePath)} alt="" />
            <b>
              {tr(Q.titles[guidePath])} · {Q.mechanics[guidePath]}
            </b>
            <p>{Q.fieldGuide[guidePath]}</p>
            <p>
              <b>วิธีเร่งเบรก</b> · {Q.pathBreakTips[guidePath]}
            </p>
            <p>
              <b>ที่แท่นบูชา เลือก{pathLabel(partner)}</b> · ★ {pair?.[2]} · {pair?.[3]}
            </p>
          </div>
          {!r && (
            <button
              className="main-action"
              onClick={() => {
                mode(0);
                setPicker(0);
                startAs(guidePath);
                setTown(false);
                open(null);
              }}
            >
              เลือก{pathLabel(guidePath)} · ผจญภัย
            </button>
          )}
          {!r && (
            <button
              className="minor"
              onClick={() => {
                setTrainee(guidePath);
                configure({ ...practiceBuild, second: partner });
                open("training");
              }}
            >
              ลองคู่นี้ในสนามฝึก
            </button>
          )}
        </section>
      );
      break;
    }
    case "training":
      modalBody = (
        <section className="journal27">
          <h2>
            <img alt="" className="stamp27" src={sigil("training")} /> ฝึกบอส · {pathLabel(trainee)}
          </h2>
          <p>เริ่มระดับ 5 · ไม่มีคะแนนหรือของสะสม · เซฟบอสรัชยังอยู่เหมือนเดิม</p>
          <div className="switcher">
            <button onClick={() => open("lesson40")}>{tr("บทฝึกแรก")}</button>
            <button
              onClick={() => {
                setGuidePath(trainee);
                open("guide40");
              }}
            >
              {tr("คู่มือ 12 สาย")}
            </button>
          </div>
          <div className="training40">
            <label>
              สายหลัก
              <select
                className="trainee341"
                aria-label="สายฝึก"
                value={trainee}
                onChange={(ev) => {
                  const id = Number(ev.target.value);
                  setTrainee(id);
                  if (id === practiceBuild.second) configure({ ...practiceBuild, second: -1 });
                }}
              >
                {Q.starters.map((t) => (
                  <option key={t} value={t}>
                    {pathLabel(t)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              สายรอง · Lv.2
              <select
                value={practiceBuild.second === trainee ? -1 : practiceBuild.second}
                onChange={(e) => configure({ ...practiceBuild, second: Number(e.target.value) })}
              >
                <option value={-1}>ไม่ใช้สายรอง</option>
                {Q.starters
                  .filter((id) => id !== trainee)
                  .map((id) => (
                    <option key={id} value={id}>
                      {tr(Q.titles[id])}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              ระดับศัตรู
              <select
                value={practiceBuild.level}
                onChange={(e) => configure({ ...practiceBuild, level: Number(e.target.value) })}
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <option key={i} value={i}>
                    Lv.{i} · {60 + 20 * (i - 1)}% HP
                  </option>
                ))}
              </select>
            </label>
            <label>
              DNA · Lv.2
              <select
                value={practiceBuild.organ}
                onChange={(e) => configure({ ...practiceBuild, organ: Number(e.target.value) })}
              >
                <option value={-1}>ไม่มี DNA</option>
                {Q.organs.map((name, id) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="ways27 duel28">
            {["ผู้ครองเขต", "บอสลับ"].map((label, i) => (
              <button key={label} aria-pressed={hiddenBoss === !!i} onClick={() => setHiddenBoss(!!i)}>
                <img src={i ? glyph("hidden") : UX.roomIcon("boss")} alt="" />
                {label}
              </button>
            ))}
          </div>
          <div className="boss-list27">
            {Q.zones.map((z, i) => (
              <button key={z} onClick={() => setBossZone(i)} aria-pressed={bossZone === i}>
                <img alt="" src={src(hiddenBoss ? 39 + i * 4 : i * 6 + 5)} />
                <span>{Q.names[hiddenBoss ? 39 + i * 4 : i * 6 + 5]}</span>
              </button>
            ))}
          </div>
          <div className="ways27">
            {Q.phases.map((name, i) => (
              <button key={i} aria-pressed={phase === i + 1} onClick={() => setPhase(i + 1)}>
                เฟส {i + 1}
                <small>{[100, 49, 27][i]}% HP</small>
              </button>
            ))}
          </div>
          <p>{Q.patternFor(hiddenBoss ? 39 + 4 * bossZone : bossZone * 6 + 5)[1]}</p>
          <button className="begin27" onClick={train}>
            เริ่มฝึก
          </button>
        </section>
      );
      break;
    case "workshop":
      if (r)
        modalBody = (
          <section className="journal27">
            <h2>
              โรงช่าง{" "}
              <span>
                <img className="stamp27" alt="" src={UX.hudIcon("coin")} /> {r.gold} ทอง
              </span>
            </h2>
            <div className="ways27 new292">
              <button aria-pressed={bench === 3} onClick={() => setBench(3)}>
                <img alt="" src={UX.bloomIcon(r.primary * 4, 0)} />
                กลายสกิล · {Q.bloomsLeft(r)}
              </button>
              <button aria-pressed={bench === 4} onClick={() => setBench(4)}>
                <img alt="" src={UX.relicIcon(44)} />
                เซตสมบัติ
              </button>
            </div>
            <div className="ways27">
              {["ตีอาวุธ", "ผสม DNA", "เดิมพัน"].map((name, i) => (
                <button key={i} aria-pressed={bench === i} onClick={() => setBench(i)}>
                  <img src={sigil(["forge", "lab", "wager"][i])} alt="" />
                  {name}
                </button>
              ))}
            </div>
            {bench === 3 ? (
              <BloomBench run={r} update={update} />
            ) : bench === 4 ? (
              <SetBench run={r} update={update} target={p.setTarget} />
            ) : bench === 0 ? (
              <>
                <p>เลือกคมดาบได้หนึ่งแบบต่อท่า อยู่จนจบรอบ ใช้ร่วมกับการตีบวกได้</p>
                {r.skills.map((id) => (
                  <article className="blade27" key={id}>
                    <b>
                      <img alt="" src={UX.skillIcon(id, r.primary)} />
                      {Q.skill(r, id).label}
                    </b>
                    {r.v.edges[id] ? (
                      <p>ติดตั้งแล้ว · {Q.edgeText(id, r.v.edges[id])}</p>
                    ) : (
                      <div>
                        {[1, 2].map((j) => (
                          <button
                            key={j}
                            disabled={r.gold < Q.edgePrice}
                            onClick={() => update((x) => Q.forgeEdge(x, id, j))}
                          >
                            <img alt="" src={sigil(j === 1 ? "pierce" : "fan")} />
                            {j === 1 ? "เจาะ" : "กวาด"} · {Q.edgePrice} ทอง<small>{Q.edgeText(id, j)}</small>
                          </button>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </>
            ) : bench === 1 ? (
              <>
                <p>
                  ลดอวัยวะที่มีตั้งแต่ระดับ 2 ลง 1 ระดับ เพื่อสร้างยีนคู่ที่ยังขาด ·
                  ใส่ทั้งคู่เพื่อใช้พลังกลายพันธุ์
                </p>
                {Q.labPairs(r).length === 0 && (
                  <p className="note27">ยังไม่มีคู่ให้ผสม ล่า DNA ซ้ำจากศัตรูชั้นยอดหรือบอสเพื่อเพิ่มระดับ</p>
                )}
                {Q.labPairs(r).map(({ src, to, name }) => (
                  <button
                    className="deal27"
                    key={src + "-" + to}
                    disabled={r.gold < Q.labPrice}
                    onClick={() => update((x) => Q.splice(x, src, to))}
                  >
                    <img alt="" src={UX.organIcon(to)} />
                    <span>
                      {Q.organs[to]} · {Q.labPrice} ทอง
                      <small>
                        {Q.organs[src]} ระดับ {r.v.dna[src]} เหลือ {r.v.dna[src] - 1} · {name}
                      </small>
                    </span>
                  </button>
                ))}
              </>
            ) : (
              <>
                <p>ใช้ทองในเกมเท่านั้น · ชนะทันเวลารับคืนสองเท่า ถ้าเกินกำหนดจะเสียทองที่วางไว้</p>
                {r.v.wager ? (
                  <p className="note27">{Q.routeNote(r)}</p>
                ) : (
                  Q.stakes.map((g) => (
                    <button
                      className="deal27"
                      key={g}
                      disabled={r.gold < g}
                      onClick={() => update((x) => Q.wager(x, g))}
                    >
                      <img alt="" src={sigil("wager")} />
                      <span>
                        วาง {g} ทอง · รับคืน {2 * g} ทอง<small>ชนะศึกถัดไปภายใน {Q.limitTurns(g)} ตา</small>
                      </span>
                    </button>
                  ))
                )}
              </>
            )}
          </section>
        );
      break;
    case "altar":
      modalBody = r && (
        <>
          <h2>พรบอส · เลือกสายรอง</h2>
          {altar(r, true)}
        </>
      );
      break;
    case "learn": {
      if (r && r.v.pending.length) {
        const s = r.v.pending[0];
        const decide = (i: number) => {
          update((x) => Q.learn(x, i));
          open(null);
        };
        modalBody = (
          <>
            <h2>ท่าใหม่ · {Q.skill(r, s).label}</h2>
            <div className="entry6">
              <img className="entry-art10" alt="" src={UX.skillIcon(s, r.primary)} />
              <div>
                <b>{Q.skill(r, s).label}</b>
                <small>{description(s, r)}</small>
              </div>
            </div>
            <h3>เรียนทับท่าเดิม (เลือก 1 ช่อง)</h3>
            {r.skills.map((id, i) => (
              <button key={id} className="line-choice" onClick={() => decide(i)}>
                <img className="modal-art10" alt="" src={UX.skillIcon(id, r.primary)} />
                <div>
                  <b>
                    {i + 1} · {Q.skill(r, id).label}
                  </b>
                  <small>{description(id, r)}</small>
                  <small className="diff348">หากเปลี่ยน · {compareSkill(r, id, s)}</small>
                </div>
              </button>
            ))}
            <button className="minor" onClick={() => decide(-1)}>
              แปลงเป็นสเตตัสถาวร · โจมตี +2 จนจบรอบ
            </button>
          </>
        );
      }
      break;
    }
    case "evolution": {
      if (r && r.v.blessings.length) {
        const { path: t, level: lv, floor } = r.v.blessings[0];
        modalBody = (
          <>
            <h2>เลือกพลังวิวัฒนาการ</h2>
            <p>
              {lv
                ? Q.forms[t][lv === 5 ? 1 : 0] + " · " + pathLabel(t) + " Lv." + r.rank[t]
                : "พรชั้น " + floor + " · " + pathLabel(t)}{" "}
              · เลือก 1 อย่าง{!lv && floor % 10 === 0 ? " พร้อมพลังไม้ตายเต็มและทอง 30" : ""}
            </p>
            {Q.milestones(r).map((id) => (
              <button
                className="line-choice"
                key={id}
                onClick={() => {
                  update((x) => Q.evolveBuild(x, id));
                  open(null);
                }}
              >
                <img
                  loading="eager"
                  className="modal-art10"
                  alt=""
                  src={UX.blessingIcon(id, t, lv, r.rank[t])}
                />
                <div>
                  <b>{Q.milestoneLabels[id][0]}</b>
                  <small>{Q.milestoneLabels[id][1]}</small>
                </div>
              </button>
            ))}
          </>
        );
      }
      break;
    }
    case "tactics":
      modalBody = r && fight && tactics(r);
      break;
    case "artifacts":
      modalBody = r && fight && relicPanel(r);
      break;
    case "codex":
      modalBody = codex();
      break;
    case "starter":
      modalBody = (
        <>
          <h2>เลือกพลังเริ่มต้น</h2>
          <p>เลือกสายหลักจาก 12 สาย เพิ่มสายรองได้ 1 สายที่แท่นบูชาหรือหลังชนะบอส</p>
          {Q.starters.map((t) => {
            const gInfo = UX.pathGuides[t];
            return (
              <button
                key={t}
                className="line-choice"
                aria-pressed={t === starter}
                onClick={() => {
                  startAs(t);
                  open(null);
                  sfx("select");
                }}
              >
                <img alt="" src={formImage(t, 0)} />
                <div>
                  <b style={{ color: Q.colors[t] }}>
                    {Q.titles[t]} <em className={"diff10 diff-" + gInfo.diffTone}>{gInfo.difficulty}</em>
                  </b>
                  <small>
                    {Q.mechanics[t]} · {gInfo.role}
                  </small>
                  <small>{gInfo.chargeTip}</small>
                  <div className="starter-skills10">
                    {[0, 1, 2, 3].map((k) => (
                      <img key={k} alt="" title={Q.skillNames[t][k]} src={UX.skillIcon(t * 4 + k, t)} />
                    ))}
                    <img alt="" title={Q.ultNames[t]} src={UX.skillIcon(-3, t)} />
                  </div>
                </div>
                {starter === t ? <Check /> : <Icon id={t} />}
              </button>
            );
          })}
        </>
      );
      break;
    case "feasts":
      modalBody = <FeastBook run={r} profile={p} />;
      break;
    case "battleGuide":
      modalBody = (
        <>
          <h2>{tr("วิธีเล่น")}</h2>
          {r && (
            <section className="study40">
              <h3>{tr("ดูสกิลโดยไม่เสียเทิร์น")}</h3>
              {r.skills.map((s) => {
                const sk = Q.skill(r, s);
                return (
                  <button
                    key={s}
                    onClick={() => {
                      setHeld(s);
                      open("skillInfo");
                    }}
                  >
                    <img alt="" src={UX.skillIcon(s, r.primary)} />
                    <span>
                      <b>{tr(sk.label)}</b>
                      <small>{UX.skillShortDesc(s, r.primary === 4)}</small>
                    </span>
                  </button>
                );
              })}
            </section>
          )}
          <div className="battle-guide">
            <section>
              <b>1. ดูท่าต่อไปของศัตรู</b>
              <p>ชาร์จจริงให้ตั้งรับ ได้คอมโบ 2 ขั้นและฟื้น 2 MP เพิ่ม ถ้าเห็นคำว่าหลอกชาร์จให้ตีสวน</p>
            </section>
            <section>
              <b>2. เตรียมพลังก่อนโจมตี</b>
              <p>
                เลือกเตรียมพลังสายหรือแตะรูปเขตข้างปุ่มวิธีเล่นเพื่อใช้พลังสนาม ศึกละครั้ง
                จากนั้นเลือกท่าได้ตามปกติ
              </p>
            </section>
            <section>
              <b>3. สวนและเบรก</b>
              <p>
                ขอบเขียวบอกท่าสวนหรือท่าที่ทำให้ศัตรูเสียตา กดค้างที่สกิลเพื่อดูผล แตะศัตรูเพื่อดูวิธีรับมือ
                เบรกเต็มจะหยุดศัตรู 1 ตาและเพิ่มความแรงของการโจมตีถัดไป 35%
              </p>
            </section>
            <section>
              <b>4. กลืนกินที่ขีดม่วง</b>
              <p>
                กดกลืนกินเมื่อ HP ถึงขีดม่วง ได้แก่นใหม่ 2 ศึก
                ถ้าเข้าคู่กับแก่นที่ใช้อยู่จะผสมอัตโนมัติเป็นพลังพิเศษ 1 ศึก ถ้าอยากเก็บแก่นเดิมให้โจมตีจนชนะ
              </p>
              <button className="minor" onClick={() => open("feasts")}>
                ดูสูตรผสมแก่น
              </button>
            </section>
          </div>
          {r && (
            <p>
              สภาพแวดล้อม · {Q.modifiers[Q.weather(r)]} — {Q.rules[Q.weather(r)]}
            </p>
          )}
        </>
      );
      break;
    case "options":
      modalBody = (
        <>
          <h2>{tr("ตั้งค่าเกม")}</h2>
          <SettingsSections tr={tr}>
            <>
              <div className="switcher" role="group" aria-label="ภาษา / Language">
                {(["th", "en"] as const).map((language) => (
                  <button
                    key={language}
                    aria-pressed={(o.language ?? "th") === language}
                    onClick={() => change({ language })}
                  >
                    {language === "th" ? "ไทย" : "English"}
                  </button>
                ))}
              </div>
              <h3>{tr("คุณภาพกราฟิก")}</h3>
              <div className="switcher">
                {["ประหยัด", "สมดุล", "สูง", "อัตโนมัติ"].map((k, i) => (
                  <button
                    key={k}
                    aria-pressed={(o.adaptive ? 3 : o.quality) === i}
                    onClick={() => change({ quality: i === 3 ? 1 : i, adaptive: i === 3 })}
                  >
                    {tr(k)}
                  </button>
                ))}
              </div>
              {o.adaptive && (
                <p>{tr("ปรับความละเอียดฉาก 3D ตามความลื่นไหลของเกม ข้อความและไอคอนยังคมชัดเท่าเดิม")}</p>
              )}
              <h3>{tr("ความเร็วต่อสู้")}</h3>
              <div className="switcher">
                {[1, 1.5, 2, 3].map((i) => (
                  <button
                    key={i}
                    aria-pressed={o.speed === i && !o.instant}
                    onClick={() => change({ speed: i, instant: false })}
                  >
                    {i}×
                  </button>
                ))}
              </div>
              <h3>{tr("ขนาดข้อความ")}</h3>
              <div className="switcher">
                {["กะทัดรัด", "มาตรฐาน", "ตัวใหญ่"].map((label, i) => (
                  <button key={label} aria-pressed={o.textSize === i} onClick={() => change({ textSize: i })}>
                    {tr(label)}
                  </button>
                ))}
              </div>
              <button
                className="option6"
                aria-pressed={!!o.battery}
                onClick={() => change({ battery: !o.battery })}
              >
                {tr("ประหยัดแบต · จำกัด 30 FPS ลดอนุภาคและความละเอียด")}{" "}
                <span>{o.battery ? tr("เปิด") : tr("ปิด")}</span>
              </button>
              <button
                className="option6"
                aria-pressed={!!o.leftHand}
                onClick={() => change({ leftHand: !o.leftHand })}
              >
                {tr("มือซ้าย · ย้ายกลืนกินและไม้ตายไปซ้ายบนมือถือ")}{" "}
                <span>{o.leftHand ? tr("เปิด") : tr("ปิด")}</span>
              </button>
              <button
                className="option6"
                aria-pressed={!!o.simple}
                data-tip={
                  o.language === "en"
                    ? "Show fewer systems at first. Turn off to see all paths and modes."
                    : "ทยอยแสดงระบบตามชั้นที่ผ่าน ปิดเพื่อดูทุกสายและทุกโหมด"
                }
                onClick={() => change({ simple: !o.simple })}
              >
                {tr("มุมมองผู้เล่นใหม่")} <span>{o.simple ? tr("เปิด") : tr("ปิด")}</span>
              </button>
              <p className="explain38">
                {tr("ซ่อนตัวเลขเบรก รายละเอียดคอมโบ และป้ายเสริม แตะศัตรูหรือกดค้างที่สกิลเพื่อดูรายละเอียด")}
              </p>
              {(["instant", "fx", "camera", "calm"] as const).map((k, i) => (
                <button
                  key={k}
                  className="option6"
                  aria-pressed={o[k]}
                  onClick={() => change({ [k]: !o[k] })}
                >
                  {tr(["ข้ามแอนิเมชันต่อสู้", "แสงและอนุภาคสกิล", "ซูมและสั่นกล้อง", "ลดการเคลื่อนไหว"][i])}
                  <span>{o[k] ? tr("เปิด") : tr("ปิด")}</span>
                </button>
              ))}
            </>
            <>
              <h3>{tr("เสียงในเกม")}</h3>
              <button
                className="option6"
                aria-pressed={!!o.muted}
                onClick={() => change({ muted: !o.muted })}
              >
                {tr("ปิดเสียงทั้งหมด")}
                <span>{o.muted ? tr("เปิด") : tr("ปิด")}</span>
              </button>
              <div className="mix33">
                <p className="now39">
                  {o.music && !o.muted && o.musicLevel > 0 && o.masterLevel > 0
                    ? tr("เพลงประจำฉาก") + " · " + scores[scene.track].title
                    : tr("ปิดเพลงอยู่")}
                </p>
                {(["master", "music", "audio", "uiAudio", "ambient"] as const).map((key, i) => {
                  const field = (
                    ["masterLevel", "musicLevel", "effectsLevel", "uiLevel", "ambientLevel"] as const
                  )[i];
                  const name = tr(
                    ["เสียงรวม", "ดนตรีประกอบ", "เสียงเอฟเฟกต์", "เสียงเมนู", "บรรยากาศประจำเขต"][i],
                  );
                  const on = key === "master" ? !o.muted : o[key];
                  const enable = (value: boolean) =>
                    key === "master" ? { muted: !value } : { [key]: value, muted: value ? false : o.muted };
                  return (
                    <div key={key}>
                      <button aria-pressed={on} onClick={() => change(enable(!on))}>
                        {name} · {on ? tr("เปิด") : tr("ปิด")}
                      </button>
                      <output>{o[field]}%</output>
                      <button
                        className="listen39"
                        data-listen
                        aria-label={"ลองฟัง" + name}
                        disabled={!on || o.muted || !o[field] || !o.masterLevel}
                        onClick={() =>
                          unlock()?.effect(
                            (["select", "levelUp", "skill", "tap", "wind"] as const)[i],
                            key === "ambient" ? z : active,
                            0,
                            key,
                          )
                        }
                      >
                        {tr("ลองฟัง")}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        aria-label={"ระดับ" + name}
                        value={o[field]}
                        onChange={(ev) => change({ ...enable(true), [field]: Number(ev.target.value) })}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="switcher">
                {(["skill", "eat", "fusion"] as const).map((k, i) => (
                  <button
                    key={k}
                    disabled={!!o.muted || !o.audio || !o.effectsLevel}
                    onClick={() =>
                      sfx(k, active, r && Q.secondary(r) >= 0 ? Q.secondary(r) : (active + 1) % 12)
                    }
                  >
                    {tr(["ฟังเสียงสาย", "กลืนกิน", "ผสาน"][i])}
                  </button>
                ))}
              </div>
            </>
            <>
              <p>{bad ? tr("ไม่สามารถบันทึกในเบราว์เซอร์นี้ได้") : tr("บันทึกอัตโนมัติในเบราว์เซอร์นี้")}</p>
              <DownloadSave source={{ d: data, idx: m, file }} />
              <small>{tr("นำเข้าไฟล์ได้จากหน้าเลือกเซฟ")}</small>
              <a href="/classic" className="classic">
                {tr("เล่นเวอร์ชันดั้งเดิม 8 ชั้น")}
              </a>
            </>
          </SettingsSections>
        </>
      );
      break;
    case "journeys349":
      modalBody = (
        <section className="runs349">
          <h2>รอบค้าง · เซฟ {file}</h2>
          <p>เลือกเล่นต่อได้ทันที รอบอื่นจะยังอยู่</p>
          {unfinished.map((n) => (
            <button
              key={n.mode}
              className="line-choice"
              aria-label={"เล่นต่อโหมด" + Q.modes[n.mode][0]}
              disabled={busy || bad}
              onClick={() => resume(n)}
            >
              <img src={formImage(n.primary, Q.formLevel(n))} alt="" />
              <div>
                <b>
                  {Q.modes[n.mode][0]} · ชั้น {n.floor}
                  {n.ascension ? " · Asc " + n.ascension : ""}
                </b>
                <small>
                  {pathLabel(n.primary)} Lv.{n.rank[n.primary]} · {Q.zones[Q.zone(n)]}
                </small>
                <small>
                  HP {n.hp}/{n.max} · {n.gold} ทอง ·{" "}
                  {n.screen === "battle"
                    ? "เทิร์น " + n.turn
                    : n.screen === "reward"
                      ? "รอเลือกรางวัล"
                      : n.screen === "map"
                        ? "เลือกเส้นทาง"
                        : "ในห้อง"}
                </small>
              </div>
            </button>
          ))}
        </section>
      );
      break;
    case "pause":
      modalBody = (
        <>
          <h2>พักการผจญภัย</h2>
          {r && !r.v.practice && (
            <>
              <div className="seed349">
                <span>Seed {r.worldSeed}</span>
                <button
                  className="minor"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(String(r.worldSeed));
                      notify("คัดลอก Seed แล้ว");
                    } catch {
                      notify("แตะเลข Seed ค้างเพื่อคัดลอก");
                    }
                  }}
                >
                  คัดลอก Seed
                </button>
              </div>
              {unfinished.length > 1 && (
                <button className="line-choice" disabled={bad || busy} onClick={() => open("journeys349")}>
                  สลับรอบค้าง · {unfinished.length} โหมด
                </button>
              )}
            </>
          )}
          <button className="line-choice" onClick={() => open("course421")}>
            <img className="stamp27" alt="" src="/atlas40/journal.svg" />
            {o.language === "en" ? "Trail lessons" : "สมุดฝึกนักกลืน"}
          </button>
          <details className="keys349">
            <summary>ปุ่มลัดต่อสู้ · จอย · สัมผัส</summary>
            <p>Tab เลื่อนปุ่ม · Enter เลือก · F1 ดูรายละเอียด · Alt + ลูกศร เลื่อนตามทิศ</p>
            <p>
              จอยมาตรฐานใช้กากบาทหรือก้านซ้าย · A เลือก · B กลับ · Y ดูรายละเอียด · LB / RB เปลี่ยนเป้าหมาย
            </p>
            <p>แตะค้างเพื่อดูคำอธิบาย แตะอีกตำแหน่งเพื่อปิด</p>
            <p>Q โจมตี · W ตั้งรับ · E กลืนกิน · R ไม้ตาย · F ผสาน · 1–4 สกิล</p>
            <p>← → เปลี่ยนเป้าหมาย · Space คำสั่งสาย · Esc พักเกม</p>
          </details>
          <button
            className="line-choice"
            disabled={bad || busy}
            onClick={() => {
              home();
              setTown(true);
            }}
          >
            <House />
            กลับหมู่บ้าน
          </button>
          <button className="line-choice" aria-label="เปลี่ยนเซฟ" disabled={bad || busy} onClick={leave}>
            เซฟ {file} · เปลี่ยนเซฟ
          </button>
          <p>
            {r?.v.practice
              ? "โหมดฝึก · ออกได้โดยไม่กระทบเซฟ"
              : bad
                ? "ไม่สามารถบันทึกได้ อย่าปิดหน้านี้"
                : "บันทึกถึงชั้น " + r?.floor + " แล้ว เลือกโหมดเดิมเพื่อเล่นต่อได้เสมอ"}
          </p>
          <button className="line-choice" disabled={bad && !r?.v.practice} onClick={() => home()}>
            <House />
            {r?.v.practice ? "ออกจากการฝึก" : "บันทึกและกลับหน้าแรก"}
          </button>
          <button className="line-choice" onClick={() => open("options")}>
            <Settings />
            ตั้งค่าเกม
          </button>
        </>
      );
      break;
    case "forge": {
      if (r && r.room === "camp") {
        modalBody = (
          <>
            <h2>ตีบวกสกิล (+)</h2>
            <p>เลือก 1 สกิลเพื่ออัปเกรดถาวรจนจบรอบ (+25% พลัง · ลด MP และคูลดาวน์ -1)</p>
            {r.skills.map((s) => {
              const before = Q.skill(r, s);
              const upgraded = Q.isUpgraded(r, s);
              const previewRun = structuredClone(r);
              Q.upgradeSkill(previewRun, s);
              const after = Q.skill(previewRun, s);
              return (
                <button
                  key={s}
                  className={"line-choice" + (upgraded ? "" : " zone-opt13")}
                  disabled={upgraded}
                  onClick={() => {
                    sfx("win");
                    update((x) => Q.campUpgrade(x, s));
                    open(null);
                    notify("ตีบวก " + after.label + " สำเร็จ!");
                  }}
                >
                  <img className="modal-art10" alt="" src={UX.skillIcon(s, r.primary)} />
                  <div>
                    <b>{upgraded ? before.label + " (อัปเกรดแล้ว)" : before.label + " → " + after.label}</b>
                    <small>
                      {upgraded
                        ? UX.skillShortDesc(s, r.primary === 4)
                        : (before.guard
                            ? "เกราะ +" + before.block + " → +" + after.block
                            : "โจมตี " + before.damage + " → " + after.damage) +
                          " · ค่าร่าย " +
                          before.cost +
                          " → " +
                          after.cost +
                          (before.cooldown !== after.cooldown
                            ? " · พัก " + before.cooldown + " → " + after.cooldown + " ตา"
                            : "")}
                    </small>
                  </div>
                  {upgraded ? <Check /> : <Plus />}
                </button>
              );
            })}
          </>
        );
      }
      break;
    }
    case "reset":
      modalBody = (
        <>
          <h2>เริ่มรอบใหม่หรือไม่?</h2>
          <p>
            เซฟ{Q.modes[m][0]} ชั้น {saved?.floor} จะถูกแทนที่ สถิติและสมุดสะสมยังอยู่
          </p>
          <button className="line-choice" onClick={() => launch()}>
            <RefreshCw />
            ยืนยันเริ่มรอบใหม่
          </button>
        </>
      );
      break;
    case "enemy": {
      if (r && e) {
        const result = Q.feastPreview(r, e.element);
        const heldMeal = r.v.mealPending && r.v.feast ? Q.feastPreview(r, r.v.feast.element) : null;
        const nextMove = Q.intent(r, e);
        const ih = UX.readIntent(r, e, nextMove.type);
        const chips = foeChips(e);
        modalBody = (
          <>
            <h2>{Q.foeLabel(e)}</h2>
            <section className="read35">
              <b>
                {Q.boss(e.id) ? "บอส" : e.role ? "สมุนบอส" : Q.roleNames[Q.roleIds[e.id]]} · {nextMove.label}{" "}
                {nextMove.amount || ""}
              </b>
              <p>
                {e.broken
                  ? "ตานี้ไม่ออกท่า"
                  : Q.boss(e.id)
                    ? Q.bossSignal(r, e) || Q.patternFor(e.id)[1]
                    : e.role
                      ? "กำจัดสมุนเพื่อเพิ่มเบรกบอส 15"
                      : Q.miniBoss(e.id)
                        ? Q.miniTips[Q.speciesZone(e.id)]
                        : Q.roleTips[Q.roleIds[e.id]]}
              </p>
              {Q.boss(e.id) && Q.bossSurge(r) > 0 && (
                <p>
                  {o.language === "en" ? "From phase 2 · damage +" : "ตั้งแต่เฟส 2 · ความเสียหายเพิ่ม "}
                  {Math.round(100 * Q.bossSurge(r))}% ·{" "}
                  {o.language === "en" ? "Intent includes this bonus" : "รวมในตัวเลขท่าถัดไปแล้วเมื่อเข้าเฟส"}
                </p>
              )}
              {pressureBar(r, e, null)}
              <p>เบรกเต็ม ศัตรูข้าม 1 ตา โจมตีครั้งถัดไปแรงขึ้น 35% แล้วพักเกจ 2 ตา</p>
              <p>
                {pathLabel(r.primary)} · {Q.pathBreakTips[r.primary]} เพิ่มเบรก 3
              </p>
              <details>
                <summary>ท่าสวนและวิธีเพิ่มเบรก</summary>
                <p>ขอบเขียวคือท่าสวนหรือทำให้เสียตา สวนได้ครั้งเดียวต่อศัตรูในแต่ละเทิร์น</p>
                <p>
                  รับชาร์จ +15 และ 2 MP · ตีสวนท่าหลอก +15 · ใช้ท่าเจาะตอนเสริมเกราะ +12 ·
                  ตีปกติหรือหมู่ตอนหลบ +10 · ท่าปิดตอนเรียกพวก +15
                </p>
                <p>
                  ตีปกติ 5 · สกิลโจมตี 8 · ท่าปิด 15 · ไม้ตายหรือผสาน 20 · ตีแพ้ทางเพิ่มเบรกพื้นฐาน 50%
                  ยกเว้นท่าผสาน
                </p>
                {Q.boss(e.id) && <p>{Q.bossBreakTip(e.id)}</p>}
              </details>
            </section>
            {fieldAction(r)}
            <Terms
              ids={chips.map(
                ([key]) =>
                  (
                    ({ burn: 6, cold: 7, stun: 7, venom: 8, bleed: 9, mark: 10, shield: 11 }) as Record<
                      string,
                      number
                    >
                  )[key],
              )}
            />
            <img className="large-portrait" src={src(e.id)} alt="" />
            <p>
              ธาตุ{Q.titles[e.element]} · แพ้ทาง{Q.titles[Q.weak[e.element]]} (ตีแรงขึ้น 35%)
            </p>
            {Q.noDevour(r) ? (
              <p>ชาเลนจ์อดอาหาร · ผนึกการกลืนกินตลอดรอบ</p>
            ) : e.role === "vent" ? (
              <p>ทำลายปล่องลาวาเพื่อลดแรงชาร์จ 45% · กลืนไม่ได้</p>
            ) : e.role === "toxin" || e.role === "regen" ? (
              <p>
                กลืนที่ HP ≤ {Q.threshold(r, e)} · {e.role === "regen" ? "รากฟื้น HP 3 ตา" : "พิษ +12 ใส่บอส"}{" "}
                · คงแก่นเดิม
              </p>
            ) : (
              <p>
                กลืนกินได้ที่ HP ≤ {Q.threshold(r, e)} ·{" "}
                {result.recipe !== undefined
                  ? Q.feastNames[r.v.feastActive] + " + " + Q.feastNames[e.element] + " → "
                  : "รับ"}
                <b>
                  {result.name} {result.rooms} ศึก
                </b>{" "}
                · {result.tip}
              </p>
            )}
            {heldMeal ? (
              <p>หยุดกลืนแล้วตีจนชนะจะได้{heldMeal.name} · กลืนอีกครั้งจะนับตัวสุดท้าย</p>
            ) : (
              r.v.feast && (
                <p>
                  โจมตีจนชนะเพื่อเก็บ{Q.feastNames[r.v.feast.element]}ไว้ได้อีก {r.v.feast.rooms} ศึก
                </p>
              )
            )}
            {feast && (
              <p>
                ศึกนี้ · {feast.name} {feast.spent ? "· ใช้ผลพิเศษแล้ว" : "· " + feast.tip}
              </p>
            )}
            <button className="minor" onClick={() => open("feasts")}>
              ดูสูตรผสมแก่น
            </button>
            {Q.specialLoot(r) && (
              <p>
                การ์ดทองให้ DNA {Q.organs[Q.organFor(r.last, r)]}
                {r.room === "trial" && " เมื่อชนะใน 6 ตา"}
              </p>
            )}
            {r.primary === 11 && (
              <p>
                ล่า {r.v.hunts}/3 · กลืนเป้าที่มีรอยล่าครบ 3 ตัวจะได้ DNA ของตัวที่สาม
                {" · "}ตัวนี้ให้{Q.organs[Q.organFor(e.id, r)]}
              </p>
            )}
            <p>
              ท่าถัดไป ·{" "}
              <strong className={"intent10 tone-" + ih.tone}>
                <img className="intent-ico17" alt="" src={UX.intentIcon(nextMove.type)} />
                {nextMove.label} {nextMove.amount || ""}
              </strong>{" "}
              —{" "}
              {Q.feint(r, e) && nextMove.type === 1
                ? "โจมตีบอสโดยไม่ตั้งรับเพื่อลดความแรง 70% · ท่านี้เจาะเกราะ 44%"
                : ih.tip}
            </p>
            {e.mod >= 0 && (
              <p>
                <img className="stamp27" alt="" src={sigil("elite" + e.mod)} /> ชั้นยอด {Q.affixes[e.mod]} ·{" "}
                {Q.affixTips[e.mod]}
              </p>
            )}
            {Q.linkNote(r) && (
              <p>
                <img alt="" src={glyph("link")} className="stamp27" />
                {Q.linkNote(r)}
              </p>
            )}
            {Q.secretBoss(e.id) && (
              <p>
                <b>{Q.shadowNames[Q.speciesZone(e.id)]}</b> · {Q.patternFor(e.id)[1]}
              </p>
            )}
            {Q.miniBoss(e.id) && <p>{Q.miniTips[Q.speciesZone(e.id)]}</p>}
            {Q.boss(e.id) && UX.bossMechanics[e.id] && (
              <p className="boss-mech13">
                ★ กลไกบอส · {UX.bossMechanics[e.id].name}: {UX.bossMechanics[e.id].tip}
              </p>
            )}
            {!!chips.length && (
              <div className="status-chips10">
                {chips.map(([kind, label]) => (
                  <em key={kind} className={"chip10 c-" + kind}>
                    <img alt="" className="status28" src={glyph(kind)} />
                    {label}
                  </em>
                ))}
              </div>
            )}
            <button className="minor" onClick={() => openCodex(2, 0)}>
              เปิดคลังข้อมูล · คำศัพท์และสถานะทั้งหมด
            </button>
          </>
        );
      }
      break;
    }
  }
  if (dressing && !r)
    return (
      <Studio
        p={p}
        o={o}
        picked={picked}
        sound={() => sfx("select")}
        exit={(draft) => {
          if (draft)
            editProfile((d) => {
              d.dress = draft;
            }, "บันทึกชุดแล้ว");
          dressUp(false);
        }}
      />
    );
  return (
    <main
      data-size={o.textSize}
      data-simple={!!o.simple}
      onPointerDownCapture={(ev) => {
        if (
          sounding &&
          !fight &&
          (ev.target as Element).closest?.("button:not(:disabled):not([data-listen])")
        )
          unlock()?.effect("tap");
        else if (sounding) unlock();
      }}
      onKeyDownCapture={() => {
        if (sounding) unlock();
      }}
      data-path={active}
      data-screen={r?.screen}
      style={{ "--path9": Q.colors[active] } as CSSProperties}
      className={
        "quest ui38 " +
        Q.palettes[g] +
        (inVillage ? " town341" : r ? " quest-run" : " quest-home") +
        (fight ? " fighting" : "") +
        (o.calm ? " still" : "")
      }
    >
      {inVillage ? (
        village()
      ) : (
        <>
          <Theatre
            g={g}
            pieces={p.dress?.pieces}
            aurora={r ? r.v.aurora : m !== 4 && pathEntry.palette}
            crown={r ? r.v.crown : m !== 4 && pathEntry.charm}
            starter={picked}
            preview={preview}
            lane={hoverLane}
            run={r}
            options={o}
            cue={cue}
            moment={moment}
            paused={!!panel}
            onField={() => {
              if (fight && !busy && !panel) open("tactics");
            }}
            onTarget={(i) => {
              if (fight && !busy && r?.enemies[i])
                update((x) => {
                  x.target = i;
                });
            }}
          />
          <div className="sky-shade" />
          <nav className="q-nav">
            {r ? (
              <button
                className="pause6"
                aria-label={tr("พักเกม")}
                disabled={busy}
                onClick={() => open("pause")}
              >
                <HudSymbol name="pause" />
              </button>
            ) : (
              <img className="q-logo" alt="Slime Eater" src="/atlas40/brand.svg" />
            )}
            {fight && r && (
              <button
                className="mobile-floor"
                aria-label={"ชั้น " + r.floor + " · " + Q.modifiers[Q.weather(r)]}
                onClick={() => openCodex(2, 0)}
              >
                <img src={sigil("weather" + Q.weather(r))} alt="" />
                {r.floor}
              </button>
            )}
            <div className="q-tools">
              {r ? (
                <>
                  <span className="gold6 px-num17">
                    <img className="hud-px17 sm" alt="" src={UX.hudIcon("coin")} /> {r.gold}
                  </span>
                  <span className="points px-num17">
                    <img
                      className="hud-px17 sm"
                      alt=""
                      src={r.v.practice ? sigil("training") : UX.hudIcon("trophy")}
                    />
                    {r.v.practice ? "ฝึก" : numbers(r.score)}
                  </span>
                  <button
                    className="codex-nav12"
                    aria-label={tr("คลังข้อมูล")}
                    title="คลังข้อมูล (บิลด์ · คำศัพท์ · แผนที่ · สมุดสะสม)"
                    onClick={() => openCodex(0, 0)}
                  >
                    <img className="hud-px17 sm" alt="" src={UX.hudIcon("codex")} />
                    <span>{tr("คลังข้อมูล")}</span>
                  </button>
                </>
              ) : (
                <button
                  className="level6 codex-nav12"
                  aria-label={tr("คลังข้อมูลและนักผจญภัย")}
                  title="คลังข้อมูล (นักผจญภัย · สกิล · คำศัพท์ · สมุดสะสม)"
                  onClick={() => openCodex(0, 0)}
                >
                  <img className="hud-px17 sm" alt="" src={UX.hudIcon("codex")} />
                  <span>{tr("คลังข้อมูล")}</span>
                  <em className="px-num17">
                    Lv.{lev}
                    {p.pts > 0 ? " +" + p.pts : ""}
                  </em>
                </button>
              )}
              <button
                className="volume6"
                aria-label={tr("เสียง")}
                aria-pressed={!!sounding}
                onClick={() =>
                  change(
                    sounding
                      ? { muted: true }
                      : {
                          muted: false,
                          ...(!o.audio && !o.music && !o.ambient && !o.uiAudio ? { audio: true } : {}),
                        },
                  )
                }
              >
                <HudSymbol name={sounding ? "sound" : "mute"} />
              </button>
              <button
                disabled={busy}
                aria-label={tr("ตั้งค่าเกม")}
                title={tr("ตั้งค่าเกม")}
                onClick={() => open("options")}
              >
                <HudSymbol name="gear" />
              </button>
            </div>
          </nav>
          <div className="q-stage">
            {r && fight && e && (
              <div className="opponents">
                {r.enemies.map((a, i) => {
                  const move = Q.intent(r, a);
                  const ih = UX.readIntent(r, a, move.type);
                  const chips = foeChips(a);
                  const projection = aim === null || busy || panel ? null : Q.previewStrike(r, aim, a);
                  return (
                    <button
                      key={a.id + "-" + i}
                      data-tip={[
                        Q.foeLabel(a),
                        tr(move.label) + " " + (move.amount || ""),
                        ih.tip,
                        Q.boss(a.id) && Q.bossSignal(r, a),
                        Q.boss(a.id) &&
                          Q.bossSurge(r) > 0 &&
                          (o.language === "en" ? "Phase 2+ · Damage +" : "เฟส 2 ขึ้นไป · ดาเมจ +") +
                            Math.round(100 * Q.bossSurge(r)) +
                            "%",
                        ...chips.map((c) => c[1]),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                      data-edible={Q.canEat(r, a)}
                      className={Q.boss(a.id) ? "boss-card17" : ""}
                      aria-pressed={r.target === i}
                      disabled={busy}
                      onClick={() => {
                        if (r.target === i) open("enemy");
                        else
                          update((x) => {
                            x.target = i;
                          });
                      }}
                    >
                      <div>
                        <b className="foe-name17">
                          {Q.boss(a.id) && (
                            <img
                              className="boss-crest17"
                              alt=""
                              src={Q.secretBoss(a.id) ? glyph("hidden") : UX.bossCrest(a.id)}
                            />
                          )}
                          {Q.miniBoss(a.id) && <img className="affix27" alt="มินิบอส" src={glyph("mini")} />}
                          {a.mod >= 0 && (
                            <img className="affix27" src={sigil("elite" + a.mod)} alt={Q.affixes[a.mod]} />
                          )}
                          {Q.canEat(r, a) && (
                            <img className="eat349" src={UX.skillIcon(-4, r.primary)} alt="กลืนได้" />
                          )}
                          {Q.foeLabel(a)}
                        </b>
                        <span>
                          {projection
                            ? projection.dodge
                              ? "หลบ"
                              : a.hp + " → ≈" + projection.hp
                            : a.hp + "/" + a.max}
                        </span>
                      </div>
                      {bar(
                        a.hp,
                        a.max,
                        "foe6",
                        Q.noDevour(r) ? undefined : Q.threshold(r, a),
                        projection?.damage,
                      )}
                      {pressureBar(r, a, busy || panel ? null : aim)}
                      <div>
                        <strong className={"intent10 tone-" + ih.tone}>
                          <img className="intent-ico17" alt="" src={UX.intentIcon(move.type)} />
                          {tr(move.label)} {move.amount || ""}
                        </strong>
                        <small className="weak-tag10">
                          {tr("แพ้")}
                          {tr(Q.titles[Q.weak[a.element]])}
                        </small>
                      </div>
                      {r.enemies.length === 1 && ih.tone !== "atk" && (
                        <small className="intent-tip10">
                          {Q.feint(r, a) && move.type === 1 ? "ตีสวนลดความแรง 70%" : ih.tip}
                        </small>
                      )}
                      {Q.boss(a.id) && UX.bossMechanics[a.id] && (
                        <small className="boss-mech13" data-tip={UX.bossMechanics[a.id].tip}>
                          เฟส {a.phase} · {Q.bossSignal(r, a) || UX.bossMechanics[a.id].name}
                        </small>
                      )}
                      {!!chips.length && (
                        <div className="status-chips10">
                          {chips.map(([kind, label]) => (
                            <em key={kind} className={"chip10 c-" + kind}>
                              <img alt="" className="status28" src={glyph(kind)} />
                              {label}
                            </em>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            {!r ? (
              <div className="q-start">
                <div className="preview9">
                  <span className="spin6">
                    <Rotate3d />
                    {tr("ลากเพื่อหมุน")}
                  </span>
                  {[0, 1, 2, 3].map((i) => (
                    <button
                      key={i}
                      onClick={() => setPreview(i)}
                      title={i === 3 ? Q.legends[picked] : i ? Q.forms[picked][i - 1] : tr("ร่างแรก")}
                      aria-pressed={preview === i}
                    >
                      <img className="evo-mini" alt="" src={formImage(picked, i)} />
                      Lv.{[1, 2, 5, 20][i]}{" "}
                      <span>{i === 3 ? Q.legends[picked] : i ? Q.forms[picked][i - 1] : tr("ร่างแรก")}</span>
                    </button>
                  ))}
                </div>
                <button
                  className="q-start-power"
                  onClick={() => (m === 4 ? openCodex(1, 0) : open("starter"))}
                >
                  <Instrument p={picked} />
                  <div>
                    <b>{o.language === "en" ? tr(Q.titles[picked]) : pathLabel(picked)}</b>
                    <small>{Q.perks[picked]}</small>
                  </div>
                  <span>{m === 4 ? tr("รายวัน") : tr("เปลี่ยนสาย")}</span>
                </button>
              </div>
            ) : (
              <div className="q-hero" data-hurt={r.hp <= r.max * 0.3}>
                <div className="player">
                  <img alt="" src={portrait} />
                  <div>
                    <div className="player-row">
                      <b>{heroName}</b>
                      <div className="hero-chips10">
                        <em className="chip10 c-shield px-num17">
                          <img className="hud-px17 xs" alt="" src={UX.hudIcon("shield")} /> {r.guard}
                        </em>
                        {!!r.pet && <em className="chip10 c-pet">บริวาร {r.pet}</em>}
                        {!!r.poison && (
                          <em className="chip10 c-venom">
                            {tr("พิษ")} {r.poison} ตา
                          </em>
                        )}
                        {!!r.roots && <em className="chip10 c-root">ฟื้น {r.roots} ตา</em>}
                        {!!r.dodge && <em className="chip10 c-root">หลบ {r.dodge} ตา</em>}
                        {feast && (
                          <button
                            className="chip10 c-feast"
                            type="button"
                            title={feast.tip}
                            aria-label={"ดูสูตรแก่น · " + feast.name + (feast.spent ? " ใช้แล้ว" : "")}
                            data-spent={feast.spent}
                            onClick={() => open("feasts")}
                          >
                            <img src={feastArt(feast)} alt="" />
                            <span>{feast.name}</span>
                            {feast.spent ? "✓" : !fight && " ×" + feast.rooms}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="player-row">
                      <img
                        className="hud-px17 sm"
                        alt={r.hp <= r.max * 0.3 ? tr("HP ต่ำ") : "HP"}
                        src={UX.hudIcon("heart")}
                      />
                      {bar(r.hp, r.max, "life")}
                      <span className="px-num17">
                        {r.hp}/{r.max}
                      </span>
                    </div>
                    <div className="player-row">
                      <img className="hud-px17 sm" alt="" src={UX.hudIcon("mana")} />
                      {bar(r.mp, r.cap, "mana")}
                      <span className="px-num17">
                        {r.mp}/{r.cap}
                      </span>
                    </div>
                  </div>
                </div>
                <button aria-label={tr("ดูบิลด์")} disabled={busy || !!end} onClick={() => openCodex(0, 0)}>
                  <img className="hud-px17 lg" alt="" src={UX.hudIcon("bag")} />
                  <b>{tr("บิลด์")}</b>
                </button>
              </div>
            )}
          </div>
          <section ref={controls} className={"q-panel " + (r?.screen || "lobby6")}>
            {r && !end && pageTitle()}
            {r ? playMenu(r) : lobby()}
          </section>
          {!r && <div className="version6">SLIME EATER · 1.0 BETA · V42.2</div>}
        </>
      )}
      {(msg || bad) && (
        <div role="status" className="toast6">
          {msg || "บันทึกเกมบนอุปกรณ์นี้ไม่ได้"}
        </div>
      )}
      <dialog
        ref={modal}
        className="q-modal"
        {...dismissDialog(() => open(null))}
        onClick={(a) => {
          if (a.target === a.currentTarget) open(null);
        }}
      >
        <div className="inside6" data-view={panel}>
          <button
            className="x6"
            aria-label={o.language === "en" ? tr("ปิดหน้าต่าง") : "ปิด"}
            onClick={() => open(null)}
          >
            <X />
          </button>
          {modalBody}
          {msg && (
            <p role="status" className="panel-notice">
              {msg}
            </p>
          )}
          <button
            className={
              panel &&
              [
                "course421",
                "drill421",
                "lesson40",
                "training",
                "workshop",
                "evolution",
                "learn",
                "altar",
                "forge",
                "origin",
                "paths",
              ].includes(panel)
                ? "minor modal-close17"
                : "main-action"
            }
            onClick={() => open(null)}
          >
            {r ? tr("กลับเข้าเกม") : inVillage ? tr("กลับหมู่บ้าน") : tr("กลับหน้าหลัก")}
          </button>
        </div>
      </dialog>
    </main>
  );
}

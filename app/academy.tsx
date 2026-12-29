"use client";
import { useState } from "react";
import * as Q from "./quest";
import * as UX from "./ux";
import { translator, type Language } from "./i18n";
import {
  canOpenFile,
  courseAt,
  fileIds,
  unlockAt,
  training,
  type Session,
  type FileId,
  type Training,
} from "./journal";

export type Arrival = "town" | "continue" | "training" | "lessons";
export const chapters = [
  ["ป้องกันและกลืนกิน", "Block and devour", "/icons/core/devour.svg"],
  ["เลือกทางล่า DNA", "Find DNA", "/icons/rooms/elite.svg"],
  ["สายรองและ Fusion", "Paths and Fusion", "/icons/rooms/shrine.svg"],
  ["อ่านท่าบอส", "Read the boss", "/icons/rooms/boss.svg"],
  ["พรสวรรค์ถาวร", "Permanent talents", "/atlas40/grow.svg"],
] as const;
const discoveries = [
  ["ป้องกัน โจมตี กลืนกิน และรับรางวัล", "Block, bash, devour and pick a reward"],
  ["ห้องทดลอง · 12 สาย · รอบสั้น", "DNA Lab · 12 paths · Quick run"],
  ["วิหารวิวัฒนาการ · รายวัน", "Evolution Hall · Daily"],
  ["โรงตีเหล็ก · บอสรัช · ชาเลนจ์", "Forge · Boss Rush · Challenge"],
  ["ต้นไม้ต้นกำเนิด · Endless · ฝันร้าย", "Origin Tree · Endless · Nightmare"],
] as const;

export function StartBook({
  files,
  active,
  cleared,
  enter,
  manage,
  language,
}: {
  files: (Session | null)[];
  active: FileId;
  cleared: number;
  enter: (s: Session, a: Arrival) => void;
  manage: () => void;
  language?: Language;
}) {
  const en = language === "en",
    tr = translator(language),
    chosen = files[active - 1],
    run = chosen?.d.slots[chosen.idx];
  const t = chosen?.d.training ?? training(),
    fresh = !!chosen && active !== 2 && !run && !chosen.d.p.runs && !chosen.d.p.xp && !t.cleared;
  const next = unlockAt.findIndex((need, i) => need > cleared && !files[i]?.exists);
  const train = fresh && t.lesson < 4 && (t.guided || t.lesson > 0);
  const jump = (a: Arrival) => {
    if (chosen && canOpenFile(chosen, cleared)) enter(chosen, a);
  };
  const name =
    active === 2
      ? tr("ปลดล็อกครบทุกอย่าง")
      : active === 1
        ? tr("การผจญภัยของฉัน")
        : (en ? "Adventure " : "การผจญภัย ") + active;
  return (
    <section className="start421" aria-labelledby="choose34">
      <div className="sunrise421">
        <img alt="" className="wood421" src="/atlas40/grove.svg" />
        <img alt="" className="lantern421" src="/atlas40/waylight.svg" />
        <div>
          <small>
            {tr("เซฟ")} {active} {chosen && active !== 2 && " · Lv." + Q.level(chosen.d.p)}
          </small>
          <h1 id="choose34">
            {run ? tr(Q.zones[Q.zone(run)]) + " · " + tr("ชั้น") + " " + run.floor : name}
          </h1>
          <span>
            {!chosen
              ? files.length
                ? tr("อ่านเซฟไม่ได้ · เก็บข้อมูลเดิมไว้แล้ว")
                : tr("กำลังอ่านเซฟ…")
              : run
                ? tr(Q.modes[run.mode][0]) +
                  " · " +
                  tr(Q.titles[run.primary]) +
                  " · HP " +
                  run.hp +
                  "/" +
                  run.max
                : train
                  ? t.lesson
                    ? (en ? "First lesson" : "บทฝึกแรก") + " · " + t.lesson + "/4"
                    : en
                      ? "Learn four moves at your own pace"
                      : "ฝึก 4 ขั้นสั้น ๆ เล่นได้ตามจังหวะของคุณ"
                  : active === 2
                    ? en
                      ? "Sandbox · Unranked"
                      : "ลองบิลด์ได้เต็มที่ · ไม่ส่งอันดับ"
                    : (en ? "Adventure floors cleared " : "ผ่านชั้นผจญภัยสูงสุด ") + t.cleared}
          </span>
        </div>
      </div>
      <div className="jump421">
        <button
          type="button"
          className="go421"
          disabled={!chosen}
          onClick={() => jump(train ? "training" : run ? "continue" : "town")}
        >
          <img src="/atlas40/play.svg" alt="" />
          {train
            ? t.lesson
              ? en
                ? "Resume lesson"
                : "ฝึกต่อ"
              : en
                ? "Start tutorial"
                : "เริ่มบทฝึกแรก"
            : run
              ? tr("เล่นต่อ")
              : tr("หมู่บ้านสไลม์")}
        </button>
        <button
          type="button"
          className="study421"
          disabled={!chosen}
          onClick={() => jump(train ? "town" : "lessons")}
        >
          <img src={train ? "/atlas40/flag.svg" : "/atlas40/journal.svg"} alt="" />
          {train ? (en ? "Go to village" : "ข้ามไปหมู่บ้าน") : en ? "Lessons" : "บทเรียน"}
        </button>
      </div>
      <div className="railHead421">
        <b>{tr("เลือกเซฟ")}</b>
        <small>{en ? "Tap a save to enter its village" : "แตะช่องเพื่อเข้าหมู่บ้าน"}</small>
      </div>
      <div className="trail421" role="group" aria-label={tr("เลือกเซฟ")}>
        {fileIds.map((id, i) => {
          const save = files[i],
            available = canOpenFile(save, cleared),
            locked = !available && id > 2 && cleared < unlockAt[i];
          const r = save?.d.slots[save.idx],
            path = r?.primary ?? [11, 11, 0, 1, 8, 10][i];
          const caption = locked
            ? (en ? "F" : "ชั้น ") + unlockAt[i]
            : id === 2
              ? en
                ? "Test"
                : "ทดลอง"
              : r
                ? (en ? "F" : "ชั้น ") + r.floor
                : save?.exists
                  ? "Lv." + Q.level(save.d.p)
                  : !save && files.length
                    ? "!"
                    : en
                      ? "New"
                      : "ใหม่";
          return (
            <button
              type="button"
              key={id}
              data-current={id === active}
              data-file={id}
              className="lamp421"
              disabled={!available}
              aria-label={tr("เซฟ") + " " + id}
              aria-current={id === active ? "true" : undefined}
              title={id === 2 ? tr("ปลดล็อกครบทุกอย่าง") : undefined}
              aria-describedby={"lamp421-" + id}
              onClick={() => save && available && enter(save, "town")}
            >
              <span>
                {tr("เซฟ")} {id}
              </span>
              <img
                alt=""
                src={locked ? "/atlas40/unlit.svg" : "/v9/" + (id === 2 ? "l" : "s") + path + ".webp"}
              />
              <small id={"lamp421-" + id}>
                {caption}
                <span className="sr421">
                  {locked
                    ? en
                      ? " · Clear this Adventure floor to unlock"
                      : " · ผ่านชั้นนี้ในโหมดผจญภัยเพื่อเปิดช่อง"
                    : id === 2
                      ? " · " + tr("ปลดล็อกครบทุกอย่าง")
                      : ""}
                </span>
              </small>
            </button>
          );
        })}
      </div>
      <div className="next421">
        <div>
          <img alt="" src="/atlas40/star.svg" />
          <span>
            {next >= 0
              ? en
                ? "Clear Adventure floor " + unlockAt[next] + " to open Save " + (next + 1)
                : "ผ่านผจญภัยชั้น " + unlockAt[next] + " เพื่อเปิดเซฟ " + (next + 1)
              : en
                ? "All saves unlocked"
                : "เปิดเซฟครบทุกช่องแล้ว"}
          </span>
          <strong>{fileIds.filter((_, i) => files[i]?.exists || cleared >= unlockAt[i]).length}/6</strong>
        </div>
        <div className="mile421" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} data-on={i < cleared} data-gate={unlockAt.some((n) => n === i + 1)} />
          ))}
        </div>
      </div>
      <button type="button" className="transfer421" onClick={manage}>
        <img src="/atlas40/save.svg" alt="" />
        {tr("จัดการเซฟ · ดาวน์โหลด / นำเข้า")}
      </button>
      <footer>SLIME EATER · 1.0 BETA · V42.2</footer>
    </section>
  );
}

export function ArchiveLessons({
  t,
  full,
  language,
  select,
}: {
  t: Training;
  full: boolean;
  language?: Language;
  select: (i: number) => void;
}) {
  const en = language === "en";
  return (
    <div className="course421">
      <h2>{en ? "Trail lessons" : "สมุดฝึกนักกลืน"}</h2>
      <p>
        {en
          ? "Practice safely. Your HP, items and score stay unchanged."
          : "ลองผิดได้โดยไม่เสีย HP ของจริง ไอเทม หรือคะแนน"}
      </p>
      {chapters.map(([th, label, icon], i) => {
        const ready = full || t.cleared >= courseAt[i];
        const done = t.drills.includes(i) || (!i && t.lesson === 4);
        return (
          <button
            type="button"
            key={i}
            className="line-choice"
            data-done={done}
            disabled={!ready}
            onClick={() => select(i)}
          >
            <img alt="" src={ready ? icon : "/atlas40/unlit.svg"} />
            <div>
              <b>{en ? label : th}</b>
              <small>{discoveries[i][en ? 1 : 0]}</small>
              <small>
                {ready
                  ? done
                    ? en
                      ? "Complete · Replay"
                      : "ผ่านแล้ว · เล่นซ้ำ"
                    : i === 0 && t.lesson
                      ? (en ? "Resume " : "ฝึกต่อ ") + t.lesson + "/4"
                      : en
                        ? "Practice"
                        : "ลองฝึก"
                  : (en ? "Clear Adventure floor " : "ผ่านผจญภัยชั้น ") + courseAt[i]}
              </small>
            </div>
            <strong aria-hidden="true">
              {done ? <img alt="" src="/atlas40/star.svg" /> : ready ? "›" : ""}
            </strong>
          </button>
        );
      })}
    </div>
  );
}

const drillPrompts = [
  [],
  [
    ["อยากได้อวัยวะ DNA ควรไปทางไหน", "Which route offers a DNA organ?"],
    ["ชนะแล้ว! เลือกการ์ดที่เก็บ DNA", "You won! Which card collects DNA?"],
  ],
  [
    ["เพิ่มสายรองให้สไลม์เพลิงได้ที่ไหน", "Where can Fire gain a second path?"],
    [
      "มีสายเพลิงและพิษแล้ว ใช้ท่าผสานโดยไม่เสียเทิร์น",
      "Fire and Poison are ready. Use Fusion without spending a turn.",
    ],
  ],
  [["บอสกำลังชาร์จ เลือกท่าที่ลดความเสียหายได้ทันที", "The boss is charging. Reduce the incoming damage."]],
  [
    ["ลองใช้แต้มถาวร 1 แต้มในต้นไม้ต้นกำเนิด", "Spend a permanent point in the Origin Tree."],
    ["อยากจัดใหม่ คืนแต้มถาวรได้จากที่ไหน", "Where can you reclaim your permanent point?"],
  ],
];
// Every exercise starts with its own disposable run and profile. Timers and the real
// combat dispatcher never run while this sheet is open.
function snapshot(id: number, step: number) {
  const r = Q.start(0, Q.profile(), 0, 401, "2026-01-01");
  const p = Q.profile();
  Q.restoreLegacy(p);
  p.pts = 1;
  if (id === 1) {
    r.floor = 2;
    r.screen = "map";
    if (step) {
      Q.enter(r, Q.routes(r).find((node) => node.kind === "elite")!);
      r.enemies[0].hp = 1;
      Q.eat(r);
      if (step > 1) Q.reward(r, 2);
    }
  }
  if (id === 2 && step) {
    r.floor = 3;
    r.screen = "map";
    Q.enter(r, Q.routes(r).find((node) => node.kind === "shrine")!);
    Q.event(r, Q.starters.filter((i) => i !== 0).indexOf(3));
    Q.enter(r, { kind: "elite", lane: 1, enemy: 0 });
    r.enemies[0].burn = 2;
    if (step > 1) Q.castFusion(r);
  }
  if (id === 3) {
    r.screen = "map";
    r.floor = 10;
    Q.enter(r, { kind: "boss", lane: 1, enemy: 5 });
    r.enemies[0].plan = { type: 1, turn: 1 };
    r.hp = r.max = 220;
    if (step) Q.act(r, -2);
  }
  if (id === 4 && step) {
    Q.toggleNode(p, 0);
    if (step > 1) Q.refundOrigin(p);
  }
  return { r, p };
}
export function Drill421({
  id,
  language,
  done,
  back,
}: {
  id: number;
  language?: Language;
  done: () => void;
  back: () => void;
}) {
  const [step, advance] = useState(0),
    [miss, wrong] = useState(false);
  const en = language === "en",
    lang = en ? 1 : 0;
  const prompt = drillPrompts[id][step]?.[lang];
  const { r, p } = snapshot(id, step);
  const options = [
    [],
    step === 0
      ? [
          ["แคมป์", "Camp", "/icons/rooms/camp.svg"],
          ["นักล่าชั้นยอด", "Elite", "/icons/rooms/elite.svg"],
        ]
      : [
          ["ย่อยสลาย", "Sustain", "/atlas40/recover.svg"],
          ["ดูดซับพลัง", "Power", "/atlas40/power.svg"],
        ],
    step === 0
      ? [
          ["แท่นบูชา", "Altar", "/icons/rooms/shrine.svg"],
          ["ร้านค้า", "Shop", "/icons/rooms/shop.svg"],
        ]
      : [
          ["กระแทกเมือก", "Slime bash", "/icons/core/slam.svg"],
          ["Fusion", "Fusion", UX.pairIcon(0, 3, Q.fusionInfo(r)?.index ?? -1)],
        ],
    [
      ["เกราะเจล", "Gel shield", "/icons/core/guard.svg"],
      ["กระแทกเมือก", "Slime bash", "/icons/core/slam.svg"],
    ],
    [
      ["ต้นไม้ต้นกำเนิด", "Origin Tree", "/atlas40/grow.svg"],
      ["Mastery ในรอบ", "Run mastery", "/icons/mastery/0.svg"],
    ],
  ][id];
  if (id === 4 && step) options[0] = ["คืนแต้มต้นกำเนิด", "Refund origin points", "/atlas40/grow.svg"];
  const correct = [0, 1, step === 0 ? 0 : 1, 0, 0][id];
  const caption =
    id === 1
      ? step === 0
        ? en
          ? "Floor 2"
          : "ชั้น 2"
        : step === 1
          ? en
            ? "Elite defeated"
            : "ชนะศัตรูชั้นยอด"
          : (en ? "DNA equipped" : "ติดตั้ง DNA แล้ว") +
            " · " +
            (r.v.body[0] === undefined ? "" : Q.organs[r.v.body[0]])
      : id === 2
        ? step === 0
          ? en
            ? "Fire"
            : "เพลิง"
          : step === 1
            ? en
              ? "Fire + Poison"
              : "เพลิง + พิษ"
            : "Fusion · " +
              (en ? "Turn " : "เทิร์น ") +
              r.turn +
              " · " +
              (en ? "Cooldown " : "พัก ") +
              r.v.fusionCd
        : id === 3
          ? step
            ? "HP " + r.hp + "/" + r.max
            : (en ? "Charge " : "ชาร์จ ") + Q.intent(r, r.enemies[0]).amount
          : (en ? "Permanent points " : "แต้มถาวร ") + p.pts;
  const tips = [
    ["", ""],
    [
      "ชนะศัตรูชั้นยอดหรือบอส แล้วเลือกการ์ดทอง ช่องว่างจะใส่ DNA ให้อัตโนมัติ",
      "Defeat an elite or boss and pick gold. An empty slot equips the organ.",
    ],
    [
      "แท่นบูชาให้เลือกสายรองหนึ่งสาย ใช้ Fusion ก่อนออกท่า แล้วรอคูลดาวน์",
      "An altar grants one secondary path. Cast Fusion before your move, then wait for cooldown.",
    ],
    [
      "ดูเจตนาและตัวเลขเหนือบอส เกราะเจลช่วยลดแรงชาร์จ เทิร์นถัดไปค่อยโจมตี",
      "Read the intent above the boss. Gel shield absorbs part of the charge. Strike on the next turn.",
    ],
    [
      "พรสวรรค์ถาวรคืนแต้มได้ฟรีในต้นไม้ต้นกำเนิด ส่วน Mastery ในรอบจะจบพร้อมรอบนั้น",
      "Reclaim permanent points in the Origin Tree. Run mastery ends with the run.",
    ],
  ][id][lang];
  return (
    <div className="course421">
      <h2>{chapters[id][lang]}</h2>
      <div className="exercise421">
        <img
          alt=""
          src={
            id === 3
              ? "/v9/m5.webp"
              : id === 1 && step === 2 && r.v.body.length
                ? UX.organIcon(r.v.body[0])
                : chapters[id][2]
          }
        />
        <b>{caption}</b>
      </div>
      <p aria-live="polite">{prompt || tips}</p>
      {prompt ? (
        options.map((item, i) => (
          <button
            className="line-choice"
            type="button"
            key={item[0]}
            onClick={() => {
              if (i !== correct) {
                wrong(true);
                return;
              }
              wrong(false);
              advance(step + 1);
              if (step + 1 === drillPrompts[id].length) done();
            }}
          >
            <img alt="" src={item[2]} />
            <b>{item[lang]}</b>
          </button>
        ))
      ) : (
        <button className="main-action" onClick={back}>
          {en ? "Complete · Lessons" : "ผ่านแล้ว · กลับสมุดฝึก"}
        </button>
      )}
      {miss && <small role="status">{tips}</small>}
      {prompt && (
        <button type="button" className="minor" onClick={back}>
          {en ? "Lessons" : "กลับสมุดฝึก"}
        </button>
      )}
    </div>
  );
}

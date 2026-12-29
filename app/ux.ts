import type { Room, Run } from "./quest";

export type DiffTone = "easy" | "mid" | "hard";

export type PathGuide = {
  difficulty: string;
  diffTone: DiffTone;
  role: string;
  chargeTip: string;
  spendTip: string;
  actionTips: string[];
};

export const pathGuides: PathGuide[] = [
  {
    difficulty: "เล่นง่าย",
    diffTone: "easy",
    role: "เผาไหม้ · ระเบิดหมู่",
    chargeTip: "ใช้ท่าไฟสะสมความร้อน (ระวังเต็ม 100 จะเสียเลือด)",
    spendTip: "กดระบายเพื่อเอาตัวรอด หรือจุดระเบิดตีหมู่",
    actionTips: [
      "ล้างความร้อน · ฟื้น 5 MP และรับเกราะตามพลังโจมตี",
      "ใช้ความร้อนระเบิดหมู่และรับเกราะตามพลังโจมตี",
    ],
  },
  {
    difficulty: "สมดุล",
    diffTone: "mid",
    role: "แช่แข็ง · คุมจังหวะ",
    chargeTip: "ใช้ท่าน้ำแข็งสะสมผลึก (ให้เกราะฟรีทุกตา)",
    spendTip: "ทุบผลึกตีหมู่ หรือใช้ 2 ผลึกหยุดศัตรู 1 ตา",
    actionTips: ["แตกผลึกทั้งหมดโจมตีหมู่", "ใช้ 2 ผลึกแช่แข็งศัตรู 1 ตา"],
  },
  {
    difficulty: "เทคนิคสูง",
    diffTone: "hard",
    role: "คอมโบหลายท่าต่อตา",
    chargeTip: "เริ่มตาด้วย 4 AP (พักเพื่อเก็บข้ามตาได้ 2 AP)",
    spendTip: "เปิดเร่งจังหวะแล้วสลับสกิลออกท่าต่อเนื่อง",
    actionTips: [
      "ออกหลายสกิลในตาเดียว (ห้ามซ้ำท่า)",
      "เก็บ AP สูงสุด 2 ไว้ตาหน้า",
      "ใช้ AP ทั้งหมดยิงทะลุเกราะ",
    ],
  },
  {
    difficulty: "เทคนิคสูง",
    diffTone: "hard",
    role: "ผสมยา · พิษสะสม",
    chargeTip: "เลือกสาร 2 สีเพื่อจับคู่สูตรยา (ใช้ 2 MP)",
    spendTip: "กดปรุงยาแล้วออกสกิลเพื่อปล่อยฤทธิ์ยาพร้อมกัน",
    actionTips: ["จ่าย 2 MP ปล่อยสูตรยาพร้อมสกิลถัดไป"],
  },
  {
    difficulty: "สมดุล",
    diffTone: "mid",
    role: "จ่าย HP · ดูดเลือด",
    chargeTip: "ท่าโลหิตใช้ HP แทน MP และเก็บเลือดสำรอง",
    spendTip: "แปลงเลือดสำรองเป็นฟื้นเลือด เกราะ หรือหอกทะลุเกราะ",
    actionTips: [
      "คืน HP และรับเกราะ 1 ต่อเลือดสำรอง 2 หน่วย",
      "แปลงเลือดสำรองเป็นเกราะ",
      "ยิงทะลุเกราะ ถ้าเป้าเลือดไหลรับเกราะ 1 ต่อเลือดสำรอง 3 หน่วย",
    ],
  },
  {
    difficulty: "เล่นง่าย",
    diffTone: "easy",
    role: "ป้องกัน · สวนกลับ",
    chargeTip: "ดูท่าศัตรูแล้วเลือกท่ารับให้ตรง + เก็บแรงที่กันได้",
    spendTip: "ปลดปล่อยแรงที่กันไว้สวนกลับทะลุเกราะหรือสร้างป้อม",
    actionTips: [
      "เดาว่าศัตรูโจมตีปกติ (+เกราะ)",
      "เดาว่าศัตรูชาร์จ (+เกราะ)",
      "เดาว่าศัตรูใช้ท่าพิเศษ (+เกราะ)",
      "ยิงแรงที่กันไว้คืนทะลุเกราะ",
      "แปลงแรงที่กันไว้เป็นเกราะเพิ่ม",
    ],
  },
  {
    difficulty: "เล่นง่าย",
    diffTone: "easy",
    role: "ยิ่งเจ็บยิ่งแรง · คลั่ง",
    chargeTip: "โจมตีและรับดาเมจสะสมโทสะ (ป้องกันจะลดโทสะ)",
    spendTip: "ใช้ 40 ทุบทะลุเกราะ, 55 คำรามรับมือ หรือครบ 100 เข้าร่างคลั่ง",
    actionTips: [
      "จ่าย 40 โทสะ ทุบทะลุเกราะแรงตาม HP ที่เสีย",
      "จ่าย 55 โทสะ รับเกราะ + ฟื้น 5 HP เอาตัวรอดกลางไฟต์",
      "จ่าย 100 โทสะ เข้าร่างคลั่ง 3 ตา ตีเสริมแรง + เกราะ 10",
    ],
  },
  {
    difficulty: "สมดุล",
    diffTone: "mid",
    role: "ปลูกสวน · ฟื้นฟู",
    chargeTip: "ใช้ท่าพฤกษาปลูกเพิ่ม · อายุ 2 ให้ผลครึ่งหนึ่ง อายุ 3 ให้ผลเต็มทุกตา",
    spendTip: "รดน้ำเร่งโต หรือเก็บเกี่ยวต้น 3/3 เพื่อรับผล ×3",
    actionTips: ["เร่งพืชทุกต้นโต +2 ขั้น", "เก็บพืช 3/3 รับผลทันที ×3 และรับเกราะหนึ่งครั้ง"],
  },
  {
    difficulty: "สมดุล",
    diffTone: "mid",
    role: "กองทัพบริวาร · รวมร่าง",
    chargeTip: "เลือกชนิดตัวแล้วใช้ท่าอัญเชิญ บริวารอยู่ข้ามห้องได้",
    spendTip: "รวมร่างคู่ซ้ำให้แกร่งขึ้น หรือสละตัวท้ายระเบิดหมู่",
    actionTips: ["สละตัวท้ายแถวระเบิดหมู่", "รวมคู่ชนิด/เลเวลเดียวกันให้แกร่งขึ้น"],
  },
  {
    difficulty: "เทคนิคสูง",
    diffTone: "hard",
    role: "เงาซ้ำท่า · คริติคอล",
    chargeTip: "ทุกสกิลที่กดจะถูกบันทึกไว้ในร่างเงาสูงสุด 3 ท่า",
    spendTip: "ปล่อยเงาตีซ้ำพร้อมกัน หรือซ่อนตัวเตรียมลอบสังหาร",
    actionTips: [
      "สั่งเงาตีซ้ำท่าละ 40% และรับเกราะ 12–19",
      "หลบการโจมตีแรกในตานี้ แล้วเปิดทางลอบสังหาร",
      "โจมตีทะลุเกราะแรงมาก (ต้องซ่อนตัว)",
    ],
  },
  {
    difficulty: "เทคนิคสูง",
    diffTone: "hard",
    role: "เรียงรูน · 20 คาถา",
    chargeTip: "แตะเลือกสูตรหรือเรียงรูน 3 ตัว มี 20 คาถาเฉพาะ (ใช้ 3 MP)",
    spendTip: "กดร่ายคาถาแล้วออกสกิล ทุกชุด 3 รูนมีผลธาตุตามรูนนำ",
    actionTips: ["จ่าย MP ร่ายคาถารูนพร้อมสกิลถัดไป"],
  },
  {
    difficulty: "เล่นง่าย",
    diffTone: "easy",
    role: "กลืนกินง่าย · กลายพันธุ์ 10 คู่",
    chargeTip: "กดล่าจุดอ่อนเพื่อติดรอยล่า และเลือกการ์ดทองเก็บ DNA",
    spendTip: "ใช้ล่าจุดอ่อนเปิดช่องกลืนกิน หรือเปิดคลังจัดคู่กลายพันธุ์",
    actionTips: ["ติดรอยล่า 3 ตา + ตีทะลุไม่ถึงตายตามจำนวน DNA ที่ใส่"],
  },
];

export const roleTag = ["เดี่ยว", "ตีหมู่", "ป้องกัน", "ปิดคอมโบ"] as const;

export const pathShortEffect = [
  "+เผาไหม้",
  "+ความเย็น",
  "ชิ่ง/ลดตี",
  "+พิษ",
  "ดูดเลือด",
  "+เกราะ",
  "เจ็บยิ่งแรง",
  "รากฟื้นHP",
  "เรียกบริวาร",
  "คริ/หลบ",
  "ฟื้นMP",
  "กลืนง่ายขึ้น",
] as const;

export const intentHint: Record<number, { tone: "atk" | "danger" | "def" | "trick" | "stun"; tip: string }> =
  {
    0: { tone: "atk", tip: "โจมตีปกติ" },
    1: { tone: "danger", tip: "ชาร์จแรง! กดเกราะเจลกันได้ 87%" },
    2: { tone: "def", tip: "เพิ่มเกราะให้ตัวเอง" },
    3: { tone: "def", tip: "ฟื้นพลังชีวิตตัวเอง" },
    4: { tone: "trick", tip: "โจมตีพร้อมติดพิษ" },
    5: { tone: "trick", tip: "เรียกมอนสเตอร์เพิ่ม" },
    6: { tone: "trick", tip: "โจมตีและดูด MP" },
    7: { tone: "trick", tip: "หลบสกิลเดี่ยว! ใช้กระแทกเมือกหรือตีหมู่" },
    8: { tone: "trick", tip: "โจมตีและยืดคูลดาวน์สกิล" },
    9: { tone: "def", tip: "เปลี่ยนธาตุประจำตัว" },
    10: { tone: "trick", tip: "โจมตีและดูดเลือดฟื้นตัว" },
    11: { tone: "trick", tip: "ลดเกราะเราครึ่งหนึ่งก่อนโจมตี" },
    12: { tone: "stun", tip: "ถูกแช่แข็ง! ตานี้ไม่โจมตี" },
  };

export function readIntent(r: Run, e: Run["enemies"][number], type: number) {
  const info = intentHint[type] || intentHint[0];
  if (e.broken) return { ...info, tip: "เสียสมดุล · ตานี้ไม่ออกท่า" };
  if (e.role === "vent") return { ...info, tip: "ทำลายเพื่อลดแรงชาร์จ" };
  if (e.plan?.turn === r.turn && type === e.plan.type && r.enemies.length > 1) {
    if (type === 2) return { ...info, tip: "เสริมเกราะให้เพื่อน" };
    if (type === 3) return { ...info, tip: "ฟื้น HP ให้เพื่อน" };
  }
  return info;
}

export function skillIcon(s: number, primary = 0): string {
  if (s === -1) return "/icons/core/slam.svg";
  if (s === -2) return "/icons/core/guard.svg";
  if (s === -3) return `/icons/ult/u${primary}.svg`;
  if (s === -4) return "/icons/core/devour.svg";
  return `/icons/skills/s${Math.max(0, Math.min(47, s))}.svg`;
}

export const bloomIcon = (s: number, j: number) => `/icons/blooms/b${s}-${j}.svg`;
export function battleIcon(r: Run, s: number) {
  const branch = r.v.blooms[s];
  return branch === undefined ? skillIcon(s, r.primary) : bloomIcon(s, branch);
}

export function roomIcon(kind: Room): string {
  return `/icons/rooms/${kind}.svg`;
}

export function coreIcon(
  name: "slam" | "guard" | "devour" | "heal" | "power" | "relic" | "potion" | "rune",
): string {
  return `/icons/core/${name}.svg`;
}

export function organIcon(i: number): string {
  return `/icons/dna/d${i}.svg`;
}

export function unitIcon(i: number): string {
  return `/icons/units/u${i}.svg`;
}

export function plantIcon(i: number): string {
  return `/icons/plants/p${i}.svg`;
}

export function relicIcon(id: number): string {
  return `/icons/relics/r${Math.max(0, Math.min(49, id))}.svg`;
}

export function mechIcon(pathId: number): string {
  return `/icons/mech/m${Math.max(0, Math.min(11, pathId))}.svg`;
}

export function runeIcon(i: number): string {
  return `/icons/mech/rune${Math.max(0, Math.min(5, i))}.svg`;
}

export function reagentIcon(i: number): string {
  return `/icons/mech/reag${Math.max(0, Math.min(2, i))}.svg`;
}

export function stanceIcon(i: number): string {
  return `/icons/mech/stance${Math.max(0, Math.min(4, i))}.svg`;
}

export function mechToken(
  name:
    | "flame_lit"
    | "flame_dim"
    | "ice_lit"
    | "ice_dim"
    | "ap_lit"
    | "ap_rush"
    | "ap_dim"
    | "blood_drop"
    | "rage_skull"
    | "soil_empty"
    | "stealth_cloak"
    | "dna_empty",
): string {
  return `/icons/mech/${name}.svg`;
}

export function blessingIcon(id: number, _pathId: number, _lv?: number, _rank?: number): string {
  void _pathId;
  void _lv;
  void _rank;
  if (id === 37) return "/icons/units/u0.svg";
  if (id === 38) return "/icons/core/heal.svg";
  if (id === 39) return "/icons/rooms/shop.svg";
  return `/icons/branches/b${Math.max(0, Math.min(36, id))}.svg`;
}

export function fusionIcon(idx: number): string {
  return `/icons/fusions/f${Math.max(0, Math.min(23, idx))}.svg`;
}

export function zoneEventIcon(zoneIdx: number): string {
  return `/icons/events/e${Math.max(0, Math.min(5, zoneIdx))}.svg`;
}

export function talentIcon(i: number): string {
  return `/icons/talents/t${Math.max(0, Math.min(7, i))}.svg`;
}

export function intentIcon(type: number): string {
  return `/icons/intent/i${Math.max(0, Math.min(12, type))}.svg`;
}

export function bossCrest(id: number): string {
  return `/icons/boss/b${Math.max(0, Math.min(5, Math.floor(id / 6)))}.svg`;
}

export function biomeIcon(z: number): string {
  return `/icons/biomes/z${Math.max(0, Math.min(5, z))}.svg`;
}

export function modeIcon(m: number): string {
  return `/icons/modes/m${Math.max(0, Math.min(6, m))}.svg`;
}

export function hudIcon(
  name:
    | "pause"
    | "sound_on"
    | "sound_off"
    | "settings"
    | "codex"
    | "coin"
    | "trophy"
    | "heart"
    | "mana"
    | "shield"
    | "bag"
    | "log"
    | "crown"
    | "chain_lock",
): string {
  if (name === "heart") return "/atlas40/heart.svg";
  return `/icons/hud/${name}.svg`;
}

export function mechCrtIcon(
  name:
    | "cauldron"
    | "chalice"
    | "radar"
    | "dna_helix"
    | "eyes_stealth"
    | "banner_atk"
    | "banner_def"
    | "banner_focus",
): string {
  return `/icons/mech-crt/${name}.svg`;
}

export function shopIcon(service: string, id = -1, primary = 0): string {
  if (service === "heal") return "/icons/shop/s0.svg";
  if (service === "supply") return "/icons/shop/s1.svg";
  if (service === "life") return "/icons/shop/s2.svg";
  if (service === "dna" || service === "rare" || service === "dust") {
    return id >= 0 ? organIcon(id) : "/icons/shop/s3.svg";
  }
  if (service === "skill") return id >= 0 ? skillIcon(id, primary) : "/icons/shop/s4.svg";
  if (service === "blessing") return id >= 0 ? blessingIcon(id, primary) : "/icons/shop/s4.svg";
  if (service === "forge") return id >= 0 ? relicIcon(id) : "/icons/shop/s5.svg";
  return "/icons/shop/s5.svg";
}

// Clear 1-line Thai descriptions for every path's normal vs burst (finisher) skills
const pathNormalDesc = [
  "ติดไฟ +3 (ลด HP ทุกตา + ฟื้นเลือดเรา)",
  "เพิ่มความเย็น +1 (ครบ 3 แช่แข็งศัตรู 1 ตา)",
  "สายฟ้าชิ่งทะลุเกราะทุกตัว · ลดแรงสวนเป้า 25%",
  "ติดพิษสะสม (ลด HP ทะลุเกราะทุกตาไม่หาย)",
  "ติดเลือดไหล 3–4 ตา + ดูดเลือดฟื้น HP",
  "เพิ่มเกราะเสริม + สะสมแรงไว้สวนกลับ",
  "ยิ่ง HP เราเหลือน้อย ยิ่งโจมตีแรงขึ้นมาก",
  "งอกรากฟื้นฟู 3–4 ตา + ฟื้น HP ทันที",
  "เรียกบริวาร 1 ตัวลงสนามช่วยตีและเพิ่มเกราะ",
  "โอกาสคริ +35% + เพิ่มหลบหลีก 1 ตา",
  "ตีแรงตาม MP ที่มี + ฟื้นคืน 3 MP",
  "ติดรอยล่า 3 ตา (ขยายเกณฑ์กลืนกิน +15%)",
];

const pathBurstDesc = [
  "ใช้คอมโบทั้งหมด · ระเบิดไฟสะสมเป็นดาเมจทะลุเกราะ!",
  "ใช้คอมโบทั้งหมด · เพิ่มความเย็น +3 แช่แข็งทันที!",
  "ใช้คอมโบทั้งหมด · ชิ่งทะลุเกราะแรงมากทุกตัว",
  "ใช้คอมโบทั้งหมด · ติดพิษหนัก + แพร่พิษใส่ทุกตัว!",
  "ใช้คอมโบทั้งหมด · ดูดเลือดแรง + ติดเลือดไหล",
  "ใช้คอมโบทั้งหมด · ระเบิดเกราะ+แรงกันเป็นดาเมจทะลุ!",
  "ใช้คอมโบทั้งหมด · แถมดาเมจทะลุ 21% ของ HP ที่เสียไป",
  "ใช้คอมโบทั้งหมด · งอกรากฟื้นฟูยาว 5–6 ตา + ฟื้น HP",
  "ใช้คอมโบทั้งหมด · เรียกบริวารทีเดียว 2 ตัว!",
  "ใช้คอมโบทั้งหมด · คริสูง + หลบหลีกนาน 2 ตา",
  "ใช้คอมโบทั้งหมด · ตีแรงตาม MP + ฟื้นคืน 6 MP",
  "ใช้คอมโบทั้งหมด · ติดรอยล่า + ทำดาเมจปิดฉาก",
];

export function skillShortDesc(s: number, isPrimary4 = false): string {
  if (s === -1) return "โจมตีพื้นฐาน + ฟื้น 3 MP (ไม่โดนหลบ)";
  if (s === -2) return "รับเกราะ · ถ้าศัตรูชาร์จกันได้ 87% + 2 คอมโบ + 3 MP";
  if (s === -3) return "ท่าไม้ตายฟรี · โจมตีทะลุเกราะศัตรูทุกตัว + ติดผลธาตุขั้นสูง";
  if (s === -4) return "ปิดฉากทันทีเมื่อ HP ถึงขีดม่วง (ไม่เสียเทิร์น + เก็บลงสมุด)";
  const t = Math.floor(s / 4);
  const k = s % 4;
  const base = k === 3 ? pathBurstDesc[t] : pathNormalDesc[t];
  const prefix = k === 1 ? "โจมตีหมู่ · " : k === 2 ? "รับเกราะ · " : "";
  const hpNote = isPrimary4 && t === 4 ? " (จ่าย HP แทน MP)" : "";
  return prefix + base + hpNote;
}

export type KeywordEntry = {
  term: string;
  group: "combat" | "status" | "build";
  tone: string;
  desc: string;
};

export const keywords: KeywordEntry[] = [
  // Combat
  {
    term: "คอมโบ & ปิดคอมโบ",
    group: "combat",
    tone: "phase",
    desc: "ออกท่าปกติหรือสกิลจะได้ +1 คอมโบ (กันท่าชาร์จได้ +2) สะสมสูงสุด 4 แต้ม ท่าที่มีป้าย 'ปิดคอมโบ' จะใช้คอมโบทั้งหมดบวกดาเมจเพิ่มและปลดผลพิเศษขั้นแรงสุด",
  },
  {
    term: "คำสั่งสาย (ฟรี·ก่อนตี)",
    group: "combat",
    tone: "pet",
    desc: "แผงกลไกเฉพาะของสายหลัก (เช่น กองทัพ, เตาหลอม, ปรุงยา, วงเวทรูน) กดสั่งการได้ฟรี 1 ครั้งต่อเทิร์น ไม่จบเทิร์น ผลจะทำงานพร้อมสกิลที่คุณกดถัดไป",
  },
  {
    term: "กลืนกิน (Devour)",
    group: "combat",
    tone: "mark",
    desc: "เมื่อ HP ศัตรูต่ำกว่าขีดสีม่วงบนหลอดเลือด จะกดกลืนกินเพื่อปิดฉากทันทีโดยไม่เสียเทิร์น ได้คะแนนโบนัสและบันทึกลงสมุดสะสม",
  },
  {
    term: "ชาร์จ (Charge)",
    group: "combat",
    tone: "bleed",
    desc: "ศัตรูเตรียมโจมตีหนักเกือบ 2 เท่า! กด 'เกราะเจล' หรือสกิลป้องกันเพื่อรับเกราะกันได้ถึง 87% พร้อมรับ +2 คอมโบและฟื้น 3 MP",
  },
  {
    term: "ชนะธาตุ (+35%)",
    group: "combat",
    tone: "root",
    desc: "ใช้สกิลธาตุที่ศัตรูแพ้ทาง (ดูมุมขวาล่างของการ์ดศัตรู) จะทำดาเมจแรงขึ้นทันที 35%",
  },
  {
    term: "ท่าไม้ตาย (Ultimate)",
    group: "combat",
    tone: "phase",
    desc: "ชาร์จขึ้นทุกเทิร์นที่ออกท่า เมื่อเต็ม 100% กดใช้ฟรีไม่เสีย MP โจมตีทะลุเกราะศัตรูทุกตัวพร้อมผลธาตุขั้นสูง",
  },
  // Statuses
  {
    term: "เผาไหม้ (ไฟ)",
    group: "status",
    tone: "burn",
    desc: "ศัตรูเสีย HP ทะลุเกราะทุกจบเทิร์น และตราบใดที่มีศัตรูติดไฟ เราจะฟื้น 4 HP ทุกตา (6 HP ถ้าสายเพลิงเป็นสายหลัก)",
  },
  {
    term: "ความเย็น / แช่แข็ง",
    group: "status",
    tone: "cold",
    desc: "สะสมความเย็นครบ 3 ขั้นจะแช่แข็งศัตรูทันที 1 เทิร์น ทำให้ตานั้นศัตรูไม่โจมตี (บอสจะต้านการแช่แข็งติดกัน 2 ตา)",
  },
  {
    term: "พิษ (Venom)",
    group: "status",
    tone: "venom",
    desc: "ทำดาเมจทะลุเกราะเท่ากับแต้มพิษทุกจบเทิร์น และไม่ลดลงเองข้ามเทิร์น เหมาะกับสู้ศัตรูเลือดเยอะหรือบอส",
  },
  {
    term: "เลือดไหล (Bleed)",
    group: "status",
    tone: "bleed",
    desc: "ศัตรูเสีย HP ทะลุเกราะต่อเนื่องทุกเทิร์น และเปิดคอมโบกับสายเงาหรือสายกลืนกินได้",
  },
  {
    term: "รอยล่า (Mark)",
    group: "status",
    tone: "mark",
    desc: "ขยายขีดม่วงเกณฑ์กลืนกินของศัตรูตัวนั้นเพิ่มขึ้น +15% นาน 3 เทิร์น ทำให้กลืนกินได้เร็วขึ้นมาก",
  },
  {
    term: "เกราะ (Shield)",
    group: "status",
    tone: "shield",
    desc: "รับดาเมจแทน HP ก่อน หลังจบเทิร์นเกราะที่เหลือจะคงอยู่ต่อประมาณ 76% (ไม่หายหมดในตาเดียว)",
  },
  {
    term: "หลบหลีก (ศัตรู/เรา)",
    group: "status",
    tone: "cold",
    desc: "ถ้าศัตรูขึ้นท่า 'หลบหลีก' จะหลบสกิลโจมตีเดี่ยวทั้งหมด ให้แก้ด้วย 'กระแทกเมือก', ท่า 'ตีหมู่', ท่าไม้ตาย หรือสายกลืนกิน",
  },
  {
    term: "รากฟื้นฟู (Roots)",
    group: "status",
    tone: "root",
    desc: "ฟื้น HP อัตโนมัติทุกจบเทิร์นตามจำนวนเทิร์นที่เหลือ และเสริมคอมโบกับสายอัญเชิญ/เวทมนตร์",
  },
  // Build
  {
    term: "สายรอง & ท่าผสาน (Duo Fusion)",
    group: "build",
    tone: "phase",
    desc: "เลือกสายรอง 1 สายที่แท่นบูชาหรือหลังชนะบอส จะปลดล็อก 'คำสั่งผสาน' กดใช้ฟรีไม่เสียเทิร์น (คูลดาวน์ 4 ตา · คีย์ลัด F) คู่ ★ 24 คู่มีท่าเฉพาะ (ครบ 4 คู่ต่อสาย) อีก 42 คู่รวมผลจากทั้งสองสาย ดูรายละเอียดในบิลด์",
  },
  {
    term: "สมบัติ (ติดตัว vs กดใช้)",
    group: "build",
    tone: "shield",
    desc: "สมบัติ 'ติดตัว' ทำงานอัตโนมัติตลอดเวลา ส่วนสมบัติ 'กดใช้' (มีรูปสายฟ้ามุมขวาบน) กดเปิดใช้จากปุ่ม 'สมบัติ' ได้ฟรี 1 ชิ้นต่อการต่อสู้",
  },
  {
    term: "คลัง DNA (อวัยวะ)",
    group: "build",
    tone: "mark",
    desc: "ได้จากการ์ดสีทองหลังชนะศัตรูชั้นยอดหรือบอส ใส่ 3 ชิ้น สายกลืนกินหลัก Lv.2 ใส่ 4 ชิ้น และ Lv.5 กลายพันธุ์ (เช่น ดวงตาไว้อ่านท่าศัตรูตาถัดไป, ปีกช่วยหลบหลีก)",
  },
];

export const laneNames = ["ทางซ้าย", "ทางกลาง", "ทางขวา"] as const;

export const roomMeta: Record<Room, { tag: string; tone: string; risk: string }> = {
  fight: { tag: "สู้ปกติ · เลือก 1 การ์ด", tone: "atk", risk: "ปลอดภัย" },
  swarm: { tag: "สู้ 2 ตัว · อัปเวล ×2 + ทองเยอะ", tone: "warn", risk: "ท้าทาย" },
  elite: { tag: "★ การ์ดทอง: สมบัติ + DNA", tone: "gold", risk: "ศัตรูเก่ง" },
  boss: { tag: "★ บอสประจำเขต · เปิดสายรอง", tone: "boss", risk: "บอสใหญ่" },
  camp: { tag: "ฟื้น 48% HP / ฝึก +2 ตี / ชาร์จไม้ตาย", tone: "heal", risk: "ปลอดภัย" },
  shop: { tag: "ใช้ทองซื้อสมบัติและน้ำยาฟื้นพลัง", tone: "gold", risk: "ปลอดภัย" },
  shrine: { tag: "ปลดล็อกสายรอง / อัปสายรอง / ขอพร HP", tone: "magic", risk: "ปลอดภัย" },
  chest: { tag: "ลุ้นสมบัติฟรี (25% เจอศัตรูชั้นยอด)", tone: "magic", risk: "เสี่ยงเล็กน้อย" },
  portal: { tag: "อัปสายหลัก +2 หรือรับทอง + ฟื้น HP", tone: "magic", risk: "ปลอดภัย" },
  traveller: { tag: "รับเควสต์ 140 ทอง หรือรับเสบียงฟรี", tone: "heal", risk: "ปลอดภัย" },
  secret: { tag: "ฝึกสายหลักหรือสายรอง +2 ระดับฟรี", tone: "magic", risk: "ปลอดภัย" },
  trial: { tag: "ชนะใน 6 ตา รับสมบัติระดับสูง!", tone: "warn", risk: "จำกัด 6 ตา" },
};

// Dramatic opening & phase quotes for all 6 Zone Bosses (ids: 5, 11, 17, 23, 29, 35)
export const bossQuotes: Record<number, [string, string, string]> = {
  60: ["แสงสุดท้ายเป็นของข้า", "กล้าใช้ท่าเดิมอีกหรือ", "จงดับไปพร้อมตะวัน"],
  5: [
    "“เจ้าสไลม์ตัวจ้อย กล้าบุกรุกป่าโบราณของข้างั้นหรือ!”",
    "“รากพฤกษาเอ๋ย จงพันธนาการผู้บุกรุก!”",
    "“ข้าจะไม่ยอมให้ป่านี้ถูกกลืนกิน!”",
  ],
  11: [
    "“ลมหายใจเหมันต์จะแช่แข็งเจ้าไว้ตลอดกาล...”",
    "“เกล็ดน้ำแข็งของข้ายังไม่แม้แต่จะร้าว!”",
    "“รับพายุหิมะสุดท้ายของมังกรเหมันต์ไปซะ!”",
  ],
  17: [
    "“หินหนืดกำลังเดือดพล่าน! เจ้าพร้อมจะระเหยหรือยัง?”",
    "“ไฟของภูเขาไฟไม่มีวันดับ!”",
    "“แผ่นดินจงแยกออก! จงมอดไหม้ไปพร้อมข้า!”",
  ],
  23: [
    "“ผืนทรายนี้มีผู้ปกครองเพียงหนึ่งเดียว — คือข้า!”",
    "“พิษแห่งสุริยะจะกัดกร่อนเจ้าให้สิ้น!”",
    "“อ้าก! หางพิษของข้าจะปลิดชีพเจ้าเดี๋ยวนี้!”",
  ],
  29: [
    "“วิญญาณของเจ้าจะกลายเป็นข้ารับใช้ในป่าต้องสาป...”",
    "“ความมืดกำลังกลืนกินแสงสว่างของเจ้า!”",
    "“เป็นไปไม่ได้! เจ้ากลืนแม้กระทั่งความมืดได้งั้นหรือ!?”",
  ],
  35: [
    "“ยินดีต้อนรับสู่จุดจบ ราชินีไฮดราแห่งวิหารมังกรขอรับคำท้า!”",
    "“ตัดหนึ่งหัว ย่อมงอกอีกสอง! เจ้าไม่มีวันชนะ!”",
    "“นี่คือพลังทั้งหมดของวิหารมังกร... จงแสดงให้เห็นว่าเจ้าคู่ควร!”",
  ],
};

// Unique signature mechanics for all 6 Zone Bosses (V13)
export const bossMechanics: Record<number, { name: string; tip: string }> = {
  60: {
    name: "คราสเต็มดวง",
    tip: "ตั้งรับตอนชาร์จเพื่อลบเกราะคราส เฟสสองห้ามใช้สกิลซ้ำ เฟสสามเตรียมรับชาร์จทันที",
  },
  5: {
    name: "รากพฤกษาฟื้นเลือด",
    tip: "เฟส 2/3 จะปลูกรากพฤกษาและฟื้นเลือดทุกตา — รีบทำลายรากเพื่อหยุดการฟื้นฟู!",
  },
  11: {
    name: "บินกลางเวหา",
    tip: "ขณะเตรียมชาร์จจะบินขึ้นฟ้าหลบสกิลเดี่ยว — ตีหมู่หรือตั้งรับ แล้วโจมตีแรงขึ้น 40% ในตาที่ลงจอด",
  },
  17: {
    name: "ปล่องลาวา",
    tip: "เฟส 2 และ 3 ตีปล่องลาวาให้แตกเพื่อลดแรงชาร์จ 45% ปล่องกลืนไม่ได้",
  },
  23: {
    name: "พันธนาการใยพิษ",
    tip: "ตั้งแต่เฟส 2 ทุกตาที่หาร 3 ลงตัวจะผนึกท่าที่เตือนไว้ 2 ตา ใช้ท่าที่ถูกเล็งหรือป้องกันเพื่อกันใยพิษ",
  },
  29: {
    name: "เงาขโมยท่า",
    tip: "ทุก 3 ตาตั้งแต่เข้าเฟส 2 บอสเลียนแบบท่าก่อนหน้า 70% ของดาเมจพื้นฐาน สูงสุด 160% ของพลังบอส ล่อด้วยเกราะเจลได้",
  },
  35: {
    name: "แตกหัวไฮดรา",
    tip: "เฟส 2 หัวฟื้นฟูรักษาบอส 2.5% ทุกตา เฟส 3 เปลี่ยนเป็นหัวพิษ กลืนหัวเพื่อรับราก 3 ตาหรือส่งพิษ 12 ชั้นคืนบอส โดยคงแก่นเดิม",
  },
};

export function quickEffect(t: number, k: number, power: number, primary: number, kind: number) {
  const burst = k === 3;
  const tag = k === 1 ? "หมู่ · " : k === 3 ? "คอมโบ · " : "";
  const eff = [
    burst ? "ระเบิดไฟ" : "ไฟ +3",
    burst ? "เย็น +3" : "เย็น +1",
    "ชิ่งหมู่",
    "พิษ +" + Math.round((burst ? 6 : 3) * (1 + power * 0.044)),
    "ดูดเลือด",
    "โล่ +" + Math.ceil(4 * (1 + power * 0.025)),
    "ยิ่งเจ็บยิ่งแรง",
    "ราก " + ((burst ? 5 : 3) + Number(primary === 7)) + " ตา",
    "เรียก " + (burst ? 2 : 1) * (primary === 8 && kind === 6 ? 2 : 1),
    "หลบ " + (burst ? 2 : 1) + " ตา",
    "คืน " + (burst ? 6 : 3) + " MP",
    "รอยล่า 3 ตา",
  ][t];
  return (k === 1 && eff.includes("หมู่") ? "" : tag) + eff;
}
export const fusionShort = [
  "ไฟ +2 · ตีหมู่",
  "ไฟ +2 · MP +4",
  "โล่ · เย็น +1",
  "เย็น +2 · โล่ +6",
  "MP +4 · ชาร์จ +20%",
  "พิษ · รอยล่า 3 ตา",
  "เลือดออก · ฟื้น 10",
  "รอยล่า · ฟื้น 8",
  "สละโล่ · คลั่ง 3 ตา",
  "เรียก 1 · ฟื้นทีม",
  "ใช้ไฟและพิษ · ตีหมู่",
  "เย็น +1 · โล่ +8",
  "โทสะ +30 · ฟื้นเลือด",
  "โล่ · ราก 3 ตา",
  "พิษหมู่ · โล่ +7",
  "ลอบกลืน · ฟื้น 6",
  "เร่งโต +2 · MP +5",
  "ช็อตหมู่ · พักทัพ",
  "ไฟ +2 · เลือดไหล · ฟื้น 10",
  "เย็นหมู่ · ราก 3 · โล่ +10",
  "หลบ 1 · ชิ่งหมู่ · +AP",
  "โล่ +14 · พิษหมู่ · ผ่าเกราะ",
  "โทสะ +25 · เรียก 1 · ตีหมู่",
  "รอยล่า · MP +4 · ชาร์จ +15%",
];

export function pairIcon(a: number, b: number, star: number) {
  return star >= 0
    ? fusionIcon(star)
    : "/icons/expedition/pair" + Math.min(a, b) + "-" + Math.max(a, b) + ".svg";
}

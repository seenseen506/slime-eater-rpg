export type Element = "กายภาพ" | "ไฟ" | "น้ำ" | "พฤกษา" | "สายฟ้า" | "พิษ" | "ความมืด";
export type Intent = "โจมตี" | "ตั้งรับ" | "ชาร์จ" | "ฟื้นฟู";
export type Modifier = "rain" | "mana" | "blood" | "moon";
export type SkillId = "slam" | "flame" | "guard" | "bite";
export type Guild = "grove" | "ember" | "prism";
export type Mastery = "power" | "sustain";
export const GUILDS = {
  grove: {
    name: "กิลด์พฤกษา", english: "GROVE", role: "นักล่าแก่น", symbol: "✿",
    style: "เลี้ยงเลือดศัตรูให้พอดี แล้วกลืนกินเพื่อฟื้นตัว",
    skill: "รากล่าเหยื่อ", cost: 3, hint: "สลักรอยล่า 2 เทิร์น ขยายช่วงกลืนกิน 10 จุดเปอร์เซ็นต์ รากทำ 7 ดาเมจและเหลือ HP ให้เหยื่ออย่างน้อย 1",
    power: ["เถาวัลย์นักล่า", "รอยล่าขยายช่วงกลืนกินอีก 8 จุดเปอร์เซ็นต์"],
    sustain: ["รากดูดชีพ", "ฟื้น 5 HP ทุกครั้งที่สลักรอยล่า"],
  },
  ember: {
    name: "กิลด์อัคคี", english: "EMBER", role: "นักจุดระเบิด", symbol: "♨",
    style: "จุดไฟไว้ก่อน แล้วเลือกระหว่างปล่อยให้เผากับระเบิดทันที",
    skill: "ระเบิดแก่นไฟ", cost: 5, hint: "ใช้ไฟซ้ำเพื่อสะสมพิษเพลิง แล้วระเบิดทะลุเกราะ 12 ดาเมจ บวก 3 เท่าของดาเมจเผาที่เหลือทั้งหมด",
    power: ["เพลิงปะทุ", "ระเบิดแก่นไฟทำดาเมจเพิ่ม 9"],
    sustain: ["ม่านเถ้าถ่าน", "เมื่อจุดระเบิด รับเกราะ 10 สำหรับเทิร์นนี้"],
  },
  prism: {
    name: "กิลด์ผลึก", english: "PRISM", role: "ผู้พิทักษ์", symbol: "◆",
    style: "ตั้งรับแรงโจมตี เก็บพลังที่กันได้ไว้สวนกลับ",
    skill: "สะท้อนผลึก", cost: 1, hint: "สะสมดาเมจที่เกราะกันได้ สูงสุด 16 เมื่อสะสมครบ 6 จึงปล่อยพลัง ทำ 10 ดาเมจบวกพลังสะสม ทะลุเกราะ",
    power: ["ผลึกแตกแขนง", "สะท้อนผลึกทำดาเมจเพิ่ม 9"],
    sustain: ["วงจรสะท้อน", "สะท้อนผลึกแล้วได้ 2 คอมโบและฟื้น 3 MP"],
  },
} as const;
export type Hero = {
  guild?: Guild; mastery?: Mastery; veteran?: boolean;
  hp: number; maxHp: number; mp: number; maxMp: number; openingShield: number;
  attack: number; crit: number; devour: number; score: number; essences: string[];
};
type Skill = { id: SkillId; name: string; icon: string; element: Element; cost: number; power: number; text: string };
type Enemy = {
  name: string; title: string; icon: string; element: Element; hp: number; attack: number;
  essence: string; pattern: Intent[]; boss?: boolean;
};
export type Battle = {
  enemy: Enemy; hp: number; shield: number; heroShield: number; turn: number; combo: number; burn: number;
  mark: number; stored: number;
  elite: boolean; enraged: boolean; floor: number; modifier: Modifier;
};

export const SKILLS: Skill[] = [
  { id: "slam", name: "กระแทกเมือก", icon: "💧", element: "กายภาพ", cost: 0, power: 12, text: "ฟื้นมานาเพิ่ม 3 • คอมโบ +1" },
  { id: "flame", name: "เปลวกลืนกิน", icon: "🔥", element: "ไฟ", cost: 4, power: 17, text: "เผา 2 เทิร์น • คอมโบ +1" },
  { id: "guard", name: "เกราะเจล", icon: "🛡️", element: "น้ำ", cost: 0, power: 9, text: "กันท่าชาร์จ 85% • คอมโบ +2 และมานา +3 เมื่อกันชาร์จ" },
  { id: "bite", name: "เขี้ยวรัตติกาล", icon: "🌑", element: "ความมืด", cost: 6, power: 23, text: "ใช้คอมโบทั้งหมด • ดาเมจ +6 ต่อคอมโบ" },
];

export const ESSENCES: Record<string, string> = {
  "หัวใจเพลิง": "พิษเพลิงแรงขึ้น 2 ต่อเทิร์น",
  "แก่นพิษ": "กลืนกินได้ที่ HP สูงขึ้น 5 จุดเปอร์เซ็นต์",
  "ผิวหิน": "เริ่มการต่อสู้ด้วยเกราะเพิ่ม 7",
  "ประจุเกินขีด": "กระแทกเมือกฟื้นมานาเพิ่ม 2",
  "แก่นรัตติกาล": "เขี้ยวรัตติกาลแรงขึ้น 4",
  "โลหิตไฮดรา": "แก่นจากราชินีไฮดรา",
  "น้ำผึ้งทอง": "ฟื้น 2 HP ทุกครั้งที่ใช้เกราะเจล",
};

export const ENEMIES: Enemy[] = [
  { name: "หมาป่าเพลิง", title: "นักล่าแห่งหุบเขาแดง", icon: "🐺", element: "ไฟ", hp: 51, attack: 9, essence: "หัวใจเพลิง", pattern: ["โจมตี", "ชาร์จ", "ตั้งรับ", "โจมตี"] },
  { name: "เห็ดพิษคลั่ง", title: "ราชาสปอร์สีม่วง", icon: "🍄", element: "พิษ", hp: 49, attack: 8, essence: "แก่นพิษ", pattern: ["โจมตี", "ชาร์จ", "ฟื้นฟู", "โจมตี"] },
  { name: "โกเลมเถาวัลย์", title: "กำปั้นแห่งพงไพร", icon: "🗿", element: "พฤกษา", hp: 65, attack: 11, essence: "ผิวหิน", pattern: ["ตั้งรับ", "ชาร์จ", "โจมตี", "โจมตี"] },
  { name: "ปลาไหลอัสนี", title: "ประกายแห่งบึงลึก", icon: "🐉", element: "สายฟ้า", hp: 61, attack: 12, essence: "ประจุเกินขีด", pattern: ["โจมตี", "ชาร์จ", "โจมตี", "ตั้งรับ"] },
  { name: "อัศวินเงา", title: "ผู้เฝ้าประตูไร้แสง", icon: "👤", element: "ความมืด", hp: 68, attack: 12, essence: "แก่นรัตติกาล", pattern: ["โจมตี", "ตั้งรับ", "ชาร์จ", "โจมตี"] },
  { name: "ราชินีไฮดรา", title: "ผู้กลืนกินแห่งบึงมรณะ", icon: "🐲", element: "พิษ", hp: 166, attack: 19, essence: "โลหิตไฮดรา", boss: true, pattern: ["โจมตี", "ชาร์จ", "ตั้งรับ", "โจมตี"] },
  { name: "ผึ้งราชินี", title: "เจ้าแห่งรังทอง", icon: "🐝", element: "พฤกษา", hp: 52, attack: 9, essence: "น้ำผึ้งทอง", pattern: ["ชาร์จ", "ฟื้นฟู", "โจมตี", "ตั้งรับ"] },
];
const HYDRA_ENRAGED: Intent[] = ["ชาร์จ", "โจมตี", "ฟื้นฟู", "ชาร์จ", "โจมตี"];

export const initialHero = (): Hero => ({ hp: 88, maxHp: 88, mp: 12, maxMp: 12, openingShield: 0, attack: 0, crit: 0.08, devour: 0, score: 0, essences: [] });
export const hasEssence = (hero: Hero, essence: string) => hero.essences.includes(essence);
export const moonElement = (turn: number) => Math.floor((turn - 1) / 2) % 2 === 0 ? "ไฟ" : "ความมืด";
export const healHero = (hero: Hero, hp: number, modifier: Modifier) =>
  Math.min(hero.maxHp, hero.hp + Math.ceil(hp * (modifier === "blood" ? .8 : 1)));

export function createBattle(hero: Hero, floor: number, kind: "battle" | "elite" | "boss", modifier: Modifier, roll: number): Battle {
  const elite = kind === "elite";
  const pool = floor === 1 ? ENEMIES.slice(0, 2) : [...ENEMIES.slice(0, elite || floor >= 5 ? 5 : 4), ENEMIES[6]];
  const base = kind === "boss" ? ENEMIES[5] : pool[Math.floor(roll * pool.length)];
  const scaled = base.boss ? base : {
    ...base,
    hp: base.hp + (floor - 1) * 5 + (elite ? (floor < 4 ? 14 : 21) : 0),
    attack: base.attack + Math.floor((floor - 1) * 1.25) + (elite ? 3 : 0),
    title: elite ? `ชั้นยอด • ${base.title}` : base.title,
  };
  const enemy = hero.veteran ? { ...scaled, hp: Math.round(scaled.hp * 1.18), attack: Math.round(scaled.attack * 1.15) } : scaled;
  return {
    enemy, hp: enemy.hp, shield: 0, heroShield: hero.openingShield + (hasEssence(hero, "ผิวหิน") ? 7 : 0),
    turn: 1, combo: 0, burn: 0, mark: 0, stored: 0, elite, enraged: false, floor, modifier,
  };
}

export function enemyMove(battle: Battle) {
  const enraged = battle.enraged;
  const pattern = enraged ? HYDRA_ENRAGED : battle.enemy.pattern;
  const intent = pattern[(battle.turn - 1) % pattern.length];
  const base = battle.enemy.attack + (enraged ? 4 : 0);
  const damage = intent === "โจมตี" || intent === "ชาร์จ"
    ? Math.round(base * (intent === "ชาร์จ" ? 1.65 : 1) * (battle.modifier === "blood" ? 1.2 : 1))
    : 0;
  const heal = Math.ceil((5 + battle.floor) * (battle.modifier === "blood" ? .8 : 1));
  return { intent, damage, shield: 8 + battle.floor, heal };
}

export function devourLimit(hero: Hero, battle: Battle) {
  const base = battle.enemy.boss ? 14 : 22;
  return Math.floor(battle.enemy.hp * (base + hero.devour + (battle.mark > 0 ? (hero.mastery === "power" ? 18 : 10) : 0) + (hasEssence(hero, "แก่นพิษ") ? 5 : 0)) / 100);
}

export const burnDamage = (hero: Hero) => hasEssence(hero, "หัวใจเพลิง") ? 6 : 4;
export function attackPower(hero: Hero, battle: Battle, skill: Skill) {
  if (skill.id === "guard") return 0;
  const isBite = skill.id === "bite";
  const affinity = skill.id === "flame" && battle.enemy.element === "พฤกษา" ? 1.2
    : skill.id === "flame" && battle.enemy.element === "ไฟ" ? .85 : 1;
  const moon = battle.modifier === "moon" && skill.element === moonElement(battle.turn) ? 1.25 : 1;
  const blood = battle.modifier === "blood" ? 1.2 : 1;
  return Math.round((skill.power + hero.attack + (isBite ? battle.combo * 6 : 0)
    + (isBite && hasEssence(hero, "แก่นรัตติกาล") ? 4 : 0)) * affinity * moon * blood);
}

export function signatureDamage(hero: Hero, battle: Battle) {
  const bonus = hero.mastery === "power" ? 9 : 0;
  switch (hero.guild) {
    case "grove": return Math.min(7, Math.max(0, battle.hp - 1));
    case "ember": return 12 + 3 * burnDamage(hero) * battle.burn + bonus;
    case "prism": return 10 + battle.stored + bonus;
    default: return 0;
  }
}

export function signatureStatus(hero: Hero, battle: Battle) {
  if (!hero.guild) return "เลือกกิลด์ก่อน";
  if (hero.mp < GUILDS[hero.guild].cost) return "มานาไม่พอ";
  if (hero.guild === "grove" && battle.mark > 0) return "เป้าหมายมีรอยล่าแล้ว";
  if (hero.guild === "ember" && !battle.burn) return "จุดพิษเพลิงก่อน";
  if (hero.guild === "prism" && battle.stored < 6) return "สะสมพลังผลึกให้ครบ 6";
  return "";
}
export function resolveTurn(hero: Hero, battle: Battle, action: SkillId | "devour" | "signature", roll: number) {
  if (hero.hp <= 0 || battle.hp <= 0) return null;
  const nextHero = { ...hero };
  const next = { ...battle };
  const log: string[] = [];
  let devoured = false;
  let temporaryShield = 0;
  const move = enemyMove(battle);
  const rain = battle.modifier === "rain" ? 2 : 0;

  if (action === "devour") {
    if (battle.hp > devourLimit(hero, battle)) return null;
    devoured = true;
    next.hp = 0;
    nextHero.hp = healHero(hero, 10, battle.modifier);
    if (!hasEssence(hero, battle.enemy.essence)) nextHero.essences = [...hero.essences, battle.enemy.essence];
    log.push(`🌀 กลืนกิน “${battle.enemy.essence}” • ฟื้น ${nextHero.hp - hero.hp} HP`);
  } else if (action === "signature") {
    if (!hero.guild || signatureStatus(hero, battle)) return null;
    const guild = GUILDS[hero.guild];
    nextHero.mp -= guild.cost;
    const damage = signatureDamage(hero, battle);
    if (hero.guild === "grove") {
      next.mark = 2;
      if (hero.mastery === "sustain") nextHero.hp = healHero(hero, 5, battle.modifier);
    } else if (hero.guild === "ember") {
      next.burn = 0;
      if (hero.mastery === "sustain") temporaryShield = 10;
    } else {
      next.stored = 0;
      if (hero.mastery === "sustain") {
        next.combo = Math.min(3, next.combo + 2);
        nextHero.mp += 3;
      }
    }
    next.hp = Math.max(0, next.hp - damage);
    next.heroShield += temporaryShield;
    log.push(`✦ ${guild.skill} • ${damage} ดาเมจ`);
  } else {
    const skill = SKILLS.find(entry => entry.id === action);
    if (!skill || hero.mp < skill.cost) return null;
    nextHero.mp -= skill.cost;
    if (action === "guard") {
      const counter = move.intent === "ชาร์จ";
      if (hasEssence(hero, "น้ำผึ้งทอง")) nextHero.hp = healHero(hero, 2, battle.modifier);
      temporaryShield = counter ? Math.ceil(move.damage * .85) : skill.power;
      next.heroShield += temporaryShield;
      next.combo = Math.min(3, next.combo + (counter ? 2 : 0));
      nextHero.mp += counter ? 3 : 0;
      log.push(counter ? `🛡️ กันชาร์จ • เกราะ +${temporaryShield} • คอมโบ +2 • มานา +3` : `🛡️ เกราะเจล +${temporaryShield}`);
    } else {
      const critical = roll < hero.crit;
      const raw = Math.round(attackPower(hero, battle, skill) * (critical ? 1.5 : 1));
      const absorbed = Math.min(next.shield, raw);
      next.shield -= absorbed;
      next.hp = Math.max(0, next.hp - (raw - absorbed));
      next.combo = action === "bite" ? 0 : Math.min(3, next.combo + 1);
      if (action === "slam") nextHero.mp += hasEssence(hero, "ประจุเกินขีด") ? 5 : 3;
      if (action === "flame") next.burn = hero.guild === "ember" ? Math.min(4, battle.burn + 2) : 2;
      log.push(`${skill.icon} ${skill.name} ทำ ${raw - absorbed} ดาเมจ${critical ? " • คริติคอล!" : ""}${absorbed ? ` • ติดเกราะ ${absorbed}` : ""}`);
    }
  }
  if (!devoured) {
    if (next.hp > 0 && next.burn > 0) {
      const damage = burnDamage(nextHero);
      next.hp = Math.max(0, next.hp - damage);
      next.burn -= 1;
      log.push(`🔥 พิษเพลิงทำ ${damage} ดาเมจทะลุเกราะ`);
    }
    if (next.hp > 0 && rain) {
      next.hp = Math.max(0, next.hp - rain);
      log.push(`🌧️ ฝนพิษกัดกร่อนศัตรู ${rain} HP`);
    }
  }

  if (next.hp > 0) {
    const blocked = Math.min(next.heroShield, move.damage);
    nextHero.hp = Math.max(0, nextHero.hp - move.damage + blocked - rain);
    if (hero.guild === "prism") next.stored = Math.min(16, next.stored + blocked);
    if (battle.mark > 0) next.mark = battle.mark - 1;
    if (move.damage) log.push(`💥 คุณรับ ${move.damage - blocked} ดาเมจ${blocked ? ` • เกราะกัน ${blocked}` : ""}`);
    if (rain) log.push(`🌧️ ฝนพิษกัดกร่อนคุณ ${rain} HP`);
    if (move.intent === "ตั้งรับ") {
      next.shield = Math.max(next.shield, move.shield);
      log.push(`🛡️ ${battle.enemy.name} ตั้งเกราะ ${next.shield}`);
    }
    if (move.intent === "ฟื้นฟู") {
      const healed = Math.min(battle.enemy.hp - next.hp, move.heal);
      next.hp += healed;
      log.push(`💚 ${battle.enemy.name} ฟื้น ${healed} HP`);
    }
    if (battle.enemy.boss && !battle.enraged && next.hp <= battle.enemy.hp / 2) {
      next.enraged = true;
      log.push("🐲 ไฮดราคลุ้มคลั่ง! พลังโจมตีเพิ่มและเปลี่ยนชุดท่า");
    }
    next.heroShield = Math.max(0, battle.heroShield - Math.max(0, move.damage - temporaryShield));
    next.turn += 1;
  }
  nextHero.mp = Math.min(hero.maxMp, nextHero.mp + (battle.modifier === "mana" ? 4 : 2));

  if (nextHero.hp === 0) return { hero: nextHero, battle: next, log, outcome: "loss" as const };
  if (next.hp > 0) return { hero: nextHero, battle: next, log, outcome: "ongoing" as const };
  const baseGain = 100 + battle.floor * 35 + (battle.elite ? 110 : 0) + (battle.enemy.boss ? 400 : 0) + (devoured ? 40 : 0);
  const gain = Math.round(baseGain * (hero.veteran ? 1.25 : 1));
  nextHero.score += gain;
  if (!battle.enemy.boss) {
    nextHero.hp = healHero(nextHero, 8, battle.modifier);
    nextHero.mp = nextHero.maxMp;
  }
  log.push(`✨ ชนะ! +${gain} คะแนน`);
  return { hero: nextHero, battle: next, log, outcome: "win" as const };
}

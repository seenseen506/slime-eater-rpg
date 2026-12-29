"use client";

import { openDialog, dismissDialog } from "../interface38";
import Link from "next/link";
import Stage from "../stage";
import { dateKey, dailySeed, nextSeed, readRun, type RunSave } from "../expedition";
import {
  Volume2,
  VolumeX,
  BookOpen,
  CircleHelp,
  X,
  Leaf,
  Flame,
  Gem,
  Check,
  Trophy,
  Swords,
  Shield,
  Sparkles,
  Rotate3d,
  CalendarDays,
  Skull,
  Crown,
  Settings,
  Heart,
  Droplet,
  CloudRain,
  Moon,
  Zap,
  ScrollText,
  Orbit,
  TentTree,
  Gift,
  ShieldPlus,
  Eye,
  HeartPulse,
  Crosshair,
  CircleDot,
  Droplets,
  Sword,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  ENEMIES,
  ESSENCES,
  SKILLS,
  GUILDS,
  signatureDamage,
  signatureStatus,
  attackPower,
  createBattle,
  devourLimit,
  enemyMove,
  healHero,
  initialHero,
  moonElement,
  resolveTurn,
  type Guild,
  type Mastery,
  type Battle,
  type Hero,
  type Modifier,
  type SkillId,
} from "../combat";

type NodeKind = "battle" | "elite" | "mystery" | "camp" | "treasure" | "boss";
type RouteNode = { kind: NodeKind; icon: string; name: string; hint: string; risk: string };
type Reward = { id: string; icon: string; name: string; text: string; apply: (hero: Hero) => Hero };
import type { Screen } from "../expedition";

const MODIFIERS: { id: Modifier; icon: string; name: string; text: string }[] = [
  { id: "rain", icon: "🌧️", name: "ฝนพิษ", text: "เมื่อการต่อสู้ยังไม่จบ ฝนกัดกร่อนฝ่ายละ 2 HP" },
  { id: "mana", icon: "💠", name: "มานาล้น", text: "ฟื้น 4 MP ทุกเทิร์น (ปกติ 2 MP)" },
  { id: "blood", icon: "🩸", name: "งานเลี้ยงสีเลือด", text: "การโจมตีแรงขึ้น 20% • การรักษาลดลง 20%" },
  { id: "moon", icon: "🌙", name: "จันทราผันแปร", text: "ธาตุเด่นสลับทุก 2 เทิร์น • ท่าธาตุเด่นแรงขึ้น 25%" },
];

const REWARDS: Reward[] = [
  {
    id: "fang",
    icon: "🦷",
    name: "เขี้ยวผู้ล่า",
    text: "พลังโจมตี +3",
    apply: (h) => ({ ...h, attack: h.attack + 3 }),
  },
  {
    id: "core",
    icon: "💚",
    name: "แก่นชีพ",
    text: "HP สูงสุด +12 และฟื้น 12 HP",
    apply: (h) => ({ ...h, maxHp: h.maxHp + 12, hp: h.hp + 12 }),
  },
  {
    id: "mana",
    icon: "💠",
    name: "วงจรมานา",
    text: "MP สูงสุด +3 และฟื้น 3 MP",
    apply: (h) => ({ ...h, maxMp: h.maxMp + 3, mp: h.mp + 3 }),
  },
  {
    id: "eye",
    icon: "👁️",
    name: "ดวงตาจุดตาย",
    text: "โอกาสคริติคอล +12 จุดเปอร์เซ็นต์",
    apply: (h) => ({ ...h, crit: h.crit + 0.12 }),
  },
  {
    id: "maw",
    icon: "🌀",
    name: "กระเพาะไร้ก้น",
    text: "กลืนกินได้ที่ HP สูงขึ้น 7 จุดเปอร์เซ็นต์",
    apply: (h) => ({ ...h, devour: h.devour + 7 }),
  },
  {
    id: "risk",
    icon: "✦",
    name: "พลังต้องห้าม",
    text: "โจมตี +6 แต่เสีย 10 HP",
    apply: (h) => ({ ...h, attack: h.attack + 6, hp: h.hp - 10 }),
  },
  {
    id: "spring",
    icon: "✦",
    name: "น้ำค้างอมฤต",
    text: "ฟื้นสูงสุด 24 HP และเกราะเริ่มต้น +3",
    apply: (h) => ({ ...h, hp: Math.min(h.maxHp, h.hp + 24), openingShield: h.openingShield + 3 }),
  },
  {
    id: "hunt",
    icon: "✦",
    name: "สัญชาตญาณ",
    text: "โจมตี +2 และกลืนได้เร็วขึ้น 3%",
    apply: (h) => ({ ...h, attack: h.attack + 2, devour: h.devour + 3 }),
  },
  {
    id: "shell",
    icon: "🛡️",
    name: "เยื่อหุ้มแข็ง",
    text: "เริ่มทุกการต่อสู้ด้วยเกราะเพิ่ม 7",
    apply: (h) => ({ ...h, openingShield: h.openingShield + 7 }),
  },
];

const NODES: Record<NodeKind, RouteNode> = {
  battle: {
    kind: "battle",
    icon: "⚔️",
    name: "รอยเท้านักล่า",
    hint: "ชนะแล้วฟื้น HP และเลือกวิวัฒนาการ 1 อย่าง",
    risk: "ต่อสู้",
  },
  elite: {
    kind: "elite",
    icon: "💀",
    name: "เสียงคำราม",
    hint: "ศัตรูแข็งแกร่งขึ้น • เลือกวิวัฒนาการ 2 อย่างถ้าชนะ",
    risk: "เสี่ยงสูง",
  },
  mystery: {
    kind: "mystery",
    icon: "❓",
    name: "โพรงเรืองแสง",
    hint: "แลกเลือดเพื่อพลัง เพิ่มมานา หรือฟื้น HP",
    risk: "เหตุการณ์",
  },
  camp: {
    kind: "camp",
    icon: "♨️",
    name: "บ่อน้ำเมือก",
    hint: "เลือกพักฟื้น หรือฝึกเพื่อเพิ่มพลังโจมตี",
    risk: "พักได้",
  },
  treasure: {
    kind: "treasure",
    icon: "🎁",
    name: "ซากนักผจญภัย",
    hint: "เลือกวิวัฒนาการ 1 อย่าง",
    risk: "สมบัติ",
  },
  boss: {
    kind: "boss",
    icon: "👑",
    name: "บัลลังก์ไฮดรา",
    hint: "ไฮดราเปลี่ยนชุดท่าเมื่อ HP เหลือครึ่งหนึ่ง",
    risk: "บอส",
  },
};

function rewardChoices(random: () => number, exclude?: string) {
  const pool = REWARDS.filter((reward) => reward.id !== exclude);
  return Array.from({ length: 3 }, () => pool.splice(Math.floor(random() * pool.length), 1)[0]);
}
function routeOptions(floor: number, alternate: boolean) {
  if (floor === 1) return [NODES.battle];
  if (floor === 8) return [NODES.boss];
  const mystery = alternate ? floor === 3 || floor === 6 : floor === 2 || floor === 5;
  const support = floor === 4 || floor === 7 ? "camp" : mystery ? "mystery" : "treasure";
  return [NODES.battle, NODES.elite, NODES[support]];
}

const guildIds: Guild[] = ["grove", "ember", "prism"];
const enemiesArt: Record<string, string> = {
  ผึ้งราชินี: "bee",
  หมาป่าเพลิง: "wolf",
  เห็ดพิษคลั่ง: "spore",
  โกเลมเถาวัลย์: "golem",
  ปลาไหลอัสนี: "eel",
  อัศวินเงา: "knight",
  ราชินีไฮดรา: "hydra",
};
const saveKey = "slime-expedition-v4";
const sigils = { grove: Leaf, ember: Flame, prism: Gem };
const flavor = {
  grove: ["สายดูดกลืน", "กลืนศัตรูได้เร็วขึ้นและฟื้นพลังชีวิต", "ทำ 7 ดาเมจ ทำให้กลืนศัตรูง่ายขึ้น 2 เทิร์น"],
  ember: [
    "สายโจมตี",
    "เผาศัตรูแล้วระเบิดไฟทำดาเมจหนัก",
    "ระเบิดไฟที่สะสมไว้ ยิ่งเหลือเทิร์นเผาไหม้มาก ยิ่งแรง",
  ],
  prism: ["สายป้องกัน", "เก็บพลังจากเกราะไว้โจมตีสวนกลับ", "กันดาเมจให้ครบ 6 แล้วปล่อยพลังสะสมทะลุเกราะ"],
};
const routeIcons = {
  battle: Swords,
  elite: Skull,
  boss: Crown,
  mystery: CircleHelp,
  camp: TentTree,
  treasure: Gift,
};
const rewardIcons: Record<string, typeof Leaf> = {
  fang: Sword,
  core: HeartPulse,
  mana: Droplet,
  eye: Eye,
  maw: Orbit,
  shell: Shield,
  risk: Zap,
  spring: Droplets,
  hunt: Crosshair,
};
const modes = ["ปกติ", "ท้าทาย", "รายวัน"];

type Panel = "guide" | "book" | "options" | "log" | "quit" | null;
export default function Game() {
  const [hero, setHero] = useState(initialHero);
  const [floor, setFloor] = useState(1);
  const [screen, setScreen] = useState<Screen>("guild");
  const [battle, setBattle] = useState<Battle | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const [rewardOptions, setRewardOptions] = useState<Reward[]>([]);
  const [rewardsLeft, setRewardsLeft] = useState(1);
  const [modifier, setModifier] = useState(MODIFIERS[0]);
  const [sound, setSound] = useState(false);
  const [best, setBest] = useState(0);
  const [selection, setSelection] = useState<Guild>("grove");
  const [veteran, setVeteran] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [daily, setDaily] = useState("");
  const seed = useRef(0);
  const [record, setRecord] = useState(0);
  const [collection, setCollection] = useState<string[]>([]);
  const [calm, setCalm] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const random = () => {
    if (!daily) return (crypto.getRandomValues(new Uint32Array(1))[0] ?? 0) / 4294967296;
    seed.current = nextSeed(seed.current);
    return seed.current / 4294967296;
  };
  const [alternate, setAlternate] = useState(false);
  const [feedback, setFeedback] = useState<{
    turn: number;
    damage: number;
    action: string;
    taken: number;
  } | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const guideDialog = useRef<HTMLDialogElement | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const playingTurn = useRef(false);

  useEffect(() => {
    let alive = true;
    queueMicrotask(() => {
      if (!alive) return;
      try {
        setRecord(Number(localStorage.getItem("slime-" + dateKey())) || 0);
        setSound(localStorage.getItem("slime-audio") === "1");
        setCalm(
          localStorage.getItem("slime-calm") === "1" ||
            (!localStorage.getItem("slime-calm") && matchMedia("(prefers-reduced-motion: reduce)").matches),
        );
        const book = JSON.parse(localStorage.getItem("slime-book") || "[]");
        if (Array.isArray(book)) setCollection(book);
      } catch {}
      try {
        setBest(Number(localStorage.getItem("slime-best")) || 0);
      } catch {}
      try {
        const saved = readRun(localStorage.getItem(saveKey));
        if (saved) {
          const guild = saved.hero?.guild;
          const options = saved.rewards.flatMap((id) => REWARDS.filter((reward) => reward.id === id));
          const rule = MODIFIERS.find((entry) => entry.id === saved.modifier);
          if (guild && rule && (saved.screen !== "reward" || options.length)) {
            setDaily(saved.daily || "");
            seed.current = saved.seed || 0;
            if (saved.daily) setRecord(Number(localStorage.getItem("slime-" + saved.daily)) || 0);
            setCollection((old) => Array.from(new Set([...old, ...saved.hero.essences])));
            setHero(saved.hero);
            setFloor(saved.floor);
            setBattle(saved.battle);
            setScreen(saved.screen);
            setSelection(guild);
            setVeteran(Boolean(saved.hero.veteran));
            setLog(saved.log);
            setRewardOptions(options);
            setRewardsLeft(saved.rewardsLeft);
            setModifier(rule);
            setAlternate(saved.alternate);
          }
        }
      } catch {}
      setLoaded(true);
    });
    return () => {
      alive = false;
      clearTimeout(timer.current);
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("slime-audio", sound ? "1" : "0");
      localStorage.setItem("slime-calm", calm ? "1" : "0");
      localStorage.setItem("slime-book", JSON.stringify(collection));
    } catch {}
  }, [loaded, sound, calm, collection]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  useEffect(() => {
    if (!loaded) return;
    let failed = false;
    try {
      if (screen === "guild" || screen === "gameover" || screen === "victory")
        localStorage.removeItem(saveKey);
      else {
        const data: RunSave = {
          daily,
          seed: seed.current,
          hero,
          floor,
          screen,
          battle,
          log,
          rewards: rewardOptions.map((r) => r.id),
          rewardsLeft,
          modifier: modifier.id,
          alternate,
        };
        localStorage.setItem(saveKey, JSON.stringify(data));
      }
    } catch {
      failed = true;
    }
    queueMicrotask(() => setSaveFailed(failed));
  }, [loaded, hero, floor, screen, battle, log, rewardOptions, rewardsLeft, modifier, alternate, daily]);

  const panelOpen = !!panel;
  useEffect(() => (panelOpen ? openDialog(guideDialog.current) : undefined), [panelOpen]);

  function beep(tone: number, force = false) {
    if (!sound && !force) return;
    try {
      const Audio =
        window.AudioContext ||
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Audio) return;
      const ctx = (audio.current ??= new Audio());
      if (ctx.state === "suspended") void ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(tone, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(tone * 1.55, ctx.currentTime + 0.11);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {}
  }

  function advance() {
    setBattle(null);
    setFloor(floor + 1);
    setScreen(floor === 3 && !hero.mastery ? "mastery" : "route");
  }

  function openRewards(count: number) {
    if (daily) seed.current = dailySeed(daily, floor + 10);
    setRewardsLeft(count);
    setRewardOptions(rewardChoices(random));
    setScreen("reward");
  }

  function chooseRoute(node: RouteNode) {
    setFeedback(null);
    setLog([]);
    if (node.kind === "battle" || node.kind === "elite" || node.kind === "boss") {
      if (daily) seed.current = dailySeed(daily, floor);
      const next = createBattle(hero, floor, node.kind, modifier.id, random());
      setBattle(next);
      setLog([`${next.enemy.icon} ${next.enemy.name} ขวางทาง!`]);
      setScreen("battle");
      beep(150);
    } else if (node.kind === "treasure") openRewards(1);
    else setScreen(node.kind === "camp" ? "camp" : "event");
  }

  function finishRun(outcome: "gameover" | "victory", score: number) {
    const next = Math.max(best, score + (outcome === "victory" ? 1000 : 0));
    setBest(next);
    if (daily) {
      const today = Math.max(record, score + (outcome === "victory" ? 1000 : 0));
      setRecord(today);
      try {
        localStorage.setItem("slime-" + daily, String(today));
      } catch {}
    }
    try {
      localStorage.setItem("slime-best", String(next));
    } catch {}
    setScreen(outcome);
  }

  function play(action: SkillId | "devour" | "signature") {
    if (playingTurn.current || !battle || screen !== "battle") return;
    const oldSeed = seed.current;
    const result = resolveTurn(hero, battle, action, random());
    if (!result) seed.current = oldSeed;
    if (!result) return;
    playingTurn.current = true;
    setWaiting(true);
    setFeedback({
      action,
      taken: Math.max(0, hero.hp - result.hero.hp),
      turn: battle.turn,
      damage: Math.max(0, battle.hp - result.battle.hp),
    });
    const tones = { slam: 230, guard: 320, flame: 355, bite: 155, devour: 110, signature: 495 };
    beep(tones[action]);
    timer.current = setTimeout(
      () => {
        playingTurn.current = false;
        setWaiting(false);
        if (action === "devour") setCollection((old) => Array.from(new Set([...old, battle.enemy.essence])));
        setHero(result.hero);
        setBattle(result.battle);
        setLog((previous) => [...previous, ...result.log].slice(-20));
        if (result.outcome === "loss") finishRun("gameover", result.hero.score);
        if (result.outcome === "win") {
          if (battle.enemy.boss) finishRun("victory", result.hero.score);
          else openRewards(battle.elite ? 2 : 1);
          beep(680);
        }
      },
      calm ? 60 : 520,
    );
  }

  function takeReward(reward: Reward) {
    setHero(reward.apply(hero));
    beep(420);
    if (rewardsLeft === 1) advance();
    else {
      setRewardsLeft(rewardsLeft - 1);
      setRewardOptions(rewardChoices(random, reward.id));
    }
  }

  function eventChoice(type: "eat" | "touch" | "leave") {
    if (type === "eat") {
      if (hero.hp <= 12) return;
      setHero({ ...hero, maxHp: hero.maxHp + 8, hp: hero.hp - 12, attack: hero.attack + 3 });
    } else if (type === "touch") {
      setHero({ ...hero, mp: hero.maxMp + 2, maxMp: hero.maxMp + 2, crit: hero.crit + 0.05 });
    } else setHero({ ...hero, hp: healHero(hero, 8, modifier.id) });
    advance();
  }

  function campChoice(rest: boolean) {
    setHero(
      rest
        ? { ...hero, hp: healHero(hero, Math.ceil(hero.maxHp * 0.34), modifier.id), mp: hero.maxMp }
        : { ...hero, attack: hero.attack + 2, hp: healHero(hero, 8, modifier.id) },
    );
    advance();
  }

  function startRun() {
    setFeedback(null);
    const chosen = { ...initialHero(), guild: selection, veteran };
    if (daily) {
      const day = dateKey();
      setDaily(day);
      seed.current = dailySeed(day);
      try {
        setRecord(Number(localStorage.getItem("slime-" + day)) || 0);
      } catch {}
    }
    const rule = MODIFIERS[Math.floor(random() * MODIFIERS.length)];
    const encounter = createBattle(chosen, 1, "battle", rule.id, random());
    setAlternate(random() < 0.5);
    setModifier(rule);
    setFloor(1);
    setHero(chosen);
    setBattle(encounter);
    setLog([`${encounter.enemy.name} ขวางทาง!`]);
    setRewardsLeft(1);
    setRewardOptions([]);
    setScreen("battle");
    beep(360);
  }

  function restart() {
    setHero(initialHero());
    setFloor(1);
    setBattle(null);
    setPanel(null);
    setFeedback(null);
    setDaily("");
    setVeteran(false);
    try {
      setRecord(Number(localStorage.getItem("slime-" + dateKey())) || 0);
    } catch {}
    setScreen("guild");
    setLog([]);
  }

  const restoredHp = (amount: number) => healHero(hero, amount, modifier.id) - hero.hp;
  const hpPct = (hero.hp / hero.maxHp) * 100;
  const combo = screen === "battle" ? (battle?.combo ?? 0) : 0;
  const move = battle && enemyMove(battle);
  const limit = battle ? devourLimit(hero, battle) : 0;
  const canDevour = Boolean(battle && battle.hp > 0 && battle.hp <= limit);
  const lobby = screen === "guild",
    ended = screen === "victory" || screen === "gameover",
    fighting = screen === "battle";
  const id = hero.guild || selection,
    guild = GUILDS[id],
    Sigil = sigils[id];
  const mode = daily ? 2 : veteran ? 1 : 0;
  const zone = floor < 4 ? 1 : floor < 7 ? 2 : 3;
  const avatar = "/art/avatar" + guildIds.indexOf(id) + ".webp";
  const foe = fighting && battle ? enemiesArt[battle.enemy.name] : undefined;
  const sigLock = battle ? signatureStatus(hero, battle) : "";
  const Effect = { mana: Droplet, moon: Moon, blood: Heart, rain: CloudRain }[modifier.id];
  const collectionCount = ENEMIES.filter((e) => collection.includes(e.essence)).length;
  const title = (label: string) => (
    <h1 className="title">
      <i />
      {label}
      <i />
    </h1>
  );
  const traits = (
    <div className="traits">
      {hero.essences.map((e) => (
        <p key={e}>
          <b>{e}</b> · {ESSENCES[e]}
        </p>
      ))}
    </div>
  );
  const changeAudio = () => {
    if (!sound) beep(410, true);
    setSound(!sound);
  };
  const dailyLabel = daily && (
    <small>
      ด่านรายวัน {daily} · สถิติ {record.toLocaleString()}
    </small>
  );
  const actionHint = canDevour
    ? "กลืนกินตอนนี้เพื่อฟื้น HP และรับแก่นศัตรู"
    : move?.intent === "ชาร์จ"
      ? "ตั้งเกราะเจลเพื่อกันชาร์จและรับ 2 คอมโบ"
      : combo === 3 && hero.mp >= 6
        ? "คอมโบเต็มแล้ว ใช้เขี้ยวรัตติกาลทำดาเมจสูงสุด"
        : id === "ember" && !sigLock && battle?.burn
          ? "ใช้ระเบิดแก่นไฟเพื่อจุดระเบิดทันที"
          : id === "prism" && !sigLock && battle && battle.stored >= 6
            ? "ใช้สะท้อนผลึกเพื่อโจมตีสวนกลับ"
            : "ใช้กระแทกเมือกหรือเปลวกลืนกินเพื่อสะสมคอมโบ";
  const details = (
    <div className="skill-info">
      <div className="medal">
        <Sigil />
      </div>
      <div>
        <h3>
          {guild.skill} <span>{guild.cost} MP</span>
        </h3>
        <p>{flavor[id][2]}</p>
      </div>
    </div>
  );
  return (
    <main
      className={["game", id, lobby ? "lobby" : "run", screen, calm ? "calm" : "", "zone" + zone].join(" ")}
    >
      <div className="world">
        <div className="dust" aria-hidden>
          {Array.from({ length: 26 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 98) + "%",
                top: ((i * 29) % 92) + 6 + "%",
                animationDelay: -i * 1.7 + "s",
                animationDuration: 6 + (i % 6) + "s",
              }}
            />
          ))}
        </div>
        <Stage
          id={id}
          avatar={avatar}
          enemy={foe}
          action={fighting ? feedback?.action : undefined}
          turn={feedback?.turn}
          calm={calm}
        />
        {lobby && (
          <>
            <div className="rotate">
              <Rotate3d /> ลากเพื่อหมุน
            </div>
            <button className="special" onClick={() => setPanel("guide")}>
              {details}
              <CircleHelp />
            </button>
          </>
        )}
        {!lobby && (
          <>
            {fighting && battle && move && (
              <>
                <div className="opponent">
                  <h3>
                    {battle.enemy.name}{" "}
                    <small>
                      {battle.enraged ? "คลุ้มคลั่ง" : battle.elite ? "ชั้นยอด" : battle.enemy.element}
                    </small>
                    <b>
                      {battle.hp} / {battle.enemy.hp}
                    </b>
                  </h3>
                  <div className="bar red">
                    <i style={{ width: (battle.hp / battle.enemy.hp) * 100 + "%" }} />
                    <em style={{ left: (limit / battle.enemy.hp) * 100 + "%" }} />
                  </div>
                  <div className="intent">
                    <Swords /> {move.intent}{" "}
                    {move.damage
                      ? move.damage + " ดาเมจ"
                      : move.intent === "ตั้งรับ"
                        ? move.shield + " เกราะ"
                        : move.heal + " HP"}
                    {!!battle.shield && <span>เกราะ {battle.shield}</span>}
                    {!!battle.burn && <span>เผา {battle.burn} ตา</span>}
                    {!!battle.mark && <span>รอยล่า {battle.mark} ตา</span>}
                  </div>
                </div>
                {feedback && (
                  <div className="hit" key={feedback.turn}>
                    {feedback.damage > 0 && <b>−{feedback.damage}</b>}
                    {feedback.taken > 0 && <b>−{feedback.taken}</b>}
                    {feedback.action === "guard" && <Shield />}
                  </div>
                )}
              </>
            )}
            <button className="stats" onClick={() => setPanel("guide")}>
              <img src={avatar} alt="" />
              <div>
                <h3>
                  {guild.name} <small>{hero.mastery ? guild[hero.mastery][0] : flavor[id][0]}</small>
                </h3>
                <div className="meter">
                  <Heart />{" "}
                  <div className="bar">
                    <i style={{ width: hpPct + "%" }} />
                  </div>
                  <b>
                    {hero.hp} / {hero.maxHp}
                  </b>
                </div>
                <div className="meter">
                  <Droplet />{" "}
                  <div className="bar blue">
                    <i style={{ width: (hero.mp / hero.maxMp) * 100 + "%" }} />
                  </div>
                  <b>
                    {hero.mp} / {hero.maxMp}
                  </b>
                </div>
              </div>
              <CircleHelp />
            </button>
          </>
        )}
      </div>
      <header>
        <img className="logo" src="/art/brand.webp" alt="Slime Eater" />
        <div className="tools">
          <Link href="/" className="return6">
            V6
          </Link>
          <span className="score">
            <Trophy />
            <span>{lobby ? "สถิติสูงสุด" : "คะแนน"}</span>
            <b>{(lobby ? best : hero.score + (screen === "victory" ? 1000 : 0)).toLocaleString()}</b>
          </span>
          <button onClick={() => setPanel("book")} title="สารานุกรมแก่นศัตรู" aria-label="สารานุกรมแก่นศัตรู">
            <BookOpen />
          </button>
          <button onClick={() => setPanel("guide")} title="วิธีเล่น" aria-label="วิธีเล่น">
            <CircleHelp />
          </button>
          <button
            onClick={changeAudio}
            title={sound ? "ปิดเสียง" : "เปิดเสียง"}
            aria-label="เปิดหรือปิดเสียง"
            aria-pressed={sound}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button onClick={() => setPanel("options")} aria-label="ตั้งค่า" title="ตั้งค่า">
            <Settings />
          </button>
        </div>
      </header>
      <section className="menu" key={screen}>
        {lobby ? (
          <>
            {title("เลือกกิลด์ของคุณ")}
            <p className="intro">กลืนกินศัตรู วิวัฒนาการ และพิชิตไฮดราที่ชั้น 8</p>
            <div className="roster">
              {guildIds.map((g, i) => {
                const Icon = sigils[g];
                return (
                  <button
                    key={g}
                    aria-pressed={g === id}
                    className={"guild-card " + g}
                    onClick={() => {
                      setSelection(g);
                      beep(315 + i * 80);
                    }}
                  >
                    <img src={"/art/avatar" + i + ".webp"} alt="" />
                    <div>
                      <h2>
                        <Icon />
                        {GUILDS[g].name}
                      </h2>
                      <p>{flavor[g][1]}</p>
                    </div>
                    <i>{g === id && <Check strokeWidth={4} />}</i>
                  </button>
                );
              })}
            </div>
            <div className="difficulty">
              <b>โหมดเกม</b>
              <div>
                {modes.map((m, i) => {
                  const Icon = [Swords, Skull, CalendarDays][i];
                  return (
                    <button
                      key={i}
                      aria-pressed={mode === i}
                      onClick={() => {
                        setVeteran(i === 1);
                        setDaily(i === 2 ? dateKey() : "");
                        beep(360);
                      }}
                    >
                      <Icon />
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
            {mode !== 0 && (
              <p className="mode-note">
                {daily
                  ? "เส้นทางประจำวัน เปลี่ยนทุกเที่ยงคืนเวลาไทย · สถิติ " + record
                  : "ศัตรู HP +18% โจมตี +15% · คะแนนต่อสู้ +25%"}
              </p>
            )}
            <button className="primary" disabled={!loaded} onClick={startRun}>
              <Swords strokeWidth={2.5} />
              เริ่มผจญภัย
            </button>
          </>
        ) : (
          <>
            {!ended && (
              <div className="progress">
                <div>
                  <strong>ชั้น {floor} / 8</strong> {["", "ป่ารุ่งอรุณ", "ถ้ำผลึก", "บัลลังก์ไฮดรา"][zone]}
                  <small>{modes[mode]}</small>
                </div>
                <div className="track">
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} className={i < floor ? "lit" : ""} />
                  ))}
                </div>
                <p>
                  <Effect /> <b>{modifier.name}</b>{" "}
                  {modifier.id === "moon" && battle
                    ? "ท่า" + moonElement(battle.turn) + " แรงขึ้น 25%"
                    : modifier.text}
                </p>
              </div>
            )}
            {fighting && battle && move && (
              <>
                <div className="turn">
                  <b>เทิร์น {battle.turn}</b>
                  <span>
                    <Shield /> {battle.heroShield}
                  </span>
                  <span>
                    คอมโบ{" "}
                    {[1, 2, 3].map((i) => (
                      <i key={i} className={combo >= i ? "on" : ""} />
                    ))}
                  </span>
                  <button onClick={() => setPanel("log")} aria-label="บันทึกการต่อสู้">
                    <ScrollText />
                  </button>
                </div>
                <p className="tip" role="status">
                  <Sparkles /> {actionHint}
                </p>
                <div className="skills">
                  {SKILLS.map((skill, i) => {
                    const Icon = [Droplets, Flame, Shield, Orbit][i];
                    const counter = skill.id === "guard" && move.intent === "ชาร์จ";
                    const info =
                      skill.id === "guard"
                        ? "เกราะ " +
                          (counter ? Math.ceil(move.damage * 0.85) : 9) +
                          (counter ? " · คอมโบ +2" : " · กันชาร์จ 85%")
                        : attackPower(hero, battle, skill) +
                          " ดาเมจ · " +
                          (i === 0
                            ? "MP +" + (hero.essences.includes("ประจุเกินขีด") ? 5 : 3)
                            : i === 1
                              ? "เผา 2 ตา"
                              : "ใช้คอมโบ");
                    return (
                      <button
                        key={i}
                        className={skill.id + (counter ? " ready" : "")}
                        disabled={hero.mp < skill.cost || waiting}
                        onClick={() => play(skill.id)}
                      >
                        <Icon />
                        <div>
                          <b>{skill.name}</b>
                          <small>{info}</small>
                        </div>
                        <em>{skill.cost ? skill.cost + " MP" : "ฟรี"}</em>
                      </button>
                    );
                  })}
                </div>
                <button
                  className="signature"
                  disabled={!!sigLock || waiting}
                  onClick={() => play("signature")}
                >
                  <Sigil />
                  <div>
                    <b>{guild.skill}</b>
                    <small>
                      {sigLock ||
                        signatureDamage(hero, battle) +
                          " ดาเมจทะลุเกราะ · " +
                          (id === "grove" ? "รอยล่า 2 เทิร์น" : id === "ember" ? "ใช้ไฟทั้งหมด" : "สวนกลับ")}
                      {id === "prism" && " · ผลึก " + battle.stored + "/16"}
                    </small>
                  </div>
                  <em>{guild.cost} MP</em>
                </button>
                <button
                  className={"devour" + (canDevour ? " ready" : "")}
                  disabled={!canDevour || waiting}
                  onClick={() => play("devour")}
                >
                  <Orbit />
                  <div>
                    <b>กลืนกิน</b>
                    <small>
                      {canDevour
                        ? "ฟื้น " + restoredHp(10) + " HP และรับ"
                        : "เมื่อศัตรูเหลือไม่เกิน " + limit + " HP · รับ"}
                      {battle.enemy.essence}
                    </small>
                  </div>
                </button>
                <button className="log-line" onClick={() => setPanel("log")}>
                  <ScrollText />
                  <span>{log[log.length - 1]}</span>
                </button>
              </>
            )}
            {screen === "route" && (
              <>
                {title("เลือกเส้นทาง")}
                <div className="choices">
                  {routeOptions(floor, alternate).map((n) => {
                    const Icon = routeIcons[n.kind];
                    return (
                      <button key={n.kind} onClick={() => chooseRoute(n)}>
                        <Icon />
                        <div>
                          <h3>
                            {n.name} <span>{n.risk}</span>
                          </h3>
                          <p>{n.hint}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {screen === "reward" && (
              <>
                {title("เลือกวิวัฒนาการ")}
                <p className="intro">
                  {battle ? "ชนะ " + battle.enemy.name + "! " : "เปิดหีบสมบัติ "}เลือกได้อีก {rewardsLeft}{" "}
                  อย่าง
                </p>
                {log.some((e) => e.startsWith("🌀")) && (
                  <p className="tip">{log.find((e) => e.startsWith("🌀"))}</p>
                )}
                <div className="choices">
                  {rewardOptions.map((r) => {
                    const Icon = rewardIcons[r.id];
                    return (
                      <button
                        key={r.id}
                        disabled={r.id === "risk" && hero.hp <= 10}
                        onClick={() => takeReward(r)}
                      >
                        <Icon />
                        <div>
                          <h3>{r.name}</h3>
                          <p>{r.text}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {screen === "mastery" && (
              <>
                {title("เลือกสายขั้นสูง")}
                <p className="intro">เสริมท่า{guild.skill}จนจบรอบนี้</p>
                <div className="choices">
                  {(["power", "sustain"] as Mastery[]).map((b) => (
                    <button
                      key={b}
                      onClick={() => {
                        setHero({ ...hero, mastery: b });
                        setScreen("route");
                        beep(500);
                      }}
                    >
                      {b === "power" ? <Swords /> : <ShieldPlus />}
                      <div>
                        <h3>{guild[b][0]}</h3>
                        <p>{guild[b][1]}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
            {screen === "event" && (
              <>
                {title("แท่นบูชาลึกลับ")}
                <div className="choices">
                  <button disabled={hero.hp <= 12} onClick={() => eventChoice("eat")}>
                    <Heart />
                    <div>
                      <h3>กินผลึก</h3>
                      <p>เสีย 12 HP แลก HP สูงสุด +8 และโจมตี +3</p>
                    </div>
                  </button>
                  <button onClick={() => eventChoice("touch")}>
                    <Gem />
                    <div>
                      <h3>แตะอักขระ</h3>
                      <p>MP สูงสุด +2 และโอกาสคริติคอล +5%</p>
                    </div>
                  </button>
                  <button onClick={() => eventChoice("leave")}>
                    <Leaf />
                    <div>
                      <h3>เก็บหยดน้ำเมือก</h3>
                      <p>ฟื้น {restoredHp(8)} HP</p>
                    </div>
                  </button>
                </div>
              </>
            )}
            {screen === "camp" && (
              <>
                {title("บ่อน้ำเมือก")}
                <div className="choices">
                  <button onClick={() => campChoice(true)}>
                    <HeartPulse />
                    <div>
                      <h3>พักฟื้น</h3>
                      <p>ฟื้น {restoredHp(Math.ceil(hero.maxHp * 0.34))} HP และมานาเต็ม</p>
                    </div>
                  </button>
                  <button onClick={() => campChoice(false)}>
                    <Swords />
                    <div>
                      <h3>ฝึกกระแทก</h3>
                      <p>โจมตี +2 และฟื้น {restoredHp(8)} HP</p>
                    </div>
                  </button>
                </div>
              </>
            )}
            {ended && (
              <div className="result">
                {screen === "victory" ? <Crown /> : <Skull />}
                {title(screen === "victory" ? "พิชิตบัลลังก์สำเร็จ!" : "จบการผจญภัย")}
                <p>
                  ชั้น {floor} · {guild.name} · {modes[mode]}
                </p>
                <h2>{(hero.score + (screen === "victory" ? 1000 : 0)).toLocaleString()} คะแนน</h2>
                <p>สถิติสูงสุด {best.toLocaleString()}</p>
                {dailyLabel}
                {traits}
                <button className="primary" onClick={restart}>
                  กลับไปเลือกกิลด์
                </button>
              </div>
            )}
          </>
        )}
      </section>
      <footer>
        <span>
          {saveFailed
            ? "บันทึกเกมบนอุปกรณ์นี้ไม่ได้"
            : lobby
              ? ""
              : ended
                ? ""
                : "บันทึกอัตโนมัติบนอุปกรณ์นี้"}
        </span>
        <span>
          SLIME EATER RPG <b>v5.0</b>
        </span>
      </footer>
      <dialog
        ref={guideDialog}
        {...dismissDialog(() => setPanel(null))}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPanel(null);
        }}
      >
        <article>
          <button className="close" aria-label="ปิด" onClick={() => setPanel(null)}>
            <X />
          </button>
          {panel === "guide" && (
            <>
              <h2>คู่มือนักกลืนกิน</h2>
              <p>
                เลือกกิลด์แล้วเดินทาง 8 ชั้น ปราบราชินีไฮดราเพื่อรับโบนัส 1,000 คะแนน
                แต่ละรอบมีสภาพสนามที่ต่างกัน
              </p>
              <h3>โจมตีและป้องกัน</h3>
              <p>
                ดูก่อนว่าศัตรูจะทำอะไร กระแทกเมือกเพื่อฟื้น MP หรือใช้ไฟเผา ทั้งคู่เพิ่ม 1 คอมโบ ถ้าศัตรูชาร์จ
                ให้ใช้เกราะเจลกัน 85% พร้อมรับ 2 คอมโบและ 3 MP
              </p>
              <p>เขี้ยวรัตติกาลใช้คอมโบทั้งหมด ทำดาเมจเพิ่ม 6 ต่อคอมโบ หลังจบเทิร์นฟื้น 2 MP โดยอัตโนมัติ</p>
              <h3>กลืนกินเพื่อชิงแก่น</h3>
              <p>
                ลด HP ศัตรูให้ถึงขีดสีม่วงแล้วกดกลืนกินก่อนศัตรูตาย จะชนะทันที ฟื้นพลัง
                และได้ความสามารถของแก่นนั้นจนจบรอบ แก่นซ้ำไม่เพิ่มพลังอีก
              </p>
              <h3>
                {guild.skill} · {guild.cost} MP
              </h3>
              <p>{guild.hint}</p>
              <p>
                {hero.mastery
                  ? guild[hero.mastery].join(" · ")
                  : "เมื่อถึงชั้น 4 จะได้เลือกสายขั้นสูงประจำกิลด์"}
              </p>
              {!lobby && (
                <>
                  <h3>สถานะรอบนี้</h3>
                  <p>
                    โจมตี +{hero.attack} · คริติคอล {Math.round(hero.crit * 100)}% · เกราะเริ่มต้น +
                    {hero.openingShield} · เกณฑ์กลืนกิน +{hero.devour}%
                  </p>
                  {traits}
                  {dailyLabel}
                </>
              )}
            </>
          )}
          {panel === "book" && (
            <>
              <h2>
                สมุดแก่นศัตรู · {collectionCount}/{ENEMIES.length}
              </h2>
              <p>กลืนกินศัตรูเพื่อบันทึกแก่นถาวรบนอุปกรณ์นี้ พลังของแต่ละแก่นมีผลเฉพาะรอบที่กลืนกิน</p>
              {ENEMIES.map((e) => (
                <div className="entry" key={e.name}>
                  {enemiesArt[e.name] === "bee" ? (
                    <span>🐝</span>
                  ) : (
                    <img src={"/art/" + enemiesArt[e.name] + ".webp"} alt="" />
                  )}
                  <div>
                    <b>
                      {e.name} · {e.essence}
                    </b>
                    <p>{ESSENCES[e.essence]}</p>
                  </div>
                  {collection.includes(e.essence) ? (
                    <Check aria-label="พบแล้ว" />
                  ) : (
                    <CircleDot aria-label="ยังไม่พบ" />
                  )}
                </div>
              ))}
            </>
          )}
          {panel === "options" && (
            <>
              <h2>ตั้งค่าเกม</h2>
              <button className="setting" aria-pressed={sound} onClick={changeAudio}>
                เสียงเอฟเฟกต์ <b>{sound ? "เปิด" : "ปิด"}</b>
              </button>
              <button className="setting" aria-pressed={calm} onClick={() => setCalm(!calm)}>
                ลดการเคลื่อนไหว <b>{calm ? "เปิด" : "ปิด"}</b>
              </button>
              <p>เกมบันทึกรอบปัจจุบันและสถิติอัตโนมัติในเบราว์เซอร์นี้</p>
              {!lobby && !ended && (
                <button className="abandon" disabled={waiting} onClick={() => setPanel("quit")}>
                  จบรอบนี้
                </button>
              )}
            </>
          )}
          {panel === "quit" && (
            <>
              <h2>จบรอบนี้หรือไม่?</h2>
              <p>คุณจะเก็บคะแนนไว้ได้ แต่จะกลับมาเล่นรอบนี้ต่อไม่ได้</p>
              <button
                className="abandon"
                onClick={() => {
                  finishRun("gameover", hero.score);
                  setPanel(null);
                }}
              >
                ยืนยันจบรอบ
              </button>
            </>
          )}
          {panel === "log" && (
            <>
              <h2>บันทึกการต่อสู้</h2>
              {battle && (
                <p>
                  {battle.enemy.title} · {battle.enemy.essence} · {ESSENCES[battle.enemy.essence]}
                </p>
              )}
              {log.map((l, i) => (
                <p key={i}>{l}</p>
              ))}
            </>
          )}
          <button className="primary" onClick={() => setPanel(null)}>
            กลับเข้าเกม
          </button>
        </article>
      </dialog>
    </main>
  );
}

// Run the smoke set with node scripts/balance.mjs, or all 132 ordered builds
// with FULL_MATRIX=1 node scripts/balance.mjs. PORTABLE=1 allows portable services.
import * as Q from "../app/quest.ts";

function smartPrepare(r) {
  const p = r.primary;
  const v = r.v;
  if (v.used) return;
  if (process.env.FIELD) {
    const heavy = r.enemies.some((x) => Q.intent(r, x).type === 1);
    if (p === 0 && heavy && v.heat >= 75) return Q.prepare(r, 0);
    if (p === 8) v.order = heavy && r.pet > 1 ? 1 : 0;
    if (
      Q.fieldAction(r) &&
      (((p === 1 || p === 3) && heavy) ||
        (p === 7 && r.hp < r.max * 0.55) ||
        (p === 9 && v.copies.length === 3))
    )
      return Q.useField(r);
  }
  if (p === 0) {
    if (v.heat >= 75 && Q.canPrepare(r, 1)) Q.prepare(r, 1);
    else if (v.heat >= 75 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
  } else if (p === 1) {
    if (v.ice >= 4 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
    else if (v.ice >= 2 && Q.intent(r, r.enemies[r.target]).type === 1 && Q.canPrepare(r, 1)) Q.prepare(r, 1);
  } else if (p === 2) {
    if (v.ap >= 4 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
  } else if (p === 3) {
    if (r.mp >= 6) {
      Q.choose(r, -1);
      Q.choose(r, 0);
      Q.choose(r, r.enemies[r.target].venom >= 12 ? 2 : 0);
      if (Q.canPrepare(r, 0)) Q.prepare(r, 0);
    }
  } else if (p === 4) {
    if (v.blood >= 15 && r.hp < r.max * 0.65 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
    else if (v.blood >= 20 && Q.canPrepare(r, 2)) Q.prepare(r, 2);
  } else if (p === 5) {
    if (r.damage >= 25 && Q.canPrepare(r, 3)) Q.prepare(r, 3);
    else {
      const mt = Q.intent(r, r.enemies[r.target]).type;
      const idx = mt === 0 ? 0 : mt === 1 ? 1 : 2;
      if (Q.canPrepare(r, idx)) Q.prepare(r, idx);
    }
  } else if (p === 6) {
    if (Q.canPrepare(r, 2)) Q.prepare(r, 2);
    else if (r.hp < r.max * 0.55 && Q.canPrepare(r, 1)) Q.prepare(r, 1);
    else if (v.rage >= 60 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
  } else if (p === 7) {
    if (Q.canPrepare(r, 1)) Q.prepare(r, 1);
    else if (v.garden.length >= 2 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
  } else if (p === 8) {
    if (Q.canPrepare(r, 1)) Q.prepare(r, 1);
  } else if (p === 9) {
    if (v.copies.length >= 3 && Q.canPrepare(r, 0)) Q.prepare(r, 0);
    else if (v.hidden && Q.canPrepare(r, 2)) Q.prepare(r, 2);
  } else if (p === 10) {
    if (r.mp >= 8) {
      Q.choose(r, -1);
      const code = r.hp < r.max * 0.6 ? "444" : r.enemies.length > 1 ? "333" : "000";
      for (const ch of code) Q.choose(r, +ch);
      if (Q.canPrepare(r, 0)) Q.prepare(r, 0);
    }
  } else if (p === 11) {
    if (Q.canPrepare(r, 0)) Q.prepare(r, 0);
  }
}

function simulateRun(mode, primary, targetSecondary, seed, ascension = 0, allowFusion = true) {
  const r = Q.start(
    mode,
    Q.profile(),
    primary,
    seed,
    "2026-12-22",
    ascension,
    -1,
    0,
    process.env.BRANCHES42 ? seed % 3 : 0,
  );
  let fusionsCast = 0;
  let totalFights = 0;
  let totalTurns = 0;
  let bossTurns = 0;
  let bossFights = 0;
  let inFight = false;
  const recipes = Q.feastRecipes.map(() => 0);
  const activated = Q.feastRecipes.map(() => 0);

  for (let steps = 0; steps < 4000 && !["clear", "loss"].includes(r.screen); steps++) {
    if (r.screen === "battle") {
      if (!inFight) {
        inFight = true;
        totalFights++;
        if (r.v.mixActive >= 0) activated[r.v.mixActive]++;
        if (r.room === "boss") bossFights++;
      }
      const rootIdx = r.enemies.findIndex((x) => x.id === 3 && r.enemies.some((b) => b.id === 5));
      if (rootIdx >= 0) r.target = rootIdx;
      if (process.env.FIELD) {
        const objective = r.enemies.findIndex((x) => x.role === "vent" || x.role === "regen");
        if (objective >= 0) r.target = objective;
      }
      const foe = r.enemies[r.target];
      if (!foe) break;
      if (Q.canEat(r, foe)) {
        Q.eat(r);
        continue;
      }
      if (allowFusion && Q.canCastFusion(r)) {
        Q.castFusion(r);
        fusionsCast++;
        continue;
      }
      smartPrepare(r);
      // Same priority as the original bot, without allocating and sorting a hand every turn.
      let action = -1;
      if (r.charge >= 100 && !Q.skill(r, -3).reason) action = -3;
      else {
        const intents = r.enemies.map((x) => Q.intent(r, x));
        const charge =
          intents.some((x) => x.type === 1) && intents.reduce((n, x) => n + x.amount, 0) > r.guard + 8;
        const dodge = intents[r.target].type === 7;
        if (charge) action = r.skills.find((s) => s % 4 === 2 && !Q.skill(r, s).reason) ?? -2;
        else if (dodge)
          action =
            r.skills.find((s) => {
              const k = Q.skill(r, s);
              return k.all && !k.reason;
            }) ?? -1;
        else {
          let best = -1;
          for (const id of [...r.skills, -1]) {
            if (id % 4 === 2) continue;
            const k = Q.skill(r, id);
            if (!k.reason && k.damage > best) {
              action = id;
              best = k.damage;
            }
          }
        }
      }
      const prevTurn = r.turn;
      Q.act(r, action);
      if (r.turn > prevTurn || r.screen !== "battle") {
        totalTurns++;
        if (r.room === "boss") bossTurns++;
      }
    } else {
      inFight = false;
      if (r.screen === "reward") {
        if (r.v.feast?.recipe !== undefined) recipes[r.v.feast.recipe]++;
        const choice =
          r.hp < r.max * 0.62 ? 0 : Q.specialLoot(r) ? 2 : r.rank[r.primary] < 6 || r.floor % 2 === 0 ? 1 : 2;
        Q.reward(r, choice);
      } else if (r.screen === "relic") {
        Q.takeItem(r, r.options[0]);
      } else if (r.screen === "shop") {
        for (const id of [...r.options]) {
          if (r.gold >= Q.price(r, id)) Q.buy(r, id);
        }
        if (r.gold >= 30 && r.hp < r.max * 0.7) {
          r.gold -= 30;
          r.hp = Math.min(r.max, r.hp + 40);
        }
        Q.advance(r);
      } else if (r.screen === "event") {
        if (r.room === "shrine") {
          const sec = Q.secondary(r);
          if (sec < 0 && targetSecondary >= 0) {
            const choices = Q.starters.filter((t) => t !== r.primary);
            const idx = choices.indexOf(targetSecondary);
            Q.event(r, idx >= 0 ? idx : choices.length);
          } else {
            Q.event(r, 0);
          }
        } else if (r.room === "camp") {
          Q.event(r, r.hp < r.max * 0.72 ? 0 : 1);
        } else {
          Q.event(r, 0);
        }
      } else if (r.screen === "map") {
        if (process.env.PORTABLE) {
          if (r.hp < r.max * 0.55) Q.service(r, "heal");
          else if (r.gold >= 250 && !r.v.insuranceUsed && !r.v.insured) Q.service(r, "life");
          else if (r.gold >= 120) {
            const skill = r.skills.find((s) => Q.canUpgradeSkill(r, s));
            if (skill !== undefined) Q.service(r, "skill", skill);
            else {
              const organ = r.v.body.find((i) => r.v.dna[i] < 4);
              if (organ !== undefined) Q.service(r, "dna", organ);
            }
          }
        }
        if (!process.env.NO_MASTERY) for (const node of [0, 2, 4, 5, 1]) Q.master(r, node);
        if (r.v.blessings.length) Q.evolveBuild(r, Q.milestones(r)[0]);
        if (r.v.altar && targetSecondary >= 0 && Q.secondary(r) < 0) Q.bossAltar(r, targetSecondary);
        if (r.v.pending.length) {
          const s = r.v.pending[0];
          const k = s % 4;
          // Prefer keeping primary path skills or strong AoE/Finisher
          Q.learn(r, Math.floor(s / 4) === r.primary ? k : -1);
        }
        const paths = Q.routes(r);
        const pick =
          (Q.secondary(r) < 0 && targetSecondary >= 0 && paths.find((n) => n.kind === "shrine")) ||
          (r.hp < r.max * 0.65 && paths.find((n) => n.kind === "camp")) ||
          (r.gold >= 90 && paths.find((n) => n.kind === "shop")) ||
          (r.hp > r.max * 0.78 && paths.find((n) => n.kind === "elite")) ||
          paths.find((n) => n.lane === 1) ||
          paths[0];
        Q.enter(r, pick);
      } else if (r.screen === "oath") {
        r.oath = 1;
        r.screen = "map";
      }
    }
  }
  return {
    end: r.screen,
    secondary: Q.secondary(r),
    won: r.screen === "clear",
    floor: r.floor,
    score: r.score,
    fusionsCast,
    recipes,
    activated,
    avgTurns: totalFights ? totalTurns / totalFights : 0,
    avgBossTurns: bossFights ? bossTurns / bossFights : 0,
    hpPct: Math.round((r.hp / r.max) * 100),
  };
}

const SEEDS = process.env.EVAL42
  ? Array.from({ length: 32 }, (_, i) => 5310029 + 104729 * i)
  : process.env.TUNE42
    ? [4243, 5981, 8543, 9521, 10883, 17623, 20543, 27832]
    : [101, 202, 303, 404, 505, 606, 707, 808];

function runBatch(label, mode, pairs, ascension = 0, allowFusion = true) {
  if (process.env.PATH42 !== undefined) pairs = pairs.filter(([p]) => p === Number(process.env.PATH42));
  if (process.env.SHARD42) {
    const [index, count] = process.env.SHARD42.split("/").map(Number);
    pairs = pairs.filter((_, i) => i % count === index);
  }
  let wins = 0;
  let total = 0;
  const rows = [];
  for (const [p, s, tag] of pairs) {
    const res = SEEDS.map((baseSeed) => {
      const seed = process.env.EVAL42 && mode === 0 && ascension === 0 ? baseSeed + 11223348 : baseSeed;
      const result = simulateRun(mode, p, s, seed, ascension, allowFusion);
      if (!["clear", "loss"].includes(result.end) || (result.secondary >= 0 && result.secondary !== s))
        throw new Error("Unexpected run state " + JSON.stringify({ mode, p, s, seed, result }));
      if (process.env.JSONL)
        console.log(
          JSON.stringify({
            mode,
            p,
            s,
            branch: process.env.BRANCHES42 ? seed % 3 : 0,
            seed,
            asc: ascension,
            fusion: allowFusion,
            portable: !!process.env.PORTABLE,
            ...result,
          }),
        );
      return result;
    });
    const w = res.filter((x) => x.won).length;
    wins += w;
    total += res.length;
    const winRate = Math.round((w / res.length) * 100);
    const avgFloor = (res.reduce((a, b) => a + b.floor, 0) / res.length).toFixed(1);
    const avgTurns = (res.reduce((a, b) => a + b.avgTurns, 0) / res.length).toFixed(1);
    const avgBoss = (res.reduce((a, b) => a + b.avgBossTurns, 0) / res.length).toFixed(1);
    const avgFus = (res.reduce((a, b) => a + b.fusionsCast, 0) / res.length).toFixed(1);
    const avgMix = (res.reduce((a, b) => a + b.recipes.reduce((n, x) => n + x, 0), 0) / res.length).toFixed(
      2,
    );
    rows.push({ tag, winRate, avgFloor, avgTurns, avgBoss, avgFus, avgMix });
  }
  const overall = ((wins / total) * 100).toFixed(1);
  console.error(`\n=== ${label} | OVERALL: ${wins}/${total} (${overall}%) ===`);
  if (process.env.VERBOSE && !process.env.JSONL) console.table(rows);
  return { wins, total, overall: Number(overall), rows };
}

const duoPairs = Q.synergies.map(([a, b, name]) => [a, b, `★ ${name} (${Q.titles[a]}+${Q.titles[b]})`]);
const nonStarPairs = Array.from({ length: 12 }, (_, p) => {
  const sec = Q.starters.find(
    (t) => t !== p && !Q.synergies.some(([a, b]) => (a === p && b === t) || (a === t && b === p)),
  );
  return [p, sec, `${Q.titles[p]} + ผสาน${Q.titles[sec]}`];
});
const allPairs = process.env.FULL_MATRIX
  ? Q.titles.flatMap((name, p) =>
      Q.titles.flatMap((other, s) => (p === s ? [] : [[p, s, name + " + " + other]])),
    )
  : [...duoPairs, ...nonStarPairs];

if (!process.env.HARD_ONLY) {
  runBatch("ADVENTURE (Mode 0, Asc 0) — WITH FUSION", 0, allPairs, 0, true);
  runBatch("ADVENTURE (Mode 0, Asc 0) — NO FUSION", 0, allPairs, 0, false);
}
if (!process.env.ADVENTURE_ONLY) {
  if (!process.env.HARD_ONLY) {
    runBatch("NIGHTMARE (Mode 5, Asc 0) — WITH FUSION", 5, allPairs, 0, true);
    runBatch("NIGHTMARE (Mode 5, Asc 0) — NO FUSION", 5, allPairs, 0, false);
  }
  runBatch("ASCENSION Lv.5 (Mode 0, Asc 5) — WITH FUSION", 0, allPairs, 5, true);
  if (process.env.FULL_MATRIX) runBatch("ASCENSION Lv.5 (Mode 0, Asc 5) — NO FUSION", 0, allPairs, 5, false);
}

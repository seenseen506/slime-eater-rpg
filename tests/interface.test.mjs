import { after, test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import fs from "node:fs";
import ts from "typescript";
import React from "react";
import { profile, organFor, organs, start, eat, reward, enter, routes } from "../app/quest.ts";
import { create, act } from "react-test-renderer";

const hooks = registerHooks({
  resolve(name, ctx, next) {
    if ((ctx.parentURL?.endsWith(".tsx") || ctx.parentURL?.endsWith("/journal.ts")) && name.startsWith("./")) {
      return next(name + (name === "./theatre" || name === "./academy" || name === "./mechanic" || name === "./legacy" ? ".tsx" : ".ts"), ctx);
    }
    return next(name, ctx);
  },
  load(url, context, next) {
    if (!url.endsWith(".tsx")) return next(url, context);
    const source = ts.transpileModule(fs.readFileSync(new URL(url), "utf8"), {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
      },
    }).outputText;
    return { source, format: "module", shortCircuit: true };
  },
});
after(() => hooks.deregister());
const { default: Page } = await import("../app/page.tsx");

const { default: Console, PathDetail, BuildChooser42, Prep42 } = await import("../app/mechanic.tsx");
const Rule = await import("../app/quest.ts");
const Journal = await import("../app/journal.ts");
const {dispose:release} = await import("../app/theatre.tsx");
const {form:avatar} = await import("../app/forms.ts");
const { ResearchLab, LegacyPanel } = await import("../app/legacy.tsx");

test("V38.1 · mastery, learned keystones and research stars render without symbol fonts", async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const p = profile();
  const props = { p, initial: 0, edit() {}, preview() {} };
  const node = Rule.originNodes.findIndex(([label]) => label === "สายฟ้าแลบ");
  assert.ok(node >= 0);
  p.legacy.kit.nodes = [0, node];
  p.legacy.kit.keys = [node];
  const before = structuredClone(p);
  let view;
  const draw = (type, extra = {}) => act(async () => {
    const element = React.createElement(type, { ...props, ...extra });
    if (view) view.update(element);
    else view = create(element);
  });
  const find = className => view.root.findByProps({ className });
  try {
    await draw(LegacyPanel, {paths:false});
    await act(async () => find("branches343").findAllByType("button")[Math.floor(node/12)].props.onClick());
    const key = view.root.findByProps({"aria-label":"สายฟ้าแลบ"});
    assert.equal(key.props["data-kind"], "active");
    assert.equal(key.findAllByType("circle").length, 1);
    assert.equal(key.findAllByType("path").length, 1);
    await draw(LegacyPanel, {paths:true, key:"mastery"});
    const portraits = find("paths343").findAllByType("img");
    assert.equal(portraits.length, 12);
    for (const img of portraits) assert.ok(fs.existsSync(new URL("../public"+img.props.src, import.meta.url)));
    await act(async () => portraits[0].props.onError());
    assert.ok(find("paths343").findByProps({"data-sprite":"crest"+Rule.starters[0]}));
    assert.deepEqual(p,before);
    for (const path of p.legacy.paths) path.xp = Rule.pathXpAt(15);
    await draw(LegacyPanel, {paths:true, key:"max"});
    const art = find("paths343").findAllByType("svg");
    assert.deepEqual(art.map(n=>n.props["data-sprite"]), Rule.starters.map(id=>"crest"+id));
    assert.equal(find("banner343").findByType("svg").props["data-sprite"],"crest0");
    const rewards = view.root.findAllByProps({className:"reward343"});
    assert.equal(rewards.length,8);
    for (const [i,row] of rewards.entries()) {
      const svg = row.findByProps({"data-sprite":i ? "gift"+i : "crest0"});
      assert.ok(svg.findAllByType("path").length > 0);
    }
    for (const rank of [0,1,2,3,4,5]) {
      p.research.stars[0]=rank;
      await draw(ResearchLab);
      const stars=find("stars381");
      assert.equal(stars.parent.children.length,1);
      assert.equal(stars.children.join(""),"★".repeat(rank)+"☆".repeat(5-rank));
    }
    p.research.stars[0]=0;
    p.research.stars[5]=5;
    await draw(ResearchLab,{key:"boss", initial:5});
    assert.equal(find("stars381").parent.children[1]," · ผู้ครองเขต");
  } finally {
    await act(async () => view?.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
test("DNA kit · empty and filled controls, six-point budget and removal", async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const p = profile();
  p.research.stars.fill(2);
  const read = n => typeof n === "string" ? n : n.children.map(read).join("");
  let view;
  const redraw = () => act(async () => {
    const element = React.createElement(ResearchLab, { p, edit: apply => apply(p) });
    if (view) view.update(element);
    else view = create(element);
  });
  const kit = () => view.root.findByProps({ className: "kit344" });
  try {
    await redraw();
    assert.match(read(kit()), /ชุดเริ่มต้น · งบ 0\/6/);
    assert.match(read(kit()), /เลือกสายพันธุ์ด้านล่าง/);
    for (const id of [0, 1, 2]) assert.ok(Rule.setSample(p, id, 1));
    await redraw();
    const trigger = label => act(async()=>view.root.findByProps({"aria-label":label}).props.onClick());
    await trigger("บันทึกชุด DNA 1");
    await redraw();
    assert.equal(p.dnaSets[0].length,3);
    assert.match(read(kit()), /งบ 6\/6/);
    assert.match(read(kit()), /แตะ DNA ในช่องเพื่อถอด/);
    assert.equal(kit().findAllByType("button").length, 3);
    assert.equal(read(kit().findByProps({ className: "equipped344" })), [0, 1, 2].map(id => organs[organFor(id)]).join(" · "));
    await act(async () => kit().findAllByType("button")[1].props.onClick());
    await redraw();
    assert.match(read(kit()), /งบ 4\/6/);
    assert.deepEqual(p.research.loadout.map(s => s.id), [0, 2]);
    await trigger("บันทึกชุด DNA 1");
    assert.match(read(view.root),/ยืนยันบันทึกทับชุด 1/);
    assert.equal(p.dnaSets[0].length,3);
    await act(async()=>view.root.findAllByType("button").find(n=>read(n)==="ยกเลิก").props.onClick());
    await trigger("เรียกใช้ชุด 1");
    await redraw();
    assert.equal(p.research.loadout.length,3);
    const search=view.root.findByProps({"aria-label":"ค้นหา DNA ทุกเขต"});
    await act(async()=>search.props.onChange({target:{value:Rule.names[60]}}));
    const results=view.root.findByProps({className:"results349"});
    assert.ok(read(results).includes(Rule.names[60]));
    await act(async()=>results.findAllByType("button")[0].props.onClick());
    assert.equal(view.root.findByProps({"aria-label":"เขตวิจัย"}).props.value,5);
    assert.equal(p.research.loadout.length,3);
  } finally {
    await act(async () => view?.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
test("V34.7 · portable save round-trip, slot isolation, checksum, quota rollback and undo", async () => {
  const j=Journal, first=j.fileKey(1), second=j.fileKey(2);
  const run=start(0,profile(),3,283);
  const source={p:profile(),slots:Rule.modes.map((_,i)=>i?null:run),options:{...j.prefs,battery:true}};
  const memory=new Map([[first,JSON.stringify({...source,p:{...source.p,xp:1200}})],[second,"unchanged"]]);
  const db={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
  source.p.seen=[0];
  source.p.research.stars[0]=2;
  Rule.setSample(source.p,0,1);
  Rule.dnaPreset(source.p,0,"save");
  const raw=await j.exportJournal({d:source,file:1,idx:0});
  const full=await j.decodeTransfer(await j.exportJournal({d:{...source,p:Rule.unlockedProfile()},file:2,idx:0}));
  assert.equal(full.d.p.achievements.length,100);
  const transfer=await j.decodeTransfer(raw);
  assert.equal(transfer.d.slots[0].screen,"battle");
  assert.equal(transfer.d.options.battery,true);
  assert.deepEqual(transfer.d.p.dnaSets,source.p.dnaSets);
  assert.ok(!full.d.p.dnaSets?.[0]);
  await assert.rejects(j.decodeTransfer(raw.slice(0,-2)));
  await assert.rejects(j.decodeTransfer(raw.replace("battery","changed")));
  await assert.rejects(j.decodeTransfer(await j.exportJournal({d:{...source,slots:[null]},file:1,idx:0})));
  const prior=new Map(memory);
  assert.throws(()=>j.installTransfer(transfer,{...db,setItem(k,v){if(k===first)throw Error();db.setItem(k,v)}}));
  assert.deepEqual(memory,prior);
  assert.equal(j.installTransfer(transfer,db),true);
  assert.equal(JSON.parse(memory.get(first)).p.xp,0);
  j.installTransfer(j.previousTransfer(1,db),db);
  assert.equal(JSON.parse(memory.get(first)).p.xp,1200);
  assert.equal(memory.get(second),"unchanged");
});
test("V34.7 · repeated dressed slime swaps dispose shared geometry and materials exactly once", () => {
  for(let i=0;i<108;i++){
    const model=avatar(Rule.palettes[Rule.palette(i%12)],i%12,Math.floor(i/12)%4,-1,true,false,false,[1,5,4,5]);
    const assets=new Set();
    model.animate(1.2,0,1);
    model.root.traverse(m=>{if(m.geometry)assets.add(m.geometry);if(m.material)[m.material].flat().forEach(x=>assets.add(x));if(m.isInstancedMesh)assets.add(m)});
    assert.ok(assets.size>0);
    const counts=new Map();
    for(const asset of assets)asset.addEventListener("dispose",()=>counts.set(asset,(counts.get(asset)||0)+1));
    release(model.root);
    assert.equal(counts.size,assets.size);
    assert.ok([...counts.values()].every(n=>n===1));
  }
});
test("V34.8 · strike preview respects shields, targeting, nonlethal bites and never advances RNG", () => {
  for(let path=0;path<12;path++){
    const run=start(0,profile(),path,192);
    run.screen="map";
    enter(run,{kind:"swarm",enemy:0,lane:0});
    const [a,b]=run.enemies;
    a.shield=4;
    const before=structuredClone(run);
    const basic=Rule.previewStrike(run,-1);
    assert.equal(basic.blocked,4);
    assert.equal(basic.hp,a.hp-basic.damage);
    assert.equal(Rule.previewStrike(run,-1,b),null);
    assert.ok(Rule.previewStrike(run,-3,b));
    for(const s of run.skills)Rule.previewStrike(run,s);
    assert.deepEqual(run,before);
    a.hp=3;
    a.shield=0;
    if(path===11)assert.equal(Rule.previewStrike(run,44).hp,1);
    assert.equal(Rule.previewStrike(run,-3).hp,0);
  }
});
test("V29: 12 in-battle controls, 66 fusion buttons and primary actions stay bound to the run", async () => {
  const prev = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  let view,
    n,
    opens = 0;
  const edit = (fn) => fn(n);
  const open = () => {
    opens++;
  };
  async function draw(expanded = false) {
    const props = expanded
      ? { n, edit, close: open, openDNA: open }
      : {
          n,
          busy: false,
          onOpenTactics: open,
          onOpenArtifacts: open,
          onTriggerFusion: () => Rule.castFusion(n),
          onUpdate: edit,
        };
    const element = React.createElement(expanded ? PathDetail : Console, props);
    await act(async () => {
      if (view) view.update(element);
      else view = create(element);
    });
  }
  function click(key) {
    const b = view.root.findAllByType("button").find((x) => x.props["aria-label"] === key);
    assert.ok(b && !b.props.disabled, key);
    b.props.onClick();
  }
  const button = (c) => view.root.findByProps({ className: c });
  try {
    for (let p = 0; p < 12; p++) {
      for (let s = p; s < 12; s++) {
        n = start(0, profile(), p, 6);
        if (p !== s) n.rank[s] = 1;
        await draw();
        assert.equal(view.root.findByType("section").props["data-path"], p);
        assert.equal(button("scene29").props.src.startsWith("/paths/p" + p + "-"), true);
        const actions = button("commands29").findAllByType("button");
        for (const [j, label] of Rule.actions[p].entries()) {
          const btn = actions.find((b) => b.props["aria-label"] === label);
          assert.ok(btn, label);
          assert.equal(!!btn.props.disabled, !Rule.canPrepare(n, j));
        }
        if (p !== s) assert.equal(!!button("duo29").props.disabled, !Rule.canCastFusion(n));
      }
      click("จัดการ" + Rule.mechanics[p]);
      await draw(true);
      assert.equal(view.root.findByType("section").props.className, "path29 detail29");
      const panel=button("folio42 advanced42");
      assert.ok(panel.findAllByType("img").some(el=>el.props.src==="/paths42/p"+p+".svg"));
      assert.deepEqual(panel.findAllByType("button").map(el=>el.props["data-order"]).filter(Boolean),Rule.options42(n).map(o=>o.code));
    }
    assert.equal(opens, 12);
    n = start(0, profile(), 8, 58);
    n.rank[8] = 10;
    n.v.mods.push(24);
    n.v.army = Array.from({ length: 16 }, (_, i) => ({ kind: i % 8, hp: i + 5, max: 22, level: 1 }));
    n.pet = 16;
    await draw();
    assert.equal(button("units29").findAllByType("img").length, 16);
    assert.equal(button("units29").findAllByProps({ className: "life29" }).length, 16);
    button("order29").props.onClick();
    assert.equal(n.v.order, 1);
    await draw(true);
    button("units29").findAllByType("button")[15].props.onClick();
    assert.equal(n.v.army[0].hp, 20);
    n = start(0, profile(), 7, 58);
    n.v.garden = [
      { kind: 1, age: 2 },
      { kind: 2, age: 3 },
    ];
    await draw();
    assert.equal(button("garden29").findAllByType("button").length, 5);
    assert.equal(button("field29").children.at(-1), "เก็บก่อนสุก");
    button("field29").props.onClick();
    assert.ok(n.v.used);
    n = start(0, profile(), 10, 21);
    const mp = n.mp;
    await draw(true);
    for (const name of ["ไฟ", "ลม", "มืด"]) {
      click("รูน" + name);
      await draw(true);
    }
    assert.equal(n.v.mix, "025");
    assert.equal(button("wheel29").props["data-ready"], true);
    button("reset29").props.onClick();
    await draw(true);
    assert.equal(n.v.mix, "");
    for (let j = 0; j < 3; j++) {
      click("รูนไฟ");
      await draw(true);
    }
    assert.equal(n.mp, mp);
    button("commands29").findByType("button").props.onClick();
    assert.equal(n.mp, mp - 3);
    assert.ok(n.v.book.includes("000"));
    await draw();
    assert.ok(button("armed29"));
    n = start(0, profile(), 3, 21);
    await draw();
    click("สารสีแดง");
    await draw();
    click("สารสีเขียว");
    await draw();
    assert.equal(Rule.formula(n), "ระเบิดพิษ");
    click("ปรุงยา");
    assert.equal(n.mp, n.cap - 2);
  } finally {
    await act(async () => view?.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = prev;
  }
});

test("floor 1–5 controls, single rewards, elite, altar, form, skills and independent journeys", async () => {
  const original = ["IS_REACT_ACT_ENVIRONMENT", "window", "localStorage", "fetch"].map((key) => [
    key,
    Object.getOwnPropertyDescriptor(global, key),
  ]);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const memory = new Map([
    ["slime-calm", "1"],
    ["slime-audio", "0"],
  ]);
  global.window = { scrollTo() {} };
  Object.defineProperty(global, "localStorage", {
    configurable: true,
    value: { getItem: (k) => memory.get(k) || null, setItem: (k, v) => memory.set(k, v) },
  });
  const saved = () => JSON.parse(memory.get("slime-journal-v6"));
  let view;
  const mount = () =>
    act(async () => {
      view = create(React.createElement(Page), {
        createNodeMock(node) {
          if (node.type === "canvas")
            return { addEventListener() {}, removeEventListener() {}, getContext: () => null };
          if (node.type === "dialog") return { close() {}, showModal() {}, scrollTo() {} };
          return null;
        },
      });
    });
  const text = (n) => (typeof n === "string" ? n : n.children.map(text).join(""));
  const click = async (name, wait = false) => {
    const list = view.root
      .findAllByType("button")
      .filter(
        (n) =>
          !n.props.disabled &&
          (n.props["aria-label"] === name ||
            (name === "กลืนกิน"
              ? text(n).startsWith(name)
              : name === "วิวัฒนาการ"
                ? text(n) === name
                : text(n).includes(name))),
      );
    if (!list.length) console.log(view.root.findAllByType("button").map(text));
    assert.ok(list.length, "no enabled button for " + name);
    await act(async () => {
      list[0].props.onClick();
      if (wait) await new Promise((resolve) => setTimeout(resolve, 100));
    });
  };
  try {
    memory.set(
      "slime-journal-v6",
      JSON.stringify({
        p: { ...profile(), pts: 2, talents: [1, 2, 1, 2, 1, 2, 1, 2] },
        slots: Array(6).fill(null),
        options: { audio: false, music: false, quality: 0, calm: true, speed: 2, fx: false },
      }),
    );
    await mount();
    const originalJournal=memory.get("slime-journal-v6");
    await click("จัดการเซฟ");
    const upload=view.root.findByProps({"aria-label":"เลือกไฟล์เซฟ"});
    const loadFile=async(raw)=>act(async()=>upload.props.onChange({currentTarget:{files:[{size:raw.length,text:async()=>raw}]}}));
    await loadFile("{broken");
    assert.match(text(view.root.findByType("dialog")),/ไฟล์เซฟไม่สมบูรณ์/);
    await loadFile(await Journal.exportJournal(Journal.readFile(1)));
    assert.match(text(view.root.findByType("dialog")),/ยืนยันแทนที่เซฟ 1/);
    await click("ยกเลิก");
    await click("ปิดหน้าจัดการเซฟ");
    assert.equal(memory.get("slime-journal-v6"),originalJournal);
    await click("เซฟ 2");
    // Exercise both native cancel and hardware Escape on the mounted game dialogue.
    const escape = async (cancel = false) => {
      const modal = view.root.findByProps({className: "q-modal"});
      let prevented = false, stopped = false;
      await act(async () => modal.props[cancel ? "onCancel" : "onKeyDownCapture"]({
        key:"Escape", preventDefault(){prevented=true;}, stopPropagation(){stopped=true;}
      }));
      assert.ok(prevented && stopped);
      assert.equal(view.root.findByProps({className:"inside6"}).props["data-view"], null);
    };
    const untouched=memory.get("slime-journal-v6-slot2");
    await click("บทฝึกแรก");
    await click("เกราะเจล");
    await click("กระแทกเมือก");
    await click("กลืนกิน");
    await click("กลืนกินเพื่อเติบโต");
    await click("คู่มือ 12 สาย");
    assert.equal(view.root.findByProps({className:"guideGrid40"}).findAllByType("button").length,12);
    await escape();
    assert.equal(memory.get("slime-journal-v6-slot2"),untouched);
    await click("ตั้งค่าเกม");
    await click("English");
    assert.match(text(view.root),/Path & mode/);
    assert.match(text(view.root),/Beginner view/);
    const visibleSettings = () => view.root.findByProps({className:"settings40"}).findAllByType("section").filter(n=>!n.props.hidden).map(n=>n.props.id);
    assert.deepEqual(visibleSettings(),["settings40-0"]);
    const tabs = view.root.findByProps({className:"sections40"}).findAllByType("button");
    assert.deepEqual(tabs.map(text), ["Game","Sound","Save data"]);
    await act(async()=>tabs[1].props.onClick());
    assert.deepEqual(visibleSettings(),["settings40-1"]);
    await act(async()=>tabs[2].props.onClick());
    assert.deepEqual(visibleSettings(),["settings40-2"]);
    await act(async()=>tabs[0].props.onClick());
    assert.deepEqual(visibleSettings(),["settings40-0"]);
    await click("ไทย");
    await escape(true);
    await click("ทรัพยากรถาวร");
    await click("ใช้ฉายา");
    await click("ปิด");
    await click("ห้องแต่งตัว");
    const scarves = view.root.findByProps({ className:"swatches345" }).findAllByType("svg");
    assert.deepEqual(scarves.map(s=>s.props["data-sprite"]), ["scarf0","scarf1","scarf2","scarf3","scarf4"]);
    assert.equal(new Set(scarves.map(s=>s.findAllByType("path").map(a=>a.props.fill).join())).size,5);
    assert.doesNotMatch(text(view.root),/สายสายฟ้า/);
    await click("กุหลาบ");
    await click("ปีก");
    await click("ผีเสื้อฝัน");
    await click("ภูต");
    await click("แมวดำ");
    await click("ออรา");
    await click("จักรวาล");
    await click("บันทึกชุด");
    await click("ห้องทดลอง");
    await click("ใส่ · งบ 5");
    await click("ปิด");
    await click("เริ่มผจญภัย");
    const full=JSON.parse(memory.get("slime-journal-v6-slot2"));
    assert.equal(full.p.forms.length,36);
    assert.equal(full.p.research.stars.filter(n=>n===5).length,61);
    assert.equal(full.slots[0].v.dna[organFor(0)],3);
    assert.equal(full.p.seen.length,61);
    assert.equal(full.p.achievements.length,100);
    assert.deepEqual(full.p.dress.pieces,[1,5,4,5]);
    assert.equal(full.p.dress.title,0);
    assert.equal(full.p.ascUnlocked,5);
    assert.equal(full.slots[0].floor,1);
    assert.equal(memory.get("slime-journal-v6"),originalJournal);
    await click("พักเกม");
    await click("เปลี่ยนเซฟ");
    await click("เซฟ 2");
    await click("เล่นต่อ");
    await click("พักเกม");
    await click("เปลี่ยนเซฟ");
    await click("เซฟ 1");
    await click("ห้องแต่งตัว");
    await click("ออรา");
    await click("จักรวาล");
    assert.match(text(view.root),/ถอดของที่ยังล็อก/);
    await click("ยกเลิก");
    assert.deepEqual(saved().p.dress.pieces,[0,0,0,0]);
    const visit = view.root.findByProps({"aria-label":"อาคารหมู่บ้าน"});
    assert.equal(visit.findAllByType("button").length,7);
    await click("ห้องสมุด");
    assert.match(text(view.root.findByType("dialog")),/ศัตรู.*61/);
    await click("ปิด");
    await click("ห้องทดลอง");
    await click("แหล่งล่าและหมุด");
    await click("ปักหมุด DNA");
    assert.equal(saved().p.huntTarget,0);
    await click("ปิด");
    await click("โรงตีเหล็ก");
    await click("ปราการจันทรา");
    await click("ปักหมุดเซต");
    assert.equal(saved().p.setTarget,1);
    await click("ปิด");
    const planned= saved();
    await click("สนามฝึก");
    assert.equal(view.root.findAllByProps({className:"trainee341"})[0]?.findAllByType("option").length,12);
    await click("เริ่มฝึก");
    await click("พักเกม");
    await click("กลับหมู่บ้าน");
    assert.deepEqual(saved(),planned);
    await click("วิหารวิวัฒนาการ");
    await click("ร่างแรก");
    assert.equal(view.root.findByProps({className:"preview9"}).findAllByType("button")[0].props["aria-pressed"],true);
    await click("หมู่บ้าน");
    await click("ต้นไม้ต้นกำเนิด");
    assert.equal(saved().p.pts,14);
    assert.equal(view.root.findAllByProps({ className: "branches343" }).length,1);
    assert.match(text(view.root),/คืนแต้มเดิมครบ 12/);
    await click("เรียน · 1 แต้ม");
    assert.equal(saved().p.pts,13);
    await click("บันทึกชุด 1");
    await click("คืนฟรี 1 แต้ม");
    await click("ยกเลิก");
    assert.equal(saved().p.pts,13);
    await click("คืนฟรี 1 แต้ม");
    await click("ยืนยันคืนแต้ม");
    assert.equal(saved().p.pts,14);
    await click("ใช้ชุด 1");
    assert.deepEqual(saved().p.legacy.kit.nodes,[0]);
    await click("คืน 1 แต้ม");
    await click("Path Mastery");
    assert.equal(view.root.findAllByProps({className:"reward343"}).length,8);
    await click("เวทมนตร์");
    assert.match(text(view.root),/เวทมนตร์ · Lv.1/);
    await click("ปิด");
    await click("ประตูผจญภัย");
    global.fetch = async () => {
      throw Error("offline");
    };
    await click("คลังข้อมูลและนักผจญภัย");
    assert.match(text(view.root.findByType("dialog")),/ต้นไม้ต้นกำเนิด/);
    assert.match(text(view.root.findByType("dialog")), /นักชิมฝึกหัด/);
    assert.equal(saved().p.pts,14);
    assert.deepEqual(saved().p.talents, Array(8).fill(0));
    await click("ตารางอันดับ");
    assert.match(text(view.root.findByType("dialog")), /ตารางอันดับในเครื่อง \(Offline\)/);
    await click("ปิด");
    await click("Lv.5");
    await click("ร่างแรก");
    assert.equal(
      view.root.findByProps({ className: "preview9" }).findAllByType("button")[0].props["aria-pressed"],
      true,
    );
    await click("Lv.5");
    assert.equal(view.root.findAllByType("link").filter((a) => a.props.rel === "preload" && a.props.href?.startsWith("/v9/f")).length, 0);
    await click("เวทมนตร์");
    await click("Endless");
    await click("เริ่มผจญภัย");
    assert.ok(view.root.findAllByProps({className:"pressure35"}).length>0);
    assert.ok(view.root.findAllByProps({className:"field-button35"}).length===1);
    const basic=view.root.findAllByType("button").find(btn=>text(btn).includes("กระแทกเมือก"));
    await act(async()=>basic.props.onFocus());
    assert.match(text(view.root.findByProps({className:"pressure35"})),/เบรก0\+5/);
    assert.ok(view.root.findAllByProps({className:"loss348"}).length>0);
    await act(async()=>basic.props.onBlur());
    assert.equal(view.root.findAllByProps({className:"loss348"}).length,0);
    assert.equal(saved().slots[1].turn,1);
    await click("ตั้งค่าเกม");
    const beforeSimple=saved().slots;
    await click("มุมมองผู้เล่นใหม่");
    assert.equal(saved().options.simple,true);
    assert.deepEqual(saved().slots,beforeSimple);
    assert.equal(view.root.findByType("main").props["data-simple"],true);
    await click("มุมมองผู้เล่นใหม่");
    assert.equal(saved().options.simple,false);
    await click("ลดการเคลื่อนไหว");
    await click("ปิด");
    const expected = saved().slots[1];
    Rule.act(expected,-1);
    await click("กระแทกเมือก");
    assert.equal(saved().slots[1].turn,1);
    const skip=view.root.findByProps({title:"ข้ามแอนิเมชัน"}).props.onClick;
    await act(async()=>{skip(); skip();});
    assert.equal(saved().slots[1].hp,expected.hp);
    assert.deepEqual(saved().slots[1].enemies,JSON.parse(JSON.stringify(expected.enemies)));
    assert.equal(saved().slots[1].seed,expected.seed);
    await click("ตั้งค่าเกม");
    await click("ลดการเคลื่อนไหว");
    await click("ปิด");
    assert.equal(saved().slots[1].primary, 10);
    assert.equal(saved().slots[1].turn, 2);
    await click("พักเกม");
    await click("บันทึกและกลับหน้าแรก");
    await click("รอบสั้น");
    await click("เริ่มผจญภัย");
    assert.equal(saved().slots[2].turn, 1);
    const checkpoints=saved().slots;
    await click("พักเกม");
    await click("สลับรอบค้าง");
    await click("เล่นต่อโหมดEndless");
    assert.equal(memory.get("slime-journal-v6-recent"),"1");
    await click("พักเกม");
    await click("กลับหมู่บ้าน");
    await click("ดูรอบค้างทั้งหมด");
    await click("เล่นต่อโหมดรอบสั้น");
    assert.equal(memory.get("slime-journal-v6-recent"),"2");
    assert.deepEqual(saved().slots,checkpoints);
    const game = saved();
    game.slots[1].g = 1;
    delete game.slots[1].dropVersion;
    delete game.slots[1].v;
    game.slots[1].relics = [3];
    game.slots[1].skills = [-1, -2, 40, 43];
    game.slots[1].worldSeed = 0;
    game.slots[1].seed = 0;
    game.slots[3] = { mode: 3 };
    game.p.forms = [7];
    memory.set("slime-journal-v6", JSON.stringify(game));
    await act(async () => view.unmount());
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    const prep = view.root.findByProps({className:"preparation40"});
    assert.equal(prep.type,"details");
    assert.match(text(prep),/DNA/);
    assert.equal(view.root.findByProps({className:"path-grid"}).findAllByType("button").length,12);
    await click("Endless");
    await click("เล่นต่อ");
    const snapshot = saved().slots[1];
    await click("วิธีเล่น");
    const study = view.root.findByProps({className:"study40"}).findAllByType("button");
    assert.equal(study.length, snapshot.skills.filter(id=>id>=0).length);
    await act(async()=>study[0].props.onClick());
    assert.equal(view.root.findByProps({className:"inside6"}).props["data-view"], "skillInfo");
    await escape();
    assert.deepEqual(saved().slots[1],snapshot);
    for (let i = 0; i < 8; i++) {
      const eat = view.root.findByProps({ "aria-label": "กลืนกิน" });
      if (!eat.props.disabled) break;
      await click("กระแทกเมือก", true);
    }
    await click("กลืนกิน", true);
    const state = () => saved().slots[1];
    assert.match(text(view.root.findByProps({ className: "carried-feast" })), /แก่นอสูร.*2 ศึก/);
    const verifyCards = () => {
      assert.equal(state().screen, "reward");
      assert.equal(
        view.root.findAllByType("button").filter((b) => b.props.className?.includes("card9 ")).length,
        3,
      );
      assert.equal(view.root.findAllByType("h2").length, 0);
    };
    verifyCards();
    assert.deepEqual(view.root.findAllByProps({className:"reward-art10"}).map(n=>n.props.src),
      ["/atlas40/recover.svg","/atlas40/grow.svg","/atlas40/power.svg"]);
    const comparison = view.root.findByProps({className:"compare40"});
    assert.equal(comparison.type, "details");
    assert.equal(comparison.findAllByType("img").length,4);
    assert.deepEqual(comparison.findAllByType("button"), []);
    await click("กลืนกินเพื่อเติบโต");
    assert.equal(state().screen, "map");
    assert.equal(state().floor, 2);
    assert.ok(view.root.findAllByProps({ className: "hunt-preview" }).length >= 2);
    assert.match(text(view.root.findByProps({ className: "hunt-dna" })), /การ์ดทอง.*DNA/);
    await click("สำรวจชั้น 2 นักล่าชั้นยอด");
    assert.match(text(view.root.findByProps({ className: "atlasNote" })), /DNA/);
    assert.equal(state().screen, "map");
    assert.equal(saved().slots[2].floor, 1);
    assert.equal(saved().slots[3], null);
    assert.equal(saved().options.calm, true);
    assert.deepEqual(saved().p.forms, [7, 20]);
    assert.deepEqual(state().skills, [40, 43, 41]);
    assert.equal(view.root.findAllByType("h2").length, 0);
    await click("เลือกพลังวิวัฒนาการ");
    await click("จารึก");
    assert.equal(state().v.blessings.length, 0);
    await click("บิลด์");
    await click("วิวัฒนาการ");
    const growth = view.root.findByProps({ className: "portraits growth15" });
    assert.equal(growth.findAllByType("img").length, 4);
    assert.match(text(growth), /ร่างแรกLv.1/);
    await click("ปิด");
    await click("นักล่าชั้นยอด");
    assert.equal(state().room, "elite");
    await click("เปิดใช้สมบัติ");
    await click("ถุงทหารรับจ้าง");
    assert.equal(saved().slots[1].v.army[0].kind, 1);
    await click("จัดการวงเวทรูน");
    await click("อุกกาบาต");
    await click("ร่ายคาถา");
    assert.deepEqual(saved().slots[1].v.book, ["000"]);
    const finish = async () => {
      const enabled = (s) =>
        view.root
          .findAllByType("button")
          .find((b) => !b.props.disabled && !b.props["aria-disabled"] && text(b).includes(s));
      for (let turn = 0; state().screen === "battle" && turn < 20; turn++) {
        assert.equal(view.root.findByProps({ className: "q-skills" }).children.length, 4);
        assert.equal(view.root.findAllByProps({ className: "path-tabs" }).length, 0);
        assert.ok(text(view.root.findByProps({ className: "hint9" })).length > 0);
        const s = ["เวทสูญญากาศ", "ดาวตก", "กระแทกเมือก"].find(enabled);
        await click(s, true);
      }
      verifyCards();
    };
    await finish();
    const expectedOrgan = organFor(state().last, state());
    const goldenCard = view.root.findAllByType("button").find((b) => text(b).includes("ดูดซับพลัง"));
    assert.ok(text(goldenCard).includes("DNA " + organs[expectedOrgan]));
    await click("ดูดซับพลัง");
    assert.equal(state().screen, "map");
    assert.deepEqual(state().v.body, [expectedOrgan]);
    assert.equal(state().floor, 3);
    await click("แท่นบูชา");
    const altar = view.root.findByProps({ className: "altar9" });
    assert.equal(altar.findAllByProps({ className: "fusion-detail14" }).length, 11);
    assert.equal(altar.findAllByProps({ className: "star-altar11" }).length, 4);
    assert.equal(altar.findAllByType("button").length, 13);
    assert.ok(text(altar.findAllByType("button").at(-1)).includes("ขอพร"));
    await click("คลั่ง");
    assert.equal(state().floor, 4);
    assert.equal(state().rank[6], 1);
    assert.deepEqual(state().skills, [40, 43, 41, 24]);
    assert.deepEqual(state().v.pending, [27]);
    await click("ท่าใหม่");
    await click("แปลงเป็นสเตตัสถาวร");
    assert.deepEqual(state().v.pending, []);
    await click("ออกล่า");
    await finish();
    await click("กลืนกินเพื่อเติบโต");
    assert.equal(state().floor, 5);
    assert.equal(state().screen, "map");
    await click("ท่าใหม่");
    await click("4 · หมัดเดือด");
    assert.deepEqual(state().skills, [40, 43, 41, 42]);
    await click("ออกล่า");
    await finish();
    await click("ย่อยสลาย");
    assert.equal(state().screen, "map");
    assert.equal(state().floor, 6);
    await click("Mastery");
    assert.doesNotMatch(text(view.root.findByType("dialog")), /คืนแต้ม|รีเซ็ต/);
    await click("ปิด");
    assert.equal(state().v.blessings[0].floor, 5);
    assert.equal(view.root.findAllByType("h2").length, 0);
    // Simulate a torn journal, then only a single torn slot. Never restore a deliberately empty slot.
    const main = "slime-journal-v6";
    const last = saved();
    assert.deepEqual(JSON.parse(memory.get(main + "-backup")), last);
    await act(async () => view.unmount());
    memory.set(main, "{");
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    await click("Endless");
    await click("เล่นต่อ");
    assert.match(text(view.root), /ชั้น 6/);
    await click("ตั้งค่าเกม");
    for (const title of ["มือซ้าย","ประหยัดแบต"]) {
      const control=view.root.findAllByProps({className:"option6"}).find(b=>text(b).startsWith(title));
      assert.equal(text(control.findByType("span")),control.props["aria-pressed"] ? "เปิด" : "ปิด");
    }
    await click("มือซ้าย");
    assert.equal(saved().options.leftHand,true);
    await click("มือซ้าย");
    assert.equal(saved().options.leftHand,false);
    await click("ประหยัดแบต");
    assert.equal(saved().options.battery,true);
    await click("ประหยัดแบต");
    assert.equal(saved().options.battery,false);
    await click("อัตโนมัติ");
    assert.equal(saved().options.ambient,false);
    await click("ตัวใหญ่");
    await click("3×");
    await click("ซูมและสั่นกล้อง");
    await act(async()=>view.root.findByProps({className:"sections40"}).findAllByType("button")[1].props.onClick());
    assert.equal(view.root.findAllByProps({className:"listen39"}).length,5);
    assert.equal(saved().options.uiAudio,false);
    assert.equal(saved().options.music,false);
    for (const [name,value] of [["เสียงรวม",85],["เสียงเมนู",35]]) {
      const slider=view.root.findByProps({"aria-label":"ระดับ"+name});
      await act(async()=>slider.props.onChange({target:{value:String(value)}}));
    }
    assert.equal(saved().options.masterLevel,85);
    assert.equal(saved().options.uiLevel,35);
    assert.equal(saved().options.uiAudio,true);
    const fx=view.root.findByProps({"aria-label":"ระดับเสียงเอฟเฟกต์"});
    await act(async()=>fx.props.onChange({target:{value:"45"}}));
    await click("ปิดเสียงทั้งหมด");
    assert.equal(saved().options.muted,true);
    assert.equal(saved().options.effectsLevel,45);
    assert.equal(saved().options.uiLevel,35);
    assert.equal(saved().options.masterLevel,85);
    assert.equal(saved().options.speed,3);
    assert.equal(saved().options.camera,false);
    assert.equal(saved().options.textSize,2);
    assert.equal(saved().options.adaptive, true);
    assert.deepEqual(saved().p.forms, last.p.forms);
    assert.deepEqual(state().v.dna, last.slots[1].v.dna);
    await act(async () => view.unmount());
    const split = saved();
    split.slots[1].skills = [88];
    split.slots[2] = null;
    memory.set(main, JSON.stringify(split));
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    await click("Endless");
    await click("เล่นต่อ");
    await click("ตั้งค่าเกม");
    await click("สมดุล");
    assert.equal(saved().options.adaptive, false);
    assert.equal(saved().options.effectsLevel,45);
    assert.equal(saved().options.uiLevel,35);
    assert.equal(saved().options.masterLevel,85);
    assert.equal(saved().options.muted,true);
    assert.deepEqual(state().skills, last.slots[1].skills);
    assert.equal(saved().slots[2], null);

    // Load a V24 journal with a normal essence. Follow that exact prey from
    // the atlas to the battle hint, the one-click reward and the field guide.
    await act(async () => view.unmount());
    const journal = saved();
    delete journal.p.recipes;
    const run = start(1, profile(), 11, 751, "2026-12-22");
    run.enemies[0].hp = 1;
    eat(run);
    reward(run, 1);
    delete run.v.mealPending;
    delete run.v.mixActive;
    delete run.v.mixSpent;
    journal.slots[1] = run;
    memory.set(main, JSON.stringify(journal));
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    await click("Endless");
    await click("เล่นต่อ");
    assert.match(text(view.root.findByProps({ className: "mix-match" })), /แก่นศิลา.*เขี้ยวศิลา.*1 ศึก/);
    await click("จิ๊บ · พ่อค้าเร่");
    await click("รับเสบียงฟรี");
    assert.equal(state().v.world.merchant, "supplies");
    await click("สำรวจชั้น 2 นักล่าชั้นยอด");
    assert.match(text(view.root.findByProps({ className: "atlasNote" })), /เขี้ยวศิลา.*ทะลุเกราะ/);
    await click("สูตรแก่น");
    assert.match(text(view.root.findByProps({ className: "feast-book" })), /ค้นพบ 0\/18/);
    await click("ปิด");
    await click("นักล่าชั้นยอด");
    const fightSave = saved();
    fightSave.slots[1].enemies[0].hp = 1;
    await act(async () => view.unmount());
    memory.set(main, JSON.stringify(fightSave));
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    await click("Endless");
    await click("เล่นต่อ");
    assert.match(text(view.root.findByProps({ "aria-label": "กลืนกิน" })), /เขี้ยวศิลา.*1 ศึก/);
    await click("กลืนกิน", true);
    verifyCards();
    assert.match(text(view.root.findByProps({ className: "carried-feast" })), /ผสมสำเร็จ.*เขี้ยวศิลา/);
    await click("ดูดซับพลัง");
    assert.deepEqual(saved().p.recipes, [2]);
    assert.equal(state().screen, "map");
    await click("สูตรแก่น");
    assert.match(text(view.root.findByProps({ className: "feast-book" })), /ค้นพบ 1\/18/);

    // V27 workshop transactions survive a reload. Practice never overwrites a Boss Rush slot.
    await click("ยังไม่พบ");
    assert.equal(
      view.root.findAllByType("article").filter((x) => x.props["data-recipe"] !== undefined).length,
      17,
    );
    await click("ปิด");
    await click("โรงช่าง");
    assert.match(text(view.root), /กลายสกิลฟรี/);
    await click("รากตามกลิ่น");
    assert.deepEqual(state().v.blooms, {});
    await click("ยืนยัน รากตามกลิ่น");
    assert.equal(state().v.blooms[44], 0);
    await click("เซตสมบัติ");
    await click("ดาวเพลิง");
    assert.match(text(view.root), /ตะวันแตกดับ/);
    await click("เดิมพัน");
    await click("วาง 30 ทอง");
    assert.equal(state().v.wager, 30);
    await click("ปิด");
    await click("พักเกม");
    await click("บันทึกและกลับหน้าแรก");
    await click("บอสรัช");
    await click("เริ่มผจญภัย");
    await click("พักเกม");
    await click("บันทึกและกลับหน้าแรก");
    const beforeTraining = saved();
    assert.equal(beforeTraining.slots[3].screen, "battle");
    await click("ฝึกบอส");
    await click("ไฮดรา");
    await click("เฟส 3");
    await click("เริ่มฝึก");
    assert.ok(view.root.findAllByType("button").some((b) => text(b).includes("หัวพิษ")));
    await click("กระแทกเมือก", true);
    await click("พักเกม");
    await click("ออกจากการฝึก");
    assert.deepEqual(saved(), beforeTraining);
    await click("คลังข้อมูลและนักผจญภัย");
    await click("คู่มือไอคอน");
    const search = view.root.findByProps({ "aria-label": "ค้นหาไอคอน" });
    await act(async () => search.props.onChange({ target: { value: "เกล็ดดารา" } }));
    await click("เกล็ดดารา");
    assert.match(text(view.root.findByProps({ className: "focused28" })), /เกล็ดดารา/);
    await click("กลับคลัง");
    await click("ปิด");
    await click("ฝึกบอส");
    await click("บอสลับ");
    await click("นาคาดารา");
    await click("เฟส 2");
    await click("เริ่มฝึก");
    assert.match(text(view.root), /นาคาดารา/);
    await click("พักเกม");
    await click("ออกจากการฝึก");
    assert.deepEqual(saved(), beforeTraining);
    await click("คลังข้อมูลและนักผจญภัย");
    await click("ประวัติ");
    assert.match(text(view.root.findByType("dialog")), /20 รอบล่าสุด/);
    await click("สมุดสะสม");
    await click("ฉากจบ");
    assert.match(text(view.root.findByType("dialog")), /ตราคราส/);
    await click("ปิด");
    await click("ชาเลนจ์");
    await click("อดอาหาร");
    await click("เริ่มผจญภัย");
    assert.equal(saved().slots[6].v.trialCode, 1);
    assert.deepEqual(saved().slots[3], beforeTraining.slots[3]);
    assert.ok(view.root.findAllByType("button").some((b) => b.props.disabled && text(b).includes("ถูกผนึก")));
    await act(async () => view.unmount());
    const legacy = saved();
    const finalRun = start(0, profile(), 0, 187, "2026-12-27");
    Object.assign(finalRun, { screen: "map", floor: 60, lane: 1, enemies: [] });
    finalRun.v.seals = 2;
    finalRun.rank[10] = 2;
    finalRun.v.blooms[finalRun.skills[0]] = 1;
    enter(finalRun, routes(finalRun)[1]);
    finalRun.enemies[0].hp = 1;
    legacy.slots[0] = finalRun;
    memory.set(main, JSON.stringify(legacy));
    await mount();
    await click("เซฟ 1");
    await click("ประตูผจญภัย");
    await click("ผจญภัย");
    await click("เล่นต่อ");
    assert.match(text(view.root), /ราชันคราส/);
    await click("กลืนกิน", true);
    await click("ดูดซับพลัง");
    assert.match(text(view.root), /ผู้กลืนสุริยัน/);
    assert.match(text(view.root), /รางวัลถาวร/);
    assert.equal(saved().p.wallet.essence,650);
    assert.deepEqual(JSON.parse(memory.get("slime-journal-v6-slot2")),full);
    assert.equal(saved().p.archive[0].finale, 3);
    await click("กลับหน้าเลือกสาย");
    await click("คลังข้อมูลและนักผจญภัย");
    await click("ประวัติ");
    assert.match(text(view.root.findByType("dialog")), /ผู้กลืนสุริยัน/);
    assert.match(text(view.root.findByType("dialog")), /Seed 187/);
  } finally {
    await act(async () => view.unmount());
    for (const [key, descriptor] of original) {
      if (descriptor) Object.defineProperty(global, key, descriptor);
      else delete global[key];
    }
  }
});

test("V14 responsive groups and readable Thai type scale", () => {
  const css = fs.readFileSync(new URL("../app/quest.css", import.meta.url), "utf8");
  assert.equal(css.match(/@media\s/g).length, 4);
  for (const decl of css.matchAll(/font(?:-size)?:([^;{}]+)/g)) {
    for (const value of decl[1].matchAll(/(\d*\.?\d+)rem/g)) {
      assert.ok(+value[1] >= 0.82 && +value[1] < 6, decl[0]);
    }
  }
});

test("V40 · slot defaults, adapter recovery and one-time offer after the first zone", () => {
  const map = new Map();
  const db={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
  const primary=Journal.readFile(1,db).d, sandbox=Journal.readFile(2,db).d;
  assert.equal(primary.options.simple,true);
  assert.equal(primary.options.speed,1.5);
  assert.equal(sandbox.options.simple,false);
  assert.equal(sandbox.options.speed,1);
  const prev = {...start(0,profile(),5,223),screen:"reward",floor:10,room:"boss"};
  const next=structuredClone(prev);
  Rule.reward(next,1);
  Journal.offerBackup(primary,{...prev,floor:9},next);
  assert.equal(primary.backupPrompt,undefined);
  Journal.offerBackup(primary,prev,next);
  assert.equal(primary.backupPrompt,"pending");
  primary.backupPrompt="done";
  primary.options={...primary.options,language:"en",speed:1,simple:false};
  assert.ok(Journal.writeFile(1,primary,0,db));
  map.set(Journal.fileKey(1),"broken");
  const copy = Journal.readFile(1,db);
  assert.equal(copy.recovered,true);
  Journal.offerBackup(copy.d,prev,next);
  assert.equal(copy.d.backupPrompt,"done");
  assert.equal(copy.d.options.simple,false);
  assert.equal(copy.d.options.speed,1);
  assert.equal(copy.d.options.language,"en");
  assert.equal(Journal.readFile(2,db).d.options.language,"th");
});

test("V42 · branch picker, map reconfiguration, live command and close all operate on the same run", async () => {
  const prior = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  let tree,
    selected = 0,
    closed = false;
  const show = async (c, props) =>
    act(async () => {
      const element = React.createElement(c, props);
      if (tree) tree.update(element);
      else tree = create(element);
    });
  try {
    for (let p = 0; p < 12; p++) {
      await show(BuildChooser42, { p, selected: 0, choose: (i) => (selected = i) });
      const branches = tree.root.findAllByType("button");
      assert.equal(branches.length, 3);
      assert.equal(branches[0].props["aria-pressed"], true);
      branches[2].props.onClick();
      assert.equal(selected, 2);
    }
    const n = start(0, profile(), 4, 3747);
    n.screen = "map";
    const edit = (fn) => fn(n);
    await show(Prep42, { n, edit });
    tree.root.findAllByType("button")[1].props.onClick();
    assert.equal(Rule.build42(n), 1);
    Rule.enter(n, { kind: "fight", lane: 1, enemy: 1 });
    await show(PathDetail, { n, edit, close: () => (closed = true), openDNA: () => {} });
    const item = tree.root.findByProps({ "data-order": "deposit" });
    assert.ok(!item.props.disabled);
    item.props.onClick();
    assert.ok(closed && n.v.used);
    assert.equal(n.v.echo42.queued, "deposit");
    Rule.act(n, -2);
    assert.equal(n.v.echo42.bank, 12);
  } finally {
    if (tree) await act(async () => tree.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = prior;
  }
});

test("V42.1 · only real Adventure progress opens new saves, including on old journals", async () => {
  const memory = new Map();
  const db = {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, v),
    removeItem: (k) => memory.delete(k),
  };
  const files = () => Journal.fileIds.map((id) => Journal.readFile(id, db));
  const open = () =>
    files()
      .filter((s) => Journal.canOpenFile(s, Journal.unlockedFloor(files(), db)))
      .map((s) => s.file);
  const [one, two] = files();
  assert.deepEqual(open(), [1, 2]);
  assert.equal(memory.size, 0);
  assert.equal(one.d.training.guided, true);
  assert.equal(two.d.training.guided, false);
  assert.equal(new Set(Journal.fileIds.map(Journal.playerKey)).size, 6);
  assert.equal(Journal.fileKey(1), "slime-journal-v6");
  assert.equal(Journal.fileKey(2), "slime-journal-v6-slot2");
  assert.throws(() => Journal.fileKey(7));
  two.d.training.cleared = 60;
  Journal.writeFile(2, two.d, 0, db);
  const n = start(0, one.d.p, 0, 421);
  Journal.trackTraining(one.d, { ...n, mode: 1, floor: 59 });
  Journal.trackTraining(one.d, { ...n, v: { ...n.v, practice: true }, floor: 59 });
  Journal.writeFile(1, one.d, 0, db);
  assert.equal(Journal.unlockedFloor(files(), db), 0);
  assert.deepEqual(open(), [1, 2]);
  for (const [i, floor] of [1, 3, 5, 10].entries()) {
    n.floor = floor;
    n.screen = "battle";
    Journal.trackTraining(one.d, n);
    assert.equal(one.d.training.cleared, floor - 1);
    n.floor++;
    n.screen = "map";
    Journal.trackTraining(one.d, n);
    Journal.writeFile(1, one.d, 0, db);
    assert.equal(Journal.unlockedFloor(files(), db), floor);
    assert.deepEqual(open(), Journal.fileIds.slice(0, i + 3));
    const s = files()[i + 2];
    assert.equal(s.exists, false);
    s.d.p.xp = 100 + s.file;
    const x = await Journal.decodeTransfer(await Journal.exportJournal(s));
    Journal.installTransfer(x, db);
    assert.equal(files()[i + 2].d.p.xp, 100 + s.file);
  }
  assert.equal(files()[0].d.p.xp, 0);
  Journal.writeFile(1, { ...one.d, training: Journal.training() }, 0, db);
  assert.equal(Journal.unlockedFloor([], db), 10);
  memory.clear();
  delete one.d.training;
  one.d.slots[0] = n;
  memory.set(Journal.fileKey(1), JSON.stringify(one.d));
  assert.equal(files()[0].d.training.guided, false);
  assert.equal(files()[0].d.training.cleared, 10);
  assert.deepEqual(open(), Journal.fileIds);
});

test("V42.1 · title, resumable lessons, real play and safe practice for all chapters", async () => {
  const original = ["IS_REACT_ACT_ENVIRONMENT", "window", "localStorage", "fetch"].map((k) => [
    k,
    Object.getOwnPropertyDescriptor(global, k),
  ]);
  const memory = new Map([
    ["slime-calm", "1"],
    ["slime-audio", "0"],
  ]);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  global.window = { scrollTo() {} };
  global.fetch = undefined;
  Object.defineProperty(global, "localStorage", {
    configurable: true,
    value: {
      getItem: (k) => memory.get(k) ?? null,
      setItem: (k, v) => memory.set(k, v),
      removeItem: (k) => memory.delete(k),
    },
  });
  let view;
  const mount = async () =>
    await act(async () => {
      if (view) view.unmount();
      view = create(React.createElement(Page), {
        createNodeMock(node) {
          if (node.type === "canvas")
            return { addEventListener() {}, removeEventListener() {}, getContext: () => null };
          if (node.type === "dialog") return { close() {}, showModal() {}, scrollTo() {} };
          return null;
        },
      });
    });
  const text = (n) => (typeof n === "string" ? n : n.children.map(text).join(""));
  const click = async (name) => {
    const buttons = [
      ...(view.root.findAllByType("dialog")[0]?.findAllByType("button") ?? []),
      ...view.root.findAllByType("button"),
    ].filter((b) => !b.props.disabled);
    const btn = buttons.find(
      (n) => n.props["aria-label"] === name || n.props.className === name || text(n).includes(name),
    );
    assert.ok(btn, name + " missing in " + buttons.map(text).join(" / "));
    await act(async () => {
      btn.props.onClick();
    });
  };
  const saved = () => Journal.readFile(1).d;
  const lamps = () => view.root.findAllByProps({ className: "lamp421" });
  try {
    await mount();
    assert.equal(lamps().length, 6);
    assert.equal(lamps().filter((b) => b.props.disabled).length, 4);
    await click("เริ่มบทฝึกแรก");
    assert.match(text(view.root), /สนามจำลอง/);
    await mount();
    await click("ข้ามไปหมู่บ้าน");
    await click("เลือกสายและโหมด");
    const paths = () => view.root.findByProps({ className: "path-grid" }).findAllByType("button").length;
    const modes = () => view.root.findByProps({ className: "mode-list" }).findAllByType("button").length;
    assert.equal(paths(), 3);
    assert.equal(modes(), 1);
    await click("แสดงทั้งหมด");
    assert.equal(paths(), 12);
    assert.equal(modes(), Rule.modes.length);
    await mount();
    await click("บทเรียน");
    await click("ป้องกันและกลืนกิน");
    await click("กระแทกเมือก");
    assert.equal(saved().training.lesson, 0);
    await click("เกราะเจล");
    assert.equal(saved().training.lesson, 1);
    await mount();
    await click("ฝึกต่อ");
    await click("กระแทกเมือก");
    await click("กลืนกิน");
    await click("กลืนกินเพื่อเติบโต");
    assert.equal(saved().training.lesson, 4);
    assert.deepEqual(saved().training.drills, [0]);
    assert.ok(saved().slots.every((s) => s === null));
    assert.equal(saved().p.xp, 0);
    await click("เริ่มผจญภัย");
    assert.equal(saved().slots[0].floor, 1);
    await mount();
    await click("go421");
    assert.equal(lamps().length, 0);
    const first = saved();
    first.training.guided = true;
    first.slots[0].enemies[0].hp = 1;
    eat(first.slots[0]);
    assert.equal(first.slots[0].screen, "reward");
    Journal.writeFile(1, first, 0);
    await mount();
    assert.equal(lamps()[2].props.disabled, true);
    await click("go421");
    await click("ดูดซับพลัง");
    assert.equal(saved().training.cleared, 1);
    assert.equal(saved().slots[0].screen, "map");
    assert.match(text(view.root.findByProps({ className: "mapLesson421" })), /เลือกทางล่า DNA/);
    await mount();
    assert.equal(lamps()[2].props.disabled, false);
    assert.equal(lamps()[3].props.disabled, true);
    await click("เซฟ 3");
    await click("เลือกสายและโหมด");
    assert.equal(paths(), 3);
    assert.equal(Journal.readFile(3).d.training.cleared, 0);
    assert.equal(saved().slots[0].floor, 2);
    await mount();
    assert.equal(lamps()[2].props["aria-current"], "true");
    await click("เซฟ 1");
    const d = saved();
    d.training.cleared = 10;
    Journal.writeFile(1, d, 0);
    await mount();
    assert.equal(lamps().filter((b) => b.props.disabled).length, 0);
    const before = saved();
    await click("study421");
    for (const actions of [
      ["เลือกทางล่า DNA", "แคมป์", "นักล่าชั้นยอด", "ดูดซับพลัง"],
      ["สายรองและ Fusion", "แท่นบูชา", "Fusion"],
      ["อ่านท่าบอส", "เกราะเจล"],
      ["พรสวรรค์ถาวร", "ต้นไม้ต้นกำเนิด", "คืนแต้มต้นกำเนิด"],
    ]) {
      for (const label of actions) await click(label);
      await click("ผ่านแล้ว · กลับสมุดฝึก");
    }
    assert.deepEqual(saved().training.drills, [0, 1, 2, 3, 4]);
    assert.deepEqual(saved().slots, before.slots);
    assert.deepEqual(saved().p, before.p);
  } finally {
    if (view) await act(async () => view.unmount());
    for (const [k, v] of original)
      if (v) Object.defineProperty(global, k, v);
      else delete global[k];
  }
});

test("V42.2 · separate cast, wheel and spellbook plus six clear rune targets", async () => {
  const hud = fs.readFileSync(new URL("../app/interface38.css", import.meta.url), "utf8");
  assert.doesNotMatch(hud, /\.fighting \.path29 \.board29 \.recipe29/);
  assert.match(hud, /\.fighting \.q-panel \.path29 \.board29 \.recipe29/);
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  let view;
  try {
    const n = start(0, profile(), 10, 31);
    for (const key of ["", "0", "00", "000"]) {
      n.v.mix = key;
      for (const used of key.length === 3 ? [false, true] : [false]) {
        n.v.used = used;
        const props = { n, edit() {}, close() {}, openDNA() {} };
        await act(async () => {
          const component = React.createElement(PathDetail, props);
          if (view) view.update(component);
          else view = create(component);
        });
        const find = (className) => view.root.findByProps({ className });
        const wheel = find("wheel29");
        const summary = find("board29");
        const book = find("folio42 advanced42");
        const zones = view.toJSON().children;
        assert.deepEqual(
          zones.slice(0, 3).map((z) => z.props.className),
          ["wheel29", "board29", "folio42 advanced42"],
        );
        assert.equal(summary.findByProps({ className: "castBtn29" }).props.disabled, !Rule.canPrepare(n, 0));
        assert.ok(book.findByProps({ className: "spells42" }));
        const targets = wheel.findAllByProps({ className: "rune29" });
        assert.equal(targets.length, 6);
        assert.ok(targets.every((x) => x.props.disabled === (used || key.length === 3)));
        for (const [width, height] of [
          [360, 800],
          [390, 844],
          [1280, 800],
        ]) {
          const px = width <= 540 ? 240 : 260;
          const coordinate = (v) => 28 + ((px - 56) * parseFloat(v)) / 100;
          const centers = targets.map(({ props: { style } }) => [
            coordinate(style.left),
            coordinate(style.top),
          ]);
          centers.push([px / 2, px / 2]);
          for (const [i, [x, y]] of centers.entries()) {
            // Include the two-pixel bevel as well as the target itself.
            assert.ok(x >= 28 && x <= px - 28 && y >= 26 && y <= px - 26, width + "x" + height);
            for (const [a, b] of centers.slice(0, i)) {
              assert.ok(Math.abs(x - a) >= 56 || Math.abs(y - b) >= 52);
            }
          }
        }
      }
    }
  } finally {
    if (view) await act(async () => view.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

test("V42.2 · meter values, partial segments and tiny sprite color budgets", async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  let view;
  try {
    for (const [path, key, value, max, segments] of [
      [1, "ice", 1, 5, 5],
      [2, "ap", 5, 6, 6],
      [4, "blood", 4, 40, 10],
      [4, "blood", 7, 40, 10],
      [0, "heat", 33, 100, 20],
      [6, "rage", 100, 100, 20],
    ]) {
      const n = start(0, profile(), path, 59);
      n.v[key] = value;
      await act(async () => {
        const component = React.createElement(PathDetail, { n, edit() {}, close() {}, openDNA() {} });
        if (view) view.update(component);
        else view = create(component);
      });
      const meter = view.root.findByProps({ role: "meter" });
      assert.equal(meter.props["aria-valuenow"], value);
      assert.equal(meter.props["aria-valuemax"], max);
      assert.equal(meter.children.length, segments);
      if (path === 1 || path === 2) {
        assert.equal(meter.findAllByProps({ "data-lit": true }).length, value);
      } else {
        const filled = meter.findAllByType("span").reduce((v, el) => v + parseFloat(el.props.style.width), 0);
        assert.equal((filled * max) / (100 * segments), value);
      }
    }
    for (let i = 0; i < 8; i++) {
      const src = fs.readFileSync(new URL("../public/icons/units/u" + i + ".svg", import.meta.url), "utf8");
      assert.match(src, /viewBox="0 0 24 24" shape-rendering="crispEdges"/);
      assert.match(src, /#1b1426/);
      assert.ok(new Set(src.match(/#[a-f0-9]{6}/g)).size <= 5);
    }
  } finally {
    if (view) await act(async () => view.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

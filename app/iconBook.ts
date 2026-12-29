// Catalog built from the same tooltips and rules as the battle console.
// The guide is created on demand; the home screen doesn't preload an atlas.
export const glyph = (key: string) => "/icons/atlas/" + key + ".svg";
export const commandIcon = (path: number, slot: number) => glyph("cmd" + path + "-" + slot);
export const states28: Record<string, [string, string]> = {
  shield: ["เกราะ", "หักดาเมจก่อนเสีย HP ยกเว้นท่าเจาะเกราะ"],
  cold: ["เย็นจัด", "สะสมให้ครบ 3 ชั้นเพื่อแช่แข็งศัตรู"],
  burn: ["ติดไฟ", "ศัตรูเสีย HP จากไฟ ใช้ท่าระเบิดไฟเพื่อเร่งดาเมจ"],
  venom: ["พิษ", "สะสมหลายชั้นเพื่อเพิ่มดาเมจพิษและใช้ควันพิษ"],
  bleed: ["เลือดไหล", "ทำดาเมจต่อเนื่องและช่วยให้กลืนง่ายขึ้นเมื่อมีคู่ดูดเลือดกับกลืนกิน"],
  mark: ["รอยล่า", "เพิ่มเกณฑ์กลืน 15% สายกลืนกินสะสมรอยล่าเพื่อรับ DNA"],
  phase: ["เปลี่ยนเฟส", "บอสเปลี่ยนท่าเมื่อ HP ต่ำกว่า 50% และเข้าสู่เฟสสุดท้ายเมื่อต่ำกว่า 28%"],
  stun: ["แช่แข็ง", "ข้ามการออกท่าของศัตรู หากบอสยังไม่ติดภูมิคุ้มกัน"],
  smog: ["ควันพิษ", "ชาร์จครั้งถัดไปของเป้าหมายเบาลง 50%"],
  link: ["คู่ประสาน", "เอาชนะตัวช่วยหรือแช่แข็งเพื่อหยุดการประสาน"],
  mini: ["มินิบอส", "ชนะในชั้นที่ 7 ของเขตเพื่อเปิดทางกลางสู่บอสลับชั้นที่ 9 ในโหมด 60 ชั้นและ Endless"],
  hidden: ["บอสลับ", "ทางเลือกก่อนบอสประจำเขต ชนะรับโบนัส 75 ทองและเลือกการ์ดได้หนึ่งใบ"],
};
export type GuideItem = { group: string; image: string; name: string; line: string; detail: string };
export function catalog(Q: typeof import("./quest"), UX: typeof import("./ux")) {
  const entries: GuideItem[] = [];
  const add = (group: string, image: string, name: string, line: string, detail: string) =>
    entries.push({ group, image, name, line, detail });
  const expedition = (key: string) => "/icons/expedition/" + key + ".svg";
  Q.titles.forEach((path, t) => {
    Q.skillNames[t].forEach((name, k) =>
      add(
        "สกิล",
        UX.skillIcon(t * 4 + k),
        name,
        path + " · " + UX.roleTag[k],
        UX.skillShortDesc(t * 4 + k, t === 4) + " · " + Q.perks[t],
      ),
    );
    add(
      "สกิล",
      UX.skillIcon(-3, t),
      Q.ultNames[t],
      path + " · ไม้ตาย",
      UX.skillShortDesc(-3) + " · " + Q.perks[t],
    );
    add("กลไก", expedition("tech" + t), Q.mechanics[t], path, Q.fieldGuide[t]);
    Q.actions[t].forEach((name, k) =>
      add(
        "กลไก",
        commandIcon(t, k),
        name,
        path + " · คำสั่ง",
        UX.pathGuides[t].actionTips[k] || Q.fieldGuide[t],
      ),
    );
    for (let b = t + 1; b < 12; b++) {
      const star = Q.synergies.findIndex(([x, y]) => (x === t && y === b) || (x === b && y === t));
      const [move, tip] = star >= 0 ? Q.duoFusions[star] : Q.hybridPair(t, b);
      add(
        "Fusion",
        UX.pairIcon(t, b, star),
        star >= 0 ? "★ " + Q.synergies[star][2] : move,
        path + " + " + Q.titles[b],
        (star >= 0 ? move + " · " : "") + tip + " · พัก 4 ตา",
      );
    }
  });
  for (const [i, name] of ["กระแทกเมือก", "เกราะเจล", "กลืนกิน"].entries()) {
    const key = [-1, -2, -4][i];
    add("สกิล", UX.skillIcon(key), name, "ท่าพื้นฐาน", UX.skillShortDesc(key));
  }
  Object.entries(states28).forEach(([k, [name, tip]]) => add("สถานะ", glyph(k), name, "สนามต่อสู้", tip));
  Q.affixes.forEach((name, i) => add("สถานะ", expedition("elite" + i), name, "ศัตรูชั้นยอด", Q.affixTips[i]));
  [...Q.moves, "แช่แข็ง"].forEach((name, i) =>
    add("สถานะ", UX.intentIcon(i), name, "ท่าศัตรู", UX.intentHint[i].tip),
  );
  Q.modifiers.forEach((name, i) => add("สถานะ", expedition("weather" + i), name, "สภาพสนาม", Q.rules[i]));
  Q.organs.forEach((name, i) =>
    add(
      "DNA",
      UX.organIcon(i),
      name,
      "อวัยวะ",
      Q.organText(i, 1) +
        " · Lv.4 " +
        Q.organText(i, 4) +
        " · พบจาก " +
        Q.names.filter((_, id) => Q.organFor(id) === i).join(" / "),
    ),
  );
  Q.mutations.forEach((m, i) =>
    add(
      "DNA",
      glyph("mut" + i),
      m.name,
      "กลายพันธุ์ · สายกลืนกิน Lv.5",
      m.pair.map((k) => Q.organs[k]).join(" + ") + " · " + m.tip,
    ),
  );
  Q.feastNames.forEach((name, i) => add("แก่น", UX.mechIcon(i), name, "แก่นเดี่ยว", Q.feastTips[i]));
  Q.feastRecipes.forEach((f, i) =>
    add(
      "แก่น",
      "/icons/feasts/" + i + ".svg",
      f.name,
      "แก่นผสม",
      f.pair.map((k) => Q.feastNames[k]).join(" + ") + " · " + f.tip,
    ),
  );
  Q.skillMutations.forEach((branches, s) =>
    branches.forEach((b, j) =>
      add(
        "กลายสกิล",
        UX.bloomIcon(s, j),
        b.name,
        Q.titles[Q.path(s)] + " · " + Q.skillNames[Q.path(s)][s % 4],
        b.detail,
      ),
    ),
  );
  Q.relics.forEach(([name, tip], i) => add("สมบัติ", UX.relicIcon(i), name, "สมบัติ", tip));
  Q.originNodes.forEach(([name, tip], i) =>
    add(
      "พัฒนา",
      "/icons/legacy/node" + i + ".svg",
      name,
      (Q.isKey(i) ? "Keystone" : "ต้นกำเนิด") + " · " + Q.originBranches[Math.floor(i / 12)],
      tip,
    ),
  );
  Q.pathGifts.forEach((name, i) => {
    if (i)
      add(
        "พัฒนา",
        "/icons/legacy/gift" + i + ".svg",
        name,
        "Path Mastery",
        "ปลดล็อกเมื่อความชำนาญถาวรถึง Lv." + Q.pathLevels[i],
      );
  });
  Q.branches.forEach(([name, tip], i) => add("พัฒนา", UX.blessingIcon(i, 0), name, "วิวัฒนาการ", tip));
  Q.talentTree.forEach(([group, name, tip], i) =>
    add("พัฒนา", UX.talentIcon(i), name, "พรสวรรค์ · " + group, tip),
  );
  Q.wardrobe.forEach((slot, i) =>
    slot
      .slice(1)
      .forEach(([name, count], j) =>
        add(
          "พัฒนา",
          "/icons/style/" + (i * 5 + j) + ".svg",
          name,
          "ห้องแต่งตัว · " + Q.dressSlots[i],
          count ? "ปลดล็อกเมื่อมี " + count + " ความสำเร็จ" : "ใช้ได้ตั้งแต่เริ่มเล่น",
        ),
      ),
  );
  Q.achievements.forEach((obj, i) =>
    add("พัฒนา", "/icons/achievement/" + i + ".svg", obj.name, "ความสำเร็จ", obj.goal),
  );
  Q.titles.forEach((title, t) => {
    const [name, tip] = Q.masteryNodes(t)[4];
    add("พัฒนา", "/icons/mastery/" + t + ".svg", name, "Mastery · " + title, tip);
  });
  Q.oaths.forEach(([name, tip], i) => add("โลก", expedition("oath" + i), name, "Endless", tip));
  Q.journeys.forEach((row, i) => {
    for (let part = 0; part < 2; part++)
      add(
        "โลก",
        expedition("story" + (i * 2 + part)),
        row[part * 2],
        Q.zones[Math.floor(i / 2)] + " · ชั้น " + (part ? 8 : 5),
        row[part * 2 + 1],
      );
  });
  for (const kind of Object.keys(Q.rooms) as (keyof typeof Q.rooms)[])
    add("โลก", UX.roomIcon(kind), Q.rooms[kind][0], "ห้องบนแผนที่", Q.rooms[kind][1]);
  Q.modes.forEach(([name, tip], i) => add("โลก", UX.modeIcon(i), name, "โหมด", tip));
  const util = [
    ["fan", "กวาดหมู่", "ตีสกิลให้โดนทุกตัว ท่าหมู่เดิมจะแรงขึ้น"],
    ["pierce", "เจาะเกราะ", "เปลี่ยนเป็นท่าเดี่ยวทะลุเกราะและทำให้เลือดไหล"],
    ["forge", "โรงช่าง", "ตีแยกสาย ผสม DNA หรือวางเดิมพัน"],
    ["lab", "ผสม DNA", "ลดอวัยวะระดับ 2 ขึ้นไปหนึ่งขั้นเพื่อสร้างยีนคู่"],
    ["market", "ตลาดลับ", "ซื้อสมบัติหายากในห้องลับ"],
    ["letter", "รับงาน", "ชนะหนึ่งศึกในสองชั้นถัดไปแล้วไปพบคาราวาน"],
    ["wager", "เดิมพันทอง", "ชนะศึกในจำนวนตาที่กำหนดเพื่อรับทองสองเท่า"],
    ["training", "ฝึกบอส", "เลือกบอสและเฟสได้โดยไม่กระทบเซฟหรือคะแนน"],
  ];
  util.forEach(([key, name, tip]) => add("โลก", expedition(key), name, "ระหว่างทาง", tip));
  // Every visible icon has a searchable entry, including depleted resources.
  Q.zones.forEach((zone, z) => {
    const id = z * 6 + 5;
    add(
      "โลก",
      UX.biomeIcon(z),
      zone,
      "เขต " + (z + 1),
      "ผู้ครองเขต " + Q.names[id] + " · มินิบอส " + Q.names[38 + 4 * z] + " · บอสลับ " + Q.names[39 + 4 * z],
    );
    add("โลก", UX.bossCrest(id), Q.names[id], zone + " · ผู้ครองเขต", Q.patternFor(id)[1]);
    add(
      "โลก",
      UX.zoneEventIcon(z),
      "เหตุการณ์" + zone,
      "เรื่องราวประจำเขต",
      Q.journeys[2 * z][0] + " หรือ " + Q.journeys[2 * z + 1][0],
    );
  });
  Q.units.forEach((name, i) => add("บริวารและพืช", UX.unitIcon(i), name, "อัญเชิญ", Q.roles[i]));
  Q.plants.forEach((name, i) =>
    add(
      "บริวารและพืช",
      UX.plantIcon(i),
      name,
      "พฤกษา",
      ["ฟื้น HP", "สร้างเกราะหนาม", "สะสมพิษ", "ผลิต MP", "โจมตีศัตรู"][i],
    ),
  );
  Q.runes.forEach((name, i) =>
    add("กลไก", UX.runeIcon(i), "รูน" + name, "เวทมนตร์", "ใช้รูนตามลำดับเพื่อเลือกรูปแบบคาถา"),
  );
  Q.reagents.forEach((name, i) =>
    add("กลไก", UX.reagentIcon(i), "สารสี" + name, "พิษ", "เลือกส่วนผสมสำหรับปรุงยาในหม้อ"),
  );
  Q.actions[5].forEach((name, i) =>
    add("กลไก", UX.stanceIcon(i), name, "เกราะ · ท่าตั้งรับ", UX.pathGuides[5].actionTips[i]),
  );
  Q.orders.forEach((name, i) =>
    add(
      "กลไก",
      UX.mechCrtIcon((["banner_atk", "banner_def", "banner_focus"] as const)[i]),
      name,
      "คำสั่งบริวาร",
      ["กระจายการโจมตี", "รับความเสียหายแทน 45%", "รุมโจมตีเป้าหมายที่เลือก"][i],
    ),
  );
  [0, 1, 2, 3, 5, 6].forEach((n, i) => {
    const [name, tip] = Q.masteryNodes(0)[n];
    add(
      "พัฒนา",
      "/icons/mastery/" + (12 + i) + ".svg",
      n === 2 ? "เร่งจังหวะ" : n === 3 ? "ตั้งหลัก" : name,
      "Mastery",
      n === 2
        ? "เพิ่มเกจไม้ตายเมื่อใช้สกิลสายหลัก โบนัสต่างกันตามสาย"
        : n === 3
          ? "ใช้เกราะเจลเพื่อฟื้น HP และรับผลตามสาย"
          : tip,
    );
  });
  add(
    "พัฒนา",
    "/icons/mastery/18.svg",
    "พรสวรรค์ถาวร",
    "นักผจญภัย",
    "ใช้แต้มอัปเกรดข้ามรอบ คืนแต้มได้ในคลังข้อมูล",
  );
  const set = (group: string, folder: string, rows: string[][]) =>
    rows.forEach(([key, name, tip]) => add(group, "/icons/" + folder + "/" + key + ".svg", name, group, tip));
  set("กลไก", "mech", [
    ["ap_dim", "AP ว่าง", "สะสมแต้มเพื่อใช้คำสั่งสายฟ้า"],
    ["ap_lit", "AP พร้อมใช้", "แต้มจังหวะที่สะสมไว้"],
    ["ap_rush", "เร่งจังหวะ", "ต่อท่าในเทิร์นเดียว"],
    ["blood_drop", "เลือดสำรอง", "จ่ายเลือดเพื่อสร้างเกราะหรือหอกเลือด"],
    ["dna_empty", "ช่อง DNA ว่าง", "ใส่อวัยวะได้จากคลัง DNA"],
    ["flame_dim", "เตาเย็น", "โจมตีด้วยไฟเพื่อสะสมความร้อน"],
    ["flame_lit", "เตาร้อน", "ระบายความร้อนหรือจุดระเบิด"],
    ["ice_dim", "ช่องผลึกว่าง", "สะสมความเย็นด้วยท่าน้ำแข็ง"],
    ["ice_lit", "ผลึกเย็น", "ทุบผลึกหรือใช้แช่แข็ง"],
    ["rage_skull", "โทสะ", "โจมตีหรือโดนโจมตีเพื่อสะสมโทสะ"],
    ["soil_empty", "แปลงว่าง", "เลือกเมล็ดแล้วปลูกพืช"],
    ["stealth_cloak", "ซ่อนตัว", "หลบการโจมตีและเตรียมลอบสังหาร"],
  ]);
  set("กลไก", "mech-crt", [
    ["cauldron", "หม้อปรุงยา", Q.fieldGuide[3]],
    ["chalice", "ถ้วยโลหิต", Q.fieldGuide[4]],
    ["radar", "จังหวะรับ", Q.fieldGuide[5]],
    ["eyes_stealth", "ดวงตาเงา", Q.fieldGuide[9]],
    ["dna_helix", "เกลียว DNA", Q.fieldGuide[11]],
  ]);
  set("หน้าจอ", "hud", [
    ["bag", "บิลด์", "ตรวจสกิล สมบัติ และ DNA ของรอบนี้"],
    ["chain_lock", "ล็อก", "ต้องผ่านเงื่อนไขก่อนใช้งาน"],
    ["codex", "คลังข้อมูล", "เปิดสมุดสะสมและคำอธิบาย"],
    ["coin", "ทอง", "ใช้ที่ร้านค้าและโรงช่าง"],
    ["crown", "มงกุฎ", "สัญลักษณ์ของผู้ครองเขต"],
    ["heart", "HP", "พลังชีวิต เหลือศูนย์จะแพ้"],
    ["log", "บันทึกการต่อสู้", "ดูผลของท่าล่าสุด"],
    ["mana", "MP", "พลังที่ใช้ร่ายสกิล"],
    ["pause", "พักเกม", "เปิดเมนูหยุดชั่วคราว"],
    ["settings", "ตั้งค่า", "ปรับเสียง คุณภาพภาพ และการเคลื่อนไหว"],
    ["shield", "เกราะ", "ลดความเสียหายที่จะเข้า HP"],
    ["sound_off", "ปิดเสียง", "แตะเพื่อเปิดเสียง"],
    ["sound_on", "เปิดเสียง", "แตะเพื่อปิดเสียง"],
    ["trophy", "คะแนน", "ใช้จัดอันดับผลการเล่น"],
  ]);
  set("หน้าจอ", "atlas", [
    ["book", "คู่มือไอคอน", "เลือกหมวดหรือค้นหาด้วยชื่อ แล้วแตะภาพเพื่ออ่านรายละเอียด"],
  ]);
  set("หน้าจอ", "core", [
    ["heal", "ฟื้นฟู", "เติมพลังชีวิต"],
    ["potion", "ยา", "เติมทรัพยากรระหว่างทาง"],
    ["power", "ดูดซับพลัง", "รับพลังจากศัตรูที่ชนะ"],
    ["relic", "สมบัติ", "เปลี่ยนรูปแบบการเล่นของรอบนี้"],
    ["rune", "รูน", "เพิ่มพลังเวทและสกิล"],
  ]);
  set("หน้าจอ", "shop", [
    ["s0", "รักษา", "ใช้ทองฟื้น HP"],
    ["s1", "เสบียง", "เติมทรัพยากรก่อนต่อสู้"],
    ["s2", "เพิ่มพลังชีวิต", "เพิ่ม HP สูงสุด"],
    ["s3", "ซื้อ DNA", "รับหรือต่อยอด DNA"],
    ["s4", "ฝึกท่า", "เรียนสกิลหรือรับพร"],
    ["s5", "โรงตีเหล็ก", "ใช้ทองพัฒนาสมบัติ"],
  ]);
  return entries;
}

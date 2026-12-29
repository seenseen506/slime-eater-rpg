import { useState, type CSSProperties } from "react";
import * as Q from "./quest";
import * as UX from "./ux";
import { pixels } from "./pixel381";

export function PixelArt({ name, size }: { name: string; size: number }) {
  return (
    <svg
      className="art381"
      data-sprite={name}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {pixels[name].map(([fill, d], i) => (
        <path key={i} fill={fill} d={d} />
      ))}
    </svg>
  );
}

function PathArt({ id, level, size }: { id: number; level: number; size: number }) {
  const [failed, setFailed] = useState(-1);
  if (level >= 3 || failed === id) return <PixelArt name={"crest" + id} size={size} />;
  return (
    <img
      className="art381"
      alt=""
      src={"/v9/s" + id + ".webp"}
      width={size}
      height={size}
      loading="eager"
      onError={() => setFailed(id)}
    />
  );
}

export const badgeImage = (id: number) => "/legacy34/crest" + id + ".svg";
const nodeArt = (id: number) => "/icons/legacy/node" + id + ".svg";
const hues = ["#ff997d", "#7cc9ff", "#d7acff", "#ff9edf", "#ffdb70", "#92f7bd"];
type Props = {
  p: Q.Profile;
  initial: number;
  paths: boolean;
  edit: (apply: (p: Q.Profile) => void, notice?: string) => void;
  preview: (id: number) => void;
};
export function LegacyPanel(props: Props) {
  const [path, select] = useState(props.paths);
  return (
    <section className="legacy343">
      <h2>{path ? "ความชำนาญถาวร" : "ต้นไม้ต้นกำเนิด"}</h2>
      <div className="tabs343">
        <button aria-pressed={!path} onClick={() => select(false)}>
          Origin Tree
        </button>
        <button aria-pressed={path} onClick={() => select(true)}>
          Path Mastery
        </button>
      </div>
      {path ? <Mastery {...props} /> : <Tree {...props} />}
      <p className="note343">
        บันทึกอัตโนมัติในเซฟนี้ · พลังใหม่ใช้เมื่อเริ่มรอบถัดไป ยกเว้นรายวันและสนามฝึก
      </p>
    </section>
  );
}
function Tree({ p, edit }: Props) {
  const [id, select] = useState(0),
    [slot, setSlot] = useState(0),
    [ask, confirm] = useState("");
  const m = p.legacy!,
    k = m.kit,
    b = Math.floor(id / 12),
    preset = m.presets[slot];
  const owned = k.nodes.includes(id),
    key = Q.isKey(id),
    on = k.keys.includes(id),
    reason = Q.originReason(p, id);
  const toggle = () =>
    edit((d) => {
      Q.toggleNode(d, id);
    });
  const action = (code: string, fn: (d: Q.Profile) => void, msg: string) => {
    if (ask !== code) {
      confirm(code);
      return;
    }
    confirm("");
    edit(fn, msg);
  };
  const index = b * 12;
  return (
    <div className="origin343" style={{ "--glow": hues[b] } as CSSProperties}>
      <div className="summary343">
        <b>{p.pts} แต้มว่าง</b>
        <span>เรียน {k.nodes.length}/72</span>
        <span>Keystone {k.keys.length}/2</span>
      </div>
      {m.returned > 0 && (
        <button
          className="credit343"
          onClick={() =>
            edit((d) => {
              d.legacy!.returned = 0;
            })
          }
        >
          คืนแต้มเดิมครบ {m.returned} แต้มแล้ว · รับทราบ ✓
        </button>
      )}
      <div className="branches343">
        {Q.originBranches.map((name, i) => (
          <button
            key={name}
            aria-pressed={b === i}
            onClick={() => {
              select(i * 12);
              confirm("");
            }}
          >
            <img alt="" src={nodeArt(12 * i)} />
            {name}
            <em>{k.nodes.filter((n) => Math.floor(n / 12) === i).length}</em>
          </button>
        ))}
      </div>
      <div className="canopy343" aria-label={"แขนง" + Q.originBranches[b]}>
        {[[0], [1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11]].map((row, r) => (
          <div key={r}>
            {row.map((j) => {
              const n = index + j,
                bought = k.nodes.includes(n),
                lit = k.keys.includes(n),
                open = !Q.nodeRequirement(k, n);
              return (
                <button
                  key={n}
                  aria-pressed={id === n}
                  data-kind={lit ? "active" : bought ? "bought" : open ? "open" : "locked"}
                  aria-label={Q.originNodes[n][0]}
                  aria-description={
                    lit ? "Keystone กำลังใช้งาน" : bought ? "เรียนแล้ว" : open ? "เรียนได้" : "ล็อก"
                  }
                  data-tip={
                    Q.originNodes[n][0] +
                    " · " +
                    Q.originNodes[n][1] +
                    (bought ? "" : " · " + (Q.nodeRequirement(k, n) || "เรียนได้"))
                  }
                  onClick={() => {
                    select(n);
                    confirm("");
                  }}
                >
                  <img alt="" src={nodeArt(n)} />
                  <span>{Q.originNodes[n][0]}</span>
                  {bought && (
                    <i className="learned381" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 18 18">
                        <circle
                          cx="9"
                          cy="9"
                          r="8"
                          fill="#10463f"
                          stroke={lit ? "#ffda79" : "#fff1ce"}
                          strokeWidth="2"
                        />
                        <path
                          d="M5 9l2.5 2.5L13 6"
                          fill="none"
                          stroke="#fff1ce"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </i>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="tip343" aria-live="polite">
        <b>
          {key ? "★ Keystone · " : ""}
          {Q.originNodes[id][0]}
        </b>
        <span>{Q.originNodes[id][1]}</span>
        <div className="tabs343">
          <button disabled={!!reason} onClick={toggle}>
            {reason || (owned ? "คืน 1 แต้ม" : "เรียน · 1 แต้ม")}
          </button>
          {key && owned && (
            <button
              aria-pressed={on}
              disabled={!on && k.keys.length >= 2}
              onClick={() =>
                edit((d) => {
                  Q.toggleKey(d, id);
                })
              }
            >
              {on ? "ถอด Keystone" : k.keys.length >= 2 ? "เต็ม 2 ช่อง" : "เปิดใช้งาน"}
            </button>
          )}
        </div>
      </div>
      {k.keys.length > 0 && (
        <div className="keys343">
          ใช้อยู่{" "}
          {k.keys.map((n) => (
            <button key={n} onClick={() => select(n)}>
              <img src={nodeArt(n)} alt="" /> {Q.originNodes[n][0]}
            </button>
          ))}
        </div>
      )}
      <details className="sets343">
        <summary>ชุดพรสวรรค์ · บันทึกได้ 5 ชุด</summary>
        <div className="slots343">
          {m.presets.map((s, i) => (
            <button
              key={i}
              aria-pressed={i === slot}
              onClick={() => {
                setSlot(i);
                confirm("");
              }}
            >
              ชุด {i + 1}
              <small>{s ? s.nodes.length + " จุด" : "ว่าง"}</small>
            </button>
          ))}
        </div>
        {preset && (
          <p>
            {Q.originBranches
              .map((label, i) => {
                const n = preset.nodes.filter((j) => Math.floor(j / 12) === i).length;
                return n ? label + " " + n : "";
              })
              .filter(Boolean)
              .join(" · ") || "ต้นไม้ว่าง"}
            <br />
            {preset.keys.map((n) => "★ " + Q.originNodes[n][0]).join(" · ")}
          </p>
        )}
        <div className="tabs343">
          <button
            onClick={() => {
              if (preset)
                action(
                  "save",
                  (d) => {
                    Q.preset(d, slot, true);
                  },
                  "บันทึกทับแล้ว",
                );
              else
                edit((d) => {
                  Q.preset(d, slot, true);
                }, "บันทึกชุดแล้ว");
            }}
          >
            {ask === "save" ? "ยืนยันเขียนทับ" : preset ? "บันทึกทับ" : "บันทึกชุด " + (slot + 1)}
          </button>
          <button
            disabled={!preset || preset.nodes.length > p.pts + k.nodes.length}
            onClick={() => {
              confirm("");
              edit(
                (d) => {
                  Q.preset(d, slot, false);
                },
                "ใช้ชุด " + (slot + 1) + " แล้ว",
              );
            }}
          >
            ใช้ชุด {slot + 1}
          </button>
        </div>
      </details>
      <div className="tabs343">
        <button
          disabled={p.wallet.essence < 100 || p.pts + k.nodes.length >= 72}
          onClick={() =>
            action(
              "grow",
              (d) => {
                Q.growOrigin(d);
              },
              "ได้รับ 1 แต้ม",
            )
          }
        >
          {ask === "grow" ? "ยืนยันใช้ 100 เอสเซนส์" : "+1 แต้ม · 100 เอสเซนส์"}
        </button>
        <button
          disabled={!k.nodes.length}
          onClick={() =>
            action(
              "refund",
              (d) => {
                Q.refundOrigin(d);
              },
              "คืนครบทุกแต้มแล้ว",
            )
          }
        >
          {ask === "refund" ? "ยืนยันคืนแต้ม" : "คืนฟรี " + k.nodes.length + " แต้ม"}
        </button>
      </div>
      {ask && (
        <button className="cancel343" onClick={() => confirm("")}>
          ยกเลิก
        </button>
      )}
      <p className="note343">
        มี {p.wallet.essence} เอสเซนส์ · ได้แต้มจากเลเวลนักผจญภัยและความสำเร็จด้วย คืนแต้มฟรีได้เสมอ
        ชุดที่บันทึกไว้ยังอยู่
      </p>
    </div>
  );
}
function Mastery({ p, initial, edit, preview }: Props) {
  const [id, select] = useState(initial),
    [ask, confirm] = useState(false);
  const paths = p.legacy!.paths,
    e = paths[id],
    lv = Q.pathLevel(e.xp),
    start = Q.pathXpAt(lv),
    next = Q.pathXpAt(lv + 1);
  const patch = (changes: Partial<Q.PathEntry>) =>
    edit((d) => {
      Object.assign(d.legacy!.paths[id], changes);
    });
  const labels = [
    "ตรา" + Q.titles[id],
    "เลือกท่าที่จะได้ก่อนกำหนด",
    "สีออโรรา",
    Q.pathPassives[id],
    "เลือกกิ่งฟรีของ " + Q.skillNames[id][0],
    Q.awakened[id] + " · " + Q.ultGifts[id],
    "มงกุฎดารา",
    Q.pathTitles[id],
  ];
  return (
    <div className="path343">
      <div className="paths343">
        {Q.starters.map((i) => (
          <button
            key={i}
            aria-pressed={id === i}
            aria-label={Q.titles[i]}
            data-tip={Q.titles[i] + " · Lv." + Q.pathLevel(paths[i].xp) + " · " + paths[i].xp + " XP"}
            onClick={() => {
              select(i);
              confirm(false);
            }}
          >
            <PathArt id={i} level={Q.pathLevel(paths[i].xp)} size={36} />
            <small>Lv.{Q.pathLevel(paths[i].xp)}</small>
          </button>
        ))}
      </div>
      <div className="banner343">
        <PathArt id={id} level={lv} size={58} />
        <div>
          <b>
            {Q.titles[id]} · Lv.{lv} {lv === 30 ? "· " + Q.pathTitles[id] : ""}
          </b>
          <progress value={lv === 30 ? 1 : e.xp - start} max={lv === 30 ? 1 : next - start} />
          <span>
            {lv === 30
              ? "ชำนาญสูงสุด"
              : e.xp - start + " / " + (next - start) + " XP · อีก " + (next - e.xp) + " XP"}
          </span>
        </div>
      </div>
      <p className="note343">
        รับ XP เมื่อจบรอบ · สายหลัก 100% สายรอง 40% สนามฝึกไม่ให้ XP แยกจาก Mastery ในรอบ
      </p>
      <div className="tabs343">
        <button
          disabled={lv === 30 || !p.wallet.crystals}
          onClick={() => {
            if (!ask) {
              confirm(true);
              return;
            }
            confirm(false);
            edit((d) => {
              Q.trainPath(d, id);
            }, "ฝึกเพิ่มแล้ว");
          }}
        >
          {ask ? "ยืนยันใช้ 1 ผลึก" : "ฝึก +60 XP · 1 ผลึก (" + p.wallet.crystals + ")"}
        </button>
        <button
          onClick={() => {
            if (ask) confirm(false);
            else preview(id);
          }}
        >
          {ask ? "ยกเลิก" : "ดูโมเดล 3D"}
        </button>
      </div>
      {Q.pathLevels.map((goal, j) => {
        const unlocked = lv >= goal;
        const toggle = goal === 8 ? "palette" : goal === 20 ? "ultimate" : goal === 25 ? "charm" : null;
        return (
          <div key={goal} className="reward343" data-open={unlocked}>
            <div>
              <PixelArt name={j === 0 ? "crest" + id : "gift" + j} size={48} />
              <span>
                <b>
                  Lv.{goal} · {Q.pathGifts[j]}
                </b>
                <small>{labels[j]}</small>
              </span>
              {toggle && unlocked ? (
                <button aria-pressed={e[toggle]} onClick={() => patch({ [toggle]: !e[toggle] })}>
                  {e[toggle] ? "ใช้อยู่" : "เปิดใช้"}
                </button>
              ) : (
                <i>{unlocked ? "✓" : "ล็อก"}</i>
              )}
            </div>
            {unlocked && goal === 5 && (
              <div className="tabs343">
                {[0, 1, 2].map((k) => (
                  <button key={k} aria-pressed={e.starter === k} onClick={() => patch({ starter: k })}>
                    {k ? Q.skillNames[id][k] : "ค่าเดิม"}
                  </button>
                ))}
              </div>
            )}
            {unlocked && goal === 15 && (
              <div className="bloom343">
                {Q.skillMutations[id * 4].map((branch, i) => (
                  <button
                    key={i}
                    aria-pressed={e.bloom === i}
                    onClick={() => patch({ bloom: e.bloom === i ? -1 : i })}
                  >
                    <img src={UX.bloomIcon(id * 4, i)} alt="" />
                    <span>
                      {branch.name}
                      <small>{branch.detail}</small>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function DnaPresets({ p, edit, choose }: Pick<Props, "p" | "edit"> & { choose: (i: number) => void }) {
  const [pending, ask] = useState<{ index: number; action: "save" | "delete" } | null>(null);
  const lab = p.research!;
  const apply = (index: number, action: "save" | "load" | "delete") => {
    if (action !== "load" && p.dnaSets?.[index] && (pending?.index !== index || pending.action !== action)) {
      ask({ index, action });
      return;
    }
    const id = p.dnaSets?.[index]?.[0]?.id;
    edit(
      (d) => {
        Q.dnaPreset(d, index, action);
      },
      (action === "save" ? "บันทึก" : action === "delete" ? "ลบ" : "เลือก") +
        "ชุด DNA " +
        (index + 1) +
        " แล้ว",
    );
    if (action === "load" && id !== undefined) choose(id);
    ask(null);
  };
  return (
    <details
      className="dnaPresets349"
      onToggle={(e) => {
        if (!e.currentTarget.open) ask(null);
      }}
    >
      <summary>ชุด DNA ของฉัน · {p.dnaSets?.filter(Boolean).length ?? 0}/3</summary>
      {[0, 1, 2].map((i) => {
        const set = p.dnaSets?.[i];
        const same =
          set &&
          set.length === lab.loadout.length &&
          set.every((a, j) => a.id === lab.loadout[j].id && a.level === lab.loadout[j].level);
        return (
          <div className="dnaRow349" key={i}>
            <div>
              <b>ชุด {i + 1}</b>{" "}
              {set ? "· งบ " + Q.budgetUsed({ ...lab, loadout: set }) + "/" + Q.dnaBudget : "· ว่าง"}
              {set && (
                <small>{set.map((s) => Q.organs[Q.organFor(s.id)] + " Lv." + s.level).join(" · ")}</small>
              )}
            </div>
            {pending?.index === i ? (
              <>
                <button onClick={() => ask(null)}>ยกเลิก</button>
                <button className="confirm349" onClick={() => apply(i, pending.action)}>
                  ยืนยัน{pending.action === "delete" ? "ลบ" : "บันทึกทับ"}ชุด {i + 1}
                </button>
              </>
            ) : (
              <>
                {set && (
                  <button
                    aria-label={"เรียกใช้ชุด " + (i + 1)}
                    disabled={!!same}
                    onClick={() => apply(i, "load")}
                  >
                    {same ? "ใช้อยู่" : "ใช้ชุดนี้"}
                  </button>
                )}
                <button
                  disabled={!lab.loadout.length || !!same}
                  aria-label={"บันทึกชุด DNA " + (i + 1)}
                  onClick={() => apply(i, "save")}
                >
                  {set ? "บันทึกทับ" : "บันทึกชุด"}
                </button>
                {set && (
                  <button aria-label={"ลบชุด DNA " + (i + 1)} onClick={() => apply(i, "delete")}>
                    ลบ
                  </button>
                )}
              </>
            )}
          </div>
        );
      })}
    </details>
  );
}

export function ResearchLab({
  p,
  edit,
  children,
}: Pick<Props, "p" | "edit"> & { children: React.ReactNode }) {
  const lab = p.research!;
  const [pin, setPin] = useState(false);
  const [query, search] = useState("");
  const [id, select] = useState(() => lab.loadout[0]?.id ?? lab.stars.findIndex((n) => n > 0));
  const [ask, confirm] = useState(false);
  const focus = Math.max(id, 0),
    z = Q.speciesZone(focus),
    rank = lab.stars[focus],
    rankLabel = Q.rankTitle(focus),
    organ = Q.organFor(focus);
  const cost = Q.starPrices[rank],
    balance = p.wallet.research;
  const choose = (i: number) => {
    select(i);
    confirm(false);
  };
  const hits = query.trim() ? Q.findSpecies(query) : null;
  const focusSpecies = (i: number) => {
    search("");
    choose(i);
  };
  const equip = (i: number, level: number) => {
    confirm(false);
    edit(
      (d) => {
        Q.setSample(d, i, level);
      },
      level ? "จัดชุดเริ่มต้นแล้ว" : "ถอด DNA แล้ว",
    );
  };
  return (
    <section className="legacy343 lab344">
      <h2>ห้องทดลอง DNA</h2>
      <div className="tabs343">
        <button
          aria-pressed={!pin}
          onClick={() => {
            setPin(false);
            confirm(false);
          }}
        >
          วิจัย · {lab.stars.filter(Boolean).length}/{Q.names.length}
        </button>
        <button
          aria-pressed={pin}
          onClick={() => {
            setPin(true);
            confirm(false);
          }}
        >
          แหล่งล่าและหมุด
        </button>
      </div>
      {pin ? (
        children
      ) : (
        <>
          <div className="kit344">
            <div className="summary343">
              <b>
                ชุดเริ่มต้น · งบ {Q.budgetUsed(lab)}/{Q.dnaBudget}
              </b>
              <span>
                <img src="/legacy34/research.svg" alt="" />
                {balance} แต้มวิจัย
              </span>
            </div>
            <div className="tray344">
              {[0, 1, 2].map((j) => {
                const s = lab.loadout[j];
                return s ? (
                  <button
                    key={j}
                    aria-label={"ถอด " + Q.organs[Q.organFor(s.id)]}
                    onClick={() => equip(s.id, 0)}
                  >
                    <img alt="" src={UX.organIcon(Q.organFor(s.id))} />
                    <span>Lv.{s.level} ×</span>
                  </button>
                ) : (
                  <span key={j}>ช่อง {j + 1}</span>
                );
              })}
            </div>
            {lab.loadout.length > 0 && (
              <small className="equipped344">
                {lab.loadout.map((s) => Q.organs[Q.organFor(s.id)]).join(" · ")}
              </small>
            )}
            <small>
              {lab.loadout.length ? "แตะ DNA ในช่องเพื่อถอด" : "เลือกสายพันธุ์ด้านล่างเพื่อใส่ DNA"}
              <br />
              ใช้กับรอบใหม่ ยกเว้นรายวันและสนามฝึก
            </small>
          </div>
          <DnaPresets p={p} edit={edit} choose={focusSpecies} />
          <div className="search349">
            <input
              type="search"
              value={query}
              placeholder="ค้นหาศัตรู อวัยวะ หรือผล DNA ทุกเขต"
              aria-label="ค้นหา DNA ทุกเขต"
              onChange={(e) => {
                search(e.target.value);
                confirm(false);
              }}
            />
            {hits && <button onClick={() => search("")}>ล้าง</button>}
          </div>
          {hits ? (
            <div className="results349">
              <small role="status">
                {hits.length ? "พบ " + hits.length + " สายพันธุ์" : "ไม่พบสายพันธุ์ ลองเปลี่ยนคำค้น"}
              </small>
              {hits.map((n) => (
                <button key={n} onClick={() => focusSpecies(n)}>
                  <img src={"/v9/m" + n + ".webp"} alt="" />
                  <div>
                    {Q.names[n]} · {lab.stars[n] ? "★" + lab.stars[n] : "ยังไม่พบ"}
                    <small>
                      {Q.organs[Q.organFor(n)]} · {Q.zones[Q.speciesZone(n)]}
                    </small>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="summary343">
                <b>เลือกสายพันธุ์</b>
                <select
                  aria-label="เขตวิจัย"
                  value={z}
                  onChange={(e) => choose(Q.speciesIn(+e.target.value)[0])}
                >
                  {Q.zones.map((name, i) => (
                    <option key={i} value={i}>
                      {name} · {Q.speciesIn(i).filter((n) => lab.stars[n]).length}/{Q.speciesIn(i).length}
                    </option>
                  ))}
                </select>
              </div>
              <div className="samples344">
                {Q.speciesIn(z).map((n) => (
                  <button
                    key={n}
                    data-tip={Q.names[n] + " · " + lab.stars[n] + " ดาว · " + Q.organs[Q.organFor(n)]}
                    aria-label={Q.names[n] + " " + lab.stars[n] + " ดาว"}
                    data-found={!!lab.stars[n]}
                    aria-pressed={focus === n}
                    onClick={() => choose(n)}
                  >
                    <img src={"/v9/m" + n + ".webp"} alt="" />
                    <span>{lab.stars[n] ? "★" + lab.stars[n] : "?"}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="tip343" hidden={!!hits} aria-live="polite">
            <div className="specimen344">
              <img alt="" src={"/v9/m" + focus + ".webp"} />
              <div>
                <b>{Q.names[focus]}</b>
                <div>
                  <span className="stars381" aria-label={rank + " จาก 5 ดาว"}>
                    {"★".repeat(rank) + "☆".repeat(5 - rank)}
                  </span>
                  {rankLabel && " · " + rankLabel}
                </div>
              </div>
            </div>
            <div className="tissue344">
              <img src={UX.organIcon(organ)} alt="" />
              <b>{Q.organs[organ]}</b>
            </div>
            {!rank ? (
              <span>พบศัตรูตัวนี้เพื่อรับดาวแรกและเปิดใช้ DNA ระดับ 1</span>
            ) : (
              <>
                {[1, 2, 3].map((l) => {
                  const price = Q.sampleCost(rank, l);
                  if (!price) return null;
                  const active = lab.loadout.some((s) => s.id === focus && s.level === l),
                    reason = Q.sampleIssue(lab, focus, l);
                  return (
                    <div key={l} className="level344">
                      <span>
                        Lv.{l} · {Q.organText(organ, l)}
                      </span>
                      <button
                        aria-pressed={active}
                        disabled={!!reason}
                        onClick={() => equip(focus, active ? 0 : l)}
                      >
                        {reason || (active ? "ถอด" : "ใส่") + " · งบ " + price}
                      </button>
                    </div>
                  );
                })}
                {rank === 5 ? (
                  <b>วิจัยครบ 5 ดาวแล้ว</b>
                ) : (
                  <>
                    <b>
                      ★{rank + 1} · {Q.starPerks[rank]}
                    </b>
                    <div className="tabs343">
                      <button
                        disabled={cost > balance}
                        onClick={() => {
                          if (!ask) {
                            confirm(true);
                            return;
                          }
                          confirm(false);
                          edit(
                            (d) => {
                              Q.researchStar(d, focus);
                            },
                            "วิจัยสำเร็จ ★" + (rank + 1),
                          );
                        }}
                      >
                        {cost > balance
                          ? "ขาดอีก " + (cost - balance) + " แต้มวิจัย"
                          : (ask ? "ยืนยันใช้ " : "วิจัย · ") + cost + " แต้ม"}
                      </button>
                      {ask && <button onClick={() => confirm(false)}>ยกเลิก</button>}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
          <details>
            <summary>ดาววิจัยกับระดับ DNA ต่างกันอย่างไร</summary>
            <p className="note343">
              ดาวถาวรแยกตามสายพันธุ์ ใช้แต้มวิจัยที่ได้เมื่อจบรอบจากการกลืนและการเก็บ DNA เพิ่ม เลือกอวัยวะได้
              3 ชนิด ห้ามซ้ำ แม้มาจากคนละสายพันธุ์ เปลี่ยนชุดได้ฟรี
            </p>
            {Q.starPerks.map((t, i) => (
              <div key={i}>
                ★{i + 1} · {t}
              </div>
            ))}
            <p className="note343">ระดับ DNA มีผลเฉพาะรอบนั้น เก็บอวัยวะซ้ำเพื่อพัฒนาได้ถึง Lv.4</p>
          </details>
        </>
      )}
    </section>
  );
}

export function Honors({ p, edit }: Pick<Props, "p" | "edit">) {
  const [filter, setFilter] = useState("ทุกหมวด"),
    [mode, setMode] = useState(0),
    [page, turn] = useState(0);
  const earned = new Set(p.achievements);
  const medals = Q.achievements.map((a, id) => ({
    ...a,
    id,
    group: a.group ?? "คลาสสิก",
    done: earned.has(id),
  }));
  const groups = ["ทุกหมวด", ...new Set(medals.map((a) => a.group))];
  const list = medals.filter(
    (a) => (filter === "ทุกหมวด" || a.group === filter) && (!mode || a.done === (mode === 2)),
  );
  const total = Math.max(1, Math.ceil(list.length / 8));
  const current = Math.min(total - 1, page);
  const next = Q.wardrobe
    .flatMap((slot, i) => slot.map(([name, count]) => ({ name, count, slot: i })))
    .filter((a) => a.count > earned.size)
    .sort((a, b) => a.count - b.count)[0];
  return (
    <section className="legacy343 honors345">
      <h3>
        ความสำเร็จ · {earned.size}/{medals.length}
      </h3>
      <progress aria-label="ความสำเร็จรวม" max={medals.length} value={earned.size} />
      <b>
        {next
          ? "อีก " + (next.count - earned.size) + " เหรียญ · " + Q.dressSlots[next.slot] + " " + next.name
          : "ปลดชุดแต่งตัวครบแล้ว"}
      </b>
      <small>ทุกเหรียญใช้เป็นฉายาได้ · หมวดคลาสสิกให้แต้มพรสวรรค์ +1 ครั้งแรก</small>
      <div className="tabs343">
        <select
          aria-label="หมวดความสำเร็จ"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            turn(0);
          }}
        >
          {groups.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select
          aria-label="สถานะความสำเร็จ"
          value={mode}
          onChange={(e) => {
            setMode(+e.target.value);
            turn(0);
          }}
        >
          {["ทั้งหมด", "ยังไม่สำเร็จ", "ได้แล้ว"].map((s, i) => (
            <option key={i} value={i}>
              {s}
            </option>
          ))}
        </select>
      </div>
      {list.slice(current * 8, current * 8 + 8).map((a) => {
        const active = p.dress?.title === a.id;
        return (
          <div className="honor345" key={a.id} data-earned={a.done}>
            <img src={"/icons/achievement/" + a.id + ".svg"} alt="" loading="lazy" />
            <span>
              <b>{a.name}</b>
              <small>{a.goal}</small>
            </span>
            {a.done ? (
              <button
                aria-pressed={active}
                onClick={() =>
                  edit(
                    (d) => {
                      d.dress!.title = active ? -1 : a.id;
                    },
                    active ? "ถอดฉายาแล้ว" : "ฉายา · " + a.name,
                  )
                }
              >
                {active ? "ถอด" : "ใช้ฉายา"}
              </button>
            ) : (
              <b>{a.target && a.progress ? Math.min(a.target, a.progress(p)) + "/" + a.target : "ล็อก"}</b>
            )}
          </div>
        );
      })}
      {!list.length && <p>ไม่มีรายการในตัวกรองนี้</p>}
      {total > 1 && (
        <div className="tabs343">
          <button disabled={!current} onClick={() => turn(current - 1)}>
            ก่อนหน้า
          </button>
          <span>
            {current + 1} / {total}
          </span>
          <button disabled={current + 1 >= total} onClick={() => turn(current + 1)}>
            ถัดไป
          </button>
        </div>
      )}
    </section>
  );
}

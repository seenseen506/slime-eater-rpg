"use client";

import type { CSSProperties, ReactNode } from "react";
import * as Q from "./quest";
import * as UX from "./ux";
import { translator, buildsEN42, type Language } from "./i18n";
import { commandIcon } from "./iconBook";

type Edit = (fn: (r: Q.Run) => void) => void;
type Props = {
  language?: Language;
  n: Q.Run;
  busy: boolean;
  onOpenTactics: () => void;
  onOpenArtifacts: () => void;
  onUpdate: Edit;
  onTriggerFusion: () => void;
};
type Variables = CSSProperties & Record<`--${string}`, string | number>;
const colors = [
  "#ff9954",
  "#85e0ff",
  "#ffe060",
  "#aeef68",
  "#ff8296",
  "#9fcfff",
  "#ff8165",
  "#91ed87",
  "#ffd576",
  "#c2a3ff",
  "#ebb0ff",
  "#65edcf",
];
const inks = [
  "#55211f",
  "#16375c",
  "#423421",
  "#254629",
  "#51162c",
  "#1b3753",
  "#4a1619",
  "#154937",
  "#50301c",
  "#291c50",
  "#382061",
  "#114945",
];
const times = (count: number) => Array.from({ length: count }, (_, i) => i);
const staged = (value: number, a: number, b: number, c: number) =>
  value >= c ? 3 : value >= b ? 2 : value >= a ? 1 : 0;
function artState(r: Q.Run) {
  const v = r.v;
  switch (r.primary) {
    case 0:
      return staged(v.heat, 25, 50, 75);
    case 1:
      return staged(v.ice, 1, 2, 4);
    case 2:
      return v.ap % 2 ? "ap" + v.ap : v.ap / 2;
    case 3:
      return v.mix ? Number(v.mix.slice(-1)) + 1 : 0;
    case 4:
      return staged(v.blood, 1, 15, 30);
    case 5:
      return v.parries === 2 && r.damage > 0 ? 3 : v.parries;
    case 6:
      return v.fury ? 3 : staged(v.rage, 40, 55, 100);
    case 7:
      return Math.max(0, ...v.garden.map((c) => c.age));
    case 8:
      return staged(v.army.length, 1, 4, 8);
    case 9:
      return v.hidden ? 3 : v.copies.length;
    case 10:
      return v.mix.length;
    default:
      return Math.min(3, v.body.length);
  }
}
const scene = (p: number, state: number | string) => "/paths/p" + p + "-" + state + ".svg";
export function Instrument({ p }: { p: number }) {
  return <img className="lobbyArt29" width="72" height="48" src={scene(p, 3)} alt="" />;
}

// Centers sit on the perimeter of the inset square. The outer 28px is reserved for hit targets.
const runePoints = [
  [50, 0],
  [93.3, 25],
  [93.3, 75],
  [50, 100],
  [6.7, 75],
  [6.7, 25],
];
const runeColors = ["#ff7345", "#78e4ff", "#88f395", "#ffdf60", "#66a8ff", "#d291ff"];
function RuneWheel({
  n,
  choose,
  disabled,
  expanded,
}: {
  n: Q.Run;
  choose: (k: number) => void;
  disabled: boolean;
  expanded: boolean;
}) {
  const code = n.v.mix;
  const points = [...code].map((d) => runePoints[+d]);
  const vertices = points.map((x) => x.join(",")).join(" ");
  return (
    <div className="wheel29" data-ready={code.length === 3}>
      <div className="socket422">
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          shapeRendering="crispEdges"
          fill="none"
          stroke="#ffe194"
        >
          <g strokeWidth="1.3">
            {points.map(([x, y], i) => (
              <path key={i} stroke={runeColors[+code[i]]} d={`M50 50 L${x} ${y}`} />
            ))}
            {points.length > 1 && (
              <polyline points={vertices + (points.length === 3 ? " " + points[0].join(",") : "")} />
            )}
          </g>
        </svg>
        {expanded &&
          runePoints.map(([x, y], i) => (
            <button
              key={i}
              className="rune29"
              type="button"
              style={{ left: x + "%", top: y + "%", "--rune": runeColors[i] } as Variables}
              aria-pressed={code.includes(String(i))}
              aria-label={"รูน" + Q.runes[i]}
              disabled={disabled || code.length >= 3}
              onClick={() => choose(i)}
            >
              <img src={UX.runeIcon(i)} alt="" />
              <small>{Q.runes[i]}</small>
            </button>
          ))}
        {!expanded &&
          runePoints.map(([x, y], i) => (
            <img
              alt=""
              key={i}
              src={UX.runeIcon(i)}
              style={{ left: x + "%", top: y + "%" }}
              data-lit={code.includes(String(i))}
            />
          ))}
        {expanded ? (
          <button
            type="button"
            className="reset29"
            disabled={disabled || code === n.v.sealed}
            onClick={() => choose(-1)}
          >
            ล้างรูน
          </button>
        ) : (
          <span className="gem29" />
        )}
      </div>
    </div>
  );
}

function formulaTip(n: Q.Run) {
  const key = n.primary === 3 ? [...n.v.mix].sort().join("") : n.v.mix;
  if (n.primary === 3 && key === "00" && n.v.mods.includes(9)) return "พิษ +16 · เกราะ +2";
  if (key === "000")
    return "ทะลุเกราะ " + Math.round((n.v.mods.includes(32) ? 12 : 7) * (1 + n.power * 0.027)) + " · ไฟ +2";
  if (Q.recipes[key]) return Q.recipes[key];
  return Q.runeText42(key);
}

function Mixture({ n, edit, busy, expanded }: { n: Q.Run; edit: Edit; busy: boolean; expanded: boolean }) {
  const { v } = n,
    p = n.primary,
    magic = p === 10,
    words = magic ? Q.runes : Q.reagents,
    size = magic ? 3 : 2;
  const icon = magic ? UX.runeIcon : UX.reagentIcon;
  const complete = v.mix.length === size;
  const choose = (i: number) => edit((x) => Q.choose(x, i));
  const disabled = busy || v.used;
  const label = Q.formula(n);
  const code = v.mix
    .split("")
    .map((s) => words[+s])
    .join(" · ");
  return (
    <div className="recipe29">
      <div className="mixture29" aria-live="polite">
        <span className="slots29" aria-label={code || "ว่าง"}>
          {times(size).map((i) => (
            <span key={i} data-sealed={!!v.sealed && i === 0}>
              {v.mix[i] !== undefined ? (
                <img key={v.mix[i]} src={icon(+v.mix[i])} alt={words[+v.mix[i]]} />
              ) : (
                i + 1
              )}
            </span>
          ))}
        </span>
        <strong>{label || (v.sealed ? "ผนึก · 1 MP" : magic ? "เลือกรูน 3 ครั้ง" : "ผสมสาร 2 ขวด")}</strong>
        {(!expanded || !magic) && (
          <button
            type="button"
            aria-label="ล้างสูตร"
            onClick={() => choose(-1)}
            disabled={disabled || v.mix === v.sealed}
          >
            ล้าง
          </button>
        )}
      </div>
      {(!expanded || !magic) && !complete && (
        <div className="elements29">
          {words.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={(magic ? "รูน" : "สารสี") + name}
              title={name}
              disabled={disabled}
              onClick={() => choose(i)}
            >
              <img src={icon(i)} alt="" />
              {!magic && <span>{name}</span>}
            </button>
          ))}
        </div>
      )}
      {complete && (
        <div className="mixTip29">
          {formulaTip(n)}
          {n.mp < Q.formulaCost(n) && !v.used ? " · MP ไม่พอ" : ""}
        </div>
      )}
      {expanded && magic && !complete && <small>{code || "แตะรูนรอบวง เรียงตามลำดับคาถา"}</small>}
    </div>
  );
}

function Track({
  value,
  max,
  marks = [],
  label,
}: {
  value: number;
  max: number;
  marks?: number[];
  label: string;
}) {
  const segments = max === 40 ? 10 : 20;
  const step = max / segments;
  return (
    <div
      className="track29"
      role="meter"
      aria-valuenow={value}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      {times(segments).map((i) => {
        const fill = Math.max(0, Math.min(step, value - i * step));
        return (
          <i key={i} data-mark={marks.includes(i * step)}>
            {fill > 0 && <span style={{ width: (100 * fill) / step + "%" }} />}
          </i>
        );
      })}
    </div>
  );
}
function HP({ value, max }: { value: number; max: number }) {
  return (
    <i className="life29">
      <b data-low={value * 3 < max} style={{ width: (100 * value) / max + "%" }} />
    </i>
  );
}
function readings(title: string, value: string, body: ReactNode, tip?: string) {
  return (
    <div className="reading29">
      <div className="row29" data-tip={tip}>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      {body}
      {tip && <small>{tip}</small>}
    </div>
  );
}
function forecast(r: Q.Run) {
  const move = Q.intent(r, r.enemies[r.target]);
  return { ...move, choice: move.type === 0 ? 0 : move.type === 1 ? 1 : 2 };
}
function Gauge({
  n,
  edit,
  busy,
  expanded,
  open,
}: {
  n: Q.Run;
  edit: Edit;
  busy: boolean;
  expanded: boolean;
  open: () => void;
}) {
  const { v, primary: p } = n,
    e = n.enemies[n.target];
  const field = Q.fieldStatus(n),
    state = field !== Q.fieldAction(n) ? field : "";
  switch (p) {
    case 0:
      return readings(
        v.echo42.inferno
          ? "คลั่งอีก " + v.echo42.inferno + " ตา"
          : v.echo42.floorFire
            ? "พื้นไฟ " + v.echo42.floorFire + " ตา"
            : v.heat >= 75
              ? "ระบายเพื่อกันชาร์จ"
              : "ความร้อน",
        v.heat + "° / 100°",
        <>
          <Track value={v.heat} max={100} marks={[25, 50, 75]} label="ความร้อน" />
          <div className="ticks29">
            {["25° ระบาย", "50° ระเบิด", "75° ไอน้ำ"].map((s, i) => (
              <span key={s} data-lit={v.heat >= (i + 1) * 25}>
                {s}
              </span>
            ))}
          </div>
        </>,
        state,
      );
    case 1:
      return readings(
        "ผลึก " + v.ice + "/5" + (e.cold ? " · เย็น " + e.cold : ""),
        "เกราะ +" + v.ice * (v.mods.includes(3) ? 4 : 2) + "/ตา",
        <div
          className="floe29"
          role="meter"
          aria-label="ผลึกเหมันต์"
          aria-valuenow={v.ice}
          aria-valuemin={0}
          aria-valuemax={5}
        >
          {times(5).map((i) => (
            <i key={i} data-lit={i < v.ice}>
              <img src={UX.mechToken(i < v.ice ? "ice_lit" : "ice_dim")} alt="" />
            </i>
          ))}
        </div>,
        state || "เย็น " + e.cold + "/3 · ใช้ 2 ผลึกแช่แข็ง",
      );
    case 2: {
      const prior = v.chain.at(-1);
      return readings(
        v.rush ? "ต่อสาย " + v.chain.length : "ประจุไฟฟ้า",
        v.ap + " / 6 AP",
        <div
          className="cells29"
          role="meter"
          aria-label="ประจุไฟฟ้า"
          aria-valuenow={v.ap}
          aria-valuemin={0}
          aria-valuemax={6}
        >
          {times(6).map((i) => (
            <i data-lit={i < v.ap} key={i} />
          ))}
        </div>,
        prior !== undefined && prior >= 0
          ? (prior % 2 ? "ขั้ว −" : "ขั้ว +") + " · สลับขั้วคืน 1 MP"
          : "เร่งจังหวะแล้วสลับท่า",
      );
    }
    case 3:
    case 10:
      return <Mixture n={n} edit={edit} busy={busy} expanded={expanded} />;
    case 4:
      return readings(
        v.echo42.bank ? "ฝาก " + v.echo42.bank + " · สำรอง" : "เลือดสำรอง",
        v.blood + " / 40",
        <Track label="เลือดสำรอง" value={v.blood} max={40} />,
        state || "HP " + n.hp + "/" + n.max + " · ใช้ท่าเลือดเติมสำรอง",
      );
    case 5: {
      const move = forecast(n);
      return readings(
        "แรงสะท้อน " + n.damage,
        "รับตรง " + v.parries + "/3",
        <div className="parry29">
          <img alt="" src={UX.intentIcon(move.type)} />
          {move.label}
          <b>→</b>
          <img alt="" src={UX.stanceIcon(move.choice)} />
          <strong>{Q.actions[5][move.choice]}</strong>
        </div>,
      );
    }
    case 6:
      return readings(
        v.echo42.stand
          ? "ยืนหยัด " + v.echo42.stand + " ตา"
          : Q.ranks42[v.echo42.momentum] + " · " + (v.fury ? "คลั่งอีก " + v.fury + " ตา" : "พลังโทสะ"),
        v.rage + "/100",
        <Track value={v.rage} max={100} marks={[40, 55]} label="โทสะ" />,
        state || "ตี +23 · ถูกตี +15 · กัน −25",
      );
    case 7:
      return readings(
        "แปลง " + v.garden.length + "/5",
        "พร้อมเก็บ " + v.garden.filter((c) => c.age >= 3).length,
        <div className="garden29">
          {times(5).map((i) => {
            const c = v.garden[i];
            return (
              <button
                key={i}
                type="button"
                title={c ? Q.plants[c.kind] : "เลือกเมล็ด"}
                disabled={busy}
                onClick={expanded ? () => edit((x) => Q.choose(x, c?.kind ?? (v.seed + 1) % 5)) : open}
                aria-label={c ? Q.plants[c.kind] + " อายุ " + c.age + "/3" : "ช่องปลูก " + (i + 1)}
                data-ripe={c?.age === 3}
              >
                <img
                  alt=""
                  src={c ? UX.plantIcon(c.kind) : UX.mechToken("soil_empty")}
                  style={{ scale: c ? 0.58 + c.age * 0.14 : 0.6 }}
                />
                {c && <HP value={c.age} max={3} />}
              </button>
            );
          })}
        </div>,
      );
    case 8: {
      const cap = Q.capacity(n);
      return readings(
        "บริวาร " + v.army.length + "/" + cap,
        Q.orders[v.order] + (v.armyRest ? " · พัก" : ""),
        v.army.length ? (
          <div className="units29" data-many={v.army.length > 8}>
            {v.army.map((u, i) => {
              const label = Q.units[u.kind] + " Lv." + u.level + " · " + u.hp + "/" + u.max + " HP";
              return (
                <button
                  key={i + "-" + u.kind + "-" + u.level}
                  aria-label={expanded ? "ส่งหน้า " + label : label}
                  type="button"
                  disabled={busy}
                  title={label}
                  data-front={v.order === 1 && i === 0}
                  data-fused={v.special === "รวมร่าง" && u.level > 1}
                  onClick={
                    !expanded
                      ? open
                      : () =>
                          edit((x) => {
                            x.v.army.unshift(...x.v.army.splice(i, 1));
                            x.v.order = 1;
                          })
                  }
                >
                  <img alt="" src={UX.unitIcon(u.kind)} />
                  <HP value={u.hp} max={u.max} />
                  {expanded && (
                    <small>
                      {u.hp}/{u.max}
                    </small>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="call29">
            <img alt="" src={UX.unitIcon(v.kind)} />
            ใช้สกิลเรียก{Q.units[v.kind]}
          </div>
        ),
      );
    }
    case 9:
      return readings(
        v.hidden ? "ซ่อนตัว" : "เงาย้อนท่า",
        "สำเนา " + v.copies.length + "/3",
        <div className="mirrors29">
          {times(3).map((i) => {
            const s = v.echo42.timeline[i];
            return (
              <i key={i} data-lit={s !== undefined} title={s !== undefined ? Q.skill(n, s).label : "ว่าง"}>
                {s !== undefined ? <img alt={Q.skill(n, s).label} src={UX.skillIcon(s, p)} /> : i + 1}
              </i>
            );
          })}
        </div>,
      );
    default: {
      const active = Q.activeMutations(n);
      return readings(
        "หิว " + v.echo42.hunger + " · ล่า " + v.hunts + "/3",
        "แพ้" + Q.titles[Q.weak[e.element]],
        <div className="genes29">
          {times(Q.dnaSlots(n)).map((i) => {
            const k = v.body[i];
            return (
              <button
                key={i}
                type="button"
                disabled={busy}
                onClick={open}
                aria-label={k === undefined ? "DNA ว่าง" : Q.organs[k] + " Lv." + v.dna[k]}
                data-active={active.some((j) => Q.mutations[j].pair.includes(k))}
              >
                <img src={k === undefined ? UX.mechToken("dna_empty") : UX.organIcon(k)} alt="" />
                {k !== undefined && <small>{v.dna[k]}</small>}
              </button>
            );
          })}
        </div>,
        expanded
          ? active.map((i) => Q.mutations[i].name).join(" · ") || "กลืนเมื่อ HP ≤ " + Q.threshold(n, e)
          : "",
      );
    }
  }
}

const title29 = [
  "เตาหลอม",
  "ผลึกเหมันต์",
  "แกนอัสนี",
  "โต๊ะปรุงยา",
  "หัวใจโลหิต",
  "โล่อัศวิน",
  "หน้ากากอสูร",
  "สวนมีชีวิต",
  "กองทัพ",
  "กระจกเงา",
  "วงเวทรูน",
  "คลัง DNA",
];
function theme(n: Q.Run) {
  const p = n.primary,
    secondary = Q.secondary(n);
  return {
    "--lit": colors[p],
    "--ink29": inks[p],
    "--pair": secondary >= 0 ? colors[secondary] : colors[p],
    "--pulse": 0.54 + (0.66 * n.hp) / n.max + "s",
  } as Variables;
}
function price(n: Q.Run, i: number) {
  switch (n.primary) {
    case 0:
      return i === 0 ? "25°" : "50°";
    case 1:
      return i === 1 ? "×2" : "";
    case 2:
      return i === 2 ? "2+" : "";
    case 3:
    case 10:
      return Q.formulaCost(n) + " MP";
    case 6:
      return ["40", "55", "100"][i];
    default:
      return "";
  }
}
function PanelArt({
  n,
  open,
  busy,
  expanded,
}: {
  n: Q.Run;
  open: () => void;
  busy: boolean;
  expanded: boolean;
}) {
  const p = n.primary,
    stage = artState(n);
  const art = (
    <>
      <img className="scene29" key={p + "-" + stage} src={scene(p, stage)} width={96} height={64} alt="" />
      {p === 10 && !expanded && <RuneWheel n={n} disabled={true} choose={() => {}} expanded={false} />}
    </>
  );
  return expanded ? (
    <div className="vista29">{art}</div>
  ) : (
    <button
      type="button"
      className="vista29"
      data-tip={Q.fieldGuide[p]}
      onClick={open}
      disabled={busy}
      aria-label={"ขยาย" + title29[p]}
    >
      {art}
    </button>
  );
}
export function PathDetail({
  language,
  n,
  edit,
  close,
  openDNA,
}: {
  n: Q.Run;
  edit: Edit;
  close: () => void;
  language?: Language;
  openDNA: () => void;
}) {
  const v = n.v,
    p = n.primary;
  const next = Q.fieldAction(n),
    mix = p === 10 || p === 3,
    combo = Q.fusionInfo(n);
  const commands = (mix || next) && (
    <div className="commands29">
      {next && (
        <button
          type="button"
          onClick={() => {
            edit(Q.useField);
            if (p !== 10) close();
          }}
        >
          {next}
        </button>
      )}
      {mix && (
        <button
          type="button"
          className="castBtn29"
          disabled={!Q.canPrepare(n, 0)}
          onClick={() => {
            edit((x) => Q.prepare(x, 0));
            close();
          }}
        >
          <img src={commandIcon(p, 0)} alt="" />
          {v.used ? "เตรียมแล้ว" : Q.actions[p][0] + " · " + Q.formulaCost(n) + " MP"}
        </button>
      )}
    </div>
  );
  return (
    <section className="path29 detail29" style={theme(n)} data-path={p}>
      {p === 10 && <RuneWheel n={n} disabled={v.used} choose={(i) => edit((x) => Q.choose(x, i))} expanded />}
      <div className="board29">
        {p !== 10 && <PanelArt n={n} open={close} busy={false} expanded />}
        <Gauge n={n} edit={edit} busy={false} expanded open={openDNA} />
        {p === 10 && commands}
      </div>
      {p === 8 && v.army.length > 0 && <small>แตะบริวารเพื่อส่งไปคุ้มกันแนวหน้า</small>}
      {p === 7 && <small>เมล็ดถัดไป · {Q.plants[v.seed]} · แตะแปลงเพื่อเลือกพันธุ์</small>}
      {p !== 10 && commands}
      <Advanced42 language={language} n={n} edit={edit} close={close} />
      {combo && (
        <div className="fusionInfo29">
          <img alt="" src={UX.pairIcon(combo.pair[0], combo.pair[1], combo.star ? combo.index : -1)} />
          <div>
            <strong>
              {combo.title} · {combo.action}
            </strong>
            <small>
              {combo.desc} · {Q.fusionReason(n) || "กด Fusion ในสนามได้ฟรี"}
              {Q.fusionCrack42(n) > 0 && " · ทลายเกราะบอสเพิ่ม " + Q.fusionCrack42(n)}
            </small>
          </div>
        </div>
      )}
    </section>
  );
}

export default function MechanicConsole({
  language,
  n,
  busy,
  onOpenTactics: open,
  onOpenArtifacts,
  onUpdate: edit,
  onTriggerFusion,
}: Props) {
  const tr = translator(language);
  const p = n.primary,
    v = n.v,
    combo = Q.fusionInfo(n);
  const ready = n.relics.filter((i) => Q.artifactReady(n, i)).length;
  const field = Q.fieldAction(n);
  const suggested = p === 5 ? forecast(n).choice : -1;
  const warning = (p === 0 && v.heat >= 75) || (p === 6 && (v.rage >= 100 || v.fury > 0));
  const magic = p === 10 || p === 3;
  const prepare = (i: number) => edit((x) => Q.prepare(x, i));
  const extra =
    p === 7
      ? Q.plants[v.seed]
      : p === 8
        ? Q.units[v.kind]
        : p === 11
          ? "ติดตั้ง DNA"
          : magic
            ? "สูตรทั้งหมด"
            : "";
  return (
    <section
      className="path29"
      data-path={p}
      data-alert={warning}
      data-level38={artState(n)}
      data-used={v.used}
      data-special={v.special}
      style={theme(n)}
      aria-label={"กลไก" + (Q.titles[p].startsWith("สาย") ? "" : "สาย") + Q.titles[p]}
    >
      <div className="rail29">
        <button
          type="button"
          className="expand29"
          aria-label={"จัดการ" + Q.mechanics[p]}
          disabled={busy}
          onClick={open}
          title={branches42(p, language)[Q.build42(n)][0] + " · " + Q.fieldGuide[p]}
          aria-description="แตะเพื่อดูบิลด์และคำสั่งเสริม"
        >
          <img className="mark42" alt="" src={crest42(p)} />
          <b>{tr(title29[p])}</b>
          <span aria-hidden="true">＋</span>
        </button>
        {field && (
          <button
            type="button"
            className="field29"
            title={Q.fieldGuide[p]}
            disabled={busy}
            onClick={() => edit(Q.useField)}
          >
            <img src={"/icons/expedition/tech" + p + ".svg"} alt="" />
            {field}
          </button>
        )}
        <button
          type="button"
          className="relic29"
          aria-label={tr("เปิดใช้สมบัติ")}
          title={"สมบัติพร้อมใช้ " + ready}
          onClick={onOpenArtifacts}
          disabled={busy}
          data-on={ready > 0}
        >
          <img src={UX.coreIcon("relic")} alt="" />
          <span>{tr("สมบัติ")}</span>
          {ready}
        </button>
        {combo && (
          <button
            type="button"
            className="duo29"
            data-star={combo.star}
            disabled={busy || !Q.canCastFusion(n)}
            aria-label={combo.title + " · " + combo.action}
            onClick={onTriggerFusion}
            title={combo.title + " · " + combo.desc + " · " + (Q.fusionReason(n) || "พร้อมใช้") + " (F)"}
          >
            <img src={UX.pairIcon(combo.pair[0], combo.pair[1], combo.star ? combo.index : -1)} alt="" />
            <b>
              {combo.star ? "★ " : ""}
              {combo.action}
            </b>
            <strong>
              {Q.canCastFusion(n)
                ? Q.fusionCrack42(n)
                  ? "โล่ −" + Q.fusionCrack42(n)
                  : "Fusion"
                : v.fusionCd
                  ? (language === "en" ? "CD " : "พัก ") + v.fusionCd
                  : tr("รอ")}
            </strong>
          </button>
        )}
      </div>
      <div className="board29">
        <PanelArt n={n} open={open} busy={busy} expanded={false} />
        <Gauge n={n} edit={edit} busy={busy} expanded={false} open={open} />
      </div>
      <div className="commands29" data-count={p === 5 ? 5 : 0}>
        {v.used ? (
          <span className="armed29" role="status">
            {v.rush ? "กำลังเร่ง · สลับท่าเพื่อต่อชุด" : "เตรียม" + v.special + " · เลือกท่าด้านล่าง"}
          </span>
        ) : (
          <>
            {extra && (
              <button className="inventory29" disabled={busy} onClick={open} type="button">
                <img
                  src={
                    p === 8
                      ? UX.unitIcon(v.kind)
                      : p === 7
                        ? UX.plantIcon(v.seed)
                        : p === 11
                          ? UX.mechCrtIcon("dna_helix")
                          : "/icons/atlas/book.svg"
                  }
                  alt=""
                />
                {extra}
              </button>
            )}
            {Q.actions[p].map((label, i) => (
              <button
                key={label}
                type="button"
                data-best={i === suggested}
                aria-label={label}
                data-tip={label + " · " + UX.pathGuides[p].actionTips[i]}
                disabled={busy || !Q.canPrepare(n, i)}
                onClick={() => prepare(i)}
              >
                <img src={commandIcon(p, i)} alt="" />
                <span>{label}</span>
                {price(n, i) && <small>{price(n, i)}</small>}
              </button>
            ))}
          </>
        )}
        {p === 8 && (
          <button
            className="order29"
            type="button"
            disabled={busy}
            onClick={() =>
              edit((x) => {
                x.v.order = (x.v.order + 1) % 3;
              })
            }
          >
            {Q.orders[v.order]} ↻
          </button>
        )}
      </div>
    </section>
  );
}

// V42 uses the same crests and branch badges in planning, the map and the tactical console.
const crest42 = (p: number) => "/paths42/p" + p + ".svg";
const badge42 = (p: number, b: number) => "/paths42/b" + p + "-" + b + ".svg";
const palette42 = (p: number): Variables => ({ "--light42": colors[p], "--shade42": inks[p] });
const branches42 = (p: number, language?: Language) => (language === "en" ? buildsEN42[p] : Q.builds42[p]);
export function BuildChooser42({
  language,
  p,
  selected,
  choose,
}: {
  p: number;
  selected: number;
  language?: Language;
  choose: (i: number) => void;
}) {
  const branches = branches42(p, language);
  const title = language === "en" ? translator(language)(Q.titles[p]) + " build" : "บิลด์" + Q.titles[p];
  return (
    <div className="folio42 choice42" style={palette42(p)} data-path={p}>
      <div className="head42">
        <img src={crest42(p)} alt="" width={44} height={44} />
        <div>
          <strong>
            {title} · {branches[selected][0]}
          </strong>
          <small>
            {language === "en"
              ? "Change on the map before entering a room."
              : "เปลี่ยนได้บนแผนที่ก่อนเข้าห้อง"}
          </small>
        </div>
      </div>
      <div className="trio42" role="group" aria-label={title}>
        {branches.map(([label, desc], i) => (
          <button type="button" key={i} aria-pressed={selected === i} onClick={() => choose(i)} title={desc}>
            <img width={28} height={28} src={badge42(p, i)} alt="" />
            <b>{label}</b>
          </button>
        ))}
      </div>
      <div className="passive42" aria-live="polite">
        {branches[selected][1]}
      </div>
    </div>
  );
}
function Blends42({ n, edit }: { n: Q.Run; edit: Edit }) {
  const x = n.v.echo42,
    max = Q.build42(n) === 1 ? 3 : 2;
  return (
    <div className="folio42 craft42" style={palette42(3)}>
      <strong>
        โต๊ะปรุงยา · สมุนไพร {x.herbs} · ยา {x.stock.length}/{max}
      </strong>
      <small>
        {x.stock.length
          ? x.stock.map((code) => Q.potions[code]).join(" · ")
          : "ใช้สมุนไพร 1 ต่อขวด · ดื่มก่อนโจมตีโดยไม่เสีย MP"}
      </small>
      <div className="orders42">
        {Object.entries(Q.potions)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([code, name]) => (
            <button
              type="button"
              key={code}
              disabled={!x.herbs || x.stock.length >= max}
              onClick={() => edit((r) => Q.distill42(r, code))}
            >
              <b>
                {x.discovered.includes(code) ? "★ " : ""}
                {name}
              </b>
              <small>{Q.recipes[code]}</small>
            </button>
          ))}
      </div>
    </div>
  );
}
export function Prep42({ n, edit, language }: { n: Q.Run; edit: Edit; language?: Language }) {
  const en = language === "en";
  const p = n.primary,
    x = n.v.echo42,
    b = Q.build42(n),
    second = Q.secondary(n),
    camp = n.room === "camp" && n.screen === "event";
  return (
    <details className="prepare42" style={palette42(p)}>
      <summary>
        <img src={badge42(p, b)} alt="" width={30} height={30} />
        <b>
          {camp
            ? en
              ? "Brew"
              : "โต๊ะปรุงยา"
            : (en ? "Build · " : "บิลด์ · ") + branches42(p, language)[b][0]}
        </b>
        <span>
          {p === 3
            ? (en ? "Herbs " : "สมุนไพร ") + x.herbs
            : p === 11
              ? (en ? "Stolen " : "ท่าที่ขโมย ") + x.stolen.length + "/2"
              : en
                ? "Change"
                : "ปรับบิลด์"}
        </span>
      </summary>
      {!camp && (
        <BuildChooser42
          language={language}
          p={p}
          selected={b}
          choose={(i) => edit((r) => Q.setBuild42(r, i))}
        />
      )}
      {second >= 0 && !camp && (
        <div className="hybrid42">
          {Q.titles[p]} × {Q.titles[second]} · {Q.hybrid42(p, second)}
        </div>
      )}
      {p === 3 && <Blends42 n={n} edit={edit} />}
      {p === 11 && (
        <div className="folio42 craft42">
          <strong>คลังท่า · ความหิว {x.hunger}/100</strong>
          <small>
            {x.library.length
              ? "แตะเพื่อใส่หรือถอดท่า · พกได้ 2 ท่า"
              : "กลืนศัตรูเพื่อจดจำท่าตามธาตุ · 2 ท่าแรกติดตั้งให้อัตโนมัติ"}
          </small>
          <div className="orders42">
            {x.library.map((id) => (
              <button
                type="button"
                key={id}
                aria-pressed={x.stolen.includes(id)}
                disabled={!x.stolen.includes(id) && x.stolen.length >= 2}
                onClick={() => edit((r) => Q.memory42(r, id))}
              >
                <b>
                  <img alt="" src={"/v9/m" + id + ".webp"} width={28} height={28} />
                  {Q.names[id]}
                </b>
                <small>{Q.stealText42(id)}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </details>
  );
}
function Runes42({ n, edit }: { n: Q.Run; edit: Edit }) {
  const v = n.v,
    x = v.echo42,
    key = v.mix,
    added = x.saved.includes(key);
  return (
    <div className="spells42">
      <div className="row42">
        <strong>ตำราคาถา · {x.saved.length}/4</strong>
        <button
          type="button"
          disabled={v.used || key.length !== 3 || (!added && x.saved.length >= 4)}
          onClick={() => edit((r) => Q.bindRune42(r, key))}
        >
          {added ? "ลบสูตรนี้" : "จำสูตรนี้"}
        </button>
      </div>
      {x.shadowRune && (
        <button
          type="button"
          disabled={v.used || key.length >= 3}
          onClick={() => edit((r) => Q.choose(r, Number(x.shadowRune.at(-1))))}
        >
          รูนเงา · เติม{Q.runes[Number(x.shadowRune.at(-1))]}
        </button>
      )}
      {x.saved.length ? (
        <div className="orders42">
          {x.saved.map((code) => (
            <button
              type="button"
              key={code}
              disabled={v.used || !code.startsWith(v.sealed)}
              aria-pressed={code === key}
              onClick={() => edit((r) => Q.recall42(r, code))}
            >
              <b>
                {[...code].map((digit, i) => (
                  <img key={i} src={UX.runeIcon(+digit)} width={20} height={20} alt={Q.runes[+digit]} />
                ))}
              </b>
              <small>
                {Q.formula(n, code)} · {Q.runeText42(code)}
              </small>
            </button>
          ))}
        </div>
      ) : (
        <small>เรียงรูน 3 ตัวแล้วจำสูตรไว้ แตะสูตรเพื่อเตรียมใหม่</small>
      )}
    </div>
  );
}
function Pulse42({ n }: { n: Q.Run }) {
  const p = n.primary,
    v = n.v,
    x = v.echo42,
    e = n.enemies[n.target];
  let meter: string, tip: string;
  switch (p) {
    case 0:
      meter = "ร้อน " + v.heat + "° · พื้นไฟ " + x.floorFire + " · เพลิงคลั่ง " + x.inferno;
      tip = "ครบ 100° สกิลเพลิงใช้ MP น้อยลง 2 แต่เสีย 3.5% HP ต่อตา · ระบายเพื่อดับ";
      break;
    case 1:
      meter = "ผลึก " + v.ice + "/5 · " + (e?.stun ? "แช่แข็ง" : "เย็น " + (e?.cold || 0) + "/3");
      tip = "เย็น 2 ช่วยเบรก · ทุบเป้าแช่แข็งเพื่อโจมตีเจาะเกราะ";
      break;
    case 2:
      meter = v.ap + " AP · ต่อสาย " + v.chain.length + " ท่า";
      tip = "สลับขั้วเลขคู่–คี่เพื่อชิ่งและคืน MP · ใช้ท่าซ้ำหยุดชุด";
      break;
    case 3:
      meter = "สมุนไพร " + x.herbs + " · พบสูตร " + x.discovered.length + "/6";
      tip = "ชนะศึกได้รับสมุนไพร 1 · ปรุงยาพกพาบนแผนที่หรือในแคมป์";
      break;
    case 4:
      meter = "ธนาคาร " + x.bank + "/40" + (x.pact ? " · ผูกสัญญาแล้ว" : "");
      tip = "เลือดฝากเก็บข้ามศึกจนจบรอบ · ถอนแล้วได้ทั้ง HP และเลือดสำรอง";
      break;
    case 5:
      meter = "รับตรง " + v.parries + "/3 · แรงสะท้อน " + n.damage;
      tip = "อ่านเจตนาก่อนรับ · เก็บแรงสะท้อนไว้สวนหรือปัดท่าชาร์จบอส";
      break;
    case 6:
      meter = x.stand
        ? "ยืนหยัด · เหลือ " + x.stand + " ตา"
        : "อันดับ " +
          Q.ranks42[x.momentum] +
          " · " +
          (x.spent ? "ใช้ยืนหยัดแล้ว" : "ยืนหยัด " + ((n.ascension ?? 0) >= 4 ? "ต้อง SS ขึ้นไป" : "พร้อม"));
      tip = "โจมตีไต่อันดับ · กันลด 2 ขั้น · เมื่อยืนหยัด ล้มเป้าใน 2 ตาเพื่อฟื้น 15%";
      break;
    case 7:
      meter = "แปลง " + v.garden.length + "/5 · พร้อมเก็บ " + v.garden.filter((c) => c.age >= 3).length;
      tip = "ปลูกต่างชนิดในสองแปลงแรก แล้วผสมให้ได้พันธุ์ใหม่ที่โตเต็มที่";
      break;
    case 8:
      meter =
        "กองทัพ " +
        n.pet +
        " · แนวหน้า " +
        (v.army.length ? Q.units[v.army[0].kind] + " Lv." + v.army[0].level : "ว่าง");
      tip = "แตะบริวารจัดแนวหน้า · ยกระดับตัวนำเพิ่มความทนทาน";
      break;
    case 9:
      meter = "เงาย้อนท่า " + x.timeline.length + "/3 · สำเนา " + v.copies.length + "/3";
      tip = "เงาทำตาม 3 ท่าล่าสุดอัตโนมัติ · เลือกลบ รวม หรือใช้เงารับแทน";
      break;
    case 10:
      meter = "รูน " + v.mix.length + "/3 · " + n.mp + " MP";
      tip = "รูนแรกเลือกธาตุ · รูนที่สองเลือกรูปแบบ · รูนที่สามเสริมผล";
      break;
    default:
      meter = "หิว " + x.hunger + "/100 · ท่าที่ขโมย " + x.stolen.length + "/2";
      tip = "โจมตีเพิ่มความหิว 12 · ยิ่งหิวยิ่งแรง · กลืนเพื่อลด 38 และจำท่าตามธาตุ";
      break;
  }
  return (
    <>
      <strong className="meter42">{meter}</strong>
      <small>{tip}</small>
    </>
  );
}
function Advanced42({
  n,
  edit,
  close,
  language,
}: {
  n: Q.Run;
  edit: Edit;
  close: () => void;
  language?: Language;
}) {
  const p = n.primary,
    b = Q.build42(n),
    secondary = Q.secondary(n),
    options = Q.options42(n),
    x = n.v.echo42;
  return (
    <div className="folio42 advanced42" style={palette42(p)}>
      <div className="head42">
        <img alt="" src={crest42(p)} width={48} height={48} />
        <div>
          <strong>
            <img alt="" src={badge42(p, b)} width={24} height={24} />
            {branches42(p, language)[b][0]}
          </strong>
          <small>{branches42(p, language)[b][1]}</small>
        </div>
      </div>
      <Pulse42 n={n} />
      {Q.fortified42(n, n.enemies[n.target]) && [2, 6, 9].includes(p) && (
        <small className="hybrid42">
          เกราะบอสลดพลัง{p === 2 ? "ท่าเร่งจังหวะ" : p === 6 ? "โจมตีจาก HP ที่เสีย" : "เงาย้อนท่า"} ·
          ทำลายเกราะเพื่อคืนพลังเต็ม
        </small>
      )}
      {p === 9 && x.timeline.length > 0 && (
        <div className="trail42">
          {x.timeline.map((s, i) => (
            <span key={i}>
              <img src={UX.skillIcon(s, p)} alt="" width={24} height={24} />
              {Q.skill(n, s).label}
            </span>
          ))}
        </div>
      )}
      {p === 10 && <Runes42 n={n} edit={edit} />}
      {secondary >= 0 && (
        <div className="hybrid42">
          ติดตัวร่วมกับ{Q.titles[secondary]} · {Q.hybrid42(p, secondary)}
        </div>
      )}
      <div className="row42">
        <strong>คำสั่งเสริม</strong>
        <small>{n.v.used ? "เตรียมแล้ว · " + n.v.special : "เลือกก่อนออกท่า · 1 ครั้งต่อตา"}</small>
      </div>
      <div className="orders42">
        {options.map((a) => (
          <button
            key={a.code}
            type="button"
            data-order={a.code}
            disabled={!a.ready}
            onClick={() => {
              edit((r) => Q.prepare42(r, a.code));
              close();
            }}
          >
            <b>{a.label}</b>
            <small>{a.tip}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

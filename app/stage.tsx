import { useEffect, useRef } from "react";
import type { Guild } from "./combat";

type Props = { id: Guild; enemy?: string; action?: string; turn?: number; calm: boolean; avatar: string };
export default function Stage({ id, enemy, action, turn, calm, avatar }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useRef({ at: -1000, action: "" });
  const pointer = useRef({ start: 0, angle: 0, down: false });
  const settings = useRef(calm);
  useEffect(() => {
    settings.current = calm;
  }, [calm]);
  useEffect(() => {
    motion.current = { at: performance.now(), action: action || "" };
  }, [action, turn, id, enemy]);
  useEffect(() => {
    const el = canvas.current!;
    let stopped = false,
      dispose = () => {};
    const fallback = () => {
      el.parentElement?.classList.remove("rendered");
    };
    el.addEventListener("webglcontextlost", fallback);
    Promise.all([import("three"), import("./models")])
      .then(([T, models]) => {
        if (stopped || !el.getContext("webgl2", { alpha: true, antialias: true })) return;
        const renderer = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
        let failed = false;
        renderer.debug.onShaderError = () => {
          failed = true;
          fallback();
        };
        const scene = new T.Scene();
        const camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.01, 30);
        camera.position.set(0, 1.93, 10);
        camera.lookAt(0, 1.21, 0);
        const ambient = new T.HemisphereLight(0xfffcdd, 0xbaeaff, 1.6);
        const light = new T.DirectionalLight(0xfff6ce, 2.05);
        light.position.set(-4, 6, 3);
        const back = new T.DirectionalLight(0xa5fff8, 2.7);
        back.position.set(4, 2, -3);
        scene.add(ambient, light, back);
        const hero = models.slime(id),
          foe = enemy ? models.monster(enemy) : null;
        scene.add(hero.root);
        const magic = new T.Group();
        if (foe) scene.add(foe.root, magic);
        const sparkMat = new T.MeshBasicMaterial({
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
        });
        const shard = new T.OctahedronGeometry(0.085);
        if (foe) for (let i = 0; i < 25; i++) magic.add(new T.Mesh(shard, sparkMat));
        const colors: Record<string, number> = {
          slam: 0x63e8ff,
          bite: 0xb77aff,
          signature: { grove: 0x7affac, ember: 0xff7316, prism: 0xef92ff }[id],
          guard: 0x97eaff,
          flame: 0xff9c1f,
          devour: 0xb993ff,
        };

        const size = () => {
          const w = el.clientWidth,
            h = el.clientHeight;
          if (!w || !h) return;
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8, 1250 / w));
          renderer.setSize(w, h, false);
          const units = enemy ? 5.7 : 2.86;
          camera.right = units / 2;
          camera.left = -units / 2;
          camera.top = (units * h) / w / 2;
          camera.bottom = -camera.top;
          camera.updateProjectionMatrix();
        };
        size();
        const observer = new ResizeObserver(size);
        observer.observe(el);
        let frame = 0,
          last = 0;
        const run = (now: number) => {
          if (stopped) return;
          frame = requestAnimationFrame(run);
          const low = settings.current;
          if (now - last < (low && !pointer.current.down ? 100 : 30)) return;
          last = now;
          const t = low ? 0 : now * 0.001;
          const { at, action } = motion.current;
          const phase = low ? 1 : Math.min(1, Math.max(0, now - at) / 550);
          const jump = Math.sin(phase * Math.PI);
          const squash = 0.035 * Math.sin(3 * t) + 0.09 * Math.sin(phase * Math.PI * 3) * jump;
          const p = pointer.current;
          if (!p.down) p.angle *= 0.91;
          hero.root.rotation.y = enemy ? 0.57 : p.angle + 0.109 * Math.sin(1.62 * t);
          hero.root.position.x = enemy ? -1.28 + (action && action !== "guard" ? 0.68 * jump : 0) : 0;
          hero.root.position.y = jump * 0.21;
          hero.root.scale.set(1 - squash * 0.56, 1 + squash, 1 - squash * 0.56);
          hero.animate(t);
          if (foe) {
            const impact = action && action !== "guard" ? Math.max(0, Math.sin((phase - 0.3) * 4.49)) : 0;
            foe.root.position.x = 1.25 + 0.131 * impact;
            foe.root.rotation.y = -0.59 + 0.05 * Math.cos(2 * t);
            foe.root.rotation.z = -0.13 * impact;
            foe.root.scale.setScalar(enemy === "hydra" ? 1.05 : enemy === "eel" ? 0.87 : 0.96);
            foe.root.scale.y *= 1 + 0.024 * Math.sin(3 * t + 1);
            foe.animate(t);
            const eating = action === "devour",
              blocking = action === "guard";
            if (eating) {
              foe.root.scale.multiplyScalar(1 - phase);
              foe.root.position.x -= 1.96 * phase;
              foe.root.rotation.z += phase * 5;
              hero.root.scale.multiplyScalar(1 + 0.12 * jump);
            }
            magic.visible = !!action && phase < 1;
            if (magic.visible) {
              sparkMat.color.setHex(colors[action]);
              sparkMat.opacity = 0.95 * jump;
              magic.children.forEach((part, i) => {
                const angle = (2 * Math.PI * i) / 25 + phase * (eating ? 7 : 2);
                const radius = blocking ? 1.05 : ((i % 6) + 2) * 0.17 * (eating ? 1 - phase : phase);
                const x = blocking
                  ? -1.28
                  : eating
                    ? 1.25 - 2.53 * phase
                    : Math.min(1.25, -0.6 + phase * 3.9);
                part.position.set(x + radius * Math.cos(angle), 1 + radius * Math.sin(angle), 1.12);
                part.rotation.z = angle;
                part.scale.set(1.4 * jump, 0.72, 1);
              });
            }
          }
          renderer.render(scene, camera);
          if (failed) {
            cancelAnimationFrame(frame);
            return;
          }
          if (!renderer.getContext().isContextLost()) el.parentElement?.classList.add("rendered");
        };
        frame = requestAnimationFrame(run);
        dispose = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          scene.traverse((obj) => {
            if (obj instanceof T.Mesh) {
              obj.geometry.dispose();
              obj.material.dispose();
            }
          });
          renderer.dispose();
        };
      })
      .catch(fallback);
    return () => {
      stopped = true;
      dispose();
      fallback();
      el.removeEventListener("webglcontextlost", fallback);
    };
  }, [id, enemy]);
  return (
    <div className={"stage" + (enemy ? " duel" : "")}>
      <i className="shadow" />
      {enemy && <i className="shadow other" />}
      <img className="standin" src={avatar} alt="" />
      {enemy &&
        (enemy === "bee" ? (
          <span className="bee standin">🐝</span>
        ) : (
          <img className="standin foe" src={"/art/" + enemy + ".webp"} alt="" />
        ))}
      <canvas
        ref={canvas}
        aria-label={enemy ? "สนามต่อสู้" : "ลากเพื่อหมุนสไลม์ แตะเพื่อกระโดด"}
        onPointerDown={(e) => {
          if (enemy) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          pointer.current = { down: true, start: e.clientX, angle: 0 };
          motion.current = { at: performance.now(), action: "" };
        }}
        onPointerMove={(e) => {
          const p = pointer.current;
          if (p.down) p.angle = (e.clientX - p.start) * 0.019;
        }}
        onLostPointerCapture={() => {
          pointer.current.down = false;
        }}
      />
    </div>
  );
}

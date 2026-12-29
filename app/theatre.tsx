import { idle, weight, motionTime, type Moment } from "./motion";
import { memo, useEffect, useRef, useState } from "react";
import { adaptiveResolution, drawingRatio, studioZoom } from "./resolution";
import {
  weather,
  linkPartner,
  colors,
  intent,
  boss,
  formLevel,
  feastStatus,
  zone,
  routes,
  story,
  episode,
  secondary,
  palettes,
  ultNames,
  petDragon,
  type Run,
} from "./quest";
import type { Object3D, Material } from "three";

export type Preferences = {
  audio: boolean;
  muted: boolean;
  ambient: boolean;
  masterLevel: number;
  uiLevel: number;
  uiAudio: boolean;
  effectsLevel: number;
  musicLevel: number;
  ambientLevel: number;
  instant: boolean;
  camera: boolean;
  textSize: number;
  music: boolean;
  speed: number;
  quality: number;
  battery?: boolean;
  leftHand?: boolean;
  simple?: boolean;
  language?: import("./i18n").Language;
  adaptive?: boolean;
  fx: boolean;
  calm: boolean;
};
export type Cue = {
  ms?: number;
  mutation?: number;
  reactions?: { damage: number; broken: boolean; stagger: boolean }[];
  dodged?: boolean;
  hitTaken?: number;
  evaded?: number[];
  feast?: boolean;
  duo?: number;
  runes?: string;
  token: number;
  target: number;
  type: number;
  color: string;
  amount: number;
  lost: number;
  finish: boolean;
  path: number;
  guard: boolean;
  all: boolean;
  targets: number;
  reply: boolean;
  source: number;
  crit?: boolean;
  weak?: boolean;
  healed?: number;
  blocked?: number;
  devoured?: boolean;
  fusion?: string;
  secondary?: number;
};
type Props = {
  moment?: Moment | null;
  title?: boolean;
  studio?: boolean;
  aurora?: boolean;
  crown?: boolean;
  pieces?: readonly number[];
  run: Run | null;
  g: number;
  starter: number;
  preview: number;
  lane?: number | null;
  options: Preferences;
  cue: Cue | null;
  paused: boolean;
  onTarget: (i: number) => void;
  onField?: () => void;
};
const MELEE_PATHS = new Set([6, 8, 9, 11]);
export const dispose = (root: Object3D) => {
  const used = new Set<Material>();
  const shapes = new Set<import("three").BufferGeometry>();
  root.traverse((o) => {
    const m = o as import("three").Mesh;
    if (m.geometry) shapes.add(m.geometry);
    if (m.material) for (const mat of [m.material].flat()) used.add(mat);
    if ((o as import("three").InstancedMesh).isInstancedMesh) (o as import("three").InstancedMesh).dispose();
  });
  shapes.forEach((g) => g.dispose());
  used.forEach((m) => m.dispose());
};
function Theatre(props: Props) {
  const { run: r, options, g, cue } = props;
  const el = useRef<HTMLCanvasElement>(null);
  const ref = useRef(props);
  const dirty = useRef(true);
  const drag = useRef({ active: false, angle: 0, x: 0, jump: -1000 });
  const [ready, setReady] = useState(false);
  const [cycle, reload] = useState(0),
    [completed, showProgress] = useState(0),
    [fallback, setFallback] = useState(false);
  const z = r ? zone(r) : [2, 1, 3, 0, 5, 1, 2, 0, 4, 4, 5, 0][props.starter];
  const fighting = r?.screen === "battle";
  const enemies = fighting ? r.enemies : [];
  const ids = enemies.map((e) => e.id + "." + e.mod + "." + (e.role ?? "")).join(",");
  const legendary = r?.relics.filter((k) => k >= 32).join(",") ?? "";
  const climate = r ? weather(r) : -1;
  const level = r ? formLevel(r) : props.preview,
    path = r?.primary ?? props.starter,
    second = r ? secondary(r) : -1;
  const branches =
    r?.screen === "map"
      ? routes(r)
          .map((node) => node.lane)
          .join("")
      : "";
  const decoration = r?.v.body.join(",") ?? "";
  const wardrobeKey = props.pieces?.join(",");
  const charmName = r && feastStatus(r)?.name;
  const venue =
    r?.screen === "map" ? "map" : r?.screen === "event" || r?.screen === "shop" || fighting ? r.room : "";
  const portrait = level === 3 ? "l" + path : !level ? "s" + path : "f" + (path * 2 + (level === 2 ? 1 : 0));
  const showcase = !!(props.title || props.studio);
  const quality = options.battery ? 0 : options.adaptive ? 3 : options.quality;
  const hasDragon = !!r && petDragon(r);
  const engineRef = useRef<{
    rebuild?: () => void;
  }>({});
  useEffect(() => {
    ref.current = props;
    dirty.current = true;
  }, [props]);
  useEffect(() => {
    const canvas = el.current!;
    let stopped = false;
    let clearRenderer = () => {};
    let clearScene = () => {};
    let lostGpu = false,
      loaded = 0;
    showProgress(0);
    setFallback(false);
    const fail = () => {
      setReady(false);
      setFallback(true);
    };
    const lost = (e: Event) => {
      e.preventDefault();
      lostGpu = true;
      fail();
    };
    const restored = () => {
      if (!stopped) reload((i) => i + 1);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    const chunk = <T,>(promise: Promise<T>) =>
      promise.then((m) => {
        if (!stopped) showProgress(++loaded);
        return m;
      });
    Promise.all([
      chunk(import("three")),
      chunk(import("./forms")),
      chunk(import("./biome")),
      showcase ? Promise.resolve(null) : chunk(import("./wild")),
      showcase ? Promise.resolve(null) : chunk(import("./dunes")),
      showcase ? Promise.resolve(null) : chunk(import("./abyss")),
      showcase ? Promise.resolve(null) : chunk(import("./bestiary")),
      chunk(import("./squad")),
      chunk(import("./regalia")),
      chunk(import("./spells")),
      chunk(import("./impact")),
      chunk(import("./expeditionArt")),
      chunk(import("./diorama")),
      showcase ? Promise.resolve(null) : chunk(import("./models42")),
    ])
      .then(
        ([
          T,
          { form },
          { biome },
          wildModule,
          dunesModule,
          abyssModule,
          bestiaryModule,
          { formation },
          { outfit },
          { spellStage, sigil },
          { impactStage },
          { landmark, graft, feastCharm, lavaVent },
          { starMantle, decorateFoe, weatherLayer, bossCourt, combatFraming, battleSlot },
          pathModule,
        ]) => {
          if (stopped || lostGpu) return;
          if (!canvas.getContext("webgl2", { antialias: true, alpha: false })) return fail();
          // Only map and combat scenes can request opponents.
          const wild = wildModule?.wild!,
            dunes = dunesModule?.dunes!,
            abyss = abyssModule?.abyss!,
            bestiary = bestiaryModule?.bestiary!;
          const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
          let failed = false;
          renderer.debug.onShaderError = (gl, program, vs, fs) => {
            console.warn(gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs));
            failed = true;
            fail();
          };
          const camera = new T.PerspectiveCamera(34, 1, 0.1, 110);
          let wide = false,
            w = 1,
            h = 1;

          type ActiveStage = {
            scene: import("three").Scene;
            landscape: (t: number) => void;
            mantle: ReturnType<typeof starMantle>;
            pathModel: ReturnType<typeof import("./models42").pathModels>;
            trim: (ReturnType<typeof decorateFoe> | null)[];
            weatherFx: ReturnType<typeof weatherLayer>;
            arena: ReturnType<typeof bossCourt> | null;
            lanes: ReturnType<typeof battleSlot>[];
            hero: ReturnType<typeof outfit>;
            charm: ReturnType<typeof feastCharm> | null;
            mobs: ReturnType<typeof outfit>[];
            travel: number;
            showArt: ((t: number) => void) | undefined;
            mobIds: number[];
            shadows: import("three").Mesh[];
            effects: ReturnType<typeof spellStage>;
            seal: ReturnType<typeof sigil>;
            squad: ReturnType<typeof formation>;
            dragon: ReturnType<typeof abyss> | null;
            field: import("three").Group;
            marker: import("three").Mesh;
            motes: import("three").InstancedMesh;
            glow: import("three").MeshBasicMaterial;
            flash: import("three").PointLight;
            shieldDome: import("three").Mesh;
            shieldMat: import("three").MeshBasicMaterial;
            statusPool: import("three").InstancedMesh;
            statusPivot: import("three").Object3D;
            statusColor: import("three").Color;
            fighting: boolean;
            path: number;
            level: number;
            quality: number;
            low: boolean;
          };

          let active: ActiveStage | null = null;
          const resolution = adaptiveResolution(60);

          let lastSize = "";
          const size = () => {
            dirty.current = true;
            w = canvas.clientWidth;
            h = canvas.clientHeight;
            if (!w || !h) return;
            const q = active?.quality ?? ref.current.options.quality;
            const inFight = active?.fighting ?? ref.current.run?.screen === "battle";
            wide = !ref.current.studio && w > 900 && w / h > 1.01;
            const maxRatio = q === 3 ? resolution.ratio : ([0.82, 1.3, 2][q] ?? 1.3);
            const ratioLimit = drawingRatio(w, h, devicePixelRatio, maxRatio, q === 3);
            const nextSize = w + "/" + h + "/" + ratioLimit;
            if (nextSize !== lastSize) {
              lastSize = nextSize;
              if (renderer.getPixelRatio() !== ratioLimit) renderer.setPixelRatio(ratioLimit);
              renderer.setSize(w, h, false);
            }
            camera.clearViewOffset();
            const ratio = w / h;
            camera.aspect = ratio;
            camera.setViewOffset(
              w,
              h,
              wide ? w * 0.194 : 0,
              h *
                (ref.current.studio
                  ? -0.025
                  : wide
                    ? inFight
                      ? -0.006
                      : 0.05
                    : inFight
                      ? h < 280
                        ? -0.075
                        : -0.035
                      : !ref.current.run
                        ? ref.current.title
                          ? -0.06
                          : 0.15
                        : 0.083),
              w,
              h,
            );
            camera.position.set(0, 3.5, 9);
            camera.lookAt(0, 1.05, 0);
            camera.updateProjectionMatrix();
          };

          // The biome survives battles and map transitions within one region.
          function createWorld(curZ: number, low: boolean) {
            const scene = new T.Scene();
            const landscape = biome(scene, curZ, low);
            const key = new T.DirectionalLight(0xffefd5, 2.08);
            key.position.set(-5, 7, 4);
            const rim = new T.DirectionalLight(0x94fffd, 2.2);
            rim.position.set(4, 3, -4);
            const flash = new T.PointLight(0xffffff, 0, 6);
            scene.add(new T.HemisphereLight(0xfff7eb, 0x92b4dc, 1.6), key, rim, flash);
            return { scene, landscape, flash, curZ, low };
          }
          let world: ReturnType<typeof createWorld> | null = null;
          const shadowPlane = new T.PlaneGeometry(2.64, 2.1);
          const shadowInk = new T.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            vertexShader:
              "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
            fragmentShader:
              "varying vec2 v;void main(){float d=length(v-.5);gl_FragColor=vec4(.032,.054,.104,.36*(1.-smoothstep(.07,.5,d))+.34*(1.-smoothstep(.13,.36,d)));}",
          });
          const focusPoint = new T.Vector3();
          let spellPool: {
            low: boolean;
            impact: ReturnType<typeof impactStage>;
            stage: ReturnType<typeof spellStage>;
          } | null = null;

          const glow = new T.MeshBasicMaterial({
            transparent: true,
            blending: T.AdditiveBlending,
            depthWrite: false,
          });
          const motes = new T.InstancedMesh(new T.OctahedronGeometry(0.105), glow, 26);
          motes.frustumCulled = false;
          motes.instanceMatrix.setUsage(T.DynamicDrawUsage);
          const motePivot = new T.Object3D();
          const buildStage = () => {
            if (stopped || failed || lostGpu) return;
            clearScene();
            const cur = ref.current;
            const curRun = cur.run;
            const curQuality = cur.options.battery ? 0 : cur.options.adaptive ? 3 : cur.options.quality;
            resolution.sample(0);
            const low = curQuality === 0;
            const curFighting = curRun?.screen === "battle";
            const curEnemies = curFighting ? curRun.enemies : [];
            const curZ = curRun ? zone(curRun) : [2, 1, 3, 0, 5, 1, 2, 0, 4, 4, 5, 0][cur.starter];
            const curLevel = curRun ? formLevel(curRun) : cur.preview;
            const curPath = curRun?.primary ?? cur.starter;
            const curSecond = curRun ? secondary(curRun) : -1;

            if (!world || world.curZ !== curZ || world.low !== low) {
              if (world) dispose(world.scene);
              world = createWorld(curZ, low);
            }
            const { scene, landscape, flash } = world;
            flash.intensity = 0;
            const actors = new T.Group();
            scene.add(actors);
            const hero = outfit(
              form(palettes[cur.g], curPath, curLevel, curSecond, low, cur.aurora, cur.crown, cur.pieces),
              curPath,
              low,
              true,
              curLevel,
            );
            const skin = hero.root.getObjectByName("gel-body") ?? hero.root;
            const pathModel =
              curRun && pathModule ? pathModule.pathModels(actors, hero.root, skin, curRun, low) : null;
            if (curRun && (curPath !== 11 || !pathModule)) graft(skin, curRun.v.body);
            const mantle = starMantle(hero.root, curRun?.relics ?? []);
            const weatherFx = weatherLayer(
              actors,
              curZ,
              curRun ? weather(curRun) : [3, 1, 2, 5, 4, 0][curZ],
              low,
            );
            const sovereign = curEnemies.find((e) => boss(e.id));
            const arena = sovereign ? bossCourt(actors, sovereign.id, low) : null;
            const held = curRun && feastStatus(curRun);
            const charm = held
              ? feastCharm(held.element, held.recipe, new T.Color(colors[held.element] ?? "#ffe49b").getHex())
              : null;
            if (charm) actors.add(charm);
            const showArt =
              curRun &&
              (["map", "event", "shop"].includes(curRun.screen) ||
                (curFighting && ["elite", "trial", "boss"].includes(curRun.room)))
                ? landmark(
                    actors,
                    curRun,
                    curZ,
                    curRun.screen === "map" ? routes(curRun).map((node) => node.lane) : [],
                    curRun.room === "traveller"
                      ? episode(curRun)
                        ? 100 + episode(curRun)!.id
                        : story(curRun).organ
                      : -1,
                  )
                : undefined;
            if (curRun?.screen === "map") {
              const id = curZ * 6 + 5;
              const guardian = (id < 12 ? wild : id < 24 ? dunes : abyss)(id, true);
              decorateFoe(guardian.root, id, false, true)(0.4, 0, 1);
              guardian.animate(0.4, 0, 1);
              const stand = new T.Group();
              stand.add(guardian.root);
              stand.position.set(0, 1.49, -3.54);
              stand.scale.setScalar(0.6);
              actors.add(stand);
            }
            if (!spellPool || spellPool.low !== low) {
              if (spellPool) {
                dispose(spellPool.stage.root);
                dispose(spellPool.impact.root);
              }
              spellPool = { low, stage: spellStage(actors, low), impact: impactStage(actors, low) };
            }
            const effects = spellPool.stage;
            actors.add(effects.root, spellPool.impact.root);
            const seal = sigil(actors, curPath, colors[curPath], curFighting);
            const mobs = curEnemies.map((e) =>
              e.role === "vent"
                ? lavaVent()
                : e.id >= 36
                  ? bestiary(e.id, low)
                  : outfit(
                      e.id < 12 ? wild(e.id, low) : e.id < 24 ? dunes(e.id, low) : abyss(e.id, low),
                      e.id,
                      low,
                    ),
            );
            const trim = mobs.map((m, i) =>
              curEnemies[i].role === "vent"
                ? null
                : decorateFoe(m.root, curEnemies[i].id, curEnemies[i].mod >= 0, low),
            );
            const lanes = curEnemies.map((e, i) => battleSlot(curEnemies.length > 1, i, boss(e.id)));
            const shade = () => {
              const m = new T.Mesh(shadowPlane, shadowInk);
              m.rotation.x = -Math.PI / 2;
              m.position.y = 0.025;
              actors.add(m);
              return m;
            };
            const shadows = [hero, ...mobs].map((model) => {
              actors.add(model.root);
              return shade();
            });
            const squad = formation(actors, low);
            const dragon = !!curRun && petDragon(curRun) ? abyss(30, true) : null;
            if (dragon) actors.add(dragon.root);

            const marker = new T.Mesh(
              new T.RingGeometry(0.92, 1.08, 48),
              new T.MeshBasicMaterial({
                color: 0xffdd78,
                transparent: true,
                opacity: 0.94,
                blending: T.AdditiveBlending,
                depthWrite: false,
                side: T.DoubleSide,
              }),
            );
            marker.rotation.x = -Math.PI / 2;
            actors.add(marker);
            const field = new T.Group();
            if (curFighting) {
              const color = [0x89f087, 0x81deff, 0xff7633, 0xfbc16c, 0xb482ff, 0xffdc58][curZ];
              const core = new T.MeshStandardMaterial({
                color,
                emissive: color,
                emissiveIntensity: 0.32,
                flatShading: true,
              });
              const stone = new T.MeshStandardMaterial({ color: 0x536665, flatShading: true });
              const slab = new T.Mesh(new T.CylinderGeometry(0.21, 0.26, 0.1, 6), stone);
              field.add(slab);
              const halo = new T.Mesh(
                new T.RingGeometry(0.27, 0.3, 24),
                new T.MeshBasicMaterial({ color, side: T.DoubleSide }),
              );
              halo.rotation.x = -Math.PI / 2;
              field.add(halo);
              const gem =
                curZ === 3
                  ? new T.CylinderGeometry(0.055, 0.11, 0.36, 6)
                  : curZ === 4
                    ? new T.IcosahedronGeometry(0.125)
                    : new T.OctahedronGeometry(0.12);
              const count = [3, 3, 1, 1, 1, 2][curZ];
              for (let j = 0; j < count; j++) {
                const crystal = new T.Mesh(gem, core);
                const dx = j - (count - 1) / 2;
                crystal.position.set(dx * 0.14, 0.28 - Math.abs(dx) * 0.09, 0);
                crystal.rotation.z = -dx * (curZ === 0 ? 0.95 : 0.44);
                crystal.scale.y = [1.4, 1.9, 1.55, 1, 1.18, 1.7][curZ];
                field.add(crystal);
              }
              field.position.set(-0.24, 0.08, 1.3);
              actors.add(field);
            }
            actors.add(motes);
            // V10 Live 3D Hero Shield Bubble & Pooled Status Particles (zero per-frame GPU allocs)
            const shieldMat = new T.MeshBasicMaterial({
              color: 0x6ce8ff,
              transparent: true,
              opacity: 0.24,
              wireframe: true,
              blending: T.AdditiveBlending,
              depthWrite: false,
            });
            const shieldDome = new T.Mesh(new T.IcosahedronGeometry(1.12, 1), shieldMat);
            shieldDome.visible = false;
            actors.add(shieldDome);
            const statusMat = new T.MeshBasicMaterial({
              transparent: true,
              opacity: 0.88,
              blending: T.AdditiveBlending,
              depthWrite: false,
            });
            const statusPool = new T.InstancedMesh(new T.OctahedronGeometry(0.085), statusMat, 64);
            statusPool.count = 0;
            statusPool.frustumCulled = false;
            statusPool.instanceMatrix.setUsage(T.DynamicDrawUsage);
            actors.add(statusPool);
            const statusPivot = new T.Object3D(),
              statusColor = new T.Color();

            active = {
              trim,
              lanes,
              arena,
              weatherFx,
              mantle,
              pathModel,
              showArt,
              travel: 0,
              scene,
              landscape,
              hero,
              charm,
              mobs,
              mobIds: curEnemies.map((e) => e.id),
              shadows,
              effects,
              seal,
              squad,
              dragon,
              field,
              marker,
              motes,
              glow,
              flash,
              shieldDome,
              shieldMat,
              statusPool,
              statusPivot,
              statusColor,
              fighting: curFighting,
              path: curPath,
              level: curLevel,
              quality: curQuality,
              low,
            };
            clearScene = () => {
              squad.dispose();
              // Shared buffers live until renderer teardown. Remove them before disposing the changing models.
              actors.remove(motes, effects.root, spellPool!.impact.root, ...shadows);
              scene.remove(actors);
              dispose(actors);
              active = null;
            };
            size();
          };

          engineRef.current.rebuild = buildStage;
          buildStage();

          const observer = new ResizeObserver(size);
          observer.observe(canvas);
          const mouse = new T.Vector2(),
            cast = new T.Raycaster();
          const select = (e: PointerEvent) => {
            if (!active || !active.fighting || ref.current.paused) return;
            const box = canvas.getBoundingClientRect();
            mouse.set(
              ((e.clientX - box.left) / box.width) * 2 - 1,
              1 - ((e.clientY - box.top) / box.height) * 2,
            );
            cast.setFromCamera(mouse, camera);
            if (active.field.visible && cast.intersectObject(active.field, true).length) {
              ref.current.onField?.();
              return;
            }
            if (active.mobs.length < 2) return;
            const i = active.mobs.findIndex((m) => cast.intersectObject(m.root).length);
            if (i >= 0) ref.current.onTarget(i);
          };
          canvas.addEventListener("pointerup", select);
          let frame = 0,
            last = -1000,
            shown = false;
          const tick = (now: number) => {
            if (stopped || failed || lostGpu) return;
            frame = requestAnimationFrame(tick);
            if (lostGpu || !active || (shown && typeof document !== "undefined" && document.hidden)) return;
            const st = active;
            const { cue, run: r, options: o, paused } = ref.current;
            const slow = o.calm || paused;
            // One still frame per change when paused or motion-reduced. Resize and input invalidate it.
            if (shown && slow && !dirty.current && !drag.current.active) return;
            if (
              shown &&
              now - last < (slow && !drag.current.active ? 170 : 1000 / (o.battery || st.low ? 30 : 60) - 0.7)
            )
              return;
            dirty.current = false;
            if (st.quality === 3 && resolution.sample(slow ? 0 : now - last)) size();
            last = now;
            const heavyHit = !!(
              cue &&
              (cue.crit ||
                cue.fusion ||
                cue.type === -3 ||
                cue.devoured ||
                cue.reactions?.some((a) => a.broken))
            );
            const progress =
              !cue || o.calm || o.instant ? 1 : motionTime(now, cue.token, cue.ms ?? 710 / o.speed, heavyHit);
            const movie = !cue && !o.calm && !o.instant ? ref.current.moment : null;
            const sceneTime = movie ? motionTime(now, movie.token, movie.ms, false) : 1;
            const sceneBeat = sceneTime === 1 ? 0 : Math.sin(Math.PI * sceneTime);
            const strike = Math.sin(Math.PI * Math.min(1, progress * 1.9));
            const reply = cue?.reply ? Math.sin(Math.PI * Math.max(0, (progress - 0.46) / 0.54)) : 0;
            const t = o.calm ? 0 : now * 0.001;
            st.landscape(t);
            st.weatherFx(t, !!o.fx);
            if (st.arena) st.arena(t, r?.enemies.find((e) => boss(e.id))?.phase ?? 1);
            st.showArt?.(t);
            const q = drag.current;
            if (!q.active) q.angle *= o.calm ? 0 : 0.915;
            const jumping =
              o.calm || ref.current.studio ? 0 : Math.sin(Math.min(1, (now - q.jump) / 540) * Math.PI);
            const ratio = w / h;
            // A punch-in may only consume the spare horizontal margin.
            const closeUp =
              1 +
              (o.camera && !o.calm
                ? (cue?.type === -3
                    ? 0.125
                    : cue?.feast
                      ? 0.15
                      : cue?.devoured
                        ? 0.096
                        : cue?.crit
                          ? 0.061
                          : 0.023) *
                    strike +
                  sceneBeat * 0.076
                : 0);
            const fit = ref.current.studio
              ? studioZoom(ratio, st.level)
              : st.fighting
                ? combatFraming(ratio, wide, st.mobs.length > 1, !!st.arena, closeUp)
                : Math.min(
                    wide ? 1.13 : !r ? 1.03 : 1.32,
                    ratio *
                      (r?.screen === "map" || r?.screen === "shop" || r?.screen === "event"
                        ? wide
                          ? 0.55
                          : 0.89
                        : wide
                          ? 0.82
                          : 1.34),
                  );
            const heavy =
              o.camera &&
              !o.calm &&
              !!cue &&
              progress >= 0.3 &&
              progress < 0.72 &&
              (cue.crit || cue.type === -3 || cue.type === -4 || cue.type % 4 === 3 || cue.lost > 0);
            const shakeMag = heavy
              ? (cue.type === -3 || cue.devoured ? 0.14 : cue.crit ? 0.1 : 0.065) *
                Math.sin(((progress - 0.3) / 0.42) * Math.PI) *
                (1 - progress)
              : 0;
            const shakeX = shakeMag ? Math.sin(now * 0.085) * shakeMag : 0;
            const shakeY = shakeMag ? Math.cos(now * 0.11) * shakeMag * 0.7 : 0;
            const nextZoom = fit * (st.fighting && r ? 1 - Math.min(0.26, r.pet * 0.022) : 1);
            if (Math.abs(camera.zoom - nextZoom) > 1e-4) {
              camera.zoom = nextZoom;
              camera.updateProjectionMatrix();
            }
            camera.position.set(shakeX, 3.5 + shakeY + (st.fighting && r ? Math.min(3, r.pet * 0.29) : 0), 9);
            const sweep = o.camera && heavyHit ? Math.sin(progress * Math.PI) * 0.14 : 0;
            camera.lookAt(
              shakeX * 0.35 + sweep * (cue?.devoured ? -1 : 1),
              (ref.current.studio ? 1.28 : 1.05) + shakeY * 0.35 + sweep * 0.33,
              0,
            );
            const mapping = r?.screen === "map";
            const visit = r?.screen === "event" || r?.screen === "shop";
            const goal = mapping ? (ref.current.lane ?? r.lane) - 1 : 0;
            st.travel += (goal - st.travel) * (o.calm ? 1 : 0.16);
            const stance = st.fighting
              ? st.mobs.length > 1
                ? -1.59
                : -1.48
              : visit
                ? -1.1
                : st.travel * 1.42;
            const sizeHero = mapping
              ? 0.73
              : visit
                ? 0.82
                : st.fighting
                  ? st.mobs.length > 1
                    ? 0.834
                    : 0.89
                  : st.level >= 2
                    ? 1.04
                    : 1.13;
            const castPath = cue?.path ?? st.path;
            const melee =
              cue?.type === -1 || (MELEE_PATHS.has(castPath) && cue?.type !== -3 && cue?.type !== -4);
            const mass = weight(st.path);
            const down = r?.screen === "loss";
            const rest = idle(st.path, t, !!cue || slow || down || !!ref.current.studio);
            const dodge = cue?.dodged ? reply : 0;
            const recoil = cue?.hitTaken ? reply : cue?.blocked ? reply * 0.3 : 0;
            const rise = movie?.kind === "evolve" ? sceneBeat : 0;
            const win =
              movie?.kind === "victory" ? Math.abs(Math.sin(2 * Math.PI * sceneTime)) * sceneBeat : 0;
            const slump = down
              ? movie?.kind === "defeat"
                ? T.MathUtils.smoothstep(sceneTime, 0, 0.58)
                : 1
              : 0;
            const gather = Math.sin(Math.PI * Math.min(1, progress / 0.16));
            const cast = !melee && !cue?.guard && cue?.type !== -4 ? strike : 0;
            const eating = cue?.type === -4 && progress < 1;
            const swallow = eating ? T.MathUtils.smoothstep(progress, 0.16, 0.77) : 0;
            const gulp = eating ? Math.sin(Math.PI * T.MathUtils.smoothstep(progress, 0.63, 1)) : 0;
            const roll = cue?.guard
              ? 0
              : eating
                ? strike * 0.39
                : melee
                  ? strike * (st.mobs.length > 1 ? 0.39 : 0.65)
                  : strike * 0.17;
            const lift = cue?.guard
              ? 0
              : castPath === 9
                ? 0.58
                : castPath === 1 || castPath === 10
                  ? 0.39
                  : 0.2;
            st.hero.root.rotation.y = st.fighting ? 0.54 : q.angle + 0.1 * Math.sin(1.39 * t);
            st.hero.root.position.set(
              stance + rest.x + (roll - 0.16 * recoil - 0.39 * dodge - 0.08 * gather) / mass,
              0.06 +
                (mapping && !o.calm ? Math.abs(goal - st.travel) * 0.19 : 0) +
                (lift * strike + 0.28 * dodge + 0.14 * cast + 0.3 * win) / Math.sqrt(mass) +
                0.37 * rise +
                rest.y +
                0.38 * jumping,
              -0.63 * dodge,
            );
            st.hero.root.rotation.z =
              -strike * (melee ? 0.24 : -0.09) +
              rest.tilt +
              0.16 * recoil -
              0.32 * dodge +
              0.44 * slump +
              0.21 * win;
            st.hero.root.rotation.x = cue?.guard ? strike * 0.19 : -0.17 * cast + 0.21 * slump;
            if (rise) st.hero.root.rotation.y += Math.PI * 2 * T.MathUtils.smoothstep(sceneTime, 0.11, 0.91);
            if (castPath === 9 && st.fighting)
              st.hero.root.rotation.y += 2 * Math.PI * Math.min(progress * 1.9, 1);
            if (st.fighting && cue?.guard) st.hero.root.rotation.y = 0.54 - 0.18 * strike;
            // Conserve the gel volume while the body stretches, braces, then rebounds.
            const spring = progress < 0.38 ? 0 : Math.sin((progress - 0.38) * 17) * (1 - progress);
            const stretch = Math.max(
              0.64,
              rest.stretch +
                ((cue?.guard ? -0.2 : 0.11) * strike -
                  0.13 * gather +
                  spring * 0.13 -
                  0.15 * recoil +
                  0.09 * dodge) /
                  mass -
                0.29 * slump +
                0.11 * rise +
                0.09 * win,
            );
            const bulk = sizeHero * (1 + 0.052 * jumping + 0.17 * gulp);
            st.hero.root.scale.set(bulk / Math.sqrt(stretch), bulk * stretch, bulk / Math.sqrt(stretch));
            st.hero.root.userData.bite = eating ? Math.sin(Math.PI * progress) : 0;
            st.hero.root.userData.pain = cue?.hitTaken ? reply : 0;
            st.hero.root.userData.won = r?.screen === "clear" || r?.screen === "reward";
            st.hero.animate(t, strike, r ? r.hp / r.max : 1);
            st.mantle?.(t, strike);
            if (r) st.pathModel?.(r, t, strike, o.fx);
            if (st.charm) {
              const offset = st.fighting && r?.v.mixSpent ? -0.12 : 0;
              st.charm.position.copy(st.hero.root.position);
              st.charm.position.x -= 1.02 * sizeHero;
              st.charm.position.y += (1.23 + 0.078 * Math.sin(2.6 * t)) * sizeHero + offset;
              st.charm.position.z = 0.61;
              st.charm.rotation.set(-0.15, 0.33 * Math.sin(t * 1.7), 0.09 * Math.cos(t * 2));
              st.charm.scale.setScalar((0.43 + offset) * sizeHero);
            }
            st.shieldDome.visible = st.fighting && !!r && (r.guard > 0 || !!cue?.guard) && o.fx;
            if (st.shieldDome.visible && r) {
              st.shieldDome.position.set(
                st.hero.root.position.x,
                st.hero.root.position.y + 0.85,
                st.hero.root.position.z,
              );
              st.shieldDome.rotation.set(t * 0.35, t * 0.55, 0);
              const pulse = 1 + 0.04 * Math.sin(t * 4) + Math.min(0.18, r.guard * 0.004);
              st.shieldDome.scale.setScalar(sizeHero * pulse);
              st.shieldMat.opacity = 0.2 + Math.min(0.22, r.guard * 0.006);
            }
            st.shadows[0].position.z = st.hero.root.position.z;
            st.shadows[0].position.x = st.hero.root.position.x;
            st.shadows[0].scale.setScalar(sizeHero);
            const target = r?.target || 0;
            const aim = cue?.target ?? (movie && movie.target >= 0 ? movie.target : 0);
            const counter = cue?.source ?? 0;
            const tx = st.lanes[aim]?.x ?? 1.49,
              tz = st.lanes[aim]?.z ?? 0;
            st.seal(
              t,
              strike,
              o.fx,
              st.fighting && r?.primary === 10 ? (!o.calm && progress < 1 && cue?.runes) || r.v.mix : "",
              stance,
            );
            st.effects.render(
              cue,
              progress,
              tx,
              r?.enemies[counter]?.id ?? 0,
              tz,
              o.fx && st.fighting && !o.calm,
              st.lanes,
              stance,
            );
            spellPool?.impact.update(
              cue,
              progress,
              st.hero.root.position,
              focusPoint.set(tx, 0.06, tz),
              o.fx && (st.fighting || !!movie) && !o.calm && !o.instant,
              movie,
              sceneTime,
            );
            st.field.visible = st.fighting && !r?.usedTerrain;
            st.field.rotation.y = 0.22 * Math.sin(t * 1.8);
            st.marker.visible = st.fighting && st.mobs.length > 0;
            st.mobs.forEach((m, i) => {
              const e = r?.enemies[i];
              const enemyId = st.mobIds[i];
              const activeMob = i === aim || !!cue?.all,
                big = boss(enemyId);
              const { scale: mobSize, z: depth } = st.lanes[i];
              let x = st.lanes[i].x;
              const reaction = cue?.reactions?.[i];
              const bossPose =
                movie?.target === i && (movie.kind === "arrival" || movie.kind === "phase") ? sceneBeat : 0;
              const sidestep = cue?.evaded?.includes(i) ? strike : 0;
              const impact = (
                reaction ? reaction.damage || reaction.broken || reaction.stagger : activeMob && cue?.amount
              )
                ? Math.sin(Math.min(1, Math.max(0, (progress - 0.18) * 2.1)) * Math.PI)
                : 0;
              const attack = i === counter ? reply : 0;
              const airborne = !!r && !!e && enemyId === 11 && intent(r, e).type === 1;
              const fly =
                e?.role !== "vent" &&
                [
                  4, 8, 10, 11, 14, 16, 24, 25, 29, 30, 31, 33, 34, 49, 50, 52, 53, 54, 56, 57, 58, 59,
                ].includes(enemyId);
              const leap = [0, 6, 9, 12, 13, 18, 26, 27, 36, 38, 41, 43, 46, 48].includes(enemyId);
              const pull = activeMob ? swallow : 0;
              const phase = e?.phase ?? 1;
              const buckle = reaction?.broken
                ? Math.sin(Math.PI * T.MathUtils.smoothstep(progress, 0.22, 0.89))
                : 0;
              const stagger =
                impact * (reaction?.stagger ? 0.41 : cue?.crit ? 0.29 : 0.16) * (big ? 0.57 : 1) +
                sidestep * 0.21;
              x += stagger - (fly ? 0.28 : leap ? 0.75 : big ? 0.55 : 0.42) * attack;
              x += (st.hero.root.position.x + 0.35 - x) * pull;
              m.root.position.set(
                x,
                (airborne ? 0.55 : 0.06) +
                  (fly ? 0.3 : leap ? 0.48 : 0.085) * attack +
                  (fly ? 0.037 * Math.sin(t * 2.52) : 0) +
                  0.19 * bossPose +
                  0.32 * sidestep +
                  0.68 * pull +
                  0.63 * Math.sin(pull * Math.PI),
                depth * (1 - pull) - sidestep * 0.64 + 0.74 * pull,
              );
              const swing = fly ? -0.32 : leap ? 0.22 : big ? -0.18 : 0.1;
              m.root.rotation.set(
                (fly ? 0.19 : leap ? -0.12 : 0) * attack,
                -0.53 + 0.06 * Math.cos(t * 1.42) + swing * attack,
                -0.31 * buckle +
                  0.19 * sidestep +
                  0.12 * bossPose -
                  (reaction?.stagger ? 0.27 : 0.11) * impact +
                  (big ? 0.19 : 0.12) * attack +
                  pull * 5.8,
              );
              const fade =
                !o.calm && i === aim && cue?.finish && progress < 1
                  ? 1 - Math.max(0, (progress - 0.44) / 0.56)
                  : 1;
              const squash =
                (e?.broken ? 0.82 : e?.exposed ? 0.91 : 1) +
                0.12 * bossPose -
                0.21 * buckle -
                impact * 0.11 +
                attack * 0.095;
              const size = mobSize * (pull ? 1 - pull : fade) * (big ? 1 + 0.042 * (phase - 1) : 1);
              m.root.scale.set(size / Math.sqrt(squash), size * squash, size / Math.sqrt(squash));
              m.animate(t, attack, e?.phase || 1);
              st.trim[i]?.(t, attack, phase);
              const shadow = st.shadows[i + 1];
              shadow.position.set(x, 0.03, m.root.position.z);
              shadow.scale.setScalar(size * (airborne ? 0.61 : 1));
              if (target === i) {
                const pulse = o.calm ? 1.06 : 1.05 + 0.08 * Math.sin(t * 5.2);
                st.marker.position.set(x, 0.048, depth);
                st.marker.scale.setScalar(size * pulse);
                st.marker.rotation.z = o.calm ? 0 : t * 0.65;
              }
            });
            if (st.fighting && r) st.squad.draw(r, t, strike, !!st.pathModel);
            // Update pooled 3D status particles around afflicted enemies & hero
            st.statusPool.count = 0;
            if (st.fighting && r && o.fx) {
              const pushP = (hex: number, px: number, py: number, pz: number, sc: number, rot: number) => {
                if (st.statusPool.count >= 64) return;
                st.statusPivot.position.set(px, py, pz);
                st.statusPivot.scale.setScalar(sc);
                st.statusPivot.rotation.set(rot, rot * 1.3, 0);
                st.statusPivot.updateMatrix();
                st.statusPool.setMatrixAt(st.statusPool.count, st.statusPivot.matrix);
                st.statusPool.setColorAt(st.statusPool.count++, st.statusColor.setHex(hex));
              };
              st.mobs.forEach((m, i) => {
                const foe = r.enemies[i];
                if (!foe) return;
                const bx = m.root.position.x,
                  by = m.root.position.y + 0.8,
                  bz = m.root.position.z;
                if (foe.broken || foe.exposed) {
                  for (let k = 0; k < 3; k++) {
                    const angle = t * 2.2 + (k * Math.PI * 2) / 3;
                    pushP(
                      0xffda56,
                      bx + 0.52 * Math.cos(angle),
                      by + 0.99,
                      bz + 0.52 * Math.sin(angle),
                      0.095,
                      angle,
                    );
                  }
                }
                if (boss(foe.id) && foe.phase > 1) {
                  const count = foe.phase === 3 ? 10 : 6;
                  for (let k = 0; k < count; k++) {
                    const a = t * 1.7 + (Math.PI * 2 * k) / count;
                    pushP(
                      foe.phase === 3 ? 0xff694c : 0xffd761,
                      bx + 1.07 * Math.cos(a),
                      by + 0.38 * Math.sin(a * 2 + t),
                      bz + 1.07 * Math.sin(a),
                      0.067,
                      a,
                    );
                  }
                }
                const partner = linkPartner(r, foe);
                if (partner && !o.calm) {
                  const mate = st.mobs[r.enemies.indexOf(partner)]?.root.position;
                  if (mate)
                    for (let j = 0; j < 6; j++) {
                      const p = (j / 6 + t * 0.64) % 1;
                      pushP(
                        j % 2 ? 0xffdc79 : 0x8dffdc,
                        mate.x + (bx - mate.x) * p,
                        by + 0.28 + 0.52 * Math.sin(Math.PI * p),
                        mate.z + (bz - mate.z) * p,
                        0.54,
                        t * 3 + j,
                      );
                    }
                }
                if (foe.role === "root" || foe.role === "regen") {
                  const parent = st.mobs.find((_, j) => boss(st.mobIds[j]));
                  if (parent)
                    for (let k = 0; k < 6; k++) {
                      const p = (k / 6 + (o.calm ? 0 : t * 0.56)) % 1;
                      pushP(
                        0x83ff85,
                        bx + (parent.root.position.x - bx) * p,
                        by + 0.45 * Math.sin(p * Math.PI),
                        bz + (parent.root.position.z - bz) * p,
                        0.85,
                        p,
                      );
                    }
                }
                if (foe.role === "toxin" || foe.role === "vent" || foe.smog) {
                  for (let k = 0; k < 6; k++) {
                    const a = k * 1.05 + (o.calm ? 0 : t);
                    pushP(
                      foe.role === "vent" ? 0xff9922 : 0xcbff46,
                      bx + 0.52 * Math.sin(a),
                      by + 0.48 + 0.18 * Math.sin(a * 2),
                      bz + 0.52 * Math.cos(a),
                      0.84,
                      a,
                    );
                  }
                }
                if (foe.burn > 0)
                  for (let k = 0; k < 5; k++) {
                    const a = t * 3.1 + k * 1.25;
                    const lift = ((t * 1.1 + k * 0.23) % 1) * 1.1;
                    pushP(
                      k % 2 ? 0xffdd55 : 0xff6b2b,
                      bx + Math.cos(a) * 0.62,
                      by - 0.35 + lift,
                      bz + Math.sin(a) * 0.55,
                      0.85,
                      a,
                    );
                  }
                if (foe.cold > 0 || foe.stun > 0)
                  for (let k = 0; k < (foe.stun ? 6 : 4); k++) {
                    const a = t * 2.2 + (k * Math.PI * 2) / (foe.stun ? 6 : 4);
                    pushP(
                      0x7ef2ff,
                      bx + Math.cos(a) * 0.8,
                      by + 0.1 + Math.sin(a * 2) * 0.15,
                      bz + Math.sin(a) * 0.72,
                      foe.stun ? 1.15 : 0.85,
                      a,
                    );
                  }
                if (foe.venom > 0)
                  for (let k = 0; k < 4; k++) {
                    const a = t * 2.5 + k * 1.57;
                    const lift = ((t * 0.8 + k * 0.27) % 1) * 0.95;
                    pushP(
                      0xa8f553,
                      bx + Math.cos(a) * 0.58,
                      by - 0.3 + lift,
                      bz + Math.sin(a) * 0.52,
                      0.75,
                      a,
                    );
                  }
                if (foe.bleed > 0)
                  for (let k = 0; k < 3; k++) {
                    const a = -t * 2.4 + k * 2.1;
                    pushP(
                      0xff5277,
                      bx + Math.cos(a) * 0.65,
                      by - 0.1 + Math.sin(t * 3 + k) * 0.2,
                      bz + Math.sin(a) * 0.5,
                      0.72,
                      a,
                    );
                  }
                if (foe.mark > 0)
                  for (let k = 0; k < 5; k++) {
                    const a = -t * 3.4 + (k * Math.PI * 2) / 5;
                    pushP(0xe48aff, bx + Math.cos(a) * 0.92, by + 0.52, bz + Math.sin(a) * 0.92, 0.8, a);
                  }
              });
              if (r.roots > 0)
                for (let k = 0; k < 4; k++) {
                  const a = t * 2.1 + k * 1.57;
                  const lift = ((t * 0.7 + k * 0.25) % 1) * 0.9;
                  pushP(
                    0x63f5a8,
                    st.hero.root.position.x + Math.cos(a) * 0.7,
                    0.25 + lift,
                    Math.sin(a) * 0.6,
                    0.75,
                    a,
                  );
                }
            }
            st.statusPool.instanceMatrix.needsUpdate = true;
            if (st.statusPool.instanceColor) st.statusPool.instanceColor.needsUpdate = true;
            if (st.dragon) {
              st.dragon.root.visible = st.fighting;
              st.dragon.root.scale.setScalar(0.41);
              st.dragon.root.position.set(-2.41, 1.35 + 0.12 * Math.sin(3 * t), -0.55);
              st.dragon.animate(t, strike, 1);
            }
            const color = cue?.color || "#ffdaa2";
            st.flash.position.set(0, 1.8, 1.2);
            st.flash.color.set(color);
            st.flash.intensity = o.fx ? strike * 5 : 0;
            st.motes.visible = !!cue && progress < 0.68 && o.fx;
            if (st.motes.visible) {
              st.glow.color.set(color);
              st.glow.opacity = Math.sin(progress * Math.PI);
              const guard = cue?.guard;
              st.motes.count = o.battery
                ? 8
                : st.low || (st.quality === 3 && resolution.ratio < 1)
                  ? 12
                  : st.quality === 3 && resolution.ratio === 1
                    ? 18
                    : 26;
              const m = motePivot;
              for (let i = 0; i < st.motes.count; i++) {
                const a = i * 2.4 + t * 5;
                const k = guard ? 1.12 : (0.26 + (i % 7) * 0.15) * (eating ? 1 - progress : progress);
                const x = guard
                  ? stance
                  : eating
                    ? tx + (st.hero.root.position.x - tx) * progress
                    : Math.min(1.42, -1.38 + progress * 5);
                m.position.set(
                  x + Math.cos(a) * k,
                  1 + Math.sin(a) * k + (eating ? 0.42 * Math.sin(progress * Math.PI) : 0),
                  0.67 + 0.42 * Math.cos(3 * a) + (eating ? tz * (1 - progress) : 0),
                );
                m.rotation.z = a;
                m.scale.set(1.3, 0.62, 1);
                m.updateMatrix();
                st.motes.setMatrixAt(i, m.matrix);
              }
              st.motes.instanceMatrix.needsUpdate = true;
            }
            renderer.render(st.scene, camera);
            if (!failed && !shown) {
              shown = true;
              setReady(true);
            }
          };
          frame = requestAnimationFrame(tick);
          clearRenderer = () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            canvas.removeEventListener("pointerup", select);
            engineRef.current.rebuild = undefined;
            clearScene();
            if (world) dispose(world.scene);
            if (spellPool) {
              dispose(spellPool.stage.root);
              dispose(spellPool.impact.root);
            }
            dispose(motes);
            shadowPlane.dispose();
            shadowInk.dispose();
            renderer.dispose();
          };
        },
      )
      .catch((err) => {
        console.warn(err);
        if (!stopped) fail();
      });
    return () => {
      stopped = true;
      clearRenderer();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      setReady(false);
    };
  }, [cycle, showcase]);
  useEffect(() => {
    engineRef.current.rebuild?.();
  }, [
    g,
    path,
    level,
    second,
    z,
    ids,
    quality,
    fighting,
    hasDragon,
    decoration,
    legendary,
    climate,
    charmName,
    venue,
    branches,
    props.aurora,
    props.crown,
    wardrobeKey,
  ]);
  return (
    <div className={"theatre " + (fighting ? "in-fight" : "") + (ready ? " online" : "")}>
      {!ready && !fighting && (
        <small className="loading348" role="status">
          {fallback ? "โหมดภาพนิ่ง" : "เตรียมฉาก 3D · " + completed + "/" + (showcase ? 9 : 14)}
        </small>
      )}
      {!ready && (
        <div className="backdrop3d" style={{ backgroundImage: "url(/mini/b" + z + ".webp)" }}>
          <img alt="" src={"/v9/" + portrait + ".webp"} />
          {enemies.map((e, i) => (
            <img alt="" key={i} src={"/v9/m" + e.id + ".webp"} />
          ))}
        </div>
      )}
      {!ready && fighting && r && r.pet > 0 && (
        <div
          className={"fallback8" + (r.pet > 8 ? " dense13" : "")}
          aria-label={"กองทัพบริวาร " + r.pet + " ตัว"}
        >
          {r.v.army.map((u, i) => (
            <span className="fb-unit13" key={i}>
              <img alt={"บริวาร " + (i + 1)} src={"/icons/units/u" + u.kind + ".svg"} />
              {u.level > 1 && <b>Lv.{u.level}</b>}
            </span>
          ))}
        </div>
      )}
      <canvas
        key={cycle}
        ref={el}
        aria-label="สนามสามมิติ"
        onPointerDown={(e) => {
          if (fighting) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, active: true, angle: 0, jump: performance.now() };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d.active) d.angle = (e.clientX - d.x) * 0.017;
        }}
        onLostPointerCapture={() => {
          drag.current.active = false;
          dirty.current = true;
        }}
      />
      {props.moment && !cue && !options.calm && !options.instant && (
        <div
          key={props.moment.token}
          className={"scene37 " + props.moment.kind}
          aria-hidden="true"
          style={{ animationDuration: props.moment.ms + "ms" }}
        >
          <small>
            {
              {
                arrival: "บอสปรากฏตัว",
                phase: "เปลี่ยนรูปแบบการโจมตี",
                evolve: "วิวัฒนาการ",
                legend: "สมบัติตำนาน",
                victory: "จบการต่อสู้",
                defeat: "จบการต่อสู้",
              }[props.moment.kind]
            }
          </small>
          <b>{props.moment.title}</b>
        </div>
      )}
      {cue && fighting && !options.calm && !options.instant && (
        <div
          className="numbers"
          key={cue.token}
          style={{ "--duration33": (cue.ms ?? 710 / options.speed) + "ms" } as import("react").CSSProperties}
        >
          {cue.type === -3 && !cue.fusion && <span className="pop-fusion13">{ultNames[cue.path]}</span>}
          {cue.devoured && <span className="pop-devour10">{cue.feast ? "กลืนกินพิเศษ!" : "กลืนกิน!"}</span>}
          {cue.fusion && <span className="pop-fusion13">{cue.fusion}!</span>}
          {!cue.devoured && cue.amount > 0 && (
            <b className={cue.crit ? "pop-crit10" : ""}>
              {cue.crit ? "CRIT! " : ""}−{cue.amount}
            </b>
          )}
          {cue.dodged ? (
            <span className="pop-block10">หลบได้!</span>
          ) : cue.reactions?.some((a) => a.broken) ? (
            <span className="pop-weak10">เบรก!</span>
          ) : cue.reactions?.some((a) => a.stagger) ? (
            <span className="pop-weak10">สวนกลับ!</span>
          ) : cue.evaded?.includes(cue.target) ? (
            <span className="pop-block10">พลาด</span>
          ) : (
            cue.weak && cue.amount > 0 && <span className="pop-weak10">ชนะธาตุ!</span>
          )}
          {!!cue.healed && cue.healed > 0 && <span className="pop-heal10">+{cue.healed} HP</span>}
          {!!cue.blocked && cue.blocked > 0 && <span className="pop-block10">กันได้ {cue.blocked}</span>}
          {cue.lost > 0 && <strong>−{cue.lost}</strong>}
        </div>
      )}
    </div>
  );
}
export default memo(Theatre);

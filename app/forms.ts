import * as T from "three";

type Palette = "grove" | "ember" | "prism";
type V = [number, number, number];
type Paint = number | T.Material;
type Node = T.Object3D;
type Step = (t: number, attack: number, health: number) => void;
const pi = Math.PI;
const sides = [-1, 1];
const ink = 0x12132b,
  gold = 0xffbc39,
  lemon = 0xffef9f,
  ivory = 0xffffe4;
// Shadow, center, transmitted light, element accent. The last row is the prism starter.
const hues = [
  [0xb81520, 0xff6020, 0xffdf30, 0xff7c1f],
  [0x1659be, 0x51dfff, 0xecffff, 0x93fbff],
  [0xd56806, 0xffcf0b, 0xffff8a, 0xffed50],
  [0x2a8632, 0xa7f335, 0xfcff67, 0xcc76ff],
  [0x630739, 0xd72256, 0xff734c, 0xfe3253],
  [0x23396c, 0x519ac5, 0xa2ffff, 0x69e0ff],
  [0x932039, 0xff5547, 0xffaa33, 0xff4538],
  [0x00796b, 0x18e7a0, 0xcaff53, 0x79eb26],
  [0x4650bd, 0x9190ff, 0xffc4ff, 0xffb9fa],
  [0x1d144d, 0x693eba, 0xbc72ff, 0xa168ff],
  [0x332393, 0xaa5aff, 0xfd98ff, 0xff8bea],
  [0x611463, 0xdb318d, 0xff989b, 0xff6ec1],
  [0x5b22bc, 0xb968ff, 0xfbcaff, 0xd4aaff],
];
const palettePaths = { grove: 7, ember: 0, prism: 12 };

function candy(path: number, aurora = false, low = false) {
  const [shade, heart, light, rim] = hues[path].map((x) => new T.Color(x).convertLinearToSRGB());
  if (aurora) {
    const base = (0.49 + path * 0.077) % 1;
    shade.setHSL((base + 0.14) % 1, 0.82, 0.3);
    heart.setHSL(base, 0.85, 0.56);
    light.setHSL((base + 0.9) % 1, 0.96, 0.78);
    rim.setHSL((base + 0.42) % 1, 0.99, 0.68);
  }
  // View-space softbox highlights, transmitted light and per-path rim accent.
  // Keep a depth-writing core. Only the thin outer jelly transmits the scene.
  return new T.ShaderMaterial({
    transparent: !low,
    depthWrite: true,
    uniforms: {
      shade: { value: shade },
      heart: { value: heart },
      light: { value: light },
      rim: { value: rim },
      tick: { value: 0 },
      flash: { value: 0 },
    },
    vertexShader: `
     varying vec3 N,P;
     void main() {
       N=normalMatrix*normal; P=position;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
    fragmentShader: `
     varying vec3 N,P;
     uniform vec3 shade,heart,light,rim;
     uniform float tick,flash;
     float spot(vec2 a,vec2 c,vec2 scale,float angle) {
       float r=cos(angle),s=sin(angle);
       float d=length(mat2(r,-s,s,r)*(a-c)/scale);
       return .77*(1.-smoothstep(.79,1.,d)) + .23*exp(-d*d*.77);
     }
     void main() {
       vec3 n=normalize(N);
       float edge=clamp(n.z,0.,1.);
       float depth=smoothstep(.02,1.,edge);
       float warm=clamp(.59*n.y-.24*n.x+.25,0.,1.);
       vec3 col=mix(shade,heart,.18+.51*depth+.36*warm);
       col=mix(col,light,.86*smoothstep(.48,1.,warm));
       float band=sin(P.x*8.+tick+P.y*7.)*.06+sin(P.z*17.-tick+P.x*8.)*.037;
       float wave=P.y-.18-band;
       col+=.28*light*exp(-12.*abs(wave))+.22*light*exp(-30.*abs(wave-.105));
       col=mix(col,shade,.24*exp(-19.*abs(edge-.43)));
       vec3 rimTint=mix(vec3(.72,1.,1.),rim,.55);
       col+=.26*rimTint*smoothstep(.18,.8,n.x-.5*n.y)*(1.-smoothstep(.2,.9,edge));
       col+=.53*rimTint*exp(-18.*abs(edge-.21));
       col*=.62+.38*smoothstep(.0,.13,edge);
       float sparkle=spot(n.xy,vec2(-.48,.53),vec2(.224,.091),.69)
          +spot(n.xy,vec2(-.71,.29),vec2(.055,.069),-.42)
          +.78*spot(n.xy,vec2(.59,.47),vec2(.146,.057),-.84)
          +.7*spot(n.xy,vec2(.76,.22),vec2(.04,.044),0.)
          +.56*spot(n.xy,vec2(-.91,-.15),vec2(.026,.173),.16);
       col=mix(col,vec3(.995,1.,1.),min(1.,1.38*sparkle));
       col=mix(col,light,flash*.23);
       float sheen=pow(max(0.,dot(n,normalize(vec3(.24,-.63,.74)))),14.);
       float fold=abs(n.y+.56+sin(5.*n.x+tick*.63)*.09);
       float caustic=(1.-smoothstep(.015,.092,fold))*smoothstep(.02,.23,P.y);
       col+=light*(.19*sheen+.12*caustic);
       col*=mix(.74,1.,smoothstep(.0,.24,P.y));
       float shell=(1.-smoothstep(.24,.93,edge))*smoothstep(.0,.32,P.y);
       gl_FragColor=vec4(col,1.-.14*shell*(1.-min(1.,sparkle)));
     }`,
  });
}

export function form(
  palette: Palette,
  path: number,
  level: number,
  secondary: number,
  low: boolean,
  aurora = false,
  starCrown = false,
  pieces: readonly number[] = [],
) {
  const evolved = level > 0 && path >= 0 && path < 12;
  const advanced = evolved && level >= 2;
  const id = path >= 0 && path < 12 ? path : palettePaths[palette];
  const accent = hues[id][3];
  const mixed = evolved && secondary >= 0 && secondary < 12 && secondary !== id;
  const gem = mixed ? hues[secondary][3] : accent;
  const root = new T.Group();
  const steps: Step[] = [];
  const sphere = new T.SphereGeometry(1, low ? 10 : 18, low ? 7 : 12);
  const detail = new T.SphereGeometry(1, low ? 7 : 10, low ? 5 : 7);
  const materials = new Map<number, T.Material>();
  function paint(c: Paint) {
    if (typeof c !== "number") return c;
    if (!materials.has(c))
      materials.set(
        c,
        new T.MeshPhongMaterial({
          color: c,
          specular: c === gold ? 0xffe381 : 0x373134,
          shininess: c === gold ? 32 : 52,
          emissive: new T.Color(c).multiplyScalar(c === gold ? 0.23 : 0.105),
        }),
      );
    return materials.get(c)!;
  }
  const lit = (color: number) => new T.MeshBasicMaterial({ color });
  const highlight = lit(0xffffff);
  function group(p: Node, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    p.add(g);
    g.position.set(x, y, z);
    return g;
  }
  function mesh(p: Node, geometry: T.BufferGeometry, c: Paint, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geometry, paint(c));
    p.add(m);
    m.position.set(x, y, z);
    return m;
  }
  function oval(p: Node, c: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
    const o = mesh(p, Math.max(w, h, d) < 0.085 ? detail : sphere, c, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function orb(p: Node, c: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
    const o = oval(p, c, x, y, z, w, h, d);
    oval(o, highlight, -0.31, 0.48, 0.815, 0.21, 0.17, 0.088);
    return o;
  }
  function tube(p: Node, c: Paint, r: number, ...points: V[]) {
    const curve = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)));
    return mesh(p, new T.TubeGeometry(curve, Math.max(points.length, 8) * (low ? 1 : 2), r, low ? 5 : 8), c);
  }
  function loop(p: Node, c: Paint, x: number, y: number, z: number, r: number, w: number, flat = true) {
    const o = mesh(p, new T.TorusGeometry(r, w, low ? 5 : 8, low ? 20 : 44), c, x, y, z);
    if (flat) o.rotation.x = pi / 2;
    return o;
  }
  function cone(p: Node, c: Paint, x: number, y: number, z: number, r: number, h: number, angle = 0, n = 8) {
    const m = mesh(p, new T.ConeGeometry(r, h, n), c, x, y, z);
    m.rotation.z = angle;
    return m;
  }
  // Cross-sections of a bent, tapered solid; slopes allow curled horns, hats and flames.
  function sweep(p: Node, c: Paint, sections: V[], slices = low ? 10 : 20) {
    const geometry = new T.LatheGeometry(
      sections.map(([r, y]) => new T.Vector2(r, y)),
      slices,
    );
    const buffer = geometry.attributes.position;
    for (let k = 0; k < buffer.count; k++) buffer.setX(k, buffer.getX(k) + sections[k % sections.length][2]);
    geometry.computeVertexNormals();
    return mesh(p, geometry, c);
  }
  function cutout(p: Node, c: Paint, points: number[][], depth = 0.045) {
    const shape = new T.Shape(points.map((pt) => new T.Vector2(pt[0], pt[1])));
    return mesh(
      p,
      new T.ExtrudeGeometry(shape, { depth, bevelSize: 0.009, bevelThickness: 0.009, bevelSegments: 1 }),
      c,
    );
  }
  function star(p: Node, c: Paint, x: number, y: number, z: number, r: number, n = 4) {
    const o = cutout(
      p,
      c,
      Array.from({ length: n * 2 }, (_, i) => {
        const a = (i * pi) / n,
          b = i % 2 ? 0.46 : 1;
        return [Math.sin(a) * b, Math.cos(a) * b];
      }),
      0.19,
    );
    o.scale.setScalar(r);
    o.position.set(x, y, z);
    return o;
  }
  function gemStone(p: Node, c: Paint, x: number, y: number, z: number, s: number, tilt = 0) {
    const o = mesh(p, new T.OctahedronGeometry(1), c, x, y, z);
    o.rotation.z = tilt;
    o.scale.set(s * 0.68, s, s * 0.6);
    return o;
  }

  const body = group(root);
  body.name = "gel-body";
  const gel = candy(id, aurora, low);
  let mood = "neutral";
  if (starCrown) {
    const halo = group(body, 1.25, 1.52, 0.31);
    halo.name = "star-crown";
    loop(halo, gold, 0, 0, 0, 0.195, 0.036);
    loop(halo, lemon, 0, 0.05, 0, 0.204, 0.012);
    for (let i = 0; i < 5; i++) {
      const u = (2 * pi * i) / 5,
        x = 0.19 * Math.sin(u),
        z = 0.19 * Math.cos(u);
      cone(halo, gold, x, 0.115, z, 0.095, 0.213, 0, 5);
      orb(halo, accent, x, 0.222, z, 0.039);
    }
    star(halo, lit(lemon), 0, 0.07, 0.218, 0.081, 5);
    steps.push((t) => {
      halo.position.y = 1.52 + 0.067 * Math.sin(2 * t);
      halo.rotation.set(0.24, 0.42 * t, -0.18);
    });
  }
  const profile = new T.SplineCurve(
    [
      [0, 0],
      [0.61, 0.01],
      [0.86, 0.055],
      [1.01, 0.19],
      [1.065, 0.435],
      [1.034, 0.685],
      [0.944, 0.961],
      [0.785, 1.22],
      [0.554, 1.421],
      [0.286, 1.533],
      [0, 1.566],
    ].map(([x, y]) => new T.Vector2(x, y)),
  ).getPoints(low ? 30 : 52);
  mesh(body, new T.LatheGeometry(profile, low ? 44 : 80), gel).scale.z = 0.9;
  function radius(y: number) {
    const i = profile.findIndex((v) => v.y >= y);
    if (i < 1) return 0;
    const a = profile[i - 1],
      b = profile[i];
    return T.MathUtils.lerp(a.x, b.x, (y - a.y) / (b.y - a.y));
  }
  function skin(x: number, y: number) {
    return Math.sqrt(Math.max(0, radius(y) ** 2 - x * x)) * 0.9;
  }
  // Sculpted eyes follow the local surface normal and blink at the same time.
  const faceY = 0.914;
  const eyeColor = id === 9 ? 0xe6a4ff : id === 4 ? 0xff6b92 : 0x73deff;
  for (const side of sides) {
    const x = side * 0.344;
    const eye = group(body, x, faceY, skin(x, faceY) + 0.007);
    eye.rotation.order = "YXZ";
    eye.rotation.y = 0.329 * side;
    eye.rotation.x = -0.342;
    oval(eye, 0x0e1228, 0, 0, 0, 0.124, 0.178, 0.064);
    oval(eye, lit(eyeColor), 0.008, -0.104, 0.046, 0.066, 0.037, 0.009);
    oval(eye, lit(0x101327), 0, 0.017, 0.045, 0.098, 0.123, 0.024);
    oval(eye, highlight, -0.038, 0.068, 0.066, 0.042, 0.047, 0.014);
    oval(eye, highlight, 0.049, -0.064, 0.064, 0.018, 0.017, 0.009);
    const wink = group(body, x, faceY, skin(x, faceY) + 0.028);
    wink.rotation.copy(eye.rotation);
    tube(wink, ink, 0.029, [-0.111, 0, 0.006], [0, 0.069, 0.014], [0.111, 0, 0.006]);
    const tear = oval(body, lit(0x89edff), side * 0.48, 0.78, skin(0.48, 0.78) + 0.046, 0.041, 0.074, 0.035);
    steps.push((t, a, h) => {
      wink.visible = mood === "joy" || mood === "hurt";
      eye.visible = !wink.visible;
      wink.rotation.z = mood === "hurt" ? side * 1.48 : 0;
      tear.visible = mood === "critical";
      tear.position.y = 0.78 + 0.028 * Math.sin(3.4 * t);
      eye.scale.y = (1 - 0.95 * Math.pow(Math.max(0, Math.cos(1.89 * t + 1.8)), 160)) * (h < 0.22 ? 0.73 : 1);
      eye.rotation.z = (0.035 + 0.27 * a + (id === 6 ? 0.16 : 0)) * side;
      eye.scale.y *= 1 - 0.86 * (root.userData.pain || 0);
      if (root.userData.won) eye.scale.y *= 0.8;
    });
    const blush = group(body, 0.55 * side, 0.703, skin(0.55, 0.703) + 0.015);
    blush.rotation.y = 0.53 * side;
    blush.rotation.x = -0.21;
    oval(blush, lit(0xff8894), 0, 0, 0, 0.124, 0.061, 0.028);
    oval(blush, lit(0xffd6bf), -0.039, 0.021, 0.027, 0.029, 0.014, 0.006);
    {
      const brow = oval(body, ink, side * 0.355, 1.109, skin(0.355, 1.109) + 0.029, 0.177, 0.034, 0.04);
      brow.rotation.order = "YXZ";
      brow.rotation.y = side * 0.405;
      brow.rotation.x = -0.56;
      steps.push(() => {
        brow.visible =
          mood === "angry" ||
          mood === "critical" ||
          mood === "hurt" ||
          (mood === "neutral" && [0, 6, 11].includes(id));
        brow.rotation.z = side * (mood === "critical" ? -0.43 : mood === "angry" ? 0.62 : 0.37);
        blush.visible = mood !== "hurt" && mood !== "angry";
        blush.scale.x = mood === "joy" ? 1.19 : 1;
      });
    }
  }
  const vampire = id === 4,
    maw = id === 11;
  const bite = group(body, 0, 0.752, skin(0, 0.752) + 0.012);
  bite.rotation.x = -0.237;
  const gulp = group(body, 0, 0.748, skin(0, 0.748) + 0.04);
  gulp.rotation.x = -0.21;
  oval(gulp, ink, 0, 0, 0, 0.207, 0.17, 0.041);
  oval(gulp, 0xff7185, 0, -0.083, 0.036, 0.131, 0.061, 0.014);
  gulp.visible = false;
  if (maw || vampire) {
    const w = maw ? 0.213 : 0.154;
    oval(bite, ink, 0, 0, 0, w, 0.119, 0.034);
    oval(bite, 0xff6787, 0, -0.057, 0.029, w * 0.62, 0.048, 0.013);
    for (const s of sides) {
      cone(bite, ivory, s * w * 0.61, 0.031, 0.057, 0.034, 0.123, pi);
      if (maw) cone(bite, ivory, s * w * 0.26, -0.06, 0.059, 0.033, 0.073);
    }
  } else {
    tube(bite, ink, 0.024, [-0.103, 0.027, 0.012], [0, -0.038, 0.025], [0.103, 0.027, 0.012]);
    for (const s of sides) oval(bite, ink, 0.103 * s, 0.027, 0.012, 0.024);
  }
  steps.push((t, a, h) => {
    const intake = root.userData.bite || 0;
    gulp.visible = intake > 0.12 || mood === "joy" || mood === "hurt";
    bite.visible = !gulp.visible;
    if (intake > 0.12) gulp.scale.set(0.6 + intake * 0.72, intake * 1.32, 1);
    else if (mood === "joy") gulp.scale.set(0.88, 0.65, 1);
    else gulp.scale.set(0.43, 0.57, 1);
    bite.scale.x = root.userData.won ? 1.38 : 1;
    bite.scale.y = (h < 0.18 && !root.userData.won && !(vampire || maw) ? -0.73 : 1) + a * 0.47;
  });
  // Local space on the animated body keeps the face and path headdress clear.
  const wingStyle = pieces[1],
    familiar = pieces[2],
    aura = pieces[3];
  if (wingStyle) {
    const shade = [0, 0x4ad77e, 0x72d9ff, 0x6c3a98, 0xffba3d, 0xf183e1][wingStyle];
    const rim = [0, 0xecff95, 0xe5fcff, 0xff6982, 0xfff7ab, 0x93fff7][wingStyle];
    for (const d of sides) {
      const w = group(body, d * 0.77, 0.71, -0.31);
      w.name = "dress-wing";
      w.scale.x = d;
      if (wingStyle === 1) {
        cutout(w, shade, [
          [0, 0],
          [0.12, 0.54],
          [0.43, 0.79],
          [0.99, 0.93],
          [0.84, 0.42],
          [0.6, 0.12],
          [0.29, -0.05],
        ]);
        tube(w, rim, 0.027, [0.05, 0.04, 0.065], [0.38, 0.29, 0.065], [0.85, 0.81, 0.065]);
        oval(w, 0xb9ef6b, 0.48, 0.1, 0.012, 0.38, 0.125, 0.085).rotation.z = 0.19;
      } else if (wingStyle === 2) {
        for (let i = 0; i < 3; i++) {
          const s = gemStone(
            w,
            i === 1 ? rim : shade,
            0.46,
            0.51 - 0.26 * i,
            0,
            0.67 - 0.07 * i,
            -0.63 - i * 0.37,
          );
          s.scale.x = 0.16;
          s.scale.z = 0.096;
        }
      } else if (wingStyle === 3) {
        cutout(w, shade, [
          [0, 0.05],
          [0.1, 0.62],
          [0.66, 0.98],
          [0.59, 0.73],
          [1.07, 0.19],
          [0.75, 0.27],
          [0.62, 0.05],
          [0.35, 0.17],
          [0.26, -0.1],
        ]);
        for (const [x, y] of [
          [0.63, 0.07],
          [1.04, 0.2],
        ])
          tube(w, rim, 0.021, [0.13, 0.51, 0.06], [0.55, 0.72, 0.06], [x, y, 0.06]);
      } else if (wingStyle === 4) {
        for (let i = 0; i < 4; i++)
          oval(
            w,
            i % 2 ? rim : shade,
            0.52,
            0.59 - 0.18 * i,
            0.045 * i,
            0.14,
            0.66 - i * 0.05,
            0.084,
          ).rotation.z = -0.78 - 0.23 * i;
        star(w, lit(lemon), 0.47, 0.23, 0.25, 0.17);
      } else {
        oval(w, shade, 0.52, 0.49, 0, 0.353, 0.68, 0.101).rotation.z = -0.77;
        oval(w, 0x805bda, 0.47, 0.024, 0, 0.43, 0.29, 0.11).rotation.z = -0.4;
        oval(w, rim, 0.64, 0.64, 0.098, 0.135, 0.275, 0.042).rotation.z = -0.77;
        orb(w, lemon, 0.56, 0.01, 0.107, 0.089);
      }
      steps.push((t, a) => {
        w.rotation.y = d * (0.29 + Math.sin(t * 3.5) * 0.24 + a * 0.52);
        w.rotation.z = d * (Math.cos(t * 3.5) * 0.058);
      });
    }
  }
  if (familiar) {
    const f = group(body, -1.39, 1.96, 0.53);
    f.name = "dress-familiar";
    const fur = [0, 0x68deff, 0x9bf857, 0xff883e, 0x392f58, 0xffce57][familiar];
    orb(f, fur, 0, 0, 0, 0.208, 0.18, 0.175);
    if (familiar === 1) cone(f, fur, 0, 0.167, 0, 0.092, 0.146);
    if (familiar === 2)
      for (const d of sides)
        oval(f, 0x18b985, d * 0.081, 0.206, 0, 0.113, 0.048, 0.065).rotation.z = d * 0.55;
    if (familiar === 5) {
      loop(f, gold, 0, 0.173, 0, 0.123, 0.022);
      for (const d of [-1, 0, 1]) cone(f, gold, 0.098 * d, 0.224, 0.071, 0.063, 0.113);
    }
    for (const d of sides) {
      if (familiar === 3 || familiar === 4) {
        cone(f, fur, d * 0.119, 0.151, 0, 0.103, 0.193, -d * 0.23, 4);
        cone(f, 0xff99ae, d * 0.128, 0.158, 0.051, 0.044, 0.105, -d * 0.23, 4);
      }
      if (familiar === 3) oval(f, 0xffefc4, d * 0.079, -0.056, 0.137, 0.091, 0.056, 0.031);
      oval(f, familiar === 4 ? lemon : ink, d * 0.067, 0.01, 0.161, 0.022, 0.043, 0.019);
    }
    oval(f, familiar === 4 ? 0xffacd4 : ink, 0, -0.044, 0.177, 0.022, 0.014, 0.012);
    steps.push((t, a) => {
      f.position.y = 1.95 + Math.sin(t * 2.5) * 0.06 + a * 0.2;
      f.rotation.z = Math.sin(t * 1.8) * 0.13;
    });
  }
  if (aura) {
    const circle = group(body, 0, 0.085, 0);
    circle.name = "dress-aura";
    const auraColor = lit([0, 0xffef95, 0x79faff, 0xff793f, 0xff97cb, 0xbc99ff][aura]);
    loop(circle, auraColor, 0, 0, 0, 1.14, 0.014);
    const count = low ? 4 : 7;
    for (let j = 0; j < count; j++) {
      const u = (2 * pi * j) / count;
      const x = 1.14 * Math.sin(u),
        z = 1.14 * Math.cos(u);
      if (aura === 2) gemStone(circle, auraColor, x, 0.074, z, 0.11);
      else if (aura === 3) cone(circle, auraColor, x, 0.087, z, 0.065, 0.202, -0.29, 5);
      else if (aura === 5 && j % 2) orb(circle, 0x68dfff, x, 0.085, z, 0.074);
      else star(circle, auraColor, x, 0.052, z, 0.088, aura === 4 ? 7 : 4).rotation.y = u;
    }
    steps.push((t, a) => {
      circle.rotation.y = t * 0.43;
      circle.scale.setScalar(1 + 0.04 * a);
    });
  }
  // Distinct necklace colors encode the starting palette and the secondary path.
  const scarf =
    [0, 0xe62a57, 0x0eaed9, 0x10b880, 0xb64ce0, 0x27213e][pieces[0]] ||
    (palette === "grove" ? 0xde4f29 : palette === "prism" ? 0x5935b2 : 0x263b61);
  const cord = group(body);
  if (pieces[0]) cord.name = "dress-scarf";
  const arc = (k: number): V => {
    const y = 0.316 + 0.202 * (1 - Math.cos(k)) * 0.5;
    return [Math.sin(k) * (radius(y) + 0.008), y, Math.cos(k) * (radius(y) + 0.008) * 0.9];
  };
  tube(cord, scarf, 0.054, ...Array.from({ length: 21 }, (_, i) => arc((i * pi) / 10)));
  const badge = group(cord, 0, 0.298, 0.965);
  badge.rotation.x = 0.055;
  oval(badge, gold, 0, 0, 0, 0.154, 0.154, 0.049);
  oval(badge, 0x163449, 0, 0, 0.032, 0.119, 0.119, 0.037);
  if (pieces[0]) {
    const pin = lit([0, 0xff83b1, 0x87ffff, 0xaaff59, 0xffda5d, 0xcda6ff][pieces[0]]);
    if (pieces[0] === 2 || pieces[0] === 5) gemStone(badge, pin, 0, 0, 0.084, 0.113);
    else star(badge, pin, 0, 0, 0.078, 0.11, pieces[0] === 1 ? 7 : 4);
  } else star(badge, lit(mixed ? gem : lemon), 0, 0, 0.073, 0.096, 5);
  // One instanced strip per form. Each shield has two mirrored pixel embroideries.
  const motif = [
    [4, 6, 23, 31, 14],
    [4, 14, 31, 14, 4],
    [7, 14, 31, 12, 8],
    [14, 17, 31, 10, 4],
    [4, 4, 14, 31, 14],
    [31, 21, 17, 14, 4],
    [17, 27, 31, 10, 17],
    [17, 27, 4, 4, 4],
    [17, 10, 4, 14, 31],
    [14, 24, 24, 24, 14],
    [4, 21, 14, 21, 4],
    [31, 21, 0, 10, 14],
  ][id % 12];
  const stitch = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), lit(0xffffff), 72);
  stitch.name = "lineage-" + id + "-" + level;
  const thread = new T.Object3D(),
    dye = new T.Color();
  let count = 0;
  for (const side of sides) {
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 5; col++) {
        if (!(motif[row] & (1 << col))) continue;
        const angle = side * (0.495 + (col - 2) * 0.034);
        const y = 0.354 + (2 - row) * 0.034;
        thread.position.set(
          Math.sin(angle) * (radius(y) + 0.064),
          y,
          Math.cos(angle) * (radius(y) * 0.9 + 0.071),
        );
        thread.rotation.y = angle;
        thread.scale.setScalar(0.035);
        thread.updateMatrix();
        stitch.setMatrixAt(count, thread.matrix);
        stitch.setColorAt(count++, dye.set(row < 2 ? 0xfff5c6 : gem));
      }
    for (let i = 0; i < level; i++) {
      const angle = side * (0.68 + i * 0.135);
      thread.position.set(Math.sin(angle) * 1.11, 0.34 + i * 0.02, Math.cos(angle) * 1.009);
      thread.rotation.set(0, angle, pi / 4);
      thread.scale.set(0.057, 0.057, 0.029);
      thread.updateMatrix();
      stitch.setMatrixAt(count, thread.matrix);
      stitch.setColorAt(count++, dye.set(level === 3 ? lemon : gold));
    }
  }
  stitch.count = count;
  cord.add(stitch);
  const knot = group(cord, -0.985, 0.387, 0.377);
  oval(knot, scarf, 0, 0, 0, 0.097, 0.09, 0.082);
  for (const s of sides) {
    const ribbon = cutout(knot, scarf, [
      [0, 0],
      [-0.264, 0.073],
      [-0.212, -0.007],
      [-0.251, -0.103],
      [0, -0.05],
    ]);
    steps.push((t, a) => {
      ribbon.rotation.z = s * 0.38 + 0.13 * Math.sin(t * 3 + s) + a * 0.23;
    });
  }
  if (!low) {
    const bubblePaint = lit(hues[id][2]);
    for (let i = 0; i < 13; i++) {
      const bubble = oval(body, bubblePaint, 0, 0, 0, 0.018);
      const theta = (i % 2 ? 1 : -1) * (0.76 + 0.12 * (i % 5));
      steps.push((t) => {
        const p = (i * 0.357 + t * 0.074) % 1,
          y = 0.47 + 0.825 * p,
          r = radius(y) + 0.002;
        bubble.position.set(Math.sin(theta) * r, y, 0.9 * Math.cos(theta) * r);
        bubble.scale.setScalar((0.019 + 0.008 * (i % 4)) * Math.sin(p * pi));
      });
    }
  }
  const hat = group(body, 0, 1.5, 0);
  steps.push((t, a) => {
    hat.rotation.z = Math.sin(t * 2.95) * 0.024 + a * 0.065;
  });
  // Articulated accessories attach to the head or the body and can flap independently.
  function sprout(p: Node, side: number, size = 1) {
    const base = group(p, 0, 0.206, 0);
    const data: number[] = [],
      indexes: number[] = [];
    const rows = low ? 10 : 18,
      cols = low ? 4 : 8;
    const vertex = (u: number, v: number): V => {
      const b = Math.sin(pi * u);
      return [
        0.817 * u,
        0.491 * u + 0.144 * b + 0.211 * b * v,
        0.114 * b * (1 - Math.abs(v)) + 0.119 * v * b,
      ];
    };
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j <= cols; j++) {
        data.push(...vertex(i / rows, (j / cols) * 2 - 1));
        const k = i * (cols + 1) + j;
        if (i * j) indexes.push(k - cols - 2, k - 1, k, k - cols - 2, k, k - cols - 1);
      }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(data, 3));
    geo.setIndex(indexes);
    geo.computeVertexNormals();
    const m = new T.MeshPhongMaterial({
      color: side === 1 ? 0xaceb16 : 0x73d004,
      side: T.DoubleSide,
      emissive: 0x204400,
      shininess: 29,
    });
    mesh(base, geo, m);
    tube(base, 0xe4ff66, 0.014, ...Array.from({ length: 8 }, (_, i) => vertex(i * 0.12, 0)));
    base.scale.set(size * side, size, size);
    const offset = side === 1 ? 0.094 : 0.14;
    steps.push((t, a) => {
      base.rotation.z = offset + 0.082 * Math.sin(3.8 * t + side * 0.49) + side * 0.197 * a;
    });
    if (side === 1) orb(base, 0xe6fff0, 0.57, 0.503, 0.083, 0.044);
  }
  function flower(p: Node, x: number, y: number, z: number, size: number, petal: number) {
    const f = group(p, x, y, z);
    f.scale.setScalar(size);
    f.rotation.z = 0.28;
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * pi) / 5;
      oval(f, petal, Math.sin(a) * 0.105, Math.cos(a) * 0.105, 0, 0.075, 0.121, 0.062).rotation.z = -a;
    }
    orb(f, gold, 0, 0, 0.074, 0.092);
  }
  function wing(side: number, color: number, mode: "feather" | "bat" | "crystal") {
    if (wingStyle) return; // Equipped wings replace the default silhouette.
    const joint = group(body, side * 0.77, 0.707, -0.18);
    joint.scale.x = side;
    if (mode === "bat") {
      cutout(joint, color, [
        [0, 0],
        [0.17, 0.454],
        [0.41, 0.627],
        [0.578, 0.656],
        [0.49, 0.49],
        [0.575, 0.227],
        [0.41, 0.28],
        [0.29, 0.196],
        [0.29, 0.055],
        [0.172, 0.106],
        [0.056, -0.128],
      ]);
      tube(
        joint,
        0x262040,
        0.036,
        [0, 0, 0.053],
        [0.19, 0.419, 0.058],
        [0.393, 0.587, 0.058],
        [0.591, 0.664, 0.058],
      );
      tube(joint, 0x262040, 0.023, [0.181, 0.397, 0.05], [0.229, 0.267, 0.05], [0.297, 0.059, 0.05]);
      cone(joint, ivory, 0.37, 0.671, 0.05, 0.04, 0.149, -0.31);
    } else {
      for (let i = 0; i < 4; i++) {
        const s = 0.414 - 0.054 * i;
        const y = 0.518 - 0.172 * i;
        const a = -0.53 - 0.356 * i;
        if (mode === "crystal") gemStone(joint, i % 2 ? 0x6dcbfe : color, 0.264, y, 0, s, a);
        else oval(joint, i % 2 ? lemon : color, 0.239, y, 0.075 * i, 0.111, s, 0.086).rotation.z = a;
      }
      orb(joint, gold, 0.134, 0.105, 0.214, 0.112);
    }
    steps.push((t, a) => {
      joint.rotation.y = side * (0.38 + 0.37 * Math.sin(t * 5) + a * 0.526);
      joint.rotation.z = side * (0.059 * Math.sin(t * 5 + 0.9) + 0.172 * a);
    });
  }
  function shard(p: Node, x: number, y: number, z: number, size: number, tilt: number, c: number) {
    const o = group(p, x, y, z);
    o.rotation.z = tilt;
    const mat = new T.MeshPhongMaterial({
      color: c,
      emissive: new T.Color(c).multiplyScalar(0.31),
      shininess: 9,
      specular: 0xffffff,
      flatShading: true,
    });
    mesh(o, new T.CylinderGeometry(0.168, 0.108, 0.408, 6), mat, 0, 0.204, 0);
    cone(o, mat, 0, 0.543, 0, 0.168, 0.273, 0, 6);
    o.scale.setScalar(size);
    tube(o, lit(0xf5fcff), 0.01, [0, 0.043, 0.16], [0, 0.404, 0.172], [0, 0.648, 0.032]);
  }
  function crown(p: Node, y: number, c: number) {
    const band = loop(p, gold, 0, y, 0, 0.452, 0.055);
    band.scale.y = 0.95;
    for (let i = 0; i < 8; i++) {
      const a = (pi * i) / 4;
      const point = group(p, Math.sin(a) * 0.443, y, Math.cos(a) * 0.443);
      point.rotation.y = a;
      const height = i % 2 ? 0.263 : 0.365;
      cone(point, gold, 0, height / 2, 0, 0.174, height, 0, 5);
      orb(point, lemon, 0, height, 0.016, 0.049);
      if (!(i % 2)) gemStone(point, c, 0, 0.111, 0.146, 0.101);
    }
  }
  function mushroom(p: Node, x: number, y: number, z: number, r: number, col: number) {
    const shroom = group(p, x, y, z);
    shroom.scale.setScalar(r);
    oval(shroom, ivory, 0, 0.106, 0, 0.118, 0.186, 0.118);
    oval(shroom, 0xd8ff80, 0, 0.237, 0, 0.58, 0.096, 0.58);
    sweep(shroom, col, [
      [0, 0.236, 0],
      [0.568, 0.231, 0],
      [0.611, 0.288, 0],
      [0.512, 0.482, 0],
      [0.362, 0.626, 0.013],
      [0.152, 0.685, 0.046],
      [0, 0.706, 0.06],
    ]);
    for (let j = 0; j < 7; j++) {
      const a = (2 * pi * j) / 7;
      oval(shroom, ivory, Math.sin(a) * 0.493, 0.474, Math.cos(a) * 0.493, 0.092, 0.075, 0.092);
    }
    oval(shroom, ivory, 0.048, 0.688, 0, 0.115, 0.032, 0.115);
  }
  function horn(s: number, berserk: boolean) {
    const side = group(hat, s * 0.501, -0.112, 0);
    side.scale.x = s;
    sweep(side, berserk ? ivory : 0x2b153f, [
      [0.107, -0.036, 0],
      [0.166, 0.116, 0.145],
      [0.14, 0.264, 0.296],
      [0.09, 0.476, 0.354],
      [0.038, 0.626, 0.316],
      [0, 0.754, 0.231],
    ]);
    loop(side, gold, 0.137, 0.109, 0, 0.161, 0.034).rotation.z = -0.73;
  }
  function pet(side: number, scale: number) {
    const spirit = group(body, side * 1.053, 1.331, 0.018);
    spirit.scale.setScalar(scale);
    oval(spirit, 0xfde6f9, 0, 0, 0, 0.202, 0.187, 0.175);
    for (const s of sides) {
      oval(spirit, ink, 0.063 * s, 0, 0.165, 0.018, 0.036, 0.018);
      oval(spirit, 0xff8baa, 0.111 * s, -0.039, 0.144, 0.026, 0.015, 0.01);
    }
    loop(spirit, gold, 0, 0.245, 0, 0.111, 0.022);
    steps.push((t, a) => {
      spirit.position.y = 1.35 + 0.106 * Math.sin(3.1 * t + side) + 0.098 * a;
      spirit.position.z = 0.118 + 0.128 * Math.cos(3.1 * t + side);
      spirit.rotation.z = 0.161 * Math.sin(3 * t + side);
    });
  }

  switch (id) {
    case 7: {
      tube(hat, 0x76c229, 0.055, [0, -0.028, 0], [-0.033, 0.102, 0], [0, 0.258, 0]);
      for (const s of sides) sprout(hat, s, s < 0 ? 0.912 : 1);
      if (evolved) {
        flower(hat, -0.37, 0.005, 0.273, 1.03, 0xffb9bc);
        flower(hat, 0.32, -0.012, 0.314, 0.718, ivory);
        if (advanced) {
          for (const s of sides) {
            const twig = group(hat, s * 0.602, -0.158, -0.206);
            twig.scale.x = s;
            tube(twig, 0xb36a25, 0.055, [0, 0, 0], [0.314, 0.233, 0], [0.414, 0.644, 0], [0.365, 0.878, 0]);
            tube(twig, 0xb36a25, 0.04, [0.334, 0.247, 0], [0.547, 0.35, 0], [0.59, 0.561, 0]);
            flower(twig, 0.573, 0.544, 0.046, 0.57, 0xffb4c7);
            oval(twig, 0xa5ef3d, 0.352, 0.889, 0.009, 0.071, 0.148, 0.054).rotation.z = 0.349;
          }
        }
      }
      break;
    }
    case 0: {
      for (const i of [-1, 1, 0]) {
        const f = group(hat, i * 0.302, -0.171, -0.048);
        const plume = sweep(
          f,
          new T.MeshPhongMaterial({ color: 0xff8411, emissive: 0xe93602, shininess: 12 }),
          [
            [0, 0, 0],
            [0.223, 0.086, 0.02],
            [0.319, 0.294, -0.014],
            [0.28, 0.453, -0.039],
            [0.171, 0.616, 0.063],
            [0.114, 0.756, 0.12],
            [0.076, 0.891, 0.088],
            [0, 1.05, -0.065],
          ],
        );
        const glow = sweep(f, lit(0xffdc2b), [
          [0, 0.112, 0],
          [0.142, 0.18, 0],
          [0.21, 0.296, 0],
          [0.127, 0.418, -0.031],
          [0.06, 0.535, 0.011],
          [0, 0.694, 0.063],
        ]);
        glow.position.z = 0.184;
        f.scale.setScalar(i ? 0.742 : 1);
        steps.push((t, a) => {
          f.rotation.z = -0.436 * i + 0.094 * Math.sin(4.2 * t + i);
          plume.scale.y = 0.921 + 0.078 * Math.sin(6.8 * t + i) + 0.092 * a;
        });
      }
      if (evolved) {
        loop(hat, gold, 0, -0.069, 0, 0.637, 0.043);
        gemStone(hat, lemon, 0, -0.036, 0.655, 0.143);
      }
      if (advanced) for (const s of sides) wing(s, 0xff9a1b, "feather");
      break;
    }
    case 1:
    case 12: {
      for (let i = -2; i <= 2; i++)
        shard(
          hat,
          i * 0.24,
          -0.053 - 0.048 * Math.abs(i),
          -0.057,
          1.327 - 0.263 * Math.abs(i),
          -0.361 * i,
          id === 1 ? (i % 2 ? 0x549dff : 0xb0fbff) : i % 2 ? 0x9544ff : 0xd69cff,
        );
      for (const s of sides)
        shard(hat, s * 0.139, -0.073, 0.235, 0.589, s * -0.31, id === 1 ? 0x29d1ff : 0xfe87ff);
      if (id === 1) {
        star(hat, lit(0xe9ffff), 0, 0.204, 0.429, 0.166, 6);
        if (advanced) for (const s of sides) wing(s, 0xccfeff, "crystal");
      }
      break;
    }
    case 2: {
      for (const s of sides) {
        const bolt = group(hat, s * 0.28, -0.12, 0);
        bolt.scale.x = s;
        const shape = [
          [0, 0],
          [-0.098, 0.581],
          [0.084, 0.515],
          [0.347, 1.007],
          [0.354, 0.326],
          [0.216, 0.39],
          [0.184, 0.021],
        ];
        cutout(bolt, 0x68301e, shape, 0.159);
        const fill = cutout(bolt, lit(0xffeb37), shape, 0.05);
        fill.position.set(0.013, 0.04, 0.164);
        fill.scale.set(0.884, 0.86, 1);
        oval(body, 0x252448, 0.878 * s, 0.998, 0.155, 0.169, 0.24, 0.242);
        orb(body, 0xfce33b, s * 0.956, 1.03, 0.326, 0.106, 0.149, 0.119);
        steps.push((t, a) => {
          bolt.rotation.z = -s * (0.19 + a * 0.18 + 0.038 * Math.cos(t * 5));
        });
        if (advanced) {
          for (const j of [0, 1]) {
            const spark = group(body, s * 0.837, 1.034 - 0.335 * j, -0.097);
            spark.scale.set(s * 0.519, 0.487, 0.515);
            spark.rotation.z = s * (-0.533 - 0.633 * j);
            cutout(spark, j ? gold : lemon, shape, 0.117);
          }
        }
      }
      break;
    }
    case 3: {
      mushroom(hat, 0, -0.125, 0, 1.318, 0xab37d5);
      if (advanced)
        for (const s of sides) {
          const g = group(hat, s * 0.54, -0.215, 0.105);
          g.rotation.z = -s * 0.78;
          mushroom(g, 0, 0, 0, 0.626, s > 0 ? 0xff50a1 : 0x5a41d6);
          for (let j = 0; j < 2; j++) {
            const drop = orb(body, 0xb7ff4d, s * (1.092 + j * 0.129), 1, 0, 0.098 - j * 0.038);
            steps.push((t) => {
              drop.position.y = 1.004 + 0.259 * j + 0.119 * Math.sin(t * 2.7 + j + s);
            });
          }
        }
      break;
    }
    case 4: {
      for (const s of sides) {
        wing(s, 0xa12d62, "bat");
        horn(s, false);
      }
      if (advanced) {
        crown(hat, 0.027, 0xff182e);
        for (const s of sides) {
          const collar = group(body, s * 0.782, 0.472, -0.514);
          collar.scale.x = s;
          cutout(collar, 0x481d44, [
            [-0.74, -0.109],
            [0.065, -0.344],
            [0.317, 0.509],
            [0.405, 1.206],
            [-0.244, 0.88],
          ]);
          tube(collar, 0xff326b, 0.038, [0.068, -0.33, 0.1], [0.305, 0.49, 0.1], [0.408, 1.2, 0.1]);
        }
      }
      break;
    }
    case 5:
    case 6: {
      const plate = id === 5 ? 0x5f88b2 : 0x48354e;
      sweep(hat, plate, [
        [0, -0.219, 0],
        [0.803, -0.224, 0],
        [0.787, -0.073, 0],
        [0.616, 0.13, 0],
        [0.378, 0.256, 0],
        [0, 0.31, 0],
      ]);
      loop(hat, gold, 0, -0.179, 0, 0.791, 0.044);
      if (id === 6) for (const s of sides) horn(s, true);
      else
        for (const s of sides) {
          const plume = group(hat, s * 0.633, -0.169, 0.023);
          plume.scale.x = s;
          for (let i = 0; i < 3; i++)
            oval(
              plume,
              ivory,
              0.154 + 0.113 * i,
              0.451 - 0.109 * i,
              0,
              0.097,
              0.362 - 0.035 * i,
              0.081,
            ).rotation.z = -0.32 - i * 0.281;
        }
      for (let i = 0; i < 6; i++) {
        const a = i * 0.38;
        oval(
          hat,
          id === 5 ? 0x65efff : 0xff4538,
          0,
          0.442 * Math.cos(a) + 0.071,
          -0.567 * Math.sin(a),
          0.113,
          0.344,
          0.129,
        ).rotation.x = -a;
      }
      gemStone(hat, gold, 0, -0.071, 0.79, 0.226);
      gemStone(hat, accent, 0, -0.072, 0.876, 0.147);
      if (advanced) {
        for (const s of sides) {
          const shoulder = group(body, s * 0.947, 0.549, 0.12);
          shoulder.rotation.z = -s * 0.256;
          oval(shoulder, plate, 0, 0, 0, 0.317, 0.382, 0.461);
          loop(shoulder, gold, 0, -0.078, 0, 0.318, 0.037).scale.y = 1.46;
          for (let j = -1; j <= 1; j++)
            cone(shoulder, id === 6 ? ivory : gold, s * 0.122, 0.404, j * 0.221, 0.082, 0.293, -s * 0.286);
          gemStone(shoulder, accent, 0, 0.078, 0.449, 0.116);
        }
      }
      break;
    }
    case 8: {
      loop(hat, gold, 0, 0.502, 0, 0.488, 0.045);
      star(hat, lit(lemon), 0, 0.519, 0.479, 0.204);
      pet(1, 0.875);
      if (advanced) {
        pet(-1, 1);
        for (const s of sides) wing(s, ivory, "feather");
        crown(hat, 0.006, 0xf398ea);
      }
      break;
    }
    case 9: {
      for (const s of sides) {
        const ear = group(hat, s * 0.547, -0.202, -0.048);
        ear.scale.x = s;
        const silhouette = [
          [-0.279, 0.036],
          [0.074, 0.728],
          [0.203, 0.842],
          [0.304, 0.689],
          [0.373, -0.16],
        ];
        cutout(ear, 0x2e1858, silhouette, 0.168);
        const inner = cutout(ear, 0xe590ff, silhouette, 0.034);
        inner.scale.set(0.59, 0.56, 1);
        inner.position.set(0.068, 0.128, 0.177);
        steps.push((t, a) => {
          ear.rotation.z = -s * (0.157 + 0.072 * Math.cos(4 * t + s) + 0.243 * a);
        });
        for (const j of [-1, 1])
          tube(
            body,
            0xffaeff,
            0.015,
            [s * 0.628, 0.654, 0.761],
            [s * 0.848, 0.668 + j * 0.042, 0.643],
            [s * 1.014, 0.688 + j * 0.108, 0.581],
          );
        if (advanced) {
          const tail = group(body, s * 0.758, 0.269, -0.47);
          tail.scale.x = s;
          tube(
            tail,
            0x3d195b,
            0.103,
            [0, 0.064, 0],
            [0.41, 0.418, 0],
            [0.457, 0.907, 0.093],
            [0.312, 1.187, 0.16],
          );
          gemStone(tail, 0xfea6ff, 0.321, 1.176, 0.168, 0.166, 0.48);
          steps.push((t) => {
            tail.rotation.y = s * 0.283 * Math.sin(t * 3 + s);
          });
        }
      }
      if (advanced) star(hat, lit(lemon), 0, -0.083, 0.608, 0.14);
      break;
    }
    case 10: {
      const hatColor = 0x3c257a;
      oval(hat, hatColor, 0, -0.131, 0, 0.922, 0.107, 0.793);
      const cap = sweep(hat, hatColor, [
        [0.629, -0.149, 0],
        [0.542, 0.023, 0],
        [0.421, 0.272, -0.017],
        [0.319, 0.484, 0],
        [0.236, 0.617, 0.117],
        [0.145, 0.717, 0.256],
        [0.069, 0.78, 0.424],
        [0, 0.724, 0.643],
      ]);
      cap.scale.z = 0.9;
      loop(hat, gold, 0, -0.019, 0, 0.545, 0.052).scale.y = 0.932;
      star(hat, lit(lemon), 0, 0.244, 0.415, 0.171, 5);
      star(hat, lit(lemon), 0.645, 0.698, 0.055, 0.136);
      if (advanced) {
        for (const s of sides) {
          const orbit = group(body, 0, 1.215, 0);
          shard(orbit, s * 1.164, -0.155, 0, 0.642, -s * 0.24, gem);
          steps.push((t) => {
            orbit.rotation.y = 0.427 * Math.sin(t * 1.514);
            orbit.position.y = 1.237 + s * 0.113 * Math.sin(t * 2);
          });
        }
        loop(hat, gold, 0, -0.106, 0, 0.89, 0.036).scale.y = 0.872;
      }
      break;
    }
    case 11: {
      if (evolved) {
        crown(hat, 0.044, ink);
        if (!advanced) gemStone(hat, gem, 0, 0.413, 0, 0.194);
      } else {
        gemStone(hat, gem, 0, 0.06, 0.16, 0.15);
      }
      for (const s of sides) {
        const fin = group(hat, 0.628 * s, -0.129, 0);
        fin.scale.x = s;
        sweep(fin, 0x4e174f, [
          [0.112, -0.073, 0],
          [0.187, 0.077, 0.048],
          [0.122, 0.286, 0.123],
          [0, 0.391, 0.367],
        ]);
        if (advanced) {
          for (let j = 0; j < 4; j++) {
            const a = 0.488 * j;
            const fang = group(
              body,
              s * (0.595 + 0.535 * Math.sin(a)),
              1.553 - 0.949 * Math.sin(a * 0.784),
              0.04,
            );
            fang.rotation.z = -s * (0.378 + a);
            cone(fang, ivory, 0, 0.103, 0, 0.09, 0.275);
            oval(fang, gold, 0, 0, 0, 0.11, 0.081, 0.107);
          }
        }
      }
      if (advanced) {
        star(hat, lit(0xffdb84), 0, 0.667, 0, 0.239, 5);
        loop(hat, 0xfa51c6, 0, 0.667, 0, 0.267, 0.017, false);
      }
      break;
    }
  }

  if (mixed) {
    const charm = group(body, 0.693, 0.343, 0.732);
    charm.rotation.y = 0.636;
    loop(charm, gold, 0, 0, 0, 0.112, 0.023, false);
    gemStone(charm, gem, 0, 0, 0.035, 0.128);
  }
  if (level >= 3 && advanced) {
    // A moving aureole and a different silhouette for each legendary lineage.
    const ring = group(body, 0, 1.27, -0.64);
    const glow = lit(hues[id][2]);
    loop(ring, gold, 0, 0, 0, 1.21, 0.041, false);
    loop(ring, glow, 0, 0, 0, 1.1, 0.021, false);
    const count = [9, 6, 5, 8, 7, 4, 6, 8, 5, 3, 12, 7][id];
    for (let i = 0; i < count; i++) {
      const a = (i * pi * 2) / count,
        crest = group(ring, 1.2 * Math.sin(a), 1.2 * Math.cos(a), 0);
      crest.rotation.z = -a;
      switch (id) {
        case 0:
          sweep(crest, accent, [
            [0, 0, 0],
            [0.14, 0.15, 0],
            [0.01, 0.42, 0.12],
          ]);
          break;
        case 1:
          gemStone(crest, glow, 0, 0.16, 0, 0.29);
          for (const d of sides) cone(crest, accent, d * 0.1, 0.15, 0, 0.06, 0.31, -d * 0.72);
          break;
        case 2:
          tube(crest, glow, 0.064, [0, 0, 0], [0.11, 0.2, 0], [-0.08, 0.21, 0], [0.08, 0.51, 0]);
          break;
        case 3:
          orb(crest, accent, 0, 0.13, 0, 0.16);
          orb(crest, glow, 0.12, 0.31, 0, 0.07);
          break;
        case 4:
          orb(crest, accent, 0, 0.13, 0, 0.121, 0.21, 0.11);
          cone(crest, accent, 0, 0.34, 0, 0.081, 0.22);
          break;
        case 5:
          star(crest, gold, 0, 0.14, 0, 0.32, 4);
          gemStone(crest, accent, 0, 0.12, 0.065, 0.16);
          break;
        case 6:
          for (const d of sides) cone(crest, accent, d * 0.1, 0.18, 0, 0.114, 0.52, -d * 0.29);
          break;
        case 7:
          for (const d of sides)
            oval(crest, accent, d * 0.115, 0.17, 0, 0.09, 0.24, 0.065).rotation.z = -d * 0.62;
          break;
        case 8:
          orb(crest, accent, 0, 0.12, 0, 0.18);
          for (const d of sides) {
            cone(crest, gold, d * 0.108, 0.29, 0, 0.08, 0.2);
            oval(crest, ink, d * 0.06, 0.14, 0.16, 0.028, 0.049, 0.025);
          }
          break;
        case 9:
          loop(crest, accent, 0, 0.16, 0, 0.24, 0.064, false);
          star(crest, glow, 0, 0.16, 0.03, 0.15);
          break;
        case 10:
          star(crest, i % 2 ? glow : gold, 0, 0.1, 0, i % 2 ? 0.14 : 0.24, 5);
          break;
        case 11:
          orb(crest, gold, 0, 0.08, 0, 0.18, 0.13, 0.13);
          oval(crest, ink, 0, 0.08, 0.11, 0.046, 0.105, 0.028);
          break;
      }
    }
    steps.push((t, a) => {
      ring.rotation.z = t * 0.17;
      ring.scale.setScalar(1 + 0.025 * Math.sin(t * 2) + a * 0.05);
    });
  }
  if (advanced && !low) {
    const light = lit(hues[id][2]);
    for (let i = 0; i < 4; i++) {
      const glint = star(body, light, 0, 0, 0, 0.037);
      steps.push((t, a) => {
        const p = (t * 0.368 + i * 0.25) % 1,
          theta = t * 1.537 + i * 2.25;
        glint.position.set(1.246 * Math.cos(theta), 0.32 + 1.584 * p, 0.86 * Math.sin(theta));
        glint.scale.setScalar((0.054 + a * 0.035) * Math.sin(pi * p));
        glint.rotation.z = theta * 0.46;
      });
    }
  }
  return {
    root,
    animate(t: number, attack: number, health: number) {
      mood = root.userData.won
        ? "joy"
        : root.userData.pain > 0.12
          ? "hurt"
          : attack > 0.19
            ? "angry"
            : health <= 0.22
              ? "critical"
              : "neutral";
      root.userData.expression = mood;
      gel.uniforms.tick.value = t * 0.91;
      gel.uniforms.flash.value = attack;
      const bounce = Math.sin(t * 3.17) * 0.017;
      body.scale.set(1 - bounce * 0.51, 1 + bounce, 1 - bounce * 0.46);
      for (const step of steps) step(t, attack, health);
    },
  };
}

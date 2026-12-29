import * as T from "three";

type V = [number, number, number];
const pi = Math.PI,
  tau = 2 * pi,
  { sin, cos } = Math;

// Shadows, light, haze, sky, stone, trim, moss, bright leaves, water, crystal, rim, motes.
const palette = [
  [
    0x16384a, 0xffedb0, 0x78e0d5, 0x52bada, 0x95a695, 0x445d64, 0x206f3e, 0xbbef4c, 0x28bfb2, 0x49f9d8,
    0xffdc78, 0xffef86,
  ],
  [
    0x132558, 0xcdffff, 0x6abff1, 0x263ea4, 0x6daacd, 0x2d4a86, 0x73bfdb, 0xe3fbff, 0x2084da, 0x4cfffa,
    0xe4b8ff, 0xd3faff,
  ],
  [
    0x231534, 0xffc281, 0xff6330, 0x631c4d, 0x644753, 0x302436, 0x9d2920, 0xff9928, 0xf14108, 0xff6b17,
    0xffde53, 0xff9916,
  ],
  [
    0x642f40, 0xffedb6, 0xffdb95, 0x48badc, 0xe2a066, 0x9c4a32, 0x5f8336, 0xe3d858, 0xefbc6c, 0x31fbe1,
    0xffdc6b, 0xffefbf,
  ],
  [
    0x150e36, 0xb8acef, 0x6d51aa, 0x201b65, 0x534775, 0x241e44, 0x284658, 0xba80fa, 0x352767, 0x77f8fa,
    0xe092ff, 0x69ffff,
  ],
  [
    0x1b1436, 0xffbd8a, 0xe06753, 0x321b50, 0x553753, 0x2b213c, 0x852640, 0xffba48, 0x8a2b4c, 0xff4848,
    0xffd269, 0xffd07f,
  ],
];

const vertex = `
varying vec3 vTint,vNormal,vWorld,vLoc;
varying float vDepth;
void main(){
  mat3 axes=mat3(instanceMatrix);
  vNormal=normalize(axes*(normal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]))));
  vLoc=position;
  vTint=instanceColor;
  vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);
  vWorld=wp.xyz;
  vec4 vp=viewMatrix*wp;
  vDepth=-vp.z;
  gl_Position=projectionMatrix*vp;
}`;
const fragment = `
varying vec3 vTint,vNormal,vWorld,vLoc;
varying float vDepth;
uniform vec3 shadowTint,sun,haze,sky;
uniform float seconds,canopy;
void main(){
  vec3 n=normalize(vNormal);
  vec3 p=vWorld;
  float mist=1.-exp(-max(vDepth-10.,0.)*.065);
  vec3 col=vTint;
#ifdef HORIZON
  float h=smoothstep(-8.,4.,p.y);
  col=mix(haze,sky,h);
  float glow=length((p.xy-vec2(-5.,2.))*.12);
  col+=sun*(1.-smoothstep(.03,1.6,glow))*.48;
#elif defined(BEAM)
  float u=abs(vLoc.x)*2.;
  float fade=smoothstep(-.5,.49,vLoc.y);
  float a=(1.-smoothstep(.05,1.,u))*fade*(.135+.026*sin(seconds+vWorld.x));
  gl_FragColor=vec4(col,a);
  #include <colorspace_fragment>
  return;
#elif defined(SHINE)
  col*=1.15+.16*cos(p.z*1.4+p.x*1.8-seconds*1.9);
  col=mix(col,haze,.54*mist);
#elif defined(LIQUID)
  float wobble=sin(p.x*1.4+p.z*2.4+seconds*.57)+sin(p.z*2.1+p.x*.67);
  float line=sin(p.x*8.+p.z*3.+seconds*1.3+2.*wobble);
  float ripple=sin(19.*p.z+line+2.6*wobble+1.6*seconds+sin(p.x*4.));
  col*=.74+.081*line+.082*ripple+.1*wobble;
  col+=sun*.37*smoothstep(.90,1.,ripple)*smoothstep(.44,.96,line);
  col+=haze*max(0.,wobble)*.12;
  col=mix(col,haze,mist);
#elif defined(FALL)
  float stream=p.x*13.+p.z*12.;
  float bands=sin(stream*1.62)+sin(stream*.43);
  float wash=sin(p.y*5.+seconds*4.+bands*3.);
  col*=1.+.18*bands+.21*wash;
  col+=vec3(.22)*smoothstep(1.5,2.,bands);
  col=mix(col,haze,mist*.68);
#else
  float m=dot(n,normalize(vec3(-.52,.77,.36)));
  float k=clamp(m*.74+.31,0.,1.);
  float occlusion=.8+.2*smoothstep(-.75,.5,vLoc.y);
  float shadow=1.-smoothstep(-.48,.16,p.y);
  vec2 q=p.xz+p.y*vec2(.65,-.23);
  float leaves=sin(q.x*3.2+q.y*2.)+sin(q.y*4.7-q.x*1.3)+.65*sin(q.x*7.5-q.y*3.7);
  float shafts=canopy*smoothstep(-.55,1.,leaves);
  float back=1.-max(dot(n,normalize(cameraPosition-p)),0.);
  col=col*mix(vec3(.32,.40,.51)+shadowTint*.36,vec3(.57)+sun*.86,k);
  col+=vec3(.038)*k*k*sun;
  col=col*(1.-shafts*.26)*occlusion*(1.-.26*shadow);
  col+=sun*max(0.,leaves-1.2)*.08*k*canopy;
  col+=haze*.14*back*back;
  // Faint grooves and surface variation on the worn stone.
  if(p.y<.005 && p.y>-.009 && n.y>.96) {
    float r=length(p.xz);
    float spokes=abs(sin(atan(p.z,p.x+.000001)*8.+.23));
    float seams=1.-smoothstep(.006,.016,spokes);
    col*=1.-.39*seams*smoothstep(.84,1.8,r);
    col*=1.-.19*(1.-smoothstep(.002,.009,abs(r-1.07)));
    col*=1.-.19*smoothstep(1.64,2.38,r);
    col+=.014*vec3(sin(18.*p.x+leaves*3.)*sin(12.*p.z));
  }
  #ifdef GEM
    col+=vTint*(.55+.28*n.x+.29*vLoc.y);
    col+=vec3(.4)*pow(max(dot(n,normalize(vec3(-.32,.3,.9))),0.),15.);
  #endif
  col=mix(col,haze,mist*.92);
  col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,1.12);
  col=max(col,vec3(.002));
#endif
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`;

// Cylinder sector centered about +Z. The top and sides are separate for crisp bevel normals.
function tile(inner: number, outer: number, segments: number) {
  const verts: number[] = [];
  const step = pi / segments - 0.003;
  const stripe = (r: number, h: number, a: number): V => [sin(a) * r, h, cos(a) * r];
  function quad(a: V, b: V, c: V, d: V) {
    verts.push(...a, ...b, ...c, ...a, ...c, ...d);
  }
  for (let j = 0; j < 3; j++) {
    const a = -step + (step * 2 * j) / 3,
      b = a + (step * 2) / 3;
    quad(stripe(inner, 0, a), stripe(outer, 0, a), stripe(outer, 0, b), stripe(inner, 0, b));
    quad(
      stripe(outer, 0, a),
      stripe(outer + 0.025, -0.035, a),
      stripe(outer + 0.025, -0.035, b),
      stripe(outer, 0, b),
    );
    quad(
      stripe(outer + 0.025, -0.035, a),
      stripe(outer + 0.025, -0.36, a),
      stripe(outer + 0.025, -0.36, b),
      stripe(outer + 0.025, -0.035, b),
    );
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  return geo;
}

export function biome(scene: T.Scene, zone: number, low: boolean) {
  const z = Math.max(0, Math.min(5, Math.floor(zone)));
  const [shade, sun, haze, sky, stone, trim, moss, bud, pool, crystal, brass, glint] = palette[z];
  const forest = z === 0,
    ice = z === 1,
    lava = z === 2,
    sand = z === 3,
    dark = z === 4,
    temple = z === 5;
  const clock = { value: 0 };
  scene.background = new T.Color(haze);
  scene.fog = new T.FogExp2(haze, 0.013);
  let seed = 54117 + z * 1003;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const between = (a: number, b: number) => a + rand() * (b - a);
  const sign = () => (rand() > 0.5 ? -1 : 1);
  const count = (full: number) => Math.ceil(low ? full * 0.48 : full);
  const tint = (a: number, b: number, weight = rand()) =>
    new T.Color(a).lerp(new T.Color(b), weight).getHex();
  const times = (n: number, f: (i: number) => void) => {
    for (let i = 0; i < n; i++) f(i);
  };
  const group = new T.Group();
  group.name = "world-" + z;
  scene.add(group);
  const geo: Record<string, T.BufferGeometry> = {
    bush: new T.DodecahedronGeometry(1),
    rock: new T.IcosahedronGeometry(1),
    star: new T.OctahedronGeometry(1),
    cloud: new T.IcosahedronGeometry(1, low ? 0 : 1),
    box: new T.BoxGeometry(1, 1, 1),
    blade: new T.ConeGeometry(0.5, 1, 4),
    trunk: new T.CylinderGeometry(0.34, 0.5, 1, low ? 6 : 9),
    pillar: new T.CylinderGeometry(0.5, 0.5, 1, 8),
    basalt: new T.CylinderGeometry(0.5, 0.5, 1, 6),
    ice: new T.ConeGeometry(0.5, 1, 6),
    cap: new T.SphereGeometry(1, low ? 8 : 12, 5, 0, tau, 0, pi / 2),
    plane: new T.PlaneGeometry(1, 1),
    leaf: new T.OctahedronGeometry(1),
  };
  const uniforms = {
    seconds: clock,
    shadowTint: { value: new T.Color(shade) },
    sun: { value: new T.Color(sun) },
    haze: { value: new T.Color(haze) },
    sky: { value: new T.Color(sky) },
    canopy: { value: forest ? 1 : dark ? 0.67 : 0.18 },
  };
  const meshes = new Map<
    string,
    { shape: string; style: string; transforms: T.Matrix4[]; colors: T.Color[] }
  >();
  const axis = new T.Vector3(0, 1, 0);
  function put(
    shape: string,
    col: number,
    x: number,
    y: number,
    d: number,
    w: number,
    h: number,
    l: number,
    r: V | T.Quaternion = [0, 0, 0],
    style = "LIT",
  ) {
    const k = shape + style;
    if (!meshes.has(k)) meshes.set(k, { shape, style, transforms: [], colors: [] });
    const batch = meshes.get(k)!;
    const rot = Array.isArray(r) ? new T.Quaternion().setFromEuler(new T.Euler(...r, "YXZ")) : r;
    batch.transforms.push(new T.Matrix4().compose(new T.Vector3(x, y, d), rot, new T.Vector3(w, h, l)));
    batch.colors.push(new T.Color(col));
  }
  function stem(a: V, b: V, r: number, col: number, shape = "trunk", style = "LIT") {
    const link = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const len = link.length();
    if (len < 0.0001) return;
    put(
      shape,
      col,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      len,
      r,
      new T.Quaternion().setFromUnitVectors(axis, link.normalize()),
      style,
    );
  }
  function round(radius: number, y: number, h: number, col: number) {
    if (!geo.disc) geo.disc = new T.CylinderGeometry(1, 1, 1, low ? 64 : 96);
    put("disc", col, 0, y - h / 2, 0, radius, h, radius);
  }
  function inlay(radius: number, thickness: number, y: number, col: number) {
    const key = "rim" + radius;
    geo[key] = new T.RingGeometry(radius - thickness, radius, low ? 64 : 120);
    put(key, col, 0, y, 0, 1, 1, 1, [-pi / 2, 0, 0], "SHINE");
  }
  // Carved dais. No high objects within the walkable disc.
  round(3.18, -0.26, 0.74, trim);
  round(3.24, -0.45, 0.09, stone);
  round(2.53, -0.008, 0.27, tint(stone, sun, 0.13));
  round(2.2, 0.001, 0.07, tint(stone, sun, 0.16));
  geo.tile = tile(2.49, 3.225, 32);
  geo.arc = tile(2.21, 2.465, 32);
  times(32, (i) => {
    const a = (i * tau) / 32;
    put("tile", tint(stone, trim, rand() * 0.21), 0, -0.018 - rand() * 0.006, 0, 1, 1, 1, [0, a, 0]);
    put("arc", tint(trim, stone, between(0.24, 0.45)), 0, -0.006, 0, 1, 1, 1, [0, a, 0]);
    const point = (radius: number, offset: number): V => [
      sin(a + offset) * radius,
      0.005,
      cos(a + offset) * radius,
    ];
    const c = i % 4 === 0 ? brass : crystal;
    const line = (u: V, v: V, w = 0.022) => stem(u, v, w, c, "box", "SHINE");
    const size = i % 4 === 0 ? 0.25 : 0.15;
    for (const s of [-1, 1]) {
      line(point(2.866 - size, 0), point(2.866, s * 0.034));
      line(point(2.866 + size, 0), point(2.866, s * 0.034));
      if (i % 4 === 0) line(point(2.78, s * 0.065), point(2.957, s * 0.065));
    }
    if (i % 4 === 0) {
      put("star", brass, ...point(2.866, 0), 0.045, 0.03, 0.086, [0, a, 0], "SHINE");
      put("box", trim, sin(a) * 3.245, -0.195, cos(a) * 3.245, 0.258, 0.258, 0.075, [0, a, pi / 4]);
      put("star", brass, sin(a) * 3.295, -0.195, cos(a) * 3.295, 0.094, 0.159, 0.063, [0, a, 0], "GEM");
    }
    if (i % 2 === 0)
      put("blade", trim, sin(a) * 2.027, 0.007, cos(a) * 2.027, 0.1, 0.33, 0.008, [-pi / 2, a, 0]);
  });
  inlay(3.17, 0.023, 0.002, brass);
  inlay(2.59, 0.034, 0.002, crystal);
  inlay(2.395, 0.02, 0.004, brass);
  inlay(2.312, 0.014, 0.004, brass);
  inlay(2.164, 0.013, 0.006, crystal);
  inlay(1.74, 0.014, 0.006, trim);
  // Atmospheric layers and distant mountains.
  put("plane", sky, 0, -2, -45, 220, 70, 1, [0, 0, 0], "HORIZON");
  put("plane", pool, 0, -0.7, -9, 110, 62, 1, [-pi / 2, 0, 0], sand ? "LIT" : "LIQUID");
  const horizon = tint(sky, haze, 0.38);
  times(23, (i) => {
    const x = -42 + i * 4,
      d = between(-36, -26),
      h = between(3.5, 7.8);
    put("ice", tint(shade, horizon), x, -6.7 + h * 0.5, d, between(8, 18), h, 11, [0, rand(), 0]);
    if (ice) put("ice", 0xe6feff, x, -6.7 + h * 0.88, d, 2.5, h * 0.3, 3, [0, rand(), 0]);
  });
  if (!ice) {
    put("cloud", dark ? 0xc3deff : glint, -6, 1.72, -33, 1.02, 1.02, 1.02, [0, 0, 0], "SHINE");
    times(count(34), () => {
      const x = between(-30, 30);
      put(
        "bush",
        tint(haze, sun, 0.3),
        x,
        between(-0.65, 1),
        between(-31, -24),
        between(1, 4),
        between(0.2, 0.62),
        1.65,
      );
    });
  }
  function shard(x: number, y: number, d: number, size: number, col: number) {
    const a = between(-0.46, 0.46);
    const yp = y + cos(a) * size * 0.39,
      xp = x - sin(a) * size * 0.39;
    put("basalt", col, xp, yp, d, 0.32 * size, 0.8 * size, 0.32 * size, [0, 0, a], "GEM");
    put(
      "ice",
      col,
      x - sin(a) * size * 0.91,
      y + cos(a) * size * 0.91,
      d,
      0.32 * size,
      0.265 * size,
      0.32 * size,
      [0, 0, a],
      "GEM",
    );
  }
  function waterfall(x: number, y: number, d: number, w: number) {
    const water = wallColor();
    put("box", trim, x, y / 2 - 0.49, d - 0.8, w * 1.8, y + 1, 1.5);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x0 = x + side * (0.51 * w + i * 0.33),
          y0 = y - rand() * 0.46,
          d0 = d - 0.3 - rand() * 0.41;
        put("basalt", tint(trim, stone, 0.24), x0, (y0 - 0.92) / 2, d0, 0.79, y0 + 0.92, 0.83);
        if (forest || dark) clump(x0, y0, d0, 0.64, tint(moss, bud, 0.21));
      }
    }
    if (forest || dark) {
      clump(x, y - 0.06, d - 0.99, w * 0.74, moss);
      vine(x - w * 0.66, y + 0.12, d + 0.27, y * 0.89);
    }
    put("box", water, x, (y - 0.74) * 0.5, d, w, y + 0.74, 0.14, [0, 0, 0], "FALL");
    times(count(16), () => {
      const u = x + between(-0.6, 0.6) * w;
      put(
        "cloud",
        tint(water, glint, 0.3),
        u,
        -0.575,
        d + rand() * 0.26,
        0.36,
        0.16,
        0.29,
        [0, rand(), 0],
        "GEM",
      );
      put("cloud", water, u, y - 0.06, d, 0.24, 0.11, 0.15, [0, rand(), 0], "GEM");
    });
  }
  function wallColor() {
    return ice ? 0x89f2ff : lava || temple ? 0xff6915 : dark ? 0x8752d1 : 0x6fefdd;
  }
  function clump(x: number, y: number, d: number, r: number, col: number) {
    put("bush", col, x, y, d, r, r * 0.54, r * 0.88, [0.06, rand(), 0.04]);
    times(d < -12 ? 2 : low ? 4 : 9, () => {
      const a = rand() * tau,
        w = between(0.29, 0.6) * r;
      const dist = between(0.48, 0.8) * r;
      const dy = between(-0.16, 0.38);
      put(
        "bush",
        tint(col, dy > 0 ? bud : shade, between(0.06, 0.23)),
        x + cos(a) * dist,
        y + r * dy,
        d + sin(a) * dist,
        w,
        w * 0.77,
        w,
        [0, rand(), 0],
      );
    });
  }
  function island(x: number, y: number, d: number, r: number) {
    const h = y + 3;
    put("basalt", tint(trim, stone, 0.14), x, y - h * 0.5, d, 2 * r, h, 2 * r, [0, 0.4, 0]);
    if (forest || dark) clump(x, y, d, r, tint(moss, bud, 0.18));
    else put("basalt", ice ? 0xcdf6ff : stone, x, y, d, 2.05 * r, 0.19, 2.05 * r, [0, 0.4, 0]);
    for (let i = 0; i < 5; i++) {
      const a = rand() * tau,
        h1 = h * between(0.45, 0.93);
      put("basalt", tint(trim, stone), x + cos(a) * r, h1 * 0.5 - 3, d + sin(a) * r, 0.6 * r, h1, 0.65 * r, [
        0,
        rand(),
        0,
      ]);
    }
  }
  function vine(x: number, y: number, d: number, length: number) {
    let prev: V = [x, y, d];
    const bends = low ? 4 : 7;
    for (let i = 1; i <= bends; i++) {
      const node: V = [x + sin(i * 1.4) * 0.06, y - (length * i) / bends, d + cos(i) * 0.055];
      stem(prev, node, 0.021, moss);
      put(
        "leaf",
        tint(moss, bud),
        node[0] + 0.055 * (i % 2 === 0 ? -1 : 1),
        node[1],
        node[2],
        0.11,
        0.063,
        0.05,
        [0, 0, i % 2 === 0 ? 0.8 : -0.8],
      );
      prev = node;
    }
    if (dark) put("star", crystal, ...prev, 0.054, 0.12, 0.054, [0, 0, 0], "SHINE");
  }
  function tree(x: number, y: number, d: number, scale: number, s: number) {
    const bark = dark ? 0x352349 : 0x59412d;
    const pt = (u: number, v: number, w: number): V => [x + u * s * scale, y + v * scale, d + w * scale];
    const base = pt(0, -0.65, 0),
      mid = pt(0.1, 1.6, 0),
      trunk = pt(-0.18, 3.26, -0.1);
    stem(base, mid, 1.26 * scale, bark);
    stem(pt(0.1, 1.48, 0), trunk, 0.91 * scale, bark);
    stem(trunk, pt(0.2, 5.62, 0.04), 0.71 * scale, bark);
    for (let i = 0; i < 6; i++) {
      const a = (i * tau) / 6;
      const u = cos(a),
        w = sin(a);
      stem(pt(u * 0.21, 0.99, w * 0.18), pt(u * 0.94, -0.1, w * 0.82), 0.42 * scale, tint(bark, moss, 0.12));
      if (!low)
        stem(
          pt(0.41 * u, 0, 0.41 * w),
          pt(0.12 + 0.36 * u, 1.59, 0.36 * w),
          0.16 * scale,
          tint(bark, shade, 0.29),
        );
    }
    for (let i = 0; i < 4; i++) {
      const toward = i % 2 === 0 ? 1 : -1,
        reach = between(1.5, 2.45) * toward;
      const knee = pt(reach * 0.44, 2.61 + i * 0.44, 0.3 - i * 0.2);
      const tip = pt(reach, 3.34 + i * 0.44, 0.15 - i * 0.2);
      stem(pt(0.01, 1.93 + i * 0.34, 0), knee, 0.48 * scale, bark);
      stem(knee, tip, 0.291 * scale, bark);
      stem(knee, pt(reach * 0.42, 3.45 + i * 0.41, 0.2), 0.2 * scale, bark);
      clump(tip[0], tip[1] + 0.32 * scale, tip[2], 1.27 * scale, tint(moss, bud, rand() * 0.64));
      if (i < 2) {
        vine(tip[0] - 0.12, tip[1] - 0.17, tip[2], between(0.6, 1.64));
        vine(tip[0] + 0.22, tip[1], tip[2] + 0.36, between(0.3, 0.95));
      }
    }
  }
  function sandPalm(x: number, y: number, d: number, r: number) {
    const top: V = [x + 0.35 * r, y + 2 * r, d];
    stem([x, y, d], top, 0.24 * r, 0x875328);
    times(9, (i) => {
      const a = (i * tau) / 9,
        k = 0.96 * r;
      const p: V = [top[0] + k * 0.43 * sin(a), top[1] + (0.43 - i * 0.034) * r, top[2] + k * 0.43 * cos(a)];
      const end: V = [top[0] + k * sin(a), top[1] + (0.12 - i * 0.068) * r, top[2] + k * cos(a)];
      stem(top, p, 0.27 * r, tint(0x276853, 0xb2c140), "blade");
      stem(p, end, 0.34 * r, tint(0x328c55, 0xb2c140), "blade");
    });
  }
  function column(x: number, y: number, d: number, h: number, r: number) {
    const tintStone = tint(stone, trim, 0.36);
    put("pillar", tintStone, x, y + h * 0.5, d, r * 1.48, h, r * 1.48, [0, pi / 8, 0]);
    for (const [t, k, l] of [
      [0.04, 2.09, 0.12],
      [0.13, 1.72, 0.054],
      [0.8, 1.64, 0.076],
      [0.93, 1.88, 0.127],
      [0.988, 2.14, 0.072],
    ]) {
      put("box", t === 0.8 ? trim : stone, x, y + t * h, d, r * k, h * l, r * k);
    }
    for (const t of [0.19, 0.86])
      put("box", brass, x, y + t * h, d, r * 1.69, 0.037, r * 1.69, [0, 0, 0], "GEM");
    put("box", trim, x, y + h * 0.56, d + r * 0.68, r * 0.78, r * 0.78, r * 0.17, [0, 0, pi * 0.25]);
    put("star", crystal, x, y + h * 0.56, d + r * 0.78, r * 0.252, r * 0.405, r * 0.21, [0, 0, 0], "SHINE");
    if (forest || dark) {
      clump(x, y + h + 0.03, d, r * 1.11, moss);
      vine(x + r * 0.83, y + h, d + r, 0.46 * h);
    }
  }
  function gateway(x: number, d: number, r: number) {
    const y = -0.17;
    put("box", trim, x, y - 0.448, d, r * 3.21, 0.88, 1.53);
    for (let j = 0; j < 4; j++)
      put(
        "box",
        tint(stone, trim, 0.11 + j * 0.16),
        x,
        y - 0.035 - j * 0.15,
        d + 0.21 + j * 0.44,
        r * (2.85 + j * 0.34),
        0.32,
        1.28,
      );
    for (const s of [-1, 1]) column(x + s * r, y, d, 1.44 * r, 0.29 * r);
    for (let i = 0; i < 15; i++) {
      const angle = ((i + 0.5) * pi) / 15;
      const p: V = [x + r * cos(angle), y + 1.44 * r + r * sin(angle), d];
      put("box", tint(stone, trim, rand() * 0.38), ...p, i === 7 ? 0.73 * r : 0.43 * r, 0.262 * r, 0.57 * r, [
        0,
        0,
        angle,
      ]);
      if ((forest || dark) && i % 3 === 1) clump(p[0], p[1] + 0.087, p[2], 0.34 * r, moss);
      if (i === 7) {
        put("star", brass, p[0], p[1], p[2] + 0.31 * r, 0.21 * r, 0.365 * r, 0.15 * r, [0, 0, 0], "GEM");
        put("star", crystal, p[0], p[1], p[2] + 0.47 * r, 0.105 * r, 0.2 * r, 0.07 * r, [0, 0, 0], "SHINE");
      }
      put(
        "box",
        crystal,
        x + r * 0.82 * cos(angle),
        y + 1.44 * r + r * 0.82 * sin(angle),
        d + 0.288 * r,
        0.032 * r,
        0.173 * r,
        0.036 * r,
        [0, 0, angle],
        "SHINE",
      );
    }
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = s * (5 + i * 2),
        d = between(-23, -14);
      const h = between(0.1, 2.04);
      island(x, h, d, between(1.6, 2.7));
      if (forest || dark) {
        put("trunk", trim, x, h + 0.59, d, 0.69, 1.58, 0.63);
        clump(x, h + 1.59, d, 1.62, tint(moss, bud, 0.3));
      }
      if (ice) shard(x, h, d, between(2, 6), 0x8ebcff);
    }
    island(s * 6.7, 0.27, -6.9, 2.5);
    island(s * 4.04, -0.09, -3.28, 1.47);
    if (forest || dark) {
      tree(s * 4.26, -0.1, -1.17, 1.08, -s);
      tree(s * 6.25, 0.04, -7.2, 1.28, -s);
      tree(s * 5.55, 0, -3.31, 1.28, -s);
      if (s === -1) waterfall(-4.54, 1.31, -8.1, 1.72);
      else gateway(4.15, -6.42, 1.28);
      column(s * 3.43, -0.74, -3.94, s === 1 ? 1.87 : 1.34, 0.46);
      for (let i = 0; i < 4; i++)
        clump(
          s * between(3.39, 4.14),
          between(0.08, 0.68),
          between(-3.37, -0.62),
          between(0.44, 0.73),
          tint(moss, bud, 0.18),
        );
    }
    if (ice) {
      for (let i = 0; i < 16; i++) {
        const d = between(-10, -1.8);
        const x = s * (3.01 + rand() * 2.92 - 0.17 * d);
        const h = between(0.8, 4.9);
        shard(x, -0.34, d, h, tint(0x246fd5, 0x67c5ff));
        put("ice", 0x90eaff, x * 0.8, 3.58, d, 0.56, between(0.66, 3.05), 0.61, [pi, 0.12, 0.04], "GEM");
      }
      waterfall(s * 3.71, 1.7, -8.67, 1.25);
      put("bush", 0x23477b, s * 6, 3.83, -6, 5, 1.35, 4);
      column(s * 2.33, -0.55, -4.55, 1.39, 0.44);
    }
    if (lava || temple) {
      for (let i = 0; i < 24; i++) {
        const d = between(-12, -2.2),
          x = s * (between(3.18, 6) - d * 0.14);
        const h = between(0.8, 5.2);
        put("basalt", tint(trim, stone), x, h * 0.5 - 0.7, d, 0.94, h, 0.98, [0, 0.24, 0]);
        put("basalt", lava ? crystal : brass, x, h - 0.75, d, 0.946, 0.038, 0.992, [0, 0.24, 0], "SHINE");
      }
      waterfall(4.08 * s, 2.72, -9, 1.22);
      const x = s * 3.42;
      column(x, -0.43, -3.33, 2.08, 0.41);
      for (let i = 0; i < 6; i++) {
        const a = (i * tau) / 6;
        put(
          "ice",
          i % 2 === 0 ? brass : crystal,
          x + sin(a) * 0.18,
          1.89,
          -3.33 + 0.18 * cos(a),
          0.306,
          between(0.6, 0.99),
          0.34,
          [0, 0, sin(a) * 0.25],
          "SHINE",
        );
      }
    }
    if (sand) {
      for (let i = 0; i < 4; i++) {
        const x = s * (4.5 + i * 3),
          d = -12 - i * 2;
        put("blade", tint(stone, bud, 0.2), x, 0.13, d, 6.32, 4.58, 6.32, [0, 0.53, 0]);
        put("blade", brass, x, 2.24, d, 0.91, 0.57, 0.91, [0, 0.53, 0], "GEM");
      }
      put("cloud", 0xe59a48, s * 5.15, -0.65, -7.61, 5.41, 1.35, 3.83);
      for (let i = 0; i < 3; i++)
        sandPalm(s * (3.22 + i * 1.83), -0.1, -3.01 - i * 1.86, between(0.87, 1.46));
      column(s * 5, -0.28, -5.63, 3.24, 0.51);
    }
  }
  if (forest || dark) {
    waterfall(-2.44, 0.74, -11.11, 0.88);
    gateway(1.23, -16, 0.99);
    if (dark)
      for (let i = 0; i < 10; i++)
        shard(sign() * between(2.4, 3.8), -0.39, between(-3.9, -2.86), between(0.9, 2.1), 0xe57aff);
  }
  if (lava || temple) {
    if (lava) {
      put("trunk", trim, 0, -0.54, -17, 9.6, 5.58, 8.43);
      put("basalt", crystal, 0, 2.246, -17, 6.68, 0.178, 5.81, [0, 0, 0], "SHINE");
      times(8, (i) => {
        const x = (i - 3.5) * 0.66;
        stem([x, 2.33, -14.53], [x * 1.39, -1, -13.17], 0.153, crystal, "box", "FALL");
      });
    } else {
      for (let j = 0; j < 12; j++)
        put("box", tint(trim, stone, 0.4), 0, -0.42 + j * 0.077, -4.11 - j * 0.38, 5.15, 0.72, 0.51);
      gateway(0, -9.03, 1.43);
      for (const s of [-1, 1]) {
        column(s * 2.5, -0.44, -6.83, 3.85, 0.47);
        for (let j = 0; j < 4; j++) {
          put(
            "blade",
            tint(trim, stone, 0.29),
            s * 3.82,
            0.96 + j * 0.66,
            -7.31,
            3.11 - j * 0.36,
            1.86,
            3.11 - j * 0.36,
            [0, pi * 0.25, 0],
          );
        }
        put("box", 0xa51b2e, s * 2.56, 2.24, -6.47, 0.63, 1.68, 0.17);
        put("star", brass, s * 2.56, 2.14, -6.35, 0.19, 0.49, 0.046, [0, 0, 0], "SHINE");
      }
    }
  }
  if (sand) gateway(2.78, -6.03, 1.27);
  function mushroom(x: number, y: number, d: number, r: number) {
    const warm = dark ? 0x81efff : 0xff5125;
    const h = r * 1.2;
    const col = dark ? 0x83e5ff : 0xffe6a3;
    put("trunk", col, x, y + h * 0.5, d, r * 0.66, h, r * 0.66);
    put("cloud", col, x, y + h, d, r, 0.165 * r, r);
    put("cap", warm, x, y + h, d, r, r * 0.87, r, [0, 0, 0], dark ? "GEM" : "LIT");
    times(8, (i) => {
      const a = (tau * i) / 8;
      const size = r * between(0.096, 0.18);
      put("rock", col, x + sin(a) * r * 0.844, y + h + r * 0.438, d + cos(a) * r * 0.844, size, size, size);
    });
    put("rock", col, x, y + h + r * 0.86, d, r * 0.24, r * 0.081, r * 0.18);
  }
  function leaves(x: number, y: number, d: number, r: number, leaf: number) {
    times(low ? 4 : 7, (i) => {
      const a = i * 2.4,
        height = between(0.18, 0.65) * r;
      const w = between(0.25, 0.52) * r;
      put(
        "leaf",
        tint(leaf, bud, 0.07 + 0.24 * rand()),
        x + w * sin(a),
        y + height,
        d + w * cos(a),
        w * 0.44,
        Math.hypot(w, height),
        w * 0.32,
        [Math.atan2(w, height), a, 0.03],
      );
    });
  }
  function flowers(x: number, y: number, d: number, col: number) {
    put("rock", glint, x, y, d, 0.044, 0.049, 0.039, [0, 0, 0], "GEM");
    times(5, (i) => {
      const a = (tau * i) / 5;
      put("leaf", col, x + 0.059 * sin(a), y + 0.043 * cos(a), d - 0.04 * cos(a), 0.052, 0.076, 0.04, [
        -0.76,
        0,
        -a,
      ]);
    });
  }
  for (const s of [-1, 1]) {
    // Frame the battlefield with asymmetric clusters of stones, flowers and shards.
    const patch = (a: number, r: number): V => [s * r * cos(a), -0.09, r * sin(a)];
    times(count(51), () => {
      const a = between(-1.22, 0.92),
        r = between(3.41, 4.62);
      const [x, y, d] = patch(a, r);
      const size = between(0.24, 0.67);
      put("rock", tint(trim, stone), x, y - 0.2, d, size, size * between(0.4, 0.9), size, [
        0.06,
        rand(),
        0.18,
      ]);
      if (forest || dark) {
        put("bush", tint(moss, bud, 0.15), x, y - 0.065, d, size, size * 0.45, size);
        leaves(x, y + 0.1, d, between(0.2, 0.54), moss);
        if (rand() < 0.62) flowers(x, y + 0.25, d, rand() > 0.43 ? 0xfff3bd : 0xff9eb9);
      }
      if (ice) put("cloud", 0xb1dfff, x, y - 0.07, d, size, size * 0.45, size);
    });
    if (forest || dark) {
      for (const a of [-0.91, -0.45, 0.28, 0.67]) {
        const [x, y, d] = patch(a, 3.39);
        mushroom(x, y, d, a > 0.6 && s === -1 ? 0.354 : between(0.173, 0.294));
        mushroom(x - 0.32 * s, y, d + 0.03, 0.142);
        mushroom(x + 0.275 * s, y + 0.02, d + 0.09, 0.187);
      }
      for (let i = 0; i < 14; i++) {
        const [x, y, d] = patch(between(0.71, 1.14), between(3.58, 4.03));
        leaves(x, y, d, between(0.34, 0.86), tint(moss, shade, 0.32));
      }
      for (let i = 0; i < count(50); i++) {
        const a = between(-1.4, 1.43),
          [x, , d] = patch(a, between(2.96, 3.28));
        const r = between(0.02, 0.115);
        put("bush", tint(moss, bud), x, -0.017, d, r, r * 0.43, r * 0.84);
      }
    } else {
      for (const a of [-1.01, -0.586, 0.13, 0.73]) {
        const [x, y, d] = patch(a, 3.47);
        for (let i = -1; i < 2; i++) {
          shard(x + i * 0.23, y - 0.08, d + rand() * 0.18, i === 0 ? 0.94 : 0.53, tint(crystal, stone, 0.27));
        }
      }
      if (sand)
        for (let i = 0; i < 7; i++) {
          const [x, y, d] = patch(between(-1, 0.92), 3.47);
          leaves(x, y, d, 0.39, moss);
        }
    }
  }
  // Waterline details, foreground herbs and fractured strata.
  if (forest || dark) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = s * between(1.38, 2.96),
          d = between(-8.4, -5.22);
        put("bush", trim, x, -0.63, d, 0.71, between(0.22, 0.61), 0.61, [0.11, rand(), 0.17]);
        put("rock", moss, x, -0.39, d, 0.54, 0.162, 0.42);
        leaves(x, -0.38, d, 0.36, moss);
      }
      vine(s * 1.98, 3.95, -2.64, 1.36);
      vine(s * 2.17, 3.79, -2.35, 0.91);
      clump(s * 2.68, 3.83, -1.34, 0.91, tint(moss, bud, 0.16));
      clump(s * 3.12, 3.25, -2.14, 0.75, tint(moss, bud, 0.22));
      for (let i = 0; i < count(19); i++) {
        const x = s * between(2.18, 3.36),
          d = between(1.38, 2.75);
        if (Math.hypot(x, d) < 3.31) continue;
        flowers(x, between(0.35, 0.53), d, tint(0xffb537, 0xfffbc2));
      }
    }
    for (let i = 0; i < count(33); i++) {
      const x = between(-3.8, 3.8),
        d = between(-13.6, -5.27);
      put("rock", tint(moss, bud, 0.32), x, -0.676, d, 0.232, 0.013, 0.191);
      if (i % 3 === 1) flowers(x, -0.614, d, 0xff8abd);
    }
  }
  if (!low) {
    for (let i = 0; i < 6; i++) {
      const x = -4.45 + i * 1.02;
      put("plane", glint, x, 1.47, -4.46 - i * 0.18, i % 2 === 0 ? 1.18 : 0.39, 5.7, 1, [0, 0, 0.48], "BEAM");
    }
  }
  const materials = new Map<string, T.ShaderMaterial>();
  for (const { shape, style, transforms, colors } of meshes.values()) {
    if (!materials.has(style)) {
      const beam = style === "BEAM";
      materials.set(
        style,
        new T.ShaderMaterial({
          uniforms,
          vertexShader: vertex,
          fragmentShader: fragment,
          defines: { [style]: 1 },
          transparent: beam,
          depthWrite: !beam,
          blending: beam ? T.AdditiveBlending : T.NormalBlending,
        }),
      );
    }
    const mesh = new T.InstancedMesh(geo[shape], materials.get(style), transforms.length);
    transforms.forEach((m, i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, colors[i]);
    });
    mesh.name = shape + "-" + style;
    group.add(mesh);
  }
  // Soft additive motes and windblown snow are rendered as a single point cloud.
  const positions: number[] = [];
  times(count(178), () => {
    positions.push(between(-7, 7), between(-0.35, 4.2), between(-6, 2.05));
  });
  const motes = new T.BufferGeometry();
  motes.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  const fireflies = new T.ShaderMaterial({
    uniforms: {
      seconds: clock,
      colour: { value: new T.Color(glint) },
      wind: { value: ice ? -0.54 : lava ? 0.85 : 0.126 },
    },
    vertexShader: `
  uniform float seconds,wind;
  varying float vBlink;
  void main(){
    vec3 p=position;
    p.y=mod(p.y+seconds*wind,4.6)-.38;
    p.x+=sin(seconds*.75+p.z)*.24;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    vBlink=.54+.44*sin(seconds*1.9+p.z*7.);
    gl_PointSize=(60.+vBlink*93.)/-v.z;
  }`,
    fragmentShader: `
  varying float vBlink;
  uniform vec3 colour;
  void main(){
    float d=length(gl_PointCoord-.5);
    float a=1.-smoothstep(.018,.13,d)+.24*(1.-smoothstep(.0,.49,d));
    gl_FragColor=vec4(colour,a*vBlink);
    #include <colorspace_fragment>
  }`,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  group.add(new T.Points(motes, fireflies));
  return (seconds: number) => {
    clock.value = seconds;
  };
}

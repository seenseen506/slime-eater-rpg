import * as T from "three";
import type { Guild } from "./combat";

const pi = Math.PI;
const white = 0xffffff,
  ink = 0x091328,
  gold = 0xffc341;
type Body = T.Object3D;
type Point = [number, number, number];
type Paint = number | T.Material;

function add(parent: Body, geometry: T.BufferGeometry, color: Paint, x: number, y: number, z: number) {
  const material =
    typeof color === "number" ? new T.MeshPhongMaterial({ color, shininess: 50, specular: 0x313238 }) : color;
  const obj = new T.Mesh(geometry, material);
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function ball(parent: Body, color: Paint, x: number, y: number, z: number, w: number, h = w, d = w) {
  const mesh = add(parent, new T.SphereGeometry(1, 32, 20), color, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}
function spike(parent: Body, col: Paint, x: number, y: number, z: number, r: number, h: number, tilt = 0) {
  const tip = add(parent, new T.ConeGeometry(r, h, 6), col, x, y, z);
  tip.rotation.z = tilt;
  return tip;
}
function line(parent: Body, col: Paint, points: Point[], r: number) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return add(parent, new T.TubeGeometry(curve, 22, r, 10, false), col, 0, 0, 0);
}
const solid = (color: number) => new T.MeshBasicMaterial({ color });
const colors = {
  grove: [0x009a71, 0x23fcb0, 0xbbff57, 0x88ffe7],
  ember: [0xc71b18, 0xff5912, 0xffed57, 0xffb622],
  prism: [0x5e1eb7, 0xc578ff, 0xffb1ff, 0xcbb6ff],
};
// Stylized transmission, internal caustics and reflected softboxes in view space.
function jelly(id: Guild) {
  const [base, light, sun, rim] = colors[id].map((c) => new T.Color(c).convertLinearToSRGB());
  return new T.ShaderMaterial({
    uniforms: {
      base: { value: base },
      light: { value: light },
      sun: { value: sun },
      rim: { value: rim },
      time: { value: 0 },
    },
    vertexShader: `varying vec3 n,p;
      void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform vec3 base,light,sun,rim; uniform float time;
      varying vec3 n,p;
      float glare(vec2 a, vec2 radius, float rot){
        vec2 d=normalize(n).xy-a;
        d=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*d;
        float b=length(d/radius);
        return .65*(1.-smoothstep(.86,1.,b))+.35*exp(-b*b);
      }
      void main(){
        vec3 v=normalize(n);
        float face=clamp(v.z,0.,1.);
        float edge=pow(1.-face,2.);
        float glow=pow(face,3.)*.64+.19+.19*v.y-.1*v.x;
        vec3 col=mix(base,light,glow);
        float reflection=smoothstep(.27,.88,v.y-.36*v.x);
        col=mix(col,sun,.72*reflection);
        col+=.17*rim*smoothstep(.52,.62,v.y);
        float wave=sin(p.x*12.+p.y*11.+time)*.04+sin(p.z*22.+p.x*10.-time)*.034;
        float caustic=abs(p.y-.21-wave);
        col=mix(col,light,.62*exp(-6.*caustic));
        col+=sun*(.48*exp(-34.*caustic)+.17*exp(-12.*abs(caustic-.08)));
        col+=.49*rim*exp(-22.*abs(face-.32))+.42*rim*edge;
        col=mix(col,base*.46,smoothstep(.93,1.,1.-face)*.8);
        col*=.71+.29*smoothstep(.02,.12,p.y);
        float shine=glare(vec2(-.48,.56),vec2(.21,.096),.67)+glare(vec2(-.69,.32),vec2(.051,.067),0.)+
        .64*glare(vec2(.56,.54),vec2(.14,.062),-.84)+.55*glare(vec2(-.91,-.12),vec2(.025,.13),-.12);
        col=mix(col,vec3(1.),clamp(1.35*shine,0.,1.));
        gl_FragColor=vec4(col,1.);
      }`,
  });
}
function leaf(parent: Body, side: number) {
  const g = new T.BufferGeometry(),
    points: number[] = [],
    indices: number[] = [];
  const pos = (u: number, v: number): Point => [
    side * u * (side === 1 ? 0.82 : 0.73),
    1.57 + u * (side === 1 ? 0.61 : 0.47) + 0.125 * Math.sin(pi * u) + v * 0.22 * Math.sin(pi * u),
    0.03 + 0.17 * Math.sin(pi * u) * (1 - Math.abs(v)) + 0.14 * v,
  ];
  for (let i = 0; i <= 24; i++) {
    for (let j = 0; j <= 10; j++) {
      points.push(...pos(i / 24, j / 5 - 1));
      if (i && j) {
        const k = i * 11 + j;
        indices.push(k - 12, k - 1, k, k - 12, k, k - 11);
      }
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setIndex(side === 1 ? indices : indices.reverse());
  g.computeVertexNormals();
  add(
    parent,
    g,
    new T.MeshPhongMaterial({
      color: side === 1 ? 0xa4ec18 : 0x71d60a,
      side: T.DoubleSide,
      shininess: 24,
      emissive: 0x1e4300,
    }),
    0,
    0,
    0,
  );
  line(
    parent,
    0xe2fb57,
    Array.from({ length: 12 }, (_, i) => pos(i * 0.073, 0)),
    0.012,
  );
}
function crystal(parent: Body, x: number, y: number, z: number, size: number, tilt: number) {
  const group = new T.Group();
  group.position.set(x, y, z);
  group.rotation.z = tilt;
  parent.add(group);
  const mat = new T.MeshPhongMaterial({
    color: 0xb066ff,
    emissive: 0x5319aa,
    flatShading: true,
    shininess: 8,
    specular: 0xffecff,
  });
  add(group, new T.CylinderGeometry(0.18, 0.14, 0.52, 5), mat, 0, 0.26, 0);
  spike(group, mat, 0, 0.65, 0, 0.18, 0.27);
  group.scale.setScalar(size);
}
export function slime(id: Guild) {
  const root = new T.Group();
  const profile = [
    [0, 0],
    [0.63, 0.008],
    [0.86, 0.043],
    [0.98, 0.14],
    [1.04, 0.34],
    [1.01, 0.64],
    [0.92, 0.88],
    [0.8, 1.08],
    [0.61, 1.27],
    [0.32, 1.41],
    [0, 1.46],
  ];
  const shape = new T.SplineCurve(profile.map(([x, y]) => new T.Vector2(x, y)));
  const mat = jelly(id);
  const body = add(root, new T.LatheGeometry(shape.getPoints(70), 96), mat, 0, 0, 0);
  body.scale.z = 0.9;
  const eyes: T.Mesh[] = [];
  for (const s of [-1, 1]) {
    const eye = ball(root, ink, 0.325 * s, 0.79, 0.829, 0.105, 0.174, 0.064);
    eye.rotation.y = 0.29 * s;
    eye.rotation.x = -0.22;
    eyes.push(eye);
    ball(eye, solid(white), -0.24, 0.46, 0.88, 0.31, 0.21, 0.17);
    ball(eye, solid(0xaeeeff), 0.27, -0.45, 0.89, 0.17, 0.1, 0.1);
    const cheek = ball(root, solid(0xff8f98), 0.525 * s, 0.595, 0.792, 0.121, 0.062, 0.032);
    cheek.rotation.y = 0.53 * s;
    ball(cheek, solid(0xffd6c2), -0.25, 0.25, 1, 0.23, 0.19, 0.1);
    if (id === "ember")
      line(
        root,
        ink,
        [
          [s * 0.19, 0.93, 0.846],
          [s * 0.32, 1, 0.75],
          [s * 0.47, 1.066, 0.65],
        ],
        0.038,
      );
  }
  line(
    root,
    ink,
    [
      [-0.105, 0.7, 0.91],
      [0, 0.643, 0.923],
      [0.105, 0.7, 0.91],
    ],
    0.021,
  );
  for (const x of [-0.105, 0.105]) ball(root, ink, x, 0.7, 0.91, 0.021);
  const crown = new T.Group();
  root.add(crown);
  if (id === "grove") {
    line(
      crown,
      0x85cf12,
      [
        [0, 1.4, 0],
        [-0.015, 1.55, 0],
        [0, 1.63, 0],
      ],
      0.043,
    );
    for (const s of [-1, 1]) leaf(crown, s);
  } else if (id === "prism") {
    for (let i = -2; i <= 2; i++)
      crystal(crown, i * 0.21, 1.39 - 0.03 * Math.abs(i), -0.06, 1.15 - 0.25 * Math.abs(i), -0.37 * i);
    crystal(crown, 0, 1.4, 0.25, 0.53, 0.07);
  } else {
    for (const i of [-1, 1, 0]) {
      const f = add(
        crown,
        new T.LatheGeometry(
          [
            new T.Vector2(0, 0),
            new T.Vector2(0.3, 0.12),
            new T.Vector2(0.32, 0.31),
            new T.Vector2(0.26, 0.53),
            new T.Vector2(0.12, 0.72),
            new T.Vector2(0, 0.99),
          ],
          30,
        ),
        new T.MeshPhongMaterial({ emissive: 0xff3900, color: 0xffba13, shininess: 16 }),
        i * 0.31,
        1.28,
        -0.07,
      );
      const pts = f.geometry.attributes.position;
      for (let j = 0; j < pts.count; j++) pts.setX(j, pts.getX(j) + Math.sin(pts.getY(j) * 6) * 0.075);
      f.scale.setScalar(i ? 0.64 : 1);
      f.rotation.z = -0.4 * i;
    }
    ball(crown, solid(0xffea53), 0, 1.55, 0.206, 0.19, 0.28, 0.125);
  }
  const bubbles = Array.from({ length: 15 }, (_, i) => {
    const size = 0.012 + ((i * 17) % 9) * 0.004;
    const b = ball(
      root,
      new T.MeshPhongMaterial({ color: colors[id][3], opacity: 0.62, transparent: true, shininess: 28 }),
      0,
      0,
      0,
      size,
    );
    ball(b, solid(white), -0.3, 0.45, 0.78, 0.29);
    return b;
  });
  return {
    root,
    animate(t: number) {
      mat.uniforms.time.value = t * 0.77;
      eyes.forEach(
        (eye) => (eye.scale.y = 0.174 * (1 - 0.94 * Math.pow(Math.max(0, Math.cos(1.62 * t + 2)), 190))),
      );
      crown.rotation.z = 0.032 * Math.sin(2.6 * t);
      bubbles.forEach((b, i) => {
        const y = 0.16 + 0.92 * ((i * 0.377 + t * 0.08) % 1),
          x = (i % 2 ? -1 : 1) * (0.62 + 0.07 * (i % 5));
        const radius = shape.getPoint(0.31 + y * 0.43).x;
        b.position.set(x * radius, y, 0.9 * radius * Math.sqrt(1 - x * x));
      });
    },
  };
}

export function monster(kind: string) {
  const root = new T.Group();
  const heads: T.Group[] = [];
  const purple = 0x9546de,
    rock = 0x68827c;
  function face(parent: Body, y: number, z: number, color = 0xffca31) {
    for (const s of [-1, 1]) {
      const eye = ball(parent, ink, s * 0.21, y, z, 0.153, 0.091, 0.066);
      eye.rotation.z = s * 0.39;
      ball(eye, solid(color), 0, 0, 0.8, 0.7, 0.59, 0.51);
    }
  }
  if (kind === "spore") {
    ball(root, 0xffe5b2, 0, 0.65, 0, 0.62, 0.68, 0.53);
    for (const s of [-1, 1]) {
      ball(root, 0xc19473, s * 0.33, 0.15, 0.24, 0.25, 0.17, 0.32);
      ball(root, 0xfdd99e, s * 0.58, 0.51, 0.25, 0.2, 0.29, 0.2).rotation.z = 0.5 * s;
    }
    face(root, 0.79, 0.477, 0xfb4385);
    ball(root, 0xedd2ef, 0, 1.14, 0, 0.99, 0.17, 0.96);
    ball(root, purple, 0, 1.26, 0, 1.04, 0.72, 1);
    for (let i = 0; i < 10; i++) {
      const a = (i * pi) / 5;
      ball(root, 0xffb9f2, 0.87 * Math.cos(a), 1.62, 0.85 * Math.sin(a), 0.114, 0.097, 0.12);
    }
    ball(root, 0xffb9f2, 0, 1.91, 0, 0.32, 0.095, 0.3);
  } else if (kind === "golem" || kind === "knight") {
    const stone = kind === "golem",
      c = stone ? rock : 0x39325c;
    const chunk = (x: number, y: number, z: number, r: number) =>
      add(root, new T.DodecahedronGeometry(r), c, x, y, z);
    chunk(0, 0.83, 0, 0.81);
    chunk(0, 1.55, 0, 0.58);
    face(root, 1.55, 0.443, stone ? 0xbcff25 : 0xfb46ff);
    ball(root, stone ? 0x8ec918 : purple, 0, 1.97, 0, 0.42, 0.149, 0.44);
    for (const s of [-1, 1]) {
      chunk(s * 0.41, 0.25, 0, 0.37);
      chunk(s * 0.77, 1.13, 0, 0.44);
      chunk(s * 0.89, 0.63, 0.33, 0.46);
      if (stone) ball(root, 0x8fc51c, s * 0.74, 1.44, 0, 0.34, 0.144, 0.33);
      else spike(root, gold, s * 0.45, 1.92, 0, 0.13, 0.67, -s * 0.55);
    }
    add(root, new T.OctahedronGeometry(0.27), stone ? 0xb5fe3f : 0xea51fa, 0, 0.88, 0.68);
  } else if (kind === "bee") {
    ball(root, 0xffbd23, 0, 0.95, 0, 0.73, 0.68, 0.69);
    face(root, 1.05, 0.63, 0xff5960);
    for (const s of [-1, 1]) {
      ball(root, 0xb7ffff, s * 0.69, 1.54, -0.2, 0.35, 0.63, 0.103).rotation.z = -0.78 * s;
      line(
        root,
        ink,
        [
          [s * 0.22, 1.53, 0.21],
          [s * 0.37, 1.83, 0.25],
          [s * 0.51, 1.91, 0.27],
        ],
        0.027,
      );
      ball(root, ink, s * 0.51, 1.91, 0.27, 0.074);
    }
    ball(root, ink, 0, 0.73, 0, 0.72, 0.15, 0.681);
    spike(root, ink, 0, 0.22, 0, 0.15, 0.46, pi);
  } else {
    const wolf = kind === "wolf",
      hydra = kind === "hydra";
    const c = wolf ? 0xbb281a : hydra ? 0x467562 : 0x168bbe;
    ball(root, c, 0, 0.48, 0, 0.73, 0.46, 0.53);
    for (const s of [-1, 1]) ball(root, c, s * 0.44, 0.216, 0.34, 0.263, 0.24, 0.321);
    for (const i of hydra ? [-1, 1, 0] : [0]) {
      const head = new T.Group();
      head.position.set(i * 0.781, i ? 1.26 : wolf ? 1.24 : 1.61, i ? 0 : 0.17);
      if (!wolf)
        line(
          root,
          c,
          [
            [i * 0.29, 0.4, 0],
            [i * 0.44 - 0.12, 0.87, -0.14],
            [head.position.x, head.position.y, head.position.z],
          ],
          hydra ? 0.2 : 0.28,
        );
      root.add(head);
      heads.push(head);
      head.scale.setScalar(hydra ? 0.69 : 1.06);
      ball(head, c, 0, 0, 0, 0.66, 0.57, 0.54);
      ball(head, wolf ? 0xffc26a : 0x95cdb3, 0, -0.246, 0.398, 0.43, 0.237, 0.3);
      ball(head, ink, 0, -0.19, 0.67, 0.138, 0.082, 0.066);
      face(head, 0.071, 0.49);
      for (const s of [-1, 1]) {
        spike(head, wolf ? 0x541b2a : gold, s * 0.45, 0.494, 0, 0.232, 0.72, -s * 0.39);
        spike(head, white, s * 0.233, -0.41, 0.54, 0.065, 0.26, pi);
        for (let j = 0; j < 3; j++)
          spike(
            head,
            wolf ? 0xff6911 : gold,
            s * (0.59 - j * 0.043),
            0.18 - j * 0.21,
            0,
            0.186,
            0.49,
            -s * (1.16 + j * 0.44),
          );
      }
    }
  }
  return {
    root,
    animate(t: number) {
      heads.forEach((h, i) => (h.rotation.z = 0.086 * Math.sin(2 * t + 2 * i)));
      if (kind === "bee") root.position.y = 0.11 + 0.106 * Math.sin(t * 3);
    },
  };
}

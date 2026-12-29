import * as T from "three";
import type { Cue } from "./theatre";
const { PI, sin, cos } = Math,
  tau = 2 * PI;
const sat = (v: number) => Math.min(1, Math.max(0, v));
// Pooled spell geometry. No GPU allocations on a cast.
export function spellStage(parent: T.Group, low: boolean) {
  const root = new T.Group();
  root.name = "spell stage";
  parent.add(root);
  const material = new T.MeshBasicMaterial({ side: T.DoubleSide, depthWrite: false, transparent: true });
  const forms = [
    new T.OctahedronGeometry(1),
    new T.SphereGeometry(1, low ? 7 : 12, low ? 5 : 8),
    new T.TorusGeometry(1, 0.037, 5, low ? 28 : 48),
    new T.TorusGeometry(1, 0.072, 6, 30, PI * 1.28),
    new T.ConeGeometry(1, 2, 6),
    new T.BoxGeometry(2, 2, 2),
  ];
  const pool = forms.map((geo, i) => {
    const m = new T.InstancedMesh(geo, material, i === 0 ? 192 : 96);
    m.count = 0;
    m.frustumCulled = false;
    m.renderOrder = 3;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    root.add(m);
    return m;
  });
  const pivot = new T.Object3D(),
    color = new T.Color();
  function put(
    k: number,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h = w,
    d = w,
    a = 0,
    rx = 0,
    ry = 0,
  ) {
    const m = pool[k];
    if (m.count >= m.instanceMatrix.count) return;
    pivot.position.set(x, y, z);
    pivot.scale.set(w, h, d);
    pivot.rotation.set(rx, ry, a, "ZXY");
    pivot.updateMatrix();
    m.setMatrixAt(m.count, pivot.matrix);
    m.setColorAt(m.count++, color.setHex(c));
  }
  function link(c: number, x: number, y: number, u: number, v: number, z: number, r: number) {
    put(
      5,
      c,
      (x + u) / 2,
      (y + v) / 2,
      z,
      r,
      Math.hypot(x - u, y - v) * 0.54,
      r,
      Math.atan2(y - v, x - u) - PI / 2,
    );
  }
  const shine = 0xfff5ce;
  function render(
    cue: Cue | null,
    progress: number,
    target: number,
    enemy: number,
    depth: number,
    enabled: boolean,
    lanes: readonly { x: number; z: number }[] = [],
    caster = -1.35,
  ) {
    const live = enabled && cue && progress >= 0 && progress < 0.94;
    root.visible = !!live;
    if (!live || !cue) return;
    const type = cue.type;
    for (const m of pool) m.count = 0;
    const c = color.set(cue.color).getHex(),
      kind = cue.path,
      ult = type === -3,
      guard = cue.guard,
      burst = cue.type % 4 === 3;
    const f = sat(progress / 0.57),
      u = sat((f - 0.13) / 0.64),
      impact = sat((f - 0.51) / 0.49);
    const width = (ult ? 1.32 : burst ? 1.11 : 1) * Math.max(0.001, sin(f * PI)),
      s = caster;
    const size = low ? 8 : 14;
    function cast(x: number, z: number) {
      const X = s + (x - s) * u,
        y = 0.95 + 0.23 * sin(PI * u);
      if ((cue?.crit || cue?.fusion || ult || cue?.devoured) && progress >= 0.3 && progress < 0.51) {
        const radius = 0.23 + 3 * (progress - 0.3);
        put(2, shine, type === -4 ? s + 0.56 : x, 1, z + 0.77, radius, radius, 0.12, 0, 0, 0.72);
      }
      if (guard) {
        for (let j = 0; j < 2; j++)
          put(2, j ? shine : c, s + 0.55, 1, 1, 1.02 * width, 0.97 * width, width, 0, 0, 0.78);
        for (let j = 0; j < 6; j++) {
          const a = (tau * j) / 6 + f;
          put(
            0,
            c,
            s + 0.49 + 0.55 * cos(a) * width,
            1 + 0.82 * sin(a) * width,
            1 - 0.67 * cos(a) * width,
            0.085 * width,
            0.18 * width,
            0.1 * width,
            a - PI / 2,
          );
        }
        if (type === -2) return;
      }
      if (type === -4 || kind === 11) {
        const mouth = type === -4 ? s + 0.56 : x;
        for (let j = 0; j < 2; j++)
          put(2, j ? c : shine, mouth, 1, 1 + z, (0.62 + j * 0.16) * width, (0.62 + j * 0.16) * width, width);
        for (let i = 0; i < 12; i++) {
          const a = (i * tau) / 12 + f * PI;
          put(
            4,
            shine,
            mouth + 0.51 * cos(a) * width,
            1 + 0.51 * sin(a) * width,
            1.02 + z,
            0.1 * width,
            0.145 * width,
            0.09 * width,
            a + PI / 2,
          );
          put(
            0,
            c,
            x + (mouth - x) * f + 0.48 * cos(a) * width,
            1 + 0.55 * sin(2 * a + f) * width,
            1.14 + z,
            0.058 * width,
            0.106 * width,
            0.058 * width,
            a,
          );
        }
      } else if (kind === 0) {
        for (let i = 0; i < size; i++) {
          const p = sat(u - i * 0.039),
            q = width * (1 - i / size);
          put(
            1,
            i < 3 ? 0xffdf55 : 0xff5c21,
            s + (x - s) * p,
            0.95 + 0.45 * sin(p * PI) + i * 0.023,
            0.92 + z * p,
            0.375 * q,
            0.245 * q,
            0.24 * q,
            cos(p * PI) * 0.32,
          );
        }
        for (let i = 0; i < 7; i++) {
          const a = i * 2.4;
          put(
            4,
            c,
            x + 0.6 * cos(a),
            0.64 + impact,
            0.59 + z + 0.45 * sin(a),
            0.163 * width,
            0.86 * width * impact,
            0.14 * width,
            -cos(a) * 0.48,
          );
        }
      } else if (kind === 1) {
        for (let i = 0; i < 7; i++) {
          const a = i * 2.4,
            h = sat(u * 2.2 - i * 0.16) * width;
          put(
            4,
            i % 2 ? c : 0xd6fbff,
            x + 0.66 * cos(a),
            h * 0.8,
            z + 0.44 + 0.64 * sin(a),
            0.19 * h,
            1.03 * h,
            0.17 * h,
            -cos(a) * 0.41,
          );
        }
      } else if (kind === 2) {
        for (let j = 0; j < (low ? 1 : 3); j++) {
          let a = s,
            b = 1.15;
          for (let i = 1; i <= 9; i++) {
            const tx = s + ((x - s) * i) / 9,
              ty = 1 + (i === 9 ? 0 : sin(f * 32 + i * 12.41 + j * 7) * 0.17 + sin(i * 4.1 + j) * 0.24);
            link(c, a, b, tx, ty, z + 0.83, 0.052 * width);
            link(0xffffef, a, b, tx, ty, z + 0.901, 0.021 * width);
            a = tx;
            b = ty;
          }
        }
      } else if (kind === 3) {
        for (let i = 0; i < size; i++) {
          const a = i * 2.4;
          const q = sat(f * 1.4 - i * 0.02);
          const r = width * (0.046 + (i % 4) * 0.047);
          put(
            1,
            i % 2 ? c : 0xb980ff,
            s + (x - s) * q + cos(a) * q * 0.54,
            0.9 + sin(PI * q) * (1 + sin(a) * 0.66),
            0.85 + z * q,
            r,
            r * 1.15,
            r,
          );
        }
        put(2, c, x, 0.12, z, 0.85 * width, 0.85 * width, 1, 0, PI / 2);
      } else if (kind === 4) {
        for (let i = 0; i < size; i++) {
          const a = i * 2.4 + f * 4,
            p = sat(u * 1.3 - i * 0.027);
          put(
            0,
            i % 3 ? 0xff3764 : 0xffb3c6,
            x + (s - x) * p,
            1 + 0.39 * sin(a),
            0.89 + 0.27 * cos(a) + z * (1 - p),
            0.085 * width,
            0.191 * width,
            0.08 * width,
            PI / 2 - 0.45 * cos(a),
          );
        }
      } else if (kind === 5) {
        for (let i = 0; i < 3; i++) {
          const p = sat(f * 1.58 - i * 0.15);
          put(
            2,
            i === 1 ? shine : c,
            s + (x - s) * p,
            1,
            z + 0.59,
            0.84 * width,
            0.84 * width,
            width,
            0,
            0,
            1.05,
          );
        }
      } else if (kind === 6 || kind === 9 || kind === 8) {
        for (let i = 0; i < (kind === 8 ? 3 : 2); i++) {
          const side = i % 2 ? 1 : -1,
            rot = (kind === 8 ? 0.84 : side * 0.82) + f * 0.75;
          const h = width * (kind === 8 ? 0.66 : 0.96);
          put(
            3,
            kind === 9 ? 0xb776ff : c,
            x + 0.28 * side + u - 0.5,
            1.22 - i * 0.25,
            1 + z,
            h,
            h * 0.49,
            h,
            rot,
            0.31,
          );
          put(
            3,
            shine,
            x + 0.28 * side + u - 0.5,
            1.22 - i * 0.25,
            1.03 + z,
            h * 0.94,
            h * 0.45,
            h * 0.45,
            rot,
            0.31,
          );
        }
      } else if (kind === 7) {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4 + u * 4;
          const p = i / 12;
          put(
            0,
            i % 2 ? 0x92e956 : c,
            X + 0.66 * cos(a),
            p * 2.25,
            0.52 + z + 0.6 * sin(a),
            0.114 * width,
            0.28 * width,
            0.05 * width,
            a,
          );
        }
      } else if (kind === 10) {
        for (let i = 0; i < 3; i++)
          put(2, i === 2 ? shine : c, X, y, 0.85 + z, 0.58 * width, 0.58 * width, width, 0, f * 6 + i);
        put(1, shine, X, y, 0.85 + z, 0.19 * width);
      } else put(1, c, X, y, z + 0.55, 0.23 * width);
      if (impact > 0) {
        const p = impact * 1.12;
        for (let j = 0; j < size; j++) {
          const a = (j * tau) / size;
          put(
            0,
            j % 3 ? c : shine,
            x + cos(a) * p,
            1 + sin(a) * p,
            z + 0.93,
            0.039 * width,
            0.204 * width,
            0.05 * width,
            a - PI / 2,
          );
        }
      }
    }
    if (f < 1) {
      if (cue.all && cue.targets === 2) {
        cast(lanes[0]?.x ?? 0.59, lanes[0]?.z ?? -0.94);
        cast(lanes[1]?.x ?? 2.34, lanes[1]?.z ?? 0.56);
      } else cast(target, depth);
      if (ult || burst)
        for (let j = 0; j < 2; j++)
          put(
            2,
            j ? shine : c,
            s,
            0.12 + j * 0.13,
            0,
            (1 + j * 0.28) * width,
            (1 + j * 0.28) * width,
            0.8,
            0,
            PI / 2,
          );
    }
    if (progress > 0.55 && cue.reply) {
      const source = lanes[cue.source ?? 0];
      const a = sat((progress - 0.55) / 0.39),
        q = Math.sin(a * PI);
      const shade = [0x9bee53, 0x81eaff, 0xff6532, 0xffc456, 0xce7bff, 0xff569a][
        enemy === 60 ? 5 : enemy < 36 ? Math.floor(enemy / 6) : Math.floor((enemy - 36) / 4)
      ];
      for (let i = 0; i < 5; i++) {
        const b = sat(a * 1.33 - 0.068 * i),
          h = q * (0.19 - 0.027 * i);
        put(
          enemy % 3 === 1 ? 1 : 0,
          i ? shade : shine,
          (source?.x ?? target) * (1 - b) + s * b,
          0.96 + 0.53 * sin(b * PI),
          (source?.z ?? depth) * (1 - b) + 0.79,
          h,
          h * 1.71,
          h,
          1.29 + b,
        );
      }
    }
    for (const mesh of pool)
      if (mesh.count) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor!.needsUpdate = true;
      }
  }
  return { render, root };
}

// An etched summoning circle. Its angular repetition and colour follow the active path.
export function sigil(parent: T.Group, path: number, tint: string, battle: boolean) {
  const seal = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: {
        tone9: { value: new T.Color(tint) },
        rune9: { value: new T.Vector3(-1, -1, -1) },
        clock9: { value: 0 },
        power9: { value: 0 },
        fold9: { value: [8, 6, 3, 5, 4, 8, 3, 7, 5, 4, 6, 9][path] },
      },
      vertexShader: `varying vec2 local9;void main(){local9=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 local9;uniform vec3 tone9;uniform float clock9,fold9,power9;
 uniform vec3 rune9;
 float runeLine(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  float k=clamp(dot(p-a,v)/max(dot(v,v),0.0001),0.,1.);
  return 1.-smoothstep(.011,.027,length(p-a-k*v));
 }
 vec2 node9(float i){
   float a=i*1.0471975512;
   return .61*vec2(sin(a),cos(a));
 }
 float stroke(float d,float w){return 1.-smoothstep(w,w+.009,abs(d));}
 void main(){
 float r=length(local9),a=atan(local9.y,local9.x)+.18*clock9;
 float p=6.2831853/fold9;
 float band=r*cos(mod(a,p)-p*.5);
 float mark=abs(r-.84)+abs(sin((a-.34*clock9)*fold9*.5))*.18;
 float lines=stroke(r-.918,.005)+stroke(r-.759,.003)+stroke(band-.58,.006)
 +stroke(r*cos(mod(a+p*.5,p)-p*.5)-.58,.004)+stroke(mark-.056,.004);
 if(rune9.x>=0.){
   vec2 u=node9(rune9.x),v=node9(rune9.y),w=node9(rune9.z);
   lines+=stroke(length(local9-u)-.11,.016)+runeLine(local9,u,vec2(0.));
   if(rune9.y>=0.)lines+=stroke(length(local9-v)-.15,.012)+runeLine(local9,u,v);
   if(rune9.z>=0.)lines+=stroke(length(local9-w)-.19,.01)+runeLine(local9,v,w)+runeLine(local9,w,u);
 }
 float glow=exp(-25.*abs(r-.83))*.34;
 float ticks=step(.93,cos(a*fold9*8.))*stroke(r-.948,.012);
 gl_FragColor=vec4(mix(tone9,vec3(1.),.26),min(1.,glow+ticks+lines)*(.66+power9*.34));
 #include <colorspace_fragment>
 }`,
    }),
  );
  seal.rotation.x = -PI / 2;
  seal.position.set(battle ? -1.43 : 0, 0.045, 0);
  parent.add(seal);
  return (t: number, power: number, enabled: boolean, code = "", x = battle ? -1.43 : 0) => {
    seal.position.x = x;
    const uniforms = seal.material.uniforms;
    uniforms.rune9.value.set(Number(code[0] ?? -1), Number(code[1] ?? -1), Number(code[2] ?? -1));
    seal.visible = enabled;
    seal.scale.setScalar((battle ? 1.21 : 1.92) * (1 + power * (code.length === 3 ? 0.44 : 0.14)));
    seal.position.y = 0.045 + (code.length === 3 ? power * 0.34 : 0);
    seal.material.uniforms.clock9.value = t;
    seal.material.uniforms.power9.value = power;
  };
}

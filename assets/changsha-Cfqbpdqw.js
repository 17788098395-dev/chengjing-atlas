const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/three-vendor-DY0bgGWj.js",
      "assets/rolldown-runtime-XKyaHtl9.js",
    ]),
) => i.map((i) => d[i]);
import {
  B as e,
  C as t,
  E as n,
  H as r,
  O as i,
  R as a,
  S as o,
  T as s,
  t as c,
} from "./index-B4hg1884.js";
import {
  a as l,
  c as u,
  n as d,
  o as f,
  r as p,
  s as m,
  t as h,
} from "./materials-XGWtRqu5.js";
import { n as g, t as _ } from "./roof-C8oXb6Q0.js";
import { t as v } from "./mao-statue-CH7LMH1n.js";
import { n as y, r as b, t as x } from "./osm-Dp4eb1iV.js";
import {
  $ as S,
  D as C,
  I as w,
  L as T,
  S as E,
  U as D,
  X as O,
  b as ee,
  et as te,
  i as k,
  k as A,
  p as j,
  tt as ne,
  u as re,
  y as M,
  z as N,
} from "./three-vendor-DY0bgGWj.js";
import {
  a as ie,
  c as ae,
  i as P,
  l as oe,
  r as se,
} from "./parts-CgHfPf_A.js";
var ce = `/mao.glb`,
  le = 0,
  ue = null;
function de() {
  return (ue || (ue = fe()), ue);
}
async function fe() {
  if (typeof location > `u` || !new URLSearchParams(location.search).has(`glb`))
    return null;
  try {
    let { GLTFLoader: e } = await c(
        async () => {
          let { GLTFLoader: e } = await import(
            `./three-vendor-DY0bgGWj.js`
          ).then((e) => e.n);
          return { GLTFLoader: e };
        },
        __vite__mapDeps([0, 1]),
      ),
      t = await fetch(ce);
    if (!t.ok) throw Error(`HTTP ${t.status} loading ${ce}`);
    let n = await t.arrayBuffer(),
      r = await new Promise((t, r) => new e().parse(n, ``, t, r)),
      i = r.scene || r.scenes?.[0];
    if (!i) throw Error(`GLB 无 scene`);
    let a = new A();
    return (
      a.add(i),
      (i.rotation.y = le),
      i.traverse((e) => {
        if (!e.isMesh) return;
        let t = Array.isArray(e.material) ? e.material : [e.material];
        for (let e of t)
          e &&
            (e.color &&
              0.299 * e.color.r + 0.587 * e.color.g + 0.114 * e.color.b <
                0.34 &&
              e.color.setHex(12431510),
            (e.roughness = 0.9),
            (e.metalness = 0),
            (e.needsUpdate = !0));
        ((e.castShadow = !0), (e.receiveShadow = !0));
      }),
      (a.userData.maoGltf = !0),
      console.info(`[mao] GLB 雕像加载成功`, ce),
      a
    );
  } catch (e) {
    return (
      console.warn(`[mao] GLB 雕像加载失败，将回退程序化版本：`, e),
      null
    );
  }
}
var F = Math.PI * 2;
function I(e) {
  return function () {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
var pe = null,
  L = null,
  R = [];
function me() {
  if (L) return L;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.56)`),
    n.addColorStop(0.45, `rgba(0,0,0,0.33)`),
    n.addColorStop(0.78, `rgba(0,0,0,0.11)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (pe = new j(e)),
    (pe.colorSpace = O),
    (L = new T({
      map: pe,
      transparent: !0,
      opacity: 0.9,
      depthWrite: !1,
      side: 2,
    })),
    L
  );
}
function z(e, t, n, r, i = 0.03, a = 0) {
  R.push([e, t, n, r, i, a]);
}
function B() {
  if (!R.length) return null;
  let e = [];
  for (let [t, n, r, i, a, o] of R) {
    let s = new D(t, n);
    (s.rotateX(-Math.PI / 2),
      o && s.rotateY(o),
      s.translate(r, a, i),
      e.push(s));
  }
  let t = new w(k(e, !1), me());
  return ((t.renderOrder = 1), (R.length = 0), t);
}
function he({
  w: e,
  d: t,
  h: n = 0,
  color: r = 4868678,
  overhang: i = null,
  rows: a = 10,
  cols: o = null,
  finial: s = !1,
  finialH: c = 0,
  topW: l = 0,
  topD: u = 0,
  curve: d = 0.34,
}) {
  let f = i ?? Math.max(1, e * 0.06),
    p = e / 2 + f;
  return g({
    w: e,
    d: t,
    overhang: f,
    h: Math.max(n, p * 0.5),
    topW: l,
    topD: u,
    color: r,
    curve: d,
    rows: a,
    cols: o || Math.max(8, Math.round(e * 0.8)),
    finial: s,
    finialH: c || 0,
  });
}
function V(n = 0, r = 3, a = 0, o = 0.7) {
  let s = new A();
  (s.add(i(0.012 * o, 0.012 * o, 0.5 * o, t.woodDark, 0, 0.25 * o, 0, 4)),
    s.add(i(0.15 * o, 0.19 * o, 0.08 * o, t.woodDark, 0, 0, 0, 8)));
  let c = e(0.28 * o, t.lantern, 0, -0.3 * o, 0, 8);
  return (
    (c.scale.y = 1.25),
    s.add(c),
    s.add(i(0.04 * o, 0.06 * o, 0.16 * o, t.gold, 0, -0.62 * o, 0, 6)),
    s.position.set(n, r, a),
    s
  );
}
function ge(e, r, i, a, o = 6, s = 5, c = 0.7) {
  let l = new A();
  for (let t = 0; t < o; t++) {
    let n = (t + 0.5) / o;
    l.add(
      V(e + (i - e) * n, s - Math.sin(n * Math.PI) * 0.5, r + (a - r) * n, c),
    );
  }
  let u = n(
    Math.hypot(i - e, a - r),
    0.04,
    0.04,
    t.woodDark,
    (e + i) / 2,
    s + 0.32,
    (r + a) / 2,
  );
  return ((u.rotation.y = Math.atan2(-(a - r), i - e)), l.add(u), l);
}
function H(e = 0, r = 0, i = 0) {
  let a = new A(),
    o = p(`wood`, { color: 9067066, roughness: 0.9, repeat: 1 });
  (a.add(n(1.8, 0.1, 0.52, o, 0, 0.45, 0)),
    a.add(n(1.8, 0.5, 0.1, o, 0, 0.72, -0.21)));
  for (let e of [-1, 1])
    a.add(n(0.1, 0.45, 0.5, t.woodDark, e * 0.78, 0.22, 0));
  return (a.position.set(e, 0, r), (a.rotation.y = i), a);
}
function U(e, n, r = 4) {
  let a = new A();
  return (
    a.add(i(0.09, 0.11, r, t.woodDark, 0, r / 2, 0, 6)),
    a.add(V(0, r - 0.1, 0.32, 0.8)),
    a.position.set(e, 0, n),
    a
  );
}
function _e({
  d: e,
  h0: t,
  steps: r = 3,
  stepH: i = 0.85,
  thick: a = 0.4,
  mat: o = null,
}) {
  let s = new A(),
    c = o || p(`plaster`, { color: 15260094, roughness: 0.93, repeat: 2 }),
    l = p(`tile`, { color: 5591628, roughness: 0.9, repeat: 2 }),
    u = r * 2 + 1,
    d = e / u;
  for (let o = 0; o < u; o++) {
    let u = Math.abs(o - r),
      f = t + (r - u) * i * 0.55 + (u === 0 ? i * 0.6 : 0),
      p = -e / 2 + d * (o + 0.5);
    (s.add(n(a, f, d, c, 0, f / 2, p)),
      s.add(n(a + 0.22, 0.16, d * 0.96, l, 0, f + 0.08, p)));
  }
  return s;
}
var ve = new N({
  color: 2761504,
  emissive: 16764810,
  emissiveIntensity: 1.2,
  roughness: 0.6,
  side: 2,
});
function ye(e) {
  let t = d(e);
  return (
    t.traverse((e) => {
      e.isMesh && e.material && e.material.emissive && (e.material = ve);
    }),
    t
  );
}
var be = new Map();
function xe({
  text: e,
  w: t,
  h: n,
  bg: r = 2365970,
  fg: i = 15255673,
  depth: a = 0.1,
}) {
  let o = [e, r, i, t.toFixed(2), n.toFixed(2)].join(`|`),
    s = be.get(o);
  if (!s) {
    let a = Math.max(64, Math.round(t * 72)),
      c = Math.max(32, Math.round(n * 72)),
      l = document.createElement(`canvas`);
    ((l.width = a), (l.height = c));
    let u = l.getContext(`2d`),
      d = (e) => `#` + e.toString(16).padStart(6, `0`);
    ((u.fillStyle = d(r)),
      u.fillRect(0, 0, a, c),
      (u.strokeStyle = d(i)),
      (u.lineWidth = Math.max(2, c * 0.05)),
      u.strokeRect(
        u.lineWidth,
        u.lineWidth,
        a - u.lineWidth * 2,
        c - u.lineWidth * 2,
      ),
      (u.fillStyle = d(i)),
      (u.font = `bold ${Math.round(c * 0.52)}px "Microsoft YaHei","PingFang SC",sans-serif`),
      (u.textAlign = `center`),
      (u.textBaseline = `middle`),
      u.fillText(e, a / 2, c * 0.54));
    let f = new j(l);
    ((f.colorSpace = O),
      (s = new N({ map: f, roughness: 0.86, metalness: 0 })),
      be.set(o, s));
  }
  return new w(new re(t, n, a), s);
}
var W = [
  `糖油粑粑`,
  `臭豆腐`,
  `口味虾`,
  `糖画`,
  `湘绣`,
  `茶颜悦色`,
  `黑色经典`,
  `杨裕兴`,
  `火宫殿`,
  `剁椒鱼头`,
  `糖油坨坨`,
  `长沙米粉`,
  `德园包子`,
  `双燕楼`,
  `老长沙`,
  `太平街`,
];
function Se({ side: e, z: r, w: i, h: a, d: o, seed: s }) {
  let c = new A(),
    l = I(s * 131 + 7),
    u = p(`plaster`, {
      color: [15325886, 14864562, 15524040][s % 3],
      roughness: 0.92,
      repeat: 2,
    }),
    d = p(`wood`, { color: 9067066, roughness: 0.85, repeat: 1 }),
    f = p(`brick`, { color: 13285530, roughness: 0.95, repeat: 3 });
  (c.add(
    n(
      i + 0.5,
      0.42,
      o + 0.5,
      p(`stone`, { color: 11708308, roughness: 0.95, repeat: 2 }),
      0,
      0.21,
      0,
    ),
  ),
    c.add(n(i, a, o, u, 0, a / 2, 0)),
    c.add(n(i + 0.06, 0.9, o + 0.06, f, 0, 0.45, 0)));
  for (let e of [-1, 1])
    (c.add(
      n(
        0.34,
        a - 0.2,
        0.34,
        d,
        e * (i / 2 - 0.12),
        (a - 0.2) / 2 + 0.42,
        o / 2 - 0.06,
      ),
    ),
      c.add(
        n(
          0.3,
          a - 0.2,
          0.3,
          d,
          e * (i / 2 - 0.12),
          (a - 0.2) / 2 + 0.42,
          -o / 2 + 0.06,
        ),
      ));
  for (let e of [-i * 0.3, 0, i * 0.3])
    c.add(
      h({ width: i * 0.24, tiers: 1 })
        .translateX(e)
        .translateY(a - 0.52)
        .translateZ(o / 2 - 0.18),
    );
  let m = g({
    w: i + 0.4,
    d: o + 0.4,
    h: 1.7,
    overhang: 0.85,
    color: 5657417,
    curve: 0.34,
    rows: 5,
    cols: Math.max(8, Math.round(i)),
  });
  ((m.position.y = a), c.add(m));
  for (let e of [-1, 1]) {
    let t = _e({ d: o + 0.6, h0: a + 0.4, steps: 3, stepH: 0.7, thick: 0.4 });
    (t.position.set(e * (i / 2 + 0.05), 0, 0), c.add(t));
  }
  c.add(n(i * 0.98, 0.36, 1.3, d, 0, a - 0.55, o / 2 - 0.55));
  let _ = n(
    i * 0.86,
    0.1,
    1.7,
    p(`wood`, { color: 8016950, roughness: 0.9, repeat: 2 }),
    0,
    a - 1.7,
    o / 2 + 0.55,
  );
  ((_.rotation.x = 0.14), c.add(_));
  let v = i * 0.34;
  for (let e of [-1, 1]) {
    let t = ye({ w: v, h: Math.min(1.8, a * 0.4), cols: 4, rows: 3 });
    (t.position.set(i * 0.28 * e, a * 0.52, o / 2 + 0.05), c.add(t));
  }
  let y = n(
    Math.min(1.8, i * 0.24),
    Math.min(2.5, a * 0.62),
    0.14,
    p(`wood`, { color: 8010278, roughness: 0.85, repeat: 1 }),
    0,
    Math.min(2.5, a * 0.62) / 2,
    o / 2 + 0.05,
  );
  c.add(y);
  let b = xe({
    text: W[s % W.length],
    w: Math.min(3.2, i * 0.5),
    h: 0.68,
    bg: 2365970,
    fg: 15255673,
  });
  (b.position.set(0, a - 1.02, o / 2 + 0.14), c.add(b));
  let x = xe({
    text: W[(s + 5) % W.length].slice(0, 1),
    w: 0.55,
    h: 1.7,
    bg: 9321259,
    fg: 15785128,
    depth: 0.06,
  });
  (x.position.set(i * 0.42, a - 1.6, o / 2 + 0.72),
    c.add(x),
    c.add(n(0.06, 0.06, 0.8, t.woodDark, i * 0.42, a - 0.75, o / 2 + 0.4)));
  for (let e of [-1, 1]) c.add(V(e * i * 0.42, a - 1.15, o / 2 + 0.62, 0.72));
  return (
    l() > 0.5 && c.add(n(0.7, 0.5, 0.5, f, -i * 0.3, 0.25, o / 2 + 0.7)),
    (c.rotation.y = e > 0 ? -Math.PI / 2 : Math.PI / 2),
    c.position.set(e * (3.5 + o / 2), 0, r),
    c
  );
}
function Ce() {
  let e = new A();
  e.add(
    se({
      pts: [
        [-16, -20],
        [16, -20],
        [16, 20],
        [-16, 20],
        [-16, -20],
      ],
      h: 3.2,
      thick: 0.5,
    }),
  );
  let t = new w(
    new D(30, 38),
    p(`stone`, { color: 11774616, roughness: 0.95, repeat: 8 }),
  );
  ((t.rotation.x = -Math.PI / 2),
    (t.position.y = 0.06),
    (t.receiveShadow = !0),
    e.add(t));
  let r = new A();
  (r.add(
    n(
      9,
      0.9,
      6,
      p(`stone`, { color: 12366496, roughness: 0.95, repeat: 3 }),
      0,
      0.45,
      0,
    ),
  ),
    r.add(
      n(
        8.4,
        4.2,
        5,
        p(`plaster`, { color: 15260094, roughness: 0.92, repeat: 2 }),
        0,
        2.6,
        0,
      ),
    ));
  let a = he({ w: 9.6, d: 6.4, h: 1.9, color: 5591628, rows: 6, cols: 12 });
  ((a.position.y = 4.8), r.add(a));
  let o = l({ text: `贾谊故居`, w: 3.4, h: 0.95, bg: 2042404, fg: 14201946 });
  (o.position.set(0, 3.9, 2.56), r.add(o));
  for (let e of [-1, 1])
    r.add(
      i(
        0.16,
        0.18,
        4.2,
        p(`wood`, { color: 9321259, roughness: 0.85, repeat: 1 }),
        e * 3.9,
        2.6,
        2.4,
        8,
      ),
    );
  (r.position.set(0, 0, 19.5), e.add(r));
  let s = new A();
  (s.add(
    n(
      13,
      1.1,
      9,
      p(`stone`, { color: 12366496, roughness: 0.95, repeat: 3 }),
      0,
      0.55,
      0,
    ),
  ),
    s.add(m({ w: 3.4, steps: 4, rise: 0.27, tread: 0.32 }).translateZ(5.4)),
    s.add(
      n(
        11.6,
        4.6,
        7.6,
        p(`plaster`, { color: 15128248, roughness: 0.92, repeat: 2 }),
        0,
        3.4,
        0,
      ),
    ));
  for (let e = 0; e <= 4; e++) {
    let t = -5.2 + e * 2.6;
    for (let e of [3.6, -3.6])
      s.add(
        i(
          0.2,
          0.22,
          4.8,
          p(`wood`, { color: 9321259, roughness: 0.82, repeat: 1 }),
          t,
          3.5,
          e,
          8,
        ),
      );
  }
  for (let e of [-1, 1]) {
    let t = ye({ w: 3.2, h: 1.8, cols: 5, rows: 3 });
    (t.position.set(e * 3, 3.7, 3.85), s.add(t));
  }
  let c = he({ w: 12.6, d: 8.6, h: 2.6, color: 5591628, rows: 6, cols: 14 });
  return (
    (c.position.y = 1.1 + 4.6 + 0.6),
    s.add(c),
    s.position.set(0, 0, -6),
    e.add(s),
    e.add(
      i(
        1.1,
        1.1,
        0.7,
        p(`stone`, { color: 10129796, roughness: 0.95, repeat: 1 }),
        6,
        0.35,
        6,
        12,
      ),
    ),
    e.add(P({ x: -11, z: 12, h: 8, seed: 3 })),
    e.add(P({ x: 11, z: 12, h: 7.5, seed: 5 })),
    e.add(P({ x: -10, z: -14, h: 9, seed: 7 })),
    e.position.set(-38, 0, -62),
    (e.rotation.y = Math.PI / 2),
    e
  );
}
function we(e) {
  let t = new A();
  if ((t.add(ae({ w: 460, d: 500, color: 11971995 })), e)) {
    let n = x(e, { radiusMeters: 170, y: 0.02 });
    t.add(n.group);
    let r = n.buildings.filter((e) => {
      if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
      let t = b(e.poly);
      return Math.hypot(t[0], t[1]) > 58 && (e.height || 0) <= 72;
    });
    t.add(y(r, { style: `ancient`, detail: `far`, heightScale: 0.62 }));
  }
  let r = a(7, 375, { color: 10130309, cell: 0.52 });
  (r.position.set(0, 0.05, 0),
    t.add(r),
    t.add(
      n(
        0.5,
        0.06,
        375,
        p(`stone`, { color: 8551537, roughness: 0.9, repeat: 1 }),
        0,
        0.09,
        0,
      ),
    ));
  for (let e of [-1, 1])
    t.add(
      n(
        0.42,
        0.18,
        375,
        p(`stone`, { color: 9406584, roughness: 0.94, repeat: 2 }),
        e * 3.42,
        0.09,
        0,
      ),
    );
  let o = I(20241124);
  for (let e of [1, -1])
    for (let n = 0; n < 42; n++) {
      let r = -184.5 + n * 9;
      if (e < 0 && r > -79 && r < -45) continue;
      let i = 6.8 + o() * 1.8,
        a = n % 5 == 0,
        s = 4.2 + o() * 1.2 + (a ? 1.4 : 0),
        c = 9 + o() * 2.5,
        l = Math.min(s, 6);
      (t.add(
        Se({ side: e, z: r, w: i, h: l, d: c, seed: n * 3 + (e > 0 ? 1 : 2) }),
      ),
        z(i + 2.2, c + 2, e * (3.5 + c / 2), r, 0.035));
    }
  for (let e = -180; e <= 180; e += 26) t.add(ge(-3.4, e, 3.4, e, 5, 5.4, 0.7));
  for (let e = -180; e <= 180; e += 24)
    (t.add(
      ie({
        x: -2.6,
        z: e + 2,
        ry: Math.PI / 2,
        seed: Math.abs(Math.round(e)) + 1,
      }),
    ),
      t.add(
        ie({
          x: 2.6,
          z: e - 3,
          ry: -Math.PI / 2,
          seed: Math.abs(Math.round(e / 2)) + 2,
        }),
      ));
  let s = Ce();
  ((s.rotation.y = Math.PI / 2),
    s.position.set(-26, 0, -62),
    t.add(s),
    z(34, 22, -26, -62, 0.03));
  for (let [e, r] of [
    [187, Math.PI],
    [-187, 0],
  ]) {
    let a = new A();
    for (let e of [-4.2, 4.2])
      a.add(
        i(
          0.3,
          0.36,
          7,
          p(`wood`, { color: 9321259, roughness: 0.85, repeat: 1 }),
          e,
          3.5,
          0,
          10,
        ),
      );
    a.add(
      n(
        10.4,
        0.6,
        0.9,
        p(`wood`, { color: 3104602, roughness: 0.8, repeat: 2 }),
        0,
        6.8,
        0,
      ),
    );
    let o = g({
      w: 11.6,
      d: 3.6,
      h: 1.3,
      overhang: 0.9,
      color: 5591628,
      curve: 0.42,
      rows: 5,
      cols: 18,
    });
    ((o.position.y = 7.2), a.add(o));
    let s = l({ text: `太 平 街`, w: 4, h: 1.15, bg: 1906450, fg: 14729328 });
    (s.position.set(0, 5.8, 0.5),
      a.add(s),
      a.position.set(0, 0, e),
      (a.rotation.y = r),
      t.add(a));
  }
  for (let e = -186; e <= 186; e += 30)
    (t.add(P({ x: -16.5, z: e, h: 7.2, seed: Math.abs(e) + 1 })),
      t.add(P({ x: 16.5, z: e + 14, h: 6.8, seed: Math.abs(e) + 4 })));
  (t.add(oe({ x: -5.2, z: 190, ry: 0.4, s: 1.2 })),
    t.add(oe({ x: 5.2, z: 190, ry: -0.4, s: 1.2 })));
  for (let e = -170; e <= 170; e += 40)
    (t.add(H(-2.7, e, Math.PI / 2)),
      t.add(H(2.7, e + 20, -Math.PI / 2)),
      t.add(U(-3, e + 10, 4.2)),
      t.add(U(3, e + 30, 4.2)));
  t.userData.focus = [0, 0, 0];
  let c = B();
  return (c && t.add(c), t);
}
async function Te(e) {
  let o = new A(),
    c = new w(new D(1800, 1800), t.water);
  ((c.rotation.x = -Math.PI / 2),
    (c.position.y = 0),
    (c.receiveShadow = !0),
    o.add(c));
  let u = new w(
    new D(1800, 1800),
    p(`plaster`, { color: 5203312, roughness: 1, repeat: 40 }),
  );
  ((u.rotation.x = -Math.PI / 2),
    (u.position.y = -0.4),
    (u.receiveShadow = !0),
    o.add(u));
  let d = 0.2;
  {
    let e = new S();
    for (let t = 0; t <= 48; t++) {
      let n = (t / 48) * F,
        r = Math.sin(n) * 280,
        i = 62 - 22 * ((r + 280) / 560) ** 1.2,
        a = Math.cos(n) * i;
      t === 0 ? e.moveTo(a, r) : e.lineTo(a, r);
    }
    e.closePath();
    let t = new C(e, { depth: 1.9, bevelEnabled: !1, curveSegments: 48 }),
      n = new w(
        t,
        p(`plaster`, { color: 9666911, roughness: 0.98, repeat: 12 }),
      );
    ((n.rotation.x = -Math.PI / 2),
      (n.position.y = -1.7),
      (n.receiveShadow = !0),
      o.add(n));
    for (let [e, t, n] of [
      [3.4, 1.05, 8221008],
      [7.2, 2.35, 9076060],
    ]) {
      let r = new S();
      for (let t = 0; t <= 48; t++) {
        let n = (t / 48) * F,
          i = Math.sin(n) * (280 + e),
          a = 62 - 22 * ((i + 280) / 560) ** 1.2 + e,
          o = Math.cos(n) * a;
        t === 0 ? r.moveTo(o, i) : r.lineTo(o, i);
      }
      r.closePath();
      let i = t + 0.12,
        a = new C(r, { depth: i, bevelEnabled: !1, curveSegments: 48 }),
        s = new w(a, p(`plaster`, { color: n, roughness: 0.98, repeat: 16 }));
      ((s.rotation.x = -Math.PI / 2),
        (s.position.y = d - i),
        (s.receiveShadow = !0),
        o.add(s));
    }
  }
  {
    let e = new S();
    for (let t = 0; t <= 48; t++) {
      let n = (t / 48) * F,
        r = Math.sin(n) * 273,
        i = 56 - 20 * ((r + 273) / 546) ** 1.2,
        a = Math.cos(n) * i;
      t === 0 ? e.moveTo(a, r) : e.lineTo(a, r);
    }
    e.closePath();
    let t = new w(
      new te(e, 48),
      p(`plaster`, { color: 9285731, roughness: 0.95, repeat: 30 }),
    );
    ((t.rotation.x = -Math.PI / 2),
      (t.position.y = 0.22),
      (t.receiveShadow = !0),
      o.add(t));
  }
  for (let e of [-16, 16]) {
    let t = a(5, 520, { color: 12892060, cell: 0.62 });
    (t.position.set(e, 0.25, 0), o.add(t));
  }
  let m = -200,
    h = a(64, 42, { color: 13352868, cell: 0.82 });
  (h.position.set(16, 0.26, -216), (h.rotation.y = -Math.PI / 4), o.add(h));
  {
    let e = -246,
      r = p(`wood`, { color: 8014383, roughness: 0.7, repeat: 2 }),
      a = t.roofGrey;
    for (let t = 0; t < 6; t++) {
      let n = (t / 6) * F;
      o.add(
        i(0.22, 0.26, 3.6, r, Math.cos(n) * 2.7, 2, e + Math.sin(n) * 2.7, 8),
      );
    }
    o.add(
      i(
        4.6,
        4.9,
        0.6,
        p(`stone`, { color: 13155752, repeat: 4 }),
        0,
        0.5,
        e,
        24,
      ),
    );
    for (let [t, n, r] of [
      [3.9000000000000004, 3.6, 1.6],
      [5.1000000000000005, 2.6, 1.8],
    ]) {
      let i = new w(new ee(n, r, 6), a);
      (i.position.set(0, t + r / 2, e), (i.castShadow = !0), o.add(i));
    }
    o.add(
      n(
        1.6,
        0.8,
        0.3,
        p(`stone`, { color: 9058858 }),
        0,
        4.6000000000000005,
        -248.9,
      ),
    );
    let s = -265;
    o.add(
      i(
        9,
        9.4,
        0.45,
        p(`stone`, { color: 13155752, repeat: 4 }),
        0,
        0.42000000000000004,
        s,
        40,
      ),
    );
    for (let e = 0; e < 16; e++) {
      let t = (e / 16) * F;
      o.add(
        n(
          0.16,
          0.9,
          0.16,
          p(`stone`, { color: 12563357 }),
          Math.cos(t) * 8.6,
          1.1,
          s + Math.sin(t) * 8.6,
        ),
      );
    }
  }
  for (let e of [-120, 60, 220]) {
    let t = a(44, 4, { color: 12892060, cell: 0.62 });
    (t.position.set(0, 0.25, e), o.add(t));
  }
  {
    let e = (await de()) || (await v());
    (e.position.set(0, d, m), (e.rotation.y = -Math.PI * 0.25), o.add(e));
    let t = new E(16767408, 1.25);
    (t.position.set(430, 380, -540),
      t.target.position.set(0, 15.2, m),
      (t.castShadow = !1),
      o.add(t, t.target));
    let n = new E(16758904, 0.85);
    (n.position.set(-380, 280, 60),
      n.target.position.set(0, 18.2, m),
      o.add(n, n.target));
    let r = new E(16758904, 0.3);
    (r.position.set(120, -29.8, -420),
      r.target.position.set(0, 12.2, m),
      o.add(r, r.target));
  }
  z(40, 40, 0, m, 0.245);
  let g = I(77);
  function _(e, t, n, r, a) {
    let o = new A(),
      s = (() => {
        let e = r * 9301 + 49297;
        return () => ((e = (e * 9301 + 49297) % 233280), e / 233280);
      })(),
      c = p(`wood`, { color: 7031344, roughness: 0.95, repeat: 1 }),
      l = n * 0.52;
    o.add(i(0.16, 0.3, l, c, 0, l / 2, 0, 9));
    for (let e of [-1, 1]) {
      let t = i(0.08, 0.17, n * 0.3, c, 0, 0, 0, 7);
      (t.position.set(e * n * 0.1, l * 0.86, 0),
        (t.rotation.z = e * 0.52),
        o.add(t));
    }
    let u = p(`plaster`, {
        color: a ? 13081156 : r % 2 ? 7309900 : 6257989,
        roughness: 0.92,
        repeat: 1,
      }),
      f = [
        [0, n * 0.62, 0, n * 0.34],
        [-n * 0.2, n * 0.55, n * 0.1, n * 0.26],
        [n * 0.21, n * 0.57, -n * 0.09, n * 0.25],
        [0.02, n * 0.78, n * 0.06, n * 0.24],
        [-n * 0.06, n * 0.44, -n * 0.14, n * 0.22],
      ];
    for (let [e, t, r, i] of f) {
      let a = new w(new ne(i, 12, 9), u);
      (a.position.set(
        e + (s() - 0.5) * n * 0.05,
        t,
        r + (s() - 0.5) * n * 0.05,
      ),
        a.scale.set(1, 0.82 + s() * 0.18, 1),
        (a.castShadow = !0),
        o.add(a));
    }
    return (o.position.set(e, d, t), (o.rotation.y = s() * Math.PI * 2), o);
  }
  for (let e = -250; e <= 250; e += 10)
    for (let t of [-24, 24])
      (e < -186 && e > -260 && Math.abs(t) < 42) ||
        (Math.hypot(t, e) > 1 && Math.abs(e) < 30 && Math.abs(t) < 30) ||
        o.add(
          _(
            t + (g() * 2 - 1) * 2,
            e + (g() * 2 - 1) * 3,
            8 + g() * 4,
            Math.abs(Math.round(e)) + (t > 0 ? 1 : 2),
            g() > 0.45,
          ),
        );
  for (let e = 0; e < 18; e++) {
    let t = (e / 18) * F,
      n = Math.sign(Math.sin(t)) * (150 + g() * 110),
      r = Math.cos(t) * (30 + g() * 12);
    Math.abs(r) < 47 &&
      Math.abs(n) < 275 &&
      o.add(_(r, n, 7 + g() * 4, e + 3, g() > 0.5));
  }
  for (let e of [
    [-120, -40],
    [-30, 40],
    [50, 130],
  ])
    for (let t of [-44, 44]) {
      let n = e[1] - e[0],
        r = f({ len: n, h: 1, posts: Math.round(n / 1.6) });
      (r.position.set(t, d, (e[0] + e[1]) / 2),
        (r.rotation.y = Math.PI / 2),
        o.add(r));
    }
  for (let e = -220; e <= 220; e += 44)
    ((e > -270 && e < -170) ||
      (o.add(H(-20, e, Math.PI / 2)), o.add(H(20, e + 22, -Math.PI / 2))),
      o.add(U(-19, e + 12, 4)),
      o.add(U(19, e + 34, 4)));
  let b = new A();
  b.add(
    n(
      9,
      1.2,
      5,
      p(`stone`, { color: 11708570, roughness: 0.95, repeat: 3 }),
      0,
      0.6,
      0,
    ),
  );
  let T = n(
    4.6,
    6.2,
    1.4,
    p(`stone`, { color: 12629668, roughness: 0.9, repeat: 2 }),
    0,
    4.3,
    0,
  );
  b.add(T);
  let O = l({ text: `橘 子 洲`, w: 3.4, h: 1.9, bg: 8007458, fg: 16180164 });
  (O.position.set(0, 4.6, 0.75),
    b.add(O),
    b.position.set(0, d, 258),
    (b.rotation.y = 0),
    o.add(b),
    z(12, 8, 0, 258, 0.24000000000000002));
  for (let [e, t, n] of [
    [-78, 60, 0.4],
    [86, -40, -0.5],
    [-92, -150, 0.2],
  ]) {
    let r = s({ x: e, z: t, s: 1.2 });
    ((r.position.y = 0.05), (r.rotation.y = n), o.add(r));
  }
  if (e) {
    let t = Ee(e, 50),
      n = x(t, { radiusMeters: 175, y: -0.6 }),
      i = new A();
    (i.add(n.group),
      i.add(
        y(n.buildings, { style: `modern`, detail: `far`, heightScale: 0.75 }),
      ),
      i.position.set(58, 0.16, 0),
      o.add(i));
    let a = new w(
      new D(280, 900),
      p(`plaster`, { color: 11116689, roughness: 1, repeat: 30 }),
    );
    ((a.rotation.x = -Math.PI / 2),
      a.position.set(240, 0.14, 0),
      (a.receiveShadow = !0),
      o.add(a));
    let s = p(`stone`, {
      color: 9146776,
      roughness: 0.8,
      metalness: 0.06,
      repeat: 8,
    });
    for (let [e, t, n, i] of [
      [150, -90, 120, 14],
      [168, 40, 96, 13],
      [142, 130, 78, 12],
      [196, -30, 64, 12],
      [210, 90, 88, 14],
    ])
      o.add(
        r({ w: i, d: i, h: n, crown: !0, glass: s })
          .translateX(e)
          .translateZ(t),
      );
  }
  let k = new w(
    new D(360, 900),
    p(`plaster`, { color: 9412202, roughness: 1, repeat: 20 }),
  );
  ((k.rotation.x = -Math.PI / 2),
    k.position.set(-260, 0.12, 0),
    (k.receiveShadow = !0),
    o.add(k));
  for (let e = 0; e < 3; e++) {
    let t = new w(
      new ne(46 + e * 14, 12, 8),
      p(`plaster`, {
        color: e % 2 ? 7637338 : 8493162,
        roughness: 1,
        repeat: 1,
      }),
    );
    (t.scale.set(1.5, 0.42, 1.5),
      t.position.set(-190 - e * 70, 0.1, -150 + e * 150),
      (t.castShadow = !0),
      o.add(t));
  }
  o.userData.focus = [0, 15, 0];
  let j = B();
  return (j && o.add(j), o);
}
function Ee(e, t) {
  if (!e || !Array.isArray(e.elements)) return e;
  let n = e.center || [0, 0],
    r = n[0],
    i = n[1],
    a = Math.cos((r * Math.PI) / 180);
  return {
    center: n,
    elements: e.elements.filter((e) => {
      if (!e || !Array.isArray(e.geometry) || e.geometry.length < 2) return !1;
      let n = 0,
        r = 0;
      for (let t of e.geometry)
        t && Number.isFinite(t.lat) && ((n += (t.lon - i) * 111320 * a), r++);
      return r ? n / r > t : !1;
    }),
  };
}
var G = {
    white: 16246990,
    st: 13024681,
    st2: 10261637,
    red: 11680300,
    red2: 9383715,
    timber: 8014382,
    tile: 4671813,
    tile2: 3290158,
  },
  K = (e, t, n = 2, r = {}) =>
    p(e, { color: t, roughness: 0.92, repeat: n, ...r });
function q({
  w: e,
  d: t,
  h: r = 1.2,
  steps: i = 5,
  stepW: a = null,
  y: o = 0,
}) {
  let s = new A(),
    c = K(`stone`, G.st, 4);
  (s.add(n(e, r, t, c, 0, o + r / 2, 0)),
    s.add(
      n(e + 0.5, 0.14, t + 0.5, K(`stone`, 13617334, 3), 0, o + r + 0.07, 0),
    ));
  let l = a || Math.min(e * 0.42, 11),
    u = m({
      w: l,
      steps: i,
      rise: r / i,
      tread: 0.34,
      mat: K(`stone`, 11843496, 3),
    });
  return (
    (u.rotation.y = Math.PI),
    u.position.set(0, o, t / 2 + i * 0.34 + 0.1),
    s.add(u),
    s
  );
}
function J({
  n: e = 5,
  w: t,
  h: n,
  z: r,
  y0: a = 0,
  r: o = 0.26,
  mat: s = null,
}) {
  let c = new A(),
    l = s || K(`wood`, G.red, 1),
    u = K(`stone`, 12432288, 2);
  for (let s = 0; s <= e; s++) {
    let d = -t / 2 + (s * t) / e;
    (c.add(i(o * 0.9, o, n, l, d, a + n / 2, r, 8)),
      c.add(i(o * 1.3, o * 1.4, 0.2, u, d, a + 0.1, r, 8)));
  }
  return c;
}
function Y({
  w: e,
  d: t,
  h: n,
  overhang: r = 1.4,
  topW: i = null,
  topD: a = 0.8,
  color: o = G.tile,
  curve: s = 0.34,
  rows: c = 10,
  cols: l = 18,
  ridge: u = !0,
  finial: d = !1,
  finialH: f = 0,
}) {
  return g({
    w: e,
    d: t,
    h: n,
    overhang: r,
    topW: i ?? e * 0.9,
    topD: a,
    color: o,
    curve: s,
    rows: c,
    cols: l,
    ridge: u,
    finial: d,
    finialH: f,
  });
}
function X({ w: e, h: t, d: r, x: i = 0, y: a = 0, z: o = 0, thick: s = 0.4 }) {
  let c = new A(),
    l = K(`plaster`, G.white, 2);
  return (
    c.add(n(e, t, r, l, i, a + t / 2, o)),
    c.add(
      n(
        e + 0.16,
        Math.min(0.55, t * 0.3),
        r + 0.16,
        K(`stone`, G.st, 3),
        i,
        a + Math.min(0.55, t * 0.3) / 2,
        o,
      ),
    ),
    c
  );
}
function De({ w: e = 2.4, h: t = 2.6, cols: r = 4, rows: i = 3 }) {
  let a = new A(),
    o = K(`wood`, G.timber, 1);
  a.add(n(e, t, 0.12, o, 0, 0, 0));
  let s = d({ w: e * 0.9, h: t * 0.72, cols: r, rows: i });
  return (
    s.position.set(0, t * 0.06, 0.09),
    a.add(s),
    a.add(n(e, t * 0.24, 0.1, o, 0, -t * 0.38, 0.07)),
    a
  );
}
function Oe({ w: e, h: t = 2.4, cols: r = 8, z: i = 0, y: a = 0 }) {
  let o = new A(),
    s = K(`wood`, G.timber, 1);
  o.add(n(e, t, 0.18, s, 0, a + t / 2, i));
  let c = d({ w: e - 0.4, h: t - 0.3, cols: Math.max(4, r), rows: 2 });
  return (
    c.position.set(0, a + t / 2, i + 0.12),
    o.add(c),
    o.add(n(e, 0.22, 0.34, K(`wood`, G.red2, 1), 0, a + t + 0.11, i + 0.05)),
    o.add(n(e, 0.22, 0.34, K(`wood`, G.red2, 1), 0, a - 0.11, i + 0.05)),
    o
  );
}
function Z({ w: e, z: t, y: r, n: i = 6 }) {
  let a = new A(),
    o = K(`wood`, G.red2, 1),
    s = K(`wood`, 7226662, 1);
  (a.add(n(e + 1, 0.4, 0.5, o, 0, r + 0.2, t)),
    a.add(n(e + 0.9, 0.16, 0.44, K(`wood`, 10117684, 1), 0, r + 0.48, t)));
  let c = (e - 0.9) / i;
  for (let o = 0; o < i; o++) {
    let i = -(e - 0.9) / 2 + c * (o + 0.5);
    a.add(n(0.3, 0.2, 0.2, s, i, r + 0.1, t + 0.16));
  }
  return a;
}
function Q({
  text: e,
  w: t = 4,
  h: n = 1.2,
  dark: r = !0,
  z: i = 0,
  y: a = 0,
}) {
  let o = l({
    text: e,
    w: t,
    h: n,
    bg: r ? 1841944 : 15787988,
    fg: r ? 14201946 : 2302755,
  });
  return (o.position.set(0, a, i), o);
}
function $({
  text: e,
  w: t = 0.8,
  h: n = 2.9,
  bg: r = 15787988,
  fg: i = 1907738,
}) {
  let a = [...e],
    o = Math.max(128, Math.round((96 * n) / t)),
    s = document.createElement(`canvas`);
  ((s.width = 96), (s.height = o));
  let c = s.getContext(`2d`);
  ((c.fillStyle = `#` + new M(r).getHexString()), c.fillRect(0, 0, 96, o));
  let l = o * 0.04;
  ((c.strokeStyle = `#` + new M(11044156).getHexString()),
    (c.lineWidth = Math.max(2, o * 0.012)),
    c.strokeRect(l, l, 96 - l * 2, o - l * 2),
    (c.font = `bold 67px "Noto Serif SC", "Songti SC", serif`),
    (c.fillStyle = `#` + new M(i).getHexString()),
    (c.textAlign = `center`),
    (c.textBaseline = `middle`));
  let u = (o - l * 4) / a.length;
  a.forEach((e, t) => c.fillText(e, 48, l * 2 + u * (t + 0.5)));
  let d = new j(s);
  ((d.colorSpace = O), (d.anisotropy = 4));
  let f = new N({ map: d, roughness: 0.62, metalness: 0.05 }),
    p = new N({ color: r, roughness: 0.7 });
  return new w(new re(t, n, 0.1), [p, p, p, p, f, f]);
}
function ke({ w: e = 3.4, h: t = 4, z: r = 0, open: a = !1 }) {
  let o = new A(),
    s = new N({ color: 1314572, roughness: 0.95 });
  o.add(n(e, t, 0.5, s, 0, t / 2, r));
  let c = K(`wood`, G.red2, 1);
  o.add(n(e + 0.5, 0.34, 0.42, c, 0, t + 0.17, r + 0.02));
  for (let i of [-1, 1])
    o.add(n(0.22, t, 0.42, c, i * (e / 2 + 0.11), t / 2, r + 0.02));
  let l = (e - 0.3) / 2;
  for (let s of [-1, 1]) {
    let c = n(
      l,
      t * 0.94,
      0.12,
      K(`wood`, 9055008, 1),
      s * (l / 2 + 0.08),
      t * 0.47,
      r + 0.3,
    );
    (a &&
      s === -1 &&
      ((c.rotation.y = -1.15),
      (c.position.x = -e / 2 - 0.2),
      (c.position.z = r + 0.55)),
      o.add(c));
    for (let e = 0; e < 3; e++)
      for (let n = 0; n < 3 && !(a && s === -1); n++)
        o.add(
          i(
            0.045,
            0.045,
            0.05,
            K(`stone`, 13214282, 1),
            s * (l / 2 + 0.08) - l * 0.3 + n * l * 0.3,
            t * 0.3 + e * t * 0.2,
            r + 0.37,
            6,
          ),
        );
  }
  return o;
}
function Ae({ x: e, z: t, s: r = 1 }) {
  let a = new A(),
    o = K(`stone`, G.st2, 2);
  a.add(n(0.7 * r, 0.5 * r, 0.9 * r, o, 0, 0.25 * r, 0));
  let s = i(0.55 * r, 0.55 * r, 0.34 * r, o, 0, 0.78 * r, 0, 10);
  return ((s.rotation.z = Math.PI / 2), a.add(s), a.position.set(e, 0, t), a);
}
function je(e) {
  let t = new A();
  if ((t.add(ae({ w: 168, d: 168, color: 11051668, cell: 0.5 })), e)) {
    let n = x(e, { radiusMeters: 70, y: 0.02 });
    t.add(n.group);
    let r = n.buildings.filter((e) => {
      if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
      let t = b(e.poly);
      return Math.abs(t[1]) < 86 && t[0] > -74 && t[0] < 118
        ? !1
        : Math.hypot(t[0], t[1]) > 42;
    });
    t.add(y(r, { style: `hui`, detail: `far`, heightScale: 0.7 }));
  }
  let r = new A(),
    s = (e, t, n, r, i = 1.04) => z(e, t, n, r, i);
  (r.add(n(62, 1, 110, K(`stone`, 12103838, 8), 0, 1 / 2, -3)),
    r.add(n(38, 1, 34, K(`stone`, 12103838, 6), 0, 1 / 2, 69)));
  let c = a(58, 104, { color: 11774873, cell: 1 });
  (c.position.set(0, 1.012, -3), r.add(c));
  let l = a(34, 30, { color: 12301216, cell: 1 });
  (l.position.set(0, 1.012, 69),
    r.add(l),
    r.add(n(5.2, 0.1, 142, K(`stone`, 13616818, 5), 0, 1.055, 15)));
  {
    let e = m({
      w: 12,
      steps: 4,
      rise: 0.25,
      tread: 0.4,
      mat: K(`stone`, 13287853, 3),
    });
    ((e.rotation.y = Math.PI), e.position.set(0, 0, 87.6), r.add(e));
  }
  function p(e, t, r, i, a = 3.4) {
    let o = Math.hypot(r - e, i - t),
      s = Math.atan2(-(i - t), r - e),
      c = new A();
    return (
      c.add(n(o, a, 0.7, K(`plaster`, G.white, 3), 0, a / 2, 0)),
      c.add(n(o + 0.3, 0.4, 1.12, K(`tile`, G.tile, 2), 0, a + 0.2, 0)),
      c.add(n(o + 0.3, 0.16, 0.4, K(`tile`, G.tile2, 2), 0, a + 0.48, 0)),
      c.position.set((e + r) / 2, 1, (t + i) / 2),
      (c.rotation.y = s),
      c
    );
  }
  (r.add(p(-31, -58, -31, 50)),
    r.add(p(31, -58, 31, 50)),
    r.add(p(-31, -58, 31, -58)),
    r.add(p(-31, 50, -10.5, 50)),
    r.add(p(10.5, 50, 31, 50)),
    r.add(p(-19, 52, -19, 86, 3)),
    r.add(p(19, 52, 19, 86, 3)),
    r.add(p(-19, 86, -6.2, 86, 3)),
    r.add(p(6.2, 86, 19, 86, 3)));
  {
    let e = 4.9,
      t = 2.35,
      i = new A();
    (i.add(q({ w: 22.6, d: 10.4, h: 1.35, steps: 6, stepW: 9.2, y: 1 })),
      i.add(J({ n: 5, w: 21, h: e, z: 4.55, y0: t })),
      i.add(X({ w: 21, h: e, d: 0.6, x: 0, y: t, z: -4.2 })));
    for (let t of [-1, 1])
      i.add(
        n(
          0.6,
          e,
          7.8,
          K(`plaster`, G.white, 2),
          t * (21 / 2 - 0.3),
          4.800000000000001,
          0,
        ),
      );
    for (let n of [-1, 1]) {
      i.add(X({ w: 3.4, h: e, d: 0.6, x: n * 8.4, y: t, z: 9 / 2 - 0.25 }));
      let r = d({ w: 1.5, h: 1.5, cols: 3, rows: 2 });
      (r.position.set(n * 8.4, 5.388, 4.58), i.add(r));
    }
    for (let e of [-4.4, 0, 4.4])
      i.add(ke({ w: 4.4, h: 4.5, z: 9 / 2 - 0.2, open: e === 0 }));
    for (let n of [-6.6, -2.2, 2.2, 6.6])
      i.add(X({ w: 0.7, h: e, d: 0.62, x: n, y: t, z: 9 / 2 - 0.25 }));
    i.add(Z({ w: 21, z: 4.8, y: 7.25, n: 6 }));
    let a = 8.5,
      o = Y({
        w: 21,
        d: 9,
        h: 2.9,
        overhang: 1.35,
        topW: 20.5,
        topD: 0.35,
        curve: 0.24,
        rows: 9,
        cols: 22,
        ridge: !1,
      });
    (o.position.set(0, a, 0), i.add(o));
    for (let e of [-1, 1])
      for (let [t, r, o] of [
        [2, 7.8, 0],
        [1.5, 5.8, 1.35],
        [0.85, 3.8, 2.45],
      ])
        i.add(
          n(
            0.55,
            t,
            r,
            K(`plaster`, G.white, 2),
            e * (21 / 2 - 0.27),
            a + o + t / 2 - 0.6,
            0,
          ),
        );
    let c = u({ len: 22, h: 0.95, mat: K(`tile`, G.tile2, 2) });
    (c.position.set(0, 11.52, 0),
      i.add(c),
      i.add(
        Q({ text: `岳麓书院`, w: 5.6, h: 1.35, z: 5.0600000000000005, y: 6.2 }),
      ),
      i.add(
        $({ text: `惟楚有材`, w: 0.78, h: 3 })
          .translateX(-2.15)
          .translateY(4.85)
          .translateZ(5.02),
      ),
      i.add(
        $({ text: `於斯為盛`, w: 0.78, h: 3 })
          .translateX(2.15)
          .translateY(4.85)
          .translateZ(5.02),
      ),
      i.add(Ae({ x: -6, z: 6.5, s: 1.15 })),
      i.add(Ae({ x: 6, z: 6.5, s: 1.15 })),
      i.position.set(0, 0, 46),
      (i.name = `yuelu:gate`),
      r.add(i),
      s(25, 14, 0, 46));
  }
  {
    let e = 4.2,
      t = 1.9,
      i = new A();
    (i.add(q({ w: 18.4, d: 8.2, h: 0.9, steps: 4, stepW: 7.6, y: 1 })),
      i.add(J({ n: 5, w: 17, h: e, z: 3.55, y0: t })),
      i.add(X({ w: 17, h: e, d: 0.55, x: 0, y: t, z: -7 / 2 + 0.28 })));
    for (let t of [-1, 1])
      i.add(
        n(0.55, e, 5.9, K(`plaster`, G.white, 2), t * (17 / 2 - 0.28), 4, 0),
      );
    for (let n of [-1, 1]) {
      i.add(X({ w: 3.4, h: e, d: 0.55, x: n * 6.8, y: t, z: 7 / 2 - 0.22 }));
      let r = d({ w: 1.4, h: 1.7, cols: 3, rows: 3 });
      (r.position.set(n * 6.8, 4.210000000000001, 3.58), i.add(r));
    }
    for (let e of [-3.4, 0, 3.4])
      i.add(ke({ w: 3.4, h: 3.9, z: 7 / 2 - 0.18, open: e === 0 }));
    for (let n of [-5.1, -1.7, 1.7, 5.1])
      i.add(X({ w: 0.6, h: e, d: 0.56, x: n, y: t, z: 7 / 2 - 0.22 }));
    i.add(Z({ w: 17, z: 3.7800000000000002, y: 6.1, n: 4, tiers: 2 }));
    let a = Y({
      w: 17,
      d: 7,
      h: 2.3,
      overhang: 1.5,
      topW: 16,
      topD: 0.5,
      curve: 0.34,
      rows: 8,
      cols: 18,
      ridge: !1,
    });
    (a.position.set(0, 7.1499999999999995, 0), i.add(a));
    let o = u({ len: 18.5, h: 0.7, mat: K(`tile`, G.tile2, 2) });
    (o.position.set(0, 9.59, 0),
      i.add(o),
      i.add(Q({ text: `名山坛席`, w: 4.2, h: 1.1, z: 3.92, y: 6.1 - 0.45 })),
      i.add(
        $({ text: `藏之名山`, w: 0.66, h: 2.4 })
          .translateX(-1.75)
          .translateY(3.8499999999999996)
          .translateZ(3.94),
      ),
      i.add(
        $({ text: `纳于大麓`, w: 0.66, h: 2.4 })
          .translateX(1.75)
          .translateY(3.8499999999999996)
          .translateZ(3.94),
      ),
      i.position.set(0, 0, 22),
      (i.name = `yuelu:ermen`),
      r.add(i),
      s(21, 12, 0, 22));
  }
  {
    let e = 2.4,
      t = new A();
    (t.add(q({ w: 26, d: 17.6, h: 1.4, steps: 7, stepW: 10.5, y: 1 })),
      t.add(J({ n: 6, w: 24, h: 5.8, z: 8.35, y0: e, r: 0.28 })),
      t.add(J({ n: 6, w: 24, h: 5.8, z: 5, y0: e, r: 0.27 })),
      t.add(X({ w: 24, h: 5.8, d: 0.7, x: 0, y: e, z: -7.65 })));
    for (let e of [-1, 1])
      t.add(n(0.7, 5.8, 14, K(`plaster`, G.white, 2), e * 11.65, 5.3, -1));
    for (let e = 0; e < 5; e++) {
      let n = -12 + (e + 0.5) * (24 / 5),
        r = De({ w: (24 / 5) * 0.78, h: 3, cols: 4, rows: 4 });
      (r.position.set(n, 4.3, 4.9), t.add(r));
    }
    t.add(Z({ w: 24, z: 8.62, y: 8.2, n: 6 }));
    let i = Y({
      w: 23.6,
      d: 15.6,
      h: 4,
      overhang: 2.2,
      topW: 14.5,
      topD: 1.3,
      curve: 0.42,
      rows: 12,
      cols: 28,
    });
    (i.position.set(0, 9.5, 0),
      t.add(i),
      t.add(Q({ text: `讲堂`, w: 3.6, h: 1.3, z: 5.6, y: 7 })));
    for (let [e, n] of [
      [-12.6, -5.6],
      [5.6, 12.6],
    ]) {
      let r = f({
        len: n - e,
        h: 0.95,
        posts: Math.round((n - e) / 1.6),
        mat: K(`stone`, G.st2, 2),
      });
      (r.position.set((e + n) / 2, 2.4, 10), t.add(r));
    }
    (t.position.set(0, 0, -10),
      (t.name = `yuelu:lecture`),
      r.add(t),
      s(29, 21, 0, -10));
  }
  {
    let e = new A();
    e.add(q({ w: 22.2, d: 17.8, h: 1.6, steps: 8, stepW: 9.6, y: 1 }));
    let t = 2.6;
    (e.add(X({ w: 20, h: 5, d: 15.2, x: 0, y: t, z: 0 })),
      e.add(J({ n: 5, w: 20, h: 5, z: 8.1, y0: t, r: 0.3 })));
    for (let t = 0; t < 5; t++) {
      let n = -10 + (t + 0.5) * 4,
        r = De({ w: 2.88, h: 3, cols: 4, rows: 3 });
      (r.position.set(n, 4.5, 7.58), e.add(r));
    }
    e.add(Z({ w: 20, z: 8.42, y: 7.25, n: 5, tiers: 2 }));
    let i = _({
      w: 20.6,
      d: 16.4,
      h: 2,
      overhang: 2,
      color: G.tile,
      curve: 0.44,
      rows: 6,
      cols: 24,
    });
    (i.position.set(0, 7.6, 0), e.add(i));
    let a = 3.4;
    (e.add(
      n(18.6, a, 14.200000000000001, K(`plaster`, G.white, 2), 0, 9.85, 0),
    ),
      e.add(Oe({ w: 17.8, h: 2.2, cols: 10, z: 7.12, y: 8.700000000000001 })),
      e.add(
        J({ n: 7, w: 18.400000000000002, h: a, z: 7.2, y0: 8.15, r: 0.2 }),
      ));
    let o = _({
      w: 18.2,
      d: 13.8,
      h: 1.7,
      overhang: 1.8,
      color: G.tile,
      curve: 0.42,
      rows: 5,
      cols: 20,
    });
    (o.position.set(0, 11.55, 0),
      e.add(o),
      e.add(n(16.6, 2.7, 12.2, K(`plaster`, G.white, 2), 0, 13.35, 0)),
      e.add(Oe({ w: 16, h: 1.8, cols: 8, z: 6.18, y: 12.45 })));
    let c = Y({
      w: 16,
      d: 11.6,
      h: 2.5,
      overhang: 1.9,
      topW: 11.6,
      topD: 1,
      curve: 0.46,
      rows: 10,
      cols: 22,
    });
    (c.position.set(0, 15.2, 0), e.add(c));
    let l = $({ text: `御书楼`, w: 1.35, h: 2.9, bg: 1841944, fg: 14201946 });
    (l.position.set(0, 13.85, 6.22),
      e.add(l),
      e.add(Q({ text: `御书楼`, w: 3.4, h: 1.15, z: 8.55, y: 7.6 - 0.4 })),
      e.position.set(0, 0, -40),
      (e.name = `yuelu:library`),
      r.add(e),
      s(26, 21, 0, -40));
  }
  {
    let e = 13.4,
      a = 10.2,
      o = 2.3,
      c = new A();
    (c.add(n(15, 1.3, 11.399999999999999, K(`stone`, G.st, 4), 0, 1.65, 0)),
      c.add(
        n(15.4, 0.14, 11.799999999999999, K(`stone`, 14077369, 3), 0, 2.3, 0),
      ));
    {
      let e = m({
        w: 6,
        steps: 5,
        rise: 0.26,
        tread: 0.36,
        mat: K(`stone`, 13814197, 3),
      });
      (e.position.set(0, 1, 58.5), r.add(e));
    }
    c.add(J({ n: 4, w: e, h: 4.2, z: -4.6, y0: o, r: 0.27 }));
    for (let t of [-1, 1])
      for (let n of [a / 2 - 0.8, -10.2 / 2 + 1.4])
        (c.add(
          i(
            0.23,
            0.26,
            4.2,
            K(`wood`, G.red, 1),
            t * (e / 2 - 0.35),
            4.4,
            n,
            8,
          ),
        ),
          c.add(
            i(
              0.3,
              0.32,
              0.2,
              K(`stone`, 12432288, 2),
              t * (e / 2 - 0.35),
              2.4,
              n,
              8,
            ),
          ));
    c.add(X({ w: e, h: 4.6, d: 0.6, x: 0, y: o, z: a / 2 - 0.3 }));
    for (let [e, t] of [
      [`福`, 5.4],
      [`壽`, 3.75],
    ]) {
      let n = Q({ text: e, w: 1.4, h: 1.4, dark: !1, z: 0, y: 0 });
      (n.position.set(0, t, a / 2 - 0.78), (n.rotation.y = Math.PI), c.add(n));
    }
    (c.add(n(14.4, 0.55, 0.5, K(`wood`, G.red2, 1), 0, 6.5, -4.75)),
      c.add(n(14.4, 0.14, 0.52, K(`stone`, 14201946, 1), 0, 6.76, -4.75)),
      c.add(Q({ text: `赫曦台`, w: 3, h: 0.9, z: -4.5, y: 5.8 })));
    let l = Y({
      w: e,
      d: a,
      h: 2.5,
      overhang: 1.5,
      topW: 7.2,
      topD: 1.1,
      curve: 0.52,
      rows: 9,
      cols: 18,
    });
    (l.position.set(0, 6.8999999999999995, 0),
      c.add(l),
      c.position.set(0, 0, 66),
      (c.name = `yuelu:stage`),
      r.add(c),
      s(17, 13, 0, 66),
      (t.userData.stage = c));
  }
  function h({
    len: e = 46,
    d: t = 8.5,
    h: n = 4.8,
    label: r = ``,
    side: i = 1,
  }) {
    let a = new A();
    a.add(q({ w: e + 1.2, d: t + 1, h: 0.85, steps: 3, stepW: 6, y: 0 }));
    let o = 0.85;
    (a.add(J({ n: 9, w: e, h: n, z: t / 2 + 0.05, y0: o, r: 0.24 })),
      a.add(X({ w: e, h: n, d: 0.9, x: 0, y: o, z: -t / 2 + 0.45 })));
    for (let n = 0; n < 9; n++) {
      let r = -e / 2 + (n + 0.5) * (e / 9),
        i = De({ w: (e / 9) * 0.72, h: 2.9, cols: 4, rows: 3 });
      (i.position.set(r, 2.6, t / 2 - 0.5), a.add(i));
    }
    a.add(Z({ w: e, z: t / 2 + 0.3, y: o + n, n: 9, tiers: 1 }));
    let s = Y({
      w: e,
      d: t,
      h: 1.9,
      overhang: 1.5,
      topW: e - 1,
      topD: 0.6,
      curve: 0.3,
      rows: 7,
      cols: 26,
      ridge: !1,
    });
    (s.position.set(0, o + n + 0.95, 0), a.add(s));
    let c = u({ len: e + 1.5, h: 0.6, mat: K(`tile`, G.tile2, 2) });
    if ((c.position.set(0, o + n + 0.95 + 1.9 + 0.12, 0), a.add(c), r)) {
      let e = Q({ text: r, w: 2.6, h: 0.85, z: t / 2 + 0.35, y: o + n - 0.35 });
      a.add(e);
    }
    return (
      (a.rotation.y = i > 0 ? -Math.PI / 2 : Math.PI / 2),
      (a.name = i > 0 ? `yuelu:wingE` : `yuelu:wingW`),
      a.position.set(i * 25, 1, -14),
      a
    );
  }
  (r.add(h({ label: `教学斋`, side: -1 })),
    r.add(h({ label: `半学斋`, side: 1 })),
    s(14, 50, -25, -14),
    s(14, 50, 25, -14));
  let g = I(517);
  for (let [e, t, n] of [
    [-17, 34, 1.45],
    [17, 34, 1.5],
    [-17, 12, 1.4],
    [17, 12, 1.45],
    [-17, -12, 1.35],
    [17, -12, 1.4],
    [-18, -30, 1.35],
    [18, -30, 1.3],
    [-18, -52, 1.3],
    [18, -52, 1.35],
    [-13, 58, 1.1],
    [13, 58, 1.15],
    [-14, 76, 1],
    [14, 76, 1.05],
  ]) {
    let i = o(r, e, t, { s: n, kind: g() < 0.3 ? `pine` : `broad` });
    i.rotation.y = g() * 6.28;
  }
  let v = new A();
  v.name = `yuelu:hill`;
  let S = [
      K(`plaster`, 7309902, 6),
      K(`plaster`, 8692060, 6),
      K(`plaster`, 5798462, 6),
    ],
    C = [
      [0, -70, 36, 2.6, 0],
      [-6, -100, 42, 6.2, 1],
      [2, -126, 44, 9.6, 2],
      [-34, -88, 24, 2, 1],
      [34, -92, 26, 2.4, 0],
      [0, -58, 22, 1.2, 2],
    ],
    T = (e, t) => {
      let n = 0;
      for (let [r, i, a, o] of C) {
        let s = Math.hypot(e - r, t - i);
        s < a && (n = Math.max(n, o * Math.sqrt(1 - (s / a) ** 2)));
      }
      return n;
    };
  C.forEach(([e, t, n, r, i]) => {
    let a = new w(new ne(n, 26, 15), S[i]);
    (a.scale.set(1, r / n, 0.94),
      a.position.set(e, 0, t),
      (a.castShadow = !0),
      (a.receiveShadow = !0),
      v.add(a));
  });
  let E = I(812);
  for (let e = 0; e < 26; e++) {
    let e = -44 + E() * 88,
      t = -62 - E() * 70,
      n = T(e, t);
    if (n < 0.5) continue;
    let r = o(v, e, t, {
      s: 0.9 + E() * 1.2,
      kind: E() < 0.4 ? `pine` : `broad`,
    });
    ((r.position.y = n - 0.3), (r.rotation.y = E() * 6.28));
  }
  r.add(v);
  {
    let e = new A(),
      t = 0.9,
      a = T(-20, -94) + 0.1;
    e.add(n(8.4, t, 8.4, K(`stone`, G.st, 3), 0, t / 2, 0));
    for (let [t, n] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      (e.add(i(0.2, 0.24, 4.4, K(`wood`, G.red, 1), t * 2.9, 3.1, n * 2.9, 8)),
        e.add(i(0.3, 0.32, 0.2, K(`stone`, G.st2, 2), t * 2.9, 1, n * 2.9, 8)));
    for (let [t, n, r, i] of [
      [6.4, 0, 2.9, 0],
      [6.4, 0, -2.9, 0],
      [6.4, 2.9, 0, Math.PI / 2],
      [6.4, -2.9, 0, Math.PI / 2],
    ]) {
      let a = f({ len: t, h: 0.52, posts: 5, mat: K(`wood`, 9067066, 1) });
      (a.position.set(n, 1.1600000000000001, r), (a.rotation.y = i), e.add(a));
    }
    let o = he({
      w: 6.6,
      d: 6.6,
      h: 2.1,
      color: G.tile,
      rows: 8,
      cols: 16,
      finial: !0,
      finialH: 1.1,
    });
    ((o.position.y = 5.300000000000001),
      e.add(o),
      e.add(Q({ text: `爱晚亭`, w: 2.1, h: 0.7, z: 2.2, y: 4 })),
      e.position.set(-20, a, -94),
      (e.name = `yuelu:pavilion`),
      r.add(e),
      s(11, 11, -20, -94, a + 1));
  }
  let D = B();
  (D && r.add(D),
    (r.rotation.y = Math.PI / 2),
    (r.name = `yuelu:acad`),
    t.add(r),
    (t.userData.focus = [0, 5, 0]));
  let O = B();
  return (O && t.add(O), t);
}
var Me = {
  buildTaipingDistrict: we,
  buildOrangeIsleDistrict: Te,
  buildYueluDistrict: je,
};
export {
  Me as CHANGSHA_HEROES,
  Te as buildOrangeIsleDistrict,
  we as buildTaipingDistrict,
  je as buildYueluDistrict,
};

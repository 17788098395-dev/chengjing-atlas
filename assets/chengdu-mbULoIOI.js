import {
  I as e,
  L as t,
  O as n,
  X as r,
  f as i,
  g as a,
  k as o,
  ot as s,
  p as c,
  z as l,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as u,
  E as d,
  H as f,
  I as p,
  L as m,
  M as h,
  O as g,
  R as _,
  V as v,
  W as y,
  w as b,
} from "./index-B4hg1884.js";
import {
  a as x,
  n as S,
  r as C,
  s as w,
  t as T,
} from "./materials-XGWtRqu5.js";
import { n as E } from "./roof-C8oXb6Q0.js";
import { i as D, n as O, r as k, t as A } from "./osm-Dp4eb1iV.js";
import {
  a as j,
  c as M,
  i as N,
  n as P,
  o as F,
  r as I,
  t as ee,
} from "./parts-CgHfPf_A.js";
var L = 6249299,
  R = 4867905,
  z = 6512471,
  te = 9409160,
  B = 13082970,
  ne = new l({
    color: 2761504,
    emissive: 16764810,
    emissiveIntensity: 1.2,
    roughness: 0.6,
    side: 2,
  });
function re(e) {
  return (
    e.traverse((e) => {
      e.isMesh &&
        e.material &&
        !Array.isArray(e.material) &&
        e.material.color &&
        e.material.color.getHex() === 2761504 &&
        e.material.emissive &&
        (e.material = ne);
    }),
    e
  );
}
function ie() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3.84, 64, 64, 64);
  (n.addColorStop(0, `rgba(22,18,14,0.88)`),
    n.addColorStop(0.45, `rgba(24,20,16,0.55)`),
    n.addColorStop(0.78, `rgba(26,22,18,0.18)`),
    n.addColorStop(1, `rgba(26,22,18,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128));
  let i = new c(e);
  return ((i.colorSpace = r), i);
}
function V(r = 0.9) {
  let a = [],
    o = [],
    s = new t({
      map: ie(),
      transparent: !0,
      opacity: r,
      depthWrite: !1,
      side: 2,
      fog: !0,
    });
  return {
    add: (e, t, n, r, i = 0.035, s = 0) => {
      let c = Math.cos(s),
        l = Math.sin(s),
        u = [
          [-n, -r],
          [n, -r],
          [n, r],
          [-n, r],
        ].map(([n, r]) => [e + n * c + r * l, i, t - n * l + r * c]),
        d = [
          [0, 1],
          [1, 1],
          [1, 0],
          [0, 0],
        ];
      for (let e of [0, 1, 2, 0, 2, 3])
        (a.push(u[e][0], u[e][1], u[e][2]), o.push(d[e][0], d[e][1]));
    },
    build: (t = `ao-batch`) => {
      if (!a.length) return null;
      let r = new i();
      (r.setAttribute(`position`, new n(a, 3)),
        r.setAttribute(`uv`, new n(o, 2)),
        r.computeVertexNormals());
      let c = new e(r, s);
      return ((c.name = t), (c.renderOrder = 2), c);
    },
    count: () => a.length / 18,
  };
}
function H({ cx: r = 0, cz: a = 0, seg: s = 128 } = {}) {
  let c = new o();
  c.name = `far-silhouette`;
  let l = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    u = (o, c, u, d, f, p) => {
      let m = [],
        h = [];
      for (let e = 0; e <= s; e++) {
        let t = (e / s) * Math.PI * 2,
          n = (Math.sin(t * f + p) * 0.5 + 0.5) * 0.7 + l(e, f) * 0.3,
          i = c + (u - c) * n,
          d = r + Math.cos(t) * o,
          h = a + Math.sin(t) * o;
        m.push(d, -14, h, d, i, h);
      }
      for (let e = 0; e < s; e++) {
        let t = e * 2;
        h.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let g = new i();
      (g.setAttribute(`position`, new n(m, 3)),
        g.setIndex(h),
        g.computeVertexNormals());
      let _ = new e(g, new t({ color: d, fog: !0, side: 2 }));
      return (
        (_.name = `silhouette`),
        (_.castShadow = !1),
        (_.receiveShadow = !1),
        _
      );
    };
  return (
    c.add(u(620, 10, 24, 10722448, 17, 0.7)),
    c.add(u(860, 26, 58, 9867139, 9, 2.1)),
    c.add(u(1120, 48, 92, 9143674, 5, 4.3)),
    c
  );
}
function U({
  w: e = 1.7,
  h: t = 1.9,
  cols: n = 4,
  rows: r = 3,
  frameMat: i = null,
} = {}) {
  let a = new o(),
    s = i || C(`wood`, { color: 8014636, roughness: 0.8 }),
    c = S({ w: e, h: t, cols: n, rows: r, depth: 0.07 });
  (re(c), a.add(c));
  let l = 0.12,
    u = 0.16;
  (a.add(d(e + l * 2, l, u, s, 0, t / 2 + l / 2, 0.02)),
    a.add(d(e + l * 2, l * 1.5, u * 1.35, s, 0, -t / 2 - l * 0.75, 0.02)));
  for (let n of [-1, 1])
    a.add(d(l, t + l * 2, u, s, n * (e / 2 + l / 2), 0, 0.02));
  return a;
}
function W(
  e,
  {
    w: t,
    d: n,
    h: r,
    y0: i = 0,
    mat: a,
    doorHalf: o = 1.3,
    depth: s = 0.25,
  } = {},
) {
  let c = Math.max(2, Math.round(t / 3.6));
  for (let l = 0; l <= c; l++) {
    let u = -t / 2 + (l * t) / c;
    Math.abs(u) < o ||
      (e.add(d(s, r, s, a, u, i + r / 2, n / 2 + 0.05)),
      e.add(d(s, r, s, a, u, i + r / 2, -n / 2 - 0.05)));
  }
  let l = Math.max(1, Math.round(n / 3.6));
  for (let o = 0; o <= l; o++) {
    let c = -n / 2 + (o * n) / l;
    for (let n of [-1, 1])
      e.add(d(s, r, s, a, n * (t / 2 + 0.05), i + r / 2, c));
  }
}
function ae(e, t, n) {
  let r = !1;
  for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
    let o = n[i][0],
      s = n[i][1],
      c = n[a][0],
      l = n[a][1];
    s > t != l > t && e < ((c - o) * (t - s)) / (l - s + 1e-12) + o && (r = !r);
  }
  return r;
}
function G(
  e,
  { radius: t = 170, style: n = `ancient`, avoidR: r = 30, y: i = 0.02 } = {},
) {
  let a = new o();
  if (!e) return { group: a, count: 0 };
  let s = A(e, { radiusMeters: t, y: i });
  a.add(s.group);
  let c = D(e, { radiusMeters: t }).waters || [],
    l = s.buildings.filter((e) => {
      if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
      let t = k(e.poly);
      if (Math.hypot(t[0], t[1]) < r) return !1;
      for (let e of c) if (ae(t[0], t[1], e.poly)) return !1;
      return !0;
    });
  return (
    a.add(O(l, { style: n, detail: `far` })),
    { group: a, count: l.length }
  );
}
function oe({ w: e, d: t, h: n, color: r = L, finialH: i = 0, rows: a = 9 }) {
  let o = Math.max(0.9, e * 0.06);
  return E({
    w: e,
    d: t,
    h: Math.max(n, (e / 2 + o) * 0.46),
    overhang: o,
    color: r,
    curve: 0.36,
    rows: a,
    cols: Math.max(10, Math.round(e * 0.7)),
    finial: !0,
    finialH: i || 0,
  });
}
function se({
  x: e = 0,
  width: t = 5,
  z0: n = -92,
  z1: r = 92,
  color: i = 9407360,
  band: a = 7762534,
  y: s = 0.05,
} = {}) {
  let c = new o(),
    l = r - n,
    u = (n + r) / 2,
    f = _(t, l, { color: i, cell: 0.5, y: s });
  (f.position.set(e, s, u), (f.receiveShadow = !0), c.add(f));
  let p = _(t * 0.24, l, { color: a, cell: 0.9, y: s + 0.012 });
  (p.position.set(e, s + 0.012, u), (p.receiveShadow = !0), c.add(p));
  let m = C(`stone`, { color: 10130823, roughness: 0.95, repeat: 4 });
  for (let n of [-1, 1])
    c.add(d(0.32, 0.14, l, m, e + n * (t / 2 + 0.16), s + 0.02, u));
  let h = C(`stone`, { color: 6973277, roughness: 0.9, repeat: 1 });
  for (let i = n + 2; i < r; i += 4.5)
    c.add(d(t * 0.98, 0.02, 0.1, h, e, s + 0.02, i));
  return c;
}
function K({ x: e = 0, z: t = 0, ry: n = 0 } = {}) {
  let r = new o(),
    i = C(`wood`, { color: 8016435, roughness: 0.9, repeat: 1 });
  r.add(g(0.42, 0.42, 0.1, i, 0, 0.75, 0, 20));
  for (let e = 0; e < 4; e++) {
    let t = (e / 4) * Math.PI * 2;
    r.add(
      g(0.045, 0.045, 0.75, i, Math.cos(t) * 0.3, 0.37, Math.sin(t) * 0.3, 16),
    );
  }
  r.add(
    u(
      0.14,
      C(`wood`, { color: 9067061, roughness: 0.7, repeat: 1 }),
      0,
      0.85,
      0,
      24,
    ),
  );
  for (let e of [-1, 1]) {
    r.add(g(0.2, 0.2, 0.08, i, e * 0.72, 0.4, 0, 16));
    for (let t = 0; t < 3; t++) {
      let n = (t / 3) * Math.PI * 2;
      r.add(
        g(
          0.028,
          0.028,
          0.4,
          i,
          e * 0.72 + Math.cos(n) * 0.13,
          0.2,
          Math.sin(n) * 0.13,
          16,
        ),
      );
    }
  }
  return (r.position.set(e, 0, t), (r.rotation.y = n), r);
}
function ce({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  w: r = 10,
  d: i = 5.4,
  h: a = 3.8,
  wall: s = te,
  roofC: c = L,
  name: l = null,
  screen: u = !1,
  hitch: f = !1,
  corridor: p = !0,
} = {}) {
  let m = new o(),
    _ = C(`brick`, { color: s, roughness: 0.95, repeat: 3 }),
    v = C(`stone`, { color: 11709080, roughness: 0.95, repeat: 3 }),
    y = C(`stone`, { color: 10130828, roughness: 0.95, repeat: 2 }),
    b = C(`plaster`, { color: 15129800, roughness: 0.92, repeat: 2 }),
    S = C(`brick`, { color: 13616818, roughness: 0.9, repeat: 2 }),
    w = C(`brick`, { color: 8619903, roughness: 0.95, repeat: 2 }),
    T = C(`wood`, { color: 7096881, roughness: 0.9, repeat: 1 }),
    D = C(`tile`, { color: c, roughness: 0.85, repeat: 4 }),
    O = 0.5;
  (m.add(d(r + 0.9, O, i + 0.9, v, 0, O / 2, 0)),
    m.add(d(r + 0.12, 0.38, i + 0.12, y, 0, 0.69, 0)));
  let k = O + Math.max(1.55, Math.min(2, a * 0.5));
  (m.add(d(r, k - 0.88, i, _, 0, (0.88 + k) / 2, 0)),
    m.add(d(r, O + a - k, i, b, 0, k + (O + a - k) / 2, 0)),
    m.add(d(r + 0.1, 0.12, i + 0.1, S, 0, k, 0)),
    W(m, { w: r, d: i, h: a - 0.38, y0: 0.88, mat: w }));
  let A = E({
    w: r + 1.2,
    d: i + 1.2,
    h: 2,
    overhang: 0.95,
    color: c,
    curve: 0.42,
    rows: 8,
    cols: Math.max(12, Math.round(r * 1.15)),
  });
  ((A.position.y = O + a), m.add(A));
  let j = i / 2 + 0.1;
  m.add(d(r + 0.3, 0.22, 0.26, T, 0, O + a - 0.16, j + 0.16));
  let M = Math.max(3, Math.round(r / 1.6));
  for (let e = 0; e <= M; e++) {
    let t = -r / 2 + (e * r) / M;
    m.add(d(0.18, 0.18, 0.7, T, t, O + a - 0.02, j + 0.2));
  }
  if (p) {
    let e = Math.max(2, Math.round(r / 3.4));
    for (let t = 0; t <= e; t++) {
      let n = -r / 2 + (t * r) / e;
      (m.add(g(0.1, 0.11, 2.6, T, n, 1.8, j + 1.25, 16)),
        m.add(g(0.16, 0.18, 0.16, v, n, 0.58, j + 1.25, 16)));
    }
    m.add(d(r + 0.5, 0.2, 0.3, T, 0, 3.12, j + 1.25));
    let t = d(r + 0.7, 0.13, 1.9, D, 0, 3.35, j + 0.7);
    ((t.rotation.x = 0.2),
      m.add(t),
      m.add(d(r + 0.5, 0.16, 1.4, v, 0, 0.58, j + 0.55)));
  }
  let N = Math.max(1, Math.floor(r / 4.2));
  for (let e = 0; e < N; e++) {
    let t = -r / 2 + (e + 0.5) * (r / N);
    if (Math.abs(t) < 1.4) continue;
    let n = U({ w: 1.6, h: 1.7, cols: 4, rows: 3 });
    (n.position.set(t, O + a * 0.5, j + 0.02), m.add(n));
  }
  let P = 1.9,
    F = C(`stone`, {
      color: 3812898,
      roughness: 0.6,
      metalness: 0.3,
      repeat: 1,
    });
  (m.add(d(2, 0.16, 0.34, v, 0, 0.58, j + 0.08)),
    m.add(d(P, 2.5, 0.16, T, 0, 1.75, j + 0.02)));
  for (let e of [-1, 1]) m.add(d(0.14, 2.7, 0.22, T, e * 1.02, 1.75, j + 0.05));
  m.add(d(2.34, 0.2, 0.24, T, 0, 3.1, j + 0.05));
  for (let e = 0; e < 3; e++)
    for (let t = 0; t < 3; t++)
      m.add(
        d(0.07, 0.07, 0.07, F, -0.494 + t * P * 0.26, 1.4 + e * 0.5, j + 0.11),
      );
  if (l) {
    let e = Math.min(r * 0.42, 4.6);
    m.add(d(e + 0.6, 1.4, 1, _, 0, 3.6500000000000004, j + 0.55));
    let t = E({
      w: e + 1.2,
      d: 1.9,
      h: 0.85,
      overhang: 0.5,
      color: c,
      curve: 0.5,
      rows: 5,
      cols: 12,
    });
    ((t.position.y = 4.35), m.add(t));
    let n = x({ text: l, w: e * 0.76, h: 0.6, bg: 2366227, fg: 14860409 });
    (n.position.set(0, 3.6500000000000004, j + 1.06),
      m.add(n),
      m.add(h({ x: -r * 0.32, y: O + a - 0.55, z: j + 0.95, s: 0.65 })),
      m.add(h({ x: r * 0.32, y: O + a - 0.55, z: j + 0.95, s: 0.65 })));
  }
  if (u) {
    let e = Math.min(r * 0.66, 4.6),
      t = new o();
    (t.add(d(e, 2.3, 0.45, _, 0, 1.15, 0)),
      t.add(d(e + 0.4, 0.28, 0.85, D, 0, 2.45, 0)),
      t.position.set(r * 0.16, 0, j + 2.2),
      m.add(t));
  }
  if (f)
    for (let e of [-1, 1]) {
      let t = r * 0.4 * e;
      (m.add(d(0.26, 1.2, 0.26, v, t, 0.6, j + 0.95)),
        m.add(d(0.48, 0.14, 0.32, v, t, 1.22, j + 0.95)));
    }
  return (m.position.set(e, 0, t), (m.rotation.y = n), m);
}
function q({
  laneX: e,
  side: t,
  laneW: n,
  z0: r,
  z1: i,
  step: a,
  seed: s = 1,
  names: c = [],
  ao: l = null,
} = {}) {
  let u = new o(),
    d = t > 0 ? -Math.PI / 2 : Math.PI / 2,
    f = 5.4,
    p = e + t * (n / 2 + 1.1 + f / 2),
    m = 0;
  for (let e = r; e <= i + 0.01; e += a, m++) {
    let t = 9.6 + ((m * 37 + s * 13) % 3) * 1.3,
      n = 3.4 + ((m * 53 + s * 7) % 3) * 0.45,
      r = c.length ? c[(m + s) % c.length] : null;
    (u.add(
      ce({
        x: p,
        z: e,
        ry: d,
        w: t,
        d: f,
        h: n,
        wall: [9409160, 9869968, 8883074][(m + s) % 3],
        roofC: [L, z, 5525577][(m + s) % 3],
        name: m % 2 == 0 ? r : null,
        screen: (m + s) % 5 == 2,
        hitch: (m + s) % 3 == 0,
        corridor: !0,
      }),
    ),
      l && l.add(p, e, 3.5, t / 2 + 0.6));
  }
  return u;
}
function J({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  name: r = ``,
  w: i = 8,
  color: a = R,
} = {}) {
  let s = new o(),
    c = C(`wood`, { color: 9190186, roughness: 0.85, repeat: 1 }),
    l = C(`wood`, { color: 3104602, roughness: 0.8, repeat: 2 });
  for (let e of [-i * 0.36, i * 0.36])
    s.add(g(0.28, 0.32, 5.2, c, e, 2.6, 0, 16));
  let u = C(`stone`, { color: 10130824, roughness: 0.95, repeat: 2 });
  for (let e of [-i * 0.36, i * 0.36])
    s.add(g(0.42, 0.46, 0.3, u, e, 0.15, 0, 16));
  s.add(d(i * 0.86, 0.5, 0.55, l, 0, 5, 0));
  let f = E({
    w: i,
    d: 2.6,
    h: 1.1,
    overhang: 0.7,
    color: a,
    curve: 0.5,
    rows: 5,
    cols: 18,
  });
  if (((f.position.y = 5.2), s.add(f), r)) {
    let e = x({ text: r, w: i * 0.5, h: 0.9, bg: 2042404, fg: 14201946 });
    (e.position.set(0, 4.2, 0.35), s.add(e));
  }
  return (s.position.set(e, 0, t), (s.rotation.y = n), s);
}
function Y(e) {
  let t = new o();
  t.add(M({ w: 380, d: 380, color: 9407360, cell: 0.5 }));
  let n = V(0.9),
    r = G(e, { radius: 230, style: `garden`, avoidR: 36 });
  t.add(r.group);
  let i = [
      { x: -18, w: 7, color: 9275772, band: 8025707, name: `宽巷子`, seed: 1 },
      { x: 0, w: 5, color: 8946808, band: 7565157, name: `窄巷子`, seed: 2 },
      { x: 18, w: 5, color: 9078393, band: 7696226, name: `井巷子`, seed: 3 },
    ],
    a = [
      `三只耳`,
      `茶马古道`,
      `川西坝子`,
      `老茶馆`,
      `锦里人家`,
      `蜀绣坊`,
      `糖油果子`,
      `龙抄手`,
      `张飞牛肉`,
      `陈麻婆`,
      `赖汤圆`,
      `钟水饺`,
    ],
    s = [
      `听雨轩`,
      `竹里馆`,
      `憩园`,
      `宽坐`,
      `窄居`,
      `井庐`,
      `青砖小院`,
      `半亩方塘`,
    ];
  for (let e of i) {
    (t.add(
      se({ x: e.x, width: e.w, z0: -72, z1: 72, color: e.color, band: e.band }),
    ),
      t.add(
        q({
          laneX: e.x,
          side: 1,
          laneW: e.w,
          z0: -60,
          z1: 60,
          step: 16,
          seed: e.seed,
          names: e.seed === 1 ? a : s,
          ao: n,
        }),
      ),
      t.add(
        q({
          laneX: e.x,
          side: -1,
          laneW: e.w,
          z0: -60,
          z1: 60,
          step: 16,
          seed: e.seed + 5,
          names: e.seed === 1 ? s : a,
          ao: n,
        }),
      ),
      t.add(J({ x: e.x, z: 74, ry: 0, name: e.name, w: e.w + 4 })),
      n.add(e.x - (e.w + 4) * 0.36, 74, 0.5, 0.5),
      n.add(e.x + (e.w + 4) * 0.36, 74, 0.5, 0.5));
    for (let n = -60; n <= 60; n += 20)
      t.add(
        F({
          x0: e.x - e.w / 2 + 0.3,
          z0: n,
          x1: e.x + e.w / 2 - 0.3,
          z1: n,
          count: Math.max(4, Math.round(e.w * 1.1)),
          y: 4,
          s: 0.62,
        }),
      );
    for (let r = -56; r <= 56; r += 24) {
      let i = ((r / 24) | 0) % 2 == 0 ? 1 : -1;
      (t.add(K({ x: e.x + i * (e.w / 2 - 0.9), z: r + 4, ry: 0.4 * i })),
        n.add(e.x + i * (e.w / 2 - 0.9), r + 4, 1, 1),
        t.add(
          j({
            x: e.x - i * (e.w / 2 - 0.9),
            z: r - 6,
            ry: ((i > 0 ? -1 : 1) * Math.PI) / 2,
            seed: Math.abs(Math.round(r)),
          }),
        ),
        n.add(e.x - i * (e.w / 2 - 0.9), r - 6, 1.3, 0.8));
    }
  }
  for (let e of [-1, 1])
    for (let n of [-92, 92])
      t.add(
        I({
          pts: [
            [e * 26, n - 12],
            [e * 46, n - 12],
            [e * 46, n + 12],
            [e * 26, n + 12],
            [e * 26, n - 12],
          ],
          h: 3.2,
        }),
      );
  for (let e = 0; e < 10; e++) {
    let n = i[e % 3],
      r = -60 + ((e * 41) % 120);
    t.add(
      b({
        x: n.x + (e % 2 ? 1 : -1) * (n.w / 2 + 3.2),
        z: r,
        count: 5,
        s: 0.9,
      }),
    );
  }
  for (let e = 0; e < 18; e++) {
    let n = (e % 2 ? 1 : -1) * (26 + (e % 5) * 8),
      r = -80 + ((e * 29) % 160);
    t.add(N({ x: n, z: r, h: 6 + (e % 4), seed: e }));
  }
  for (let e of i)
    for (let n of [-80, 80])
      for (let r of [-1, 1])
        t.add(
          N({
            x: e.x + r * (e.w / 2 + 2.6),
            z: n,
            h: 6.5,
            seed: Math.abs(n) + r,
          }),
        );
  return (t.add(H({ cx: 0, cz: 0, seg: 128 })), t.add(n.build()), t);
}
function X({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  w: r = 9,
  d: i = 8,
  h: a = 6.2,
  name: s = ``,
  color: c = L,
} = {}) {
  let u = new o(),
    f = C(`stone`, { color: 12103840, roughness: 0.95, repeat: 3 }),
    p = C(`stone`, { color: 10130828, roughness: 0.95, repeat: 2 }),
    m = C(`brick`, { color: 14208438, roughness: 0.9, repeat: 2 }),
    g = C(`brick`, { color: 9078911, roughness: 0.95, repeat: 2 }),
    _ = C(`wood`, { color: 6242600, roughness: 0.88, repeat: 1 }),
    v = C(`plaster`, {
      color: [14866109, 14207920, 15261126][Math.abs(Math.round(e + t)) % 3],
      roughness: 0.9,
      repeat: 2,
    }),
    y = new l({
      color: 2832194,
      emissive: 16760952,
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.35,
    });
  (u.add(d(r + 0.8, 0.4, i + 0.8, f, 0, 0.2, 0)),
    u.add(d(r + 0.12, 0.36, i + 0.12, p, 0, 0.4 + 0.18, 0)),
    u.add(d(r, a, i, v, 0, 0.4 + a / 2, 0)),
    u.add(d(r + 0.08, 0.14, i + 0.08, m, 0, 0.4 + a * 0.5, 0)),
    W(u, {
      w: r,
      d: i,
      h: a - 0.36,
      y0: 0.76,
      mat: g,
      doorHalf: r * 0.44,
      depth: 0.2,
    }),
    u.add(d(r * 0.84, 0.16, 0.34, f, 0, 0.48, i / 2 + 0.06)),
    u.add(d(r * 0.82, a * 0.4, 0.12, y, 0, 0.4 + a * 0.23, i / 2 + 0.04)));
  for (let e = 0; e <= 6; e++) {
    let t = -r * 0.41 + e * ((r * 0.82) / 6);
    u.add(d(0.08, a * 0.4, 0.16, _, t, 0.4 + a * 0.23, i / 2 + 0.06));
  }
  for (let e of [-1, 1])
    u.add(
      d(
        0.12,
        a * 0.4 + 0.2,
        0.18,
        _,
        e * (r * 0.41 + 0.06),
        0.4 + a * 0.23,
        i / 2 + 0.06,
      ),
    );
  u.add(d(r * 0.86, 0.12, 0.2, _, 0, 0.4 + a * 0.44, i / 2 + 0.06));
  for (let e = 0; e < 3; e++) {
    let t = -r * 0.3 + e * r * 0.3,
      n = U({ w: 1.5, h: 1.3, cols: 4, rows: 2, frameMat: _ });
    (n.position.set(t, 0.4 + a * 0.72, i / 2 + 0.02), u.add(n));
  }
  u.add(d(r * 0.9, 0.16, 0.95, _, 0, 0.4 + a * 0.52, i / 2 + 0.48));
  let b = E({
    w: r + 1.4,
    d: i + 1.4,
    h: 2.6,
    overhang: 1,
    color: c,
    curve: 0.5,
    rows: 8,
    cols: Math.max(14, Math.round(r * 1.9)),
  });
  if (((b.position.y = 0.4 + a), u.add(b), s)) {
    let e = x({
      text: s,
      w: Math.min(3.4, r * 0.46),
      h: 0.78,
      bg: 2103314,
      fg: 15123833,
    });
    (e.position.set(0, 0.4 + a - 0.72, i / 2 + 0.42), u.add(e));
  }
  return (
    u.add(h({ x: -r * 0.34, y: 0.4 + a - 0.5, z: i / 2 + 0.55, s: 0.62 })),
    u.add(h({ x: r * 0.34, y: 0.4 + a - 0.5, z: i / 2 + 0.55, s: 0.62 })),
    u.position.set(e, 0, t),
    (u.rotation.y = n),
    u
  );
}
function le({ pts: e, h: t = 3.8, thick: n = 0.8 } = {}) {
  let r = new o(),
    i = C(`brick`, { color: 10238764, roughness: 0.92, repeat: 4 }),
    a = C(`tile`, { color: R, roughness: 0.85, repeat: 4 });
  for (let o = 0; o < e.length - 1; o++) {
    let [s, c] = e[o],
      [l, u] = e[o + 1],
      f = Math.hypot(l - s, u - c),
      p = Math.atan2(-(u - c), l - s),
      m = d(f, t, n, i, (s + l) / 2, t / 2, (c + u) / 2);
    ((m.rotation.y = p), r.add(m));
    let h = d(f, 0.32, n + 0.4, a, (s + l) / 2, t + 0.16, (c + u) / 2);
    ((h.rotation.y = p), r.add(h));
  }
  return r;
}
function Z({
  w: e = 22,
  d: t = 14,
  h: n = 7,
  color: r = L,
  plinth: i = 1.5,
  columns: a = 8,
  plaque: s = null,
} = {}) {
  let c = new o(),
    l = C(`stone`, { color: 12103840, roughness: 0.95, repeat: 3 }),
    u = C(`wood`, { color: 9190186, roughness: 0.85, repeat: 1 }),
    f = C(`plaster`, { color: 14865076, roughness: 0.9, repeat: 2 });
  (c.add(d(e + 3, i, t + 3, l, 0, i / 2, 0)),
    c.add(
      w({ w: e * 0.4, steps: 4, rise: i / 4, tread: 0.32 }).translateZ(
        t / 2 + 1.5,
      ),
    ));
  for (let r = 0; r <= a; r++) {
    let o = -e / 2 + (r * e) / a;
    for (let e of [t / 2 - 0.4, -t / 2 + 0.4])
      c.add(g(0.26, 0.3, n, u, o, i + n / 2, e, 16));
  }
  let p = C(`brick`, { color: 13352870, roughness: 0.9, repeat: 2 }),
    m = C(`brick`, { color: 9075302, roughness: 0.95, repeat: 2 }),
    h = C(`wood`, { color: 7092774, roughness: 0.8, repeat: 1 });
  (c.add(d(e - 1.4, n * 0.88, t - 1.4, f, 0, i + n * 0.44, 0)),
    c.add(d(e - 1.3, 0.14, t - 1.3, p, 0, i + n * 0.52, 0)),
    W(c, {
      w: e - 1.4,
      d: t - 1.4,
      h: n * 0.88,
      y0: i + n * 0.02,
      mat: m,
      doorHalf: e * 0.16,
      depth: 0.22,
    }));
  let _ = Math.min(e * 0.3, 5.2),
    v = n * 0.62,
    y = (t - 1.4) / 2 + 0.02;
  (c.add(d(_ + 0.2, 0.18, 0.36, l, 0, i + 0.09, y + 0.1)),
    c.add(d(_, v, 0.16, h, 0, i + v / 2, y)));
  for (let e of [-1, 1])
    c.add(d(0.16, v + 0.2, 0.22, h, e * (_ / 2 + 0.08), i + v / 2, y + 0.03));
  c.add(d(_ + 0.5, 0.2, 0.26, h, 0, i + v + 0.1, y + 0.03));
  let b = C(`stone`, {
    color: 3812898,
    roughness: 0.6,
    metalness: 0.3,
    repeat: 1,
  });
  for (let e = 0; e < 3; e++)
    for (let t = 0; t < 3; t++)
      c.add(
        d(
          0.07,
          0.07,
          0.07,
          b,
          -_ * 0.26 + t * _ * 0.26,
          i + 1 + e * 0.55,
          y + 0.11,
        ),
      );
  for (let t = 0; t < a; t++) {
    let r = -e / 2 + ((t + 0.5) * e) / a;
    c.add(
      T({ width: (e / a) * 0.72, tiers: 2 })
        .translateX(r)
        .translateY(i + n),
    );
  }
  let S = E({
    w: e + 3.2,
    d: t + 3.2,
    h: 3.4,
    overhang: 1.2,
    color: r,
    curve: 0.42,
    rows: 12,
    cols: 30,
  });
  if (((S.position.y = i + n + 0.55), c.add(S), s)) {
    let e = x({ text: s, w: 3.6, h: 0.95, bg: 2366227, fg: 14860409 });
    (e.position.set(0, i + n * 0.74, t / 2 + 0.2), c.add(e));
  }
  return c;
}
function ue({ tiers: e = 7, baseW: t = 5.6, tierH: n = 2, color: r = R } = {}) {
  let i = new o();
  i.add(
    d(
      t + 4,
      1.2,
      t + 4,
      C(`stone`, { color: 12432546, roughness: 0.95, repeat: 3 }),
      0,
      0.6,
      0,
    ),
  );
  let a = 1.2,
    s = t;
  for (let t = 0; t < e; t++) {
    let e = n * (1 - t * 0.03);
    i.add(
      ee({ w: s, d: s, h: e, door: !0, columns: 6, lit: !0 }).translateY(a),
    );
    let r = P({ w: s, d: s, tiers: 5, step: 0.2, thick: 0.13 });
    ((r.position.y = a + e), i.add(r), (a += e + 0.42), (s *= 0.9));
  }
  let c = oe({ w: s + 1, d: s + 1, h: 2.4, color: r, finialH: 1.4 });
  ((c.position.y = a + 1.2), i.add(c));
  let l = C(`stone`, {
    color: 13349754,
    roughness: 0.45,
    metalness: 0.55,
    repeat: 1,
  });
  return (i.add(u(0.34, l, 0, a + 3.8, 0)), i);
}
function Q(e) {
  let t = new o();
  t.add(M({ w: 400, d: 400, color: 10130828, cell: 1.2 }));
  let n = V(0.88),
    r = G(e, { radius: 230, style: `ancient`, avoidR: 44 });
  t.add(r.group);
  let i = _(120, 27, { color: 10130828, cell: 1.2, y: 0.05 });
  (i.position.set(22, 0.05, 0), (i.receiveShadow = !0), t.add(i));
  let a = _(120, 2.4, { color: 8157552, cell: 2.4, y: 0.062 });
  (a.position.set(22, 0.062, 0), t.add(a));
  let s = [
      `方所`,
      `无早`,
      `Line Friends`,
      `星巴克臻选`,
      `蓝蛙`,
      `野兽派`,
      `钟书阁`,
      `MIU MIU`,
      `GUCCI`,
      `茑屋`,
      `喜茶`,
      `气味图书馆`,
    ],
    c = 0;
  for (let e = -2; e <= 46; e += 12)
    (t.add(
      X({
        x: e,
        z: -12,
        ry: 0,
        w: 9.4,
        d: 9,
        h: 6.2,
        name: s[c++ % s.length],
        color: [L, z, 5920334][c % 3],
      }),
    ),
      n.add(e, -12, 5.2, 5.2));
  for (let e = -2; e <= 46; e += 12)
    (t.add(
      X({
        x: e,
        z: 12,
        ry: Math.PI,
        w: 9.4,
        d: 9,
        h: 6.2,
        name: s[c++ % s.length],
        color: [z, L, 5657160][c % 3],
      }),
    ),
      n.add(e, 12, 5.2, 5.2));
  for (let e = -20; e <= 20; e += 13)
    (t.add(
      X({
        x: 56,
        z: e,
        ry: -Math.PI / 2,
        w: 9,
        d: 8.4,
        h: 6,
        name: s[c++ % s.length],
        color: [L, 5525577, z][c % 3],
      }),
    ),
      n.add(56, e, 4.8, 4.8));
  (t.add(J({ x: -14, z: 0, ry: Math.PI / 2, name: `太古里`, w: 9, color: R })),
    n.add(-14, 0, 2.2, 3.2));
  let l = new o();
  l.add(
    le({
      pts: [
        [-32, -28],
        [32, -28],
        [32, 28],
        [-32, 28],
        [-32, -28],
      ],
      h: 3.8,
      thick: 0.8,
    }),
  );
  let u = Z({
    w: 18,
    d: 7,
    h: 5.4,
    color: L,
    plinth: 0.8,
    columns: 6,
    plaque: `大慈寺`,
  });
  (u.position.set(0, 0, 21), l.add(u));
  let f = Z({
    w: 26,
    d: 15,
    h: 7.4,
    plinth: 1.6,
    columns: 9,
    plaque: `大雄宝殿`,
  });
  (f.position.set(0, 0, -2), l.add(f));
  let p = ue({ tiers: 7, baseW: 5.6, tierH: 2 });
  (p.position.set(0, 0, -21), l.add(p));
  for (let e of [-1, 1]) {
    let t = Z({ w: 12, d: 7, h: 4.6, plinth: 0.9, columns: 4 });
    (t.position.set(e * 20, 0, 4), l.add(t));
  }
  (l.position.set(-38, 0, 30), t.add(l), n.add(-38, 30, 22, 22));
  for (let e of [
    { x: 32, z: -66, w: 16, d: 16, h: 86, glass: 2898506 },
    { x: -40, z: -70, w: 14, d: 14, h: 64, glass: 3358796 },
  ]) {
    t.add(
      d(
        e.w + 10,
        8,
        e.d + 10,
        C(`stone`, { color: 12103324, roughness: 0.85, repeat: 4 }),
        e.x,
        4,
        e.z,
      ),
    );
    let n = new o();
    (n.add(de(e)), n.position.set(e.x, 8, e.z), t.add(n));
  }
  for (let e = -10; e <= 52; e += 8)
    (t.add(N({ x: e, z: -18.5, h: 6.5, seed: Math.round(e) })),
      t.add(N({ x: e + 4, z: 18.5, h: 6.2, seed: Math.round(e) + 3 })));
  for (let e = 0; e < 18; e++) {
    let n = (e / 18) * Math.PI * 2;
    t.add(
      N({ x: Math.cos(n) * 74, z: Math.sin(n) * 74, h: 7 + (e % 3), seed: e }),
    );
  }
  for (let e = -6; e <= 50; e += 14) t.add(v({ x: e, z: 0, h: 4.2 }));
  for (let e = 2; e <= 44; e += 10)
    (t.add(K({ x: e, z: 0, ry: 0 })), n.add(e, 0, 1.1, 1.1));
  return (t.add(H({ cx: 20, cz: 0, seg: 128 })), t.add(n.build()), t);
}
function de(e) {
  return f({
    w: e.w,
    d: e.d,
    h: e.h,
    glass: C(`plaster`, { color: e.glass, roughness: 0.28, metalness: 0.35 }),
    frame: C(`stone`, { color: 7301728, roughness: 0.7 }),
    crown: !0,
    taper: 0,
  });
}
function $({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  w: r = 12,
  d: i = 8,
  h: a = 3.1,
  color: s = B,
} = {}) {
  let c = new o(),
    l = C(`plaster`, { color: 13812642, roughness: 0.95, repeat: 2 }),
    u = C(`wood`, { color: 7096881, roughness: 0.9, repeat: 1 }),
    f = C(`stone`, { color: 11445907, roughness: 0.95, repeat: 3 }),
    p = C(`stone`, { color: 10130828, roughness: 0.95, repeat: 2 }),
    m = C(`brick`, { color: 13221796, roughness: 0.9, repeat: 2 }),
    h = C(`stone`, {
      color: 3812898,
      roughness: 0.6,
      metalness: 0.3,
      repeat: 1,
    });
  (c.add(d(r + 0.6, 0.4, i + 0.6, f, 0, 0.2, 0)),
    c.add(d(r + 0.1, 0.3, i + 0.1, p, 0, 0.55, 0)),
    c.add(d(r, a, i, l, 0, 0.4 + a / 2, 0)),
    c.add(d(r + 0.06, 0.12, i + 0.06, m, 0, 0.4 + a * 0.58, 0)));
  let _ = Math.max(4, Math.round(r / 1.1));
  for (let e = 0; e <= _; e++) {
    let t = -r / 2 + (r / _) * e;
    c.add(g(0.04, 0.04, a, u, t, 0.4 + a / 2, i / 2 + 0.03, 16));
  }
  for (let e of [-r / 2 + 0.14, r / 2 - 0.14])
    for (let t of [i / 2 + 0.05, -i / 2 - 0.05])
      c.add(g(0.09, 0.1, a, u, e, 0.4 + a / 2, t, 16));
  let v = Math.max(3, Math.round(r / 1.6));
  for (let e = 0; e <= v; e++) {
    let t = -r / 2 + (e * r) / v;
    c.add(d(0.14, 0.14, 0.6, u, t, 0.4 + a - 0.05, i / 2 + 0.22));
  }
  let y = E({
    w: r + 1.6,
    d: i + 1.6,
    h: 2.3,
    overhang: 1,
    color: s,
    curve: 0.18,
    rows: 16,
    cols: Math.max(20, Math.round(r * 3)),
  });
  ((y.position.y = 0.4 + a),
    c.add(y),
    c.add(d(r + 0.4, 0.16, 0.3, u, 0, 0.4 + a - 0.08, i / 2 + 0.18)));
  let b = 1.5;
  (c.add(d(1.74, 0.16, 0.34, f, 0, 0.48, i / 2 + 0.06)),
    c.add(
      d(
        b,
        2.1,
        0.14,
        C(`wood`, { color: 4864552, roughness: 0.9, repeat: 1 }),
        0,
        1.4500000000000002,
        i / 2 + 0.02,
      ),
    ));
  for (let e of [-1, 1])
    c.add(
      d(
        0.12,
        2.2600000000000002,
        0.2,
        u,
        e * 0.81,
        1.4500000000000002,
        i / 2 + 0.04,
      ),
    );
  c.add(d(1.9, 0.16, 0.22, u, 0, 2.58, i / 2 + 0.04));
  for (let e = 0; e < 3; e++)
    for (let t = 0; t < 3; t++)
      c.add(
        d(
          0.06,
          0.06,
          0.06,
          h,
          -0.39 + t * b * 0.26,
          1.25 + e * 0.45,
          i / 2 + 0.09,
        ),
      );
  for (let e of [-1, 1]) {
    let t = U({ w: 1.1, h: 0.9, cols: 3, rows: 2, frameMat: u });
    (t.position.set(e * r * 0.3, 0.4 + a * 0.62, i / 2 + 0.02), c.add(t));
  }
  return (c.position.set(e, 0, t), (c.rotation.y = n), c);
}
function fe({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  name: r = `杜甫草堂`,
  color: i = R,
} = {}) {
  let a = new o(),
    s = C(`wood`, { color: 9190186, roughness: 0.85, repeat: 1 }),
    c = C(`stone`, { color: 12103840, roughness: 0.95, repeat: 3 });
  a.add(d(6, 0.6, 6, c, 0, 0.3, 0));
  for (let e of [-2.2, 2.2])
    for (let t of [-2.2, 2.2]) a.add(g(0.2, 0.22, 3, s, e, 1.9, t, 16));
  a.add(d(5.2, 0.28, 5.2, s, 0, 3.3, 0));
  let l = E({
    w: 5.6,
    d: 5.6,
    h: 1.8,
    overhang: 0.9,
    color: i,
    curve: 0.45,
    rows: 7,
    cols: 22,
    finial: !0,
    finialH: 1.2,
  });
  ((l.position.y = 3.5), a.add(l), a.add(d(1.3, 2.3, 0.34, c, 0, 1.6, 0)));
  let u = x({ text: r, w: 1, h: 1.8, bg: 2761752, fg: 14865318 });
  return (
    u.position.set(0, 1.7, 0.19),
    a.add(u),
    a.position.set(e, 0, t),
    (a.rotation.y = n),
    a
  );
}
function pe({
  x: t = 0,
  z: n = 0,
  ry: r = 0,
  span: i = 12,
  width: a = 2.6,
} = {}) {
  let c = new o(),
    l = C(`stone`, { color: 12169632, roughness: 0.95, repeat: 3 });
  c.add(d(i, 0.5, a, l, 0, 1.2, 0));
  for (let t = 0; t < 3; t++) {
    let n = new e(new s(i / 7, 0.34, 10, 24, Math.PI), l);
    (n.position.set(-i / 3 + (t * i) / 3, 0.95, 0),
      (n.castShadow = !0),
      c.add(n));
  }
  for (let e of [-1, 1]) {
    c.add(d(i, 0.14, 0.14, l, 0, 1.72, (e * a) / 2));
    for (let t = 0; t <= 6; t++)
      c.add(d(0.14, 0.66, 0.14, l, -i / 2 + (t * i) / 6, 1.5, (e * a) / 2));
  }
  return (c.position.set(t, 0, n), (c.rotation.y = r), c);
}
function me(t) {
  let n = new o();
  n.add(M({ w: 340, d: 340, color: 9276030, cell: 0.4 }));
  let r = V(0.9),
    i = G(t, { radius: 160, style: `garden`, avoidR: 50 });
  (n.add(i.group),
    n.add(
      I({
        pts: [
          [-52, -44],
          [52, -44],
          [52, 44],
          [-52, 44],
          [-52, -44],
        ],
        h: 3.4,
        thick: 0.7,
      }),
    ));
  let s = _(102, 86, { color: 9276030, cell: 0.4, y: 0.04 });
  (s.position.set(0, 0.04, 0), (s.receiveShadow = !0), n.add(s));
  let c = new o(),
    l = C(`wood`, { color: 7096881, roughness: 0.9, repeat: 1 });
  for (let e of [-3.4, 3.4]) c.add(g(0.22, 0.24, 3.4, l, e, 1.7, 0, 16));
  c.add(d(8, 0.28, 0.3, l, 0, 3.3, 0));
  let u = E({
    w: 8.6,
    d: 2.6,
    h: 1,
    overhang: 0.7,
    color: B,
    curve: 0.2,
    rows: 6,
    cols: 20,
  });
  ((u.position.y = 3.4), c.add(u));
  let f = x({ text: `杜甫草堂`, w: 3.4, h: 0.85, bg: 2366227, fg: 14860409 });
  (f.position.set(0, 2.55, 0.28),
    c.add(f),
    c.position.set(0, 0, 43),
    n.add(c),
    n.add($({ x: 0, z: -6, w: 16, d: 9, h: 3.2 })),
    n.add($({ x: -15, z: -8, ry: Math.PI / 2, w: 10, d: 7, h: 2.9 })),
    n.add($({ x: 15, z: -8, ry: -Math.PI / 2, w: 10, d: 7, h: 2.9 })),
    n.add(fe({ x: -18, z: 14, ry: 0.3 })));
  let v = y({ rx: 15, rz: 9, y: 0.07 });
  ((v.position.x = 22), (v.position.z = -24), n.add(v));
  let S = C(`stone`, { color: 11051149, roughness: 0.95, repeat: 3 });
  for (let e = 0; e < 30; e++) {
    let t = (e / 30) * Math.PI * 2,
      r = d(
        1.6,
        0.5,
        0.7,
        S,
        22 + Math.cos(t) * 15,
        0.25,
        -24 + Math.sin(t) * 9,
      );
    ((r.rotation.y = -t), n.add(r));
  }
  n.add(pe({ x: 22, z: -24, ry: Math.PI / 2, span: 20, width: 2.4 }));
  let w = C(`plaster`, { color: 6261333, roughness: 0.9, repeat: 1 });
  for (let t = 0; t < 16; t++) {
    let r = (t / 16) * Math.PI * 2,
      i = 3 + (t % 4) * 2.6,
      o = new e(new a(0.9, 24), w);
    ((o.rotation.x = -Math.PI / 2),
      o.position.set(22 + Math.cos(r) * i, 0.1, -24 + Math.sin(r) * i * 0.6),
      n.add(o));
  }
  let T = C(`stone`, { color: 11577489, roughness: 0.95, repeat: 8 });
  (n.add(m(0, 42, 0, 2, 2.6, 0.06, T)),
    n.add(m(0, 0, -16, 12, 2.4, 0.06, T)),
    n.add(m(0, 0, 18, -16, 2.4, 0.06, T)),
    n.add(m(-16, 12, -30, 30, 2.2, 0.06, T)));
  for (let e = 0; e < 64; e++) {
    let t = (e / 64) * Math.PI * 2,
      r = 30 + ((e * 17) % 16),
      i = Math.cos(t) * r,
      a = Math.sin(t) * r * 0.82;
    (Math.abs(i) < 22 && a < 0 && a > -34) ||
      n.add(b({ x: i, z: a, count: 4 + (e % 3), s: 0.9 + (e % 4) * 0.1 }));
  }
  for (let e = 0; e < 16; e++) {
    let t = -38 + ((e * 23) % 76),
      r = -30 + ((e * 31) % 60);
    (Math.abs(t) < 20 && Math.abs(r) < 12) ||
      n.add(b({ x: t, z: r, count: 5, s: 1 }));
  }
  for (let e = 0; e < 34; e++) {
    let t = (e / 34) * Math.PI * 2,
      r = 24 + ((e * 13) % 40),
      i = Math.cos(t) * r,
      a = Math.sin(t) * r * 0.9;
    (Math.abs(i) < 20 && a < 0 && a > -34) ||
      n.add(N({ x: i, z: a, h: 7 + (e % 5), seed: e }));
  }
  (n.add(N({ x: -30, z: 26, h: 11, s: 1.5, seed: 99 })),
    n.add(p({ x: 12, z: 6, s: 1.1 })));
  for (let e of [-1, 1]) n.add(h({ x: e * 27, y: 3.2, z: 41, s: 0.8 }));
  return (
    n.add(F({ x0: -6, z0: 4, x1: 6, z1: 4, count: 6, y: 3.6, s: 0.7 })),
    n.add(H({ cx: 0, cz: 0, seg: 128 })),
    r.add(0, 43, 4.6, 1.6),
    r.add(0, -6, 9, 6),
    r.add(-15, -8, 6, 6),
    r.add(15, -8, 6, 6),
    r.add(-18, 14, 4, 4),
    r.add(22, -24, 15, 9),
    n.add(r.build()),
    n
  );
}
var he = {
  buildKuanzhaiDistrict: Y,
  buildTaikooDistrict: Q,
  buildDufuDistrict: me,
};
export {
  he as CHENGDU_HEROES,
  me as buildDufuDistrict,
  Y as buildKuanzhaiDistrict,
  Q as buildTaikooDistrict,
};

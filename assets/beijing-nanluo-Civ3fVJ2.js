import {
  I as e,
  L as t,
  O as n,
  X as r,
  f as i,
  k as a,
  ot as o,
  p as s,
  z as c,
} from "./three-vendor-DY0bgGWj.js";
import { B as l, C as u, E as d, O as f, R as p } from "./index-B4hg1884.js";
import { a as m, n as h, r as g } from "./materials-XGWtRqu5.js";
import { n as _ } from "./roof-C8oXb6Q0.js";
import { c as v, i as y } from "./parts-CgHfPf_A.js";
var b = new c({
  color: 2761504,
  emissive: 16764810,
  emissiveIntensity: 1.2,
  roughness: 0.6,
  side: 2,
});
function x(e) {
  return (
    e.traverse((e) => {
      e.isMesh &&
        e.material &&
        !Array.isArray(e.material) &&
        e.material.color &&
        e.material.color.getHex() === 2761504 &&
        e.material.emissive &&
        (e.material = b);
    }),
    e
  );
}
function S() {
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
  let i = new s(e);
  return ((i.colorSpace = r), i);
}
function C(r = 0.9) {
  let a = [],
    o = [],
    s = new t({
      map: S(),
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
var w = 9276805,
  T = 8224118,
  E = 6053206,
  D = 10985360,
  O = 14209732,
  ee = 9067062,
  k = 4861984,
  A = 10108716,
  j = (e = w, t = 3) => g(`brick`, { color: e, roughness: 0.95, repeat: t }),
  M = (e = E, t = 4) => g(`tile`, { color: e, roughness: 0.86, repeat: t }),
  N = (e = D, t = 3) => g(`stone`, { color: e, roughness: 0.93, repeat: t }),
  P = (e = O, t = 3) => g(`plaster`, { color: e, roughness: 0.92, repeat: t }),
  F = (e = ee, t = 1) => g(`wood`, { color: e, roughness: 0.8, repeat: t });
function te(e) {
  let t = e >>> 0 || 1;
  return () => (
    (t = (Math.imul(t, 1664525) + 1013904223) >>> 0),
    t / 4294967296
  );
}
function I(e, t, n, r, i, a, o, s) {
  let c = p(t, n, { color: a, cell: o, y: s });
  return ((c.position.x = r), (c.position.z = i), e.add(c), c);
}
function L(e, t, n, r, i, a, o, s = 4, c = 3) {
  let l = h({ w: t, h: n, cols: s, rows: c });
  return (l.position.set(r, i, a), (l.rotation.y = o), e.add(l), l);
}
function R(e, t, n, r, i, a, o) {
  let s = m(n);
  return (s.position.set(r, i, a), (s.rotation.y = o), e.add(s), s);
}
function z({ x: e, y: t, z: n, s: r = 0.8 }) {
  let i = new a();
  i.add(f(0.012 * r, 0.012 * r, 0.5 * r, u.woodDark, 0, 0.25 * r, 0, 4));
  let o = l(0.27 * r, u.lantern, 0, -0.27 * r, 0, 8);
  return (
    (o.scale.y = 1.25),
    i.add(o),
    i.add(f(0.13 * r, 0.17 * r, 0.07 * r, u.woodDark, 0, 0.02 * r, 0, 6)),
    i.add(f(0.16 * r, 0.1 * r, 0.06 * r, u.woodDark, 0, -0.57 * r, 0, 6)),
    i.position.set(e, t, n),
    i
  );
}
function B(e, t, n, r, i, a = u.red) {
  (e.add(d(0.5, 0.05, 0.05, F(k), n - t * 0.22, r, i)),
    e.add(d(0.05, 1.05, 0.42, a, n - t * 0.42, r - 0.58, i)));
}
function V({ x: t, z: n, ry: r = 0 }) {
  let i = new a(),
    s = g(`wood`, { color: 2829104, roughness: 0.8, repeat: 1 }),
    c = g(`stone`, {
      color: 10133670,
      roughness: 0.45,
      metalness: 0.55,
      repeat: 1,
    });
  for (let t of [-0.55, 0.55]) {
    let n = new e(new o(0.33, 0.03, 5, 14), s);
    ((n.rotation.y = Math.PI / 2),
      n.position.set(0, 0.33, t),
      (n.castShadow = !0),
      (n.receiveShadow = !0),
      i.add(n));
  }
  return (
    i.add(d(0.05, 0.06, 1.12, c, 0, 0.5, 0)),
    i.add(d(0.05, 0.42, 0.05, c, 0, 0.66, 0.34)),
    i.add(d(0.06, 0.07, 0.36, F(k), 0, 0.72, 0.36)),
    i.add(d(0.52, 0.05, 0.05, c, 0, 0.74, 0.56)),
    i.add(d(0.05, 0.4, 0.05, c, 0, 0.56, -0.5)),
    i.position.set(t, 0, n),
    (i.rotation.y = r),
    i
  );
}
var H = [
    `南锣书店`,
    `老北京酸奶`,
    `爆肚冯`,
    `文宇奶酪`,
    `稻香村`,
    `胡同咖啡`,
    `剪纸坊`,
    `糖人张`,
    `景泰蓝`,
    `京绣坊`,
    `炸酱面`,
    `豆汁焦圈`,
    `面人郎`,
    `步瀛斋`,
    `茶汤李`,
    `奶酪魏`,
    `同仁堂`,
    `瑞蚨祥`,
  ],
  U = 0,
  W = 1;
function G({ side: e, zc: t, w: n, seed: r }) {
  let i = te(r),
    o = new a(),
    s = (-e * Math.PI) / 2,
    c = 3.4 + i() * 0.9,
    l = i() < 0.55 ? `shop` : `gate`;
  I(o, 14, n - 1.2, e * 13.5, t, 10393481, 0.5, 0.085);
  let f = e * 18.4,
    p = Math.max(4, n - 4.5),
    m = 3.2 + i() * 0.5;
  o.add(d(5.2, m, p, j(9079426, 3), f, m / 2 + 0.08, t));
  let h = f - (5.2 / 2) * e,
    g = Math.max(1, Math.round(p / 3.2));
  for (let n = 0; n < g; n++) {
    let r = t - p / 2 + (n + 0.5) * (p / g);
    L(o, Math.min(1.4, (p / g) * 0.55), 1.5, h - e * 0.05, m * 0.55, r, s);
  }
  let v = _({
    w: 6.4,
    d: p + 1.1,
    h: 1.3 + i() * 0.4,
    overhang: 0.5,
    topW: 0,
    topD: p * 0.5,
    rows: 5,
    cols: Math.max(7, Math.round(p * 0.9) + 5),
    color: E,
    curve: 0.28,
  });
  if ((v.position.set(f, m + 0.08, t), o.add(v), l === `shop`)) {
    let r = 3.3 + i() * 0.7,
      a = e * 8.5;
    o.add(d(5, r, n - 0.7, j(9211012, 3), a, r / 2 + 0.08, t));
    let c = _({
      w: 6.5,
      d: n - 0.7 + 0.9,
      h: 1.3 + i() * 0.5,
      overhang: 0.5,
      topW: 0,
      topD: (n - 0.7) * 0.55,
      rows: 5,
      cols: Math.max(9, Math.round(n * 1.05)),
      color: E,
      curve: 0.26,
    });
    (c.position.set(a, r + 0.08, t), o.add(c));
    let l = e * 5.95;
    o.add(d(0.14, 2.2, 1.25, u.woodDark, l, 1.1, t));
    for (let n of [-1, 1])
      (o.add(d(0.14, 1.55, 1.5, u.winWarm, l, 1.72, t + n * 1.5)),
        L(o, 1.45, 1.5, l - e * 0.09, 1.72, t + n * 1.5, s, 4, 3));
    o.add(d(0.3, 0.35, n - 0.7, F(A, 1), l, r - 0.18, t));
    let f = H[U++ % H.length];
    R(
      o,
      f,
      { w: 2.8, h: 0.72, bg: 2365968, fg: 14266974 },
      l - e * 0.12,
      r * 0.8,
      t,
      s,
    );
    for (let n of [-1, 1])
      o.add(z({ x: l - e * 0.4, y: r * 0.92, z: t + n * 1.9, s: 0.85 }));
    (i() < 0.6 &&
      B(o, e, l - e * 0.1, r * 0.86, t + (i() < 0.5 ? -1 : 1) * (n * 0.42)),
      o.add(d(0.9, 0.14, 2.4, N(), e * 5.65, 0.07, t)));
  } else {
    let r = 2.6,
      a = e * 6,
      l = (n - r) / 2;
    for (let e of [-1, 1]) {
      let n = t + e * (r / 2 + l / 2);
      (o.add(d(0.5, c, l, j(), a, c / 2 + 0.08, n)),
        o.add(d(0.78, 0.28, l, M(), a, c + 0.14, n)));
    }
    for (let e of [-1, 1])
      o.add(
        d(0.55, c + 0.55, 0.5, j(T), a, (c + 0.55) / 2 + 0.08, t + (e * r) / 2),
      );
    o.add(d(0.58, 0.5, 3.6, F(A, 1), a, c + 0.15, t));
    let u = _({
      w: 2.4,
      d: 4.800000000000001,
      h: 0.9,
      overhang: 0.45,
      topW: 0,
      topD: 3.2 * 0.9,
      rows: 4,
      cols: 10,
      color: E,
      curve: 0.35,
    });
    (u.position.set(a, c + 0.42, t), o.add(u));
    for (let n of [-1, 1])
      o.add(
        d(0.12, 2.5, r / 2 - 0.12, F(A, 1), e * 5.94, 1.3, t + (r / 4) * n),
      );
    for (let n = 0; n < 3; n++)
      o.add(d(0.34, 0.14, 3.2, N(), e * (5.25 + n * 0.3), 0.07 + n * 0.15, t));
    R(
      o,
      String(W++).padStart(2, `0`),
      { w: 0.55, h: 0.4, bg: 2106410, fg: 14144198 },
      e * 5.88,
      c * 0.7,
      t + r / 2 + l * 0.28 + 0.35,
      s,
    );
    let f = e * 8.8;
    if (
      (o.add(d(0.4, 2.5, 3, j(9079426), f, 1.33, t)),
      o.add(d(0.52, 0.22, 3.4, M(), f, 2.6, t)),
      o.add(d(0.06, 1.4, 1.6, P(14736075), f - e * 0.22, 1.3, t)),
      n >= 11.5 && i() < 0.55)
    ) {
      let r = 3.4,
        a = i() < 0.5 ? [-1, 1] : [i() < 0.5 ? -1 : 1];
      for (let i of a) {
        let a = t + i * (n / 2 - r / 2 - 0.6);
        o.add(d(7, 2.9, r, j(9079426), e * 9.8, 1.53, a));
        let s = _({
          w: 8,
          d: 4.4,
          h: 1.1,
          overhang: 0.4,
          topW: 7 * 0.55,
          topD: 0,
          rows: 3,
          cols: 10,
          color: E,
          curve: 0.25,
        });
        (s.position.set(e * 9.8, 2.98, a), o.add(s));
      }
    }
  }
  return ((o.name = l === `shop` ? `unit-shop` : `unit-gate`), o);
}
function K({ side: e, zc: t, name: n }) {
  let r = new a();
  r.name = `paifang`;
  let i = F(A, 1),
    o = g(`wood`, { color: 3103318, roughness: 0.8, repeat: 1 }),
    s = e * 6.2,
    c = 4.4;
  for (let e of [-3, -1, 1, 3]) {
    let n = t + e;
    (r.add(f(0.16, 0.19, c, i, s, c / 2, n, 10)),
      r.add(d(0.62, 0.36, 0.62, N(), s, 0.18, n)));
  }
  (r.add(d(0.5, 0.35, 7, o, s, 3.9000000000000004, t)),
    r.add(d(0.4, 0.3, 7, o, s, 3.2500000000000004, t)));
  for (let [e, n] of [
    [0, 3],
    [-2, 1.6],
    [2, 1.6],
  ]) {
    let i = _({
      w: 2.2,
      d: n + 0.8,
      h: 0.7,
      overhang: 0.35,
      topW: 0,
      topD: n * 0.4,
      rows: 3,
      cols: 8,
      color: E,
      curve: 0.4,
    });
    (i.position.set(s, 4.3500000000000005, t + e), r.add(i));
  }
  return (
    R(
      r,
      n,
      { w: 2.2, h: 0.66, bg: 2042404, fg: 14201962 },
      s - e * 0.28,
      3.45,
      t,
      (-e * Math.PI) / 2,
    ),
    r.add(z({ x: s - e * 0.9, y: 3.0000000000000004, z: t + 1, s: 0.8 })),
    r.add(z({ x: s - e * 0.9, y: 3.0000000000000004, z: t - 1, s: 0.8 })),
    r
  );
}
function q({ side: e, zc: t, name: n }) {
  let r = new a();
  r.name = `brick-gate`;
  let i = e * 6.2;
  for (let e of [-2.6, 2.6])
    (r.add(d(1.2, 4, 1.2, j(), i, 2, t + e)),
      r.add(d(1.42, 0.3, 1.42, N(), i, 4.15, t + e)));
  (r.add(d(1.4, 0.85, 6.4, j(T), i, 3.58, t)),
    r.add(d(1.05, 2.4, 3.2, j(T), i, 1.2, t)));
  for (let n of [-1, 1])
    r.add(d(0.1, 2.3, 1.45, F(A, 1), i - e * 0.55, 1.2, t + n * 0.78));
  let o = _({
    w: 3,
    d: 7.4,
    h: 1,
    overhang: 0.5,
    topW: 0,
    topD: 4.5,
    rows: 4,
    cols: 14,
    color: E,
    curve: 0.32,
  });
  return (
    o.position.set(i, 4.2, t),
    r.add(o),
    R(
      r,
      n,
      { w: 2, h: 0.6, bg: 2042404, fg: 14201962 },
      i - e * 0.62,
      3.58,
      t,
      (-e * Math.PI) / 2,
    ),
    r
  );
}
function J(e, t, n, r, i, o = 4.3, s = 0.8) {
  let c = new a();
  for (let a = 0; a < i; a++) {
    let l = (a + 0.5) / i,
      u = Math.sin(l * Math.PI) * 0.5;
    c.add(z({ x: e + (n - e) * l, y: o - u, z: t + (r - t) * l, s }));
  }
  let l = Math.hypot(n - e, r - t),
    f = d(l, 0.04, 0.04, u.woodDark, (e + n) / 2, o + 0.28, (t + r) / 2);
  return ((f.rotation.y = Math.atan2(-(r - t), n - e)), c.add(f), c);
}
function Y({ z: e = 0, span: t = 10.5, h: n = 5.4 }) {
  let r = new a();
  r.name = `overpass`;
  let i = t / 2;
  for (let e of [-1, 1])
    (r.add(d(0.7, n, 0.7, N(), e * i, n / 2, 0)),
      r.add(d(1.05, 0.4, 1.05, N(9274999), e * i, 0.2, 0)));
  (r.add(d(t + 0.9, 0.5, 0.5, F(A, 1), 0, n - 0.3, 0)),
    r.add(d(t - 1.8, 0.16, 0.32, F(k, 1), 0, n - 0.8, 0)));
  let o = _({
    w: t + 1.4,
    d: 2,
    h: 1,
    overhang: 0.55,
    topW: 0,
    topD: 1,
    rows: 3,
    cols: 16,
    color: E,
    curve: 0.4,
  });
  ((o.position.y = n), r.add(o));
  for (let e of [-1, 1])
    r.add(z({ x: e * (i - 1.1), y: n - 1.2, z: 0.3, s: 0.75 }));
  return ((r.position.z = e), r);
}
function X({ x: e = 0, z: t = 0, seed: n = 0, h: r = 7.6, pit: i = 1.3 }) {
  let o = new a();
  (o.add(d(i, 0.26, i, N(11116945), 0, 0.13, 0)),
    o.add(d(i - 0.3, 0.3, i - 0.3, N(5719606), 0, 0.15, 0)));
  let s = y({ x: 0, z: 0, h: r, s: 0.95, seed: n });
  return (
    (s.position.y = 0.14),
    o.add(s),
    o.position.set(e, 0, t),
    (o.rotation.y = n * 0.6),
    o
  );
}
function Z({ x: e, z: t, ry: n = 0 }) {
  let r = new a();
  ((r.name = `breakfast`),
    r.add(d(2, 0.9, 1, F(9069632, 1), 0, 0.45, 0)),
    r.add(d(2.2, 0.08, 1.15, F(k, 1), 0, 0.92, 0)));
  for (let [e, t] of [
    [-0.95, -0.45],
    [0.95, -0.45],
    [-0.95, 0.45],
    [0.95, 0.45],
  ])
    r.add(f(0.04, 0.04, 2.1, F(k, 1), e, 1.05, t, 6));
  r.add(d(2.4, 0.06, 1.4, P(11680814), 0, 2.05, 0));
  for (let e of [-0.55, 0.1, 0.7])
    r.add(f(0.18, 0.2, 0.16, F(10847066), e, 1.02, 0.1, 6));
  return (r.position.set(e, 0, t), (r.rotation.y = n), r);
}
function ne({ x: e, z: t, ry: n = 0 }) {
  let r = new a();
  ((r.name = `repair`),
    r.add(d(1.6, 0.75, 0.9, F(8016431, 1), 0, 0.4, 0)),
    r.add(d(1.75, 0.08, 1, F(k, 1), 0, 0.8, 0)));
  for (let e of [-0.7, 0.7]) r.add(d(0.08, 1.4, 0.08, F(k, 1), e, 0.7, -0.3));
  return (
    r.add(d(1.5, 0.6, 0.1, F(5913122, 1), 0, 1.35, -0.32)),
    r.add(f(0.03, 0.03, 0.9, N(10133670), 0.6, 0.45, 0.35, 6)),
    r.position.set(e, 0, t),
    (r.rotation.y = n),
    r
  );
}
function re(e, t) {
  let n = j(w, 3),
    r = M(),
    i = t.side * 23;
  for (let a of [-1, 1]) {
    let o = t.zc + a * 3.25;
    (e.add(d(34, 3.2, 0.3, n, i, 1.6 + 0.08, o)),
      e.add(d(34.2, 0.24, 0.44, r, i, 3.35, o)));
  }
}
var Q = [
  { side: -1, zc: -140, name: `菊儿胡同`, type: `paifang` },
  { side: -1, zc: -20, name: `秦老胡同`, type: `brick` },
  { side: -1, zc: 100, name: `大兴胡同`, type: `paifang` },
  { side: 1, zc: -80, name: `后圆恩寺胡同`, type: `brick` },
  { side: 1, zc: 40, name: `前圆恩寺胡同`, type: `paifang` },
  { side: 1, zc: 160, name: `东旺胡同`, type: `brick` },
];
function $(e, t, n) {
  for (let r of Q) if (r.side === e && Math.abs(t - r.zc) < 5 + n) return !0;
  return !1;
}
function ie(e) {
  let t = new a();
  ((t.name = `beijing-nanluo`),
    (U = 0),
    (W = 1),
    t.add(v({ w: 210, d: 436, cell: 9, color: 8222314, y: -0.05 })),
    t.add(v({ w: 48, d: 424, cell: 0.5, color: 9144189, y: 0 })),
    I(t, 8, 384, 0, 0, 9407361, 0.55, 0.062),
    I(t, 2, 384, -5, 0, 11643286, 0.45, 0.072),
    I(t, 2, 384, 5, 0, 11643286, 0.45, 0.072));
  for (let e of Q)
    (I(t, 40, 6, e.side * 26, e.zc, 9933194, 0.55, 0.062),
      I(t, 40, 0.4, e.side * 26, e.zc - 3.1, 11643286, 0.4, 0.07),
      I(t, 40, 0.4, e.side * 26, e.zc + 3.1, 11643286, 0.4, 0.07),
      re(t, e));
  for (let e of [-1, 1]) {
    let n = Q.filter((t) => t.side === e)
        .map((e) => e.zc)
        .sort((e, t) => e - t),
      r = [],
      i = -188;
    for (let e of n) (r.push([i, e - 5]), (i = e + 5));
    r.push([i, 188]);
    let a = e > 0 ? 1e3 : 500;
    for (let [n, i] of r) {
      let r = i - n;
      if (r < 6) continue;
      let o = Math.max(1, Math.round(r / 12.5)),
        s = r / o;
      for (let r = 0; r < o; r++) {
        let i = n + s * (r + 0.5),
          o = Math.min(s - 0.7, 15);
        t.add(G({ side: e, zc: i, w: o, seed: (a += 17) }));
      }
    }
  }
  for (let e of Q) t.add(e.type === `paifang` ? K(e) : q(e));
  let n = 0;
  for (let e of [-1, 1])
    for (let r = -182; r <= 182; r += 14)
      $(e, r, 5) ||
        (t.add(
          X({
            x: e * 5.1,
            z: r,
            h: 7.6 + (Math.abs(r) % 3),
            seed: (e > 0 ? 7 : 3) + Math.round(r),
          }),
        ),
        n++);
  for (let e = 0; e < 18; e++) {
    let n = e % 2 ? 1 : -1,
      r = -172 + ((e * 47) % 344);
    $(n, r, 4) ||
      t.add(V({ x: n * 4.55, z: r, ry: Math.PI / 2 + 0.12 * ((e % 3) - 1) }));
  }
  let r = 0;
  for (let e of [-1, 1])
    for (let n = -168; n <= 168; n += 46) {
      if ($(e, n, 6)) continue;
      let i = e * 4.35,
        a = e > 0 ? -Math.PI / 2 : Math.PI / 2;
      (t.add(r % 2 == 0 ? Z({ x: i, z: n, ry: a }) : ne({ x: i, z: n, ry: a })),
        r++);
    }
  {
    let e = C(0.5);
    for (let t of [-1, 1]) {
      e.add(t * 8.6, 0, 2.4, 190, 0.045);
      for (let n = -182; n <= 182; n += 14)
        $(t, n, 5) || e.add(t * 5.1, n, 1.6, 1.6, 0.05);
      for (let n = -168; n <= 168; n += 46)
        $(t, n, 6) || e.add(t * 4.35, n, 1.7, 1.1, 0.05);
    }
    for (let t of Q) e.add(t.side * 26, t.zc, 20, 3.2, 0.045);
    let n = e.build(`nanluo-ao`);
    n && t.add(n);
  }
  let i = 0;
  for (let e = -180; e <= 180; e += 23)
    (t.add(J(-5, e, 5, e, 6, 4.35, 0.8)), (i += 6));
  let o = 0;
  for (let e of [-150, -90, -30, 30, 90, 150])
    $(-1, e, 5) || $(1, e, 5) || (t.add(Y({ z: e, h: 5.4 })), o++);
  return (
    x(t),
    (t.userData.nanluo = {
      trees: n,
      stalls: r,
      lanterns: i,
      gates: o,
      crowd: 0,
    }),
    t
  );
}
export { ie as build };

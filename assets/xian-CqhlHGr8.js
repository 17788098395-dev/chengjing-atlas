import {
  I as e,
  L as t,
  O as n,
  U as r,
  X as i,
  f as a,
  g as o,
  k as s,
  p as c,
  tt as l,
  u,
  x as d,
  z as f,
} from "./three-vendor-DY0bgGWj.js";
import { n as p, t as m } from "./osm-Dp4eb1iV.js";
import { n as h } from "./roof-C8oXb6Q0.js";
import {
  a as g,
  c as _,
  l as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./materials-XGWtRqu5.js";
import { c as C, r as w } from "./parts-CgHfPf_A.js";
import { j as T } from "./index-B4hg1884.js";
import { t as E } from "./real-dims-Dd9ROfQs.js";
var { box: D, cyl: O, paveRect: k, pavingMat: A } = T,
  j = [34.29, 108.9535],
  M = 200,
  N = [34.2392, 108.942],
  P = 200;
function F(e) {
  let t = e >>> 0 || 2654435769;
  return () => ((t = (t * 1664525 + 1013904223) >>> 0), t / 4294967296);
}
var I = new Map();
function L(e, t) {
  let n = e + `|` + JSON.stringify(t || {}),
    r = I.get(n);
  return (r || ((r = b(e, t)), I.set(n, r)), r);
}
var R = (e = 12560778) => L(`brick`, { color: e, roughness: 0.99, repeat: 3 }),
  z = () => L(`brick`, { color: 10455661, roughness: 0.99, repeat: 3 }),
  ee = () => L(`brick`, { color: 11050635, roughness: 0.96, repeat: 2 }),
  B = () => L(`stone`, { color: 11774100, roughness: 0.95, repeat: 1 }),
  V = () => L(`stone`, { color: 10260608, roughness: 0.95, repeat: 1 }),
  H = () => L(`wood`, { color: 7295044, roughness: 0.88, repeat: 1 }),
  U = () => L(`wood`, { color: 4863528, roughness: 0.9, repeat: 1 }),
  W = (e = 7038815) => L(`tile`, { color: e, roughness: 0.92, repeat: 3 }),
  te = () => L(`wood`, { color: 3812900, roughness: 0.95, repeat: 1 });
function G(t, n, r, i, a = 0, o = 0, s = 0, c = 0.5) {
  let l = new u(t, n, r),
    d = l.attributes.uv,
    f = [
      [r, n],
      [r, n],
      [t, r],
      [t, r],
      [t, n],
      [t, n],
    ];
  for (let e = 0; e < 6; e++) {
    let [t, n] = f[e];
    for (let r = 0; r < 4; r++) {
      let i = e * 4 + r;
      d.setXY(i, d.getX(i) * t * c, d.getY(i) * n * c);
    }
  }
  d.needsUpdate = !0;
  let p = new e(l, i);
  return (
    p.position.set(a, o, s),
    (p.castShadow = !0),
    (p.receiveShadow = !0),
    p
  );
}
function ne(t, r, i, o = 0, s = 0, c = 0) {
  let l = t.map((e) => e[1]),
    u = (Math.min(...l) + Math.max(...l)) / 2,
    d = [],
    f = [],
    p = (e, t, n) => {
      let r = t[0] - e[0],
        i = t[1] - e[1],
        a = t[2] - e[2],
        o = n[0] - e[0],
        s = n[1] - e[1],
        c = n[2] - e[2],
        l = i * c - a * s,
        p = a * o - r * c,
        m = r * s - i * o,
        h = (e[0] + t[0] + n[0]) / 3,
        g = (e[1] + t[1] + n[1]) / 3 - u,
        _ = (e[2] + t[2] + n[2]) / 3,
        v = t,
        y = n;
      (l * h + p * g + m * _ < 0 && ((v = n), (y = t)),
        d.push(e[0], e[1], e[2], v[0], v[1], v[2], y[0], y[1], y[2]));
      for (let t of [e, v, y]) f.push((t[0] + t[2]) * 0.35, t[1] * 0.55);
    };
  for (let e of r) {
    let n = t[e[0]],
      r = t[e[1]],
      i = t[e[2]],
      a = t[e[3]];
    (p(n, r, i), p(n, i, a));
  }
  let m = new a();
  (m.setAttribute(`position`, new n(d, 3)),
    m.setAttribute(`uv`, new n(f, 2)),
    m.computeVertexNormals());
  let h = new e(m, i);
  return (
    h.position.set(o, s, c),
    (h.castShadow = !0),
    (h.receiveShadow = !0),
    h
  );
}
var re = [
  [4, 5, 6, 7],
  [0, 3, 2, 1],
  [0, 1, 5, 4],
  [1, 2, 6, 5],
  [2, 3, 7, 6],
  [3, 0, 4, 7],
];
function K(e, t, n, r, i, a, o = 0, s = 0, c = 0) {
  return ne(
    [
      [-n / 2, 0, -r / 2],
      [n / 2, 0, -r / 2],
      [n / 2, 0, r / 2],
      [-n / 2, 0, r / 2],
      [-e / 2, i, -t / 2],
      [e / 2, i, -t / 2],
      [e / 2, i, t / 2],
      [-e / 2, i, t / 2],
    ],
    re,
    a,
    o,
    s,
    c,
  );
}
function ie(e, t, n, r, i, a = 0, o = 0, s = 0) {
  return ne(
    [
      [-e / 2, 0, -t / 2],
      [e / 2, 0, -t / 2],
      [e / 2, 0, t / 2],
      [-e / 2, 0, t / 2],
      [-e / 2, n, -t / 2],
      [e / 2, n, -t / 2],
      [e / 2, r, t / 2],
      [-e / 2, r, t / 2],
    ],
    re,
    i,
    a,
    o,
    s,
  );
}
function ae(e, t, n, r, i, a, { color: o = 12560778, layer: c = 1.1 } = {}) {
  let l = new s();
  l.add(G(e, t, n, R(o), r, i + t / 2, a, 0.55));
  let u = 0;
  for (let o = c; o < t - 0.3; o += c, u++)
    if (
      (l.add(G(e + 0.05, 0.08, 0.1, z(), r, i + o, a + n / 2 + 0.03, 0.9)),
      l.add(G(e + 0.05, 0.08, 0.1, z(), r, i + o, a - n / 2 - 0.03, 0.9)),
      l.add(G(0.1, 0.08, n + 0.05, z(), r + e / 2 + 0.03, i + o, a, 0.9)),
      l.add(G(0.1, 0.08, n + 0.05, z(), r - e / 2 - 0.03, i + o, a, 0.9)),
      u % 3 == 1)
    ) {
      let s = (n - 2.4) / 5;
      for (let c = 0; c < 5; c++) {
        let d = a - n / 2 + 1.2 + s * (c + 0.5);
        (c * 7 + u * 3) % 4 != 0 &&
          (l.add(
            G(
              0.12,
              Math.min(1.6, t * 0.5),
              0.22,
              z(),
              r + e / 2 + 0.04,
              i + o + 0.55,
              d,
              0.9,
            ),
          ),
          l.add(
            G(
              0.12,
              Math.min(1.6, t * 0.5),
              0.22,
              z(),
              r - e / 2 - 0.04,
              i + o + 0.55,
              d,
              0.9,
            ),
          ));
      }
    }
  return l;
}
function oe({
  x: t = 0,
  z: n = 0,
  y: r = 0,
  ry: i = 0,
  s: a = 1,
  coat: o = 5922642,
  seed: c = 1,
} = {}) {
  let u = new s(),
    d = L(`plaster`, { color: o, roughness: 0.9, repeat: 1 }),
    f = L(`plaster`, { color: 14267532, roughness: 0.85, repeat: 1 }),
    p = L(`wood`, { color: 3879723, roughness: 0.9, repeat: 1 }),
    m = 0.78 * a;
  for (let e of [-1, 1])
    (u.add(D(0.15 * a, m, 0.16 * a, p, e * 0.1 * a, m / 2, 0)),
      u.add(
        D(0.16 * a, 0.08 * a, 0.24 * a, p, e * 0.1 * a, 0.04 * a, 0.03 * a),
      ));
  let h = m + 0.32 * a;
  (u.add(D(0.42 * a, 0.66 * a, 0.24 * a, d, 0, h, 0)),
    u.add(D(0.46 * a, 0.18 * a, 0.26 * a, d, 0, m + 0.06 * a, 0)));
  for (let e of [-1, 1])
    u.add(D(0.12 * a, 0.56 * a, 0.14 * a, d, e * 0.27 * a, h - 0.06 * a, 0));
  let g = new e(new l(0.12 * a, 8, 6), f);
  (g.position.set(0, m + 0.78 * a, 0), (g.castShadow = !0), u.add(g));
  let _ = new e(new l(0.125 * a, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), p);
  (_.position.set(0, m + 0.79 * a, 0), u.add(_));
  let v = F(c);
  return (u.position.set(t, r, n), (u.rotation.y = i || v() * Math.PI * 2), u);
}
function se({ x: t = 0, z: n = 0, h: r = 9, s: i = 1, seed: a = 1 } = {}) {
  let o = new s(),
    c = L(`wood`, { color: 7033400, roughness: 0.95, repeat: 1 });
  o.add(O(0.24 * i, 0.44 * i, r * 0.44, c, 0, r * 0.22, 0, 8));
  let u = L(`plaster`, {
      color: a % 2 ? 7637070 : 6453322,
      roughness: 0.92,
      repeat: 1,
    }),
    d = [
      [0, r * 0.6, 0, r * 0.33],
      [r * 0.19, r * 0.5, 0.12, r * 0.25],
      [-r * 0.17, r * 0.53, -0.11, r * 0.24],
      [0.05, r * 0.78, -0.06, r * 0.2],
    ];
  for (let [t, n, r, a] of d) {
    let s = new e(new l(a * 0.62 * i, 10, 8), u);
    (s.position.set(t, n, r), (s.castShadow = !0), o.add(s));
  }
  return (o.position.set(t, 0, n), o);
}
function q({
  text: e,
  x: t = 0,
  z: n = 0,
  y: r = 0,
  ry: i = 0,
  w: a = 2.4,
  h: o = 0.9,
} = {}) {
  let c = new s();
  (c.add(G(a * 1.1 + 0.5, 0.3, 0.95, V(), 0, 0.15, 0, 0.6)),
    c.add(G(a * 1.1, o * 1.3, 0.24, B(), 0, 0.3 + o * 0.65, 0, 0.6)));
  let l = g({ text: e, w: a, h: o });
  return (
    l.position.set(0, 0.32 + o * 0.7, 0.15),
    c.add(l),
    c.position.set(t, r, n),
    (c.rotation.y = i),
    c
  );
}
function ce({ x: e = 0, z: t = 0 }) {
  let n = new s();
  return (
    n.add(G(0.72, 0.26, 0.72, V(), 0, 0.13, 0, 0.8)),
    n.add(O(0.1, 0.13, 3.1, H(), 0, 1.65, 0, 8)),
    n.add(
      G(
        0.46,
        0.5,
        0.46,
        L(`plaster`, { color: 14207400, roughness: 0.8, repeat: 1 }),
        0,
        3.35,
        0,
        0.8,
      ),
    ),
    n.add(G(0.6, 0.1, 0.6, U(), 0, 3.66, 0, 0.8)),
    n.add(O(0.02, 0.12, 0.2, U(), 0, 3.82, 0, 6)),
    n.position.set(e, 0, t),
    n
  );
}
var le = null;
function ue() {
  if (le) return le;
  let e = document.createElement(`canvas`);
  ((e.width = 128), (e.height = 128));
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  (n.addColorStop(0, `rgba(0,0,0,0.62)`),
    n.addColorStop(0.5, `rgba(0,0,0,0.34)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128));
  let r = new c(e);
  return ((r.colorSpace = i), (le = r), r);
}
var de = new Map();
function fe(e) {
  let n = Math.round(e * 20) / 20,
    r = de.get(n);
  return (
    r ||
      ((r = new t({
        map: ue(),
        color: 0,
        transparent: !0,
        opacity: n,
        depthWrite: !1,
        fog: !0,
        polygonOffset: !0,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      })),
      de.set(n, r)),
    r
  );
}
function pe(t, n, i, a, o = 0.105, s = 0.5) {
  let c = new e(new r(i * 2, a * 2), fe(s));
  return (
    (c.rotation.x = -Math.PI / 2),
    c.position.set(t, o, n),
    (c.renderOrder = 3),
    (c.userData.isAO = !0),
    c
  );
}
function me(e, { h: t = 1.02, step: n = 2.6 } = {}) {
  let r = new s();
  (r.add(G(e, 0.18, 0.36, V(), 0, 0.09, 0, 0.8)),
    r.add(G(e, 0.1, 0.16, B(), 0, t * 0.55, 0, 0.8)),
    r.add(G(e, 0.16, 0.26, B(), 0, t - 0.08, 0, 0.8)));
  let i = Math.max(2, Math.round(e / n));
  for (let n = 0; n <= i; n++) {
    let a = -e / 2 + (n * e) / i;
    (r.add(G(0.22, t, 0.22, B(), a, t / 2, 0, 0.9)),
      r.add(G(0.28, 0.14, 0.28, V(), a, t + 0.06, 0, 0.9)));
  }
  return r;
}
var J = () => L(`stone`, { color: 9276293, roughness: 0.96, repeat: 2 }),
  Y = () => L(`stone`, { color: 7763055, roughness: 0.97, repeat: 2 }),
  X = () => L(`stone`, { color: 10328980, roughness: 0.95, repeat: 2 }),
  Z = () => L(`brick`, { color: 10130052, roughness: 0.97, repeat: 2 }),
  Q = () => L(`brick`, { color: 9077106, roughness: 0.98, repeat: 2 }),
  he = () => L(`brick`, { color: 7300953, roughness: 0.99, repeat: 2 });
function ge(
  e,
  { h: t = 0.44, thick: n = 0.34, mat: r = null, cap: i = null } = {},
) {
  let a = new s();
  return (
    a.add(G(e, t, n, r || J(), 0, t / 2, 0, 0.9)),
    a.add(G(e + 0.06, 0.09, n + 0.12, i || Y(), 0, t + 0.04, 0, 0.9)),
    a
  );
}
function _e(
  e,
  t,
  {
    y: n = 0,
    h: r = 0.44,
    thick: i = 0.34,
    inset: a = 0.35,
    gapSouth: o = 0,
  } = {},
) {
  let c = new s(),
    l = e - a * 2,
    u = t - a * 2,
    d = (e, t, a, o) => {
      let s = ge(e, { h: r, thick: i });
      (s.position.set(t, n, a), (s.rotation.y = o), c.add(s));
    };
  if (
    (d(u, -l / 2, 0, Math.PI / 2),
    d(u, l / 2, 0, Math.PI / 2),
    d(l, 0, -u / 2, 0),
    o > 0)
  ) {
    let e = (l - o) / 2;
    for (let t of [-1, 1]) d(e, t * (o / 2 + e / 2), u / 2, 0);
  } else d(l, 0, u / 2, 0);
  return c;
}
function ve(e, { h: t = 1, gap: n = 2.4 } = {}) {
  let r = new s(),
    i = L(`stone`, {
      color: 3947319,
      roughness: 0.5,
      metalness: 0.35,
      repeat: 1,
    }),
    a = Math.max(2, Math.round(e / n));
  for (let n = 0; n <= a; n++)
    r.add(D(0.065, t, 0.065, i, -e / 2 + (n / a) * e, t / 2, 0));
  return (
    r.add(D(e, 0.05, 0.05, i, 0, t - 0.02, 0)),
    r.add(D(e, 0.05, 0.05, i, 0, t * 0.45, 0)),
    r
  );
}
function ye(e, t, { y: n = 0, h: r = 1, inset: i = 0.3 } = {}) {
  let a = new s(),
    o = e - i * 2,
    c = t - i * 2,
    l = (e, t, i, o) => {
      let s = ve(e, { h: r });
      (s.position.set(t, n, i), (s.rotation.y = o), a.add(s));
    };
  return (
    l(c, -o / 2, 0, Math.PI / 2),
    l(c, o / 2, 0, Math.PI / 2),
    l(o, 0, -c / 2, 0),
    l(o, 0, c / 2, 0),
    a
  );
}
function be(
  e,
  t,
  n,
  { dia: r = 1.42, h: i = 0.32, chipped: a = !1, seed: o = 1 } = {},
) {
  let c = new s(),
    l = L(`wood`, { color: 4866099, roughness: 0.96, repeat: 1 });
  return (
    c.add(G(r * 1.06, 0.09, r * 1.06, Y(), 0, 0.045, 0, 0.9)),
    a
      ? (c.add(O(r * 0.5, r * 0.54, i * 0.42, Y(), 0, 0.09 + i * 0.21, 0, 10)),
        o % 2 &&
          c.add(G(r * 0.42, 0.16, r * 0.3, Y(), r * 0.22, 0.16, 0.1, 0.9)))
      : (c.add(O(r * 0.5, r * 0.54, i, X(), 0, 0.09 + i / 2, 0, 14)),
        c.add(G(0.34, 0.05, 0.34, l, 0, 0.09 + i - 0.005, 0, 0.9))),
    c.position.set(e, t, n),
    c
  );
}
function xe(
  e,
  { pip: t = 5, ch: n = 0.17, outset: r = 0.18, studs: i = 22 } = {},
) {
  let a = new s();
  a.add(G(e * 0.996, 0.3, e * 0.996, he(), 0, -0.3 / 2, 0, 0.9));
  let o = Math.max(8, i),
    c = (e - 0.9) / o,
    l = Z();
  for (let t of [-1, 1])
    for (let n = 0; n < o; n++) {
      let r = D(
        0.3,
        0.3,
        0.24,
        l,
        -e / 2 + 0.45 + (n + 0.5) * c,
        -0.3 / 2,
        t * (e / 2 + 0.05),
      );
      ((r.rotation.z = Math.PI / 4), a.add(r));
    }
  for (let t of [-1, 1])
    for (let n = 0; n < o; n++) {
      let r = -e / 2 + 0.45 + (n + 0.5) * c,
        i = D(0.24, 0.3, 0.3, l, t * (e / 2 + 0.05), -0.3 / 2, r);
      ((i.rotation.x = Math.PI / 4), a.add(i));
    }
  for (let i = 0; i < t; i++) {
    let t = e + 0.2 + i * r * 2;
    a.add(G(t, n, t, Q(), 0, n / 2 + i * n, 0, 0.9));
  }
  let u = e + 0.2 + t * r * 2 + 0.55;
  return (a.add(G(u, 0.19, u, Z(), 0, t * n + 0.095, 0, 0.9)), a);
}
function Se(e = 1.4, t = 1.6) {
  let n = new s();
  n.add(D(e, t, 0.06, te(), 0, 0, 0));
  let r = 0.12;
  (n.add(D(e + r * 2, r, 0.12, B(), 0, t / 2, 0)),
    n.add(D(e + r * 2, r, 0.12, B(), 0, -t / 2, 0)),
    n.add(D(r, t, 0.12, B(), -e / 2, 0, 0)),
    n.add(D(r, t, 0.12, B(), e / 2, 0, 0)));
  for (let r = 1; r < 3; r++)
    n.add(D(0.06, t, 0.05, U(), -e / 2 + (r * e) / 3, 0, 0.02));
  return n;
}
function Ce(
  e,
  t,
  { skipRect: n = null, nearR: r = 130, radius: i = 200 } = {},
) {
  let a = [];
  for (let e of t.buildings) {
    if (
      !e ||
      !e.poly ||
      e.poly.length < 3 ||
      e.area < 40 ||
      (n && e.cx > n.x0 && e.cx < n.x1 && e.cz > n.z0 && e.cz < n.z1)
    )
      continue;
    let t = 0;
    for (let [n, r] of e.poly) t = Math.max(t, Math.hypot(n, r));
    t > i || a.push(e);
  }
  let o = [],
    c = [];
  for (let e of a) (Math.hypot(e.cx, e.cz) < r ? o : c).push(e);
  let l = o.length
      ? p(o, { style: `ancient`, detail: `near`, heightScale: 1 })
      : null,
    u = c.length
      ? p(c, { style: `ancient`, detail: `far`, heightScale: 1 })
      : null,
    d = (e, t) => {
      if (!e) return;
      let n = [];
      e.traverse((e) => {
        e.isMesh && t.test(e.name || ``) && n.push(e);
      });
      for (let e of n) e.parent && e.parent.remove(e);
    };
  (d(l, /buildings:roofs/), d(l, /buildings:detail/), d(u, /buildings:roofs/));
  let f = [],
    m = 0;
  if (o.length) {
    let t = new s(),
      n = F(23063);
    for (let e of o) {
      let r = 1 / 0,
        i = -1 / 0,
        a = 1 / 0,
        o = -1 / 0;
      for (let [t, n] of e.poly)
        (t < r && (r = t),
          t > i && (i = t),
          n < a && (a = n),
          n > o && (o = n));
      let s = i - r,
        c = o - a;
      if (
        s < 3.4 ||
        c < 3.4 ||
        s > 52 ||
        c > 52 ||
        e.area / Math.max(0.001, s * c) < 0.55
      )
        continue;
      let l = c > s,
        u = l ? c : s,
        d = l ? s : c,
        p = u / 2 + 0.15,
        g = d / 2 + 0.15,
        _ = !1;
      for (let t of f) {
        let n =
            Math.min(e.cx + p, t.cx + t.hx) - Math.max(e.cx - p, t.cx - t.hx),
          r = Math.min(e.cz + g, t.cz + t.hz) - Math.max(e.cz - g, t.cz - t.hz);
        if (n > 0.3 && r > 0.3 && (n * r) / (4 * p * g) > 0.28) {
          _ = !0;
          break;
        }
      }
      if (_) continue;
      f.push({ cx: e.cx, cz: e.cz, hx: p, hz: g });
      let v = h({
        w: u * 0.98,
        d: d * 0.98,
        h: Math.max(1.4, Math.min(3, 1 + d * 0.2)),
        overhang: 0.5,
        topW: u * 0.46,
        topD: Math.max(0.3, d * 0.12),
        color: 7236194,
        curve: 0.22,
        rows: 3,
        cols: Math.max(6, Math.round(u * (0.45 + n() * 0.1))),
      });
      (v.position.set(e.cx, e.height + 0.02, e.cz),
        (v.rotation.y = l ? Math.PI / 2 : 0),
        t.add(v),
        (m += 1));
    }
    e.add(t);
  }
  return (
    l && e.add(l),
    u && e.add(u),
    { kept: a.length, near: o.length, far: c.length, roofs: m }
  );
}
function we() {
  let e = new s(),
    t = E[`xian:daming`].danFengMen,
    n = t.platformH,
    r = t.platformD,
    i = t.gateW,
    a = t.pierW,
    o = (t.platformW - i * t.gates - a * (t.gates - 1)) / 2,
    c = [o, a, a, a, a, o],
    l = t.platformW,
    u = [],
    d = [],
    f = -l / 2;
  for (let e = 0; e < c.length; e++)
    (u.push(f + c[e] / 2),
      (f += c[e]),
      e < c.length - 1 && (d.push(f + i / 2), (f += i)));
  for (let t = 0; t < c.length; t++) {
    (e.add(ae(c[t], n, r, u[t], 0, 0, { layer: 1.2 })),
      e.add(G(c[t] + 0.16, 1.15, r + 0.16, V(), u[t], 0.575, 0, 0.75)),
      e.add(G(c[t] + 0.22, 0.14, r + 0.22, B(), u[t], 1.2, 0, 0.85)),
      e.add(G(c[t] + 0.1, 0.2, r + 0.1, V(), u[t], n * 0.52, 0, 0.8)));
    for (let i of [-1, 1])
      for (let a of [-1, 1])
        e.add(
          G(
            0.7,
            n - 1.9,
            0.18,
            V(),
            u[t] + a * (c[t] / 2 - 0.6),
            (n - 1.9) / 2 + 1.15,
            i * (r / 2 + 0.02),
            0.9,
          ),
        );
    e.add(G(c[t] + 0.12, 0.24, r + 0.12, V(), u[t], n + 0.12, 0, 0.8));
  }
  for (let t = 0; t < d.length; t++) {
    let a = d[t];
    e.add(G(i - 0.15, 0.22, r - 0.4, B(), a, 0.11, 0, 0.6));
    for (let t of [-r * 0.28, r * 0.28])
      for (let n = 0; n < 4; n++) {
        let r = a - i / 2 + 1.4 + n * ((i - 2.8) / 3);
        (e.add(O(0.26, 0.29, 5.6, U(), r, 3.02, t, 8)),
          e.add(G(0.62, 0.22, 0.62, V(), r, 0.33, t, 0.8)));
      }
    for (let t of [-r * 0.28, 0, r * 0.28])
      e.add(G(i + 0.3, 0.5, 0.6, H(), a, 6.05, t, 0.7));
    e.add(G(i + 0.3, 0.4, r - 1, U(), a, 6.55, 0, 0.6));
    let o = 6.8;
    e.add(G(i, n + 0.15 - o, r, R(), a, (n + 0.15 + o) / 2, 0, 0.55));
    let s = -r / 2 + 3.2;
    for (let t of [-1, 1]) {
      e.add(G(i / 2 - 0.2, 5.2, 0.24, U(), a + (i / 4) * t, 2.7, s, 0.5));
      for (let n = 0; n < 3; n++)
        for (let r = 0; r < 3; r++) {
          let o = a + (i / 4) * t - t * 1.05 + t * r * 1.05,
            c = O(
              0.085,
              0.085,
              0.12,
              L(`stone`, {
                color: 12556886,
                roughness: 0.4,
                metalness: 0.5,
                repeat: 1,
              }),
              o,
              1.1 + n * 1.5,
              s + 0.14,
              6,
            );
          ((c.rotation.x = Math.PI / 2), e.add(c));
        }
    }
    for (let t of [-1, 1])
      (e.add(G(0.5, 0.45, 0.6, V(), a + t * (i / 2 - 0.3), 0.22, s, 0.8)),
        e.add(
          G(
            0.24,
            5.6000000000000005,
            0.3,
            H(),
            a + t * (i / 2 - 0.2),
            2.9000000000000004,
            s + 0.2,
            0.7,
          ),
        ));
    e.add(G(i - 0.2, 0.3, 0.4, H(), a, 5.55, s + 0.2, 0.7));
  }
  e.add(G(l, 0.3, r, V(), 0, n + 0.3, 0, 0.7));
  for (let t of [-1, 1])
    for (let i = 0; i < 9; i++) {
      let a = -l / 2 + 4 + i * ((l - 8) / 8),
        o = 0.7 + ((i * 37) % 5) * 0.18;
      e.add(
        G(
          3.4,
          o,
          0.7,
          R(12099971),
          a,
          n + 0.45 + o / 2,
          t * (r / 2 - 1.2),
          0.8,
        ),
      );
    }
  for (let t = 0; t < 2; t++)
    for (let r = 0; r < 8; r++) {
      let i = -l / 2 + 6 + r * ((l - 12) / 7);
      e.add(O(0.55, 0.58, 0.35, V(), i, n + 0.62, (t ? -1 : 1) * 6.5, 10));
    }
  for (let t of [-1, 1])
    e.add(G(l + 3.2, 0.32, 4.2, V(), 0, 0.16, t * (r / 2 + 2.1), 0.7));
  for (let t of [-1, 1])
    e.add(G(3.6, 0.32, r + 2.4, V(), t * (l / 2 + 1.8), 0.16, 0, 0.7));
  let p = t.rampH;
  for (let t of [-1, 1]) {
    let r = new s(),
      i = p / 3;
    for (let e = 0; e < 3; e++) {
      let t = (e / 3) * (n - 0.6) + 0.35,
        a = ((e + 1) / 3) * (n - 0.6) + 0.35;
      r.add(ie(8, i, t, a, R(12626571), 0, 0, -p / 2 + i * (e + 0.5)));
    }
    (r.position.set(t * (l / 2 + p / 2), 0, 0),
      (r.rotation.y = t > 0 ? -Math.PI / 2 : Math.PI / 2),
      e.add(r));
  }
  for (let t of [-1, 1]) {
    let i = t * (r / 2 - 1.6);
    for (let t = -1; t <= 1; t++) {
      let r = me(20, { h: 0.95 });
      (r.position.set(t * 24, n + 0.45, i), e.add(r));
    }
  }
  for (let t = 0; t < d.length; t++)
    e.add(pe(d[t], 1.5, i * 0.46, r * 0.42, 0.33, 0.42));
  return e;
}
function Te() {
  let e = new s(),
    t = E[`xian:daming`].hanYuanHall,
    n = t.platformTopW,
    r = t.platformTopD,
    i = t.platformRiseAbovePlaza,
    a = i / 4,
    o = i / 3,
    c = 0.7,
    l = (a - 3 * c) / 2,
    u = (e) => n + (2 - e) * 2 * (c + l),
    d = 0;
  for (let t = 0; t < 3; t++) {
    let i = u(t),
      a = r + (i - n),
      s = i + 2 * c,
      l = a + 2 * c;
    (e.add(K(i, a, s, l, o, J(), 0, d, 0)),
      e.add(
        G(
          i + 0.44,
          0.18,
          a + 0.44,
          L(`stone`, { color: 10065552, roughness: 0.96, repeat: 2 }),
          0,
          d + o + 0.09,
          0,
          0.8,
        ),
      ));
    for (let t = 1; t < o - 0.4; t += 0.95) {
      let n = t / o,
        r = s + (i - s) * n,
        c = l + (a - l) * n;
      e.add(G(r + 0.05, 0.04, c + 0.05, Y(), 0, d + t, 0, 0.95));
    }
    if (t < 2) {
      let t = ye(i, a, { y: d + o + 0.18, h: 0.95, inset: 0.26 });
      e.add(t);
    }
    d += o;
  }
  let f = d,
    p = G(
      n,
      0.32,
      r,
      L(`stone`, { color: 9868432, roughness: 0.95, repeat: 2 }),
      0,
      f + 0.16,
      0,
      0.7,
    );
  ((p.name = `hanyuanPlatformTop`), e.add(p));
  for (let t of [-1, 1])
    e.add(G(n + 1, 0.36, 0.9, X(), 0, f + 0.38, t * (r / 2 - 0.4), 0.8));
  for (let t of [-1, 1])
    e.add(G(0.9, 0.36, r + 1, X(), t * (n / 2 - 0.4), f + 0.38, 0, 0.8));
  let m = n + a * 2,
    h = r + a * 2;
  for (let t of [-1, 1])
    e.add(G(m + 5, 0.14, 3, Y(), 0, 0.07, t * (h / 2 + 2.4), 0.8));
  for (let t of [-1, 1])
    e.add(G(3, 0.14, h + 4.6, Y(), t * (m / 2 + 2.4), 0.07, 0, 0.8));
  e.add(pe(0, 0, m * 0.56, h * 0.72, 0.1, 0.42));
  let g = f + 0.32,
    _ = L(`stone`, { color: 9144189, roughness: 0.98, repeat: 1 });
  for (let t = -n / 2 + 2.4; t < n / 2 - 0.6; t += 2.4)
    e.add(G(0.05, 0.014, r - 1.4, _, t, g + 0.007, 0, 1));
  for (let t = -r / 2 + 2.4; t < r / 2 - 0.6; t += 2.4)
    e.add(G(n - 1.4, 0.014, 0.05, _, 0, g + 0.007, t, 1));
  let v = t.bays,
    y = t.bodyW,
    b = t.bodyD,
    S = t.fullW,
    w = t.fullD,
    T = F(37291),
    D = (t, n, r) =>
      e.add(be(t, g, n, { seed: r, chipped: T() < 0.15, dia: 1.42 })),
    O = [],
    k = [];
  for (let e = 0; e <= v; e++) O.push(-y / 2 + (e * y) / v);
  for (let e = 0; e <= 4; e++) k.push(-b / 2 + (e * b) / 4);
  let A = 0;
  for (let e of k) for (let t of O) D(t, e, ++A);
  for (let e = 0; e <= 13; e++) {
    let t = -S / 2 + (e * S) / 13;
    (D(t, w / 2, ++A), D(t, -w / 2, ++A));
  }
  for (let e = 1; e < 5; e++) {
    let t = -w / 2 + (e * w) / 5;
    (D(S / 2, t, ++A), D(-S / 2, t, ++A));
  }
  for (let t = 0; t < 10; t++) {
    let t = (T() - 0.5) * (y + 16),
      n = (T() - 0.5) * (b + 7);
    e.add(
      G(
        0.45 + T() * 0.95,
        0.18 + T() * 0.26,
        0.4 + T() * 0.7,
        Y(),
        t,
        g + 0.1,
        n,
        0.9,
      ),
    );
  }
  let j = -r / 2 + 5.6,
    M = ae(21, 1.5, 1.1, -2.5, g, j, { color: 12757372, layer: 0.34 });
  ((M.name = `hanyuanRemnantWall`), e.add(M));
  let N = F(23063);
  for (let t = 0; t < 9; t++) {
    let n = 0.16 + N() * 0.52;
    e.add(
      G(
        1.2 + N() * 1.9,
        n,
        0.8 + N() * 0.35,
        R(13020544),
        -12.2 + t * 2.55 + N() * 0.4,
        g + 1.5 + n / 2,
        j + (N() - 0.5) * 0.45,
        0.9,
      ),
    );
  }
  for (let [t, n, r] of [
    [8.6, 4.2, 0.9],
    [15.4, 2.6, 0.62],
  ])
    e.add(ae(n, r, 0.9, t, g, j + 0.3, { color: 12560508, layer: 0.3 }));
  (e.add(
    G(
      0.16,
      2.3,
      0.16,
      L(`plaster`, { color: 14209990, roughness: 0.8, repeat: 1 }),
      -14.7,
      g + 1.15,
      j + 2.3,
      1,
    ),
  ),
    e.add(
      G(
        0.92,
        2.7,
        0.34,
        L(`stone`, {
          color: 12435386,
          roughness: 0.6,
          metalness: 0.15,
          repeat: 1,
        }),
        -16.3,
        g + 1.35,
        j + 2.1,
        1,
      ),
    ),
    e.add(
      ae(6.5, 1.05, 0.8, n / 2 - 9.5, g, -r / 2 + 7.4, {
        color: 12428923,
        layer: 0.4,
      }),
    ));
  for (let t of [-1, 1])
    e.add(G(n - 0.5, 0.12, 0.3, X(), 0, g + 0.06, t * (r / 2 - 0.42), 0.9));
  for (let t of [-1, 1])
    e.add(G(0.3, 0.12, r - 0.5, X(), t * (n / 2 - 0.42), g + 0.06, 0, 0.9));
  e.add(ye(n, r, { y: g, h: 1.02, inset: 0.36 }));
  let P = L(`stone`, { color: 11577755, roughness: 0.99, repeat: 1 }),
    I = L(`stone`, { color: 9407102, roughness: 0.99, repeat: 1 }),
    z = t.longWeiDaoL / 7;
  for (let t = 0; t < 7; t++) {
    let n = r / 2 + 5.2 + t * z + z / 2,
      i = (t % 2 == 0 ? -1 : 1) * 0.32;
    e.add(G(4 + t * 0.14, 0.03, z - 0.35, P, i, 0.072, n, 1));
    for (let r of [-1, 1])
      e.add(G(0.3, 0.04, z - 0.35, I, i + r * (2 + t * 0.07), 0.074, n, 1));
  }
  for (let t of [-1, 1]) {
    let n = C({ w: 40, d: 7.6, cell: 2.2, color: 6257224, y: 0.035 });
    (n.position.set(t * 27, 0, r / 2 + 9.4), e.add(n));
  }
  for (let t of [-1, 1]) {
    let r = x({ w: 5.4, steps: 16, rise: 4.98 / 16, tread: 0.33, mat: X() });
    (r.position.set(t * (n / 2 + 2.49 + 2.42), 0, 12),
      (r.rotation.y = (-t * Math.PI) / 2),
      e.add(r));
  }
  for (let t of [-1, 1]) {
    (e.add(K(9.6, 10, 10.4, 10.6, 3.4, J(), t * 42.6, 0, 0)),
      e.add(G(10.6, 0.2, 11, X(), t * 42.6, 3.5, 0, 0.8)));
    let n = t * 58;
    (e.add(K(22.6, 22.6, 24.8, 24.8, 3.3, J(), n, 0, 0)),
      e.add(K(21.6, 21.6, 23.6, 23.6, 3, J(), n, 3.3, 0)),
      e.add(K(20.6, 20.6, 22.6, 22.6, 2.7, J(), n, 6.3, 0)));
    for (let [t, r] of [
      [3.35, 22.8],
      [6.35, 21.8],
      [9, 21],
    ])
      e.add(G(r, 0.22, r, X(), n, t, 0, 0.8));
    for (let t = -1; t <= 1; t++)
      for (let r = -1; r <= 1; r++)
        e.add(
          be(n + t * 6.5, 9.12, r * 6.5, {
            seed: 60 + t * 3 + r + 3,
            dia: 1.3,
          }),
        );
    for (let r of [-1, 1])
      for (let i = 0; i < 3; i++) {
        let a = 0.6 + ((i + +(t > 0)) % 3) * 0.25;
        e.add(
          G(5.6, a, 0.6, R(12099971), n - 6 + i * 6, 9.3 + a / 2, r * 9.4, 0.8),
        );
      }
  }
  return e;
}
var Ee = { people: 120, trees: 130, lamp: 34 },
  De = 150,
  Oe = -170;
function ke(t) {
  let n = new s();
  n.name = `daming`;
  let i = new s();
  n.add(i);
  let a = { ...t, center: j },
    c = m(a, { radiusMeters: M, y: 0.06 });
  i.add(c.group);
  let l = (e) => new f({ color: e, roughness: 0.96, metalness: 0 }),
    u = (t, n, r, i) => {
      let a = new e(t, l(n));
      ((a.rotation.x = -Math.PI / 2),
        (a.position.y = r),
        (a.receiveShadow = !0),
        (a.name = i));
      let o = new s();
      return (
        (o.name = i),
        (o.userData.noMerge = !0),
        (o.userData.discSafe = !0),
        o.add(a),
        o
      );
    };
  i.add(u(new o(179, 96), 10261122, 0.1, `dm-earth`));
  for (let e of [1, -1]) {
    let t = e > 0 ? 0 : Math.PI;
    i.add(
      u(
        new o(176, 40, t - (55 * Math.PI) / 180, (110 * Math.PI) / 180),
        6257221,
        0.13,
        `dm-grass`,
      ),
    );
  }
  (i.add(u(new r(200, 290), 10261122, 0.16, `dm-site`)),
    i.add(u(new r(74, 262), 10129796, 0.19, `dm-plaza`)),
    i.add(u(new r(18, 280), 11971476, 0.22, `dm-way`)));
  for (let e of [1, -1])
    for (let t of [110, 140]) {
      let n = u(new r(4.2, 270), 12761508, 0.155, `dm-path`);
      (n.position.set(e * t, 0, -12), i.add(n));
    }
  for (let e of [110, 30, -60, -130]) {
    let t = u(new r(270, 4.2), 12761508, 0.155, `dm-path`);
    (t.position.set(0, 0, e), i.add(t));
  }
  let d = 1.8,
    p = we();
  (p.position.set(0, 0, De), (p.scale.y = d), i.add(p));
  let g = Te();
  (g.position.set(0, 0, Oe), (g.scale.y = d), i.add(g));
  let _ = 0.02;
  L(`stone`, { color: 7301728, roughness: 0.6, metalness: 0.25, repeat: 1 });
  for (let e of [-1, 1])
    if (e < 0) {
      let e = y({ len: 98, h: 0.95 });
      (e.position.set(0, _, -204), i.add(e));
    } else
      for (let e of [-1, 1]) {
        let t = y({ len: 36, h: 0.95 });
        (t.position.set(e * 28, _, -136), i.add(t));
      }
  for (let e of [-1, 1]) {
    let t = y({ len: 64, h: 0.95 });
    (t.position.set(e * 50, _, -168), (t.rotation.y = Math.PI / 2), i.add(t));
  }
  (i.add(
    w({
      pts: [
        [36, -140],
        [78, -140],
        [78, -96],
        [36, -96],
        [36, -140],
      ],
      h: 2.7,
      thick: 0.6,
    }),
  ),
    i.add(
      w({
        pts: [
          [36, -96],
          [36, -140],
        ].map(([e, t]) => [e, t]),
        h: 2.7,
        thick: 0.6,
      }),
    ));
  let v = new s();
  for (let [e, t] of [
    [-3, -3],
    [3, -3],
    [-3, 3],
    [3, 3],
  ])
    v.add(O(0.18, 0.2, 3.4, H(), e, 1.7, t, 8));
  let b = h({
    w: 8,
    d: 8,
    h: 2,
    overhang: 1.2,
    topW: 0,
    topD: 0,
    color: 7038815,
    curve: 0.4,
    rows: 5,
    cols: 8,
  });
  ((b.position.y = 3.4),
    v.add(b),
    v.add(G(2.6, 1.9, 0.6, V(), 0, 0.95, 0, 0.7)),
    v.position.set(57, 0, -118),
    i.add(v),
    i.add(q({ text: `丹凤门遗址`, x: 44, z: 172, ry: 0, w: 2.8, h: 1 })),
    i.add(q({ text: `含元殿遗址`, x: 30, z: -108, ry: 0, w: 2.8, h: 1 })),
    i.add(
      q({ text: `御道广场`, x: -42, z: 20, ry: Math.PI / 2, w: 2.6, h: 0.9 }),
    ),
    i.add(q({ text: `翔鸾阁遗址`, x: 72, z: -196, ry: -0.4, w: 2.2, h: 0.8 })),
    i.add(q({ text: `栖凤阁遗址`, x: -72, z: -196, ry: 0.4, w: 2.2, h: 0.8 })));
  let x = y({ len: 20, h: 0.95 });
  (x.position.set(-11.5, 0, -122), (x.rotation.y = Math.PI / 2), i.add(x));
  let S = y({ len: 20, h: 0.95 });
  (S.position.set(11.5, 0, -122), (S.rotation.y = Math.PI / 2), i.add(S));
  let C = 0;
  for (let e = 0; e < Ee.lamp; e++) {
    let t = e % 2 ? 1 : -1,
      n = 130 - e * 8.2;
    if (n < -200) break;
    let r = t * 39;
    (Math.abs(n - De) < 40 && Math.abs(r) < 45) ||
      (i.add(ce({ x: r, z: n })), (C += 1));
  }
  let T = F(539365890),
    E = [],
    D = (e, t, n, r) => {
      for (let n of E) if ((n[0] - e) ** 2 + (n[1] - t) ** 2 < 64) return !1;
      if (
        (Math.abs(e) < 40 && t > 132 && t < 168) ||
        (Math.abs(e) < 44 && t > -200 && t < -140) ||
        (Math.abs(e) > 34 && Math.abs(e) < 80 && t > -174 && t < -162)
      )
        return !1;
      E.push([e, t]);
      let a = n + T() * (r - n);
      return (
        i.add(
          se({ x: e, z: t, h: a, s: 0.9 + T() * 0.22, seed: E.length + 1 }),
        ),
        !0
      );
    },
    k = 0;
  for (let e of [-1, 1])
    for (let t = 0; t < 18; t++) {
      let n = 128 - t * 14.5;
      D(e * (44 + T() * 4), n + (T() - 0.5) * 3, 7, 10) && (k += 1);
    }
  for (let e = 0; k < Ee.trees && e < Ee.trees * 6; e++) {
    let e = (T() > 0.5 ? 1 : -1) * (96 + T() * 88),
      t = -200 + T() * 400;
    Math.hypot(e, t) > 206 || (D(e, t, 6.5, 11) && (k += 1));
  }
  for (let e = 0; e < 16; e++) {
    let e = -120 + T() * 240,
      t = -204 - T() * 26;
    Math.hypot(e, t) > 206 || D(e, t, 8, 12);
  }
  let A = [
      9140833, 7237987, 10193780, 4871520, 11768944, 8216681, 5991546, 9795674,
    ],
    N = F(39191),
    P = Ee.people;
  for (let e = 0; e < P; e++) {
    let t, n;
    (e < P * 0.55
      ? ((t = -32 + N() * 64), (n = -118 + N() * 250))
      : e < P * 0.72
        ? ((t = -24 + N() * 48), (n = -146 + N() * 44))
        : e < P * 0.88
          ? ((t = -38 + N() * 76), (n = 134 + N() * 34))
          : ((t = (N() > 0.5 ? 1 : -1) * (40 + N() * 30)),
            (n = -186 + N() * 32)),
      i.add(
        oe({
          x: t,
          z: n,
          s: 0.94 + N() * 0.16,
          coat: A[e % A.length],
          seed: e + 3,
        }),
      ));
  }
  let I = L(`stone`, { color: 10259828, roughness: 0.98, repeat: 2 });
  for (let e of [-1, 1]) i.add(G(6, 0.12, 320, I, e * 38, 0.06, -10, 1.2));
  let R = Ce(i, c, {
    skipRect: { x0: -62, x1: 62, z0: -210, z1: 210 },
    nearR: 130,
    radius: M,
  });
  return (
    (n.userData.stats = {
      people: P,
      trees: E.length,
      lamps: C,
      gate: { width: 74.5, depth: 33, passes: 5, height: 12 },
      hall: { baseW: 75.9, baseD: 42.3, baseH: 15, bays: 11 },
      osm: R,
      radiusMeters: M,
    }),
    n
  );
}
function Ae() {
  let t = new s(),
    n = E[`xian:xiaoyanta`],
    r = n.baseSide,
    i = n.towerH,
    a = n.baseH,
    o = n.baseSide2,
    c = n.firstStoryH,
    u = n.stories;
  (t.add(G(o, a - 0.6, o, Y(), 0, (a - 0.6) / 2, 0, 0.8)),
    t.add(G(o + 0.5, 0.3, o + 0.5, X(), 0, a - 0.6 + 0.15, 0, 0.8)),
    t.add(
      _e(o + 0.4, o + 0.4, {
        y: a - 0.32,
        h: 0.4,
        thick: 0.32,
        inset: 0.44,
        gapSouth: 7.6,
      }),
    ));
  let f = x({ w: 7.4, steps: 16, rise: a / 16, tread: 0.34, mat: X() });
  ((f.rotation.y = Math.PI),
    f.position.set(0, 0, o / 2 - 0.1 + 15 * 0.34),
    t.add(f));
  let p = 1.04,
    m = 0.18,
    h = (i - a - c - u * p - 3.7600000000000002) / (u - 1),
    g = L(`stone`, { color: 7167821, roughness: 0.92, repeat: 1 }),
    _ = a,
    v = r,
    y = (n, r, i, a, o) => {
      let s = te(),
        c = Q(),
        l = 0.18,
        u = a / 2;
      if (n === `z`) {
        let n = r * (v / 2 + 0.02);
        t.add(D(a, o, l, s, 0, i, n));
        let f = new e(new d(u * 0.99, u * 0.99, l, 16), s);
        ((f.rotation.x = Math.PI / 2),
          f.position.set(0, i + o / 2 - 0.01, n),
          t.add(f));
        for (let e of [-1, 1])
          t.add(
            G(
              0.16,
              o + u,
              0.24,
              c,
              e * (a / 2 + 0.08),
              i + (o + u) / 2 - 0.08,
              r * (v / 2 + 0.05),
              0.9,
            ),
          );
        t.add(
          G(
            a + 0.44,
            0.16,
            0.24,
            c,
            0,
            i + o + u - 0.06,
            r * (v / 2 + 0.05),
            0.9,
          ),
        );
      } else {
        let n = r * (v / 2 + 0.02);
        t.add(D(l, o, a, s, n, i, 0));
        let f = new e(new d(u * 0.99, u * 0.99, l, 16), s);
        ((f.rotation.z = Math.PI / 2),
          f.position.set(n, i + o / 2 - 0.01, 0),
          t.add(f));
        for (let e of [-1, 1])
          t.add(
            G(
              0.24,
              o + u,
              0.16,
              c,
              r * (v / 2 + 0.05),
              i + (o + u) / 2 - 0.08,
              e * (a / 2 + 0.08),
              0.9,
            ),
          );
        t.add(
          G(
            0.24,
            0.16,
            a + 0.44,
            c,
            r * (v / 2 + 0.05),
            i + o + u - 0.06,
            0,
            0.9,
          ),
        );
      }
    };
  for (let e = 0; e < u; e++) {
    let n = e === 0 ? c : h,
      r = _;
    if ((t.add(G(v, n, v, Z(), 0, r + n / 2, 0, 0.8)), e === 0)) {
      let e = 3.7;
      t.add(D(2.5, e, 0.2, te(), 0, r + e / 2 + 0.04, v / 2 + 0.03));
      for (let e of [-1, 1])
        t.add(
          G(
            0.44,
            4.1000000000000005,
            0.36,
            Y(),
            e * 1.47,
            r + 4.1000000000000005 / 2,
            v / 2 + 0.12,
            0.9,
          ),
        );
      (t.add(G(3.58, 0.44, 0.42, X(), 0, r + e + 0.4, v / 2 + 0.14, 0.9)),
        t.add(G(2.9, 0.18, 0.9, Y(), 0, r + 0.09, v / 2 + 0.5, 0.9)),
        y(`z`, -1, r + n * 0.46, 1.5, 2.7),
        y(`x`, 1, r + n * 0.46, 1.5, 2.7),
        y(`x`, -1, r + n * 0.46, 1.5, 2.7));
    } else {
      let e = Math.max(0.55, Math.min(0.88, v * 0.08));
      for (let t of [
        [`z`, 1],
        [`z`, -1],
        [`x`, 1],
        [`x`, -1],
      ])
        y(t[0], t[1], r + n * 0.42, e, n * 0.42);
    }
    _ = r + n;
    let i = xe(v, {
      pip: 5,
      ch: 0.17,
      outset: 0.18,
      studs: Math.max(9, Math.round(v / 0.55)),
    });
    ((i.position.y = _),
      t.add(i),
      (_ += p),
      e >= 8 &&
        t.add(
          D(0.035, n * 0.72, 0.05, g, -(v / 2 + 0.018), r + n * 0.5, v * 0.1),
        ),
      e < u - 1 && (v -= e === 0 ? 0.3 : 0.37));
  }
  let b = v,
    S = _;
  (t.add(G(b * 0.96, 0.16, b * 0.96, Q(), 0, S + 0.08, 0, 0.9)),
    t.add(G(b * 0.86, 0.14, b * 0.86, Z(), 0, S + 0.16 + 0.07, 0, 0.9)),
    (S += 0.3));
  for (let e = 0; e < 7; e++) {
    let n = b * (0.84 - e * 0.105),
      r = S + e * m;
    (t.add(
      G(n, 0.13999999999999999, n, Q(), 0, r + 0.13999999999999999 / 2, 0, 0.9),
    ),
      t.add(G(n + 0.16, 0.04, n + 0.16, Z(), 0, r + m - 0.02, 0, 0.9)));
  }
  ((S += 1.26),
    t.add(G(1.3, 0.22, 1.3, Q(), 0, S + 0.11, 0, 0.9)),
    t.add(O(0.5, 0.66, 0.3, Z(), 0, S + 0.22 + 0.15, 0, 12)),
    t.add(O(0.12, 0.14, 0.94, Q(), 0, S + 0.52 + 0.47, 0, 8)));
  for (let e = 0; e < 5; e++) {
    let n = 0.46 - e * 0.06;
    t.add(O(n, n, 0.08, e % 2 ? Q() : Z(), 0, S + 0.62 + e * 0.16, 0, 16));
  }
  let C = new e(new l(0.2, 12, 10), Z());
  return (
    C.position.set(0, S + 1.62, 0),
    (C.castShadow = !0),
    t.add(C),
    t.add(O(0.02, 0.075, 0.38, he(), 0, S + 1.82 + 0.19, 0, 8)),
    t
  );
}
function je({ w: t = 14, d: n = 8, h: r = 5.2 } = {}) {
  let i = new s();
  (i.add(G(t + 2.2, 0.6, n + 2.2, V(), 0, 0.3, 0, 0.7)),
    i.add(G(t + 1.4, 0.35, n + 1.4, B(), 0, 0.72, 0, 0.8)));
  let a = 0.9;
  for (let e of [-1, 1]) {
    let n = (t - 4.6) / 2;
    i.add(G(n, r, 1, ee(), e * (4.6 / 2 + n / 2), a + r / 2, 0, 0.7));
  }
  (i.add(G(4.6, r - 3.6, 1, ee(), 0, 4.5 + (r - 3.6) / 2, 0, 0.7)),
    i.add(G(4.2, 3.6, 1.2, te(), 0, 2.7, 0, 0.5)));
  for (let e of [-1, 1]) i.add(G(0.7, 3.8, 1.4, V(), e * 2.4, 2.8, 0.05, 0.8));
  for (let e = 0; e <= 3; e++) {
    let o = -t / 2 + (e / 3) * t;
    i.add(O(0.3, 0.34, r, H(), o, a + r / 2, n / 2 - 0.4, 10));
  }
  for (let e = 0; e < 3; e++) {
    let o = -t / 2 + ((e + 0.5) / 3) * t,
      s = S({ width: (t / 3) * 0.9, tiers: 2 });
    (s.position.set(o, a + r, n / 2 - 0.4), i.add(s));
  }
  let o = new e(
    v({
      w: t + 1.6,
      d: n + 1.6,
      h: 2.6,
      overhang: 0.9,
      rows: 6,
      cols: Math.round(t / 0.42),
    }),
    W(7038815),
  );
  (o.position.set(0, a + r + 0.35, 0), i.add(o));
  let c = _({ len: t + 1.7, h: 0.3, mat: W(5591627) });
  (c.position.set(0, a + r + 0.35 + 2.6, 0), i.add(c));
  let l = g({ text: `荐福寺`, w: 2.6, h: 0.8 });
  return (l.position.set(0, 4.3, 0.55), i.add(l), i);
}
function Me({ w: t = 20, d: n = 9, h: r = 5.6 } = {}) {
  let i = new s();
  (i.add(G(t + 2, 0.8, n + 2, V(), 0, 0.4, 0, 0.7)),
    i.add(G(t + 1.2, 0.35, n + 1.2, B(), 0, 0.87, 0, 0.8)));
  let a = 1.05,
    o = x({ w: 4.4, steps: 4, rise: 0.24, tread: 0.32, mat: B() });
  (o.position.set(0, 0, n / 2 + 1.6),
    i.add(o),
    i.add(G(t - 1, r, n - 1, ee(), 0, a + r / 2, 0, 0.6)));
  for (let e = 0; e <= 5; e++) {
    let o = -t / 2 + (e / 5) * t;
    (i.add(O(0.26, 0.3, r, H(), o, a + r / 2, n / 2 + 0.1, 10)),
      i.add(O(0.34, 0.36, 0.2, V(), o, 1.1500000000000001, n / 2 + 0.1, 8)));
  }
  i.add(G(t + 0.3, 0.35, 0.3, H(), 0, a + r - 0.25, n / 2 + 0.1, 0.8));
  for (let e = 0; e < 5; e++) {
    let o = -t / 2 + ((e + 0.5) / 5) * t,
      s = S({ width: (t / 5) * 0.9, tiers: 2 });
    (s.position.set(o, a + r - 0.05, n / 2 + 0.1), i.add(s));
  }
  for (let e = 0; e < 5; e++) {
    let o = -t / 2 + ((e + 0.5) / 5) * t;
    if (e === 2) i.add(G(1.9, 3, 0.18, U(), o, 2.55, n / 2 - 0.42, 0.5));
    else {
      let e = Se(1.6, 1.9);
      (e.position.set(o, a + r * 0.55, n / 2 - 0.44), i.add(e));
    }
  }
  let c = new e(
    v({
      w: t + 2.2,
      d: n + 2.2,
      h: 3,
      overhang: 1,
      rows: 7,
      cols: Math.round(t / 0.4),
    }),
    W(7038815),
  );
  (c.position.set(0, a + r + 0.3, 0), i.add(c));
  let l = _({ len: t + 2.3, h: 0.34, mat: W(5591627) });
  (l.position.set(0, a + r + 0.3 + 3, 0), i.add(l));
  for (let e of [-1, 1])
    i.add(
      G(0.4, r + 1, n - 1, ee(), e * (t / 2 - 0.5), a + (r + 1) / 2, 0, 0.6),
    );
  return i;
}
function Ne({ len: t = 40, w: n = 4.6, h: r = 3.4 } = {}) {
  let i = new s(),
    a = Math.max(4, Math.round(t / 3));
  for (let e = 0; e <= a; e++) {
    let o = -t / 2 + (e / a) * t;
    for (let e of [-1, 1])
      i.add(O(0.16, 0.18, r, H(), e * (n / 2 - 0.3), r / 2, o, 8));
  }
  i.add(G(n + 0.6, 0.4, t, V(), 0, 0.2, 0, 0.7));
  let o = new e(
    v({
      w: n + 1,
      d: t,
      h: 1.5,
      overhang: 0.6,
      rows: Math.round(t / 2),
      cols: 10,
    }),
    W(7170658),
  );
  return (
    (o.rotation.y = Math.PI / 2),
    o.position.set(0, r + 0.15, 0),
    i.add(o),
    i
  );
}
var Pe = { people: 110, trees: 70 },
  $ = { cx: -97, cz: -5, x0: -152, x1: -42, z0: -62, z1: 52 };
function Fe(t) {
  let n = new s();
  n.name = `xiaoyanta`;
  let r = new s();
  n.add(r);
  let i = { ...t, center: N },
    a = m(i, { radiusMeters: P, y: 0.07 });
  r.add(a.group);
  let o = C({ w: 420, d: 420, cell: 1.4, color: 10327172, y: 0 });
  (o.position.set(0, 0, 0), r.add(o));
  let c = C({ w: 108, d: 112, cell: 0.5, color: 11774100, y: 0.05 });
  (c.position.set($.cx, 0, $.cz), r.add(c));
  let u = C({ w: 8, d: 104, cell: 0.55, color: 12760995, y: 0.06 });
  (u.position.set($.cx, 0, $.cz - 2), r.add(u));
  let d = C({ w: 26, d: 20, cell: 0.55, color: 13155752, y: 0.065 });
  (d.position.set($.cx, 0, $.cz + 20), r.add(d));
  for (let e of [-1, 1])
    for (let t of [-1, 1]) {
      let n = C({ w: 30, d: 26, cell: 2.2, color: 6453835, y: 0.055 });
      (n.position.set($.cx + e * 34, 0, $.cz + t * 30), r.add(n));
    }
  let f = $;
  (r.add(
    w({
      pts: [
        [f.x0, f.z0],
        [f.x0, f.z1],
      ],
      h: 3,
      thick: 0.6,
    }),
  ),
    r.add(
      w({
        pts: [
          [f.x1, f.z0],
          [f.x1, f.z1],
        ],
        h: 3,
        thick: 0.6,
      }),
    ),
    r.add(
      w({
        pts: [
          [f.x0, f.z0],
          [f.x1, f.z0],
        ],
        h: 3,
        thick: 0.6,
      }),
    ),
    r.add(
      w({
        pts: [
          [f.x0, f.z1],
          [f.cx - 7.6, f.z1],
        ],
        h: 3,
        thick: 0.6,
      }),
    ),
    r.add(
      w({
        pts: [
          [f.cx + 7.6, f.z1],
          [f.x1, f.z1],
        ],
        h: 3,
        thick: 0.6,
      }),
    ));
  let p = je({ w: 14, d: 8, h: 5.2 });
  (p.position.set(f.cx, 0, f.z1 - 0.5), (p.rotation.y = Math.PI), r.add(p));
  let h = Ae();
  (h.position.set(f.cx, 0, f.cz - 2), r.add(h));
  let g = Me({ w: 20, d: 9, h: 5.6 });
  (g.position.set(f.cx + 30, 0, f.cz - 4),
    (g.rotation.y = -Math.PI / 2),
    r.add(g));
  let _ = Me({ w: 20, d: 9, h: 5.6 });
  (_.position.set(f.cx - 30, 0, f.cz - 4),
    (_.rotation.y = Math.PI / 2),
    r.add(_));
  let v = Ne({ len: 34, w: 4.6, h: 3.4 });
  (v.position.set(f.cx - 44, 0, f.cz + 6), r.add(v));
  let y = Ne({ len: 34, w: 4.6, h: 3.4 });
  (y.position.set(f.cx + 44, 0, f.cz + 6), r.add(y));
  for (let e = 0; e < 8; e++) {
    let t = e < 4 ? 1 : -1,
      n = e % 4,
      i = f.cx + (n - 1.5) * 7,
      a = f.cz + t * 22;
    (r.add(G(0.6, 0.9, 0.6, V(), i, 0.45, a, 0.8)),
      r.add(G(0.8, 0.22, 0.8, B(), i, 1.01, a, 0.8)),
      r.add(
        G(
          0.5,
          0.5,
          0.5,
          L(`plaster`, { color: 14075042, roughness: 0.8, repeat: 1 }),
          i,
          1.37,
          a,
          0.8,
        ),
      ));
  }
  for (let e of [-1, 1]) b(r, f.cx + e * 7, f.cz + 16);
  function b(t, n, r) {
    (t.add(O(0.5, 0.6, 0.3, V(), n, 0.15, r, 8)),
      t.add(O(0.34, 0.4, 2.2, B(), n, 1.4, r, 8)),
      t.add(O(0.6, 0.5, 0.35, B(), n, 2.66, r, 8)),
      t.add(
        new e(new l(0.3, 10, 8), B())
          .translateX(n)
          .translateY(3.05)
          .translateZ(r),
      ));
  }
  (r.add(G(1.6, 0.8, 1.6, V(), f.cx, 0.4, f.cz + 26, 0.7)),
    r.add(O(0.9, 1, 0.7, B(), f.cx, 1.15, f.cz + 26, 10)),
    r.add(
      q({ text: `小雁塔`, x: f.cx + 12, z: f.z1 - 10, ry: -0.2, w: 2.6, h: 1 }),
    ),
    r.add(
      q({
        text: `荐福寺`,
        x: f.cx - 12,
        z: f.z1 - 10,
        ry: 0.2,
        w: 2.4,
        h: 0.9,
      }),
    ));
  let x = F(13124),
    S = [],
    T = 0,
    E = (e, t, n, i) => {
      for (let n of S) if ((n[0] - e) ** 2 + (n[1] - t) ** 2 < 49) return !1;
      if (
        (Math.abs(e - f.cx) < 12 && Math.abs(t - f.cz + 2) < 12) ||
        Math.abs(e - f.cx) < 6 ||
        (Math.abs(e - (f.cx + 30)) < 12 && Math.abs(t - f.cz + 4) < 12) ||
        (Math.abs(e - (f.cx - 30)) < 12 && Math.abs(t - f.cz + 4) < 12)
      )
        return !1;
      S.push([e, t]);
      let a = n + x() * (i - n);
      return (
        r.add(se({ x: e, z: t, h: a, s: 1 + x() * 0.3, seed: S.length + 5 })),
        !0
      );
    };
  for (let e = 0; e < 14; e++)
    E(f.cx - 48 + x() * 96, f.cz - 44 + x() * 88, 9, 14) && (T += 1);
  for (let e = 0; T < Pe.trees && e < Pe.trees * 8; e++) {
    let e = -200 + x() * 400,
      t = -200 + x() * 400;
    if (
      Math.hypot(e, t) > 204 ||
      (e > f.x0 - 4 && e < f.x1 + 4 && t > f.z0 - 4 && t < f.z1 + 4)
    )
      continue;
    let n = !1;
    for (let r of a.buildings)
      if ((r.cx - e) ** 2 + (r.cz - t) ** 2 < 100) {
        n = !0;
        break;
      }
    n || (E(e, t, 7, 11) && (T += 1));
  }
  let D = [
      8153682, 5922642, 9271907, 3752524, 11043423, 7031386, 4873579, 10123858,
    ],
    k = F(30482),
    A = Pe.people;
  for (let e = 0; e < A; e++) {
    let t, n;
    (e < A * 0.5
      ? ((t = f.x0 + 6 + k() * (f.x1 - f.x0 - 12)),
        (n = f.z0 + 6 + k() * (f.z1 - f.z0 - 12)))
      : e < A * 0.62
        ? ((t = f.cx - 14 + k() * 28), (n = f.cz + 14 + k() * 22))
        : ((t = -190 + k() * 380),
          (n = -190 + k() * 380),
          t > f.x0 && t < f.x1 && n > f.z0 && n < f.z1 && (t += 130)),
      Math.hypot(t, n) > 208 ||
        r.add(
          oe({
            x: t,
            z: n,
            s: 0.94 + k() * 0.16,
            coat: D[e % D.length],
            seed: e + 11,
          }),
        ));
  }
  let j = Ce(r, a, {
    skipRect: { x0: f.x0 - 6, x1: f.x1 + 6, z0: f.z0 - 6, z1: f.z1 + 6 },
    nearR: 120,
    radius: P,
  });
  return (
    (n.userData.stats = {
      people: A,
      trees: S.length,
      pagoda: { height: 43.4, tiers: 13, baseSide: 11.38, originalTiers: 15 },
      temple: { w: f.x1 - f.x0, d: f.z1 - f.z0 },
      osm: j,
      radiusMeters: P,
    }),
    n
  );
}
export { ke as buildDaming, Fe as buildXiaoyan };

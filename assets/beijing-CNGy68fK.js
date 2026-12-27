import {
  I as e,
  L as t,
  O as n,
  U as r,
  X as i,
  b as a,
  f as o,
  k as s,
  ot as c,
  p as l,
  u,
  x as d,
  z as f,
} from "./three-vendor-DY0bgGWj.js";
import { B as p, E as m, M as h, O as g, R as _ } from "./index-B4hg1884.js";
import {
  a as v,
  n as ee,
  o as y,
  r as b,
  s as x,
  t as te,
} from "./materials-XGWtRqu5.js";
import { n as S } from "./roof-C8oXb6Q0.js";
import { n as C, r as w, t as T } from "./osm-Dp4eb1iV.js";
import { c as E, i as D, l as O } from "./parts-CgHfPf_A.js";
var k = 14198076,
  A = 3103366,
  j = 5920592,
  M = () => b(`stone`, { color: 15196109, roughness: 0.88, repeat: 3 }),
  N = () => b(`stone`, { color: 13221800, roughness: 0.93, repeat: 4 }),
  P = () => b(`stone`, { color: 11708822, roughness: 0.95, repeat: 4 }),
  F = () => b(`plaster`, { color: 11680298, roughness: 0.93, repeat: 3 }),
  I = () => b(`wood`, { color: 9318178, roughness: 0.8, repeat: 1 }),
  ne = () => b(`wood`, { color: 3103318, roughness: 0.8, repeat: 1 }),
  L = () =>
    b(`stone`, { color: 7232314, roughness: 0.42, metalness: 0.62, repeat: 1 }),
  R = (e) => b(`tile`, { color: e, roughness: 0.88, repeat: 4 }),
  z = new f({
    color: 2761504,
    emissive: 16764810,
    emissiveIntensity: 1.2,
    roughness: 0.6,
    side: 2,
  });
function B(e) {
  return (
    e.traverse((e) => {
      e.isMesh &&
        e.material &&
        !Array.isArray(e.material) &&
        e.material.color &&
        e.material.color.getHex() === 2761504 &&
        e.material.emissive &&
        (e.material = z);
    }),
    e
  );
}
function V() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3.84, 64, 64, 64);
  (n.addColorStop(0, `rgba(20,16,12,0.90)`),
    n.addColorStop(0.42, `rgba(22,18,14,0.58)`),
    n.addColorStop(0.76, `rgba(24,20,16,0.20)`),
    n.addColorStop(1, `rgba(24,20,16,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128));
  let r = new l(e);
  return ((r.colorSpace = i), r);
}
function re(r = 0.72) {
  let i = [],
    a = [],
    s = new t({
      map: V(),
      transparent: !0,
      opacity: r,
      depthWrite: !1,
      side: 2,
      fog: !0,
    });
  return {
    add: (e, t, n, r, o = 0.06, s = 0) => {
      let c = Math.cos(s),
        l = Math.sin(s),
        u = [
          [-n, -r],
          [n, -r],
          [n, r],
          [-n, r],
        ].map(([n, r]) => [e + n * c + r * l, o, t - n * l + r * c]),
        d = [
          [0, 1],
          [1, 1],
          [1, 0],
          [0, 0],
        ];
      for (let e of [0, 1, 2, 0, 2, 3])
        (i.push(u[e][0], u[e][1], u[e][2]), a.push(d[e][0], d[e][1]));
    },
    build: (t = `ao-batch`) => {
      if (!i.length) return null;
      let r = new o();
      (r.setAttribute(`position`, new n(i, 3)),
        r.setAttribute(`uv`, new n(a, 2)),
        r.computeVertexNormals());
      let c = new e(r, s);
      return ((c.name = t), (c.renderOrder = 2), c);
    },
    count: () => i.length / 18,
  };
}
var H = null,
  U = () => {
    H = re();
  },
  W = (e, t, n, r, i = 0.06, a = 0) => {
    H && H.add(e, t, n, r, i, a);
  },
  G = (e) => {
    if (H) {
      let t = H.build(`ao-batch`);
      t && e.add(t);
    }
    H = null;
  };
function ie({ cx: r = 0, cz: i = 0, seg: a = 144 } = {}) {
  let c = new s();
  c.name = `far-silhouette`;
  let l = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    d = (s, c, u, d, f, p, m = 1) => {
      let h = [],
        g = [];
      for (let e = 0; e <= a; e++) {
        let t = (e / a) * Math.PI * 2,
          n = (Math.sin(t * f + p) * 0.5 + 0.5) * 0.72 + l(e, f) * 0.28,
          o = c + (u - c) * n,
          d = r + Math.cos(t) * s,
          m = i + Math.sin(t) * s;
        h.push(d, -16, m, d, o, m);
      }
      for (let e = 0; e < a; e++) {
        let t = e * 2;
        g.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let _ = new o();
      (_.setAttribute(`position`, new n(h, 3)),
        _.setIndex(g),
        _.computeVertexNormals());
      let v = new e(
        _,
        new t({
          color: d,
          fog: !0,
          side: 2,
          transparent: m < 1,
          opacity: m,
          depthWrite: m >= 1,
        }),
      );
      return (
        (v.name = `silhouette`),
        (v.castShadow = !1),
        (v.receiveShadow = !1),
        v
      );
    };
  (c.add(d(620, 9, 22, 11121594, 19, 0.7, 0.92)),
    c.add(d(860, 26, 58, 11976904, 9, 2.1, 0.72)),
    c.add(d(1120, 48, 94, 12766420, 5, 4.3, 0.52)));
  let f = new t({ color: 9344926, fog: !0, transparent: !0, opacity: 0.95 }),
    p = {};
  for (let t = 0; t < 96; t++) {
    let n = (t / 96) * Math.PI * 2 + l(t, 3) * 0.05,
      a = 215 + l(t, 7) * 115,
      o = 16 + l(t, 11) * 30,
      s = 14 + l(t, 13) * 26,
      d = 7 + l(t, 17) * 13,
      m = `${Math.round(o)}|${Math.round(d)}|${Math.round(s)}`;
    p[m] || (p[m] = new u(o, d, s));
    let h = new e(p[m], f);
    (h.position.set(r + Math.cos(n) * a, d / 2 - 3, i + Math.sin(n) * a),
      (h.rotation.y = -n),
      (h.castShadow = !1),
      (h.receiveShadow = !1),
      c.add(h));
  }
  return c;
}
var ae = { [k]: 3107663, [A]: 14198076, [j]: 7038556 },
  K = (e) => ae[e] || 7038556;
function q(e, { w: t, d: n, overhang: r = 2, tc: i }) {
  let a = b(`tile`, { color: i, roughness: 0.66, repeat: 3 }),
    o = t / 2 + r,
    c = n / 2 + r,
    l = new s();
  ((l.name = `roof-trim`),
    l.add(m(o * 2, 0.26, 0.32, a, 0, 0.02, c - 0.14)),
    l.add(m(o * 2, 0.26, 0.32, a, 0, 0.02, -c + 0.14)),
    l.add(m(0.32, 0.26, c * 2, a, o - 0.14, 0.02, 0)),
    l.add(m(0.32, 0.26, c * 2, a, -o + 0.14, 0.02, 0)));
  let u = Math.max(6, Math.round((o * 2) / 1.15));
  for (let e = 0; e < u; e++) {
    let t = -o + (e + 0.5) * ((o * 2) / u);
    for (let e of [c - 0.02, -c + 0.02]) {
      let n = g(0.115, 0.115, 0.14, a, t, 0.03, e, 8);
      ((n.rotation.x = Math.PI / 2), l.add(n));
    }
  }
  let d = b(`wood`, { color: 7023134, roughness: 0.9, repeat: 2 });
  (l.add(m(o * 2 - 0.4, 0.34, 0.1, d, 0, -0.34, c - 0.1)),
    l.add(m(o * 2 - 0.4, 0.34, 0.1, d, 0, -0.34, -c + 0.1)),
    e.add(l));
}
function J(e, { pw: t, pd: n, plinthH: r, y0: i = 0, mat: a }) {
  let o = a || M();
  (e.add(
    m(t + 0.42, Math.max(0.2, r * 0.13), n + 0.42, o, 0, i + r * 0.075, 0),
  ),
    e.add(m(t + 0.3, Math.max(0.16, r * 0.1), n + 0.3, o, 0, i + r * 0.3, 0)),
    e.add(m(t + 0.34, Math.max(0.16, r * 0.1), n + 0.34, o, 0, i + r * 0.7, 0)),
    e.add(
      m(t + 0.46, Math.max(0.2, r * 0.14), n + 0.46, o, 0, i + r * 0.92, 0),
    ));
}
function oe(e, { w: t, d: n, bodyH: r, y: i, pitch: a = 4.2 }) {
  let o = N();
  (e.add(m(t + 0.16, 0.66, n + 0.16, o, 0, i + 0.33, 0)),
    e.add(m(t + 0.08, 0.15, n + 0.08, P(), 0, i + r * 0.33, 0)));
  let s = b(`wood`, { color: 8006174, roughness: 0.84, repeat: 1 }),
    c = Math.max(3, Math.round(t / a));
  for (let a = 0; a <= c; a++) {
    let o = -t / 2 + (a * t) / c;
    for (let t of [n / 2 + 0.04, -n / 2 - 0.04])
      e.add(m(0.3, r, 0.1, s, o, i + r / 2, t));
  }
  let l = Math.max(2, Math.round(n / a));
  for (let a = 1; a < l; a++) {
    let o = -n / 2 + (a * n) / l;
    for (let n of [t / 2 + 0.04, -t / 2 - 0.04])
      e.add(m(0.1, r, 0.3, s, n, i + r / 2, o));
  }
}
function se(e, { w: t, d: n, y: r, bodyH: i, count: a = 5 }) {
  let o = Math.min(i * 0.7, 6),
    s = Math.min(2, (t * 0.46) / a),
    c = b(`wood`, { color: 8006174, roughness: 0.76, repeat: 1 }),
    l = L(),
    u = -(a * s) / 2 + s / 2,
    d = n / 2 + 0.07;
  for (let t = 0; t < a; t++) {
    let n = u + t * s;
    (e.add(m(s - 0.14, o, 0.14, c, n, r + o / 2 + 0.12, d)),
      e.add(m(s, 0.26, 0.22, c, n, r + o + 0.2, d)));
    for (let t of [-1, 1])
      e.add(m(0.08, o, 0.19, c, n + t * (s / 2 - 0.03), r + o / 2 + 0.12, d));
    for (let t = 0; t < 4; t++)
      for (let i = 0; i < 4; i++)
        e.add(
          m(
            0.07,
            0.07,
            0.05,
            l,
            n - s * 0.29 + s * 0.193 * i,
            r + 0.95 + t * 0.62,
            d + 0.09,
          ),
        );
    let i = g(0.1, 0.1, 0.03, l, n, r + o * 0.56, d + 0.1, 10);
    ((i.rotation.x = Math.PI / 2), e.add(i));
  }
  e.add(m(a * s + 0.24, 0.2, 0.36, M(), 0, r + 0.1, d + 0.04));
}
function Y(e, t, n, r, i = 13616818, a = 1.6, o = 0.05) {
  let s = _(e, t, { color: i, cell: a, y: o });
  return ((s.position.x = n), (s.position.z = r), s);
}
function X(e, t) {
  return (
    e.traverse((e) => {
      if (!e.isMesh) return;
      let n = Array.isArray(e.material) ? e.material : [e.material];
      for (let e of n)
        e &&
          ((e.polygonOffset = !0),
          (e.polygonOffsetFactor = t),
          (e.polygonOffsetUnits = t),
          (e.needsUpdate = !0));
    }),
    e
  );
}
function ce(e, { h: t = 9, thick: n = 2.4, cap: r = j } = {}) {
  let i = new s(),
    a = F(),
    o = R(r);
  for (let r = 0; r < e.length - 1; r++) {
    let [s, c] = e[r],
      [l, u] = e[r + 1],
      d = Math.hypot(l - s, u - c),
      f = Math.atan2(-(u - c), l - s),
      p = m(d, t, n, a, (s + l) / 2, t / 2, (c + u) / 2);
    ((p.rotation.y = f), i.add(p));
    let h = m(d, 0.85, n + 0.9, o, (s + l) / 2, t + 0.42, (c + u) / 2);
    ((h.rotation.y = f), i.add(h));
    let g = m(d, 0.24, 0.4, o, (s + l) / 2, t + 0.95, (c + u) / 2);
    ((g.rotation.y = f), i.add(g));
  }
  return i;
}
function Z({
  len: e,
  x: t = 0,
  z: n = 0,
  ry: r = 0,
  y: i = 0,
  h: a = 0.95,
  step: o = 2.2,
} = {}) {
  let c = new s(),
    l = M();
  (c.add(m(e, 0.14, 0.26, l, 0, a, 0)),
    c.add(m(e, 0.18, 0.32, l, 0, 0.09, 0)),
    c.add(m(e, a * 0.5, 0.09, l, 0, a * 0.5, 0)));
  let u = Math.max(2, Math.round(e / o));
  for (let t = 0; t <= u; t++) {
    let n = -e / 2 + (t * e) / u;
    (c.add(m(0.19, a + 0.1, 0.25, l, n, (a + 0.1) / 2, 0)),
      c.add(m(0.27, 0.12, 0.33, l, n, a + 0.16, 0)),
      c.add(m(0.21, 0.06, 0.27, l, n, a + 0.25, 0)));
  }
  return (
    c.add(m(e - 0.1, 0.05, 0.11, l, 0, a * 0.72, 0)),
    c.add(m(e - 0.1, 0.05, 0.11, l, 0, a * 0.34, 0)),
    c.position.set(t, i, n),
    (c.rotation.y = r),
    c
  );
}
function Q({ r: t, y: n = 0, posts: r = 48, h: i = 0.95 } = {}) {
  let a = new s(),
    o = M(),
    l = new e(new c(t, 0.1, 6, 80), o);
  ((l.rotation.x = Math.PI / 2), (l.position.y = n + i), a.add(l));
  let u = new e(new c(t, 0.16, 6, 80), o);
  ((u.rotation.x = Math.PI / 2), (u.position.y = n + 0.1), a.add(u));
  for (let e = 0; e < r; e++) {
    let s = (e / r) * Math.PI * 2,
      c = Math.cos(s) * t,
      l = Math.sin(s) * t;
    (a.add(m(0.17, i + 0.1, 0.23, o, c, n + (i + 0.1) / 2, l)),
      a.add(m(0.25, 0.13, 0.31, o, c, n + i + 0.17, l)));
  }
  return a;
}
function $({
  w: e = 40,
  d: t = 20,
  bodyH: n = 10,
  roofH: r = 9,
  roofColor: i = k,
  double: a = !1,
  eaveH: o = 4.6,
  upperH: c = 5.4,
  plinthH: l = 0,
  plinthPad: u = 3.2,
  plinthStairs: d = !0,
  columns: f = !0,
  windows: p = !0,
  brackets: h = !0,
  plaque: _ = null,
  plaqueBg: C = 1976890,
  plaqueFg: w = 15254634,
  roofRows: T = 12,
  roofCols: E = 34,
  curve: D = 0.42,
  wallColor: O = 11680298,
  columnPitch: A = 4.2,
  finial: j = !1,
  finialH: N = 0,
  bracketTiers: P = 2,
} = {}) {
  let F = new s(),
    L = b(`plaster`, { color: O, roughness: 0.93, repeat: 3 }),
    R = I(),
    z = ne(),
    V = 0;
  if (l > 0) {
    let n = e + u * 2,
      r = t + u * 2;
    (F.add(m(n, l, r, M(), 0, l / 2, 0)),
      J(F, { pw: n, pd: r, plinthH: l, y0: 0 }),
      F.add(m(n + 0.5, 0.22, r + 0.5, M(), 0, l + 0.11, 0)));
    for (let [e, t, i, a] of [
      [n, 0, r / 2 - 0.3, 0],
      [n, 0, -r / 2 + 0.3, 0],
      [r, n / 2 - 0.3, 0, Math.PI / 2],
      [r, -n / 2 + 0.3, 0, Math.PI / 2],
    ]) {
      let n = y({ len: e, h: 0.95, posts: Math.max(4, Math.round(e / 1.6)) });
      (n.position.set(t, l + 0.22, i), (n.rotation.y = a), F.add(n));
    }
    if (d) {
      let n = Math.max(3, Math.round(l / 0.36)),
        r = n * 0.38,
        i = x({ w: Math.min(e * 0.4, 16), steps: n, rise: l / n, tread: 0.38 });
      ((i.rotation.y = Math.PI), i.position.set(0, 0, t / 2 + u + r), F.add(i));
    }
    V = l + 0.22;
  }
  if (
    (F.add(m(e, n, t, L, 0, V + n / 2, 0)),
    oe(F, { w: e, d: t, bodyH: n, y: V, pitch: A }),
    se(F, {
      w: e,
      d: t,
      y: V,
      bodyH: n,
      count: Math.max(3, Math.min(7, Math.round(e / 9))),
    }),
    f)
  ) {
    let r = Math.max(3, Math.round(e / A));
    for (let i = 0; i <= r; i++) {
      let a = -e / 2 + (i * e) / r;
      for (let e of [t / 2 + 0.55, -t / 2 - 0.55])
        F.add(g(0.42, 0.5, n, R, a, V + n / 2, e, 18));
    }
    let i = Math.max(2, Math.round(t / A));
    for (let r = 1; r < i; r++) {
      let a = -t / 2 + (r * t) / i;
      for (let t of [e / 2 + 0.55, -e / 2 - 0.55])
        F.add(g(0.42, 0.5, n, R, t, V + n / 2, a, 18));
    }
    (F.add(m(e + 1.6, 0.85, 0.72, z, 0, V + n - 0.42, t / 2 + 0.55)),
      F.add(m(e + 1.6, 0.85, 0.72, z, 0, V + n - 0.42, -t / 2 - 0.55)),
      F.add(m(0.72, 0.85, t + 1.6, z, e / 2 + 0.55, V + n - 0.42, 0)),
      F.add(m(0.72, 0.85, t + 1.6, z, -e / 2 - 0.55, V + n - 0.42, 0)));
  }
  if (p) {
    let r = Math.max(2, Math.round(e / 5.2));
    for (let i = 0; i < r; i++) {
      let a = -e / 2 + ((i + 0.5) * e) / r;
      for (let [i, o] of [
        [t / 2 + 0.02, 0],
        [-t / 2 - 0.02, Math.PI],
      ]) {
        let t = B(
          ee({ w: Math.min(2.6, (e / r) * 0.6), h: n * 0.5, cols: 5, rows: 4 }),
        );
        (t.position.set(a, V + n * 0.42, i), (t.rotation.y = o), F.add(t));
      }
    }
  }
  if (h) {
    let r = Math.max(4, Math.round(e / 3.4));
    for (let i = 0; i <= r; i++) {
      let a = -e / 2 + (i * e) / r;
      for (let i of [t / 2 + 0.5, -t / 2 - 0.5])
        F.add(
          te({ width: (e / r) * 0.8, tiers: P })
            .translateX(a)
            .translateY(V + n)
            .translateZ(i),
        );
    }
    let i = Math.max(2, Math.round(t / 3.4));
    for (let r = 0; r <= i; r++) {
      let a = -t / 2 + (r * t) / i;
      for (let r of [e / 2 + 0.5, -e / 2 - 0.5])
        F.add(
          te({ width: (t / i) * 0.8, tiers: P })
            .translateX(r)
            .translateY(V + n)
            .translateZ(a)
            .rotateY(Math.PI / 2),
        );
    }
  }
  if (a) {
    let a = S({
      w: e + 3,
      d: t + 3,
      h: o,
      overhang: 2.6,
      color: i,
      curve: D,
      rows: Math.max(6, T - 4),
      cols: E,
    });
    ((a.position.y = V + n),
      F.add(a),
      q(a, { w: e + 3, d: t + 3, overhang: 2.6, tc: K(i) }));
    let s = e * 0.84,
      l = t * 0.84;
    F.add(m(s, c, l, L, 0, V + n + c / 2, 0));
    let u = Math.max(2, Math.round(s / 5));
    for (let e = 0; e < u; e++) {
      let t = -s / 2 + ((e + 0.5) * s) / u;
      for (let [e, r] of [
        [l / 2 + 0.02, 0],
        [-l / 2 - 0.02, Math.PI],
      ]) {
        let i = B(
          ee({ w: Math.min(2.2, (s / u) * 0.6), h: c * 0.6, cols: 4, rows: 3 }),
        );
        (i.position.set(t, V + n + c * 0.5, e), (i.rotation.y = r), F.add(i));
      }
    }
    for (let e = 0; e <= u; e++) {
      let t = -s / 2 + (e * s) / u;
      for (let e of [l / 2 + 0.4, -l / 2 - 0.4])
        F.add(g(0.28, 0.32, c, R, t, V + n + c / 2, e, 16));
    }
    let d = S({
      w: s + 1.4,
      d: l + 1.4,
      h: r,
      overhang: 1.8,
      color: i,
      curve: D,
      rows: T,
      cols: Math.round(E * 0.8),
      finial: j,
      finialH: N,
    });
    ((d.position.y = V + n + c),
      F.add(d),
      q(d, { w: s + 1.4, d: l + 1.4, overhang: 1.8, tc: K(i) }));
  } else {
    let a = S({
      w: e + 1.6,
      d: t + 1.6,
      h: r,
      overhang: 2,
      color: i,
      curve: D,
      rows: T,
      cols: E,
      finial: j,
      finialH: N,
    });
    ((a.position.y = V + n),
      F.add(a),
      q(a, { w: e + 1.6, d: t + 1.6, overhang: 2, tc: K(i) }));
  }
  if (_) {
    let r = v({ text: _, w: Math.min(e * 0.3, 7), h: 1.5, bg: C, fg: w });
    (r.position.set(0, V + n * 0.72, t / 2 + 1.5), F.add(r));
  }
  return F;
}
function le({
  len: e,
  x: t,
  z: n,
  ry: r = 0,
  h: i = 4.8,
  depth: a = 6.5,
  color: o = j,
}) {
  let c = new s(),
    l = F(),
    u = I();
  c.add(m(e, i, a, l, 0, i / 2, 0));
  let d = Math.max(2, Math.round(e / 3.4));
  for (let t = 0; t <= d; t++) {
    let n = -e / 2 + (t * e) / d;
    for (let e of [a / 2 + 0.4, -a / 2 - 0.4])
      c.add(g(0.26, 0.3, i, u, n, i / 2, e, 10));
  }
  let f = S({
    w: e,
    d: a + 2.4,
    h: 1.9,
    overhang: 1.3,
    color: o,
    curve: 0.4,
    rows: 4,
    cols: Math.max(8, Math.round(e / 2.4)),
  });
  return (
    (f.position.y = i),
    c.add(f),
    c.position.set(t, 0, n),
    (c.rotation.y = r),
    c
  );
}
function ue({ x: e, y: t = 0, z: n, s: r = 1 }) {
  let i = new s(),
    a = M(),
    o = L();
  i.add(m(1.8 * r, 0.55 * r, 2.6 * r, a, 0, 0.27 * r, 0));
  let c = g(1.35 * r, 1.35 * r, 0.2 * r, o, 0, 1.25 * r, 0, 20);
  ((c.rotation.x = 0.62), i.add(c));
  let l = m(0.09 * r, 1.9 * r, 0.09 * r, o, 0, 1.7 * r, 0);
  return ((l.rotation.x = 0.62), i.add(l), i.position.set(e, t, n), i);
}
function de({ x: e, y: t = 0, z: n, s: r = 1 }) {
  let i = new s(),
    a = L(),
    o = p(0.9 * r, a, 0, 0.95 * r, 0, 12);
  (o.scale.set(1.45, 0.72, 1.05),
    i.add(o),
    i.add(p(0.34 * r, a, 1.3 * r, 1 * r, 0)));
  for (let [e, t] of [
    [0.72, 0.62],
    [0.72, -0.62],
    [-0.72, 0.62],
    [-0.72, -0.62],
  ])
    i.add(m(0.3 * r, 0.4 * r, 0.3 * r, a, e * r, 0.22 * r, t * r));
  return (i.position.set(e, t, n), i);
}
function fe({ x: e, y: t = 0, z: n, s: r = 1 }) {
  let i = new s(),
    a = L(),
    o = p(0.55 * r, a, 0, 1.45 * r, 0, 12);
  (o.scale.set(1.35, 0.95, 0.9),
    i.add(o),
    i.add(g(0.09 * r, 0.13 * r, 1.4 * r, a, 0.48 * r, 2.25 * r, 0, 8)),
    i.add(p(0.2 * r, a, 0.55 * r, 3 * r, 0)),
    i.add(m(0.55 * r, 0.55 * r, 0.1 * r, a, -0.1 * r, 1.55 * r, 0)));
  for (let e of [-0.2, 0.2])
    i.add(g(0.05 * r, 0.05 * r, 1.45 * r, a, e * r, 0.72 * r, 0.15 * r, 6));
  return (i.position.set(e, t, n), i);
}
function pe({ x: e, y: t = 0, z: n, s: r = 1 }) {
  let i = new s(),
    a = M(),
    o = L();
  (i.add(m(1.5 * r, 0.85 * r, 1.5 * r, a, 0, 0.42 * r, 0)),
    i.add(g(0.92 * r, 1.05 * r, 0.95 * r, o, 0, 1.32 * r, 0, 16)));
  for (let [e, t] of [
    [0.72, 0.72],
    [0.72, -0.72],
    [-0.72, 0.72],
    [-0.72, -0.72],
  ])
    i.add(g(0.1 * r, 0.1 * r, 0.75 * r, o, e * r, 0.37 * r, t * r, 6));
  return (
    i.add(g(0.72 * r, 0.95 * r, 0.5 * r, o, 0, 2.02 * r, 0, 16)),
    i.add(p(0.2 * r, o, 0, 2.35 * r, 0)),
    i.position.set(e, t, n),
    i
  );
}
function me({ x: e, z: t, y: n = 0, h: r = 5.2, s: i = 1 }) {
  let a = new s(),
    o = b(`wood`, { color: 6044196, roughness: 0.9, repeat: 1 });
  (a.add(g(0.1 * i, 0.15 * i, r, o, 0, r / 2, 0, 8)),
    a.add(m(1 * i, 0.14 * i, 0.14 * i, o, 0.42 * i, r, 0)));
  let c = h({ s: 1 * i });
  return (
    c.position.set(0.8 * i, r - 0.42 * i, 0),
    a.add(c),
    a.position.set(e, n, t),
    a
  );
}
function he({ x: e, z: t, s: n = 1 }) {
  let r = new s(),
    i = M();
  return (
    r.add(m(2.4 * n, 0.6 * n, 2.4 * n, i, 0, 0.3 * n, 0)),
    r.add(m(1.7 * n, 0.55 * n, 1.7 * n, i, 0, 0.88 * n, 0)),
    r.add(g(0.34 * n, 0.5 * n, 8 * n, i, 0, 5.1 * n, 0, 12)),
    r.add(m(2.3 * n, 0.18 * n, 0.42 * n, i, 0, 8.3 * n, 0)),
    r.add(g(1 * n, 0.9 * n, 0.28 * n, i, 0, 9.35 * n, 0, 18)),
    r.add(p(0.42 * n, i, 0, 9.9 * n, 0)),
    r.position.set(e, 0, t),
    r
  );
}
function ge({ x: t, z: n, h: r = 10, seed: i = 0 }) {
  let o = new s(),
    c = b(`wood`, { color: 5522223, roughness: 0.95, repeat: 1 }),
    l = b(`plaster`, {
      color: i % 2 ? 4020793 : 3362093,
      roughness: 0.9,
      repeat: 1,
    });
  o.add(g(0.16, 0.32, r * 0.42, c, 0, r * 0.21, 0, 8));
  for (let t = 0; t < 4; t++) {
    let n = 1.8 - (t / 4) * 1.15,
      i = new e(new a(n, r * 0.36, 16), l);
    ((i.position.y = r * 0.3 + t * r * 0.17), (i.castShadow = !0), o.add(i));
  }
  return (o.position.set(t, 0, n), o);
}
function _e({ w: t, d: n, x: i, z: a, y: o = 0.06 }) {
  let s = new e(
    new r(t, n),
    b(`water`, {
      color: 6065050,
      roughness: 0.3,
      metalness: 0.1,
      transparent: !0,
      opacity: 0.9,
    }),
  );
  return (
    (s.rotation.x = -Math.PI / 2),
    s.position.set(i, o, a),
    (s.receiveShadow = !0),
    s
  );
}
function ve({ x: t, z: n, len: r = 16, w: i = 8, y: a = 0.75 }) {
  let o = new s(),
    l = M();
  o.add(m(i, 0.55, r, l, 0, a, 0));
  for (let t = 0; t < 3; t++) {
    let n = new e(new c(i * 0.3, 0.32, 8, 16, Math.PI), l);
    ((n.rotation.y = Math.PI / 2),
      (n.rotation.z = Math.PI),
      n.position.set(0, a - 0.2, -r / 3 + (t * r) / 3),
      o.add(n));
  }
  for (let e of [-1, 1]) {
    let t = y({ len: r, h: 0.85, posts: Math.max(4, Math.round(r / 1.6)) });
    (t.position.set((e * i) / 2, a + 0.28, 0),
      (t.rotation.y = Math.PI / 2),
      o.add(t));
  }
  return (o.position.set(t, 0, n), o);
}
function ye(
  e,
  t,
  {
    radius: n = 175,
    avoid: r = null,
    keepOut: i = null,
    detail: a = `near`,
  } = {},
) {
  if (!t) return null;
  let o = T(t, { radiusMeters: n, y: 0.02 });
  e.add(o.group);
  let s = (o.buildings || []).filter((e) => {
    if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
    let [t, n] = w(e.poly);
    if (r && r(t, n)) return !1;
    if (i) {
      let t = 1 / 0,
        n = -1 / 0,
        r = 1 / 0,
        a = -1 / 0;
      for (let [i, o] of e.poly)
        (i < t && (t = i),
          i > n && (n = i),
          o < r && (r = o),
          o > a && (a = o));
      if (n > i[0] && t < i[1] && a > i[2] && r < i[3]) return !1;
    }
    return !0;
  });
  return (
    e.add(C(s, { style: `imperial`, detail: a })),
    { ...o, kept: s.length }
  );
}
function be(t) {
  let n = new s();
  (U(),
    n.add(X(E({ w: 1240, d: 1240, cell: 6.5, color: 9212053, y: -0.09 }), 0)),
    n.add(X(E({ w: 640, d: 640, cell: 0.72, color: 9275258 }), -1)),
    n.add(X(Y(236, 330, 0, -6, 9077880, 0.74, 0.05), -2)),
    n.add(X(Y(20, 320, 0, -6, 14867143, 1.35, 0.07), -5)),
    n.add(X(Y(150, 34, 0, 131, 13222059, 1.6, 0.06), -4)),
    n.add(X(Y(150, 74, 0, 65, 13222059, 1.6, 0.06), -4)),
    ye(n, t, {
      radius: 175,
      detail: `near`,
      avoid: (e, t) => Math.abs(e) < 112 && t > -190 && t < 165,
      keepOut: [-114, 114, -182, 172],
    }),
    n.add(
      ce(
        [
          [-110, 168],
          [-110, -178],
          [110, -178],
          [110, 168],
          [-110, 168],
        ],
        { h: 9.5, thick: 2.6, cap: j },
      ),
    ));
  let r = new s(),
    i = b(`brick`, { color: 10984582, roughness: 0.95, repeat: 5 });
  (r.add(m(60, 12, 25, i, 0, 6, 0)),
    r.add(m(62, 2.2, 27, M(), 0, 1.1, 0)),
    J(r, { pw: 62, pd: 27, plinthH: 2.2, y0: 0 }));
  for (let e = 0; e < 22; e++) {
    let t = -29 + (58 / 21) * e;
    for (let e of [12.2, -12.2]) r.add(m(1.1, 1.7, 0.9, i, t, 12.8, e));
  }
  for (let t of [-18, 0, 18]) {
    let n = t === 0 ? 8 : 6;
    r.add(
      m(n, 9, 1, b(`wood`, { color: 2759702, roughness: 0.7 }), t, 4.5, 12.6),
    );
    let i = new e(
      new d(n / 2, n / 2, 1, 18, 1, !1, 0, Math.PI),
      b(`wood`, { color: 2759702, roughness: 0.7 }),
    );
    ((i.rotation.z = Math.PI / 2), i.position.set(t, 9, 12.6), r.add(i));
  }
  for (let e of [-1, 1]) {
    (r.add(m(34, 9.5, 20, i, e * 47, 4.75, 14)),
      r.add(m(36, 1, 22, M(), e * 47, 0.5, 14)));
    let t = S({
      w: 36,
      d: 20,
      h: 4.2,
      overhang: 1.6,
      color: j,
      curve: 0.4,
      rows: 8,
      cols: 30,
    });
    (t.position.set(e * 47, 9.5, 14), r.add(t));
  }
  let a = $({
    w: 52,
    d: 22,
    bodyH: 9,
    roofH: 10,
    double: !0,
    eaveH: 4.4,
    upperH: 5.6,
    roofColor: k,
    plaque: `午门`,
    plaqueBg: 1911354,
    roofRows: 10,
    roofCols: 26,
    bracketTiers: 1,
  });
  ((a.position.y = 12),
    r.add(a),
    r.position.set(0, 0, 128),
    n.add(r),
    n.add(X(_e({ w: 150, d: 12, x: 0, z: 108, y: 0.12 }), -3)));
  for (let [e, t] of [
    [-22, 7],
    [0, 10],
    [22, 7],
  ])
    n.add(ve({ x: e, z: 108, len: 16, w: t }));
  let o = $({
    w: 34,
    d: 16,
    bodyH: 9,
    roofH: 8.5,
    double: !0,
    eaveH: 4,
    upperH: 4.6,
    roofColor: k,
    plinthH: 2.4,
    plinthPad: 3.6,
    plaque: `太和门`,
    plaqueBg: 1911354,
    roofRows: 8,
    roofCols: 20,
    bracketTiers: 1,
  });
  (o.position.set(0, 0, 92), n.add(o));
  for (let e of [-1, 1])
    n.add(O({ x: e * 12, z: 104, ry: Math.atan2(e, 1), s: 1.7 }));
  let c = [
      { w: 124, d: 156, h: 2.71 },
      { w: 116, d: 148, h: 2.71 },
      { w: 108, d: 140, h: 2.71 },
    ],
    l = 0;
  for (let e = 0; e < c.length; e++) {
    let t = c[e];
    (n.add(m(t.w, t.h, t.d, M(), 0, l + t.h / 2, -22)),
      n.add(m(t.w + 0.38, 0.26, t.d + 0.38, M(), 0, l + t.h * 0.14, -22)),
      n.add(m(t.w + 0.3, 0.2, t.d + 0.3, M(), 0, l + t.h * 0.62, -22)),
      n.add(m(t.w + 0.5, 0.18, t.d + 0.5, M(), 0, l + t.h + 0.09, -22)),
      (l += t.h));
  }
  let u = l;
  for (let [e, t, r, i] of [
    [108, 0, 47.6, 0],
    [108, 0, -91.6, 0],
    [140, 53.6, -22, Math.PI / 2],
    [140, -53.6, -22, Math.PI / 2],
  ])
    n.add(Z({ len: e, x: t, z: r, ry: i, y: u + 0.18, step: 2.6 }));
  (n.add(
    Z({
      len: c[1].w,
      x: 0,
      z: -22 + c[1].d / 2 - 0.4,
      y: c[0].h + 0.18,
      step: 2.8,
    }),
  ),
    n.add(
      Z({ len: c[0].w, x: 0, z: -22 + c[0].d / 2 - 0.4, y: 0.05, step: 3 }),
    ));
  {
    let e = 8.64,
      t = x({ w: 24, steps: 24, rise: u / 24, tread: 0.36 });
    ((t.rotation.y = Math.PI), t.position.set(0, 0, 56.64), n.add(t));
    let r = m(6, 0.22, Math.hypot(e, u), M(), 0, u * 0.5 + 0.12, 52.32);
    ((r.rotation.x = Math.atan2(u, e)), n.add(r));
  }
  let f = $({
    w: 64,
    d: 37,
    bodyH: 10.6,
    roofH: 9.8,
    double: !0,
    eaveH: 4.8,
    upperH: 5.1,
    roofColor: k,
    plinthH: 1.2,
    plinthPad: 3.2,
    plinthStairs: !0,
    plaque: `太和殿`,
    plaqueBg: 1845820,
    plaqueFg: 15519618,
    roofRows: 14,
    roofCols: 36,
    columnPitch: 4.3,
    bracketTiers: 1,
  });
  (f.position.set(0, u, 0),
    (f.name = `audit:taihe`),
    n.add(f),
    n.add(ue({ x: -22, y: u, z: 20, s: 1.4 })),
    n.add(de({ x: 22, y: u, z: 20, s: 1.5 })),
    n.add(fe({ x: -22, y: u, z: 30, s: 1.4 })),
    n.add(de({ x: 22, y: u, z: 30, s: 1.5 })));
  for (let e = 0; e < 8; e++)
    n.add(pe({ x: -35 + e * 10, y: u, z: 56, s: 1.1 }));
  for (let e of [-1, 1])
    n.add(O({ x: e * 20, y: u, z: 14, ry: Math.atan2(e, 1), s: 1.6 }));
  {
    let t = P();
    for (let e = 0; e < 7; e++)
      for (let r of [-1, 1])
        for (let i = 0; i < 2; i++)
          n.add(m(1.2, 0.55, 1.2, t, r * (15 + i * 7), u + 0.27, 2 + e * 6.4));
    for (let t of [-1, 1])
      for (let r = 0; r < 4; r++) {
        let i = new e(new d(0.9, 0.7, 1.5, 18), L());
        (i.position.set(t * 30, u + 0.75, 4 + r * 12), n.add(i));
      }
  }
  let p = $({
    w: 24,
    d: 24,
    bodyH: 8.5,
    roofH: 11,
    roofColor: k,
    plinthH: 1,
    plinthPad: 2.6,
    plaque: `中和殿`,
    plaqueBg: 1845820,
    roofRows: 10,
    roofCols: 18,
    curve: 0.5,
    finial: !0,
    finialH: 1.2,
    bracketTiers: 1,
  });
  (p.position.set(0, u, -44), n.add(p));
  let h = $({
    w: 50,
    d: 25,
    bodyH: 10,
    roofH: 9.5,
    double: !0,
    eaveH: 4.6,
    upperH: 5.4,
    roofColor: k,
    plinthH: 1.2,
    plinthPad: 3,
    plaque: `保和殿`,
    plaqueBg: 1845820,
    roofRows: 10,
    roofCols: 28,
    bracketTiers: 1,
  });
  (h.position.set(0, u, -78), n.add(h));
  for (let e of [-1, 1])
    (n.add(
      le({
        len: 96,
        x: e * 74,
        z: 34,
        ry: Math.PI / 2,
        h: 5.2,
        depth: 7,
        color: j,
      }),
    ),
      n.add(
        le({
          len: 60,
          x: e * 62,
          z: -74,
          ry: Math.PI / 2,
          h: 5,
          depth: 6.5,
          color: j,
        }),
      ));
  let g = $({
    w: 26,
    d: 14,
    bodyH: 8,
    roofH: 7.5,
    double: !1,
    roofColor: k,
    plinthH: 2.2,
    plinthPad: 3.2,
    plaque: `乾清门`,
    plaqueBg: 1845820,
    roofRows: 8,
    roofCols: 18,
    bracketTiers: 1,
  });
  (g.position.set(0, 0, -116), n.add(g));
  let _ = $({
    w: 45,
    d: 21,
    bodyH: 9,
    roofH: 9,
    double: !0,
    eaveH: 4.4,
    upperH: 5,
    roofColor: k,
    plinthH: 4,
    plinthPad: 3.4,
    plaque: `乾清宫`,
    plaqueBg: 1845820,
    roofRows: 10,
    roofCols: 28,
    bracketTiers: 1,
  });
  (_.position.set(0, 0, -146), n.add(_));
  for (let e of [-1, 1])
    n.add(O({ x: e * 13, z: -132, ry: Math.atan2(e, 1), s: 1.6 }));
  for (let e = 150; e >= -160; e -= 26)
    for (let t of [-1, 1]) n.add(me({ x: t * 8.5, z: e, h: 5, s: 1 }));
  let v = b(`plaster`, { color: 11680298, roughness: 0.9 });
  for (let e of [-1, 1])
    for (let t = 0; t < 6; t++) {
      let r = e * (74 + (t % 3) * 12),
        i = 118 - t * 46 + (e > 0 ? 0 : 18);
      (n.add(m(9, 4.2, 5.4, v, r, 2.1 + 0.2, i)),
        n.add(m(9.6, 0.5, 6, P(), r, 0.25, i)));
      let a = S({
        w: 10.2,
        d: 6.4,
        h: 2.2,
        overhang: 0.9,
        color: j,
        curve: 0.35,
        rows: 3,
        cols: 6,
      });
      (a.position.set(r, 4.4, i), n.add(a));
    }
  for (let e = 0; e < 26; e++) {
    let t = (e % 2 ? 1 : -1) * (86 + (e % 4) * 6),
      r = -150 + ((e * 37) % 300);
    n.add(ge({ x: t, z: r, h: 8 + (e % 4), seed: e }));
  }
  (W(0, 128, 34, 15),
    W(0, 92, 23, 14, 0.09),
    W(0, 0, 34, 20, u + 0.05),
    W(0, -44, 16, 16, u + 0.05),
    W(0, -78, 28, 16, u + 0.05),
    W(0, -116, 16, 10, 0.09),
    W(0, -146, 26, 13, 0.09));
  for (let e of [-1, 1]) (W(e * 74, 34, 6, 50), W(e * 62, -74, 6, 32));
  for (let e = 0; e < 26; e++)
    W((e % 2 ? 1 : -1) * (86 + (e % 4) * 6), -150 + ((e * 37) % 300), 3.4, 3.4);
  for (let e of [-1, 1]) W(e * 12, 104, 2.6, 2.6, 0.09);
  return (n.add(ie({ cx: 0, cz: -6 })), G(n), n);
}
function xe(t) {
  let n = new s();
  (U(),
    n.add(E({ w: 1240, d: 1240, cell: 6.5, color: 9212053, y: -0.09 })),
    n.add(E({ w: 560, d: 560, cell: 1.15, color: 11577236 })),
    n.add(Y(260, 220, 0, 60, 12827302, 1.7, 0.05)),
    n.add(Y(120, 40, 0, 6, 13879989, 1.5, 0.06)),
    n.add(Y(16, 200, 0, 90, 14998729, 1.3, 0.07)),
    ye(n, t, {
      radius: 175,
      detail: `near`,
      avoid: (e, t) => Math.abs(e) < 74 && t > -46 && t < 92,
    }));
  let r = new s(),
    i = 34.7,
    a = 14.6;
  (r.add(m(66, a, i, F(), 0, a / 2, 0)),
    r.add(m(67.6, 2.4, 36.300000000000004, M(), 0, 1.2, 0)),
    J(r, { pw: 67.6, pd: 36.300000000000004, plinthH: 2.4, y0: 0 }));
  for (let e = 0; e < 24; e++) {
    let t = -32 + (64 / 23) * e;
    for (let e of [i / 2 - 0.5, -16.85])
      r.add(m(1.2, 1.8, 0.9, F(), t, 15.5, e));
  }
  r.add(m(66.6, 0.5, 35.300000000000004, M(), 0, 14.4, 0));
  let o = b(`wood`, { color: 2759702, roughness: 0.7 });
  for (let [t, n] of [
    [-19, 6.5],
    [0, 9],
    [19, 6.5],
  ]) {
    r.add(m(n, 11, 1.2, o, t, 5.5, 17.450000000000003));
    let i = new e(new d(n / 2, n / 2, 1.2, 20, 1, !1, 0, Math.PI), o);
    ((i.rotation.z = Math.PI / 2),
      i.position.set(t, 11, 17.450000000000003),
      r.add(i));
  }
  let c = $({
    w: 57,
    d: 26,
    bodyH: 7.4,
    roofH: 8.3,
    double: !0,
    eaveH: 4.2,
    upperH: 4.4,
    roofColor: k,
    plaque: `天安门`,
    plaqueBg: 10365471,
    plaqueFg: 15914622,
    roofRows: 14,
    roofCols: 40,
    columnPitch: 4.6,
  });
  ((c.position.y = a),
    r.add(c),
    r.position.set(0, 0, 0),
    n.add(r),
    n.add(_e({ w: 180, d: 16, x: 0, z: 40 })));
  for (let [e, t] of [
    [-34, 6],
    [-16, 7],
    [0, 12],
    [16, 7],
    [34, 6],
  ])
    n.add(ve({ x: e, z: 40, len: 22, w: t }));
  for (let e of [-1, 1])
    n.add(Z({ len: 176, x: 0, z: 40 + e * 9, ry: 0, y: 0, step: 3.4 }));
  for (let e of [-1, 1]) n.add(he({ x: e * 12, z: 54, s: 1.05 }));
  for (let e of [-1, 1])
    n.add(O({ x: e * 22, z: 22, ry: Math.atan2(e, 1), s: 1.8 }));
  for (let e of [-1, 1]) {
    let t = new s();
    for (let e = 0; e < 3; e++)
      t.add(m(26, 1.1 + e * 0.9, 3, P(), 0, (1.1 + e * 0.9) / 2, -e * 3));
    (t.add(Z({ len: 26, x: 0, z: -6, y: 2.9, step: 2.4 })),
      t.position.set(e * 52, 0, 8),
      n.add(t));
  }
  for (let e = 0; e < 24; e++) {
    let t = e % 2 ? 1 : -1;
    n.add(
      ge({
        x: t * (96 + (e % 3) * 8),
        z: -30 + ((e * 41) % 200),
        h: 9 + (e % 4),
        seed: e + 3,
      }),
    );
  }
  for (let e = 0; e < 16; e++) {
    let t = e % 2 ? 1 : -1;
    n.add(
      D({ x: t * (62 + (e % 3) * 5), z: 100 + ((e * 23) % 90), h: 7, seed: e }),
    );
  }
  W(0, 0, 35, 20, 0.05);
  for (let e of [-1, 1]) W(e * 52, 5, 15, 9);
  for (let e = 0; e < 24; e++)
    W((e % 2 ? 1 : -1) * (96 + (e % 3) * 8), -30 + ((e * 41) % 200), 3.4, 3.4);
  for (let e = 0; e < 16; e++)
    W((e % 2 ? 1 : -1) * (62 + (e % 3) * 5), 100 + ((e * 23) % 90), 2.8, 2.8);
  return (n.add(ie({ cx: 0, cz: 20 })), G(n), n);
}
function Se(t) {
  let n = new s();
  (U(),
    n.add(E({ w: 1240, d: 1240, cell: 6.5, color: 9212053, y: -0.09 })),
    n.add(E({ w: 560, d: 560, cell: 1.1, color: 13617334 })),
    n.add(Y(210, 340, 0, 10, 13814713, 1.15, 0.05)),
    n.add(Y(34, 190, 0, 40, 15130573, 1.05, 0.07)),
    ye(n, t, {
      radius: 175,
      detail: `near`,
      avoid: (e, t) => Math.abs(e) < 70 && t > -120 && t < 150,
    }),
    n.add(
      ce(
        [
          [-104, 158],
          [-104, -124],
          [104, -124],
          [104, 158],
          [-104, 158],
        ],
        { h: 4.6, thick: 1.8, cap: j },
      ),
    ));
  let r = [
      { r: 31, h: 2 },
      { r: 27, h: 2 },
      { r: 23, h: 2 },
    ],
    i = 0;
  for (let t of r) {
    let r = new e(new d(t.r, t.r, t.h, 64), M());
    ((r.position.y = i + t.h / 2),
      (r.castShadow = !0),
      (r.receiveShadow = !0),
      n.add(r));
    let a = new e(new d(t.r + 0.22, t.r + 0.22, 0.24, 64), M());
    ((a.position.y = i + 0.16), n.add(a));
    let o = new e(new d(t.r + 0.3, t.r + 0.3, 0.26, 64), M());
    ((o.position.y = i + t.h - 0.14), n.add(o), (i += t.h));
  }
  (n.add(Q({ r: 30.2, y: 2, posts: 56 })),
    n.add(Q({ r: 26.2, y: 4, posts: 48 })),
    n.add(Q({ r: 22.2, y: 6, posts: 40 })));
  let a = i,
    o = new s(),
    c = I(),
    l = F();
  for (let e = 0; e < 4; e++) {
    let t = (e / 4) * Math.PI * 2 + Math.PI / 4;
    o.add(g(0.45, 0.5, 15, c, Math.cos(t) * 4, 7.5, Math.sin(t) * 4, 18));
  }
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2;
    o.add(g(0.36, 0.4, 14, c, Math.cos(t) * 8.2, 7, Math.sin(t) * 8.2, 18));
  }
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2;
    o.add(g(0.4, 0.46, 12, c, Math.cos(t) * 12, 6, Math.sin(t) * 12, 18));
  }
  let u = new e(new d(11.4, 11.6, 12, 40, 1, !0), l);
  ((u.position.y = 6), (u.castShadow = !0), o.add(u));
  let f = new e(new d(11.9, 12, 0.9, 40), M());
  ((f.position.y = 0.45), o.add(f));
  for (let e = 0; e < 24; e++) {
    let t = (e / 24) * Math.PI * 2 + Math.PI / 24,
      n = B(ee({ w: 1.9, h: 4.4, cols: 3, rows: 5 }));
    (n.position.set(Math.cos(t) * 11.25, 5.4, Math.sin(t) * 11.25),
      (n.rotation.y = Math.PI / 2 - t),
      o.add(n));
  }
  let p = new e(new d(12.4, 12.4, 0.9, 40, 1, !0), ne());
  ((p.position.y = 12.2), o.add(p));
  for (let e = 0; e < 24; e++) {
    let t = (e / 24) * Math.PI * 2;
    o.add(
      te({ width: 1.4, tiers: 2 })
        .translateX(Math.cos(t) * 12.2)
        .translateZ(Math.sin(t) * 12.2)
        .translateY(12)
        .rotateY(-t),
    );
  }
  let h = S({
    w: 28,
    d: 28,
    h: 3.4,
    overhang: 2.2,
    color: A,
    curve: 0.5,
    rows: 8,
    cols: 34,
  });
  ((h.position.y = 12.5),
    o.add(h),
    q(h, { w: 28, d: 28, overhang: 2.2, tc: K(A) }));
  let _ = new e(new d(8.4, 8.6, 3, 34), l);
  ((_.position.y = 16.2), o.add(_));
  let y = S({
    w: 21,
    d: 21,
    h: 3.2,
    overhang: 2,
    color: A,
    curve: 0.5,
    rows: 8,
    cols: 28,
  });
  ((y.position.y = 17.7),
    o.add(y),
    q(y, { w: 21, d: 21, overhang: 2, tc: K(A) }));
  let b = new e(new d(5.4, 5.6, 2.6, 28), l);
  ((b.position.y = 20), o.add(b));
  let C = S({
    w: 13.5,
    d: 13.5,
    h: 5.9,
    overhang: 1.8,
    color: A,
    curve: 0.55,
    rows: 12,
    cols: 22,
    finial: !0,
    finialH: 1.6,
  });
  ((C.position.y = 22.4),
    o.add(C),
    q(C, { w: 13.5, d: 13.5, overhang: 1.8, tc: K(A) }),
    o.position.set(0, a, 0),
    (o.name = `audit:qiniandian`),
    n.add(o));
  {
    let e = v({ text: `祈年殿`, w: 6, h: 1.6, bg: 2044752, fg: 15257482 });
    (e.position.set(0, a + 10.6, 11.6), n.add(e));
  }
  let w = $({
    w: 22,
    d: 12,
    bodyH: 7,
    roofH: 6.5,
    roofColor: k,
    plinthH: 1.6,
    plinthPad: 2.8,
    plaque: `祈年门`,
    plaqueBg: 2044752,
    roofRows: 8,
    roofCols: 20,
  });
  (w.position.set(0, 0, 86), n.add(w));
  let T = $({
    w: 26,
    d: 14,
    bodyH: 7,
    roofH: 6,
    roofColor: j,
    plinthH: 1.6,
    plinthPad: 2.8,
    plaque: `皇乾殿`,
    plaqueBg: 2044752,
    roofRows: 8,
    roofCols: 22,
  });
  (T.position.set(0, 0, -70), n.add(T));
  {
    let e = 1.8;
    (n.add(m(30, e, 96, N(), 0, e / 2, 34)),
      n.add(m(30.6, 0.2, 96, M(), 0, 1.9000000000000001, 34)));
    for (let e of [-1, 1])
      n.add(
        Z({
          len: 96,
          x: e * 14.7,
          z: 34,
          ry: Math.PI / 2,
          y: 1.9000000000000001,
          step: 3,
        }),
      );
    for (let t of [-1, 1]) {
      let r = x({ w: 24, steps: 5, rise: e / 5, tread: 0.34 });
      ((r.rotation.y = t > 0 ? Math.PI : 0),
        r.position.set(0, 0, 34 + t * 49.7),
        n.add(r));
    }
  }
  let O = new s(),
    P = 0;
  for (let t of [22, 17.5, 13]) {
    let n = new e(new d(t, t, 1.3, 56), M());
    ((n.position.y = P + 0.65),
      (n.castShadow = !0),
      (n.receiveShadow = !0),
      O.add(n));
    let r = new e(new d(t + 0.2, t + 0.2, 0.16, 56), M());
    ((r.position.y = P + 0.08), O.add(r), (P += 1.3));
  }
  (O.add(Q({ r: 21.2, y: 1.3, posts: 40 })),
    O.add(Q({ r: 16.7, y: 2.6, posts: 34 })),
    O.add(Q({ r: 12.2, y: 3.9, posts: 26 })));
  let L = new e(new d(1.4, 1.4, 0.2, 24), M());
  ((L.position.y = P + 0.05), O.add(L), O.position.set(0, 0, 140), n.add(O));
  let R = 0;
  for (let e = 0; e < 60 && R < 40; e++) {
    let t = -100 + ((e * 53) % 200),
      r = -118 + ((e * 71) % 268);
    (Math.abs(t) < 34 && r > -90 && r < 100) ||
      Math.hypot(t, r - 140) < 30 ||
      (n.add(ge({ x: t, z: r, h: 9 + (e % 6), seed: e })), R++);
  }
  for (let e = 0; e < 12; e++) {
    let t = e % 2 ? 1 : -1;
    n.add(
      D({
        x: t * (78 + (e % 3) * 6),
        z: -60 + ((e * 37) % 180),
        h: 7.5,
        seed: e + 7,
      }),
    );
  }
  (W(0, 0, 34, 34, 0.05),
    W(0, 140, 25, 25, 0.05),
    W(0, 86, 16, 11),
    W(0, -70, 17, 11),
    W(0, 34, 16, 50));
  for (let e = 0, t = 0; e < 60 && t < 40; e++) {
    let n = -100 + ((e * 53) % 200),
      r = -118 + ((e * 71) % 268);
    (Math.abs(n) < 34 && r > -90 && r < 100) ||
      Math.hypot(n, r - 140) < 30 ||
      (W(n, r, 3.6, 3.6), t++);
  }
  return (n.add(ie({ cx: 0, cz: 20 })), G(n), n);
}
var Ce = {
  buildForbiddenDistrict: be,
  buildTiananmenDistrict: xe,
  buildTempleDistrict: Se,
};
export {
  Ce as BEIJING_HEROES,
  be as buildForbiddenDistrict,
  Se as buildTempleDistrict,
  xe as buildTiananmenDistrict,
};

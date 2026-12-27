import {
  $ as e,
  D as t,
  I as n,
  L as r,
  O as i,
  U as a,
  X as o,
  _ as s,
  ct as c,
  et as l,
  f as u,
  g as d,
  h as f,
  k as p,
  p as m,
  ut as h,
  z as g,
} from "./three-vendor-DY0bgGWj.js";
import {
  A as _,
  B as v,
  C as y,
  E as b,
  F as x,
  N as S,
  O as C,
  R as w,
  V as T,
} from "./index-B4hg1884.js";
import {
  a as E,
  o as D,
  r as O,
  s as k,
  t as ee,
} from "./materials-XGWtRqu5.js";
import { i as te } from "./osm-Dp4eb1iV.js";
import { n as A } from "./roof-C8oXb6Q0.js";
import { i as ne } from "./parts-CgHfPf_A.js";
var j = (e, t, n) => e + (t - e) * n,
  M = (e, t, n) => (e < t ? t : e > n ? n : e);
function N(e) {
  let t = e.slice().sort((e, t) => e[0] - t[0]);
  return (e) => {
    if (e <= t[0][0]) return t[0][1];
    if (e >= t[t.length - 1][0]) return t[t.length - 1][1];
    for (let n = 1; n < t.length; n++)
      if (e <= t[n][0]) {
        let r = t[n - 1],
          i = t[n],
          a = (e - r[0]) / (i[0] - r[0]);
        return ((a = a * a * (3 - 2 * a)), r[1] + (i[1] - r[1]) * a);
      }
    return t[t.length - 1][1];
  };
}
function re(e, t) {
  let n = Math.cos(e),
    r = Math.sin(e);
  return [t[0] * n + t[1] * r, -t[0] * r + t[1] * n];
}
var ie = {
    primary: 26,
    secondary: 16,
    tertiary: 12,
    residential: 9,
    service: 5,
    pedestrian: 8,
    footway: 4,
    steps: 3,
    other: 6,
  },
  ae = (e, t = 1) => (ie[e] || 6) * t;
function P(e) {
  return ((e.side = 2), e);
}
function F({
  x0: e,
  x1: t,
  z0: r,
  z1: a,
  nx: o = 44,
  nz: s = 28,
  yFn: c,
  mat: l,
  uv: d = 12,
}) {
  let f = [],
    p = [],
    m = [];
  for (let n = 0; n <= s; n++) {
    let i = j(r, a, n / s);
    for (let n = 0; n <= o; n++) {
      let a = j(e, t, n / o);
      (f.push(a, c(a, i), i), p.push((a - e) / d, (i - r) / d));
    }
  }
  for (let e = 0; e < s; e++)
    for (let t = 0; t < o; t++) {
      let n = e * (o + 1) + t,
        r = n + 1,
        i = n + o + 1,
        a = i + 1;
      m.push(n, i, r, r, i, a);
    }
  let h = new u();
  (h.setAttribute(`position`, new i(f, 3)),
    h.setAttribute(`uv`, new i(p, 2)),
    h.setIndex(m),
    h.computeVertexNormals());
  let g = new n(h, l);
  return ((g.receiveShadow = !0), g);
}
function oe(e, t, r, a, { yOff: o = 0.08, uv: s = 8 } = {}) {
  let c = [],
    l = [],
    d = [],
    f = t / 2,
    p = 0;
  for (let t = 0; t < e.length; t++) {
    let n = e[t],
      i = e[Math.max(0, t - 1)],
      a = e[Math.min(e.length - 1, t + 1)],
      u = a[0] - i[0],
      m = a[1] - i[1],
      h = Math.hypot(u, m) || 1;
    ((u /= h), (m /= h));
    let g = -m,
      _ = u;
    t > 0 && (p += Math.hypot(n[0] - e[t - 1][0], n[1] - e[t - 1][1]));
    for (let e of [1, -1]) {
      let t = n[0] + g * f * e,
        i = n[1] + _ * f * e;
      (c.push(t, r(t, i) + o, i), l.push(p / s, e > 0 ? 0 : 1));
    }
    if (t > 0) {
      let e = t * 2;
      d.push(e - 2, e, e - 1, e - 1, e, e + 1);
    }
  }
  let m = new u();
  (m.setAttribute(`position`, new i(c, 3)),
    m.setAttribute(`uv`, new i(l, 2)),
    m.setIndex(d),
    m.computeVertexNormals());
  let h = new n(m, a);
  return ((h.receiveShadow = !0), h);
}
function se(r, i, a, o = 0) {
  let s = new e();
  r.forEach((e, t) => (t ? s.lineTo(e[0], -e[1]) : s.moveTo(e[0], -e[1])));
  let c = new t(s, { depth: i, bevelEnabled: !1, curveSegments: 1 });
  c.rotateX(-Math.PI / 2);
  let l = new n(c, a);
  return ((l.position.y = o), (l.castShadow = !0), (l.receiveShadow = !0), l);
}
function I(e) {
  let t = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    i = -1 / 0;
  for (let a of e)
    (a[0] < t && (t = a[0]),
      a[0] > n && (n = a[0]),
      a[1] < r && (r = a[1]),
      a[1] > i && (i = a[1]));
  return { x0: t, x1: n, z0: r, z1: i, w: n - t, d: i - r };
}
function ce(e, t, n, r) {
  let i = r[0] - n[0],
    a = r[1] - n[1],
    o = i * i + a * a || 1,
    s = ((e - n[0]) * i + (t - n[1]) * a) / o;
  return ((s = M(s, 0, 1)), Math.hypot(e - (n[0] + i * s), t - (n[1] + a * s)));
}
function L(e, t, n, r = 2, i = 1) {
  for (let a of e) {
    let e = ae(a.kind, i) / 2 + r;
    for (let r = 0; r < a.pts.length - 1; r++)
      if (ce(t, n, a.pts[r], a.pts[r + 1]) < e) return !0;
  }
  return !1;
}
function le(
  e,
  t,
  {
    kinds: n,
    scale: r = 0.55,
    step: i = 15,
    off: a = 6,
    spread: o = 5,
    skip: s = 0.22,
  },
) {
  let c = [];
  for (let l of e) {
    if (!n.includes(l.kind)) continue;
    let e = ae(l.kind, r);
    for (let n = 0; n < l.pts.length - 1; n++) {
      let r = l.pts[n],
        u = l.pts[n + 1],
        d = Math.hypot(u[0] - r[0], u[1] - r[1]);
      if (d < 5) continue;
      let f = Math.max(1, Math.round(d / i));
      for (let n = 0; n < f; n++) {
        let i = (n + 0.5) / f,
          p = j(r[0], u[0], i),
          m = j(r[1], u[1], i),
          h = (u[0] - r[0]) / d,
          g = -((u[1] - r[1]) / d),
          _ = h;
        for (let n of [-1, 1]) {
          if (t() < s) continue;
          let r = e / 2 + a + t() * o;
          c.push({
            x: p + g * r * n,
            z: m + _ * r * n,
            ry: Math.atan2(-g * n, -_ * n),
            kind: l.kind,
          });
        }
      }
    }
  }
  return c;
}
function R(
  e,
  t,
  {
    rng: n,
    yFn: r,
    accept: i,
    footprintOk: a,
    minGap: o = 13,
    minY: s = -1e9,
    maxY: c = 1e9,
    palettes: l,
    limit: u = 24,
  },
) {
  let d = [],
    f = l.walls,
    p = l.roofs,
    m = O(`wood`, { color: 5982777, roughness: 0.95, repeat: 2 });
  for (let l of t) {
    if (d.length >= u) break;
    let t = r(l.x, l.z);
    if (t < s || t > c || !i(l.x, l.z, t)) continue;
    let h = !0;
    for (let e of d)
      if (Math.hypot(e[0] - l.x, e[1] - l.z) < o) {
        h = !1;
        break;
      }
    if (!h) continue;
    let g = 5.2 + n() * 4.2,
      v = 4.6 + n() * 3.4,
      x = n(),
      S = x < 0.42 ? 3.3 : x < 0.78 ? 6.6 : 9.9,
      C = l.ry + (n() - 0.5) * 0.4;
    if (a && !a(l.x, l.z, g, v, C)) continue;
    let w = _({
      w: g,
      d: v,
      h: S,
      wall: f[Math.floor(n() * f.length)],
      roof: p[Math.floor(n() * p.length)],
      balcony: n() < 0.35,
      detail: n() < 0.55,
    });
    (w.position.set(l.x, t - 0.25, l.z), (w.rotation.y = C), e.add(w));
    let T = O(`stone`, { color: 9274744, roughness: 0.85, repeat: 2 }),
      E = Math.max(3, Math.min(4, Math.round(g / 2.2))),
      D = S > 6 ? 2 : 1;
    for (let e of [1, -1])
      for (let t = 0; t < D; t++) {
        let n = S * (D === 2 ? 0.34 + t * 0.36 : 0.5);
        for (let t = 0; t < E; t++) {
          let r = (t - (E - 1) / 2) * (g / E);
          (w.add(b(1.15, 1.2, 0.12, T, r, n, e * (v / 2 + 0.05))),
            w.add(b(0.95, 1, 0.08, y.winWarm, r, n, e * (v / 2 + 0.09))));
        }
      }
    e.add(
      b(
        g + 1.6,
        2.6,
        v + 1.6,
        O(`stone`, { color: 10129537, roughness: 1, repeat: 3 }),
        l.x,
        t - 1.4,
        l.z,
      ),
    );
    let k = C,
      ee = g / 2 + 1.15,
      te = v / 2 + 1.15,
      A = t - 0.25 + S;
    for (let [t, n] of [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ]) {
      let i = t * ee,
        a = n * te,
        o = l.x + i * Math.cos(k) + a * Math.sin(k),
        s = l.z - i * Math.sin(k) + a * Math.cos(k),
        c = r(o, s),
        u = A - c;
      u > 0.9 && e.add(b(0.24, u, 0.24, m, o, c + u / 2, s));
    }
    d.push([l.x, l.z]);
  }
  return d.length;
}
var z = null,
  B = null;
function V() {
  if (B) return B;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 4, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.55)`),
    n.addColorStop(0.55, `rgba(0,0,0,0.30)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (z = new m(e)),
    (B = new r({ map: z, transparent: !0, depthWrite: !1, opacity: 0.9 })),
    B
  );
}
function H(e, t, n, r, i, a = 0.05, o = 0) {
  e && e.push({ x: t, z: n, rx: r, rz: i, y: a, ry: o });
}
function ue(e) {
  if (!e || !e.length) return null;
  let t = [],
    r = [],
    a = [],
    o = 0;
  for (let n of e) {
    let e = Math.cos(n.ry || 0),
      i = Math.sin(n.ry || 0);
    for (let [r, a] of [
      [-0.5, -0.5],
      [0.5, -0.5],
      [0.5, 0.5],
      [-0.5, 0.5],
    ]) {
      let o = r * 2 * n.rx,
        s = a * 2 * n.rz;
      t.push(n.x + o * e - s * i, n.y, n.z + o * i + s * e);
    }
    (r.push(0, 0, 1, 0, 1, 1, 0, 1),
      a.push(o, o + 2, o + 1, o, o + 3, o + 2),
      (o += 4));
  }
  let s = new u();
  (s.setAttribute(`position`, new i(t, 3)),
    s.setAttribute(`uv`, new i(r, 2)),
    s.setIndex(a),
    s.computeVertexNormals());
  let c = new n(s, V());
  return ((c.name = `contactShadow`), (c.renderOrder = 1), c);
}
var U = null;
function W(
  e = 1.6,
  t = 1.8,
  { cols: r = 3, rows: i = 2, depth: o = 0.06 } = {},
) {
  let s = new p(),
    c = O(`wood`, { color: 7292198, roughness: 0.82 });
  U ||
    (U = new g({
      color: 2761504,
      emissive: 16764810,
      emissiveIntensity: 1.1,
      roughness: 0.6,
      side: 2,
    }));
  let l = 0.09;
  (s.add(b(e, l, o, c, 0, t / 2 - l / 2, 0)),
    s.add(b(e, l, o, c, 0, -t / 2 + l / 2, 0)),
    s.add(b(l, t, o, c, -e / 2 + l / 2, 0, 0)),
    s.add(b(l, t, o, c, e / 2 - l / 2, 0, 0)));
  let u = new n(new a(e - l * 2, t - l * 2), U);
  ((u.position.z = -o * 0.4), s.add(u));
  let d = e - l * 2,
    f = t - l * 2,
    m = Math.max(2, r + 2),
    h = Math.max(2, i + 2);
  for (let e = 0; e < m; e++)
    s.add(b(0.05, f, o * 0.9, c, -d / 2 + (e / (m - 1)) * d, 0, 0));
  for (let e = 0; e < h; e++)
    s.add(b(d, 0.05, o * 0.9, c, 0, -f / 2 + (e / (h - 1)) * f, 0));
  return s;
}
function G(e, t, n, r, i, a = 0.9, o) {
  let s = Math.max(0.6, r - i);
  (e.add(C(a * 0.8, a, s, o, t, i + s / 2, n, 10)),
    e.add(b(a * 3.4, 0.5, a * 3.4, o, t, i + 0.25, n)));
}
var de = [29.555803, 106.579796],
  fe = -Math.PI / 4,
  pe = 51.5,
  me = 142.5,
  K = 0,
  q = N([
    [-248, 52],
    [-215, 45.2],
    [-186, 40.5],
    [-160, 37],
    [-130, 34],
    [-100, 30.5],
    [-72, 26.5],
    [-48, 22],
    [-26, 17.5],
    [-12, 13],
    [0, 9.5],
    [12, 6.6],
    [24, 3.7],
    [30, 3.25],
    [pe, 3.2],
  ]),
  J = N([
    [me, 3],
    [150, 5],
    [160, 8.6],
    [172, 12.6],
    [186, 16.2],
    [205, 21],
    [228, 30],
    [252, 42],
  ]),
  Y = { x: -1, z0: 2, z1: 22, w: 28, base: 6.4, h: 20.5 },
  he = { x: -1, z: -11, h: 16 },
  X = { x: 1, z: 152, h: 37.4 },
  Z = 4.2,
  ge = 3.95;
function _e(e, t) {
  let { x: n, z0: r, z1: i, w: a, base: o, h: s } = Y,
    c = (r + i) / 2,
    l = i - r,
    u = O(`stone`, { color: 11972515, roughness: 0.92, repeat: 4 }),
    d = O(`plaster`, {
      color: 3493982,
      roughness: 0.55,
      metalness: 0.04,
      repeat: 3,
    }),
    f = O(`stone`, { color: 9341054, roughness: 0.95, repeat: 4 });
  (e.add(b(a + 6, 4.3, l + 7, u, n, o - 1.85, c)),
    e.add(
      b(
        a + 6.6,
        0.5,
        l + 7.6,
        O(`stone`, { color: 11050636, roughness: 1, repeat: 6 }),
        n,
        o + 0.25,
        c,
      ),
    ),
    e.add(b(a, s, l, u, n, o + s / 2, c)),
    e.add(b(a - 3.2, s - 4.2, l + 0.5, d, n, o + s / 2 + 0.4, c)));
  for (let t = -4; t <= 4; t++)
    e.add(b(0.34, s - 4, l + 0.9, u, n + t * 2.7, o + s / 2 + 0.4, c));
  e.add(b(a + 2.4, 1.3, l + 2.4, u, n, o + s + 0.65, c));
  for (let [t, r, i, d] of [
    [0, (l + 2.4) / 2, a + 2.4, 0.4],
    [0, -(l + 2.4) / 2, a + 2.4, 0.4],
    [(a + 2.4) / 2, 0, 0.4, l + 2.4],
    [-(a + 2.4) / 2, 0, 0.4, l + 2.4],
  ])
    e.add(b(i, 1.1, d, u, n + t, o + s + 1.8, c + r));
  for (let t = -2.5; t <= 2.5; t++)
    e.add(b(0.8, s, 0.8, u, n + t * 4.4, o + s / 2, i + 2.6));
  (e.add(b(a + 1, 1, 5, u, n, o + s - 1.6, i + 3)),
    e.add(b(a + 1.4, 0.35, 5.4, f, n, o + 0.2, i + 3)));
  let p = E({ text: `长江索道`, w: 10.5, h: 2.6, bg: 9318180, fg: 16180164 });
  (p.position.set(n, o + s - 4.6, i + 4.9),
    e.add(p),
    e.add(
      b(
        11.2,
        3.2,
        0.5,
        O(`stone`, { color: 8203040, roughness: 0.8, repeat: 2 }),
        n,
        o + s - 4.6,
        i + 4.6,
      ),
    ),
    e.add(b(9, 4.2, 7, u, n - 5, o + s + 3.4, c - 2)));
  let m = o + s - 5.2;
  e.add(b(a - 1.2, 0.5, l - 2, f, n, m, c));
  for (let t = -2; t <= 2; t++)
    e.add(b(0.4, 1.05, 0.4, y.metal, n + t * 5.2, m + 0.8, r + 1.6));
  e.add(b(a - 1.2, 0.1, 0.12, y.metal, n, m + 1.3, r + 1.6));
  for (let t = 0; t < 2; t++) {
    let r = n + (t ? Z / 2 : -4.2 / 2);
    e.add(b(2.6, 1.1, 3.6, f, r, m + 2.9, c));
    for (let t of [-1, 1]) e.add(b(0.34, 2.6, 0.34, u, r + t * 1, m + 1.6, c));
    let i = C(0.86, 0.86, 1.5, y.metal, r, m + ge, c, 14);
    ((i.rotation.z = Math.PI / 2), e.add(i));
  }
  for (let t of [r + 0.2, i - 0.2])
    for (let r of [-1, 1])
      (e.add(b(0.5, 1.5, 0.5, u, n - Z / 2 + r * 1.6, m + ge + 0.5, t)),
        e.add(b(0.5, 1.5, 0.5, u, n + Z / 2 + r * 1.6, m + ge + 0.5, t)));
  return m;
}
function ve(e, t) {
  let { x: n, z: r, h: i } = he,
    a = q(r) - 0.6,
    o = O(`stone`, { color: 12433066, roughness: 0.92, repeat: 4 });
  (e.add(b(12, 3, 12, o, n, a + 0.4, r)),
    e.add(b(8.4, i, 8.4, o, n, a + 2 + i / 2, r)),
    e.add(b(6.6, 3, 6.6, o, n, a + 2 + i + 1.5, r)),
    e.add(b(7.6, 1.2, 7.6, o, n, a + 2 + i + 3.4, r)));
  for (let t = 0; t < 2; t++) {
    let s = n + (t ? Z / 2 : -4.2 / 2);
    e.add(b(1.6, 2.4, 3.6, o, s, a + 2 + i + 1, r));
    let c = C(0.8, 0.8, 1.5, y.metal, s, a + 2 + i + 2.1, r, 12);
    ((c.rotation.z = Math.PI / 2), e.add(c));
  }
  for (let t = 0; t < 9; t++)
    e.add(b(1.2, 0.16, 1, y.metal, n - 4.6, a + 3 + t * 2.4, r));
  let s = k({ w: 4.5, steps: 8, rise: 0.24, tread: 0.38 });
  return (
    s.position.set(n - 8.5, a + 2.4, r + 2.5),
    (s.rotation.y = Math.PI),
    e.add(s),
    a + 2 + i + 2.1
  );
}
function ye(e, t) {
  let { x: n, z: r } = X,
    i = J(r) - 0.4,
    a = O(`stone`, {
      color: 8225932,
      roughness: 0.72,
      metalness: 0.05,
      repeat: 3,
    }),
    o = O(`stone`, { color: 12630704, roughness: 0.9, repeat: 4 }),
    s = O(`plaster`, {
      color: 3691103,
      roughness: 0.55,
      metalness: 0.04,
      repeat: 3,
    }),
    c = X.h,
    l = 4.6;
  (e.add(
    b(
      24.4,
      3,
      15.4,
      O(`stone`, { color: 10261381, roughness: 0.98, repeat: 5 }),
      n,
      3.6,
      r - 2,
    ),
  ),
    e.add(
      b(
        24.8,
        0.42,
        15.8,
        O(`stone`, { color: 11050636, roughness: 1, repeat: 6 }),
        n,
        4.98,
        r - 2,
      ),
    ),
    e.add(b(24, 10.5, 15, o, n, i + 5.2, r - 2)),
    e.add(b(24.6, 0.9, 15.6, o, n, i + 10.9, r - 2)),
    e.add(b(21, 6.4, 12.6, s, n, i + 5.6, r - 2.4)));
  let u = E({ text: `龙门浩站`, w: 3.4, h: 0.95, bg: 2243142, fg: 15787727 });
  (u.position.set(n - 6.4, i + 2.1, r + 5.66), e.add(u));
  for (let t of [-1, 1])
    for (let o of [-1, 1])
      e.add(b(0.9, c, 0.9, a, n + t * l, i + c / 2, r + o * l));
  for (let t = 1; t <= 5; t++) {
    let o = i + (c * t) / 6;
    for (let t of [-1, 1]) e.add(b(10.1, 0.42, 0.42, a, n, o, r + t * l));
    for (let t of [-1, 1]) e.add(b(0.42, 0.42, 10.1, a, n + t * l, o, r));
  }
  for (let t = 0; t < 5; t++) {
    let o = i + (c * t) / 6,
      s = i + (c * (t + 1)) / 6,
      u = s - o,
      d = Math.atan2(u, l * 2),
      f = Math.hypot(u, l * 2);
    for (let t of [-1, 1])
      for (let i of [-1, 1]) {
        let c = b(f, 0.3, 0.3, a, n, (o + s) / 2, r + t * l);
        ((c.rotation.z = i * d), e.add(c));
      }
    for (let t of [-1, 1])
      for (let i of [-1, 1]) {
        let c = b(0.3, 0.3, f, a, n + t * l, (o + s) / 2, r);
        ((c.rotation.x = i * d), e.add(c));
      }
  }
  (e.add(b(11, 5, 11, o, n, i + c + 2.5, r)),
    e.add(b(11.2, 1.1, 11.2, s, n, i + c + 3.2, r)),
    e.add(b(11.8, 0.7, 11.8, o, n, i + c + 5.3, r)));
  for (let t = 0; t < 2; t++) {
    let s = n + (t ? Z / 2 : -4.2 / 2);
    e.add(b(1.8, 1.6, 3.8, o, s, i + 20.6, r + 5.6));
    for (let t of [-1, 1])
      e.add(b(0.36, 20.6, 0.36, a, s + t * 0.9, i + 10.3, r + 4.6));
    let c = C(0.8, 0.8, 1.5, y.metal, s, i + 21.4, r + 5.6, 12);
    ((c.rotation.z = Math.PI / 2), e.add(c));
  }
  for (let t = 0; t < 5; t++)
    e.add(b(0.7, 3.7, 0.7, o, n - 8 + t * 4, 0.35, r - 9));
  e.add(
    b(
      20,
      0.4,
      7,
      O(`stone`, { color: 7304312, roughness: 0.9, repeat: 4 }),
      n - 8,
      i - 3,
      r - 9,
    ),
  );
  let d = O(`stone`, { color: 11248018, roughness: 0.96, repeat: 3 });
  for (let t of [-1, 1]) {
    e.add(b(20, 0.42, 0.4, d, n - 8, i - 2.85, r - 9 + t * 3.3));
    let a = D({ len: 20, h: 0.95, posts: 9, mat: y.metal });
    (a.position.set(n - 8, i - 2.78, r - 9 + t * 3.3), e.add(a));
  }
  return i + 21.4;
}
function be(e, t, { sag: r = 0, radius: i = 0.085, seg: a = 110 } = {}) {
  let o = [];
  for (let n = 0; n <= 7; n++) {
    let i = n / 7,
      a = j(e[2], t[2], i),
      s = j(e[1], t[1], i) - r * 4 * i * (1 - i);
    o.push(new h(e[0], s, a));
  }
  let s = new f(o, !1, `catmullrom`, 0.35),
    l = O(`stone`, {
      color: 4869973,
      roughness: 0.55,
      metalness: 0.15,
      repeat: 1,
    }),
    u = new c(s, a, i, 5, !1),
    d = new n(u, l);
  return ((d.castShadow = !0), { curve: s, mesh: d });
}
function xe(e, t) {
  let n = new p();
  for (let e of [-1.15, 1.15]) {
    let t = C(0.15, 0.15, 0.24, y.metal, e, 0.02, 0, 10);
    ((t.rotation.z = Math.PI / 2), n.add(t));
  }
  let r = b(0.14, 1.35, 0.3, y.metal, 0, -0.72, 0);
  (n.add(r),
    n.add(b(0.9, 0.18, 0.9, y.metal, 0, -1.42, 0)),
    n.add(b(3.2, 1.95, 2.4, e, 0, -2.48, 0)),
    n.add(b(3.24, 0.72, 2.44, t, 0, -2.16, 0)));
  let i = v(1.55, e, 0, -1.5, 0, 12);
  (i.scale.set(1, 0.28, 0.72),
    n.add(i),
    n.add(b(2.9, 0.24, 2.1, y.stoneDark, 0, -3.5, 0)));
  for (let e of [-0.9, 0.9])
    n.add(b(0.06, 1.4, 2.42, y.stoneDark, e * 0.012, -2.4, 0));
  return n;
}
function Se(e) {
  let t = document.createElement(`canvas`);
  ((t.width = 8), (t.height = 256));
  let n = t.getContext(`2d`),
    r = n.createLinearGradient(0, 0, 0, 256);
  for (let t of e)
    r.addColorStop(t[0], `rgba(${t[1]},${t[2]},${t[3]},${t[4]})`);
  ((n.fillStyle = r), n.fillRect(0, 0, 8, 256));
  let i = new m(t);
  return ((i.wrapS = i.wrapT = s), (i.colorSpace = o), (i.needsUpdate = !0), i);
}
function Ce({
  map: e,
  x: t,
  z: i,
  w: o,
  d: s,
  opacity: c = 0.5,
  yOff: l = 0.035,
}) {
  let u = new r({
      map: e,
      transparent: !0,
      opacity: c,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: 2,
      fog: !0,
    }),
    d = new n(new a(o, s), u);
  return (
    (d.rotation.x = -Math.PI / 2),
    d.position.set(t, l, i),
    (d.name = `water:tone`),
    d
  );
}
function we(e, t) {
  let {
      x0: r = -520,
      x1: a = 520,
      nx: o = 220,
      spans: s = null,
      zFace: c,
      dir: l = 1,
      yTop: d,
      yBot: f = -2.2,
      wetHi: p = 0.95,
      wetLo: m = -0.7,
      zCapIn: h,
      yCap: g,
      yGlint: _ = 0.05,
      glintW: v = 1.1,
      wallMat: y,
      wetMat: b,
      capMat: x,
      glintMat: S,
      tag: C = `bank`,
    } = t,
    w = s && s.length ? s : [[r, a]],
    T = (t, s, c, l) => {
      let d = [],
        f = [],
        p = [],
        m = Math.max(1, a - r);
      for (let [e, n] of w) {
        let r = Math.max(2, Math.round(((n - e) / m) * o)),
          i = d.length / 3;
        for (let i = 0; i <= r; i++) {
          let a = j(e, n, i / r),
            o = t(a),
            c = s(a);
          (d.push(a, o[0], o[1], a, c[0], c[1]), f.push(a / 6, 0, a / 6, 0.85));
        }
        for (let e = 0; e < r; e++) {
          let t = i + e * 2,
            n = t + 1,
            r = t + 2,
            a = t + 3;
          p.push(t, n, r, n, a, r);
        }
      }
      let h = new u();
      (h.setAttribute(`position`, new i(d, 3)),
        h.setAttribute(`uv`, new i(f, 2)),
        h.setIndex(p),
        h.computeVertexNormals());
      let g = new n(h, c);
      return ((g.name = `${C}:${l}`), (g.receiveShadow = !0), e.add(g), g);
    };
  return (
    T(
      (e) => [f, c(e)],
      (e) => [d, c(e)],
      y,
      `wall`,
    ),
    T(
      (e) => [m, c(e) + l * 0.07],
      (e) => [p, c(e) + l * 0.07],
      b,
      `wet`,
    ),
    T(
      (e) => [g, h],
      (e) => [g + 0.12, c(e)],
      x,
      `cap`,
    ),
    T(
      (e) => [_, c(e) + l * 0.14],
      (e) => [_, c(e) + l * (0.14 + v)],
      S,
      `glint`,
    ),
    e
  );
}
function Te(e, t) {
  let n = O(`stone`, { color: 9274229, roughness: 0.99, repeat: 5 }),
    i = O(`stone`, { color: 11905426, roughness: 0.95, repeat: 12 });
  O(`wood`, { color: 10254930, roughness: 0.96, repeat: 4 });
  let a = O(`stone`, { color: 7304312, roughness: 0.9, repeat: 4 }),
    o = O(`stone`, { color: 11248018, roughness: 0.96, repeat: 3 });
  for (let t = 0; t < 6; t++) {
    let r = -175 + t * 60;
    e.add(b(60, 5.6, 2.4 + (t % 2) * 0.5, n, r + 30, 0.4, 51 + (t % 2) * 0.3));
  }
  for (let t = 0; t < 6; t++) {
    let r = -175 + t * 60;
    e.add(b(60, 5.2, 2.4, n, r + 30, 0.5, 143.2));
  }
  let s = P(O(`stone`, { color: 11774099, roughness: 0.98, repeat: 8 })),
    c = P(O(`stone`, { color: 5066825, roughness: 1, repeat: 6 })),
    l = P(n),
    u = new r({
      color: 11126468,
      transparent: !0,
      opacity: 0.3,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
      side: 2,
      fog: !0,
    }),
    d = (e) =>
      55.2 + 1.7 * Math.sin(e * 0.0165 + 0.6) + 0.8 * Math.sin(e * 0.041 + 2.4),
    f = (e) =>
      139.7 +
      1.4 * Math.sin(e * 0.019 + 1.4) +
      0.65 * Math.sin(e * 0.045 + 0.2),
    p = [
      [-520, -59],
      [-33, 520],
    ];
  (we(e, {
    x0: -520,
    x1: 520,
    spans: p,
    zFace: d,
    dir: 1,
    yTop: 3.24,
    yCap: 3.22,
    zCapIn: 51.9,
    tag: `cq-bank-n`,
    wallMat: l,
    wetMat: c,
    capMat: s,
    glintMat: u,
  }),
    we(e, {
      x0: -520,
      x1: 520,
      spans: p,
      zFace: f,
      dir: -1,
      yTop: 3.1,
      yCap: 3.1,
      zCapIn: 142.1,
      tag: `cq-bank-s`,
      wallMat: l,
      wetMat: c,
      capMat: s,
      glintMat: u,
    }));
  for (let [t, n] of [
    [-59, -52.6],
    [-39.4, -33],
  ])
    (e.add(b(n - t, 5.4, 1.2, l, (t + n) / 2, 0.9, 52.4)),
      e.add(b(n - t, 2.4, 1.4, c, (t + n) / 2, 0.3, 52.9)));
  e.add(
    oe(
      [
        [-178, 47],
        [178, 47],
      ],
      8.4,
      (e, t) => q(t),
      i,
      { yOff: 0.13, uv: 6 },
    ),
  );
  let m = O(`stone`, { color: 10984586, roughness: 0.96, repeat: 4 });
  for (let t of [
    [-172, -62],
    [-36, 62],
    [74, 168],
  ]) {
    let n = t[1] - t[0],
      r = D({
        len: n,
        h: 1.12,
        posts: Math.max(3, Math.round(n / 2.2)),
        mat: m,
      });
    (r.position.set((t[0] + t[1]) / 2, 3.35, 51.2), e.add(r));
  }
  let h = k({ w: 13, steps: 11, rise: 0.3, tread: 0.42, mat: n });
  (h.position.set(-46, 3.2, 50.4),
    (h.rotation.y = Math.PI),
    e.add(h),
    e.add(b(16, 2.9, 9, n, -46, -1.1, 57.5)),
    e.add(b(16.5, 0.95, 9.5, c, -46, -0.35, 57.5)),
    e.add(b(16, 0.35, 9, a, -46, 0.48, 57.5)),
    e.add(b(4.2, 0.34, 19, a, -46, 0.35, 68)));
  for (let t = 0; t < 5; t++)
    e.add(C(0.22, 0.26, 1.8, n, -46, -0.6, 60 + t * 4, 8));
  for (let t of [-1, 1]) {
    e.add(b(0.4, 0.5, 19, o, -46 + t * 1.9, 0.75, 68));
    let n = D({ len: 19, h: 0.95, posts: 8, mat: m });
    (n.position.set(-46 + t * 1.9, 0.52, 68),
      (n.rotation.y = Math.PI / 2),
      e.add(n));
  }
  let g = O(`stone`, { color: 7301213, roughness: 0.9, repeat: 2 });
  for (let t = 0; t < 12; t++) {
    let n = -168 + t * 29;
    Math.abs(n + 46) < 14 ||
      (e.add(C(0.3, 0.34, 0.95, g, n, 3.5, 50.2, 8)),
      e.add(C(0.42, 0.42, 0.18, g, n, 3.98, 50.2, 8)));
  }
  let _ = k({ w: 9, steps: 9, rise: 0.28, tread: 0.42, mat: n });
  (_.position.set(38, 3, 142),
    e.add(_),
    e.add(b(11, 0.6, 7, n, 38, -0.6, 148.5)));
}
function Ee(e, { x: t, z: n, ry: r = 0 }) {
  let i = O(`stone`, { color: 4147794, roughness: 0.85, repeat: 3 }),
    a = O(`plaster`, { color: 15130320, roughness: 0.7, repeat: 3 }),
    o = O(`plaster`, { color: 3099222, roughness: 0.3, repeat: 2 }),
    s = new p();
  (s.add(b(18, 1.7, 6, i, 0, 0.6, 0)),
    s.add(
      b(
        18.2,
        0.24,
        6.05,
        O(`plaster`, { color: 11811370, roughness: 0.7, repeat: 2 }),
        0,
        1.28,
        0,
      ),
    ),
    s.add(b(11.6, 2.5, 5, a, 0, 2.6, 0)),
    s.add(b(11.8, 1, 5.05, o, 0, 2.85, 0)),
    s.add(b(12.2, 0.22, 5.4, a, 0, 3.9, 0)),
    s.add(C(0.1, 0.12, 3.2, y.metal, -2.4, 5.4, 0, 6)),
    s.add(
      b(
        1.4,
        0.5,
        0.08,
        O(`plaster`, { color: 12597547, roughness: 0.7, repeat: 1 }),
        -1.7,
        6.8,
        0,
      ),
    ),
    s.position.set(t, K, n),
    (s.rotation.y = r),
    e.add(s));
}
function De(e, { x: t, z: n, ry: r = 0 }) {
  let i = O(`stone`, { color: 4213330, roughness: 0.8, repeat: 3 }),
    a = O(`plaster`, { color: 15854297, roughness: 0.65, repeat: 3 }),
    o = O(`plaster`, { color: 2836050, roughness: 0.26, repeat: 2 }),
    s = new p();
  (s.add(b(26, 1.9, 7, i, 0, 0.7, 0)),
    s.add(
      b(
        26.2,
        0.26,
        7.05,
        O(`plaster`, { color: 3108714, roughness: 0.7, repeat: 2 }),
        0,
        1.4,
        0,
      ),
    ),
    s.add(b(18, 2.6, 6, a, 0, 2.9, 0)),
    s.add(b(18.2, 1.4, 6.05, o, 0, 3, 0)),
    s.add(b(15, 2.3, 5.4, a, 0, 5.2, 0)),
    s.add(b(15.2, 1.2, 5.45, o, 0, 5.3, 0)),
    s.add(b(15.6, 0.24, 5.8, a, 0, 6.4, 0)));
  for (let e = 0; e < 3; e++)
    s.add(C(0.09, 0.09, 2, y.metal, -6 + e * 6, 7.4, 0, 6));
  (s.position.set(t, K, n), (s.rotation.y = r), e.add(s));
}
function Oe(
  e,
  { x: t, z: n, w: r, d: i, seed: a, deckY: o = 4.2, shadows: s },
) {
  let c = x(a),
    l = O(`wood`, { color: 9071173, roughness: 0.95, repeat: 3 }),
    u = O(`wood`, { color: 6112044, roughness: 0.95, repeat: 3 }),
    d =
      c() < 0.5
        ? O(`plaster`, { color: 14930870, roughness: 0.85, repeat: 3 })
        : O(`wood`, { color: 10122064, roughness: 0.92, repeat: 3 }),
    f = new p(),
    m = new p();
  for (let e = 0; e < 3; e++)
    m.add(
      C(
        0.17,
        0.22,
        o + 2.2,
        u,
        (e - 1) * (r / 2.6),
        (o - 2.2) / 2 - 1.2,
        i / 2 - 0.4,
        8,
      ),
    );
  for (let e = 0; e < 2; e++)
    m.add(
      C(0.17, 0.22, 2.4, u, (e - 0.5) * (r / 2.2), o - 1.2, -i / 2 + 0.4, 8),
    );
  for (let e = 0; e < 4; e++) {
    let t = (e - 1.5) * (r / 4.2);
    (m.add(b(0.16, 0.17, i / 2 + 1.1, u, t, o - 0.02, i / 4 - 0.15)),
      m.add(b(0.42, 0.17, 0.17, u, t, o + 0.2, i / 2 + 0.32)));
  }
  (m.add(b(r, 0.3, i, l, 0, o, 0)),
    m.add(
      b(
        r + 0.3,
        0.5,
        i + 0.3,
        O(`stone`, { color: 10984582, roughness: 0.98, repeat: 3 }),
        0,
        o - 0.24,
        0,
      ),
    ),
    m.add(b(r + 0.6, 0.18, 1.2, u, 0, o - 0.1, i / 2 + 0.4)));
  let h = 3 + c() * 0.5;
  m.add(b(r - 0.4, h, i - 1.2, d, 0, o + h / 2 + 0.15, 0));
  for (let e = -1; e <= 1; e++) {
    let t = (r / 3.6) * e,
      n = W(r / 5.2, 1.5, { cols: 3, rows: 2 });
    (n.position.set(t, o + 1.55, i / 2 - 0.58),
      m.add(n),
      m.add(b(r / 4.4, 0.12, 0.32, u, t, o + 2.42, i / 2 - 0.46)));
  }
  let g = r - 1.6,
    _ = i - 1.8;
  m.add(b(g, 0.24, _, l, 0, o + h + 0.3, -0.5));
  let v = 2.6;
  m.add(b(g - 0.3, v, _ - 0.4, d, 0, o + h + v / 2 + 0.45, -0.6));
  for (let e = -1; e <= 1; e++) {
    let t = W(g / 5.2, 1.2, { cols: 3, rows: 2 });
    (t.position.set(
      (g / 3.4) * e,
      o + h + v / 2 + 0.62,
      -0.6 + (_ - 0.4) / 2 + 0.02,
    ),
      m.add(t));
  }
  let y = Math.max(4, Math.round(r / 1.6));
  for (let e = 0; e <= y; e++)
    m.add(
      b(
        0.1,
        0.95,
        0.1,
        u,
        -r / 2 + 0.4 + e * ((r - 0.8) / y),
        o + 0.5,
        i / 2 + 0.35,
      ),
    );
  (m.add(b(r - 0.6, 0.12, 0.14, u, 0, o + 1, i / 2 + 0.35)),
    m.add(b(r - 0.6, 0.1, 0.12, u, 0, o + 0.35, i / 2 + 0.35)));
  for (let e = 0; e < 5; e++)
    m.add(
      b(0.12, 1, 0.12, u, (e - 2) * (g / 5), o + h + 0.9, -0.6 + _ / 2 - 0.1),
    );
  m.add(b(g, 0.12, 0.14, u, 0, o + h + 1.35, -0.6 + _ / 2 - 0.1));
  let S = A({
    w: g + 1.4,
    d: _ + 1.2,
    h: 1.9,
    overhang: 0.85,
    color: c() < 0.6 ? 7039587 : 9386794,
    rows: 4,
    cols: 7,
    curve: 0.3,
  });
  (S.position.set(0, o + h + v + 0.6, -0.6),
    m.add(S),
    H(s, t, n, r / 2 + 1.4, i / 2 + 1.4, q(n) + 0.05),
    f.position.set(t, 0, n),
    f.add(m),
    e.add(f));
}
function ke(e, t, n, r) {
  let i = O(`plaster`, { color: 12072236, roughness: 0.5, repeat: 2 }),
    a = O(`plaster`, { color: 2898500, roughness: 0.25, repeat: 2 }),
    o = [],
    s = [],
    c = Y.z0 + 3,
    l = Y.z1,
    u = t + ge;
  for (let t = 0; t < 2; t++) {
    let i = t ? Z / 2 : -4.2 / 2,
      a = Y.x + i,
      o = be([a, n, he.z], [a, u, c], { sag: 1, radius: 0.09, seg: 44 });
    e.add(o.mesh);
    let d = be([a, n - 0.35, he.z], [a, u - 0.35, c], {
      sag: 0.9,
      radius: 0.032,
      seg: 30,
    });
    e.add(d.mesh);
    let f = be([a, u, c], [a, u, l], { sag: 0, radius: 0.09, seg: 12 });
    e.add(f.mesh);
    let p = be([a, u, l], [a, r, X.z + 5.6], {
      sag: 6.5,
      radius: 0.09,
      seg: 120,
    });
    (e.add(p.mesh), s.push(p.curve));
    let m = be([a, u - 0.35, c], [a, r - 0.35, X.z + 5.6], {
      sag: 5.8,
      radius: 0.032,
      seg: 90,
    });
    e.add(m.mesh);
    for (let t = 1; t <= 5; t++) {
      let n = p.curve.getPointAt(t / 6);
      (e.add(b(0.26, 0.2, 0.34, y.metal, n.x, n.y - 0.05, n.z)),
        e.add(b(0.06, 0.36, 0.06, y.metal, n.x, n.y - 0.22, n.z)));
    }
  }
  let d = [
    { c: s[0], t: 0.52, ry: Math.PI / 2 },
    { c: s[1], t: 0.34, ry: -Math.PI / 2 },
  ];
  for (let t of d) {
    let n = t.c.getPointAt(t.t),
      r = xe(i, a);
    (r.position.set(n.x, n.y - 0.1, n.z),
      (r.rotation.y = t.ry),
      e.add(r),
      o.push(r));
  }
  let f = xe(i, a);
  return (
    f.position.set(Y.x - Z / 2, t + ge, (Y.z0 + Y.z1) / 2 + 2),
    (f.rotation.y = Math.PI / 2),
    e.add(f),
    o.push(f),
    o.length
  );
}
function Ae(e, t, n, r, i) {
  let a = O(`stone`, { color: 12630184, roughness: 0.92, repeat: 4 }),
    o = O(`plaster`, { color: 14205858, roughness: 0.88, repeat: 3 });
  O(`tile`, { color: 7039587, roughness: 0.9, repeat: 5 });
  let s = O(`stone`, { color: 9274744, roughness: 0.85, repeat: 2 }),
    c = O(`plaster`, { color: 4867905, roughness: 0.95, repeat: 2 }),
    l = 0;
  for (let t of n) {
    if (Math.abs(t.c[0]) > 166 || t.c[1] < -176 || t.c[1] > 44 || t.area < 40)
      continue;
    let n = I(t.poly),
      u = q(t.c[1]) - 0.4;
    H(
      i,
      (n.x0 + n.x1) / 2,
      (n.z0 + n.z1) / 2,
      n.w / 2 + 2.4,
      n.d / 2 + 2.4,
      q(t.c[1]) + 0.05,
    );
    let d = (t.levels || 3) >= 8,
      f = d ? M(t.height || 40, 30, 100) : M((t.levels || 3) * 3.1, 6.4, 12.6);
    (e.add(
      b(
        n.w + 3.2,
        5,
        n.d + 3.2,
        a,
        (n.x0 + n.x1) / 2,
        u - 2.2,
        (n.z0 + n.z1) / 2,
      ),
    ),
      e.add(se(t.poly, f, d ? a : o, u)),
      e.add(
        b(
          n.w + 0.5,
          0.9,
          n.d + 0.5,
          O(`stone`, { color: 10129796, roughness: 0.98, repeat: 4 }),
          (n.x0 + n.x1) / 2,
          u + 0.45,
          (n.z0 + n.z1) / 2,
        ),
      ),
      e.add(
        b(
          n.w + 0.36,
          0.3,
          n.d + 0.36,
          c,
          (n.x0 + n.x1) / 2,
          u + f * 0.52,
          (n.z0 + n.z1) / 2,
        ),
      ));
    let p = Math.max(2, Math.round(n.w / 4));
    for (let t = 0; t <= p; t++) {
      let r = n.x0 + (t / p) * n.w;
      (e.add(b(0.45, f, 0.45, o, r, u + f / 2, n.z1 + 0.12)),
        e.add(b(0.45, f, 0.45, o, r, u + f / 2, n.z0 - 0.12)));
    }
    if (t.name === `太平门`) {
      let t = Math.min(n.w, n.d) * 0.42;
      (e.add(
        b(
          n.w * 0.42,
          f * 0.55,
          n.d * 0.5,
          a,
          (n.x0 + n.x1) / 2,
          u + f * 0.78,
          (n.z0 + n.z1) / 2,
        ),
      ),
        e.add(
          b(
            t,
            f * 0.42,
            n.d * 0.6,
            O(`stone`, { color: 7169113, roughness: 1, repeat: 3 }),
            (n.x0 + n.x1) / 2,
            u + f * 0.21,
            (n.z0 + n.z1) / 2,
          ),
        ));
      let r = E({ text: `太平门`, w: 5.2, h: 1.4, bg: 3815988, fg: 15260084 });
      (r.position.set(
        (n.x0 + n.x1) / 2,
        u + f * 0.72,
        Math.max(n.z1, n.z0) + 0.4,
      ),
        e.add(r));
    } else if (d) {
      e.add(
        b(
          n.w + 1.4,
          1,
          n.d + 1.4,
          a,
          (n.x0 + n.x1) / 2,
          u + f + 0.5,
          (n.z0 + n.z1) / 2,
        ),
      );
      let t = O(`plaster`, { color: 3360079, roughness: 0.3, repeat: 3 }),
        r = Math.max(6, Math.round(f / 3.1));
      for (let i = 1; i < r; i += 2) {
        let a = u + (f / r) * i;
        e.add(
          b(
            n.w * 0.94,
            1.15,
            n.d + 0.3,
            t,
            (n.x0 + n.x1) / 2,
            a,
            (n.z0 + n.z1) / 2,
          ),
        );
      }
      e.add(
        b(
          n.w * 0.42,
          3.4,
          n.d * 0.42,
          a,
          (n.x0 + n.x1) / 2,
          u + f + 2.4,
          (n.z0 + n.z1) / 2,
        ),
      );
    } else {
      let t = A({
        w: n.w + 2,
        d: n.d + 2,
        h: 3.2 + (n.w + n.d) * 0.014,
        overhang: 1.25,
        color: r() < 0.7 ? 6118485 : 9386794,
        rows: 4,
        cols: Math.max(4, Math.round(n.w / 3)),
      });
      if (
        (t.position.set((n.x0 + n.x1) / 2, u + f, (n.z0 + n.z1) / 2),
        e.add(t),
        l++,
        e.add(
          b(
            n.w + 2.6,
            0.35,
            n.d + 2.6,
            c,
            (n.x0 + n.x1) / 2,
            u + f - 0.15,
            (n.z0 + n.z1) / 2,
          ),
        ),
        n.w > 6)
      )
        for (let t = -n.w / 2 + 2; t <= n.w / 2 - 1.4; t += 3.4) {
          let r = ee({ width: 2.6, tiers: 2 });
          (r.position.set((n.x0 + n.x1) / 2 + t, u + f - 0.9, n.z1 + 0.16),
            e.add(r));
        }
      let i = M(Math.round(n.w / 3.2), 3, 8),
        a = f >= 10 ? 3 : 2;
      for (let t = 0; t < a; t++) {
        let r = u + 1.35 + t * ((f - 3.1) / a);
        for (let t = 0; t < i; t++) {
          let a = n.x0 + (t + 0.5) * (n.w / i);
          for (let t of [1, -1]) {
            let i = (t > 0 ? n.z1 : n.z0) + t * 0.1,
              o = i + t * 0.07;
            (e.add(b(1.62, 1.62, 0.14, s, a, r, i)),
              e.add(b(1.3, 1.3, 0.09, y.winWarm, a, r, i + t * 0.06)),
              e.add(b(0.07, 1.34, 0.11, s, a, r, o)),
              e.add(b(1.34, 0.07, 0.11, s, a, r, o)),
              e.add(b(1.66, 0.12, 0.22, s, a, r - 0.86, i)));
          }
        }
      }
    }
  }
  let u = R(
    e,
    le(t, r, {
      kinds: [`residential`, `secondary`, `tertiary`, `service`, `pedestrian`],
      scale: 0.55,
      step: 13,
      off: 7,
      spread: 6,
    }),
    {
      rng: r,
      yFn: (e, t) => q(t),
      accept: (e, r) => {
        if (r > 40 || r < -172 || L(t, e, r, 3.2, 0.55)) return !1;
        for (let t of n) {
          let n = I(t.poly);
          if (e > n.x0 - 3 && e < n.x1 + 3 && r > n.z0 - 3 && r < n.z1 + 3)
            return !1;
        }
        return !0;
      },
      minGap: 14,
      limit: 22,
      palettes: {
        walls: [y.plaster, y.plasterWarm, y.plasterCool, y.terracotta],
        roofs: [y.roofGrey, y.roofRed, y.roofGreen],
      },
    },
  );
  return {
    osmCount: n.filter(
      (e) =>
        Math.abs(e.c[0]) <= 166 &&
        e.c[1] >= -176 &&
        e.c[1] <= 44 &&
        e.area >= 40,
    ).length,
    roofsDone: l,
    houses: u,
  };
}
var je = [29.5556, 106.5338],
  Me = -0.62,
  Ne = -96,
  Pe = 3.1,
  Q = { x: -72, z0: 8, z1: 28, w: 45 },
  $ = N([
    [-96, 2],
    [-84, 2.4],
    [-72, 3.4],
    [-58, 5.4],
    [-46, 7],
    [-36, 8.4],
    [-26, 9.2],
    [-14, 9.6],
    [4, 10.2],
    [26, 10.8],
    [36, 13],
    [48, 17],
    [62, 21],
    [80, 26],
    [110, 31],
    [150, 38],
    [205, 46],
    [232, 50],
    [254, 54],
  ]),
  Fe = N([
    [-320, 40],
    [-296, 30],
    [-272, 18],
    [-256, 7],
    [-244, 2],
    [-236, 1.2],
  ]),
  Ie = (e, t) => (t < Ne ? -1.5 : $(t));
function Le(e, t) {
  let { x: n, z0: r, z1: i, w: a } = Q,
    o = n,
    s = (r + i) / 2,
    c = i - r,
    l = $(s) + 0.3,
    u = 19 * Pe,
    d = l + 5 * Pe,
    f = d + 8.4,
    p = O(`plaster`, { color: 14273974, roughness: 0.9, repeat: 6 }),
    m = O(`stone`, { color: 12762030, roughness: 0.92, repeat: 5 }),
    h = O(`plaster`, { color: 4215388, roughness: 0.28, repeat: 4 }),
    g = O(`stone`, { color: 7038041, roughness: 1, repeat: 4 });
  (e.add(b(a + 6, 3.2, c + 6, m, o, l - 1.5, s)),
    e.add(b(a, d - l, c, p, o, (l + d) / 2, s)),
    e.add(b(a, l + u - f, c, p, o, (f + l + u) / 2, s)),
    e.add(b(a, f - d, c / 2 - 5, p, o, (d + f) / 2, r + (c / 2 - 5) / 2)),
    e.add(b(a, f - d, c / 2 - 5, p, o, (d + f) / 2, i - (c / 2 - 5) / 2)));
  let _ = O(`stone`, { color: 3618095, roughness: 1, repeat: 3 });
  (e.add(b(a - 0.6, 0.35, 9.8, _, o, f - 0.25, s)),
    e.add(b(a - 0.6, 0.4, 9.8, _, o, d + 0.2, s)));
  for (let t of [-1, 1])
    e.add(b(a - 0.6, f - d - 0.4, 0.35, _, o, (d + f) / 2, s + t * 4.85));
  let v = O(`stone`, { color: 5591114, roughness: 0.95, repeat: 4 }),
    x = 5.72,
    S = d - 1.4,
    w = f + 1.5;
  for (let t of [-1, 1]) {
    let n = o + t * (a / 2 + 0.3);
    (e.add(b(0.9, 1.5, x * 2, v, n, f + 0.75, s)),
      e.add(b(0.9, 1.4, x * 2, v, n, d - 0.7, s)));
    for (let t of [-1, 1])
      e.add(b(0.9, w - S, 1.44, v, n, (S + w) / 2, s + t * x));
    e.add(b(1.3, 0.22, 12.04, _, n + t * 0.08, f + 1.62, s));
  }
  for (let t = 1; t < 19; t++) {
    let n = l + t * Pe;
    if (!(n > d - 0.9 && n < f + 0.4)) {
      (e.add(b(a * 0.9, 1.5, 0.18, h, o, n + 1.2, r - 0.1)),
        e.add(b(a * 0.9, 1.5, 0.18, h, o, n + 1.2, i + 0.1)));
      for (let t of [-1, 1]) {
        e.add(b(0.18, 1.5, c * 0.72, h, o + t * (a / 2 + 0.08), n + 1.2, s));
        for (let r of [-1, 0, 1])
          e.add(
            b(
              0.24,
              1.6,
              0.3,
              m,
              o + t * (a / 2 + 0.14),
              n + 1.2,
              s + c * 0.26 * r,
            ),
          );
      }
      if (t % 2 == 0) {
        (e.add(b(a * 0.24, 1.05, 0.16, m, o - a * 0.28, n + 0.9, i + 0.22)),
          e.add(b(a * 0.2, 0.18, 0.9, m, o + a * 0.2, n + 0.1, i + 0.45)));
        for (let t of [-1, 1])
          for (let r of [-1, 1])
            (e.add(
              b(
                1,
                0.16,
                4.2,
                m,
                o + t * (a / 2 + 0.5),
                n + 0.85,
                s + r * c * 0.24,
              ),
            ),
              e.add(
                b(
                  0.16,
                  0.9,
                  4.2,
                  h,
                  o + t * (a / 2 + 0.95),
                  n + 1.4,
                  s + r * c * 0.24,
                ),
              ));
      }
    }
  }
  for (let t = -2; t <= 2; t++)
    e.add(b(0.4, u, 0.22, m, o + (a / 5.4) * t, l + u / 2, i + 0.14));
  (e.add(b(a + 1.2, 1.1, c + 1.2, m, o, l + u + 0.55, s)),
    e.add(b(8.4, 3.4, 6, m, o - 12, l + u + 2.2, s - 3)),
    e.add(b(6.2, 3, 5.2, m, o + 10, l + u + 2, s + 3)),
    e.add(C(2, 2, 2.6, y.metal, o + 10, l + u + 4.6, s + 3, 12)),
    e.add(b(a - 2, 0.6, c + 1.6, m, o, l + 0.9, s + 1.2)));
  for (let t = -2; t <= 2; t++)
    e.add(b(6.4, 3, 0.4, g, o + t * 8.2, l + 3, i + 0.3));
  let T = k({ w: 9, steps: 4, rise: 0.28, tread: 0.4, mat: m });
  (T.position.set(o, l + 0.3, i + 1.4), e.add(T));
  let D = E({ text: `李子坝`, w: 7.2, h: 1.9, bg: 3099479, fg: 15919314 });
  (D.position.set(o, l + 12.6, i + 0.55), e.add(D));
  let ee = E({ text: `轻轨穿楼`, w: 6.6, h: 1.7, bg: 8210978, fg: 16181192 });
  return (
    ee.position.set(o - 14, f - 1.4, i + 0.55),
    e.add(ee),
    { base: l, holeBot: d, holeTop: f, cz: s }
  );
}
function Re(e, { z: t, yTop: n, x0: r, x1: i, ground: a, avoid: o }) {
  let s = O(`stone`, { color: 12104358, roughness: 0.9, repeat: 6 }),
    c = y.metal,
    l = i - r,
    u = (r + i) / 2;
  e.add(b(l, 1.4, 0.9, s, u, n - 0.7, t));
  for (let r of [-1, 1]) e.add(b(l, 0.55, 0.14, s, u, n - 1.02, t + r * 0.52));
  for (let r of [-1, 1]) e.add(b(l, 0.16, 0.13, c, u, n + 0.08, t + r * 0.34));
  let d = Math.max(2, Math.round(l / 22));
  for (let i = 0; i <= d; i++) {
    let a = r + (l * i) / d;
    (e.add(b(0.18, 2.9, 0.18, c, a, n + 1.45, t + 2.05)),
      e.add(b(0.14, 0.14, 1.75, c, a, n + 2.86, t + 1.2)));
  }
  for (let r of [-1, 1]) e.add(b(l, 0.1, 0.12, c, u, n + 0.42, t + r * 0.5));
  for (let o of [r, i]) {
    let r = a(o, t) - 0.4,
      i = n - 1.4 - r;
    i > 1 &&
      (e.add(b(3.4, i, 3.4, s, o, r + i / 2, t)),
      e.add(b(4, 0.5, 4, s, o, n - 1.5, t)),
      e.add(b(3.9, 0.6, 3.9, s, o, r + 0.3, t)));
  }
  (Q.x - 25 > r &&
    Q.x - 25 < i &&
    G(e, Q.x - 25, t, n - 1.4, a(Q.x - 25, t) - 0.4, 1.05, s),
    Q.x + 25 > r &&
      Q.x + 25 < i &&
      G(e, Q.x + 25, t, n - 1.4, a(Q.x + 25, t) - 0.4, 1.05, s));
  let f = Math.max(2, Math.round(l / 24));
  for (let i = 0; i <= f; i++) {
    let c = r + (l * i) / f;
    (c > Q.x - 24 && c < Q.x + 24) ||
      (o && o(c, t)) ||
      G(e, c, t, n - 1.4, a(c, t) - 0.4, 1.05, s);
  }
}
function ze(e, { z: t, yTop: n, xStart: r, cars: i = 4 }) {
  let a = O(`plaster`, { color: 15785408, roughness: 0.5, repeat: 3 }),
    o = O(`plaster`, { color: 13652522, roughness: 0.6, repeat: 2 }),
    s = O(`plaster`, { color: 2832962, roughness: 0.2, repeat: 2 }),
    c = O(`stone`, { color: 9341570, roughness: 0.9, repeat: 2 });
  for (let l = 0; l < i; l++) {
    let i = r + l * 15.5 + 15 / 2,
      u = n;
    e.add(b(15, 2.55, 2.8, a, i, u + 2.13, t));
    let d = C(1.15, 1.15, 15, a, i, u + 3.45, t, 14);
    ((d.rotation.z = Math.PI / 2), e.add(d));
    for (let n of [-1, 1])
      e.add(b(13.8, 1.05, 0.12, s, i, u + 2.6, t + n * 1.42));
    for (let n of [-1, 1])
      e.add(b(15, 0.34, 0.1, o, i, u + 1.35, t + n * 1.44));
    for (let n = -1; n <= 1; n++)
      for (let r of [-1, 1])
        e.add(b(1.3, 2.4, 0.1, s, i + n * 4.6, u + 2.2, t + r * 1.45));
    for (let n of [-1, 1]) e.add(b(12, 0.95, 0.3, c, i, u + 0.5, t + n * 0.62));
    e.add(b(3.2, 0.8, 1.9, c, i, u + 0.35, t));
  }
  return i * 15.5 - 0.5;
}
function Be(e, t) {
  let n = O(`stone`, { color: 13024681, roughness: 0.95, repeat: 10 }),
    r = O(`stone`, { color: 13813422, roughness: 0.94, repeat: 8 }),
    i = O(`wood`, { color: 10123860, roughness: 0.95, repeat: 4 }),
    a = y.metal;
  (e.add(b(40, 6.4, 25, n, -22, 5.3999999999999995, -93 / 2)),
    e.add(b(41.2, 0.3, 26.2, r, -22, 8.75, -93 / 2)));
  let o = O(`stone`, { color: 10984842, roughness: 0.97, repeat: 6 });
  e.add(b(40.4, 2.2, 25.4, o, -22, 6.949999999999999, -93 / 2));
  for (let t = 0; t <= 4; t++) {
    let n = -38 + t * 8;
    (e.add(b(0.9, 3.4, 0.8, o, n, 6.5, -58.95)),
      e.add(b(0.9, 3.4, 0.8, o, n, 6.5, -34.05)));
  }
  let s = O(`stone`, { color: 7301728, roughness: 0.95, repeat: 6 });
  for (let t of [-59.2, -33.8]) e.add(b(41.6, 0.45, 0.5, s, -22, 8.75, t));
  for (let t of [-42.2, -1.8]) e.add(b(0.5, 0.45, 26.2, s, t, 8.75, -93 / 2));
  let c = O(`stone`, { color: 11576979, roughness: 0.96, repeat: 4 }),
    l = D({ len: 40, h: 1.1, posts: 18, mat: c });
  (l.position.set(-22, 8.9, -58.6), e.add(l));
  let u = D({ len: 25, h: 1.1, posts: 11, mat: c });
  (u.position.set(-2.4, 8.9, -93 / 2), (u.rotation.y = Math.PI / 2), e.add(u));
  let d = D({ len: 25, h: 1.1, posts: 11, mat: c });
  (d.position.set(-41.6, 8.9, -93 / 2), (d.rotation.y = Math.PI / 2), e.add(d));
  let f = O(`plaster`, { color: 15327954, roughness: 0.75, repeat: 2 }),
    p = [-54.4, -39.6];
  for (let t of [-36, -26, -16, -6]) {
    for (let n of p)
      (e.add(C(0.13, 0.15, 3.77, a, t, 10.485, n, 8)),
        e.add(b(0.52, 0.14, 0.52, a, t, 8.72, n)));
    e.add(b(0.22, 0.2, 15.6, a, t, 12.3, -47));
  }
  for (let t of p)
    (e.add(b(34.4, 0.16, 0.26, a, -21, 12.3, t)),
      e.add(b(34, 0.16, 8.6, f, -21, 12.45, t)));
  for (let t = 0; t < 5; t++)
    e.add(b(0.14, 0.9, 12, a, -36 + t * 7.5, 12, -47));
  let m = k({ w: 8, steps: 6, rise: 0.24, tread: 0.4, mat: n });
  (m.position.set(-6.5, 8.799999999999999, -34),
    (m.rotation.y = -Math.PI / 2),
    e.add(m));
  let h = E({
    text: `李子坝观景平台`,
    w: 8.4,
    h: 2,
    bg: 3815988,
    fg: 15260084,
  });
  (h.position.set(-22, 11, -35.2), (h.rotation.y = Math.PI), e.add(h));
  for (let t of [-16, -8]) e.add(b(0.16, 2.4, 0.16, i, t, 10.1, -35.2));
  for (let t = 0; t < 4; t++)
    (e.add(b(2.2, 0.12, 0.5, i, -34 + t * 9, 9.35, -55)),
      e.add(b(0.14, 0.45, 0.45, i, -34.9 + t * 9, 9.02, -55)),
      e.add(b(0.14, 0.45, 0.45, i, -33.1 + t * 9, 9.02, -55)));
  return (
    e.add(b(44, 3, 1.2, n, -22, 7.199999999999999, -33)),
    { x0: -42, x1: -2, z0: -59, z1: -34, y: 8.6 }
  );
}
function Ve(t) {
  let i = new p();
  i.name = `real:cq-cable`;
  let o = x(20240629),
    s = [],
    c = t && t.elements ? t : null,
    u = c ? (c.center ? c : Object.assign({}, c, { center: de })) : null,
    f = u ? te(u, { radiusMeters: 200 }) : { roads: [], buildings: [] },
    m = f.roads.map((e) => ({ ...e, pts: e.pts.map((e) => re(fe, e)) })),
    h = f.buildings.map((e) => ({
      ...e,
      poly: e.poly.map((e) => re(fe, e)),
      c: re(fe, [e.cx, e.cz]),
    })),
    g = P(O(`plaster`, { color: 10194804, roughness: 1, repeat: 18 })),
    v = P(O(`plaster`, { color: 7767887, roughness: 1, repeat: 14 })),
    C = P(O(`stone`, { color: 11905426, roughness: 0.95, repeat: 14 }));
  (i.add(
    F({
      x0: -520,
      x1: 520,
      z0: -248,
      z1: 24,
      nx: 115,
      nz: 30,
      yFn: (e, t) => q(t),
      mat: g,
      uv: 16,
    }),
  ),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: 24,
        z1: 51.9,
        nx: 115,
        nz: 4,
        yFn: (e, t) => q(t),
        mat: C,
        uv: 10,
      }),
    ),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: 142.1,
        z1: 254,
        nx: 106,
        nz: 14,
        yFn: (e, t) => J(t),
        mat: g,
        uv: 16,
      }),
    ));
  let E = O(`water`, {
    color: 4157300,
    roughness: 0.54,
    metalness: 0.05,
    repeat: 40,
    normalScale: 0.42,
  });
  (E.normalMap &&
    (E.normalMap.repeat.set(40, 158 / 26),
    (E.normalMap.anisotropy = 8),
    (E.normalMap.needsUpdate = !0)),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: pe,
        z1: me,
        nx: 13,
        nz: 6,
        yFn: () => -1.5,
        mat: P(O(`stone`, { color: 2375743, roughness: 1, repeat: 8 })),
        uv: 16,
      }),
    ));
  let D = new n(new a(1040, 158), E);
  ((D.rotation.x = -Math.PI / 2),
    D.position.set(0, K, 97),
    (D.receiveShadow = !0),
    (D.name = `water:plane`),
    i.add(D),
    i.add(
      Ce({
        map: Se([
          [0, 226, 235, 231, 0.44],
          [0.3, 118, 158, 162, 0.24],
          [0.66, 32, 62, 68, 0.3],
          [1, 40, 74, 78, 0.4],
        ]),
        x: 0,
        z: 97,
        w: 1040,
        d: 158,
        opacity: 0.9,
        yOff: 0.035,
      }),
    ));
  let ee = new r({
    color: 13624541,
    transparent: !0,
    opacity: 0.08,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    side: 2,
    fog: !0,
  });
  for (let [e, t, r, o] of [
    [-110, 76.5, 520, 1.8],
    [60, 97, 520, 1.4],
    [-40, 121, 460, 1.6],
    [150, 66, 420, 1.1],
    [-190, 110, 420, 1.2],
  ]) {
    let s = new n(new a(r, o), ee);
    ((s.rotation.x = -Math.PI / 2),
      s.position.set(e, 0.16, t),
      (s.name = `water:glint`),
      i.add(s));
  }
  for (let e = 0; e < 9; e++) {
    let e = -160 + o() * 320,
      t = -170 + o() * 150,
      r = new n(new d(9 + o() * 16, 14), v);
    ((r.rotation.x = -Math.PI / 2),
      r.position.set(e, q(t) + 0.12, t),
      (r.receiveShadow = !0),
      i.add(r));
  }
  (Te(i, o),
    Ee(i, { x: -78, z: 74, ry: 0.18 }),
    Ee(i, { x: 96, z: 104, ry: -0.24 }),
    De(i, { x: -128, z: 96, ry: 0.1 }));
  let A = {
      primary: P(O(`stone`, { color: 6775648, roughness: 0.95, repeat: 18 })),
      secondary: P(O(`stone`, { color: 7104353, roughness: 0.95, repeat: 16 })),
      residential: P(
        O(`stone`, { color: 7827300, roughness: 0.95, repeat: 12 }),
      ),
      pedestrian: P(
        O(`stone`, { color: 10984325, roughness: 0.96, repeat: 10 }),
      ),
      path: P(O(`stone`, { color: 11839377, roughness: 0.96, repeat: 8 })),
    },
    N = O(`stone`, { color: 11576208, roughness: 0.97, repeat: 3 }),
    ie = O(`plaster`, { color: 14604230, roughness: 0.8, repeat: 2 }),
    se = 0;
  for (let e = 0; e < m.length; e++) {
    let t = m[e],
      n = t.kind === `footway` || t.kind === `steps`,
      r = t.kind === `primary` ? 0.5 : 0.55,
      a = ae(t.kind, r);
    t.kind === `primary` && (a = 13);
    let o = t.pts
      .map((e) => [M(e[0], -178, 178), M(e[1], -180, 50.2)])
      .filter(
        (e, t, n) =>
          t === 0 || Math.hypot(e[0] - n[t - 1][0], e[1] - n[t - 1][1]) > 1.5,
      );
    if (o.length < 2) continue;
    let s = n ? A.path : A[t.kind] || A.residential;
    if (
      (i.add(
        oe(o, a, (e, t) => q(t), s, {
          yOff: 0.09 + (e % 3) * 0.02,
          uv: n ? 6 : 12,
        }),
      ),
      se++,
      t.kind === `primary` && e < 2)
    )
      for (let e = 0; e < o.length - 1; e++) {
        let t = o[e],
          n = o[e + 1],
          r = Math.hypot(n[0] - t[0], n[1] - t[1]),
          a = Math.floor(r / 7);
        for (let e = 0; e < a; e++) {
          let r = (e + 0.5) / a,
            o = j(t[0], n[0], r),
            s = j(t[1], n[1], r);
          i.add(b(0.16, 0.02, 3, ie, o, q(s) + 0.14, s));
        }
      }
    if (
      n &&
      Math.max(...o.map((e) => e[1])) - Math.min(...o.map((e) => e[1])) > 10
    )
      for (let e = 0; e < o.length - 1; e++) {
        let t = o[e],
          n = o[e + 1],
          r = Math.hypot(n[0] - t[0], n[1] - t[1]),
          s = Math.max(1, Math.floor(r / 1.4)),
          c = (n[0] - t[0]) / r,
          l = (n[1] - t[1]) / r;
        for (let e = 0; e < s; e++) {
          let r = (e + 0.5) / s,
            o = j(t[0], n[0], r),
            u = j(t[1], n[1], r),
            d = b(a * 0.96, 0.16, 0.62, N, o, q(u) + 0.16, u);
          ((d.rotation.y = Math.atan2(c, l)), i.add(d));
        }
      }
  }
  let I = O(`stone`, { color: 9405815, roughness: 0.99, repeat: 5 });
  for (let e of [12, -6, -26, -48, -72, -100, -132]) {
    let t = q(e);
    for (let n = 0; n < 4; n++) {
      let r = -170 + n * 88;
      i.add(b(84, 1.9, 1.1, I, r + 42, t + 0.6, e));
    }
  }
  let ce = Ae(i, m, h, o, s),
    L = [
      [-158, 7.4],
      [-140, 6.8],
      [-122, 8.2],
      [-104, 6.4],
      [70, 7.8],
      [88, 6.6],
      [108, 8.6],
      [128, 6.9],
    ];
  for (let e = 0; e < L.length; e++) {
    let [t, n] = L[e];
    Oe(i, {
      x: t,
      z: 51.5,
      w: n,
      d: 11,
      seed: 700 + e,
      deckY: 4.25,
      shadows: s,
    });
    let r = k({ w: 2.6, steps: 4, rise: 0.26, tread: 0.36, mat: N });
    (r.position.set(t + n / 2 + 1.6, 3.2, 48.2), i.add(r));
  }
  let le = [];
  i.traverse((e) => {
    if (!e.isMesh || e.material !== y.gold) return;
    let t = e.geometry,
      n = t && t.parameters;
    n &&
      ((t.type === `SphereGeometry` && n.radius < 0.5) ||
        (t.type === `CylinderGeometry` && n.radiusTop < 0.06)) &&
      le.push(e);
  });
  for (let e of le) e.parent && e.parent.remove(e);
  let R = _e(i, o),
    z = ke(i, R, ve(i, R), ye(i, o));
  (H(
    s,
    Y.x,
    (Y.z0 + Y.z1) / 2,
    Y.w / 2 + 2,
    (Y.z1 - Y.z0) / 2 + 2,
    q((Y.z0 + Y.z1) / 2) + 0.06,
  ),
    H(s, X.x, X.z, 8, 8, J(X.z) + 0.06));
  let B = P(O(`stone`, { color: 13287336, roughness: 0.94, repeat: 10 }));
  (i.add(
    oe(
      [
        [-18, 25.5],
        [16, 25.5],
      ],
      22,
      (e, t) => q(t),
      B,
      { yOff: 0.16, uv: 6 },
    ),
  ),
    i.add(
      oe(
        [
          [-6, 24],
          [-6, 30],
        ],
        6,
        (e, t) => q(t),
        B,
        { yOff: 0.2, uv: 4 },
      ),
    ));
  let V = w(31, 19, { color: 13287336, cell: 1.15, y: q(26) + 0.19 });
  ((V.position.x = -1.4), (V.position.z = 26.2), i.add(V));
  let U = m.find((e) => e.kind === `residential` && e.pts.length > 8);
  if (U)
    for (let e = 0; e < 6; e++) {
      let t = U.pts[Math.min(U.pts.length - 1, e * 2 + 1)],
        n = U.pts[Math.min(U.pts.length - 1, e * 2 + 2)];
      if (!n) continue;
      let r = S(t[0], t[1], n[0], n[1], 5, q(t[1]) + 4.6, 0.9);
      i.add(r);
    }
  for (let e = 0; e < 14; e++) {
    let t = -166 + e * 25.5;
    if (Math.abs(t + 46) < 12) continue;
    let n = 46.4,
      r = T({ x: t, z: n, h: 4.2 });
    ((r.position.y = q(n)), i.add(r));
  }
  let W = [
    [-168, 42],
    [-150, 44],
    [-112, 40],
    [-88, 43],
    [-64, 41],
    [-34, 44],
    [18, 41],
    [44, 43],
    [66, 40],
    [92, 44],
    [116, 41],
    [140, 43],
    [162, 40],
    [-150, 6],
    [-120, -4],
    [-96, -16],
    [-56, -12],
    [-36, -30],
    [-8, -18],
    [24, -8],
    [58, -20],
    [92, -12],
    [126, -26],
    [150, -6],
    [-60, 36],
    [104, 34],
  ];
  for (let e = 0; e < W.length; e++) {
    let [t, n] = W[e],
      r = ne({
        x: 0,
        z: 0,
        h: 6.2 + (e % 4) * 0.9,
        s: 0.9 + (e % 3) * 0.12,
        seed: 40 + e,
      });
    (r.position.set(t, q(n) + 0.1, n), i.add(r));
  }
  for (let e = 0; e < 7; e++) {
    let t = -140 + e * 46,
      n = ne({ x: 0, z: 0, h: 6.4 + (e % 3), s: 0.95, seed: 200 + e });
    (n.position.set(t, J(150 + (e % 3) * 6) + 0.1, 150 + (e % 3) * 6),
      i.add(n));
  }
  let G = O(`stone`, { color: 10261381, roughness: 0.98, repeat: 5 }),
    Z = O(`stone`, { color: 11248018, roughness: 1, repeat: 6 });
  for (let e = 0; e < 5; e++) {
    let t = -110 + e * 34,
      n = 154 + (e % 2) * 8,
      r = J(n);
    (i.add(b(10.2, 3.4, 8.8, G, t, r - 1.4, n)),
      i.add(b(10.6, 0.42, 9.2, Z, t, r + 0.3, n)));
    let a = _({
      w: 7.4,
      d: 6.2,
      h: 3.4 + (e % 2) * 3.2,
      wall: [y.plasterWarm, y.plaster, y.terracotta][e % 3],
      roof: [y.roofGrey, y.roofRed][e % 2],
      balcony: e % 2 == 0,
    });
    (a.position.set(t, r + 0.1, n),
      (a.rotation.y = e % 2 ? 0.18 : -0.12),
      i.add(a),
      H(s, t, n, 5.6, 5.2, r + 0.08));
  }
  let be = O(`plaster`, { color: 9146764, roughness: 1, repeat: 4 }),
    xe = O(`plaster`, { color: 8291711, roughness: 1, repeat: 4 });
  for (let [e, t, n, r] of [
    [-140, -204, 18, 40],
    [-96, -216, 14, 52],
    [34, -210, 17, 44],
    [110, -222, 15, 33],
    [-176, -226, 16, 37],
  ])
    i.add(b(n, r, n, be, e, q(t) + r / 2 - 1.5, t));
  for (let [e, t, n, r] of [
    [-88, 224, 15, 31],
    [56, 234, 18, 37],
    [140, 226, 14, 26],
  ])
    i.add(b(n, r, n, xe, e, J(t) + r / 2 - 1.5, t));
  let we = O(`plaster`, { color: 7635055, roughness: 1, repeat: 8 });
  we.side = 2;
  for (let [t, r, a] of [
    [-250, 460, 60],
    [250, 470, 54],
  ]) {
    let o = new e();
    o.moveTo(-r / 2, 0);
    for (let e = 0; e <= 8; e++) {
      let n = -r / 2 + (e / 8) * r,
        i = a * (0.45 + 0.55 * Math.abs(Math.sin(e * 1.3 + t)));
      o.lineTo(n, i);
    }
    (o.lineTo(r / 2, 0), o.lineTo(-r / 2, 0));
    let s = new l(o),
      c = new n(s, we);
    (c.position.set(0, (t < 0 ? q(t) : J(t)) - 4, t), i.add(c));
  }
  let je = ue(s);
  je && i.add(je);
  let Me = X.z + 5.6 - Y.z1;
  return (
    (i.userData.focus = {
      x: -4,
      y: 16,
      z: 66,
      radius: 150,
      pitch: 0.3,
      yaw: 0.7,
    }),
    (i.userData.cable = {
      reach: `渝中站—龙门浩`,
      riverWidth: 91,
      cars: z,
      osmBuildings: ce.osmCount,
      hillsideHouses: ce.houses,
      mainSpanM: Math.round(Me),
      anchorSpanM: Math.round(Y.z0 + 3 - he.z),
      deckY: Math.round(R * 10) / 10,
      cableY: Math.round((R + ge) * 10) / 10,
    }),
    i
  );
}
function He(t) {
  let i = new p();
  i.name = `real:cq-liziba`;
  let o = x(20240711),
    s = [],
    c = t && t.elements ? t : null,
    u = c ? (c.center ? c : Object.assign({}, c, { center: je })) : null,
    f = u ? te(u, { radiusMeters: 200 }) : { roads: [], buildings: [] },
    m = f.roads.map((e) => ({ ...e, pts: e.pts.map((e) => re(Me, e)) })),
    h = f.buildings.map((e) => ({
      ...e,
      poly: e.poly.map((e) => re(Me, e)),
      c: re(Me, [e.cx, e.cz]),
    })),
    g = P(O(`plaster`, { color: 10261880, roughness: 1, repeat: 18 })),
    _ = P(O(`stone`, { color: 11576978, roughness: 0.95, repeat: 14 })),
    v = P(O(`plaster`, { color: 7636815, roughness: 1, repeat: 14 }));
  (i.add(
    F({
      x0: -520,
      x1: 520,
      z0: Ne,
      z1: -30,
      nx: 106,
      nz: 10,
      yFn: (e, t) => $(t),
      mat: g,
      uv: 15,
    }),
  ),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: -30,
        z1: 34,
        nx: 106,
        nz: 10,
        yFn: (e, t) => $(t),
        mat: _,
        uv: 12,
      }),
    ),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: 34,
        z1: 256,
        nx: 97,
        nz: 24,
        yFn: (e, t) => $(t),
        mat: g,
        uv: 16,
      }),
    ));
  for (let e = 0; e < 11; e++) {
    let e = -200 + o() * 400,
      t = 36 + o() * 170,
      r = new n(new d(8 + o() * 15, 14), v);
    ((r.rotation.x = -Math.PI / 2),
      r.position.set(e, $(t) + 0.12, t),
      (r.receiveShadow = !0),
      i.add(r));
  }
  let S = O(`water`, {
    color: 3828336,
    roughness: 0.54,
    metalness: 0.05,
    repeat: 40,
    normalScale: 0.42,
  });
  (S.normalMap &&
    (S.normalMap.repeat.set(40, 264 / 26),
    (S.normalMap.anisotropy = 8),
    (S.normalMap.needsUpdate = !0)),
    i.add(
      F({
        x0: -520,
        x1: 520,
        z0: -236,
        z1: Ne,
        nx: 13,
        nz: 6,
        yFn: () => -1.6,
        mat: P(O(`stone`, { color: 2375743, roughness: 1, repeat: 8 })),
        uv: 16,
      }),
    ));
  let k = new n(new a(1040, 264), S);
  ((k.rotation.x = -Math.PI / 2),
    k.position.set(0, 0, -188),
    (k.receiveShadow = !0),
    (k.name = `water:plane`),
    i.add(k),
    i.add(
      Ce({
        map: Se([
          [0, 232, 238, 234, 0.42],
          [0.3, 128, 164, 168, 0.24],
          [0.66, 34, 64, 70, 0.3],
          [1, 42, 76, 80, 0.4],
        ]),
        x: 0,
        z: -188,
        w: 1040,
        d: 264,
        opacity: 0.9,
        yOff: 0.035,
      }),
    ));
  let ee = new r({
    color: 14216422,
    transparent: !0,
    opacity: 0.08,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    side: 2,
    fog: !0,
  });
  for (let [e, t, r, o] of [
    [-90, -122, 520, 1.8],
    [70, -158, 520, 1.4],
    [-30, -196, 420, 1.6],
    [180, -140, 380, 1.2],
    [-200, -176, 380, 1.2],
  ]) {
    let s = new n(new a(r, o), ee);
    ((s.rotation.x = -Math.PI / 2),
      s.position.set(e, 0.16, t),
      (s.name = `water:glint`),
      i.add(s));
  }
  i.add(
    F({
      x0: -520,
      x1: 520,
      z0: -320,
      z1: -236,
      nx: 88,
      nz: 10,
      mat: g,
      uv: 16,
      yFn: (e, t) =>
        Fe(t + 5.5 * Math.sin(e * 0.019) + 2.4 * Math.sin(e * 0.043 + 0.7)) -
        Math.max(0, (t + 249) / 13) * 4.6,
    }),
  );
  let A = O(`plaster`, { color: 9146764, roughness: 1, repeat: 4 });
  for (let [e, t, n, r] of [
    [-150, -248, 22, 46],
    [-96, -258, 18, 58],
    [-30, -246, 20, 34],
    [40, -256, 16, 62],
    [110, -250, 22, 42],
    [160, -260, 18, 50],
  ])
    i.add(b(n, r, n, A, e, Fe(t) + r / 2 - 4, t));
  let N = O(`plaster`, { color: 7306606, roughness: 1, repeat: 8 });
  N.side = 2;
  for (let [t, r, a] of [
    [-330, 520, 78],
    [-402, 640, 96],
  ]) {
    let o = new e();
    o.moveTo(-r / 2, 0);
    for (let e = 0; e <= 9; e++) {
      let n = -r / 2 + (e / 9) * r,
        i = a * (0.42 + 0.58 * Math.abs(Math.sin(e * 1.7 + t * 0.01)));
      o.lineTo(n, i);
    }
    (o.lineTo(r / 2, 0), o.lineTo(-r / 2, 0));
    let s = new n(new l(o), N);
    (s.position.set(0, 0, t), i.add(s));
  }
  let ie = O(`stone`, { color: 9274229, roughness: 0.99, repeat: 5 });
  for (let e = 0; e < 6; e++) {
    let t = -184 + e * 62;
    i.add(b(62, 4.4, 2.2, ie, t + 31, 0.4, -94.9));
  }
  {
    let e = (e) =>
        -98.2 +
        1.3 * Math.sin(e * 0.017 + 0.5) +
        0.5 * Math.sin(e * 0.043 + 1.9),
      t = new r({
        color: 11126468,
        transparent: !0,
        opacity: 0.3,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
        side: 2,
        fog: !0,
      });
    we(i, {
      x0: -240,
      x1: 240,
      zFace: e,
      dir: -1,
      yTop: 2.1,
      yCap: 2.02,
      zCapIn: -95.8,
      tag: `lz-bank`,
      wallMat: P(ie),
      wetMat: P(O(`stone`, { color: 5066825, roughness: 1, repeat: 6 })),
      capMat: P(O(`stone`, { color: 11774099, roughness: 0.98, repeat: 8 })),
      glintMat: t,
    });
  }
  let ce = O(`stone`, { color: 10984586, roughness: 0.96, repeat: 4 });
  for (let e of [
    [-176, -50],
    [-32, 176],
  ]) {
    let t = e[1] - e[0],
      n = D({
        len: t,
        h: 1.1,
        posts: Math.max(3, Math.round(t / 2.4)),
        mat: ce,
      });
    (n.position.set((e[0] + e[1]) / 2, $(Ne) + 0.35, -95.4), i.add(n));
  }
  let z = {
      primary: P(O(`stone`, { color: 6906975, roughness: 0.95, repeat: 18 })),
      secondary: P(O(`stone`, { color: 7170146, roughness: 0.95, repeat: 16 })),
      tertiary: P(O(`stone`, { color: 7564387, roughness: 0.95, repeat: 14 })),
      pedestrian: P(
        O(`stone`, { color: 11049861, roughness: 0.96, repeat: 10 }),
      ),
      service: P(O(`stone`, { color: 8222056, roughness: 0.96, repeat: 10 })),
      path: P(O(`stone`, { color: 11773586, roughness: 0.96, repeat: 8 })),
    },
    B = O(`plaster`, { color: 14472644, roughness: 0.8, repeat: 2 });
  O(`stone`, { color: 11576208, roughness: 0.97, repeat: 3 });
  for (let e = 0; e < m.length; e++) {
    let t = m[e],
      n = t.kind === `footway` || t.kind === `other` || t.kind === `steps`,
      r = t.kind === `primary` ? 0.42 : 0.55,
      a = ae(t.kind, r),
      o = t.pts
        .map((e) => [M(e[0], -182, 182), M(e[1], -97.5, 190)])
        .filter(
          (e, t, n) =>
            t === 0 || Math.hypot(e[0] - n[t - 1][0], e[1] - n[t - 1][1]) > 1.5,
        );
    if (o.length < 2) continue;
    let s = n ? z.path : z[t.kind] || z.service;
    if (
      (i.add(
        oe(o, a, (e, t) => $(t), s, {
          yOff: 0.09 + (e % 3) * 0.02,
          uv: n ? 6 : 12,
        }),
      ),
      t.kind === `secondary` || t.kind === `primary`)
    )
      for (let e = 0; e < o.length - 1; e++) {
        let t = o[e],
          n = o[e + 1],
          r = Math.hypot(n[0] - t[0], n[1] - t[1]),
          a = Math.floor(r / 7);
        for (let e = 0; e < a; e++) {
          let r = (e + 0.5) / a,
            o = j(t[0], n[0], r),
            s = j(t[1], n[1], r);
          i.add(b(0.16, 0.02, 3, B, o, $(s) + 0.14, s));
        }
      }
  }
  for (let e of [-34, -8, 12, 36, 62]) {
    let t = $(e);
    for (let n = 0; n < 4; n++) {
      let r = -178 + n * 90;
      i.add(b(86, 2.1, 1.1, ie, r + 43, t + 0.7, e));
    }
  }
  let V = Le(i, o);
  H(
    s,
    Q.x,
    (Q.z0 + Q.z1) / 2,
    Q.w / 2 + 3,
    (Q.z1 - Q.z0) / 2 + 3,
    V.base + 0.06,
  );
  let U = V.holeBot + 0.35 + 1.4;
  (Re(i, {
    z: V.cz,
    yTop: U,
    x0: -172,
    x1: 30,
    ground: Ie,
    avoid: (e, t) =>
      L(m, e, t, 1.6, 0.55) ||
      h.some((n) => {
        let r = I(n.poly);
        return e > r.x0 - 2 && e < r.x1 + 2 && t > r.z0 - 2 && t < r.z1 + 2;
      }),
  }),
    ze(i, { z: V.cz, yTop: U, xStart: Q.x - 6, cars: 4 }));
  let W = Be(i, o),
    G = w(W.x1 - W.x0 - 1.2, W.z1 - W.z0 - 1.2, {
      color: 13484456,
      cell: 1.1,
      y: W.y + 0.16,
    });
  ((G.position.x = (W.x0 + W.x1) / 2),
    (G.position.z = (W.z0 + W.z1) / 2),
    i.add(G),
    H(
      s,
      (W.x0 + W.x1) / 2,
      (W.z0 + W.z1) / 2,
      (W.x1 - W.x0) / 2 + 2,
      (W.z1 - W.z0) / 2 + 2,
      $((W.z0 + W.z1) / 2) + 0.06,
    ));
  let de = O(`stone`, { color: 13089958, roughness: 0.93, repeat: 5 });
  for (let e of h) {
    if (Math.abs(e.c[0]) > 175 || e.c[1] < -90 || e.c[1] > 190 || e.area < 40)
      continue;
    let t = I(e.poly),
      n = $(e.c[1]) - 0.4,
      r = M((e.levels || 4) * 3.1, 9, 14);
    (i.add(
      b(
        t.w + 3,
        4.2,
        t.d + 3,
        O(`stone`, { color: 10589827, roughness: 1, repeat: 4 }),
        (t.x0 + t.x1) / 2,
        n - 1.8,
        (t.z0 + t.z1) / 2,
      ),
    ),
      i.add(se(e.poly, r, de, n)),
      i.add(
        b(
          t.w + 1.6,
          0.9,
          t.d + 1.6,
          de,
          (t.x0 + t.x1) / 2,
          n + r + 0.45,
          (t.z0 + t.z1) / 2,
        ),
      ));
    for (let e = 0; e < 3; e++)
      i.add(
        b(
          t.w * 0.9,
          1.2,
          0.16,
          y.winCream,
          (t.x0 + t.x1) / 2,
          n + 2.2 + e * 3.2,
          t.z1 + 0.1,
        ),
      );
    let a = E({ text: `根固公馆`, w: 5.4, h: 1.4, bg: 4866612, fg: 15128498 });
    (a.position.set((t.x0 + t.x1) / 2, n + r - 1.6, t.z1 + 0.45), i.add(a));
  }
  $(20);
  let fe = le(m, o, {
      kinds: [
        `secondary`,
        `tertiary`,
        `residential`,
        `service`,
        `pedestrian`,
        `footway`,
      ],
      scale: 0.55,
      step: 13,
      off: 7,
      spread: 6,
      skip: 0.18,
    }),
    pe = {
      x0: Q.x - Q.w / 2 - 6,
      x1: Q.x + Q.w / 2 + 6,
      z0: Q.z0 - 6,
      z1: Q.z1 + 6,
    },
    me = { x0: W.x0 - 4, x1: W.x1 + 4, z0: W.z0 - 4, z1: W.z1 + 4 },
    K = (e, t, n) => t > e.x0 && t < e.x1 && n > e.z0 && n < e.z1,
    q = R(i, fe, {
      rng: o,
      yFn: (e, t) => $(t),
      accept: (e, t) => {
        if (
          t > 186 ||
          t < -92 ||
          K(pe, e, t) ||
          K(me, e, t) ||
          L(m, e, t, 3.2, 0.55)
        )
          return !1;
        for (let n of h) {
          let r = I(n.poly);
          if (e > r.x0 - 4 && e < r.x1 + 4 && t > r.z0 - 4 && t < r.z1 + 4)
            return !1;
        }
        return !0;
      },
      footprintOk: (e, t, n, r, i) => {
        let a = n / 2 + 0.8,
          o = r / 2 + 0.8,
          s = Math.cos(i),
          c = Math.sin(i);
        for (let n = -2; n <= 2; n++)
          for (let r = -2; r <= 2; r++) {
            let i = (n / 2) * a,
              l = (r / 2) * o,
              u = e + i * s + l * c,
              d = t - i * c + l * s;
            if (L(m, u, d, 0.8, 0.55) || K(pe, u, d) || K(me, u, d)) return !1;
            for (let e of h) {
              let t = I(e.poly);
              if (
                u > t.x0 - 1.5 &&
                u < t.x1 + 1.5 &&
                d > t.z0 - 1.5 &&
                d < t.z1 + 1.5
              )
                return !1;
            }
          }
        return !0;
      },
      minGap: 17,
      minY: 11.5,
      limit: 15,
      palettes: {
        walls: [y.plaster, y.plasterWarm, y.plasterCool, y.plaster],
        roofs: [y.roofGrey, y.roofRed, y.roofGreen],
      },
    });
  for (let e = 0; e < 18; e++) {
    let t = -176 + e * 20.4,
      n = -58 - (e % 3) * 6;
    if (Math.abs(t - -22) < 26) continue;
    let r = ne({ x: 0, z: 0, h: 6.4 + (e % 4) * 0.8, s: 0.92, seed: 300 + e });
    (r.position.set(t, $(n) + 0.1, n), i.add(r));
  }
  for (let e = 0; e < 10; e++) {
    let t = -150 + e * 33,
      n = 40 + (e % 3) * 18,
      r = ne({ x: 0, z: 0, h: 6.8 + (e % 3), s: 1, seed: 400 + e });
    (r.position.set(t, $(n) + 0.1, n), i.add(r));
  }
  for (let e = 0; e < 8; e++) {
    let t = -160 + e * 42,
      n = -95.4,
      r = T({ x: t, z: n, h: 4.4 });
    ((r.position.y = $(n)),
      i.add(r),
      i.add(
        C(
          0.34,
          0.42,
          0.5,
          O(`stone`, { color: 10261381, roughness: 0.95, repeat: 2 }),
          t,
          $(n) + 0.2,
          n,
          8,
        ),
      ));
  }
  for (let e = 0; e < 9; e++) {
    let t = -160 + e * 38;
    i.add(C(0.08, 0.08, 0.9, y.metal, t, U - 0.3, V.cz + 0.9, 6));
  }
  let J = ue(s);
  return (
    J && i.add(J),
    (i.userData.focus = {
      x: -34,
      y: 20,
      z: -6,
      radius: 145,
      pitch: 0.28,
      yaw: 0.66,
    }),
    (i.userData.liziba = {
      floors: 19,
      towerH: +(19 * Pe).toFixed(1),
      holeH: +(V.holeTop - V.holeBot).toFixed(1),
      beamTop: +U.toFixed(2),
      platform: { w: W.x1 - W.x0, d: W.z1 - W.z0 },
      trainCars: 4,
      houses: q,
    }),
    i
  );
}
export {
  de as CABLE_CENTER,
  je as LIZIBA_CENTER,
  Ve as buildCable,
  He as buildLiziba,
};

import {
  I as e,
  L as t,
  O as n,
  U as r,
  X as i,
  Y as a,
  b as o,
  f as s,
  k as c,
  ot as l,
  p as u,
  u as d,
  x as f,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as p,
  C as m,
  E as h,
  F as g,
  O as _,
  V as v,
} from "./index-B4hg1884.js";
import { a as y, r as b } from "./materials-XGWtRqu5.js";
import { i as x, n as ee, t as te } from "./osm-Dp4eb1iV.js";
import { n as S } from "./roof-C8oXb6Q0.js";
import { i as ne } from "./parts-CgHfPf_A.js";
import { t as C } from "./real-dims-Dd9ROfQs.js";
var w = C[`chongqing:chongqing4-07`],
  T = C[`chongqing:chongqing4-06`],
  re = [29.5636, 106.5497],
  E = [29.5586, 106.5836],
  ie = (e, t, n) => (e < t ? t : e > n ? n : e),
  ae = (e, t, n) => e + (t - e) * n;
function oe(e, t) {
  return e && e.center ? e : Object.assign({}, e || {}, { center: t });
}
function se(
  t,
  n,
  { color: i = 11839636, y: a = 0, repeat: o = 28, rough: s = 0.96 } = {},
) {
  let c = new e(new r(t, n), b(`stone`, { color: i, roughness: s, repeat: o }));
  return (
    (c.rotation.x = -Math.PI / 2),
    (c.position.y = a),
    (c.receiveShadow = !0),
    (c.name = `paving`),
    c
  );
}
function ce(t, n, i, a, o, s, { repeat: c = 6, rough: l = 0.95 } = {}) {
  let u = new e(
    new r(Math.abs(n - t), Math.abs(a - i)),
    b(`stone`, { color: s, roughness: l, repeat: c }),
  );
  return (
    (u.rotation.x = -Math.PI / 2),
    u.position.set((t + n) / 2, o, (i + a) / 2),
    (u.receiveShadow = !0),
    u
  );
}
function le(t, r, i, a, o, c, l, u = 6) {
  let d = o(i) + c,
    f = o(a) + c,
    p = [t, d, i, r, d, i, r, f, a, t, f, a],
    m = new s();
  (m.setAttribute(`position`, new n(p, 3)),
    m.setAttribute(`uv`, new n([0, 0, 1, 0, 1, 1, 0, 1], 2)),
    m.setIndex([0, 2, 1, 0, 3, 2]),
    m.computeVertexNormals());
  let h = new e(m, b(`stone`, { color: l, roughness: 0.95, repeat: u }));
  return ((h.receiveShadow = !0), h);
}
var ue = null;
function D() {
  if (ue) return ue;
  let e = document.createElement(`canvas`);
  ((e.width = 128), (e.height = 128));
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 4, 64, 64, 62);
  (n.addColorStop(0, `rgba(0,0,0,0.26)`),
    n.addColorStop(0.5, `rgba(0,0,0,0.10)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128));
  let r = new u(e);
  return ((r.colorSpace = i), (ue = r), r);
}
function de(r) {
  if (!r.length) return null;
  let i = [],
    a = [],
    o = [],
    c = 0;
  for (let e of r) {
    let t = e.rx || 1,
      n = e.rz || e.rx || 1,
      r = e.ry || 0,
      s = Math.cos(r),
      l = Math.sin(r);
    for (let [r, a] of [
      [-0.5, -0.5],
      [0.5, -0.5],
      [0.5, 0.5],
      [-0.5, 0.5],
    ]) {
      let o = r * 2 * t,
        c = a * 2 * n;
      i.push(e.x + o * s - c * l, e.y ?? 0.09, e.z + o * l + c * s);
    }
    (a.push(0, 0, 1, 0, 1, 1, 0, 1),
      o.push(c, c + 2, c + 1, c, c + 3, c + 2),
      (c += 4));
  }
  let l = new s();
  (l.setAttribute(`position`, new n(i, 3)),
    l.setAttribute(`uv`, new n(a, 2)),
    l.setIndex(o),
    l.computeVertexNormals());
  let u = new t({
      map: D(),
      transparent: !0,
      depthWrite: !1,
      color: 0,
      opacity: 1,
      side: 2,
    }),
    d = new e(l, u);
  return ((d.name = `contactShadow`), (d.renderOrder = 1), d);
}
var O = 3117168,
  k = 1862226;
function A() {
  return {
    tile: b(`tile`, { color: O, roughness: 0.6, repeat: 2 }),
    tileDark: b(`tile`, { color: k, roughness: 0.68, repeat: 1 }),
    tileEdge: b(`tile`, { color: 1331260, roughness: 0.72, repeat: 1 }),
    eave: b(`wood`, { color: 4862496, roughness: 0.88 }),
    red: b(`wood`, { color: 10821914, roughness: 0.7 }),
    redDark: b(`wood`, { color: 8198162, roughness: 0.78 }),
    teal: b(`wood`, { color: 1924951, roughness: 0.78 }),
    tealLt: b(`wood`, { color: 3111536, roughness: 0.78 }),
    white: b(`stone`, { color: 15525074, roughness: 0.84, repeat: 2 }),
    whiteLt: b(`stone`, { color: 16249058, roughness: 0.82, repeat: 2 }),
    stone: b(`stone`, { color: 13616820, roughness: 0.92, repeat: 4 }),
    stoneDk: b(`stone`, { color: 11708306, roughness: 0.94, repeat: 4 }),
    gold: b(`stone`, {
      color: 13607484,
      roughness: 0.24,
      metalness: 0.9,
      repeat: 2,
    }),
    goldLt: b(`stone`, {
      color: 14858589,
      roughness: 0.2,
      metalness: 0.92,
      repeat: 2,
    }),
  };
}
function j({
  rEave: t,
  rTop: r,
  y0: i,
  h: a,
  name: o = `roofSurface`,
  ridges: c = 96,
  rows: l = 6,
  amp: u = 0.14,
  curvePow: d = 1.15,
  flare: f = 0.1,
  rimFlare: p = 0,
  fadeAmp: m = 0.3,
}) {
  let h = c * 3,
    g = [],
    _ = [],
    v = [],
    y = h + 1;
  for (let e = 0; e <= l; e++) {
    let n = e / l,
      o = r + (t - r) * (1 - n),
      s = i + a * n ** +d,
      v = p * (1 - n) ** 5,
      y = u * (1 - m * n);
    for (let e = 0; e <= h; e++) {
      let t = (e / h) * Math.PI * 2,
        r = o + v + y * Math.cos(t * c) + 0.06 * (1 - n) ** 4;
      (g.push(Math.cos(t) * r, s + f * (1 - n) ** 4, Math.sin(t) * r),
        _.push((e / h) * 24, n * 6));
    }
  }
  for (let e = 0; e < l; e++)
    for (let t = 0; t < h; t++) {
      let n = e * y + t,
        r = n + 1,
        i = n + y,
        a = i + 1;
      v.push(n, i, r, r, i, a);
    }
  let b = new s();
  (b.setAttribute(`position`, new n(g, 3)),
    b.setAttribute(`uv`, new n(_, 2)),
    b.setIndex(v),
    b.computeVertexNormals());
  let x = new e(b, A().tile);
  return ((x.castShadow = !0), (x.receiveShadow = !0), (x.name = o), x);
}
function M(t, n, r, i, o = 96) {
  let s = new e(new a(t, n, o, 1), i);
  return (
    (s.rotation.x = -Math.PI / 2),
    (s.position.y = r),
    (s.receiveShadow = !0),
    s
  );
}
function N({ r: t, y: n, h: r = 1, mat: i, matPost: a, spacing: o = 1.5 }) {
  let s = new c(),
    u = i || A().white,
    d = a || A().whiteLt,
    f = Math.max(24, Math.round((Math.PI * 2 * t) / o)),
    p = (Math.PI * 2) / f,
    m = 2 * t * Math.sin(p / 2),
    g = new e(new l(t, 0.09, 4, 96), d);
  ((g.rotation.x = Math.PI / 2), (g.position.y = n + r), s.add(g));
  for (let e = 0; e < f; e++) {
    let i = (e + 0.5) * p,
      a = Math.cos(i),
      o = Math.sin(i),
      c = h(m * 0.97, r * 0.52, 0.14, u, a * t, n + r * 0.42, o * t);
    ((c.rotation.y = -(i + Math.PI / 2)), s.add(c));
    let l = e * p,
      f = Math.cos(l),
      g = Math.sin(l);
    (s.add(h(0.2, r + 0.16, 0.2, d, f * t, n + (r + 0.16) / 2, g * t)),
      s.add(h(0.27, 0.12, 0.27, d, f * t, n + r + 0.22, g * t)));
  }
  return s;
}
function P({
  rWall: t,
  rEave: n,
  y0: r,
  dougong: i = !0,
  rafters: a = !0,
  fs: o = 1,
}) {
  let s = new c(),
    u = A(),
    d = Math.max(0.25, n - t),
    p = new e(new f(n + 0.05, n - 0.02, 0.55 * o, 96, 1, !0), u.tileDark);
  ((p.position.y = r - 0.28 * o), (p.castShadow = !0), s.add(p));
  let m = new e(new l(n + 0.06, 0.1 * o, 4, 96), u.tileEdge);
  ((m.rotation.x = Math.PI / 2), (m.position.y = r - 0.02), s.add(m));
  let g = new e(new l(n - 0.02, 0.045 * o, 4, 96), u.gold);
  ((g.rotation.x = Math.PI / 2), (g.position.y = r - 0.5 * o), s.add(g));
  let _ = 0.95 * o,
    v = new e(new f(t + 0.34, t + 0.34, _, 96, 1, !0), u.teal);
  if (
    ((v.position.y = r - 0.6 * o - _ / 2), (v.castShadow = !0), s.add(v), i)
  ) {
    let e = Math.max(40, Math.round(t * 2.9)),
      n = Math.min(Math.max(d - 0.25, 0.3), 1.1);
    for (let i = 0; i < e; i++) {
      let a = (i / e) * Math.PI * 2,
        c = Math.cos(a),
        l = Math.sin(a),
        d = h(
          0.36 * o,
          0.52 * o,
          0.36 * o,
          u.tealLt,
          c * (t + 0.44),
          r - 0.7 * o,
          l * (t + 0.44),
        );
      ((d.rotation.y = -a), s.add(d));
      let f = h(
        0.54 * o,
        0.16 * o,
        0.54 * o,
        u.gold,
        c * (t + 0.44),
        r - 0.42 * o,
        l * (t + 0.44),
      );
      if (((f.rotation.y = -a), s.add(f), n > 0.3)) {
        let e = h(
          n,
          0.26 * o,
          0.3 * o,
          u.red,
          c * (t + 0.5 + n / 2),
          r - 0.62 * o,
          l * (t + 0.5 + n / 2),
        );
        ((e.rotation.y = -a), s.add(e));
      }
    }
  }
  let y = new e(new f(t + 0.3, t + 0.3, 0.34 * o, 96, 1, !0), u.whiteLt);
  ((y.position.y = r - 0.6 * o - _ - 0.17 * o), (y.castShadow = !0), s.add(y));
  let b = new e(new f(t + 0.26, t + 0.26, 0.6 * o, 96, 1, !0), u.red);
  if (
    ((b.position.y = r - 0.6 * o - _ - 0.34 * o - 0.3 * o),
    (b.castShadow = !0),
    s.add(b),
    a && d > 0.55)
  ) {
    let e = d - 0.18,
      n = t + 0.18 + e / 2;
    for (let t = 0; t < 56; t++) {
      let i = (t / 56) * Math.PI * 2,
        a = h(
          e,
          0.16 * o,
          0.19 * o,
          u.eave,
          Math.cos(i) * n,
          r - 0.42 * o,
          Math.sin(i) * n,
        );
      ((a.rotation.y = -i), s.add(a));
    }
  }
  return s;
}
function F({ r: t, y0: n, y1: r, cols: i = 48, name: a = `dazuVeranda` }) {
  let o = new c();
  o.name = a;
  let s = A(),
    l = r - n,
    u = (Math.PI * 2) / i,
    d = new e(new f(t - 0.5, t - 0.5, l, 72, 1, !0), s.white);
  ((d.position.y = n + l / 2), (d.receiveShadow = !0), o.add(d));
  let p = new e(new f(t + 0.62, t + 0.48, 0.42, 72), s.white);
  ((p.position.y = n - 0.2),
    (p.castShadow = !0),
    o.add(p),
    o.add(M(t - 0.55, t + 0.63, n + 0.02, s.whiteLt)),
    o.add(
      N({
        r: t + 0.34,
        y: n + 0.02,
        h: 1.02,
        mat: s.white,
        matPost: s.whiteLt,
      }),
    ));
  let m = Math.max(1.7, l - 1.55),
    g = Math.max(1, Math.min(m - 0.95, 2.7)),
    v = Math.max(1.4, 2 * t * Math.sin(u / 2) - 1.05);
  for (let e = 0; e < i; e++) {
    let r = e * u + u * 0.5,
      i = Math.cos(r),
      a = Math.sin(r);
    if (
      (o.add(_(0.4, 0.46, m, s.red, i * t, n + 0.44 + m / 2, a * t, 10)),
      o.add(_(0.58, 0.62, 0.42, s.whiteLt, i * t, n + 0.44, a * t, 10)),
      o.add(h(0.9, 0.18, 0.9, s.gold, i * t, n + 0.44 + m + 0.09, a * t)),
      g < 1.1)
    )
      continue;
    let c = e * u,
      l = Math.cos(c),
      d = Math.sin(c),
      f = h(
        v + 0.36,
        g + 0.34,
        0.16,
        s.whiteLt,
        l * (t - 0.44),
        n + 1 + g / 2,
        d * (t - 0.44),
      );
    ((f.rotation.y = -(c + Math.PI / 2)), o.add(f));
    let p = h(
      v,
      g,
      0.2,
      s.redDark,
      l * (t - 0.38),
      n + 1 + g / 2,
      d * (t - 0.38),
    );
    ((p.rotation.y = -(c + Math.PI / 2)), o.add(p));
    let y = -Math.sin(c),
      b = Math.cos(c);
    for (let e of [-1, 0, 1]) {
      let r = h(
        0.09,
        g - 0.06,
        0.24,
        s.white,
        l * (t - 0.33) + y * ((e * v) / 3.2),
        n + 1 + g / 2,
        d * (t - 0.33) + b * ((e * v) / 3.2),
      );
      ((r.rotation.y = -(c + Math.PI / 2)), o.add(r));
    }
    for (let e of [-1, 1]) {
      let r = h(
        v,
        0.09,
        0.24,
        s.white,
        l * (t - 0.33) + y * 0,
        n + 1 + g / 2 + b * 0 + (e * g) / 3.1,
        d * (t - 0.33),
      );
      ((r.rotation.y = -(c + Math.PI / 2)), o.add(r));
    }
  }
  let y = new e(new f(t + 0.16, t + 0.16, 0.62, 72, 1, !0), s.teal);
  ((y.position.y = r - 0.62), (y.castShadow = !0), o.add(y));
  let b = new e(new f(t + 0.2, t + 0.2, 0.24, 72, 1, !0), s.whiteLt);
  ((b.position.y = r - 0.18), o.add(b));
  for (let e = 0; e < i; e += 2) {
    let n = e * u,
      i = h(
        0.42,
        0.44,
        0.3,
        s.gold,
        Math.cos(n) * (t + 0.2),
        r - 0.62,
        Math.sin(n) * (t + 0.2),
      );
    ((i.rotation.y = -n), o.add(i));
  }
  return o;
}
function I({ r: t, y0: n, y1: r, cols: i = 44, name: a = `dazuAttic` }) {
  let o = new c();
  o.name = a;
  let s = A(),
    l = r - n,
    u = (Math.PI * 2) / i,
    d = new e(new f(t, t, l, 72, 1, !0), s.white);
  ((d.position.y = n + l / 2), (d.receiveShadow = !0), o.add(d));
  let p = Math.max(1.2, l * 0.56),
    m = Math.max(1.5, 2 * t * Math.sin(u / 2) - 0.75),
    g = n + l * 0.46;
  for (let e = 0; e < i; e++) {
    let n = (e + 0.5) * u,
      r = Math.cos(n),
      i = Math.sin(n),
      a = h(m, p, 0.16, s.redDark, r * (t + 0.06), g, i * (t + 0.06));
    ((a.rotation.y = -(n + Math.PI / 2)), o.add(a));
    let c = -Math.sin(n),
      l = Math.cos(n);
    for (let e of [-1, 0, 1]) {
      let a = h(
        0.07,
        p - 0.05,
        0.2,
        s.whiteLt,
        r * (t + 0.1) + c * ((e * m) / 3.2),
        g,
        i * (t + 0.1) + l * ((e * m) / 3.2),
      );
      ((a.rotation.y = -(n + Math.PI / 2)), o.add(a));
    }
    o.add(
      h(
        m + 0.4,
        0.16,
        0.2,
        s.whiteLt,
        r * (t + 0.06),
        g + p / 2 + 0.1,
        i * (t + 0.06),
      ),
    );
  }
  for (let i of [n + 0.28, r - 0.22]) {
    let n = new e(new f(t + 0.16, t + 0.16, 0.44, 72, 1, !0), s.whiteLt);
    ((n.position.y = i), (n.castShadow = !0), o.add(n));
  }
  for (let e = 0; e < i; e += 2) {
    let r = e * u;
    o.add(
      _(
        0.24,
        0.26,
        l - 0.3,
        s.red,
        Math.cos(r) * (t + 0.2),
        n + l / 2,
        Math.sin(r) * (t + 0.2),
        8,
      ),
    );
  }
  return o;
}
function L({
  y: t,
  rBase: n = 5.9,
  rTop: r = 2.3,
  h: i = 1.15,
  name: a = `domeCap`,
}) {
  let o = new c(),
    s = A();
  o.add(
    j({
      rEave: n,
      rTop: r,
      y0: t,
      h: i,
      name: `${a}Surface`,
      ridges: 40,
      rows: 4,
      amp: 0.1,
      curvePow: 0.85,
      rimFlare: 0.35,
      flare: 0.06,
    }),
  );
  let u = new e(new l(n + 0.16, 0.09, 4, 64), s.tileEdge);
  ((u.rotation.x = Math.PI / 2), (u.position.y = t - 0.02), o.add(u));
  let d = new e(new l(n + 0.1, 0.05, 4, 64), s.gold);
  return (
    (d.rotation.x = Math.PI / 2),
    (d.position.y = t - 0.22),
    o.add(d),
    (o.name = a),
    o
  );
}
function R({ baseY: t = 0, name: n = `dazuRoundStack` } = {}) {
  let r = new c();
  r.name = n;
  let i = A(),
    a = t,
    o = [
      { re: 25, rt: 23.2, y: a + 18, h: 2.8, fs: 0.95, wall: 23.5 },
      { re: 24, rt: 22.2, y: a + 24.4, h: 2.3, fs: 0.74, wall: 22.6 },
      { re: 22.6, rt: 21, y: a + 29.6, h: 2, fs: 0.6, wall: 21.4 },
    ];
  (r.add(
    F({ r: 22.9, y0: a + 19.8, y1: a + 24.4, cols: 52, name: `verandaL2` }),
  ),
    r.add(
      F({ r: 21.7, y0: a + 26, y1: a + 29.6, cols: 48, name: `verandaL3` }),
    ),
    r.add(
      I({ r: 20.8, y0: a + 30.8, y1: a + 33.6, cols: 44, name: `atticL4` }),
    ));
  for (let e = 0; e < o.length; e++) {
    let t = o[e];
    (r.add(
      j({
        rEave: t.re,
        rTop: t.rt,
        y0: t.y,
        h: t.h,
        name: `roofTier${e + 1}`,
        ridges: 96,
        rows: 5,
        amp: 0.15,
        curvePow: 1.15,
        flare: 0.1,
      }),
    ),
      r.add(P({ rWall: t.wall, rEave: t.re, y0: t.y, fs: t.fs })));
  }
  (r.add(
    j({
      rEave: 21.6,
      rTop: 6.6,
      y0: a + 33.6,
      h: 11,
      name: `domeMain`,
      ridges: 144,
      rows: 12,
      amp: 0.3,
      curvePow: 0.52,
      rimFlare: 0.45,
      flare: 0.09,
    }),
  ),
    r.add(P({ rWall: 20.8, rEave: 21.6, y0: a + 33.6, fs: 0.5 })));
  let s = new e(new f(21.45, 21.45, 0.5, 96, 1, !0), i.whiteLt);
  ((s.position.y = a + 34),
    r.add(s),
    r.add(L({ y: a + 44.6, rBase: 6.6, rTop: 2.6, h: 1 })),
    r.add(_(2.5, 2.9, 0.34, i.gold, 0, a + 45.7, 0, 16)),
    r.add(_(1.8, 2.5, 0.3, i.goldLt, 0, a + 46, 0, 16)));
  let l = p(1.75, i.gold, 0, a + 47, 0, 18);
  return (
    l.scale.set(1, 1.12, 1),
    (l.castShadow = !0),
    r.add(l),
    r.add(_(0.32, 0.48, 1.35, i.goldLt, 0, a + 48.45, 0, 10)),
    r.add(p(0.28, i.gold, 0, a + 49.2, 0, 10)),
    (r.userData.tiers = o),
    r
  );
}
function z({
  x0: e,
  x1: t,
  z: n,
  y: r,
  h: i = 1.05,
  mat: a,
  matPost: o,
  spacing: s = 1.6,
}) {
  let l = new c(),
    u = t - e,
    d = Math.sign(u) || 1,
    f = Math.abs(u),
    p = Math.max(2, Math.round(f / s));
  for (let t = 0; t < p; t++) {
    let s = e + (f / p) * d * t,
      c = s + (f / p) * d * 0.5;
    (l.add(h((f / p) * 0.94, i * 0.52, 0.16, a, c, r + i * 0.4, n)),
      l.add(h(0.24, i, 0.24, o, s, r + i / 2, n)),
      l.add(h(0.32, 0.12, 0.32, o, s, r + i + 0.06, n)));
  }
  return (l.add(h(f + 0.24, 0.16, 0.3, o, (e + t) / 2, r + i, n)), l);
}
function fe({ zc: e = 28, W: t = 24, D: n = 7 } = {}) {
  let r = new c();
  r.name = `dazuGate`;
  let i = A(),
    a = e + n / 2;
  (r.add(h(t + 3.2, 1, n + 3.4, i.white, 0, 0.5, e)),
    r.add(h(t + 2.6, 0.3, n + 2.8, i.whiteLt, 0, 1.16, e)));
  for (let e = 0; e < 5; e++)
    r.add(
      h(
        t + 2 - e * 0.8,
        0.28,
        1,
        i.white,
        0,
        0.14 + (4 - e) * 0.28,
        a + 5.1 - e * 1,
      ),
    );
  let o = a - 0.6;
  for (let e of [-16.4, -5.6, 5.6, 16.4])
    (r.add(_(0.85, 0.92, 0.62, i.whiteLt, e, 1.61, o, 14)),
      r.add(_(0.66, 0.74, 11.4, i.red, e, 7.62, o, 14)),
      r.add(h(1.5, 0.3, 1.5, i.gold, e, 13.47, o)));
  for (let [e, t, n] of [
    [0, 8, 10.2],
    [-11, 7, 9.4],
    [11, 7, 9.4],
  ]) {
    (r.add(h(t, n, 0.4, i.whiteLt, e, 1.92 + n / 2, o - 0.1)),
      r.add(
        h(t - 0.5, n - 0.6, 0.5, i.redDark, e, 1.92 + (n - 0.6) / 2, o - 0.05),
      ));
    for (let n = 0; n < 7; n++)
      for (let a = 0; a < 5; a++)
        r.add(
          p(
            0.12,
            i.goldLt,
            e - (t - 1) / 2 + (a * (t - 1)) / 4,
            2.8 + n * 1.25,
            o + 0.24,
            6,
          ),
        );
  }
  (r.add(h(t + 0.8, 1.4, n + 0.9, i.red, 0, 14.02, e + 0.3)),
    r.add(h(t + 0.9, 0.9, n + 1, i.teal, 0, 15.17, e + 0.3)));
  for (let e = 0; e < 15; e++) {
    let n = -t / 2 + 0.9 + e * ((t - 1.8) / 14);
    (r.add(h(0.45, 0.5, 0.35, i.tealLt, n, 15.02, a + 0.9)),
      r.add(h(0.7, 0.18, 0.5, i.gold, n, 15.370000000000001, a + 0.9)));
  }
  let s = S({
    w: t + 1.8,
    d: n + 4.2,
    h: 2.8,
    overhang: 2,
    color: 3117168,
    curve: 0.62,
    rows: 7,
    cols: 26,
    topW: t - 6,
    topD: 3,
  });
  (s.position.set(0, 15.92, e + 0.3), r.add(s));
  for (let a of [-1, 1])
    for (let o of [-1, 1]) {
      let s = a * ((t + 1.8) / 2 + 1.8),
        c = e + 0.3 + o * ((n + 4.2) / 2 + 1.8);
      (r.add(h(1.2, 0.9, 1, i.teal, s, 16.02, c)),
        r.add(h(0.5, 0.4, 0.6, i.gold, s + a * 0.9, 16.62, c + o * 0.8)));
    }
  (r.add(h(t - 7, 2.6, n + 0.6, i.white, 0, 19.62, e + 0.2)),
    r.add(h(t - 7, 0.55, n + 0.7, i.red, 0, 18.6, e + 0.2)));
  let l = y({
    text: `重庆市人民大礼堂`,
    w: 13,
    h: 1.9,
    bg: 2437151,
    fg: 15257482,
  });
  (l.position.set(0, 19.62, e + 0.2 + (n + 0.6) / 2 + 0.14), r.add(l));
  let u = S({
    w: t - 6,
    d: n + 2,
    h: 2.3,
    overhang: 1.7,
    color: 3117168,
    curve: 0.66,
    rows: 6,
    cols: 20,
    topW: t - 17,
    topD: 1.5,
  });
  (u.position.set(0, 21.02, e + 0.2), r.add(u));
  for (let a of [-1, 1])
    for (let o of [-1, 1])
      r.add(
        h(
          0.9,
          0.7,
          0.8,
          i.teal,
          a * ((t - 6) / 2 + 1.6),
          21.12,
          e + 0.2 + o * ((n + 2) / 2 + 1.6),
        ),
      );
  return r;
}
function B({
  x: e = 0,
  y: t = 0,
  z: n = 0,
  B: r = 15,
  name: i = `dazuPavilion`,
} = {}) {
  let a = new c();
  a.name = i;
  let o = A();
  (a.add(h(r + 3, 1.4, r + 3, o.white, 0, 0.7, 0)),
    a.add(h(r + 2.2, 0.3, r + 2.2, o.whiteLt, 0, 1.55, 0)));
  let s = 7.4;
  a.add(h(r, s, r, o.white, 0, 5.4, 0));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      a.add(
        _(0.42, 0.48, s, o.red, e * (r / 2 + 0.1), 5.4, t * (r / 2 + 0.1), 10),
      );
  for (let e of [-1, 1]) {
    for (let t = 0; t < 3; t++) {
      let n = -4.6 + t * 4.6;
      (a.add(h(3.2, 5.2, 0.24, o.redDark, n, 5.7, e * (r / 2 + 0.06))),
        a.add(h(3.5, 0.28, 0.4, o.whiteLt, n, 2.75, e * (r / 2 + 0.1))));
    }
    for (let t = 0; t < 3; t++) {
      let n = -4.6 + t * 4.6;
      a.add(h(0.24, 5.2, 3.2, o.redDark, e * (r / 2 + 0.06), 5.7, n));
    }
  }
  a.add(h(r + 1.6, 0.5, r + 1.6, o.whiteLt, 0, 9.35, 0));
  for (let [e, t, n, i] of [
    [0, r / 2 + 0.7, r + 1.6, 0.2],
    [0, -(r / 2 + 0.7), r + 1.6, 0.2],
    [r / 2 + 0.7, 0, 0.2, r + 1.6],
    [-(r / 2 + 0.7), 0, 0.2, r + 1.6],
  ])
    (a.add(h(n, 0.62, i, o.white, e, 10.08, t)),
      a.add(h(n + 0.1, 0.12, i + 0.1, o.whiteLt, e, 10.459999999999999, t)));
  let l = 5.6;
  a.add(h(r - 1.6, l, r - 1.6, o.white, 0, 12.399999999999999, 0));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      a.add(
        _(
          0.36,
          0.42,
          l,
          o.red,
          e * (r / 2 - 0.7),
          12.399999999999999,
          t * (r / 2 - 0.7),
          10,
        ),
      );
  for (let e of [-1, 1])
    for (let t = 0; t < 3; t++)
      a.add(
        h(
          2.9,
          3.8,
          0.2,
          o.redDark,
          -4.1 + t * 4.1,
          12.399999999999999,
          e * (r / 2 - 0.82),
        ),
      );
  a.add(h(r - 1.2, 0.7, r - 1.2, o.teal, 0, 15.2 + 0.1, 0));
  let u = S({
    w: r + 3,
    d: r + 3,
    h: 3.2,
    overhang: 1.9,
    color: 3117168,
    curve: 0.66,
    rows: 6,
    cols: 20,
    topW: r - 9,
    topD: r - 9,
  });
  (u.position.set(0, 15.2 + 0.6, 0), a.add(u));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      a.add(
        h(
          0.9,
          0.8,
          0.8,
          o.teal,
          e * ((r + 3) / 2 + 1.6),
          15.999999999999998,
          t * ((r + 3) / 2 + 1.6),
        ),
      );
  a.add(h(r - 6.2, 2.6, r - 6.2, o.white, 0, 20.5, 0));
  for (let e of [-1, 1])
    a.add(
      h(r - 7.2, 1.6, 0.18, o.redDark, 0, 20.55, e * ((r - 6.2) / 2 + 0.06)),
    );
  let d = S({
    w: r - 5.4,
    d: r - 5.4,
    h: 2.6,
    overhang: 1.6,
    color: 3117168,
    curve: 0.7,
    rows: 4,
    cols: 14,
    topW: 2.2,
    topD: 2.2,
  });
  return (
    d.position.set(0, 22.099999999999998, 0),
    a.add(d),
    a.add(p(0.85, o.gold, 0, 25.299999999999997, 0, 12)),
    a.add(_(0.16, 0.5, 1.1, o.gold, 0, 26.1, 0, 8)),
    a.position.set(e, t, n),
    a
  );
}
function pe(e, t, n, r, i, a, o) {
  let s = new c(),
    l = (r - n) / i,
    u = 2 * Math.PI * e * (Math.abs(l) / (Math.PI * 2)) * 0.94;
  for (let r = 0; r < i; r++) {
    let i = n + l * (r + 0.5),
      c = Math.cos(i) * e,
      d = Math.sin(i) * e,
      f = h(u, 0.62, 0.16, a, c, t + 0.31, d);
    ((f.rotation.y = -(i + Math.PI / 2)), s.add(f));
    let p = h(u + 0.05, 0.14, 0.3, o, c, t + 1.02, d);
    ((p.rotation.y = -(i + Math.PI / 2)), s.add(p));
  }
  for (let r = 0; r <= i; r++) {
    let i = n + l * r,
      a = Math.cos(i) * e,
      c = Math.sin(i) * e;
    (s.add(h(0.22, 1.12, 0.22, o, a, t + 0.56, c)),
      s.add(h(0.3, 0.16, 0.3, o, a, t + 1.18, c)));
  }
  return s;
}
function V(t) {
  let n = new c();
  n.name = `dazu`;
  let r = oe(t, re);
  g(20241201);
  let i = [],
    o = w.terraceRise,
    s = w.steps,
    l = w.hallInnerDia,
    u = l / 2,
    y = w.totalWidth,
    C = w.totalDepth,
    T = (y - l) / 2,
    E = -C / 2;
  (n.add(se(420, 420, { color: 9669500, y: 0, repeat: 70, rough: 0.98 })),
    n.add(se(230, 168, { color: 13089444, y: 0.05, repeat: 44, rough: 0.94 })));
  let ie = [
    b(`stone`, { color: 11839376, roughness: 0.95, repeat: 6 }),
    b(`stone`, { color: 13813422, roughness: 0.95, repeat: 6 }),
  ];
  for (let t = 0; t < 4; t++) {
    let r = 40 + t * 20,
      i = new e(new a(r, r + 2.6, 96, 1), ie[t % 2]);
    ((i.rotation.x = -Math.PI / 2),
      (i.position.y = 0.07),
      (i.receiveShadow = !0),
      n.add(i));
  }
  (n.add(ce(-9, 9, 36, 168, 0.075, 11575433, { repeat: 8 })),
    n.add(ce(-11.2, -9, 36, 168, 0.078, 14208180, { repeat: 8 })),
    n.add(ce(9, 11.2, 36, 168, 0.078, 14208180, { repeat: 8 })),
    n.add(ce(-0.45, 0.45, 36, 168, 0.082, 9405552, { repeat: 2 })));
  let ae = b(`stone`, { color: 12102290, roughness: 0.95, repeat: 3 }),
    le = b(`stone`, { color: 10195064, roughness: 0.97, repeat: 1 });
  for (let e = 40; e <= 160; e += 12) {
    let t = h(222, 0.05, 1.5, ae, 0, 0.07, e);
    ((t.receiveShadow = !0), n.add(t));
    let r = h(222, 0.04, 0.28, le, 0, 0.085, e + 1.9);
    n.add(r);
  }
  for (let e of [-84, -62, -44, -26, 26, 44, 62, 84])
    n.add(h(0.3, 0.04, 128, le, e, 0.085, 104));
  let ue = b(`stone`, { color: 11049861, roughness: 0.95, repeat: 3 }),
    D = b(`plaster`, { color: 6124358, roughness: 0.95, repeat: 4 });
  for (let e of [-1, 1])
    (n.add(h(3.2, 0.42, 96, ue, e * 96, 0.2, 96)),
      n.add(h(2.4, 1.05, 92, D, e * 96, 0.7, 96)));
  let O = new c();
  ((O.name = `dazuHall`), O.position.set(0, o, E));
  let k = b(`stone`, { color: 12826531, roughness: 0.94, repeat: 10 }),
    j = b(`stone`, { color: 11115914, roughness: 0.95, repeat: 8 }),
    N = A(),
    P = 1.2,
    F = new e(new f(24.9, 25.35, P, 84), N.white);
  ((F.position.y = P / 2),
    (F.castShadow = !0),
    (F.receiveShadow = !0),
    O.add(F));
  let I = new e(new f(25.4, 25.8, 0.42, 84), N.stone);
  ((I.position.y = 0.21),
    (I.receiveShadow = !0),
    O.add(I),
    O.add(M(23.85, 25, P, N.whiteLt)),
    O.add(pe(24.6, P, Math.PI * 0.62, Math.PI * 2.38, 44, N.white, N.whiteLt)));
  let L = 23.35,
    V = (Math.PI * 2) / 44,
    H = new e(new f(22.9, 23, 16.7, 84), N.white);
  ((H.position.y = 9.65),
    (H.castShadow = !0),
    (H.receiveShadow = !0),
    O.add(H));
  let me = new e(new f(23.15, 23.25, 1.5, 84), N.stone);
  ((me.position.y = 2.05), (me.receiveShadow = !0), O.add(me));
  for (let t of [8.6, 15.4]) {
    let n = new e(new f(23.4, 23.4, 0.42, 84), N.whiteLt);
    ((n.position.y = t), (n.castShadow = !0), O.add(n));
  }
  let U = Math.max(1.2, 2 * L * Math.sin(V / 2) - 1.25);
  for (let e = 0; e < 44; e++) {
    let t = e * V + V * 0.5;
    if (
      Math.abs(((t - Math.PI / 2 + Math.PI * 3) % (Math.PI * 2)) - Math.PI) >=
      0.5
    ) {
      let e = Math.cos(t),
        n = Math.sin(t);
      (O.add(_(0.62, 0.7, 15.6, N.red, e * L, 9.65, n * L, 14)),
        O.add(_(0.86, 0.94, 0.62, N.whiteLt, e * L, 1.85, n * L, 14)),
        O.add(h(1.42, 0.26, 1.42, N.gold, e * L, 17.58, n * L)));
    }
    let n = e * V,
      r = Math.cos(n),
      i = Math.sin(n),
      a = h(U + 0.4, 12.4, 0.18, N.white, r * 23, 8.9, i * 23);
    ((a.rotation.y = -(n + Math.PI / 2)), O.add(a));
    let o = h(U, 12, 0.22, N.redDark, r * 22.94, 8.9, i * 22.94);
    ((o.rotation.y = -(n + Math.PI / 2)), O.add(o));
    let s = -Math.sin(n),
      c = Math.cos(n);
    for (let e of [-1, 0, 1]) {
      let t = h(
        0.11,
        11.92,
        0.26,
        N.whiteLt,
        r * 22.88 + s * ((e * U) / 3.2),
        8.9,
        i * 22.88 + c * ((e * U) / 3.2),
      );
      ((t.rotation.y = -(n + Math.PI / 2)), O.add(t));
    }
    for (let e of [-1, 1]) {
      let t = h(
        U,
        0.11,
        0.26,
        N.whiteLt,
        r * 22.88,
        8.9 + (e * 12) / 3,
        i * 22.88,
      );
      ((t.rotation.y = -(n + Math.PI / 2)), O.add(t));
    }
  }
  let he = new e(
    new f(23.650000000000002, 23.650000000000002, 0.7, 84, 1, !0),
    N.teal,
  );
  ((he.position.y = 17.15), (he.castShadow = !0), O.add(he));
  for (let e = 0; e < 44; e++) {
    let t = e * V,
      n = h(
        0.5,
        0.5,
        0.34,
        N.gold,
        Math.cos(t) * 23.67,
        17.15,
        Math.sin(t) * 23.67,
      );
    ((n.rotation.y = -t), O.add(n));
  }
  (O.add(fe({ zc: 30, W: 34, D: 9 })), O.add(R({ baseY: 0 })));
  for (let e of [-1, 1]) {
    let t = e * 13.5,
      n = 36.5;
    (O.add(h(1.8, 0.9, 1.7, N.whiteLt, t, 0.95, n)),
      O.add(h(1, 1.5, 1.3, N.stone, t, 2.1, n)),
      O.add(p(0.55, N.stone, t, 3.1, 36.6, 10)),
      i.push({ x: t, z: E + n, rx: 1.6, rz: 1.6, y: o + 0.12 }));
  }
  let W = new e(new d(y, o, C), k);
  (W.position.set(0, o / 2, E),
    (W.castShadow = !0),
    (W.receiveShadow = !0),
    (W.name = `dazuTerrace`),
    n.add(W));
  let G = (y - l) / 2;
  {
    let e = [
      { y0: 2.6, colH: 8.6, winH: 6.6 },
      { y0: 12.6, colH: 8.6, winH: 6.6 },
    ];
    for (let t of [-1, 1]) {
      let r = t * (u + G / 2);
      (n.add(h(G + 0.5, 2.6, 1.5, N.stone, r, 1.3, 1)),
        n.add(h(G + 0.9, 0.8, 2, N.white, r, 11.6, 1.2)),
        n.add(h(G + 0.9, 0.8, 2, N.white, r, 21.6, 1.2)),
        n.add(h(G, 3.6, 1.2, N.white, r, 24.2, 0.7)));
      for (let e = 0; e < 11; e++) {
        let t = r - G / 2 + 2.2 + e * ((G - 4.4) / 10);
        n.add(h(1.5, 2, 0.16, N.redDark, t, 24.2, 1.32));
      }
      n.add(h(G + 1.3, 1, 2.4, N.white, r, 26.4, 1.4));
      for (let t of e) {
        let e = t.y0 + t.colH;
        n.add(h(G, t.colH + 1.6, 1.2, N.white, r, t.y0 + t.colH / 2, 0.85));
        for (let e = 0; e < 6; e++) {
          let i = r - G / 2 + (e + 0.5) * (G / 6),
            a = G / 6 - 2.4;
          (n.add(
            h(
              a + 0.5,
              t.winH + 0.5,
              0.2,
              N.whiteLt,
              i,
              t.y0 + t.winH / 2 + 0.5,
              1.29,
            ),
          ),
            n.add(
              h(a, t.winH, 0.24, N.redDark, i, t.y0 + t.winH / 2 + 0.5, 1.38),
            ));
          for (let e of [-1, 0, 1])
            n.add(
              h(
                0.12,
                t.winH - 0.06,
                0.28,
                N.whiteLt,
                i + (e * a) / 3.4,
                t.y0 + t.winH / 2 + 0.5,
                1.46,
              ),
            );
        }
        for (let i = 0; i <= 6; i++) {
          let a = r - G / 2 + (G / 6) * i;
          (n.add(
            _(0.62, 0.72, t.colH, N.red, a, t.y0 + 0.7 + t.colH / 2, 2.3, 12),
          ),
            n.add(_(0.9, 0.98, 0.7, N.whiteLt, a, t.y0 + 0.35, 2.3, 12)),
            n.add(h(1.06, 0.34, 1.06, N.whiteLt, a, e + 0.1, 2.3)),
            n.add(h(0.62, 0.44, 0.62, N.gold, a, e + 0.42, 2.35)),
            n.add(h(1.5, 0.55, 1.5, N.teal, a, e + 0.85, 2.3)));
        }
        (n.add(h(G + 1, 0.5, 1.9, N.teal, r, e + 1.25, 1)),
          n.add(h(G + 1.6, 0.26, 2.5, N.tileDark, r, e + 1.63, 1.25)));
        for (let t = 0; t < 14; t++)
          n.add(
            h(
              0.42,
              0.2,
              0.42,
              N.gold,
              r - G / 2 + 1.6 + t * ((G - 3.2) / 13),
              e + 1.12,
              2.1,
            ),
          );
      }
      n.add(
        z({
          x0: t * u,
          x1: (y / 2) * t,
          z: 0.72,
          y: o + 0.15,
          mat: N.white,
          matPost: N.whiteLt,
          spacing: 1.8,
        }),
      );
    }
  }
  {
    let e = l,
      t = o / s,
      r = 0.28,
      a = 1.6,
      c = [43, 42, 43],
      u = s * r + (c.length - 1) * a,
      d = u,
      f = 0;
    for (let i = 0; i < c.length; i++) {
      for (let a = 0; a < c[i]; a++) {
        ((f += t), (d -= r));
        let i = h(e, f, 0.31000000000000005, j, 0, Math.max(f / 2, 0.02), d);
        ((i.receiveShadow = !0), n.add(i));
      }
      if (i < c.length - 1) {
        d -= a;
        let t = h(e + 1.4, f, a, k, 0, f / 2, d + a / 2);
        ((t.receiveShadow = !0), n.add(t));
      }
    }
    let m = b(`stone`, { color: 13616820, roughness: 0.9, repeat: 2 }),
      g = b(`stone`, { color: 15656660, roughness: 0.88, repeat: 1 }),
      _ = [
        { px: -(e / 2 + 0.75), w: 0.9, h: 1.15, every: 4, big: !0 },
        { px: e / 2 + 0.75, w: 0.9, h: 1.15, every: 4, big: !0 },
        { px: -e / 6, w: 0.55, h: 0.92, every: 6, big: !1 },
        { px: e / 6, w: 0.55, h: 0.92, every: 6, big: !1 },
      ];
    for (let e of _) {
      for (let i = 0; i < s; i++) {
        let o = (i + 1) * t,
          s =
            u - (i + 1) * r - (i >= c[0] ? a : 0) - (i >= c[0] + c[1] ? a : 0);
        (n.add(h(e.w, e.h, 0.4, m, e.px, o + e.h * 0.5, s)),
          i % e.every === 0 &&
            n.add(
              h(0.32, e.h + 0.3, 0.34, g, e.px, o + e.h * 0.5, s + r * 0.5),
            ));
      }
      if (e.big)
        for (let [t, r] of [
          [u + 0.55, 0.9],
          [0.35, o + 0.55],
        ])
          (n.add(h(1.5, 1.9, 1.5, m, e.px, r + 0.95, t)),
            n.add(h(1, 1.2, 1, g, e.px, r + 2.5, t)),
            n.add(p(0.62, g, e.px, r + 3.35, t, 10)));
    }
    i.push({ x: 0, z: u * 0.5, rx: e * 0.55, rz: u * 0.5, y: 0.12 });
  }
  n.add(O);
  let ge = b(`stone`, { color: 13616302, roughness: 0.92 }),
    K = [
      m.lantern,
      b(`plaster`, { color: 14925914, roughness: 0.9 }),
      b(`plaster`, { color: 14185308, roughness: 0.9 }),
    ],
    q = E + 40;
  for (let e of [-16, 16]) {
    (n.add(h(6.4, 0.6, 3, ge, e, o + 0.3, q)),
      n.add(h(5.9, 0.55, 2.5, D, e, o + 0.62, q)));
    for (let t = 0; t < 9; t++)
      n.add(
        p(
          0.17,
          K[t % 3],
          e - 2.2 + (t % 5) * 1.1,
          o + 1,
          q - 0.7 + Math.floor(t / 5) * 0.9,
          6,
        ),
      );
    i.push({ x: e, z: q, rx: 3.6, rz: 1.9, y: o + 0.1 });
  }
  for (let e of [-20, 20]) {
    let t = v({ x: e, z: q + 9, h: 5.2 });
    ((t.position.y = o), n.add(t));
  }
  function J(e) {
    let t = new c(),
      n = T,
      r = C,
      a = e * (u + n / 2),
      s = E,
      l = o,
      d = s + r / 2,
      f = s - r / 2,
      p = 11.4;
    (t.add(h(n + 1.6, 1.3, r + 1.6, N.stone, a, l + 0.65, s)),
      t.add(h(n + 1, 0.4, r + 1, N.whiteLt, a, l + 1.45, s)),
      t.add(h(n, p, 34, N.white, a, l + 1.6 + p / 2, d - 17)),
      t.add(h(n, 10, r - 34, N.white, a, l + 1.6 + 5, f + (r - 34) / 2)));
    let m = b(`glass`, {
      color: 5461066,
      roughness: 0.35,
      metalness: 0.15,
      repeat: 1,
    });
    for (let r = 0; r < 2; r++) {
      let i = l + 3.2 + r * 4.6;
      for (let r = 0; r < 6; r++) {
        let o = f + 8 + r * 7.6;
        t.add(h(0.2, 2.4, 2.6, m, a + e * (n / 2 + 0.05), i, o));
      }
      for (let e = 0; e < 8; e++) {
        let r = a - n / 2 + 4.6 + e * ((n - 9.2) / 7);
        t.add(h(2.6, 2.4, 0.2, m, r, i, f - 0.06));
      }
    }
    let g = d + 1,
      v = (e, r, i) => {
        for (let i = 0; i <= 8; i++) {
          let o = a - n / 2 + 1.9 + i * ((n - 3.8) / 8);
          (t.add(_(0.5, 0.58, r, N.red, o, e + 0.5 + r / 2, g, 10)),
            t.add(_(0.72, 0.78, 0.5, N.whiteLt, o, e + 0.25, g, 10)),
            t.add(h(1.06, 0.3, 1.06, N.whiteLt, o, e + r + 0.45, g)),
            t.add(h(0.58, 0.36, 0.58, N.gold, o, e + r + 0.8, g)));
        }
        for (let r = 0; r < 8; r++) {
          let o = a - n / 2 + 1.9 + (r + 0.5) * ((n - 3.8) / 8),
            s = (n - 3.8) / 8 - 1.6;
          (t.add(
            h(s + 0.5, i + 0.4, 0.18, N.whiteLt, o, e + 1 + i / 2, d + 0.12),
          ),
            t.add(h(s, i, 0.22, N.redDark, o, e + 1 + i / 2, d + 0.22)));
          for (let n of [-1, 0, 1])
            t.add(
              h(
                0.1,
                i - 0.05,
                0.26,
                N.whiteLt,
                o + (n * s) / 3.2,
                e + 1 + i / 2,
                d + 0.3,
              ),
            );
        }
      };
    (v(l + 1.6, 5.4, 3.8),
      t.add(h(n + 1.2, 0.42, 1.7, N.teal, a, l + 7.15, d + 0.6)),
      t.add(h(n + 1.8, 0.24, 2.4, N.tileDark, a, l + 7.48, d + 0.85)),
      t.add(h(n + 1.4, 0.7, 2.2, N.white, a, l + 7.95, d + 0.85)),
      v(l + 8.3, 4.6, 3.2),
      t.add(h(n + 1.2, 0.42, 1.7, N.teal, a, l + 13.05, d + 0.6)),
      t.add(h(n + 1.8, 0.24, 2.4, N.tileDark, a, l + 13.38, d + 0.85)),
      t.add(h(n + 1.6, 0.85, 2.4, N.white, a, l + 13.95, d + 0.85)));
    let y = S({
      w: n + 2.4,
      d: 36.6,
      h: 6.2,
      overhang: 1.8,
      color: 3117168,
      rows: 7,
      cols: 34,
      topW: n - 16,
      topD: 2.6,
      curve: 0.5,
    });
    (y.position.set(a, l + 14.4, d - 17), t.add(y));
    let x = l + 14.4 + 6.2;
    t.add(h(n - 16, 0.6, 0.9, N.tileEdge, a, x + 0.3, d - 17));
    for (let e of [a - (n - 16) / 2, a + (n - 16) / 2])
      t.add(h(1.1, 1.3, 1.6, N.tileEdge, e, x + 0.65, d - 17));
    let ee = S({
      w: n + 1.8,
      d: r - 34 + 2,
      h: 4.2,
      overhang: 1.4,
      color: 3117168,
      rows: 5,
      cols: 26,
      topW: n - 22,
      topD: 2,
      curve: 0.5,
    });
    return (
      ee.position.set(a, l + 11.9, f + (r - 34) / 2),
      t.add(ee),
      t.add(
        B({ x: e * (u + 9.5), y: o, z: d - 9.6, B: 13, name: `dazuPavilion` }),
      ),
      t.add(
        B({
          x: a + e * (n / 2 - 5.2),
          y: o,
          z: d - 9.6,
          B: 11,
          name: `dazuPavilionEnd`,
        }),
      ),
      i.push({ x: a, z: s, rx: n / 2 + 2, rz: r / 2 + 2, y: o + 0.1 }),
      t
    );
  }
  (n.add(J(-1)), n.add(J(1)));
  for (let [e, t] of [
    [-38, 8],
    [-38, 26],
    [-38, 44],
    [-62, 0],
    [-62, 20],
    [-62, 40],
    [38, 10],
    [38, 30],
    [62, 0],
    [62, 22],
    [-20, 52],
    [22, 50],
    [-80, 34],
    [80, 30],
  ])
    (n.add(v({ x: e, z: t, h: 8.5 })),
      i.push({ x: e, z: t, rx: 1, rz: 1, y: 0.1 }));
  let _e = b(`stone`, { color: 14208440, roughness: 0.5, metalness: 0.3 }),
    ve = b(`plaster`, { color: 12597547, roughness: 0.85 });
  for (let e = 0; e < 5; e++) {
    let t = -46 + e * 8;
    n.add(_(0.14, 0.2, 12.5, _e, t, 6.25, 47, 8));
    let r = h(3.6, 2.3, 0.1, ve, t + 1.85, 11.1, 47.12);
    ((r.rotation.y = 0.42),
      n.add(r),
      i.push({ x: t, z: 47, rx: 0.7, rz: 0.7, y: 0.1 }));
  }
  n.add(_(0.2, 0.3, 18, _e, -4, 9, 62, 10));
  let Y = h(4.8, 3, 0.12, ve, -1.6, 16.2, 62.1);
  ((Y.rotation.y = 0.42),
    n.add(Y),
    i.push({ x: -4, z: 62, rx: 1, rz: 1, y: 0.1 }));
  let ye = b(`stone`, { color: 11773325, roughness: 0.95 }),
    X = [
      [-48, 4],
      [-48, 20],
      [-48, 36],
      [-65, 8],
      [-66, 24],
      [-66, 40],
      [-26, 50],
      [26, 52],
      [-82, 48],
      [84, 44],
      [-30, 6],
      [30, 8],
      [-66, 60],
      [66, 58],
      [-78, 66],
      [78, 62],
    ],
    Z = 0;
  for (let [e, t] of X) {
    (n.add(h(4.2, 0.5, 4.2, ye, e, 0.25, t)),
      n.add(h(3.4, 0.2, 3.4, D, e, 0.58, t)));
    let r = 8 + ((Z * 7) % 5);
    (n.add(
      ne({ x: e, z: t, h: r, s: 0.95 + ((Z * 3) % 4) * 0.06, seed: Z + 3 }),
    ),
      i.push({ x: e, z: t, rx: r * 0.32, rz: r * 0.32, y: 0.1 }),
      Z++);
  }
  for (let [e, t, r] of [
    [-22, 40, 7],
    [22, 40, 7],
    [-18, 56, 6],
    [18, 58, 6],
  ]) {
    (n.add(h(r, 0.7, 4.2, ge, e, 0.35, t)),
      n.add(h(r - 0.6, 0.6, 3.6, D, e, 0.75, t)));
    for (let i = 0; i < 10; i++)
      n.add(
        p(
          0.18,
          K[i % 3],
          e - r / 2 + 0.7 + (i % 5) * 1.3,
          1.12,
          t - 1.1 + Math.floor(i / 5) * 1.5,
          6,
        ),
      );
    i.push({ x: e, z: t, rx: r * 0.62, rz: 2.4, y: 0.1 });
  }
  for (let [e, t] of [
    [-13, 45],
    [13, 45],
    [-30, 56],
    [30, 58],
  ])
    (n.add(v({ x: e, z: t, h: 7.2 })),
      i.push({ x: e, z: t, rx: 0.9, rz: 0.9, y: 0.1 }));
  for (let [e, t, r] of [
    [-24, 46, 6],
    [24, 47, 6],
    [-9, 62, 7],
    [10, 62, 7],
  ]) {
    (n.add(h(r, 0.55, 3.2, ge, e, 0.28, t)),
      n.add(h(r - 0.5, 0.5, 2.7, D, e, 0.62, t)));
    for (let i = 0; i < 8; i++)
      n.add(
        p(
          0.16,
          K[i % 3],
          e - r / 2 + 0.8 + (i % 4) * 1.4,
          0.95,
          t - 0.6 + Math.floor(i / 4) * 1.2,
          6,
        ),
      );
    i.push({ x: e, z: t, rx: r * 0.55, rz: 1.9, y: 0.1 });
  }
  let be = b(`wood`, { color: 9068348, roughness: 0.85 });
  for (let [e, t, r] of [
    [-42, 12, 0],
    [-42, 28, 0],
    [-60, 16, Math.PI / 2],
    [-26, 46, 0],
    [26, 48, Math.PI],
  ]) {
    let i = new c();
    (i.add(h(2.8, 0.14, 0.6, be, 0, 0.46, 0)),
      i.add(h(2.8, 0.5, 0.12, be, 0, 0.78, -0.28)));
    for (let e of [-1, 1])
      i.add(h(0.12, 0.44, 0.55, m.stoneDark, e * 1.2, 0.22, 0));
    (i.position.set(e, 0, t), (i.rotation.y = r), n.add(i));
  }
  for (let [e, t, r] of [
    [-30, 34, 0.5],
    [30, 36, -0.5],
  ]) {
    let i = new c();
    (i.add(h(2.4, 0.16, 0.6, m.stoneDark, 0, 0.08, 0)),
      i.add(
        h(
          2,
          1.35,
          0.12,
          b(`plaster`, { color: 4016706, roughness: 0.85 }),
          0,
          1,
          0,
        ),
      ),
      i.add(
        h(
          1.7,
          0.9,
          0.06,
          b(`plaster`, { color: 14209728, roughness: 0.9 }),
          0,
          1.05,
          0.06,
        ),
      ),
      i.position.set(e, 0, t),
      (i.rotation.y = r),
      n.add(i));
  }
  (n.add(
    h(
      14,
      2.7,
      0.35,
      b(`plaster`, { color: 4150088, roughness: 0.9 }),
      -30,
      1.35,
      50,
    ),
  ),
    n.add(h(14.4, 0.28, 1.2, m.stoneDark, -30, 2.78, 50)));
  for (let e = 0; e < 6; e++)
    n.add(
      h(
        1.9,
        1.7,
        0.08,
        b(`plaster`, {
          color: [15130568, 14273970, 15260864][e % 3],
          roughness: 0.92,
        }),
        -35.5 + e * 2.2,
        1.45,
        49.79,
      ),
    );
  for (let e of [-1, 1])
    n.add(h(0.3, 0.5, 0.6, m.stoneDark, -30 + e * 6.4, 0.25, 50));
  i.push({ x: -30, z: 50, rx: 7.6, rz: 1.4, y: 0.1 });
  for (let e = 0; e < 22; e++) {
    let t = (e / 22) * Math.PI * 2 + 0.11,
      r = 132 + ((e * 13) % 40),
      i = Math.cos(t) * r,
      a = Math.sin(t) * r;
    (a > 40 && Math.abs(i) < 50) ||
      n.add(ne({ x: i, z: a, h: 11 + ((e * 5) % 7), s: 1.1, seed: e + 30 }));
  }
  let xe = te(r, { radiusMeters: 200, y: 0.02 });
  n.add(xe.group);
  let Se = x(r, { radiusMeters: 200 }).buildings.filter((e) => {
    let t = Math.hypot(e.cx, e.cz),
      n = Math.abs(e.cx) < 92 && e.cz > E - C / 2 - 10 && e.cz < 20;
    return t > 86 && t < 210 && !n;
  });
  n.add(ee(Se, { style: `modern`, detail: `near`, heightScale: 1 }));
  let Ce = de(i);
  return (
    Ce && n.add(Ce),
    (n.userData = {
      name: `重庆人民大礼堂`,
      radius: 200,
      people: 0,
      osmBuildings: Se.length,
      note: `圆厅内径 46.33 / 本体高 52.9 / 官方总高 65（含宝顶）/ 27m 台地 + 128 级三段石阶（广场视角 79.9）/ 平面 156.7×112.3 / 单侧翼楼 55.19（4 层柱廊）/ 宝顶钛金 + 孔雀绿琉璃`,
    }),
    n
  );
}
function H(t) {
  let i = new c();
  i.name = `baixiang`;
  let a = oe(t, E);
  g(5152024);
  let l = [];
  function u(e, t) {
    let n = ie((6 - t) / 48, 0, 1),
      r = ie((e - 74) / 20, 0, 1) * ie((10 - t) / 10, 0, 1),
      i = ie(Math.max(n, r), 0, 1);
    return T.siteDrop * i ** 1.05;
  }
  function d(e) {
    return u(0, e);
  }
  let f = [],
    v = [],
    C = [];
  for (let e = 0; e <= 58; e++)
    for (let t = 0; t <= 56; t++) {
      let n = -200 + (400 * t) / 56,
        r = -210 + (420 * e) / 58;
      (f.push(n, u(n, r), r), C.push(t / 56, e / 58));
    }
  for (let e = 0; e < 58; e++)
    for (let t = 0; t < 56; t++) {
      let n = e * 57 + t,
        r = n + 1,
        i = n + 56 + 1,
        a = i + 1;
      v.push(n, i, r, r, i, a);
    }
  let w = new s();
  (w.setAttribute(`position`, new n(f, 3)),
    w.setAttribute(`uv`, new n(C, 2)),
    w.setIndex(v),
    w.computeVertexNormals());
  let re = new e(
    w,
    b(`stone`, { color: 9537658, roughness: 0.98, repeat: 48 }),
  );
  ((re.receiveShadow = !0), (re.name = `slope`), i.add(re));
  let se = b(`plaster`, { color: 7175512, roughness: 0.98, repeat: 12 });
  for (let e = 0; e < 2; e++)
    for (let t = 0; t < 6; t++) {
      let n = e ? 110 : -110,
        r = (e ? 60 : -60) + (t - 2.5) * 12,
        a = h(140, 0.16, 12.4, se, n, u(n, r) + 0.08, r);
      ((a.receiveShadow = !0), i.add(a));
    }
  {
    let e = b(`stone`, { color: 10326656, roughness: 0.96, repeat: 8 }),
      t = b(`plaster`, { color: 6190408, roughness: 0.95, repeat: 4 });
    for (let n = 0; n < 4; n++) {
      let r = 4 - n * 12,
        a = u(0, r - 11);
      (i.add(h(150 + n * 22, 1.4, 1.6, e, 0, a + 0.55, r - 11)),
        i.add(h(150 + n * 22, 1.1, 1.2, t, 0, a + 1.7, r - 11.6)));
    }
  }
  (i.add(le(-105, 105, 20.5, 31.5, d, 0.04, 7038560, 10)),
    i.add(le(-105, 105, 13.5, 20.5, d, 0.06, 12102549, 8)),
    i.add(le(-105, 105, 31.5, 38, d, 0.06, 11773583, 8)));
  let ue = b(`stone`, { color: 13616044, roughness: 0.92, repeat: 4 });
  for (let e of [20.5, 31.5]) {
    let t = h(210, 0.22, 0.5, ue, 0, d(e) + 0.13, e);
    i.add(t);
  }
  b(`plaster`, { color: 15130572, roughness: 0.9 });
  for (let e = -100; e <= 100; e += 7) {
    let t = ce(e, e + 3.2, 25.7, 26.2, d(26) + 0.075, 15130572, { repeat: 1 });
    i.add(t);
  }
  for (let e = 0; e < 9; e++)
    i.add(
      ce(-8 + e * 2, -7.1 + e * 2, 21, 31, d(26) + 0.076, 15130572, {
        repeat: 1,
      }),
    );
  let D = [14209992, 9083558, 12872530, 6254435, 14733230, 8094344];
  function O(e, t, n, r) {
    let i = new c(),
      a = b(`plaster`, {
        color: D[r % D.length],
        roughness: 0.5,
        metalness: 0.12,
      }),
      o = d(t);
    (i.add(h(4.4, 0.9, 1.9, a, 0, 0.55, 0)),
      i.add(
        h(
          2.4,
          0.75,
          1.75,
          b(`plaster`, { color: 13226710, roughness: 0.35 }),
          -0.15,
          1.3,
          0,
        ),
      ));
    for (let e of [-1, 1])
      for (let t of [-1, 1]) {
        let n = _(0.34, 0.34, 0.22, m.black, e * 1.5, 0.34, t * 0.95, 8);
        ((n.rotation.x = Math.PI / 2), i.add(n));
      }
    return (i.position.set(e, o, t), (i.rotation.y = n), i);
  }
  for (let e = 0; e < 7; e++) {
    let t = -88 + e * 26 + (e % 2) * 4;
    (i.add(O(t, 23.2, Math.PI / 2 + 0.03, e)),
      l.push({ x: t, z: 23.2, rx: 2.5, rz: 1.3, y: d(23.2) + 0.11 }));
  }
  let k = new e(
    new r(520, 190),
    b(`water`, {
      color: 5204834,
      roughness: 0.4,
      transparent: !0,
      opacity: 0.92,
    }),
  );
  ((k.rotation.x = -Math.PI / 2),
    k.position.set(0, -3.4, 172),
    (k.receiveShadow = !0),
    (k.name = `yangtze`),
    i.add(k));
  let A = b(`stone`, { color: 10129277, roughness: 0.95, repeat: 20 });
  i.add(h(460, 7.2, 5, A, 0, 0, 74));
  for (let e = 0; e < 36; e++)
    i.add(_(0.08, 0.1, 1.1, m.stoneDark, -224 + e * 12.8, d(72) + 0.55, 72, 6));
  i.add(h(452, 0.12, 0.12, m.stoneDark, 0, d(72) + 1.15, 72));
  let j = T.totalLen,
    M = T.depth,
    N = T.floors,
    P = T.totalH / T.floors,
    F = 0 + T.totalH,
    I = N * P,
    L = b(`plaster`, { color: 13486270, roughness: 0.9, repeat: 26 }),
    R = b(`plaster`, { color: 14275786, roughness: 0.9, repeat: 26 }),
    z = b(`stone`, { color: 11972772, roughness: 0.9, repeat: 8 }),
    fe = b(`plaster`, { color: 4144956, roughness: 0.8, repeat: 2 }),
    B = b(`plaster`, { color: 15065818, roughness: 0.9, repeat: 6 }),
    pe = m.winCream,
    V = b(`glass`, {
      color: 6052436,
      roughness: 0.35,
      metalness: 0.15,
      repeat: 1,
    }),
    H = b(`glass`, {
      color: 14198882,
      roughness: 0.3,
      metalness: 0.05,
      repeat: 1,
    }),
    me = b(`plaster`, { color: 9274736, roughness: 0.95 }),
    U = b(`stone`, { color: 11774100, roughness: 0.92, repeat: 4 }),
    he = b(`stone`, { color: 9339761, roughness: 0.9 }),
    W = [14248538, 15258528, 10469592, 15790310, 13228186, 14722232],
    G = b(`plaster`, { color: 12104358, roughness: 0.92, repeat: 12 });
  function ge() {
    return b(`stone`, { color: 10260864, roughness: 0.95, repeat: 3 });
  }
  let K = new c();
  K.name = `baixiangTower`;
  let q = T.units,
    J = (j - 2 * (q - 1)) / q,
    _e = [],
    ve = [];
  for (let e = 0; e < q; e++)
    (_e.push(-j / 2 + J / 2 + e * (J + 2)),
      ve.push(0 + (e % 2 == 0 ? -1.1 : 1.1)));
  for (let e = 0; e < q; e++) {
    let t = _e[e],
      n = ve[e],
      r = n + M / 2,
      i = n - M / 2,
      a = e === 0 || e === q - 1;
    (K.add(h(J, I, M, L, t, 0 + I / 2, n)),
      K.add(h(J + 0.4, 1.1, M + 0.4, ge(), t, 0.55, n)));
    for (let e of [-1, 1])
      (K.add(h(0.42, I, 0.34, R, t + e * (J / 2 + 0.15), 0 + I / 2, r + 0.1)),
        K.add(h(0.42, I, 0.34, R, t + e * (J / 2 + 0.15), 0 + I / 2, i - 0.1)));
    let o = (J - 4.4) / 2;
    for (let n = 0; n < N; n++) {
      let a = 0 + n * P,
        s = a + P * 0.55;
      for (let i of [-1, 1]) {
        let c = t + i * (o / 2 + 0.9),
          l = (n * 7 + e * 5 + +(i > 0)) % 13,
          u = l === 0 ? H : l < 4 ? V : pe;
        (K.add(h(2.9, 1.95, 0.14, fe, c, s, r + 0.07)),
          K.add(h(2.5, 1.65, 0.2, u, c, s, r + 0.1)),
          K.add(h(2.4, 0.22, 0.34, z, c, s - 1.02, r + 0.12)),
          K.add(h(o + 1.2, 0.16, 1.15, me, c, a + 0.1, r + 0.58)),
          K.add(h(o + 1.2, 0.92, 0.1, B, c, a + 0.64, r + 1.1)),
          K.add(h(o + 1.2, 0.1, 0.16, B, c, a + 1.14, r + 1.1)));
      }
      for (let r of [-1, 1]) {
        let a = t + r * (o / 2 + 0.9),
          c = (n * 5 + e * 3 + (r > 0 ? 2 : 0)) % 11,
          l = c === 0 ? H : c < 3 ? V : pe;
        (K.add(h(2.9, 1.95, 0.14, fe, a, s, i - 0.07)),
          K.add(h(2.5, 1.65, 0.2, l, a, s, i - 0.1)));
      }
      K.add(h(J - 0.6, 0.1, 0.18, me, t, a + P - 0.06, r + 0.09));
    }
    if (a) {
      let r = e === 0 ? -1 : 1;
      for (let i = 0; i < N; i += 2)
        for (let a of [-4.6, 0, 4.6])
          (K.add(
            h(
              0.14,
              1.75,
              2.3,
              fe,
              t + r * (J / 2 + 0.07),
              0 + i * P + P * 0.55,
              n + a,
            ),
          ),
            K.add(
              h(
                0.2,
                1.5,
                2,
                (i + e) % 6 == 0 ? H : pe,
                t + r * (J / 2 + 0.1),
                0 + i * P + P * 0.55,
                n + a,
              ),
            ));
      K.add(h(0.9, 0.5, M + 0.4, z, t + r * (J / 2 + 0.2), F + 0.25, n));
    }
    (K.add(h(3.4, I, 0.6, G, t, 0 + I / 2, r + 0.3)),
      K.add(h(3.8, I, 0.12, R, t, 0 + I / 2, r + 0.58)));
    for (let e = 0; e < N; e++) {
      let n = 0 + e * P;
      K.add(h(2, 0.85, 0.14, e % 5 == 0 ? H : V, t, n + P * 0.62, r + 0.63));
    }
  }
  for (let e = 0; e < q - 1; e++) {
    let t = _e[e] + J / 2 + 1;
    for (let e of [3, 7, 11, 15, 19]) {
      let n = 0 + e * P;
      (K.add(h(3.1, 0.2, 3.6, me, t, n, 0)),
        K.add(h(3.1, 0.95, 0.1, B, t, n + 0.56, 1.8)),
        K.add(h(3.1, 0.95, 0.1, B, t, n + 0.56, -1.8)),
        K.add(h(3.1, 0.16, 3.8, z, t, n + 3.1, 0)));
    }
  }
  let Y = 1.05,
    ye = b(`stone`, { color: 13221286, roughness: 0.9, repeat: 6 }),
    X = M + 2.4;
  (K.add(h(j + 1, Y, 0.36, z, 0, F + Y / 2, 0 + X / 2 - 0.18)),
    K.add(h(j + 1, Y, 0.36, z, 0, F + Y / 2, 0 - X / 2 + 0.18)),
    K.add(h(0.36, Y, X, z, 0 + j / 2 + 0.32, F + Y / 2, 0)),
    K.add(h(0.36, Y, X, z, 0 - j / 2 - 0.32, F + Y / 2, 0)),
    K.add(h(j + 1.4, 0.16, 0.62, ye, 0, F + Y + 0.08, 0 + X / 2 - 0.18)),
    K.add(h(j + 1.4, 0.16, 0.62, ye, 0, F + Y + 0.08, 0 - X / 2 + 0.18)),
    K.add(h(0.62, 0.16, X + 0.9, ye, 0 + j / 2 + 0.32, F + Y + 0.08, 0)),
    K.add(h(0.62, 0.16, X + 0.9, ye, 0 - j / 2 - 0.32, F + Y + 0.08, 0)),
    K.add(
      h(
        j - 0.6,
        0.16,
        X - 0.6,
        b(`stone`, { color: 9406328, roughness: 0.96, repeat: 10 }),
        0,
        F + 0.08,
        0,
      ),
    ));
  for (let e = 0; e < q; e++) {
    let t = _e[e],
      n = ve[e] + M / 2 - 1.4;
    (K.add(h(7, 2.4, 5.6, R, t, F + 1.2, n)),
      K.add(h(7.3, 0.24, 5.9, z, t, F + 2.52, n)),
      K.add(
        h(
          2.8,
          1.9,
          0.16,
          b(`wood`, { color: 7293744, roughness: 0.85 }),
          t,
          F + 0.95,
          n + 2.86,
        ),
      ),
      K.add(
        h(
          7.3,
          0.18,
          5.9,
          b(`stone`, { color: 10130828, roughness: 0.95, repeat: 6 }),
          t,
          F + 2.58,
          n,
        ),
      ));
    for (let e of [-1, 1])
      K.add(h(0.14, 0.9, 1.5, V, t + e * 3.56, F + 1.75, n));
  }
  let Z = b(`metal`, { color: 12170924, roughness: 0.5, metalness: 0.35 });
  for (let e of [-2.5, 2.5]) {
    (K.add(_(1.5, 1.5, 2.5, Z, 62, F + 2.4, 0 + e, 12)),
      K.add(_(1.57, 1.57, 0.18, Z, 62, F + 3.72, 0 + e, 12)));
    for (let t of [-1, 1])
      for (let n of [-1, 1])
        K.add(_(0.1, 0.1, 1.2, Z, 62 + t * 1, F + 0.7, 0 + e + n * 1, 5));
  }
  for (let e = 0; e < 4; e++) {
    let t = -50 + e * 30;
    for (let e of [-1, 1])
      for (let n of [-1, 1])
        K.add(_(0.07, 0.09, 2.1, Z, t + e * 2.6, F + 1.05, 0.4 + n * 4.8, 5));
    for (let e of [1.95, 1.45]) {
      let n = _(0.05, 0.05, 10.2, Z, t, F + e, 0.4, 5);
      ((n.rotation.x = Math.PI / 2), K.add(n));
    }
    for (let n = 0; n < 3; n++)
      K.add(
        h(
          1.1,
          0.82,
          0.06,
          b(`plaster`, { color: W[(e + n) % W.length], roughness: 0.92 }),
          t - 3 + n * 2.1,
          F + 1.35,
          0.4,
        ),
      );
  }
  function be(e, t, n, r, i = 1) {
    let a = new c();
    (a.add(
      h(
        4.6,
        3.4,
        0.45,
        b(`stone`, { color: 9076589, roughness: 0.9 }),
        e,
        t + 1.7,
        n,
      ),
    ),
      a.add(
        h(
          3.4,
          2.9,
          0.55,
          b(`wood`, { color: 7293744, roughness: 0.85 }),
          e,
          t + 1.45,
          n + i * 0.1,
        ),
      ),
      a.add(h(6.4, 0.28, 3.2, z, e, t + 3.7, n + i * 1.3)));
    for (let r of [-1, 1])
      a.add(
        _(0.12, 0.14, 3.6, m.stoneDark, e + r * 2.9, t + 1.8, n + i * 2.8, 6),
      );
    (a.add(p(0.3, m.lantern, e - 1.6, t + 3.2, n + i * 1.9, 8)),
      a.add(p(0.3, m.lantern, e + 1.6, t + 3.2, n + i * 1.9, 8)));
    let o = y({ text: r, w: 2.6, h: 0.8, bg: 3490364, fg: 15130052 });
    return (o.position.set(e, t + 4.3, n + i * 1.5), a.add(o), a);
  }
  function xe(e, t, n, r) {
    let i = new c();
    (i.position.set(e, t, n),
      (i.rotation.y = Math.PI / 2),
      i.add(
        h(
          4.6,
          3.4,
          0.45,
          b(`stone`, { color: 9076589, roughness: 0.9 }),
          0,
          1.7,
          0,
        ),
      ),
      i.add(
        h(
          3.4,
          2.9,
          0.55,
          b(`wood`, { color: 7293744, roughness: 0.85 }),
          0,
          1.45,
          0.1,
        ),
      ),
      i.add(h(6.4, 0.28, 3.2, z, 0, 3.7, 1.15)));
    for (let e of [-1, 1])
      i.add(_(0.12, 0.14, 3.4, m.stoneDark, e * 2.9, 1.7, 2.5, 6));
    (i.add(p(0.3, m.lantern, -1.6, 3.2, 1.8, 8)),
      i.add(p(0.3, m.lantern, 1.6, 3.2, 1.8, 8)));
    let a = y({ text: r, w: 2.6, h: 0.8, bg: 3490364, fg: 15130052 });
    return (a.position.set(0, 4.3, 1.4), i.add(a), i);
  }
  function Se(e, t, n, r, i = 1) {
    K.add(
      h(
        1.6,
        3.6,
        0.16,
        b(`metal`, { color: 3687228, roughness: 0.65, metalness: 0.2 }),
        e,
        t + 2.7,
        n,
      ),
    );
    let a = y({ text: r, w: 1.34, h: 1, bg: 15787720, fg: 3095092 });
    (a.position.set(e, t + 3.75, n + i * 0.1),
      i < 0 && (a.rotation.y = Math.PI),
      K.add(a));
    for (let r = 0; r < 3; r++)
      K.add(
        h(
          1.1,
          0.22,
          0.06,
          r === 1 ? m.gold : b(`plaster`, { color: 15130052, roughness: 0.9 }),
          e,
          t + 2.85 - r * 0.45,
          n + i * 0.1,
        ),
      );
  }
  let Ce = 0.04,
    Q = 0 + (T.exits[1] - 1) * P,
    $ = 0 + (T.exits[2] - 1) * P;
  (K.add(be(0, Ce, M / 2 + 0.3, `长滨路 · 1F`)),
    K.add(h(18, 0.34, 7.2, z, 0, 0.21000000000000002, M / 2 + 3.6)),
    Se(-5.4, Ce, M / 2 + 0.5, `1F`),
    K.add(h(18, 0.5, 32, z, 79, Q - 0.25, -10)),
    K.add(
      h(
        17.6,
        0.14,
        31.6,
        b(`stone`, { color: 8156780, roughness: 0.96, repeat: 14 }),
        79,
        Q + 0.07,
        -10,
      ),
    ));
  for (let e of [-1, 1])
    K.add(h(18, 1, 0.12, B, 79, Q + 0.5, -10 + (e * 32) / 2));
  K.add(h(0.12, 1, 32, B, 88, Q + 0.5, -10));
  for (let e = 0; e <= 5; e++) {
    let t = 70 + (18 * e) / 5;
    for (let e of [-1, 1]) {
      let n = -10 + e * 14.8,
        r = u(t, n),
        i = Math.max(0.8, Q - 0.5 - r);
      K.add(_(0.55, 0.65, i, ge(), t, r + i / 2, n, 8));
    }
  }
  for (let e = 0; e < 5; e++) {
    let t = 75 + e * 5.6;
    K.add(
      h(
        0.14,
        0.02,
        7,
        b(`plaster`, { color: 15262412, roughness: 0.9 }),
        t - 2.8,
        Q + 0.15,
        -5.5,
      ),
    );
  }
  for (let e = 0; e < 2; e++) {
    let t = 78 + e * 6;
    K.add(O(t, -5.2, Math.PI / 2, e + 1));
  }
  (K.add(xe(j / 2 + 0.35, Q, -4.4, `白象街 · 10F`)),
    K.add(h(70 - j / 2, 2.9, 3.4, R, (j / 2 + 70) / 2, Q + 1.45, -4.4)));
  for (let e of [-1, 1])
    K.add(
      h(70 - j / 2, 1.1, 0.1, B, (j / 2 + 70) / 2, Q + 1.35, -4.4 + e * 1.7),
    );
  (K.add(h(70 - j / 2, 0.2, 3.6, z, (j / 2 + 70) / 2, Q + 2.95, -4.4)),
    Se(j / 2 + 0.5, Q, -1.2, `10F`, 1));
  {
    (K.add(h(42, 0.6, 30, z, 91, $ - 0.3, -29)),
      K.add(
        h(
          41.6,
          0.14,
          29.6,
          b(`stone`, { color: 8353901, roughness: 0.96, repeat: 14 }),
          91,
          $ + 0.07,
          -29,
        ),
      ),
      K.add(
        h(
          42,
          3.4,
          0.9,
          b(`stone`, { color: 10326656, roughness: 0.96, repeat: 8 }),
          91,
          $ - 2.1,
          -13.6,
        ),
      ));
    for (let e of [-1, 1])
      K.add(h(42, 1, 0.12, B, 91, $ + 0.5, -29 + (e * 30) / 2));
    K.add(h(0.12, 1, 30, B, 112, $ + 0.5, -29));
    for (let e = 0; e <= 5; e++) {
      let t = 70 + (42 * e) / 5,
        n = u(t, -29),
        r = Math.max(0.8, $ - 0.6 - n);
      K.add(h(0.9, r, 0.9, ge(), t, n + r / 2, -25));
    }
    (K.add(xe(j / 2 + 0.35, $, 3.6, `解放东路 · 15F`)),
      K.add(h(70 - j / 2, 2.9, 3.4, R, (j / 2 + 70) / 2, $ + 1.45, 3.6)));
    for (let e of [-1, 1])
      K.add(
        h(70 - j / 2, 1.1, 0.1, B, (j / 2 + 70) / 2, $ + 1.35, 3.6 + e * 1.7),
      );
    K.add(h(70 - j / 2, 0.2, 3.6, z, (j / 2 + 70) / 2, $ + 2.95, 3.6));
    let e = ($ - Q) / 48;
    for (let t = 0; t < 48; t++) {
      let n = $ - (t + 1) * e;
      K.add(h(3.2, 0.16, 0.3, U, 74, n, -20 - t * 0.3));
    }
    Se(j / 2 + 0.5, $, 1.6, `15F`, 1);
  }
  for (let [e, t] of [
    [-56, 26],
    [-28, 26],
    [0, 26],
    [28, 26],
    [56, 26],
  ])
    l.push({
      x: e,
      z: M / 2 + 2.5,
      rx: t / 2,
      rz: 4.5,
      y: d(M / 2 + 2.5) + 0.12,
    });
  i.add(K);
  let we = d(16.5) + 0.07;
  i.add(ce(-26, 26, 14.2, 20.4, we, 12891806, { repeat: 6 }));
  let Te = b(`stone`, { color: 13287337, roughness: 0.92 }),
    Ee = b(`plaster`, { color: 6190408, roughness: 0.95, repeat: 4 });
  for (let e of [-34, 34]) {
    let t = d(18);
    (i.add(h(14, 0.6, 2.6, Te, e, t + 0.3, 18)),
      i.add(h(13.2, 0.7, 2, Ee, e, t + 0.75, 18)));
  }
  let De = [
      [-46, 17],
      [-38, 35],
      [-58, 33],
      [46, 17],
      [38, 35],
      [58, 33],
      [-24, 36],
      [24, 36],
      [-70, 20],
      [70, 20],
      [-90, 34],
      [90, 34],
    ],
    Oe = 0;
  for (let [e, t] of De) {
    let n = d(t);
    (i.add(h(3.6, 0.45, 3.6, Te, e, n + 0.22, t)),
      i.add(ne({ x: e, z: t, h: 7 + (Oe % 3) * 1.4, s: 0.95, seed: Oe + 2 })),
      l.push({ x: e, z: t, rx: 3, rz: 3, y: n + 0.1 }),
      Oe++);
  }
  let ke = b(`wood`, { color: 9068348, roughness: 0.85 });
  for (let [e, t, n] of [
    [-40, 30, 0],
    [-30, 19.5, Math.PI],
    [40, 30, 0],
    [30, 19.5, Math.PI],
  ]) {
    let r = new c();
    (r.add(h(2.6, 0.14, 0.6, ke, 0, 0.46, 0)),
      r.add(h(2.6, 0.5, 0.12, ke, 0, 0.78, -0.28)));
    for (let e of [-1, 1])
      r.add(h(0.12, 0.44, 0.55, m.stoneDark, e * 1.1, 0.22, 0));
    (r.position.set(e, d(t), t), (r.rotation.y = n), i.add(r));
  }
  function Ae(e, t, n, r, i) {
    let a = new c(),
      o = d(t);
    (a.add(
      h(
        n,
        r,
        3.2,
        b(`plaster`, {
          color: [14272424, 13219738, 13619908][i % 3],
          roughness: 0.9,
        }),
        0,
        r / 2,
        0,
      ),
    ),
      a.add(
        h(
          n + 0.2,
          0.3,
          3.4,
          b(`wood`, { color: 8014640, roughness: 0.85 }),
          0,
          r + 0.15,
          0,
        ),
      ));
    let s = h(
      n + 1.2,
      0.16,
      2,
      b(`plaster`, {
        color: [12597547, 4160090, 13214017][i % 3],
        roughness: 0.9,
      }),
      0,
      r * 0.62,
      2.2,
    );
    return (
      (s.rotation.x = -0.16),
      a.add(s),
      a.add(
        h(
          n * 0.72,
          r * 0.7,
          0.12,
          b(`metal`, { color: 10132114, roughness: 0.6, metalness: 0.2 }),
          0,
          r * 0.38,
          1.62,
        ),
      ),
      a.position.set(e, o, t),
      a
    );
  }
  for (let e = 0; e < 4; e++)
    (i.add(Ae(-58 + e * 12, 15.6, 5.2, 3, e)),
      i.add(Ae(14 + e * 12, 15.6, 5.2, 3, e + 1)));
  {
    let e = d(33.4),
      t = new c(),
      n = b(`metal`, { color: 7305331, roughness: 0.55, metalness: 0.35 });
    t.add(
      h(
        7.2,
        0.16,
        2.4,
        b(`metal`, { color: 8227458, roughness: 0.45, metalness: 0.3 }),
        0,
        3,
        0,
      ),
    );
    for (let e of [-1, 1])
      (t.add(_(0.08, 0.1, 3, n, e * 3.3, 1.5, -0.9, 6)),
        t.add(_(0.08, 0.1, 3, n, e * 3.3, 1.5, 0.9, 6)));
    (t.add(
      h(
        7,
        1.9,
        0.06,
        b(`glass`, {
          color: 11058368,
          roughness: 0.3,
          metalness: 0.1,
          transparent: !0,
          opacity: 0.5,
        }),
        0,
        1.9,
        -1.02,
      ),
    ),
      t.add(
        h(
          5.2,
          0.12,
          0.5,
          b(`wood`, { color: 9068348, roughness: 0.85 }),
          0,
          0.55,
          -0.6,
        ),
      ),
      t.add(
        h(
          1.5,
          2.1,
          0.1,
          b(`plaster`, { color: 3099204, roughness: 0.85 }),
          2.2,
          1.9,
          1,
        ),
      ),
      t.add(
        h(
          1.2,
          1.4,
          0.05,
          b(`plaster`, { color: 15130568, roughness: 0.9 }),
          2.2,
          1.95,
          1.07,
        ),
      ),
      t.position.set(-24, e, 35.5),
      i.add(t),
      l.push({ x: -24, z: 35.5, rx: 4.4, rz: 2.2, y: e + 0.12 }));
  }
  let je = b(`stone`, { color: 11050118, roughness: 0.95, repeat: 6 });
  for (let [e, t, n] of [
    [38, 46, 1.2],
    [46, 56, 1.6],
    [56, 68, 2],
  ]) {
    let e = d(t);
    (i.add(h(64, n, 0.8, je, -64, e + n / 2 - 0.2, t)),
      i.add(h(64, n, 0.8, je, 64, e + n / 2 - 0.2, t)));
  }
  g(88);
  for (let e = 0; e < 6; e++) {
    let t = 40 - e * 8,
      n = t - 8,
      r = e % 2 == 0 ? 1 : -1;
    for (let e = 0; e < 8; e++) {
      let a = e / 8,
        o = ae(t, n, a),
        s = 52 + r * (0 + a * 0) * 0;
      i.add(h(3.2, 0.16, 1, U, s + r * 2, d(o) + 0.06 + (1 - a) * 0, o));
    }
    for (let e = 0; e < 8; e++) {
      let a = ae(t, n, e / 8);
      i.add(h(0.14, 0.9, 0.9, he, 52 + r * 3.7, d(a) + 0.5, a));
    }
  }
  let Me = g(515),
    Ne = [
      b(`plaster`, { color: 14207148, roughness: 0.92, repeat: 6 }),
      b(`brick`, { color: 12160874, roughness: 0.92, repeat: 6 }),
      b(`plaster`, { color: 13089966, roughness: 0.92, repeat: 6 }),
    ];
  function Pe(e, t, n) {
    return S({
      w: e,
      d: t,
      h: n,
      overhang: 0.9,
      color: 9071178,
      rows: 4,
      cols: 6,
    });
  }
  for (let e = 0; e < 10; e++) {
    let t = -150 + Me() * 300,
      n = -34 - Me() * 66;
    if (Math.abs(t) < 118 && n > -48) continue;
    let r = u(t, n),
      a = 7 + Me() * 6,
      o = 6 + Me() * 5,
      s = 6 + Me() * 8;
    i.add(h(a, s, o, Ne[e % 3], t, r + s / 2, n));
    let c = Pe(a + 1.2, o + 1.2, 2);
    (c.position.set(t, r + s, n), i.add(c));
  }
  function Fe(e, t, n, r, i, a, o) {
    let s = new c(),
      l = d(t),
      u = b(`plaster`, {
        color: [14009252, 13218707, 14208440, 12562067][o % 4],
        roughness: 0.93,
        repeat: 6,
      });
    (s.add(h(n, i, r, u, 0, i / 2, 0)),
      s.add(
        h(
          n * 0.8,
          2.6,
          0.15,
          b(`wood`, { color: 7162416, roughness: 0.85 }),
          0,
          1.4,
          r / 2 + 0.05,
        ),
      ));
    let f = h(
      n + 0.9,
      0.14,
      1.7,
      b(`plaster`, {
        color: [11880495, 4026198, 12622399][o % 3],
        roughness: 0.9,
      }),
      0,
      3,
      r / 2 + 1,
    );
    ((f.rotation.x = -0.2),
      s.add(f),
      s.add(
        h(
          n * 0.55,
          0.75,
          0.12,
          b(`wood`, {
            color: [9383719, 3100485, 7027242][o % 3],
            roughness: 0.85,
          }),
          0,
          3.9,
          r / 2 + 0.1,
        ),
      ));
    let p = Math.max(1, Math.floor((i - 3) / 2.8));
    for (let e = 0; e < p; e++) {
      for (let t = 0; t < 3; t++)
        (s.add(
          h(
            1.3,
            1.3,
            0.14,
            (e + t + o) % 3 == 0 ? H : V,
            -n / 2 + 1.6 + (t * (n - 3.2)) / 2,
            4.6 + e * 2.8,
            r / 2 + 0.04,
          ),
        ),
          s.add(
            h(
              1.2,
              1.2,
              0.14,
              (e + t + o + 1) % 4 == 0 ? H : V,
              -n / 2 + 1.7 + (t * (n - 3.4)) / 2,
              4.6 + e * 2.8,
              -r / 2 - 0.04,
            ),
          ));
      e % 2 == 0 &&
        s.add(
          h(
            0.95,
            0.8,
            0.5,
            b(`metal`, { color: 11579039, roughness: 0.7, metalness: 0.2 }),
            n / 2 - 1.6,
            2.2 + e * 2.8,
            -r / 2 - 0.3,
          ),
        );
    }
    (s.add(
      h(
        1.5,
        2.4,
        0.16,
        b(`wood`, { color: 6177321, roughness: 0.88 }),
        -n / 2 + 2.2,
        1.2,
        -r / 2 - 0.06,
      ),
    ),
      s.add(
        _(
          0.11,
          0.13,
          i - 0.6,
          b(`metal`, { color: 9407360, roughness: 0.7, metalness: 0.25 }),
          n / 2 - 0.6,
          i / 2,
          -r / 2 - 0.22,
          6,
        ),
      ));
    let m = S({
      w: n + 0.6,
      d: r + 0.6,
      h: 2.2,
      overhang: 0.8,
      color: 9071178,
      rows: 4,
      cols: 7,
    });
    return (
      (m.position.y = i),
      s.add(m),
      s.position.set(e, l, t),
      (s.rotation.y = a),
      s
    );
  }
  let Ie = [
      [-38, 34, 11, 9, 10, Math.PI],
      [-21, 46, 12, 10, 13, Math.PI],
      [-62, 46, 13, 11, 15, Math.PI + 0.04],
      [-78, 54, 14, 11, 17, Math.PI - 0.03],
    ],
    Le = [
      [36, 31, 11, 9, 9, Math.PI],
      [50, 38, 12, 10, 11, Math.PI],
      [62, 46, 13, 11, 15, Math.PI - 0.03],
      [78, 54, 14, 11, 17, Math.PI + 0.02],
    ],
    Re = 0;
  for (let [e, t, n, r, a, o] of Ie) i.add(Fe(e, t, n, r, a, o, Re++));
  for (let [e, t, n, r, a, o] of Le) i.add(Fe(e, t, n, r, a, o, Re++));
  for (let e = 0; e < 20; e++) {
    let t = -150 + e * 15.5;
    i.add(ne({ x: t, z: 66, h: 6 + (e % 4), s: 0.9, seed: e + 1 }));
  }
  let ze = te(a, { radiusMeters: 200, y: 0.02 });
  i.add(ze.group);
  let Be = x(a, { radiusMeters: 200 }).buildings.filter((e) => {
    let t = Math.hypot(e.cx, e.cz);
    return (
      !(Math.abs(e.cx) < 74 && e.cz > -46 && e.cz < 22) && t > 24 && t < 205
    );
  });
  i.add(ee(Be, { style: `modern`, detail: `near`, heightScale: 1 }));
  let Ve = b(`plaster`, { color: 7766635, roughness: 1 }),
    He = [
      {
        r: 245,
        rad: 118,
        hh: 46,
        mat: b(`plaster`, { color: 6187608, roughness: 1 }),
        n: 8,
      },
      { r: 330, rad: 150, hh: 64, mat: Ve, n: 9 },
    ];
  for (let t of He)
    for (let n = 0; n < t.n; n++) {
      let r = (n / t.n) * Math.PI * 2 + t.r * 0.004,
        a = Math.sin(r) * t.r,
        s = Math.cos(r) * t.r,
        c = new e(new o(t.rad, t.hh, 8, 1), t.mat);
      (c.position.set(a, -18 + t.hh / 2, s),
        (c.rotation.y = r * 0.7),
        c.scale.set(1, 1, 0.75),
        i.add(c));
    }
  let Ue = b(`plaster`, { color: 9408906, roughness: 1, repeat: 10 });
  for (let [e, t, n, r, a] of [
    [-140, -30, 34, 34, 30],
    [-112, -68, 26, 48, 24],
    [-165, 18, 30, 30, 26],
    [124, -44, 28, 40, 26],
    [152, 8, 30, 46, 28],
    [110, 34, 22, 32, 20],
  ])
    i.add(h(n, r, a, Ue, e, u(e, t) + r / 2 - 0.5, t));
  let We = de(l);
  return (
    We && i.add(We),
    (i.userData = {
      name: `白象居`,
      radius: 200,
      people: 0,
      osmBuildings: Be.length,
      note: `横向 140m / 进深 18m / 24 层（层高≈2.92）/ 总高 70m / 6 单元错角 / 剪刀梯 / 1·10·15 层三出入口 / 场地高差 38m`,
    }),
    i
  );
}
export { H as buildBaixiang, V as buildDazu };

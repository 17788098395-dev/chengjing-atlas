import {
  $ as e,
  C as t,
  D as n,
  I as r,
  L as i,
  O as a,
  U as o,
  b as s,
  f as c,
  g as l,
  i as u,
  k as d,
  ot as f,
  tt as p,
  ut as m,
  x as h,
  z as g,
} from "./three-vendor-DY0bgGWj.js";
import { E as _, F as v, O as y } from "./index-B4hg1884.js";
import { a as b, r as x, s as S } from "./materials-XGWtRqu5.js";
import { i as C } from "./osm-Dp4eb1iV.js";
import { c as w, i as T } from "./parts-CgHfPf_A.js";
var E = new g({
  color: 2761504,
  emissive: 16764810,
  emissiveIntensity: 1.2,
  roughness: 0.6,
  side: 2,
});
function D(e) {
  return (
    e.traverse((e) => {
      e.isMesh &&
        e.material &&
        !Array.isArray(e.material) &&
        e.material.color &&
        e.material.color.getHex() === 2761504 &&
        e.material.emissive &&
        (e.material = E);
    }),
    e
  );
}
function O({ cx: e = 0, cz: t = 0, seg: n = 128 } = {}) {
  let o = new d();
  o.name = `far-silhouette`;
  let s = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    l = (o, l, u, d, f, p) => {
      let m = [],
        h = [];
      for (let r = 0; r <= n; r++) {
        let i = (r / n) * Math.PI * 2,
          a = (Math.sin(i * f + p) * 0.5 + 0.5) * 0.7 + s(r, f) * 0.3,
          c = l + (u - l) * a,
          d = e + Math.cos(i) * o,
          h = t + Math.sin(i) * o;
        m.push(d, -14, h, d, c, h);
      }
      for (let e = 0; e < n; e++) {
        let t = e * 2;
        h.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let g = new c();
      (g.setAttribute(`position`, new a(m, 3)),
        g.setIndex(h),
        g.computeVertexNormals());
      let _ = new r(g, new i({ color: d, fog: !0, side: 2 }));
      return (
        (_.name = `silhouette`),
        (_.castShadow = !1),
        (_.receiveShadow = !1),
        _
      );
    };
  return (
    o.add(l(620, 10, 24, 10722448, 17, 0.7)),
    o.add(l(860, 26, 58, 9867139, 9, 2.1)),
    o.add(l(1120, 48, 92, 9143674, 5, 4.3)),
    o
  );
}
function k({
  w: e,
  d: t,
  segX: n,
  segZ: i,
  cx: a = 0,
  cz: s = 0,
  y: c = 0,
  mat: l,
  height: u,
}) {
  let d = new o(e, t, n, i);
  d.rotateX(-Math.PI / 2);
  let f = d.attributes.position;
  for (let e = 0; e < f.count; e++) {
    let t = f.getX(e) + a,
      n = f.getZ(e) + s;
    f.setY(e, c + (u ? u(t, n) : 0));
  }
  ((a || s) && d.translate(a, 0, s), d.computeVertexNormals());
  let p = new r(d, l);
  return ((p.receiveShadow = !0), (p.castShadow = !1), p);
}
function A({ R: e, rings: t, sectors: n, mat: i, height: o }) {
  let s = [],
    l = [];
  s.push(0, o ? o(0, 0) : 0, 0);
  for (let r = 1; r <= t; r++) {
    let i = (e * r) / t;
    for (let e = 0; e < n; e++) {
      let t = (e / n) * Math.PI * 2,
        r = Math.cos(t) * i,
        a = Math.sin(t) * i;
      s.push(r, o ? o(r, a) : 0, a);
    }
  }
  for (let e = 0; e < n; e++) {
    let t = (e + 1) % n;
    l.push(0, 1 + t, 1 + e);
  }
  for (let e = 1; e < t; e++) {
    let t = 1 + (e - 1) * n,
      r = 1 + e * n;
    for (let e = 0; e < n; e++) {
      let i = (e + 1) % n;
      (l.push(t + e, t + i, r + e), l.push(t + i, r + i, r + e));
    }
  }
  let u = new c();
  if (
    (u.setAttribute(`position`, new a(s, 3)),
    u.setIndex(l),
    u.computeVertexNormals(),
    u.attributes.normal.getY(0) < 0)
  ) {
    let e = u.index.array;
    for (let t = 0; t < e.length; t += 3) {
      let n = e[t + 1];
      ((e[t + 1] = e[t + 2]), (e[t + 2] = n));
    }
    ((u.index.needsUpdate = !0), u.computeVertexNormals());
  }
  let d = new r(u, i);
  return ((d.receiveShadow = !0), (d.castShadow = !1), d);
}
function j(e, t, n, r = 0.09, i = 3.2, a = null, o = 0.14) {
  for (let s of t) {
    let t = s.pts || [],
      c = Math.max(i, (s.width || 6) * 0.9);
    for (let i = 0; i < t.length - 1; i++) {
      let [s, l] = t[i],
        [u, d] = t[i + 1],
        f = Math.hypot(u - s, d - l);
      if (f < 0.8) continue;
      let p = a ? Math.max(1, Math.ceil(f / 6)) : 1;
      for (let t = 0; t < p; t++) {
        let i = t / p,
          f = (t + 1) / p,
          m = s + (u - s) * i,
          h = l + (d - l) * i,
          g = s + (u - s) * f,
          v = l + (d - l) * f,
          y = (m + g) / 2,
          b = (h + v) / 2,
          x = Math.hypot(g - m, v - h);
        if (x < 0.05) continue;
        let S = a ? a(y, b) + r : r,
          C = _(c, o, x + 0.06, n, y, S - o / 2 + 0.02, b);
        ((C.rotation.y = Math.atan2(g - m, v - h)), e.add(C));
      }
    }
  }
}
function M(e, t, n, r, i) {
  let a = v(r >>> 0),
    o = [],
    s = 0;
  for (; o.length < e && s < e * 50;) {
    s++;
    let e = a() * Math.PI * 2,
      r = Math.sqrt(a()) * (n - t) + t,
      c = Math.cos(e) * r,
      l = Math.sin(e) * r;
    (i && i(c, l)) || o.push([c, l, a()]);
  }
  return o;
}
function N(e, t, n, r, i, a, o, s, c, l = 10) {
  let u = new m(a - n, o - r, s - i),
    d = u.length();
  if (d < 0.15) return null;
  let f = y(c, c, d, t, (n + a) / 2, (r + o) / 2, (i + s) / 2, l);
  return (
    f.quaternion.setFromUnitVectors(new m(0, 1, 0), u.normalize()),
    (f.castShadow = !0),
    e.add(f),
    f
  );
}
function P(e) {
  let t = 1e9,
    n = -1e9,
    r = 1e9,
    i = -1e9;
  for (let [a, o] of e)
    (a < t && (t = a), a > n && (n = a), o < r && (r = o), o > i && (i = o));
  return {
    minX: t,
    maxX: n,
    minZ: r,
    maxZ: i,
    w: n - t,
    d: i - r,
    cx: (t + n) / 2,
    cz: (r + i) / 2,
  };
}
var F = null;
function I(e, t, n, r, i, a = 0) {
  F || (F = { geos: [] });
  let o = new l(1, 16);
  (o.rotateX(-Math.PI / 2),
    o.scale(r, 1, i),
    o.translate(t, a + 0.045, n),
    F.geos.push(o));
}
function L(e, t = 0.26) {
  if (!F || !F.geos.length) {
    F = null;
    return;
  }
  let n = F.geos;
  F = null;
  let a = n.length === 1 ? n[0] : u(n, !1);
  if (!a) return;
  let o = new i({
      color: 3813926,
      transparent: !0,
      opacity: t,
      depthWrite: !1,
    }),
    s = new r(a, o);
  ((s.renderOrder = 2), e.add(s));
}
function R() {
  let e = [
    { x: -96, z: 78, r: 40, h: 3.6 },
    { x: -34, z: 112, r: 46, h: 4.2 },
    { x: 62, z: 96, r: 38, h: 3 },
    { x: 118, z: 30, r: 44, h: 3.4 },
    { x: -118, z: -18, r: 42, h: 2.8 },
    { x: 96, z: -84, r: 40, h: 3.2 },
    { x: -58, z: -104, r: 46, h: 4 },
    { x: 8, z: -128, r: 40, h: 2.6 },
  ];
  return function (t, n) {
    let r = 0;
    for (let i of e) {
      let e = t - i.x,
        a = n - i.z;
      r += i.h * Math.exp(-(e * e + a * a) / (i.r * i.r));
    }
    let i = Math.min(1, Math.max(0, (Math.hypot(t, n) - 46) / 30)),
      a = 0.08 * Math.sin(t * 0.11) * Math.sin(n * 0.13);
    return r * i + a * i;
  };
}
function z(e, n, i, a, o, s, c, l = 0) {
  let u = (c() - 0.5) * 0.18,
    d = (c() - 0.5) * 0.18;
  e.add(_(s * 3.4, 0.42, s * 3.4, n.stoneMid, i, l + 0.21, a));
  let f = o * 0.62,
    p = y(s * 0.94, s, f, n.stoneLight, i, l + 0.4 + f / 2, a, 12);
  ((p.rotation.z = u), (p.rotation.x = d), e.add(p));
  let m = Math.sin(u) * f,
    h = -Math.sin(d) * f;
  if (o > 2.2) {
    let t = o - f,
      r = y(
        s * 0.82,
        s * 0.94,
        t,
        n.stoneLight,
        i + m,
        l + 0.4 + f + t / 2,
        a + h,
        12,
      );
    ((r.rotation.z = u * 1.6), (r.rotation.x = d * 1.4), e.add(r));
  }
  if (c() > 0.45) {
    let u = new r(new t(s * 1.05, 0), n.stoneMid);
    (u.position.set(i + m * 1.2, l + o * 0.9, a + h * 1.2),
      u.rotation.set(c() * 3, c() * 3, c() * 3),
      (u.castShadow = !0),
      (u.receiveShadow = !0),
      e.add(u));
  }
}
function B(e, t, n, r, i) {
  let a = new d();
  a.position.set(n, 0, r);
  let o = 7.4,
    s = 2.6,
    c = [8.6, 12.4, 6.2, 13, 9.4];
  for (let e = 0; e < 5; e++) {
    let n = (e - 2) * o,
      r = c[e],
      l = _(s, r, s, t.stoneLight, n, r / 2, 0);
    (a.add(l),
      a.add(_(s * 1.5, 0.7, s * 1.5, t.stoneMid, n, 0.35, 0)),
      i() > 0.3 &&
        a.add(_(s * 1.35, 0.36, s * 1.35, t.stoneMid, n, r + 0.18, 0)));
    for (let e = -1; e <= 1; e++)
      a.add(_(0.18, r * 0.8, 0.1, t.stoneDark, n + e * 0.72, r * 0.45, 1.32));
  }
  for (let e of [3, 4]) {
    let n = (e - 2) * o - o / 2,
      r = Math.min(c[e], c[e - 1]) - 0.4;
    a.add(_(o, 0.9, s * 0.8, t.stoneLight, n, r, 0));
  }
  for (let e of [3, 4]) {
    let n = (e - 2) * o - o / 2,
      r = Math.min(c[e], c[e - 1]) - 0.2;
    (a.add(_(o, 0.8, s * 0.8, t.stoneMid, n, r, 0)),
      a.add(_(o * 0.5, 0.5, s * 0.6, t.stoneDark, n + o * 0.2, r + 0.6, 0)));
  }
  for (let e = 0; e < 34; e++) {
    let n = (e / 34) * Math.PI - Math.PI / 2,
      r = Math.sin(n) * 15,
      i = Math.cos(n) * 15,
      o = _(1.9, 0.8, 1.7, t.stoneMid, r, 0.4, i + 9);
    ((o.rotation.y = n),
      a.add(o),
      e % 2 == 0 && a.add(_(2, 0.3, 1.8, t.stoneDark, r, 0.86, i + 9)));
  }
  let l = _(30, 0.16, 16.5, t.water, 0, 0.3, 10.8);
  a.add(l);
  for (let e = 0; e < 5; e++) {
    let n = (e / 5) * Math.PI - Math.PI / 2;
    a.add(
      y(
        0.5,
        0.7,
        1.4,
        t.stoneLight,
        Math.sin(n) * 6,
        0.85,
        12 + Math.cos(n) * 4,
        10,
      ),
    );
  }
  e.add(a);
}
function V(e, t, n, r, i, a, o, s) {
  let c = v(s >>> 0),
    l = new d();
  (l.position.set(n, 0, r), (l.rotation.y = a));
  let u = 1.15,
    f = 0.56,
    p = 1.6,
    m = Math.round(i / u),
    h = [Math.round(m * 0.28), Math.round(m * 0.68)];
  for (let e = 0; e < m; e++) {
    let n = -i / 2 + u * (e + 0.5),
      r = h.some((t) => Math.abs(e - t) <= 1),
      a = o * (0.5 + 0.5 * Math.abs(Math.sin(e * 0.41 + s * 0.13))),
      d = Math.max(1, Math.round(a / f));
    l.add(_(u * 1.02, 0.34, p * 1.25, t.stoneMid, n, 0.17, 0));
    for (let e = 0; e < d; e++) {
      if (r && e < 4) continue;
      let i = _(
        u * 0.95,
        f * 0.92,
        p,
        e % 2 ? t.stoneDark : t.stoneMid,
        n + (c() - 0.5) * 0.05,
        0.34 + f * (e + 0.5),
        (c() - 0.5) * 0.08,
      );
      ((i.rotation.y = (c() - 0.5) * 0.045), l.add(i));
    }
    c() > 0.55 &&
      l.add(_(u * 0.9, 0.2, p * 1.15, t.stoneLight, n, 0.34 + f * d + 0.1, 0));
  }
  e.add(l);
}
function H(e, n, i, a, o) {
  let s = new d();
  s.position.set(i, 0, a);
  for (let e = 0; e < 3; e++) {
    let t = 40 - e * 3.4,
      r = 20 - e * 2.4;
    s.add(
      _(t, 0.7, r, e % 2 ? n.stoneMid : n.stoneLight, 0, 0.35 + e * 0.7, 0),
    );
  }
  let c = S({ w: 14, steps: 9, rise: 0.22, tread: 0.34, mat: n.stoneMid });
  (c.position.set(0, 0, 10.2), s.add(c));
  for (let e = 0; e < 7; e++) {
    let t = -40 * 0.36 + e * 4.8,
      r = 2.2 + (e % 3) * 1.4;
    s.add(_(4.4, r, 1.2, n.stoneDark, t, 2.1 + r / 2, -20 * 0.34));
  }
  for (let e = 0; e < 2; e++)
    for (let i = 0; i < 6; i++) {
      let a = i / 5,
        c = (a - 0.5) * 40 * 0.62 + (e ? 3.2 : -3.2),
        l = 6.4 - Math.abs(a - 0.5) * 3 - e * 3.4;
      (s.add(_(1.5, 1.1, 1.5, n.stoneMid, c, 2.1 + 0.55, l)),
        s.add(y(0.52, 0.66, 1.5, n.stoneLight, c, 3.95, l, 10)));
      let u = new r(new t(0.5, 0), n.stoneDark);
      (u.position.set(c + (o() - 0.5) * 0.2, 5, l),
        u.rotation.set(o() * 2, o() * 2, o() * 2),
        (u.castShadow = !0),
        s.add(u));
    }
  s.add(_(36, 0.9, 8, n.stoneMid, 0, 0.45, 15.4));
  let l = _(32.8, 0.16, 6.6, n.water, 0, 0.72, 15.4);
  s.add(l);
  for (let e = 0; e < 20; e++) {
    let t = (e / 19 - 0.5) * 40 * 0.9;
    s.add(_(1.4, 0.5, 1.3, n.stoneLight, t, 1.05, 19.1));
  }
  e.add(s);
}
function U(e, t, n, r, i, a, o, s, c = 0) {
  let l = v(s >>> 0),
    u = new d();
  (u.position.set(n, c, r),
    (u.rotation.y = o),
    u.add(_(i - 1, 0.07, a - 1, t.soil, 0, 0.035, 0)));
  let f = 2.2,
    p = [
      { len: i, ax: 0, az: -a / 2, alongX: !0 },
      { len: i, ax: 0, az: a / 2, alongX: !0 },
      { len: a, ax: -i / 2, az: 0, alongX: !1 },
      { len: a, ax: i / 2, az: 0, alongX: !1 },
    ];
  for (let e of p) {
    let n = Math.max(2, Math.round(e.len / f));
    for (let r = 0; r < n; r++) {
      if (l() < 0.16) continue;
      let i = (r + 0.5) / n - 0.5,
        a = e.alongX ? i * e.len : e.ax,
        o = e.alongX ? e.az : i * e.len,
        s = 0.16 + l() * 0.24,
        c = _(
          f * 0.94,
          s,
          0.82,
          l() > 0.5 ? t.stoneMid : t.stoneDark,
          a,
          s / 2,
          o,
        );
      ((c.rotation.y = (l() - 0.5) * 0.05), u.add(c));
    }
  }
  for (let e of [-1, 1])
    for (let n of [-1, 1])
      l() < 0.3 ||
        u.add(
          _(1.25, 0.36, 1.25, t.stoneLight, (e * i) / 2, 0.18, (n * a) / 2),
        );
  let m = Math.max(1, Math.floor(i / 6)),
    h = Math.max(1, Math.floor(a / 6));
  for (let e = 1; e < m; e++)
    for (let n = 1; n < h; n++) {
      if (l() < 0.42) continue;
      let r = -i / 2 + (e * i) / m,
        o = -a / 2 + (n * a) / h;
      u.add(_(0.9, 0.28, 0.9, t.stoneMid, r, 0.14, o));
    }
  e.add(u);
}
function W(e, t, n, i, a, o, c, u) {
  let d = v(u >>> 0),
    f = Math.min(64, Math.max(10, Math.round((a * o) / 5)));
  for (let s = 0; s < f; s++) {
    let s = d() * Math.PI * 2,
      u = Math.sqrt(d()) * 0.9,
      f = n + Math.cos(s) * a * u,
      p = i + Math.sin(s) * o * u,
      m = 0.4 + d() * 0.6,
      h = new r(new l(m, 7), d() > 0.35 ? t.lotus : t.lotusDark);
    ((h.rotation.x = -Math.PI / 2),
      (h.rotation.z = d() * 6.28),
      h.position.set(f, c + 0.05, p),
      (h.scale.y = 0.88),
      e.add(h));
  }
  let p = Math.max(10, Math.round((a + o) * 0.7));
  for (let l = 0; l < p; l++) {
    let l = d() * Math.PI * 2,
      u = 0.93 + d() * 0.08,
      f = n + Math.cos(l) * a * u,
      p = i + Math.sin(l) * o * u,
      m = 0.75 + d() * 1.35,
      h = new r(new s(0.08 + d() * 0.07, m, 4), d() > 0.45 ? t.reed : t.leaf);
    (h.position.set(f, c + m / 2, p), (h.rotation.y = d() * 6.28), e.add(h));
  }
}
function G(e, t, n, r, i, a, o, s) {
  let c = v(s >>> 0);
  for (let s = 0; s < 7; s++) {
    let l = (s + 0.5) / 7,
      u = n + (i - n) * l,
      d = r + (a - r) * l,
      f = Math.sin(l * Math.PI * 2) * 5,
      p = -(a - r),
      m = i - n,
      h = Math.hypot(p, m) || 1,
      g = u + (p / h) * f,
      v = d + (m / h) * f,
      y = o + 0.62 + Math.sin(l * Math.PI) * 0.9,
      b = _(
        2.6,
        0.28,
        (Math.hypot(i - n, a - r) / 7) * 1.25,
        t.stoneLight,
        g,
        y,
        v,
      );
    if (
      ((b.rotation.y = Math.atan2(i - n, a - r) + (c() - 0.5) * 0.05),
      e.add(b),
      e.add(
        _(0.7, Math.max(0.4, y - 0.1), 0.7, t.stoneDark, g, (y - 0.1) / 2, v),
      ),
      s % 2 == 0)
    )
      for (let n of [-1, 1])
        e.add(
          _(
            0.28,
            0.9,
            0.28,
            t.stoneMid,
            g + (p / h) * 1.1 * n,
            y + 0.5,
            v + (m / h) * 1.1 * n,
          ),
        );
  }
}
function K(e, t, n, i, a, o, c, l = 1.5) {
  let u = Math.hypot(a - n, o - i),
    d = Math.max(1, Math.round(u / c)),
    f = Math.atan2(a - n, o - i);
  for (let c = 0; c <= d; c++) {
    let u = c / d,
      p = n + (a - n) * u,
      m = i + (o - i) * u;
    (e.add(_(0.34, l, 0.34, t.stoneMid, p, l / 2, m)),
      e.add(_(0.5, 0.16, 0.5, t.stoneLight, p, l + 0.08, m)));
    let h = new r(new s(0.26, 0.34, 6), t.stoneLight);
    (h.position.set(p, l + 0.32, m), (h.rotation.y = f), e.add(h));
  }
}
function q(e) {
  let n = new d(),
    i = (e && e.center) || [40.0074, 116.3075],
    a = C(e, { radiusMeters: 225, center: i }),
    o = v(20261201);
  F = null;
  let c = {
      stoneLight: x(`stone`, { color: 14078146, roughness: 0.96, repeat: 3 }),
      stoneMid: x(`stone`, { color: 12170148, roughness: 0.98, repeat: 2 }),
      stoneDark: x(`stone`, { color: 10132110, roughness: 1, repeat: 2 }),
      lawn: x(`plaster`, { color: 9345634, roughness: 1, repeat: 16 }),
      lawnDark: x(`plaster`, { color: 8819033, roughness: 1, repeat: 10 }),
      soil: x(`plaster`, { color: 10259043, roughness: 1, repeat: 8 }),
      path: x(`stone`, { color: 13156526, roughness: 0.98, repeat: 4 }),
      pathDark: x(`stone`, { color: 11774871, roughness: 1, repeat: 4 }),
      water: x(`water`, {
        color: 6064798,
        roughness: 0.22,
        metalness: 0.18,
        repeat: 3,
      }),
      leaf: x(`plaster`, { color: 5204818, roughness: 1, repeat: 3 }),
      leafLight: x(`plaster`, { color: 9871978, roughness: 1, repeat: 3 }),
      lotus: x(`plaster`, { color: 6060622, roughness: 0.85, repeat: 1 }),
      lotusDark: x(`plaster`, { color: 4612159, roughness: 0.9, repeat: 1 }),
      reed: x(`plaster`, { color: 9411171, roughness: 1, repeat: 1 }),
      gravel: x(`stone`, { color: 13288110, roughness: 1, repeat: 6 }),
      rubble: x(`stone`, { color: 12564648, roughness: 1, repeat: 2 }),
    },
    u = R();
  n.add(A({ R: 226, rings: 64, sectors: 144, mat: c.lawn, height: u }));
  for (let [e, t, r, i] of [
    [-96, 78, 38, `lawnDark`],
    [62, 96, 34, `lawnDark`],
    [96, -84, 34, `lawnDark`],
    [-58, -104, 38, `lawnDark`],
    [-120, 40, 30, `leafLight`],
    [-10, 120, 34, `leafLight`],
    [110, 70, 28, `leafLight`],
    [86, -110, 30, `leafLight`],
    [-96, -40, 26, `leafLight`],
    [40, 150, 30, `leafLight`],
    [-150, -140, 40, `lawnDark`],
    [150, 150, 44, `leafLight`],
    [150, -150, 40, `lawnDark`],
    [-150, 150, 36, `leafLight`],
  ]) {
    let a = A({
      R: r,
      rings: 6,
      sectors: 28,
      mat: c[i],
      height: (n, r) => u(n + e, r + t) + 0.05,
    });
    ((a.receiveShadow = !0), n.add(a));
  }
  for (let e = -5; e <= 5; e++) {
    let t = -170 + (e + 5) * 32,
      r = _(300, 0.03, 10, c.leafLight, 0, 0.055, t);
    ((r.receiveShadow = !0), n.add(r));
  }
  for (let e = 0; e < 14; e++) {
    let t = 104 - e * 7,
      r = u(0, t);
    n.add(_(9.2, 0.18, 7.2, c.path, 0, r + 0.09, t));
  }
  n.add(_(10.4, 0.26, 2.4, c.pathDark, 0, 0.13, 14));
  for (let e of [-1, 1]) {
    for (let t = 0; t < 14; t++) {
      let r = 104 - t * 7;
      n.add(_(0.7, 0.3, 7, c.stoneMid, e * 4.9, u(e * 4.9, r) + 0.15, r));
    }
    K(n, c, e * 6.4, 100, e * 6.4, 24, 11, 1.5);
  }
  for (let e = 0; e < 8; e++) {
    let t = 8 + e * 9;
    n.add(_(9.2, 0.16, 5.4, c.path, t, u(t, 12) + 0.08, 12));
  }
  for (let e = 0; e < 10; e++) {
    let t = -12 - e * 8;
    n.add(_(8.2, 0.14, 4.2, c.pathDark, t, u(t, 20) + 0.07, 20));
  }
  j(n, a.roads, c.path, 0.16, 3.4, u, 0.42);
  let f = [];
  for (let e of a.waters || []) {
    let t = P(e.poly);
    if (t.w < 4 || t.d < 4 || Math.hypot(t.cx, t.cz) > 207) continue;
    let n = Math.min(46, t.w * 0.26),
      r = Math.min(52, t.d * 0.26);
    n < 4 ||
      r < 4 ||
      f.push({ x: t.cx, z: t.cz, rx: n, rz: r, seed: 1201 + f.length });
  }
  (f.push({ x: -58, z: 30, rx: 12, rz: 9, seed: 1301 }),
    f.push({ x: 64, z: 34, rx: 11, rz: 8, seed: 1302 }),
    f.push({ x: 18, z: 96, rx: 9, rz: 7, seed: 1303 }),
    f.push({ x: -24, z: -70, rx: 10, rz: 8, seed: 1304 }));
  for (let e of f) {
    let t = u(e.x, e.z) + 0.5,
      i = new r(new l(1, 56), c.water);
    ((i.rotation.x = -Math.PI / 2),
      i.scale.set(e.rx, e.rz, 1),
      i.position.set(e.x, t, e.z),
      (i.receiveShadow = !0),
      n.add(i));
    let a = Math.max(16, Math.round((e.rx + e.rz) * 0.85));
    for (let r = 0; r < a; r++) {
      let i = (r / a) * Math.PI * 2,
        s = e.x + Math.cos(i) * e.rx * 1.03,
        l = e.z + Math.sin(i) * e.rz * 1.03,
        d = u(s, l),
        f = _(
          1.1 + o() * 0.6,
          0.45 + o() * 0.3,
          1,
          c.rubble,
          s,
          Math.max(d + 0.22, t + 0.2),
          l,
        );
      ((f.rotation.y = i + (o() - 0.5) * 0.5), n.add(f));
    }
    (W(n, c, e.x, e.z, e.rx, e.rz, t, e.seed),
      e.rx > 26 &&
        e.rz > 26 &&
        G(
          n,
          c,
          e.x - e.rx * 1.14,
          e.z,
          e.x + e.rx * 1.14,
          e.z + 4,
          t,
          e.seed + 7,
        ));
  }
  (B(n, c, 0, -6, o),
    V(n, c, 0, -56, 52, 0.02, 9.5, 7001),
    V(n, c, -40, -44, 26, 0.9, 7.5, 7002),
    V(n, c, 42, -46, 24, -0.85, 7, 7003),
    H(n, c, 78, 4, o),
    [
      [26, 74, 26, 15, 0.12],
      [-32, 62, 22, 13, -0.3],
      [58, 66, 28, 15, -0.12],
      [104, -24, 24, 14, 0.45],
      [34, -96, 26, 14, -0.2],
      [-40, -88, 22, 13, 0.7],
      [120, 60, 20, 12, 0.3],
      [-96, 96, 22, 13, 0.55],
      [14, 132, 22, 13, 0.05],
      [86, 108, 20, 12, -0.4],
    ].forEach(([e, t, r, i, a], o) => {
      U(n, c, e, t, r, i, a, 8800 + o, u(e, t) - 0.02);
    }));
  for (let [e, t, r, i, a] of [
    [-16, 38, 2, 4, 6],
    [16, 44, 2, 4, 6],
    [58, -8, 3, 2, 6],
    [-30, -14, 2, 3, 6],
  ])
    for (let s = 0; s < r; s++)
      for (let r = 0; r < i; r++) {
        let i = e + s * a,
          l = t + r * a;
        Math.hypot(i - 0, l + 6) < 16 ||
          n.add(_(1.1, 0.3 + o() * 0.16, 1.1, c.stoneMid, i, u(i, l) + 0.2, l));
      }
  let m = [
      [-34, 10, 22, 16],
      [30, 20, 20, 18],
      [-20, -30, 24, 10],
      [52, -22, 18, 14],
      [-62, -6, 20, 12],
      [10, 34, 26, 9],
    ],
    h = 0;
  for (let [e, t, r, i] of m)
    for (let a = 0; a < i; a++) {
      let i = o() * Math.PI * 2,
        a = Math.sqrt(o()) * r,
        s = e + Math.cos(i) * a,
        l = t + Math.sin(i) * a;
      Math.hypot(s, l) > 217 ||
        (z(n, c, s, l, 1.4 + o() * o() * 9.5, 0.42 + o() * 0.5, o, u(s, l)),
        h++);
    }
  for (let e of [-1, 1])
    for (let t = 0; t < 9; t++) {
      let r = e * (12 + t * 4.2),
        i = 26 + t * 1.6;
      (z(n, c, r, i, 1.2 + o() * 6.5, 0.5 + o() * 0.25, o, u(r, i)), h++);
    }
  let g = M(880, 8, 213, 8801, (e, t) => Math.hypot(e, t + 6) < 12);
  for (let [e, i, a] of g) {
    let o = u(e, i);
    if (a > 0.62) {
      let s = new r(
        new t(0.35 + a * 0.6, 0),
        a > 0.8 ? c.stoneLight : c.rubble,
      );
      (s.position.set(e, o + 0.22 + a * 0.2, i),
        s.rotation.set(a * 6, a * 4, a * 3),
        s.scale.set(1 + a * 0.5, 0.5 + a * 0.3, 0.9 + a * 0.4),
        (s.castShadow = !0),
        (s.receiveShadow = !0),
        n.add(s));
    } else {
      let t = 0.5 + a * 1.6,
        r = 0.22 + a * 0.5,
        s = _(
          t,
          r,
          0.6 + a * 0.8,
          a > 0.4 ? c.stoneMid : c.stoneDark,
          e,
          o + r / 2,
          i,
        );
      ((s.rotation.y = a * 6.28), (s.rotation.z = (a - 0.5) * 0.25), n.add(s));
    }
  }
  let y = M(760, 6, 217, 6601, (e, t) => Math.hypot(e, t + 6) < 15);
  for (let [e, t, i] of y) {
    let a = u(e, t),
      o = 0.35 + i * 0.55,
      l = new r(new s(0.16 + i * 0.16, o, 5), i > 0.5 ? c.lawnDark : c.leaf);
    (l.position.set(e, a + o / 2, t),
      (l.rotation.y = i * 6.28),
      (l.castShadow = !0),
      n.add(l));
  }
  for (let [e, t, i] of M(140, 10, 211, 5501)) {
    let a = u(e, t),
      o = 0.7 + i * 0.9,
      s = new r(new p(o, 8, 6), i > 0.5 ? c.leaf : c.lawnDark);
    (s.position.set(e, a + o * 0.62, t),
      (s.scale.y = 0.72),
      (s.castShadow = !0),
      n.add(s));
  }
  let S = M(96, 20, 211, 4401, (e, t) => Math.hypot(e, t + 6) < 34);
  for (let [e, t, r] of S) {
    let i = 6.5 + r * 4.5,
      a = T({ x: e, z: t, h: i, s: 0.9 + r * 0.5, seed: Math.floor(r * 1e3) });
    ((a.position.y = u(e, t)),
      n.add(a),
      I(n, e, t, 1.8 + r * 0.8, 1.5 + r * 0.7, u(e, t)));
  }
  for (let e = 0; e < 9; e++) {
    let t = 96 - e * 9.5;
    for (let r of [-1, 1]) {
      let i = r * 11.5,
        a = ((e * 7 + (r > 0 ? 3 : 1)) % 5) / 5,
        o = T({
          x: i,
          z: t,
          h: 7 + a * 3.2,
          s: 0.92 + a * 0.2,
          seed: 200 + e * 2 + +(r > 0),
        });
      ((o.position.y = u(i, t)), n.add(o), I(n, i, t, 1.7, 1.4, u(i, t)));
    }
  }
  for (let [e, t, r, i] of [
    [-52, 96, 9, 1],
    [-84, 74, 6, 2],
    [58, 100, 8, 3],
    [92, 78, 6, 4],
    [-116, 108, 5, 5],
    [126, 104, 5, 6],
  ]) {
    let a = v(4e3 + i);
    for (let o = 0; o < r; o++) {
      let r = a() * Math.PI * 2,
        s = Math.sqrt(a()) * 17,
        c = e + Math.cos(r) * s,
        l = t + Math.sin(r) * s;
      if (Math.hypot(c, l) > 213 || Math.abs(c) < 14) continue;
      let d = 6 + a() * 4.5,
        f = T({
          x: c,
          z: l,
          h: d,
          s: 0.85 + a() * 0.5,
          seed: 4e3 + i * 13 + o,
        });
      ((f.position.y = u(c, l)),
        n.add(f),
        I(n, c, l, 1.7 + a() * 0.7, 1.4 + a() * 0.6, u(c, l)));
    }
  }
  for (let e of f)
    for (let t = 0; t < 3; t++) {
      let r = (t / 3) * Math.PI * 2 + 0.6,
        i = e.x + Math.cos(r) * e.rx * 1.22,
        a = e.z + Math.sin(r) * e.rz * 1.22;
      if (Math.hypot(i, a) > 215) continue;
      let o = T({ x: i, z: a, h: 5.4, s: 1.55, seed: 700 + t });
      ((o.position.y = u(i, a)), n.add(o), I(n, i, a, 2.6, 2.2, u(i, a)));
    }
  let E = b({ text: `大水法遗址`, w: 3.2, h: 0.9, bg: 5920592, fg: 14209730 });
  return (
    E.position.set(0, 2.2, 22),
    (E.rotation.y = Math.PI),
    n.add(E),
    n.add(_(0.35, 2, 0.35, c.stoneDark, -1.5, u(-1.5, 23) + 1, 23)),
    n.add(_(0.35, 2, 0.35, c.stoneDark, 1.5, u(1.5, 23) + 1, 23)),
    n.add(w({ w: 300, d: 300, cell: 0.5, color: 9077624, y: 0.045 })),
    n.add(O({ cx: 0, cz: 0 })),
    D(n),
    L(n),
    (n.userData = {
      district: `yuanmingyuan`,
      radius: 225,
      columns: h,
      debris: g.length,
      ponds: f.length,
      people: 0,
    }),
    n
  );
}
function J(e, t, { cx: n, cz: r, w: i, d: a, hw: o, hs: s, n: c, ry: l = 0 }) {
  let u = new d();
  (u.position.set(n, 0, r),
    (u.rotation.y = l),
    u.add(_(i, o, a, t.brickRed, 0, o / 2, 0)),
    u.add(_(i + 0.6, 0.7, a + 0.6, t.brickWarm, 0, 0.35, 0)));
  let f = 0.7;
  for (let e = 0; e <= 6; e++) {
    let n = -i / 2 + (e * i) / 6;
    (u.add(_(f, o, 0.5, t.brickWarm, n, o / 2, a / 2 + 0.2)),
      u.add(_(f, o, 0.5, t.brickWarm, n, o / 2, -a / 2 - 0.2)));
  }
  for (let e of [-1, 1])
    for (let n = 0; n <= 3; n++) {
      let r = -a / 2 + (n * a) / 3;
      u.add(_(0.5, o, f, t.brickWarm, e * (i / 2 + 0.2), o / 2, r));
    }
  let p = o * 0.62,
    m = o * 0.42;
  for (let e = 0; e < 9; e++) {
    let n = -i / 2 + 1.6 + e * ((i - 3.2) / 8);
    (u.add(_(1.5, m, 0.16, t.glassWin, n, p, a / 2 + 0.28)),
      u.add(_(1.7, 0.12, 0.2, t.frame, n, p - m / 2, a / 2 + 0.3)),
      u.add(_(1.7, 0.12, 0.2, t.frame, n, p + m / 2, a / 2 + 0.3)),
      u.add(_(0.1, m, 0.2, t.frame, n, p, a / 2 + 0.3)));
  }
  (u.add(_(4.2, o * 0.62, 0.25, t.door, 0, o * 0.31, a / 2 + 0.24)),
    u.add(_(4.8, 0.28, 0.32, t.frame, 0, o * 0.62 + 0.14, a / 2 + 0.26)));
  let h = a / c;
  for (let e = 0; e < c; e++) {
    let n = -a / 2 + e * h,
      r = Math.hypot(h, s),
      c = _(i * 1.04, 0.2, r + 0.1, t.roof, 0, o + s / 2, n + h / 2);
    ((c.rotation.x = -Math.atan2(s, h)),
      u.add(c),
      u.add(_(i * 0.96, s * 0.92, 0.14, t.glassWin, 0, o + s / 2, n + h)));
    for (let e = 0; e <= 8; e++) {
      let r = -i * 0.48 + e * ((i * 0.96) / 8);
      u.add(_(0.1, s * 0.92, 0.2, t.frame, r, o + s / 2, n + h));
    }
    u.add(_(i * 1.06, 0.14, 0.4, t.roof, 0, o + 0.05, n));
  }
  for (let e of [-1, 1])
    u.add(_(0.5, 0.5, a + 0.4, t.brickWarm, e * (i / 2 - 0.1), o + 0.25, 0));
  e.add(u);
}
function Y(e, t, n, i, a, o, s) {
  let c = new r(new h(s, o, a, 16, 8), t.brickRed);
  (c.position.set(n, a / 2, i),
    (c.castShadow = !0),
    (c.receiveShadow = !0),
    e.add(c),
    e.add(_(o * 2.8, 1.4, o * 2.8, t.brickWarm, n, 0.7, i)));
  for (let r = 1; r <= 5; r++) {
    let c = r / 6,
      l = o + (s - o) * c;
    e.add(y(l + 0.18, l + 0.18, 0.45, t.metal, n, a * c, i, 16));
  }
  (e.add(y(s + 0.5, s + 0.5, 0.7, t.brickWarm, n, a + 0.35, i, 16)),
    e.add(y(s * 0.68, s * 0.68, 1.1, t.dark, n, a + 0.75, i, 16)));
}
function X(e, t, { cx: n, cz: r, ry: i, w: a, h: o, y: s = 0.9, seed: c }) {
  let l = v(c >>> 0),
    u = new d();
  (u.position.set(n, s, r), (u.rotation.y = i));
  let f = [12149844, 8227744, 14076080, 6518879, 12950130, 10254934, 9072526],
    p = -a / 2,
    m = 0;
  for (; p < a / 2 - 0.5;) {
    let e = Math.min(1 + l() * 2.6, a / 2 - p),
      t = o * (0.45 + l() * 0.5),
      n = f[m % f.length],
      r = x(`plaster`, { color: n, roughness: 0.92, repeat: 1 }),
      i = _(e * 0.94, t, 0.1, r, p + e / 2, (l() - 0.5) * (o - t), l() * 0.06);
    ((i.rotation.z = (l() - 0.5) * 0.06), u.add(i), (p += e + 0.1), m++);
  }
  for (let e = 0; e < Math.round(a / 6); e++) {
    let t = x(`plaster`, {
        color: f[(m + e) % f.length],
        roughness: 0.92,
        repeat: 1,
      }),
      n = -a / 2 + l() * a,
      r = (l() - 0.5) * o * 0.6,
      i = _(0.25 + l() * 1.4, 0.14, 0.12, t, n, r, 0.08);
    ((i.rotation.z = (l() - 0.5) * 0.9), u.add(i));
  }
  e.add(u);
}
function Z(e, t, n, i, a, o) {
  let s = new d();
  if ((s.position.set(n, 0, i), a === 0)) {
    (s.add(_(3.2, 0.5, 3.2, t.stoneMid, 0, 0.25, 0)),
      N(s, t.metal, 0, 0.5, 0, 0, 8.4, 0, 0.14, 10));
    for (let e = 0; e < 5; e++) {
      let n = new r(new f(1.6 - e * 0.12, 0.16, 8, 20), t.metal);
      (n.position.set(0, 1.1 + e * 1.5, 0),
        (n.rotation.x = Math.PI / 2 + (o() - 0.5) * 0.3),
        (n.rotation.z = (o() - 0.5) * 0.5),
        (n.castShadow = !0),
        s.add(n));
    }
  } else if (a === 1) {
    for (let [e, n, r, i] of [
      [2.6, 1.1, 2.6, 0.55],
      [2, 1.6, 2, 1.1],
      [1.4, 1.4, 1.4, 1.6],
      [0.9, 2.2, 0.9, 2.2],
    ])
      s.add(_(e, n, r, t.metal, 0, i, 0));
    s.add(_(3.6, 0.4, 3.6, t.stoneDark, 0, 0.2, 0));
  } else {
    for (let e of [-1, 1]) s.add(_(1, 6.2, 1, t.rust, e * 2.6, 3.1, 0));
    (s.add(_(6.4, 1, 1, t.rust, 0, 6.4, 0)),
      s.add(_(1.5, 1.5, 1.5, t.metal, 0, 7.6, 0)));
    for (let e of [-1, 1]) s.add(_(1.6, 0.4, 1.6, t.stoneMid, e * 2.6, 0.2, 0));
  }
  e.add(s);
}
function Q(e, t, n, r, i, a, o, s) {
  let c = v(s >>> 0),
    l = i - n,
    u = a - r,
    d = Math.hypot(l, u),
    f = Math.atan2(l, u),
    p = Math.max(1, Math.round(d / 2));
  for (let i = 0; i < p; i++) {
    let a = (i + 0.5) / p,
      s = n + l * a,
      d = r + u * a,
      m = o * (0.94 + c() * 0.1),
      h = _(2.05, m, 0.6, i % 2 ? t.brickRed : t.brickWarm, s, m / 2, d);
    ((h.rotation.y = f), e.add(h));
    let g = _(2.1, 0.16, 0.78, t.brickWarm, s, m + 0.08, d);
    ((g.rotation.y = f), e.add(g));
  }
}
function $(t) {
  let i = new d(),
    a = (t && t.center) || [39.984, 116.493],
    o = C(t, { radiusMeters: 190, center: a }),
    c = v(7980621);
  F = null;
  let l = {
    brickRed: x(`brick`, { color: 9263941, roughness: 0.96, repeat: 4 }),
    brickWarm: x(`brick`, { color: 10132110, roughness: 0.97, repeat: 3 }),
    brickPale: x(`brick`, { color: 12170148, roughness: 0.98, repeat: 3 }),
    roof: x(`tile`, { color: 6974051, roughness: 0.94, repeat: 3 }),
    glassWin: x(`plaster`, {
      color: 9413286,
      roughness: 0.35,
      metalness: 0.35,
      repeat: 2,
    }),
    frame: x(`stone`, {
      color: 9407878,
      roughness: 0.6,
      metalness: 0.45,
      repeat: 2,
    }),
    door: x(`wood`, { color: 7293496, roughness: 0.9, repeat: 2 }),
    metal: x(`stone`, {
      color: 10132118,
      roughness: 0.45,
      metalness: 0.6,
      repeat: 2,
    }),
    rust: x(`stone`, {
      color: 9067076,
      roughness: 0.85,
      metalness: 0.2,
      repeat: 2,
    }),
    dark: x(`stone`, { color: 4144182, roughness: 0.9, repeat: 2 }),
    ground: x(`stone`, { color: 10655615, roughness: 1, repeat: 24 }),
    asphalt: x(`stone`, { color: 9275519, roughness: 1, repeat: 6 }),
    plaza: x(`stone`, { color: 11050118, roughness: 0.98, repeat: 8 }),
    leaf: x(`plaster`, { color: 5204818, roughness: 1, repeat: 3 }),
    trunk: x(`wood`, { color: 7033400, roughness: 0.95, repeat: 1 }),
    stoneMid: x(`stone`, { color: 12170148, roughness: 0.98, repeat: 2 }),
    facadeCream: x(`plaster`, { color: 13484974, roughness: 0.99, repeat: 4 }),
    facadeGrey: x(`plaster`, { color: 10855066, roughness: 1, repeat: 4 }),
    facadeBrick: x(`brick`, { color: 9856847, roughness: 0.96, repeat: 4 }),
    roofDeck: x(`stone`, { color: 8091759, roughness: 1, repeat: 4 }),
    plinth: x(`stone`, { color: 7170400, roughness: 1, repeat: 3 }),
    sidewalk: x(`stone`, { color: 10261120, roughness: 1, repeat: 8 }),
    shopA: x(`wood`, { color: 8215106, roughness: 0.9, repeat: 2 }),
    awning: x(`plaster`, { color: 12079167, roughness: 0.95, repeat: 2 }),
    glassDark: x(`plaster`, {
      color: 6584960,
      roughness: 0.4,
      metalness: 0.3,
      repeat: 2,
    }),
    contBlue: x(`stone`, {
      color: 4156812,
      roughness: 0.8,
      metalness: 0.25,
      repeat: 2,
    }),
    contYellow: x(`stone`, {
      color: 13214015,
      roughness: 0.85,
      metalness: 0.2,
      repeat: 2,
    }),
    contGreen: x(`stone`, {
      color: 5208668,
      roughness: 0.85,
      metalness: 0.2,
      repeat: 2,
    }),
  };
  (i.add(
    A({ R: 188, rings: 56, sectors: 128, mat: l.ground, height: () => 0 }),
  ),
    i.add(
      k({
        w: 96,
        d: 76,
        segX: 24,
        segZ: 20,
        cx: 0,
        cz: 8,
        y: 0.08,
        mat: l.plaza,
      }),
    ),
    j(i, o.roads, l.asphalt, 0.12, 4, null, 0.1));
  let u = [
    { x: -80, z: -58, w: 34, d: 22, ry: 0 },
    { x: -28, z: -68, w: 30, d: 20, ry: 0.05 },
    { x: 30, z: -62, w: 36, d: 24, ry: -0.04 },
    { x: 84, z: -42, w: 28, d: 20, ry: 0.1 },
    { x: -88, z: 28, w: 26, d: 20, ry: -0.06 },
    { x: -40, z: 58, w: 32, d: 22, ry: 0.03 },
    { x: 34, z: 62, w: 30, d: 22, ry: -0.05 },
    { x: 88, z: 34, w: 28, d: 20, ry: 0.08 },
    { x: 12, z: -20, w: 24, d: 16, ry: 0 },
    { x: -22, z: 20, w: 22, d: 16, ry: 0 },
  ];
  for (let e of u)
    (J(i, l, {
      cx: e.x,
      cz: e.z,
      w: e.w,
      d: e.d,
      hw: 7.2 + c() * 1.6,
      hs: 2.4 + c() * 0.8,
      n: Math.max(4, Math.round(e.d / 4.5)),
      ry: e.ry,
    }),
      I(i, e.x, e.z, e.w * 0.56, e.d * 0.56, 0));
  let f = u.map((e) => ({ x: e.x, z: e.z, r: Math.max(e.w, e.d) * 0.5 + 7 }));
  for (let e of [
    { x: -56, z: 2, h: 45, rBot: 3, rTop: 1.7 },
    { x: 62, z: -8, h: 32, rBot: 2.4, rTop: 1.4 },
  ])
    (Y(i, l, e.x, e.z, e.h, e.rBot, e.rTop), f.push({ x: e.x, z: e.z, r: 12 }));
  f.push({ x: 0, z: 8, r: 56 });
  let m = 0;
  for (let t of o.buildings) {
    let a = t.cx,
      o = t.cz,
      s = !1;
    for (let e of f)
      if (Math.hypot(a - e.x, o - e.z) < e.r) {
        s = !0;
        break;
      }
    if (
      s ||
      (t.cx > 24 && t.cz > 16) ||
      (t.cx > 46 && t.cz > -34) ||
      !t.poly ||
      t.poly.length < 3
    )
      continue;
    let c = 0,
      u = t.poly.map((e) => {
        let t = Math.hypot(e[0], e[1]);
        if ((t > c && (c = t), t > 185)) {
          let n = 185 / t;
          return [e[0] * n, e[1] * n];
        }
        return e;
      });
    if (c > 250) continue;
    let d = Math.max(3, Math.min(26, t.height || 9)),
      p = new e();
    u.forEach(([e, t], n) => (n ? p.lineTo(e, -t) : p.moveTo(e, -t)));
    let h = new n(p, { depth: d, bevelEnabled: !1, curveSegments: 1 });
    h.rotateX(-Math.PI / 2);
    let g = [
        l.facadeCream,
        l.facadeGrey,
        l.facadeBrick,
        l.brickPale,
        l.brickWarm,
      ],
      v = Math.floor(Math.abs(t.cx * 3.1 + t.cz * 7.7) % g.length),
      y = new r(h, t.kind === `commercial` ? l.facadeGrey : g[v]);
    ((y.castShadow = !0), (y.receiveShadow = !0), i.add(y));
    let b = P(u);
    (i.add(_(b.w + 1, 0.9, b.d + 1, l.plinth, b.cx, 0.45, b.cz)),
      I(i, b.cx, b.cz, b.w * 0.55 + 1.4, b.d * 0.55 + 1.4, 0));
    let x = b.w + 0.3,
      S = b.d + 0.3,
      C = 0;
    for (
      ;
      Math.hypot(Math.abs(b.cx) + x / 2, Math.abs(b.cz) + S / 2) > 186 &&
      C++ < 60 &&
      ((x *= 0.93), (S *= 0.93), !(x < 2 || S < 2));
    );
    if (x >= 2 && S >= 2) {
      i.add(_(x - 0.6, 0.18, S - 0.6, l.roofDeck, b.cx, d + 0.16, b.cz));
      for (let [e, t, n, r] of [
        [0, S / 2 - 0.25, x, 0.5],
        [0, -S / 2 + 0.25, x, 0.5],
        [x / 2 - 0.25, 0, 0.5, S],
        [-x / 2 + 0.25, 0, 0.5, S],
      ])
        i.add(_(n, 0.55, r, l.plinth, b.cx + e, d + 0.3, b.cz + t));
      if (b.w > 11 && b.d > 9 && d > 8) {
        let e = 1.5 + (Math.abs(b.cx + b.cz) % 5) * 0.5;
        (i.add(
          _(
            3.6,
            e,
            2.8,
            l.stoneMid,
            b.cx + b.w * 0.18,
            d + e / 2 + 0.3,
            b.cz - b.d * 0.16,
          ),
        ),
          i.add(
            _(
              1.6,
              1.2,
              1.6,
              l.metal,
              b.cx - b.w * 0.22,
              d + 0.9,
              b.cz + b.d * 0.2,
            ),
          ));
      }
    }
    if (b.w > 5 && b.d > 5) {
      let e = Math.min(6, Math.max(1, Math.round(d / 3.4))),
        t = Math.min(5, Math.max(2, Math.round(b.w / 3.4))),
        n = Math.min(5, Math.max(2, Math.round(b.d / 3.4)));
      for (let r = 0; r < e; r++) {
        let e = 1.7 + r * 3.4;
        if (e > d - 1.2) break;
        for (let n = 0; n < t; n++) {
          let r = b.minX + (n + 0.5) * (b.w / t);
          d > 14
            ? (Math.hypot(r, b.maxZ + 0.06) <= 188 &&
                i.add(
                  _(
                    b.w / t - 0.5,
                    1.5,
                    0.12,
                    l.glassDark || l.glassWin,
                    r,
                    e,
                    b.maxZ + 0.06,
                  ),
                ),
              Math.hypot(r, b.minZ - 0.06) <= 188 &&
                i.add(
                  _(
                    b.w / t - 0.5,
                    1.5,
                    0.12,
                    l.glassDark || l.glassWin,
                    r,
                    e,
                    b.minZ - 0.06,
                  ),
                ))
            : (Math.hypot(r, b.maxZ + 0.08) <= 188 &&
                i.add(_(1.1, 1.3, 0.14, l.glassWin, r, e, b.maxZ + 0.08)),
              Math.hypot(r, b.minZ - 0.08) <= 188 &&
                i.add(_(1.1, 1.3, 0.14, l.glassWin, r, e, b.minZ - 0.08)));
        }
        for (let t = 0; t < n; t++) {
          let r = b.minZ + (t + 0.5) * (b.d / n);
          (Math.hypot(b.maxX + 0.08, r) <= 188 &&
            i.add(_(0.14, 1.3, 1.1, l.glassWin, b.maxX + 0.08, e, r)),
            Math.hypot(b.minX - 0.08, r) <= 188 &&
              i.add(_(0.14, 1.3, 1.1, l.glassWin, b.minX - 0.08, e, r)));
        }
      }
    }
    m++;
  }
  (Q(i, l, -130, -96, -130, 96, 2.4, 9001),
    Q(i, l, -130, 96, 130, 96, 2.4, 9002),
    Q(i, l, 130, 96, 130, -96, 2.4, 9003),
    Q(i, l, 130, -96, -130, -96, 2.4, 9004),
    Q(i, l, -60, -30, -60, 40, 2.2, 9005),
    Q(i, l, 58, -28, 58, 40, 2.2, 9006));
  for (let e of [
    [
      [-80, 6.4, -46],
      [-28, 6.4, -56],
      [30, 6.4, -50],
    ],
    [
      [-88, 5.8, 18],
      [-40, 5.8, 46],
      [34, 5.8, 50],
    ],
    [
      [12, 8, -20],
      [-56, 8, 2],
    ],
    [
      [12, 7.4, -20],
      [62, 7.4, -8],
    ],
    [
      [-56, 9, 2],
      [-80, 9, -58],
    ],
    [
      [62, 8.6, -8],
      [84, 8.6, -42],
    ],
  ]) {
    for (let t = 0; t < e.length - 1; t++) {
      let n = e[t],
        r = e[t + 1];
      (N(i, l.metal, n[0], n[1], n[2], r[0], r[1], r[2], 0.28, 10),
        N(
          i,
          l.rust,
          n[0],
          n[1] - 0.55,
          n[2],
          r[0],
          r[1] - 0.55,
          r[2],
          0.16,
          8,
        ));
    }
    for (let t = 0; t < e.length; t++) {
      let n = e[t];
      (N(i, l.frame, n[0], 0, n[2], n[0], n[1] - 0.3, n[2], 0.16, 8),
        i.add(_(0.7, 0.4, 0.7, l.stoneMid, n[0], 0.2, n[2])));
    }
  }
  (X(i, l, { cx: -80, cz: -46.8, ry: 0, w: 30, h: 5.2, y: 1.4, seed: 6001 }),
    X(i, l, { cx: 30, cz: -49.8, ry: 0, w: 32, h: 5.4, y: 1.4, seed: 6002 }),
    X(i, l, { cx: -40, cz: 69.2, ry: 0, w: 28, h: 5, y: 1.3, seed: 6003 }),
    X(i, l, { cx: 34, cz: 73.2, ry: 0, w: 26, h: 5, y: 1.3, seed: 6004 }),
    X(i, l, { cx: 88, cz: 44.2, ry: 0, w: 24, h: 4.6, y: 1.2, seed: 6005 }),
    Z(i, l, -12, 12, 0, c),
    Z(i, l, 0, 2, 1, c),
    Z(i, l, 13, 12, 2, c));
  for (let e = -3; e <= 3; e++)
    i.add(_(1.2, 0.14, 66, l.stoneMid, e * 12, 0.14, 8));
  for (let e of [-1, 1])
    (i.add(_(4.6, 0.1, 132, l.sidewalk, e * 12.2, 0.13, 16)),
      i.add(_(4.6, 0.1, 132, l.sidewalk, e * 30, 0.13, 16)));
  for (let e of [-1, 1])
    i.add(_(140, 0.1, 4.6, l.sidewalk, 0, 0.13, 8 + e * 48));
  for (let [e, t, n, r] of [
    [100, 1.4, 0, -31],
    [100, 1.4, 0, 47],
    [1.4, 80, -51, 8],
    [1.4, 80, 51, 8],
  ])
    i.add(_(e, 0.16, t, l.plinth, n, 0.16, r));
  for (let [e, t, n, r] of [
    [-34, 26, 0.12, `contBlue`],
    [-34, 20, 0.12, `contYellow`],
    [30, -6, -0.2, `contGreen`],
    [20, 30, 0.05, `contBlue`],
    [-16, -14, 0, `contYellow`],
  ]) {
    let a = _(6.1, 2.6, 2.44, l[r], e, 1.3, t);
    ((a.rotation.y = n), i.add(a));
    let o = _(6.2, 0.18, 2.5, l.metal, e, 2.62, t);
    ((o.rotation.y = n), i.add(o), I(i, e, t, 3.6, 2, 0));
  }
  let g = [
    [-24, 36, l.awning],
    [26, 34, l.contGreen],
    [-6, 40, l.awning],
  ];
  for (let [e, t, n] of g) {
    i.add(_(5.4, 2.9, 4, l.shopA, e, 1.45, t));
    let r = _(6.2, 0.3, 4.8, n, e, 3.05, t);
    ((r.rotation.x = 0.06),
      i.add(r),
      i.add(_(5.4, 0.5, 0.3, l.frame, e, 3.5, t + 2.2)),
      I(i, e, t, 3.4, 2.6, 0));
  }
  for (let e = 0; e < 8; e++) {
    let t = (e / 8) * Math.PI * 2,
      n = Math.cos(t) * 40,
      a = 8 + Math.sin(t) * 30;
    if (Math.abs(n) > 46) continue;
    let o = _(2.2, 0.42, 0.7, l.shopA, n, 0.55, a);
    if (
      ((o.rotation.y = -t),
      i.add(o),
      i.add(_(0.2, 0.55, 0.6, l.frame, n, 0.28, a)),
      e % 2 == 0)
    ) {
      i.add(_(3.2, 0.6, 3.2, l.stoneMid, n * 1.06, 0.3, a * 1.02));
      let e = new r(new p(1.15, 8, 6), l.leaf);
      (e.position.set(n * 1.06, 1.1, a * 1.02), i.add(e));
    }
  }
  for (let e = -3; e <= 3; e++)
    i.add(_(0.5, 0.14, 74, l.plinth, e * 12, 0.15, 8));
  for (let e = -2; e <= 2; e++)
    i.add(_(94, 0.14, 0.5, l.plinth, 0, 0.15, 8 + e * 12));
  (i.add(y(11.5, 12.2, 0.55, l.stoneMid, 0, 0.3, 6, 40)),
    i.add(y(10.6, 10.6, 0.2, l.gravel || l.sidewalk, 0, 0.62, 6, 40)));
  for (let e = 0; e < 16; e++) {
    let t = (e / 16) * Math.PI * 2;
    i.add(
      _(
        1.5,
        0.55,
        0.55,
        l.stoneMid,
        Math.cos(t) * 11,
        0.72,
        6 + Math.sin(t) * 11,
      ),
    );
  }
  let S = new d();
  (S.position.set(38, 0, 30),
    (S.rotation.y = -0.5),
    S.add(_(11, 2.6, 3, l.dark, 0, 2.5, 0)),
    S.add(_(4.4, 3.4, 2.9, l.rust, 4.2, 3, 0)),
    S.add(_(3, 2.2, 2.7, l.rust, -4.6, 2.6, 0)),
    S.add(y(0.42, 0.5, 1.5, l.dark, -5, 4.6, 0, 10)),
    S.add(_(11.4, 0.35, 3.3, l.metal, 0, 3.95, 0)));
  for (let e of [-3.6, -2.2, 3, 4.4])
    for (let t of [-1.55, 1.55]) {
      let n = new r(new h(0.72, 0.72, 0.34, 12), l.dark);
      ((n.rotation.x = Math.PI / 2), n.position.set(e, 0.72, t), S.add(n));
    }
  (i.add(S),
    I(i, 38, 30, 7.2, 3.4, 0),
    i.add(_(13, 0.3, 5.6, l.plinth, 38, 0.16, 30)));
  for (let [e, t, n, a] of [
    [-3.4, 62, 0.02, `contBlue`],
    [3.6, 52, 0, `contYellow`],
    [-3.2, 96, 0.03, `facadeCream`],
    [4, 108, 0.04, `contGreen`],
    [26, -34, 0.5, `contBlue`],
  ]) {
    let o = _(2.1, 1.5, 4.6, l[a], e, 0.95, t);
    ((o.rotation.y = n), i.add(o));
    let s = _(2, 1, 2.2, l.glassWin, e, 1.95, t + 0.8);
    ((s.rotation.y = n), i.add(s));
    for (let a of [-0.85, 0.85])
      for (let o of [-1.5, 1.5]) {
        let s = new r(new h(0.34, 0.34, 0.24, 10), l.dark);
        ((s.rotation.z = Math.PI / 2),
          s.position.set(e + Math.cos(n) * a, 0.34, t + o),
          i.add(s));
      }
    I(i, e, t, 1.7, 2.6, 0);
  }
  let E = [
    [-17, 20, l.awning],
    [17, 20, l.contYellow],
    [-17, -8, l.contGreen],
    [17, -8, l.contBlue],
    [-2, 26, l.awning],
    [34, 8, l.contYellow],
  ];
  for (let [e, t, n] of E) {
    i.add(y(0.12, 0.12, 2.6, l.frame, e, 1.3, t, 8));
    let a = new r(new s(2.5, 0.9, 8), n);
    (a.position.set(e, 2.7, t),
      i.add(a),
      i.add(_(2.4, 0.12, 1.1, l.shopA, e, 0.86, t)),
      i.add(_(0.14, 0.8, 0.14, l.frame, e - 0.9, 0.43, t)),
      i.add(_(0.14, 0.8, 0.14, l.frame, e + 0.9, 0.43, t)),
      I(i, e, t, 2.6, 1.6, 0.1));
  }
  for (let e = 0; e < 6; e++) {
    let t = 20 + e * 13;
    for (let e of [-12.2, 12.2]) {
      i.add(_(1.3, 0.62, 1.3, l.shopA, e, 0.31, t));
      let n = new r(new p(0.75, 8, 6), l.leaf);
      (n.position.set(e, 1, t), i.add(n));
    }
  }
  (X(i, l, { cx: -14, cz: -26, ry: 0, w: 22, h: 4.4, y: 1.1, seed: 6101 }),
    i.add(_(22.4, 4.6, 0.5, l.brickWarm, -14, 2.3, -26.4)),
    X(i, l, { cx: 19, cz: 44, ry: 0, w: 18, h: 4.2, y: 1, seed: 6102 }),
    i.add(_(18.4, 4.4, 0.5, l.brickWarm, 19, 2.2, 44.4)));
  let R = b({ text: `798 艺术区`, w: 4.5, h: 1.1, bg: 9263941, fg: 15260872 });
  (R.position.set(0, 2.6, 30),
    (R.rotation.y = Math.PI),
    i.add(R),
    i.add(_(0.4, 2.4, 0.4, l.frame, -2.2, 1.2, 30)),
    i.add(_(0.4, 2.4, 0.4, l.frame, 2.2, 1.2, 30)));
  for (let e of [-1, 1]) i.add(_(0.9, 8, 0.9, l.rust, e * 7, 4, 88));
  i.add(_(15.5, 1.1, 1.1, l.rust, 0, 8.4, 88));
  let z = 0;
  for (let e of o.roads) {
    let t = e.pts || [];
    for (let e = 0; e < t.length; e++) {
      let [n, r] = t[e];
      if (e % 3 != 0 || Math.hypot(n, r) > 176) continue;
      let a = t[Math.min(e + 1, t.length - 1)][0] - t[Math.max(e - 1, 0)][0],
        o = t[Math.min(e + 1, t.length - 1)][1] - t[Math.max(e - 1, 0)][1],
        s = Math.hypot(a, o) || 1;
      for (let e of [-1, 1]) {
        let t = n + (o / s) * 5.2 * e,
          c = r - (a / s) * 5.2 * e;
        if (Math.hypot(t, c) > 180) continue;
        let l = (((t * 13.7 + c * 7.3) % 1) + 1) % 1,
          u = T({ x: t, z: c, h: 6 + l * 3.5, s: 0.85 + l * 0.4, seed: z + 1 });
        (i.add(u), z++);
      }
    }
  }
  for (let [e, t] of [
    [-40, -22],
    [40, -22],
    [-40, 40],
    [42, 44],
  ]) {
    for (let n = 0; n < 3; n++) {
      let r = (n / 3) * Math.PI * 2 + 0.4,
        a = e + Math.cos(r) * 3.4,
        o = t + Math.sin(r) * 3.4;
      (i.add(
        T({ x: a, z: o, h: 8.4 + n * 0.6, s: 1.15, seed: 900 + e + t + n }),
      ),
        I(i, a, o, 2, 1.8, 0));
    }
    i.add(_(11, 0.5, 11, l.stoneMid, e, 0.25, t));
  }
  for (let [e, t, n] of M(30, 46, 170, 2201, (e, t) => {
    for (let n of f) if (Math.hypot(e - n.x, t - n.z) < n.r * 0.9) return !0;
    return !1;
  }))
    i.add(T({ x: e, z: t, h: 6 + n * 3.6, s: 0.9 + n * 0.3, seed: 500 + z++ }));
  for (let e of o.roads) {
    let t = e.pts || [];
    for (let e = 1; e < t.length; e += 5) {
      let [n, r] = t[e];
      Math.hypot(n, r) > 178 ||
        (N(i, l.frame, n, 0, r, n, 5.2, r, 0.12, 8),
        i.add(_(0.5, 0.3, 0.5, l.stoneMid, n, 0.15, r)),
        i.add(_(0.9, 0.22, 0.4, l.frame, n + 0.45, 5.2, r)),
        i.add(_(0.6, 0.18, 0.34, l.glassWin, n + 0.62, 5.02, r)));
    }
  }
  return (
    i.add(w({ w: 320, d: 320, cell: 1, color: 10262156, y: 0.035 })),
    i.add(O({ cx: 0, cz: 0 })),
    D(i),
    L(i),
    (i.userData = {
      district: `798`,
      radius: 190,
      factories: u.length,
      osmBuildings: m,
      trees: z,
      people: 0,
    }),
    i
  );
}
export { $ as build798, q as buildYuanmingyuan };

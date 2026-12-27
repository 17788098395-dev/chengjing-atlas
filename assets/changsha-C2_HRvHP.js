import {
  $ as e,
  D as t,
  I as n,
  J as r,
  L as i,
  O as a,
  X as o,
  b as s,
  d as c,
  et as l,
  f as u,
  k as d,
  l as f,
  ot as p,
  p as m,
  tt as h,
  u as g,
  x as _,
  y as v,
  z as y,
} from "./three-vendor-DY0bgGWj.js";
import { B as b, E as x, F as S, O as C } from "./index-B4hg1884.js";
import {
  a as w,
  n as T,
  r as E,
  s as D,
  t as O,
} from "./materials-XGWtRqu5.js";
import { n as k } from "./roof-C8oXb6Q0.js";
import { t as A } from "./real-dims-Dd9ROfQs.js";
var j = new Map();
function M(e, t) {
  let n = e + `|` + t;
  if (j.has(n)) return j.get(n);
  let i = document.createElement(`canvas`);
  i.width = i.height = 256;
  let a = i.getContext(`2d`);
  ((a.fillStyle = `#` + (e >>> 0).toString(16).padStart(6, `0`)),
    a.fillRect(0, 0, 256, 256));
  let o = 256 / 6;
  for (let t = 0; t < 6; t++)
    for (let n = 0; n < 6; n++) {
      let r = ((t * 7 + n * 13) % 5) - 2;
      ((a.fillStyle = `rgb(${Math.max(0, Math.min(255, ((e >> 16) & 255) + r * 4))},${Math.max(0, Math.min(255, ((e >> 8) & 255) + r * 3))},${Math.max(0, Math.min(255, (e & 255) + r * 3))})`),
        a.fillRect(
          t * o + 1,
          n * o + 1,
          40.666666666666664,
          40.666666666666664,
        ));
    }
  ((a.strokeStyle = `rgba(60,52,42,0.55)`), (a.lineWidth = 2.4));
  for (let e = 0; e <= 6; e++)
    (a.beginPath(),
      a.moveTo(e * o, 0),
      a.lineTo(e * o, 256),
      a.stroke(),
      a.beginPath(),
      a.moveTo(0, e * o),
      a.lineTo(256, e * o),
      a.stroke());
  let s = new m(i);
  ((s.wrapS = s.wrapT = r), (s.anisotropy = 4));
  let c = new y({ color: 15657180, map: s, roughness: 0.96, metalness: 0 });
  return ((c.userData.unit = 6 * t), j.set(n, c), c);
}
function N(
  e,
  t,
  n,
  i,
  { color: a = 11840408, cell: o = 0.7, y: s = 0, thick: c = 0.1 } = {},
) {
  let l = M(a, o),
    u = Math.max(1, Math.round(e / l.userData.unit)),
    d = Math.max(1, Math.round(t / l.userData.unit)),
    f = a + `|` + o + `|` + u + `|` + d,
    p = j.get(f);
  p ||
    ((p = l.clone()),
    (p.map = l.map.clone()),
    (p.map.wrapS = p.map.wrapT = r),
    p.map.repeat.set(u, d),
    (p.map.needsUpdate = !0),
    j.set(f, p));
  let m = x(e, c, t, p, n, s + c / 2, i);
  return ((m.receiveShadow = !0), m);
}
function P({
  cx: e,
  cz: t,
  w: n,
  d: r,
  cols: i,
  rows: a,
  colorA: o,
  colorB: s,
  cell: c = 1.2,
  y: l = 0.1,
  thick: u = 0.07,
}) {
  let f = new d(),
    p = n / i,
    m = r / a;
  for (let d = 0; d < i; d++)
    for (let i = 0; i < a; i++) {
      let a = (d + i) % 2 ? o : s;
      f.add(
        N(
          p - 0.08,
          m - 0.08,
          e - n / 2 + (d + 0.5) * p,
          t - r / 2 + (i + 0.5) * m,
          { color: a, cell: c, y: l, thick: u },
        ),
      );
    }
  return f;
}
function F({
  cx: e,
  cz: t,
  w: n,
  d: r,
  cols: i,
  rows: a,
  y: o = 0.16,
  color: s = 7037781,
  sw: c = 0.5,
}) {
  let l = new d(),
    u = E(`stone`, { color: s, roughness: 0.95, repeat: 1 });
  for (let a = 1; a < i; a++)
    l.add(x(c, 0.04, r, u, e - n / 2 + (a * n) / i, o, t));
  for (let i = 1; i < a; i++)
    l.add(x(n, 0.04, c, u, e, o, t - r / 2 + (i * r) / a));
  return l;
}
var I = null;
function L() {
  if (I) return I;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 2.56, 32, 32, 32);
  return (
    n.addColorStop(0, `rgba(46,34,24,0.62)`),
    n.addColorStop(0.5, `rgba(46,34,24,0.34)`),
    n.addColorStop(1, `rgba(46,34,24,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64),
    (I = new m(e)),
    (I.colorSpace = o),
    I
  );
}
function ee(e) {
  if (!e.length) return null;
  let t = [],
    r = [],
    o = [],
    s = 0;
  for (let n of e) {
    let {
        x: e,
        z: i,
        w: a,
        d: c,
        y: l = 0.16,
        dx: u = -0.06,
        dz: d = -0.04,
      } = n,
      f = e + u * a,
      p = i + d * c,
      m = a / 2,
      h = c / 2;
    (t.push(f - m, l, p - h, f + m, l, p - h, f + m, l, p + h, f - m, l, p + h),
      r.push(0, 0, 1, 0, 1, 1, 0, 1),
      o.push(s, s + 1, s + 2, s, s + 2, s + 3),
      (s += 4));
  }
  let l = new u();
  (l.setAttribute(`position`, new a(t, 3)),
    l.setAttribute(`uv`, new a(r, 2)),
    l.setIndex(o));
  let d = new Float32Array(t.length);
  for (let e = 1; e < d.length; e += 3) d[e] = 1;
  l.setAttribute(`normal`, new c(d, 3));
  let f = new i({ map: L(), transparent: !0, opacity: 0.9, depthWrite: !1 }),
    p = new n(l, f);
  return ((p.renderOrder = 3), (p.frustumCulled = !1), p);
}
function R(e, { h: t = 3, thick: n = 0.8, bodyColor: r = 10369839 } = {}) {
  let i = new d(),
    a = E(`plaster`, { color: r, roughness: 0.93, repeat: 3 }),
    o = E(`tile`, { color: 13146670, roughness: 0.82, repeat: 3 }),
    s = E(`tile`, { color: 9068319, roughness: 0.86, repeat: 3 }),
    c = E(`stone`, { color: 10261378, roughness: 0.96, repeat: 3 }),
    l = Math.max(0.6, t - 0.52);
  for (let t = 0; t < e.length - 1; t++) {
    let [r, u] = e[t],
      [d, f] = e[t + 1],
      p = Math.hypot(d - r, f - u);
    if (p < 0.05) continue;
    let m = Math.atan2(-(f - u), d - r),
      h = (r + d) / 2,
      g = (u + f) / 2,
      _ = x(p, l, n, a, h, l / 2, g);
    ((_.rotation.y = m), i.add(_));
    let v = x(p, 0.45, n + 0.28, c, h, 0.225, g);
    ((v.rotation.y = m), i.add(v));
    let y = x(p, 0.34, n + 0.55, o, h, l + 0.17, g);
    ((y.rotation.y = m), i.add(y));
    let b = x(p, 0.18, n + 0.2, s, h, l + 0.43, g);
    ((b.rotation.y = m), i.add(b));
  }
  return i;
}
function z({
  text: e,
  w: t = 0.95,
  h: r = 3.4,
  bg: i = 11773572,
  fg: a = 2377791,
  depth: s = 0.12,
} = {}) {
  let c = [...e],
    l = Math.round((160 * r) / t),
    u = document.createElement(`canvas`);
  ((u.width = 160), (u.height = l));
  let d = u.getContext(`2d`);
  ((d.fillStyle = `#` + new v(i).getHexString()), d.fillRect(0, 0, 160, l));
  let f = S(e.length * 131 + c.length * 17);
  for (let e = 0; e < 220; e++)
    ((d.fillStyle = `rgba(90,82,66,${(f() * 0.1).toFixed(3)})`),
      d.fillRect(f() * 160, f() * l, 1 + f() * 3, 1 + f() * 3));
  ((d.strokeStyle = `rgba(120,104,78,0.85)`),
    (d.lineWidth = 4),
    d.strokeRect(2, 2, 156, l - 4),
    (d.font = `bold ${Math.min(115, Math.floor((l / c.length) * 0.78))}px "Noto Serif SC", "Songti SC", serif`),
    (d.fillStyle = `#` + new v(a).getHexString()),
    (d.textAlign = `center`),
    (d.textBaseline = `middle`));
  for (let e = 0; e < c.length; e++)
    d.fillText(c[e], 80, (l * (e + 0.5)) / c.length);
  let p = new m(u);
  ((p.colorSpace = o), (p.anisotropy = 4));
  let h = new y({ map: p, roughness: 0.82 }),
    _ = new y({ color: i, roughness: 0.9 }),
    b = new n(new g(t, r, s), [_, _, _, _, h, h]);
  return ((b.castShadow = !0), (b.receiveShadow = !0), b);
}
function te(e, t, n, r, i, a) {
  let o = D({ w: e, steps: t, rise: n, tread: r, mat: a });
  return ((o.rotation.y = Math.PI), o.position.set(0, 0, i + t * r), o);
}
function B(e, { h: t = 0.95, post: n = 1.9, mat: r } = {}) {
  let i = new d(),
    a = r || E(`stone`, { color: 11708563, roughness: 0.9, repeat: 2 }),
    o = Math.max(2, Math.round(e / n));
  for (let n = 0; n <= o; n++) {
    let r = -e / 2 + (n * e) / o;
    i.add(x(0.15, t, 0.15, a, r, t / 2, 0));
  }
  return (
    i.add(x(e, 0.12, 0.19, a, 0, t - 0.06, 0)),
    i.add(x(e, 0.07, 0.12, a, 0, t * 0.5, 0)),
    i
  );
}
function V(e, t, r = 1) {
  let i = new d(),
    a = E(`stone`, { color: 11050636, roughness: 0.95, repeat: 1 });
  (i.add(x(0.78 * r, 0.16 * r, 0.78 * r, a, 0, 0.08 * r, 0)),
    i.add(x(0.62 * r, 0.16 * r, 0.62 * r, a, 0, 0.24 * r, 0)),
    i.add(C(0.13 * r, 0.18 * r, 0.82 * r, a, 0, 0.71 * r, 0, 8)),
    i.add(x(0.52 * r, 0.44 * r, 0.52 * r, a, 0, 1.34 * r, 0)));
  let o = new n(new s(0.44 * r, 0.32 * r, 4), a);
  return (
    (o.position.y = 1.72 * r),
    (o.rotation.y = Math.PI / 4),
    (o.castShadow = !0),
    i.add(o),
    i.add(b(0.09 * r, a, 0, 1.94 * r, 0, 8)),
    i.position.set(e, 0, t),
    i
  );
}
function H(e, t, n = 1) {
  let r = new d(),
    i = ce;
  for (let e of [0, 2.094, 4.189])
    r.add(
      C(
        0.13 * n,
        0.16 * n,
        0.55 * n,
        i,
        Math.cos(e) * 0.85 * n,
        0.275 * n,
        Math.sin(e) * 0.85 * n,
        8,
      ),
    );
  return (
    r.add(C(1.05 * n, 1.2 * n, 1.5 * n, i, 0, 1.3 * n, 0, 14)),
    r.add(C(1.22 * n, 1.05 * n, 0.28 * n, i, 0, 2.19 * n, 0, 14)),
    r.add(C(0.22 * n, 1.24 * n, 0.62 * n, i, 0, 2.64 * n, 0, 14)),
    r.add(b(0.2 * n, i, 0, 3 * n, 0, 10)),
    r.position.set(e, 0, t),
    r
  );
}
function U(e, t, r = 1, i = 1) {
  let a = new d(),
    o = S(i * 37 + 11),
    s = E(`wood`, { color: 7031344, roughness: 0.95, repeat: 1 });
  (a.add(C(0.24 * r, 0.46 * r, 5 * r, s, 0, 2.5 * r, 0, 8)),
    a.add(C(0.11 * r, 0.19 * r, 2.2 * r, s, 0.5 * r, 5.6 * r, 0.2 * r, 6)),
    a.add(C(0.1 * r, 0.17 * r, 2 * r, s, -0.45 * r, 5.5 * r, -0.25 * r, 6)));
  let c = E(`plaster`, { color: 14265938, roughness: 0.9, repeat: 1 });
  for (let [e, t, i, s] of [
    [0, 5.6, 0, 2.6],
    [-1.4, 6.4, 0.6, 1.9],
    [1.45, 6.6, -0.5, 1.8],
    [0.2, 7.6, 0.2, 1.4],
  ]) {
    let l = new n(new h(s * r * (0.94 + o() * 0.12), 9, 7), c);
    (l.position.set(e * r, t * r, i * r),
      (l.castShadow = !0),
      (l.receiveShadow = !0),
      a.add(l));
  }
  return (a.position.set(e, 0, t), a);
}
function W(e, t, r = 4.2) {
  let i = new d(),
    a = oe;
  (i.add(C(0.2, 0.26, 0.28, a, 0, 0.14, 0, 8)),
    i.add(C(0.085, 0.12, r, a, 0, r / 2, 0, 6)));
  let o = new n(new g(0.48, 0.64, 0.48), se);
  ((o.position.y = r + 0.3), (o.castShadow = !0), i.add(o));
  let c = new n(new s(0.44, 0.3, 4), a);
  return (
    (c.position.y = r + 0.74),
    (c.rotation.y = Math.PI / 4),
    i.add(c),
    i.position.set(e, 0, t),
    i
  );
}
function G(e, t, n = 0) {
  let r = new d(),
    i = E(`wood`, { color: 10119742, roughness: 0.9, repeat: 1 }),
    a = E(`stone`, {
      color: 6249042,
      roughness: 0.7,
      metalness: 0.2,
      repeat: 1,
    });
  return (
    r.add(x(2, 0.12, 0.52, i, 0, 0.45, 0)),
    r.add(x(0.12, 0.45, 0.44, a, -0.82, 0.225, 0)),
    r.add(x(0.12, 0.45, 0.44, a, 0.82, 0.225, 0)),
    r.add(x(2, 0.1, 0.1, i, 0, 0.74, -0.22)),
    (r.rotation.y = n),
    r.position.set(e, 0, t),
    r
  );
}
function K(
  e,
  t,
  n,
  r,
  { h: i = 0.55, kind: a = `ginkgo`, s: o = 1, seed: s = 3 } = {},
) {
  let c = new d(),
    l = E(`stone`, { color: 11247755, roughness: 0.95, repeat: 2 });
  return (
    c.add(x(n, i, r, l, 0, i / 2, 0)),
    c.add(
      x(
        n + 0.18,
        0.13,
        r + 0.18,
        E(`stone`, { color: 9274484, roughness: 0.95, repeat: 2 }),
        0,
        i - 0.02,
        0,
      ),
    ),
    c.add(
      x(
        n - 0.55,
        0.12,
        r - 0.55,
        E(`plaster`, { color: 5129013, roughness: 1, repeat: 1 }),
        0,
        i + 0.02,
        0,
      ),
    ),
    a === `ginkgo`
      ? c.add(U(0, 0, o, s))
      : a === `tree` && c.add(q(0, 0, o, s)),
    c.position.set(e, 0, t),
    c
  );
}
function ne(e, t, n, { w: r = 1.6, h: i = 0.85, ry: a = 0 } = {}) {
  let o = new d(),
    s = E(`plaster`, { color: 6519116, roughness: 0.95, repeat: 2 });
  return (
    o.add(x(n, i, r, s, 0, i / 2, 0)),
    o.add(
      x(
        n + 0.1,
        0.12,
        r + 0.12,
        E(`plaster`, { color: 5597503, roughness: 0.95, repeat: 2 }),
        0,
        i + 0.02,
        0,
      ),
    ),
    (o.rotation.y = a),
    o.position.set(e, 0, t),
    o
  );
}
function re(e, t, n, r, i, { h: a = 0.85, color: o = 9274488 } = {}) {
  let s = new d(),
    c = E(`stone`, { color: o, roughness: 0.8, repeat: 1 });
  for (let o = 0; o < i; o++) {
    let l = i === 1 ? 0.5 : o / (i - 1),
      u = e + (n - e) * l,
      d = t + (r - t) * l;
    (s.add(C(0.09, 0.11, a, c, u, a / 2, d, 8)), s.add(b(0.11, c, u, a, d, 8)));
  }
  return s;
}
function ie(e, t, n = 15) {
  let r = new d(),
    i = E(`stone`, { color: 11576978, roughness: 0.9, repeat: 2 }),
    a = le;
  return (
    r.add(x(2.4, 0.7, 2.4, i, 0, 0.35, 0)),
    r.add(C(0.1, 0.14, n, a, 0, n / 2 + 0.7, 0, 8)),
    r.add(x(2.4, 1.5, 0.06, X, 1.22, n - 0.9, 0)),
    r.position.set(e, 0, t),
    r
  );
}
function q(e, t, r = 1, i = 1) {
  let a = new d(),
    o = S(i * 17 + 3),
    s = E(`wood`, { color: 7031344, roughness: 0.95, repeat: 1 });
  a.add(C(0.16 * r, 0.24 * r, 2.4 * r, s, 0, 1.2 * r, 0, 7));
  let c = E(`plaster`, {
      color: i % 2 ? 7309904 : 8229975,
      roughness: 0.9,
      repeat: 1,
    }),
    l = new n(new h(1.7 * r, 8, 6), c);
  ((l.position.y = 3.1 * r), (l.castShadow = !0), a.add(l));
  let u = new n(new h(1.15 * r, 8, 6), c);
  return (
    u.position.set(0.5 * r, 4.1 * r, 0.3 * r),
    (u.castShadow = !0),
    a.add(u),
    a.position.set(e, 0, t),
    (a.rotation.y = o() * 6.28),
    a
  );
}
function J(e, t, n) {
  return e > n.x0 && e < n.x1 && t > n.z0 && t < n.z1;
}
function Y(e, t, n) {
  for (let r of n) if (J(e, t, r)) return !0;
  return !1;
}
function ae({
  x0: e,
  x1: t,
  z0: n,
  z1: r,
  step: i = 30,
  seed: a = 1,
  avoid: o = [],
  radius: s = 210,
  palette: c = [14207408, 13482393, 12888200, 13811362],
  keep: l = 0.62,
  roofRows: u = 4,
  roofCols: f = 6,
  minH: p = 3.4,
  maxH: m = 8,
}) {
  let h = new d(),
    g = S(a);
  for (let a = e; a <= t; a += i)
    for (let e = n; e <= r; e += i) {
      let t = a + (g() - 0.5) * i * 0.34,
        n = e + (g() - 0.5) * i * 0.34,
        r = g(),
        m = g();
      if ((g(), Math.hypot(t, n) > s)) continue;
      let _ = g(),
        v = g(),
        y = g(),
        b = g(),
        S = g(),
        C = g(),
        w = g();
      if (r > l || m > l || Y(t, n, o)) continue;
      let T = S > 0.5,
        D = 8 + _ * 6,
        O = 8 + v * 5,
        A = T ? p + 3 + y * 1.6 : p + y * 0.9,
        j = c[Math.floor(b * c.length)],
        M = new d(),
        N = E(`plaster`, { color: j, roughness: 0.93, repeat: 2 });
      (M.add(x(D, A, O, N, 0, A / 2, 0)),
        M.add(
          x(
            D + 0.3,
            0.22,
            O + 0.3,
            E(`stone`, { color: 10129536, roughness: 0.95, repeat: 2 }),
            0,
            0.11,
            0,
          ),
        ));
      let P = k({
        w: D,
        d: O,
        h: 1.9 + y * 0.9,
        overhang: 0.7,
        color: [7169630, 8023904, 6447194][Math.floor(b * 3)],
        rows: u,
        cols: f,
        curve: 0.18,
      });
      ((P.position.y = A), M.add(P));
      let F = E(`wood`, { color: 7291686, roughness: 0.85, repeat: 1 }),
        I = Math.max(1, Math.round(D / 3.6));
      for (let e = 0; e < I; e++) {
        let t = -D / 2 + (e + 0.5) * (D / I);
        M.add(x(1.2, 1.1, 0.1, F, t, A * 0.6, O / 2 + 0.02));
      }
      if (
        (M.add(
          x(
            0.95,
            2,
            0.12,
            E(`wood`, { color: 8014380, roughness: 0.85, repeat: 1 }),
            0,
            1,
            O / 2 + 0.03,
          ),
        ),
        M.position.set(t, 0, n),
        (M.rotation.y = (C - 0.5) * 0.12),
        h.add(M),
        w > 0.55)
      ) {
        let e = t + (_ - 0.5) * (D + 6),
          r = n + (v - 0.5) * (O + 6);
        Y(e, r, o) || h.add(q(e, r, 0.8 + y * 0.5, Math.floor(_ * 99)));
      }
    }
  return h;
}
var oe = new y({ color: 6971735, roughness: 0.6, metalness: 0.3 }),
  se = new y({
    color: 15255178,
    emissive: 16764810,
    emissiveIntensity: 0.75,
    roughness: 0.55,
  }),
  ce = new y({ color: 7234128, roughness: 0.66, metalness: 0.45 }),
  le = new y({ color: 13157563, roughness: 0.4, metalness: 0.55 }),
  X = new y({ color: 12073263, roughness: 0.85, side: 2 }),
  Z = new y({
    color: 3094579,
    roughness: 0.3,
    metalness: 0.3,
    emissive: 7031330,
    emissiveIntensity: 0.35,
  });
new y({ color: 2041636, roughness: 0.22, metalness: 0.5 });
function Q(e, t) {
  let n = Math.max(0, Math.min(255, Math.round(((e >> 16) & 255) * t))),
    r = Math.max(0, Math.min(255, Math.round(((e >> 8) & 255) * t))),
    i = Math.max(0, Math.min(255, Math.round((e & 255) * t)));
  return (n << 16) | (r << 8) | i;
}
var $ = null;
function ue() {
  if ($) return $;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#e6e6e6`), t.fillRect(0, 0, 64, 64));
  let n = t.createLinearGradient(0, 0, 64, 0);
  (n.addColorStop(0, `#cfcfcf`),
    n.addColorStop(0.12, `#f7f7f7`),
    n.addColorStop(0.5, `#e0e0e0`),
    n.addColorStop(1, `#c8c8c8`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64),
    (t.fillStyle = `rgba(70,70,70,0.85)`),
    t.fillRect(0, 0, 3, 64),
    (t.fillStyle = `rgba(255,255,255,0.55)`),
    t.fillRect(3, 0, 2, 64));
  let i = new m(e);
  return (
    (i.wrapS = r),
    (i.wrapT = r),
    (i.anisotropy = 8),
    (i.colorSpace = o),
    ($ = i),
    i
  );
}
function de(e, t = 1) {
  let r = new d();
  (r.add(x(1.2 * t, 0.42 * t, 0.95 * t, e, 0, 0.21 * t, 0)),
    r.add(x(0.9 * t, 1.12 * t, 0.66 * t, e, 0, 0.98 * t, 0)));
  let i = new n(new s(0.3 * t, 1.3 * t, 6), e);
  return (
    i.position.set(0.08 * t, 1.78 * t, 0),
    (i.rotation.z = 0.3),
    (i.castShadow = !0),
    r.add(i),
    r.add(x(0.8 * t, 0.18 * t, 0.8 * t, e, 0, 2.48 * t, 0)),
    r
  );
}
function fe({
  w: e,
  d: t,
  y: n,
  bandMat: r,
  darkMat: i,
  finMat: a,
  bandH: o = 0.9,
  finH: s = 0.8,
  finPitch: c = 3.2,
  finW: l = 0.42,
  out: u = 0.34,
  drop: f = 0.12,
} = {}) {
  let p = new d(),
    m = e + u * 2,
    h = t + u * 2;
  (p.add(x(m, o, 0.5, r, 0, n - o / 2, h / 2 - 0.25)),
    p.add(x(m, o, 0.5, r, 0, n - o / 2, -h / 2 + 0.25)),
    p.add(x(0.5, o, h, r, m / 2 - 0.25, n - o / 2, 0)),
    p.add(x(0.5, o, h, r, -m / 2 + 0.25, n - o / 2, 0)));
  let g = n - o - 0.17;
  (p.add(x(m + 0.36, 0.32, 0.44, i, 0, g, h / 2 + 0.18)),
    p.add(x(m + 0.36, 0.32, 0.44, i, 0, g, -h / 2 - 0.18)),
    p.add(x(0.44, 0.32, h + 0.36, i, m / 2 + 0.18, g, 0)),
    p.add(x(0.44, 0.32, h + 0.36, i, -m / 2 - 0.18, g, 0)));
  let _ = n - o - f - s / 2,
    v = Math.max(3, Math.round(m / c)),
    y = Math.max(3, Math.round(h / c)),
    b = e / 2,
    S = t / 2;
  for (let e = 0; e <= v; e++) {
    let t = -m / 2 + (e * m) / v;
    Math.abs(t) > b - 0.2 ||
      (p.add(x(l, s, 0.3, a, t, _, S + 0.14)),
      p.add(x(l, s, 0.3, a, t, _, -S - 0.14)));
  }
  for (let e = 0; e <= y; e++) {
    let t = -h / 2 + (e * h) / y;
    Math.abs(t) > S - 0.2 ||
      (p.add(x(0.3, s, l, a, b + 0.14, _, t)),
      p.add(x(0.3, s, l, a, -b - 0.14, _, t)));
  }
  return p;
}
function pe({
  w: e,
  d: t,
  y: n,
  h: r,
  wallColor: i = 13281642,
  bays: a = 5,
  ridgeW: o,
  ridgeD: s,
  ridgeMat: c,
  ringY: l,
} = {}) {
  let u = new d(),
    f = E(`plaster`, { color: i, roughness: 0.92, repeat: 2 }),
    p = E(`wood`, { color: 9256748, roughness: 0.85, repeat: 1 }),
    m = E(`wood`, { color: 6959908, roughness: 0.85, repeat: 1 }),
    h = E(`wood`, { color: 8141606, roughness: 0.7, repeat: 1 }),
    g = E(`plaster`, { color: 14207400, roughness: 0.9, repeat: 1 }),
    _ = o || e + 2.6,
    v = s || t + 2.6,
    y = l ?? n + r * 0.12;
  (u.add(x(_, 0.62, v, c, 0, y, 0)),
    u.add(x(_ + 0.3, 0.12, v + 0.3, m, 0, y + 0.37, 0)),
    u.add(x(e, r, t, f, 0, n + r / 2, 0)));
  let b = n + r / 2;
  for (let n of [-1, 1])
    for (let i of [-1, 1])
      u.add(C(0.2, 0.2, r, p, n * (e / 2 - 0.14), b, i * (t / 2 - 0.14), 8));
  let S = Math.max(2, a);
  for (let n = 1; n < S; n++) {
    let i = -e / 2 + (n * e) / S;
    (u.add(C(0.18, 0.18, r, p, i, b, t / 2 - 0.14, 8)),
      u.add(C(0.18, 0.18, r, p, i, b, -t / 2 + 0.14, 8)));
  }
  let w = n + r * 0.55,
    T = Math.min(1.6, (e / S) * 0.46),
    D = Math.min(1.1, r * 0.4);
  for (let n = 0; n < S; n++) {
    let r = -e / 2 + ((n + 0.5) * e) / S;
    for (let e of [1, -1])
      (u.add(x(T, D, 0.12, h, r, w, e * (t / 2 - 0.02))),
        u.add(x(T - 0.22, D - 0.22, 0.12, g, r, w, e * (t / 2 + 0.05))));
  }
  return (
    u.add(x(e + 0.6, 0.26, t + 0.6, m, 0, n + r - 0.13, 0)),
    u.add(x(e + 0.4, 0.2, t + 0.4, m, 0, n + 0.1, 0)),
    u
  );
}
function me(e, t, r = 1) {
  let i = new d(),
    a = E(`stone`, { color: 11050378, roughness: 0.94, repeat: 2 });
  (i.add(C(0.55 * r, 0.44 * r, 0.34 * r, a, 0, 0.17 * r, 0, 12)),
    i.add(C(1.02 * r, 0.86 * r, 0.6 * r, a, 0, 0.54 * r, 0, 14)),
    i.add(C(1.1 * r, 1.02 * r, 0.16 * r, a, 0, 0.9 * r, 0, 14)));
  let o = new n(
    new _(0.94 * r, 0.94 * r, 0.06 * r, 14),
    E(`water`, { color: 5533802, roughness: 0.18, metalness: 0.1 }),
  );
  return ((o.position.y = 0.88 * r), i.add(o), i.position.set(e, 0, t), i);
}
function he({
  w: e = 1.3,
  z0: t = 0,
  steps: n = 16,
  rise: r = 0.15,
  tread: i = 0.42,
  mat: a,
} = {}) {
  let o = new d(),
    s = a || E(`stone`, { color: 12103322, roughness: 0.95, repeat: 3 }),
    c = n * i,
    l = n * r,
    u = Math.atan2(l, c),
    f = Math.hypot(c, l),
    p = x(e, 0.36, f + 0.6, s, 0, l / 2 + 0.1, t + c / 2);
  ((p.rotation.x = u), (p.castShadow = !0), o.add(p));
  let m = Math.max(3, Math.round(c / 1.7));
  for (let e = 0; e <= m; e++) {
    let n = e / m;
    o.add(x(0.26, 1, 0.26, s, 0, l * (1 - n) + 0.52, t + c * n));
  }
  let h = x(0.22, 0.24, f, s, 0, l / 2 + 1.06, t + c / 2);
  return ((h.rotation.x = u), (h.castShadow = !0), o.add(h), o);
}
function ge({
  w: e,
  d: t,
  h: r,
  overhang: i = 1.7,
  topW: a,
  topD: o = 0.5,
  color: c,
  curve: l = 0.36,
  rows: u = 10,
  cols: f = 20,
}) {
  let p = new d(),
    m = Math.max(r, 0.6),
    h = e / 2 + i,
    _ = t / 2 + i,
    v = Math.max(1.6, Math.min(a, 2 * h - 1.4));
  p.add(
    k({
      w: e,
      d: t,
      h: r,
      overhang: i,
      topW: v,
      topD: o,
      color: c,
      curve: l,
      rows: u,
      cols: f,
      ridge: !1,
    }),
  );
  let y = 0.6,
    b = Math.round(((c >> 16) & 255) * y),
    S = Math.round(((c >> 8) & 255) * y),
    C = Math.round((c & 255) * y),
    w = E(`tile`, {
      color: (b << 16) | (S << 8) | C,
      roughness: 0.8,
      repeat: 3,
    }),
    T = v / 2,
    D = Math.min(o / 2, 0.25);
  (p.add(x(v + 1.4, 1.1, 1.4, w, 0, m + 0.5, 0)),
    p.add(x(v + 1.7, 0.22, 1.6, w, 0, m + 0.05, 0)));
  for (let e of [-1, 1]) {
    let t = de(w, Math.min(1.35, Math.max(0.85, v / 22)));
    (t.position.set(e * (v / 2 + 0.55), m + 0.62, 0),
      (t.rotation.y = e > 0 ? 0 : Math.PI),
      p.add(t));
  }
  for (let [e, t] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    let r = e * h,
      i = t * _,
      a = e * T,
      o = t * D,
      c = Math.hypot(a - r, m, o - i) + 0.7,
      l = new n(new g(0.85, 0.8, c), w);
    (l.position.set((r + a) / 2, m / 2 + 0.22, (i + o) / 2),
      l.lookAt(a, m + 0.22, o),
      (l.castShadow = !0),
      p.add(l));
    let u = new n(new s(0.46, 1.9, 8), w);
    (u.position.set(r * 0.995, 0.75, i * 0.995),
      (u.rotation.z = -e * 0.72),
      (u.rotation.x = t * 0.72),
      (u.castShadow = !0),
      p.add(u));
  }
  for (let [e, t, r, i] of [
    [0, _, 2 * h, 0],
    [0, -_, 2 * h, 0],
    [h, 0, 2 * _, Math.PI / 2],
    [-h, 0, 2 * _, Math.PI / 2],
  ]) {
    let a = new n(new g(r, 0.5, 0.5), w);
    (a.position.set(e, -0.02, t),
      (a.rotation.y = i),
      (a.castShadow = !0),
      p.add(a));
  }
  return p;
}
function _e({
  w: t,
  d: r,
  h: i,
  overhang: a = 1.6,
  color: o = 13148971,
  wallColor: s = 14267466,
  cols: c = 18,
} = {}) {
  let u = new d(),
    f = Math.max(i, 1.2),
    p = f * 0.56,
    m = f - p,
    h = Math.max(1, r * 0.22),
    _ = Math.max(2.6, t * 0.66);
  u.add(
    k({
      w: t,
      d: r,
      h: p,
      overhang: a,
      topW: _,
      topD: h * 2,
      color: o,
      curve: 0.32,
      rows: 3,
      cols: c,
      ridge: !1,
    }),
  );
  let v = E(`tile`, { color: o, roughness: 0.82, repeat: 6 }),
    b = E(`tile`, { color: Q(o, 0.72), roughness: 0.78, repeat: 3 }),
    S = Math.atan2(m, h),
    C = Math.hypot(h, m),
    w = (0.275 * m) / C + 0.17 * Math.cos(S) + 0.03,
    T = (0.4 * m) / C + 0.25 * Math.cos(S) + 0.03;
  for (let e of [1, -1]) {
    let t = new n(new g(_ + 1.4, 0.34, C + 0.55), v);
    (t.position.set(0, p + m / 2 - w, (e * h) / 2),
      (t.rotation.x = e > 0 ? S : -S),
      (t.castShadow = !0),
      (t.receiveShadow = !0),
      u.add(t));
  }
  u.add(x(_ + 1.6, 0.46, 0.95, b, 0, f - 0.23, 0));
  let D = new y({ color: s, roughness: 0.92, side: 2 });
  for (let t of [-1, 1]) {
    let r = t * (_ / 2 - 0.05),
      i = new e();
    (i.moveTo(-h, p), i.lineTo(h, p), i.lineTo(0, f), i.closePath());
    let a = new n(new l(i), D);
    ((a.rotation.y = (t * Math.PI) / 2),
      (a.position.x = r),
      (a.castShadow = !0),
      (a.receiveShadow = !0),
      u.add(a));
    for (let e of [1, -1]) {
      let i = new n(new g(0.18, 0.5, C + 0.8), b);
      (i.position.set(r + t * 0.12, p + m / 2 - T, (e * h) / 2),
        (i.rotation.x = e > 0 ? S : -S),
        (i.castShadow = !0),
        u.add(i));
    }
  }
  return u;
}
function ve({
  L: e = 138.6,
  wW: t = 75.6,
  wE: r = 25.2,
  h: i = 4,
  color: o = 4869970,
  cols: s = 26,
  rows: c = 5,
  fasciaH: l = 2.2,
} = {}) {
  let f = new d(),
    p = Math.max(i, 0.4),
    m = -e / 2,
    h = e / 2,
    _ = (n) => t / 2 + ((r - t) / 2) * ((n - m) / e),
    v = m + t / 2,
    b = h - r / 2,
    S = new y({
      color: o,
      roughness: 0.46,
      metalness: 0.34,
      side: 2,
      map: ue(),
    });
  S.map.repeat.set(1, 1);
  let C = E(`stone`, {
    color: 3356731,
    roughness: 0.5,
    metalness: 0.3,
    repeat: 4,
  });
  for (let t of [1, -1]) {
    let r = [],
      i = [],
      o = [],
      l = s,
      d = c,
      h = l + 1;
    for (let n = 0; n <= d; n++) {
      let a = n / d;
      for (let n = 0; n <= l; n++) {
        let o = n / l,
          s = m + o * e,
          c = v + o * (b - v);
        (r.push(s + (c - s) * a, p * a, t * _(s) * (1 - a)),
          i.push((o * e) / 2.4, (a * 4) / 1.6));
      }
    }
    for (let e = 0; e < d; e++)
      for (let n = 0; n < l; n++) {
        let r = e * h + n,
          i = r + 1,
          a = r + h,
          s = a + 1;
        t > 0 ? o.push(r, a, i, i, a, s) : o.push(r, i, a, i, s, a);
      }
    let g = new u();
    (g.setAttribute(`position`, new a(r, 3)),
      g.setAttribute(`uv`, new a(i, 2)),
      g.setIndex(o),
      g.computeVertexNormals());
    let y = new n(g, S);
    ((y.castShadow = !0), (y.receiveShadow = !0), f.add(y));
  }
  for (let e of [-1, 1]) {
    let i = e > 0 ? h : m,
      o = e > 0 ? r : t,
      s = e > 0 ? b : v,
      l = [],
      d = [],
      g = [],
      _ = c;
    for (let e = 0; e <= _; e++) {
      let t = e / _;
      for (let e = 0; e <= 8; e++) {
        let n = e / 8,
          r = -o / 2 + n * o;
        (l.push(i + (s - i) * t, p * t, r * (1 - t)),
          d.push((n * o) / 2.4, (t * 4) / 1.6));
      }
    }
    for (let t = 0; t < _; t++)
      for (let n = 0; n < 8; n++) {
        let r = t * 9 + n,
          i = r + 1,
          a = r + 9,
          o = a + 1;
        e > 0 ? g.push(r, a, i, i, a, o) : g.push(r, i, a, i, o, a);
      }
    let y = new u();
    (y.setAttribute(`position`, new a(l, 3)),
      y.setAttribute(`uv`, new a(d, 2)),
      y.setIndex(g),
      y.computeVertexNormals());
    let x = new n(y, S);
    ((x.castShadow = !0), (x.receiveShadow = !0), f.add(x));
  }
  {
    let e = [
        [m, 0, -t / 2],
        [h, 0, -r / 2],
        [h, 0, r / 2],
        [m, 0, t / 2],
      ],
      i = new u();
    (i.setAttribute(
      `position`,
      new a([...e[0], ...e[1], ...e[2], ...e[0], ...e[2], ...e[3]], 3),
    ),
      i.computeVertexNormals());
    let o = new n(
      i,
      new y({ color: 3817282, roughness: 0.62, metalness: 0.28, side: 2 }),
    );
    ((o.position.y = -0.03), (o.receiveShadow = !0), f.add(o));
  }
  let w = (e, t, r, i, a, o, s, c, l) => {
      let u = Math.hypot(i - e, a - t, o - r),
        d = new n(new g(s, c, u + 0.3), l);
      return (
        d.position.set((e + i) / 2, (t + a) / 2, (r + o) / 2),
        d.lookAt(i, a, o),
        (d.castShadow = !0),
        d
      );
    },
    T = -l / 2 + 0.1;
  (f.add(w(m, T, -t / 2, h, T, -r / 2, 0.55, l, C)),
    f.add(w(m, T, t / 2, h, T, r / 2, 0.55, l, C)),
    f.add(w(m, T, -t / 2, m, T, t / 2, 0.55, l, C)),
    f.add(w(h, T, -r / 2, h, T, r / 2, 0.55, l, C)));
  for (let e of [-1, 1]) {
    let n = e > 0 ? h : m,
      i = e > 0 ? r : t,
      a = e > 0 ? b : v;
    for (let e of [-1, 1])
      f.add(w(n, 0.04, (e * i) / 2, a, p - 0.42, 0, 1, 0.55, C));
  }
  return (f.add(x(b - v + 1.2, 0.46, 1.5, C, (v + b) / 2, p - 0.23, 0)), f);
}
function ye({
  x: e = 0,
  y: t = 0,
  z: n = 0,
  w: r = 20,
  d: i = 14,
  h: a = 6.5,
  plinth: o = 1.2,
  bays: s = 5,
  roofColor: c = 11569733,
  double: l = !1,
  name: u = ``,
  wallColor: f = 13281642,
  ry: p = 0,
  noDougong: m = !1,
  colStone: h = !1,
  roofStyle: g = `hip`,
  wallShrink: _ = 0,
  dadoColor: v = null,
  colColor: y = null,
  colSquare: S = !1,
  paintedBand: D = !1,
  plaqueBg: A = 2760984,
  plaqueFg: j = 14201962,
  plaqueW: M = 0,
  plaqueH: N = 0.95,
} = {}) {
  let P = new d(),
    F = E(`stone`, { color: 12103322, roughness: 0.95, repeat: 3 }),
    I = y
      ? E(`stone`, { color: y, roughness: 0.88, repeat: 2 })
      : h
        ? E(`stone`, { color: 9211014, roughness: 0.93, repeat: 2 })
        : E(`wood`, { color: 9256748, roughness: 0.85, repeat: 1 }),
    L = E(`plaster`, { color: f, roughness: 0.92, repeat: 2 }),
    ee = E(`wood`, { color: 8141606, roughness: 0.8, repeat: 1 }),
    R = E(`wood`, { color: 6959908, roughness: 0.85, repeat: 1 });
  (P.add(x(r + 4, o, i + 4, F, 0, o / 2, 0)),
    P.add(
      x(
        r + 4.6,
        0.18,
        i + 4.6,
        E(`stone`, { color: 10261122, roughness: 0.95, repeat: 3 }),
        0,
        o - 0.09,
        0,
      ),
    ));
  let z = Math.max(3, Math.round(o / 0.18));
  P.add(te(Math.min(12, r * 0.42), z, o / z, 0.36, i / 2 + 2, F));
  let V = s + 1;
  for (let e = 0; e < V; e++) {
    let t = -r / 2 + (e * r) / s;
    for (let e of [i / 2 - 0.45, -i / 2 + 0.45]) {
      if (S) {
        let n = h ? 0.46 : 0.38;
        P.add(x(n, a, n, I, t, o + a / 2, e));
      } else
        P.add(C(h ? 0.34 : 0.26, h ? 0.38 : 0.3, a, I, t, o + a / 2, e, 8));
      P.add(C(0.4, 0.44, 0.18, F, t, o + 0.09, e, 8));
    }
  }
  let H = r - 1.1 - _,
    U = i - 1.1 - _,
    W = U / 2 + 0.03;
  if ((P.add(x(H, a * 0.93, U, L, 0, o + a * 0.465, 0)), v)) {
    let e = Math.min(1.35, Math.max(1, a * 0.13));
    P.add(
      x(
        H + 0.14,
        e,
        U + 0.14,
        E(`plaster`, { color: v, roughness: 0.9, repeat: 2 }),
        0,
        o + e / 2,
        0,
      ),
    );
  } else
    P.add(
      x(
        H + 0.1,
        0.5,
        U + 0.1,
        E(`stone`, { color: 10129536, roughness: 0.95, repeat: 3 }),
        0,
        o + 0.25,
        0,
      ),
    );
  (P.add(x(H + 0.06, 0.18, U + 0.06, R, 0, o + a * 0.5, 0)),
    P.add(x(r + 0.6, 0.45, i + 0.6, I, 0, o + a - 0.22, 0)),
    P.add(x(r + 1, 0.26, i + 1, R, 0, o + a - 0.56, 0)));
  let G = Math.min(2.6, (H / s) * 0.72);
  for (let e = 0; e < s; e++) {
    let t = -H / 2 + ((e + 0.5) * H) / s;
    if (e === 1 || e === 2 || e === 3) {
      P.add(x(G, a * 0.55, 0.16, ee, t, o + a * 0.3, W));
      for (let e = 0; e < 3; e++)
        for (let n = 0; n < 2; n++)
          P.add(
            b(
              0.05,
              E(`gold`, { color: 15251558, roughness: 0.4, metalness: 0.7 }),
              t + (n - 0.5) * G * 0.5,
              o + a * 0.18 + e * 0.35,
              W + 0.1,
              5,
            ),
          );
    } else {
      let e = T({ w: G * 1.15, h: a * 0.34, cols: 3, rows: 2 });
      (e.position.set(t, o + a * 0.34, W + 0.02), P.add(e));
    }
  }
  for (let e of [-1, 1])
    for (let t of [-U * 0.22, U * 0.22]) {
      if (U < 10) break;
      let n = T({ w: 1.25, h: 1.5, cols: 2, rows: 2 });
      (n.position.set(e * (H / 2 + 0.03), o + a * 0.5, t),
        (n.rotation.y = (e * Math.PI) / 2),
        P.add(n));
    }
  let K = l ? o + a * 0.6 : o + a;
  if (m)
    (P.add(
      x(r + 1.4, 0.5, i / 2 - U / 2 + 0.5, I, 0, K - 0.45, (i / 2 + U / 2) / 2),
    ),
      P.add(
        x(
          r + 1.4,
          0.5,
          i / 2 - U / 2 + 0.5,
          I,
          0,
          K - 0.45,
          -(i / 2 + U / 2) / 2,
        ),
      ));
  else
    for (let e = 0; e < s; e++) {
      let t = -r / 2 + ((e + 0.5) * r) / s,
        n = O({ width: (r / s) * 0.62, tiers: 2 });
      (n.translateX(t),
        n.translateY(K - 1.55),
        n.translateZ(i / 2 - 0.3),
        P.add(n));
    }
  for (let e of [-1, 1]) {
    let t = B((r + 4) * 0.5 - 8, { h: 0.85 });
    (t.position.set(e * ((r + 4) * 0.25 + 4), o + 0.42, i / 2 + 2.1), P.add(t));
  }
  if (
    (P.add(
      fe({
        w: r - 1.1,
        d: i - 1.1,
        y: K,
        bandMat: I,
        darkMat: R,
        finMat: R,
        bandH: Math.min(0.95, a * 0.12),
        finH: Math.min(0.85, a * 0.1),
        finPitch: 2.4,
        finW: 0.4,
        out: 0.3,
        drop: 0.06,
      }),
    ),
    D)
  ) {
    let e = E(`plaster`, { color: 3107427, roughness: 0.8, repeat: 2 }),
      t = E(`plaster`, { color: 2837624, roughness: 0.8, repeat: 2 }),
      n = E(`gold`, { color: 14201438, roughness: 0.42, metalness: 0.5 }),
      c = (a) => {
        (P.add(x(r + 1.65, 0.42, i + 1.65, e, 0, a, 0)),
          P.add(x(r + 1.78, 0.11, i + 1.78, n, 0, a + 0.28, 0)),
          P.add(x(r + 1.52, 0.12, i + 1.52, t, 0, a - 0.24, 0)));
        let o = Math.max(6, s * 2);
        for (let s = 0; s < o; s++) {
          let c = -r / 2 + ((s + 0.5) * r) / o;
          for (let r of [-1, 1])
            (P.add(
              x(
                0.9,
                0.26,
                0.05,
                s % 2 ? t : e,
                c,
                a + 0.02,
                r * (i / 2 + 0.84),
              ),
            ),
              P.add(x(0.34, 0.22, 0.06, n, c, a, r * (i / 2 + 0.86))));
        }
      };
    (c(K - 0.95), l && c(o + a - 0.95));
  }
  let ne = o + a,
    re = a * 0.5 + 2.4,
    ie = a * 0.48 + 2.4;
  if (l) {
    let e = g === `xieshan` ? 1.9 : 1.75,
      t = o + a * 0.6,
      n = k({
        w: r + 5,
        d: i + 5,
        h: e,
        overhang: 1.9,
        topW: r + 1.4,
        topD: i + 1.4,
        color: c,
        curve: 0.4,
        rows: 4,
        cols: 16,
      });
    ((n.position.y = t), P.add(n));
    let l = t + e - 0.22,
      u = Math.max(2.2, ne - l);
    P.add(
      pe({
        w: r + 1.15,
        d: i + 1.15,
        y: l,
        h: u,
        wallColor: f,
        bays: Math.max(3, s),
        ridgeW: r + 2.9,
        ridgeD: i + 2.9,
        ringY: t + e - 0.1,
        ridgeMat: E(`tile`, { color: Q(c, 0.82), roughness: 0.85, repeat: 3 }),
      }),
    );
    let d =
      g === `xieshan`
        ? _e({
            w: r + 1.15,
            d: i + 1.15,
            h: re,
            overhang: 1,
            color: c,
            wallColor: f,
            cols: 16,
          })
        : ge({
            w: r + 1.15,
            d: i + 1.15,
            h: re,
            overhang: 1,
            topW: (r + 1.15) * 0.54,
            color: c,
            curve: 0.36,
            rows: 10,
            cols: 20,
          });
    ((d.position.y = l + u), P.add(d));
  } else if (g === `xieshan`) {
    let e = _e({
      w: r + 3.2,
      d: i + 3.2,
      h: ie,
      overhang: 1.7,
      color: c,
      wallColor: f,
      cols: 16,
    });
    ((e.position.y = ne), P.add(e));
  } else {
    let e = ge({
      w: r + 3.2,
      d: i + 3.2,
      h: ie,
      overhang: 1.7,
      topW: (r + 3.2) * 0.54,
      color: c,
      curve: 0.36,
      rows: 8,
      cols: 18,
    });
    ((e.position.y = ne), P.add(e));
  }
  if (u) {
    let e = M || Math.min(4.2, r * 0.24),
      t = w({ text: u, w: e, h: N, bg: A, fg: j });
    if (l) {
      let e = o + a * 0.6 + (g === `xieshan` ? 1.9 : 1.75) - 0.22,
        n = Math.max(2.2, o + a - e);
      t.position.set(0, e + n * 0.52, (i + 1.15) / 2 + 0.24);
    } else t.position.set(0, o + a * 0.74, U / 2 + 0.2);
    P.add(t);
  }
  return (P.position.set(e, t, n), (P.rotation.y = p), P);
}
function be(r) {
  let i = new d();
  ((i.name = `changsha:kaifu`),
    (i.userData.focus = {
      x: 0,
      y: 8,
      z: 0,
      radius: 52,
      yaw: 0.42,
      pitch: 0.3,
      dist: 150,
    }));
  let a = new n(
    new _(220, 220, 0.6, 56),
    new y({ color: 9141607, roughness: 1 }),
  );
  ((a.position.y = -0.3), (a.receiveShadow = !0), i.add(a));
  let o = -109.3,
    c = 109.3,
    l = -109.3,
    u = 109.3,
    f = 10369839,
    m = 109.5,
    g = [],
    v = (e) => (i.add(e), e);
  (v(N(218.6, 218.6, 0, 0, { color: 8291199, cell: 0.62, y: 0 })),
    v(N(14, 220.6, 0, 0, { color: 12102802, cell: 1.15, y: 0.12 })),
    v(
      P({
        cx: 0,
        cz: 88,
        w: 120,
        d: 40,
        cols: 5,
        rows: 2,
        colorA: 9278092,
        colorB: 7764854,
        cell: 1,
        y: 0.07,
      }),
    ),
    v(
      P({
        cx: 0,
        cz: 14,
        w: 120,
        d: 60,
        cols: 5,
        rows: 3,
        colorA: 9672591,
        colorB: 7896439,
        cell: 1,
        y: 0.07,
      }),
    ),
    v(
      P({
        cx: 0,
        cz: -64,
        w: 100,
        d: 44,
        cols: 4,
        rows: 2,
        colorA: 9278092,
        colorB: 7764854,
        cell: 1,
        y: 0.07,
      }),
    ),
    v(F({ cx: 0, cz: 88, w: 120, d: 40, cols: 5, rows: 2, y: 0.13 })),
    v(F({ cx: 0, cz: 14, w: 120, d: 60, cols: 5, rows: 3, y: 0.13 })),
    v(F({ cx: 0, cz: -64, w: 100, d: 44, cols: 4, rows: 2, y: 0.13 })),
    v(N(7, 108, -56, -6, { color: 9672591, cell: 0.8, y: 0.05 })),
    v(N(7, 108, 56, -6, { color: 9672591, cell: 0.8, y: 0.05 })));
  let O = E(`plaster`, { color: 6255176, roughness: 0.95, repeat: 2 });
  for (let [e, t, n, r] of [
    [-78, 96, 56, 26],
    [78, 96, 56, 26],
    [-78, -92, 56, 28],
    [78, -92, 56, 28],
  ])
    v(x(n, 0.22, r, O, e, 0.11, t));
  for (let [e, t, n, r] of [
    [50, 34, 10, 0.18],
    [8, 46, 12, 0.3],
    [-70, 38, 12, 0.42],
  ])
    v(
      x(
        t,
        r,
        n,
        E(`stone`, { color: 10328718, roughness: 0.95, repeat: 3 }),
        0,
        r / 2,
        e,
      ),
    );
  let A = new d();
  ((A.name = `kaifu:wall`),
    A.add(
      R(
        [
          [o, l],
          [c, l],
        ],
        { h: 3, thick: 0.85, bodyColor: f },
      ),
    ),
    A.add(
      R(
        [
          [o, u],
          [o, l],
        ],
        { h: 3, thick: 0.85, bodyColor: f },
      ),
    ),
    A.add(
      R(
        [
          [c, u],
          [c, l],
        ],
        { h: 3, thick: 0.85, bodyColor: f },
      ),
    ),
    A.add(
      R(
        [
          [o, u],
          [-6.7, u],
        ],
        { h: 3, thick: 0.85, bodyColor: f },
      ),
    ),
    A.add(
      R(
        [
          [6.7, u],
          [c, u],
        ],
        { h: 3, thick: 0.85, bodyColor: f },
      ),
    ),
    v(A),
    g.push(
      { x: 0, z: l, w: 222, d: 3 },
      { x: o, z: 0, w: 3, d: 222 },
      { x: c, z: 0, w: 3, d: 222 },
    ),
    g.push({ x: -58, z: u, w: 104, d: 3 }, { x: 58, z: u, w: 104, d: 3 }));
  {
    let r = new d();
    r.name = `kaifu:gate`;
    let i = E(`plaster`, { color: 9477278, roughness: 0.95, repeat: 2 }),
      a = E(`plaster`, { color: 8029574, roughness: 0.96, repeat: 2 }),
      o = E(`plaster`, { color: 10894126, roughness: 0.9, repeat: 2 }),
      s = E(`plaster`, { color: 9056037, roughness: 0.92, repeat: 2 }),
      c = E(`wood`, { color: 8334114, roughness: 0.8, repeat: 1 }),
      l = E(`gold`, { color: 14135388, roughness: 0.4, metalness: 0.55 }),
      u = E(`plaster`, { color: 13287330, roughness: 0.9, repeat: 1 }),
      f = E(`stone`, { color: 12564128, roughness: 0.95, repeat: 2 }),
      h = E(`stone`, { color: 10327170, roughness: 0.96, repeat: 2 }),
      _ = E(`tile`, { color: 5195322, roughness: 0.9, repeat: 4 });
    (E(`tile`, { color: 7172966, roughness: 0.92, repeat: 5 }),
      r.add(x(14.7, 0.28, 2.6, h, 0, 0.14, 0)),
      r.add(x(14, 0.18, 2.1, f, 0, 0.37, 0)),
      r.add(x(14, 1, 1.88, o, 0, 0.92, 0)),
      r.add(x(6.8, 8, 1.7, i, 0, 5.4, 0)));
    for (let e of [-1, 1])
      (r.add(x(3.6, 5.3, 1.5, i, e * 5.2, 4.05, 0)),
        r.add(x(0.1, 5.2, 0.06, a, e * 3.42, 4, 0.87)));
    let y = (t, n) => {
        let r = new e();
        return (
          r.moveTo(-t / 2, 0),
          r.lineTo(-t / 2, n - t / 2),
          r.absarc(0, n - t / 2, t / 2, Math.PI, 0, !0),
          r.lineTo(t / 2, 0),
          r.closePath(),
          r
        );
      },
      S = (e, r, i, a, o, s = 0.12) => {
        let c = new n(new t(y(e, r), { depth: s, bevelEnabled: !1 }), i);
        return (
          c.position.set(a, 0, o),
          (c.castShadow = !0),
          (c.receiveShadow = !0),
          c
        );
      };
    (r.add(S(3.9, 5.55, f, 0, 0.87, 0.16)),
      r.add(S(3.42, 5.18, c, 0, 0.97, 0.12)));
    for (let e = 0; e < 5; e++)
      for (let t of [-1, 1])
        (r.add(b(0.055, l, t * 0.75, 1.25 + e * 0.72, 1.0899999999999999, 5)),
          r.add(b(0.055, l, t * 1.45, 1.25 + e * 0.72, 1.0899999999999999, 5)));
    for (let e of [-1, 1])
      r.add(
        new n(new p(0.17, 0.035, 6, 14), l)
          .translateX(e * 1.05)
          .translateY(3)
          .translateZ(1.1),
      );
    for (let e of [-1, 1]) {
      (r.add(S(1.95, 3.6, f, e * 5.2, 0.77, 0.14)),
        r.add(S(1.6, 3.28, c, e * 5.2, 0.87, 0.12)));
      for (let t = 0; t < 4; t++)
        r.add(b(0.045, l, e * 5.2, 1.2 + t * 0.52, 0.99, 5));
    }
    (r.add(x(6.15, 2.15, 1.92, o, 0, 8.35, 0)),
      r.add(x(5.9, 1.9, 2, f, 0, 8.35, 0)));
    let T = w({ text: `古開福寺`, w: 5.5, h: 1.55, bg: 9406326, fg: 14268006 });
    (T.position.set(0, 8.35, 0.97),
      r.add(T),
      r.add(x(4.6, 0.62, 1.8599999999999999, u, 0, 6.95, 0)));
    for (let e of [-1, 1])
      (r.add(b(0.3, u, e * 0.85, 6.95, 1.01, 8)),
        r.add(b(0.16, u, e * 1.2, 7.12, 1.05, 6)));
    r.add(
      b(0.3, E(`gold`, { color: 12491349, roughness: 0.6 }), 0, 6.95, 1.03, 8),
    );
    for (let e of [2.45, 3.95, 5.45, 6.95])
      r.add(x(6.84, 0.05, 0.03, a, 0, e, 0.862));
    for (let e of [-1, 1])
      for (let t of [2.5, 4, 5.5])
        r.add(x(3.64, 0.05, 0.03, a, e * 5.2, t, 0.862));
    let O = z({ text: `碧浪潜龍`, w: 0.9, h: 3.3 });
    (O.position.set(-2.62, 3.4, 0.9099999999999999), r.add(O));
    let A = z({ text: `紫微棲鳳`, w: 0.9, h: 3.3 });
    (A.position.set(2.62, 3.4, 0.9099999999999999), r.add(A));
    let j = (e, t) => {
      r.add(x(2.9, 1.25, 0.1, o, t * 5.2, 5.55, 0.89));
      let n = w({ text: e, w: 2.5, h: 0.9, bg: 10894126, fg: 15124606 });
      (n.position.set(t * 5.2, 5.55, 0.97), r.add(n));
    };
    (j(`是岸`, -1), j(`回頭`, 1));
    for (let e of [-1, 1]) {
      r.add(x(3.42, 0.44, 0.08, u, e * 5.2, 4.42, 0.9));
      for (let t = 0; t < 5; t++) {
        let n = e * 5.2 - 1.28 + t * 0.64;
        r.add(x(0.2, 0.26, 0.06, t % 2 ? s : l, n, 4.42, 0.95));
      }
    }
    (r.add(x(9.9, 0.36, 2.5, o, 0, 9.26, 0)),
      r.add(x(9.2, 0.2, 2.6, u, 0, 9.05, 0)));
    for (let e = 0; e < 11; e++) {
      let t = -4.1 + e * 0.82;
      for (let e of [-1, 1])
        (r.add(x(0.3, 0.22, 0.12, l, t, 9.16, e * 1.19)),
          r.add(x(0.42, 0.12, 0.2, s, t, 9.02, e * 1.17)));
    }
    let M = k({
      w: 9.8,
      d: 3.4,
      h: 2.6,
      overhang: 0.9,
      topW: 3.8,
      topD: 0.4,
      color: 7172966,
      curve: 0.42,
      rows: 3,
      cols: 16,
    });
    ((M.position.y = 9.4), r.add(M), r.add(x(4.4, 0.34, 0.55, _, 0, 11.9, 0)));
    for (let e of [-1, 1]) {
      let t = x(0.22, 0.72, 0.26, l, e * 2.28, 12.1, 0);
      ((t.rotation.z = -e * 0.25),
        r.add(t),
        r.add(b(0.12, l, e * 2.28, 12.5, 0, 6)));
    }
    (r.add(C(0.1, 0.14, 0.5, l, 0, 12.35, 0, 6)),
      r.add(b(0.2, l, 0, 12.7, 0, 8)));
    for (let e of [-1, 1]) {
      let t = k({
        w: 5.4,
        d: 2.8,
        h: 2,
        overhang: 0.7,
        topW: 3,
        topD: 0.36,
        color: 7172966,
        curve: 0.4,
        rows: 3,
        cols: 8,
      });
      (t.position.set(e * 5.2, 6.7, 0),
        r.add(t),
        r.add(x(5.7, 0.3, 2.7, o, e * 5.2, 6.62, 0)),
        r.add(x(5.4, 0.18, 2.6, u, e * 5.2, 6.46, 0)));
      for (let t = 0; t < 6; t++) {
        let n = e * 5.2 - 2.2 + t * 0.88;
        r.add(x(0.26, 0.18, 0.1, l, n, 6.55, 0.8));
      }
      (r.add(x(3.3, 0.26, 0.5, _, e * 5.2, 8.62, 0)),
        r.add(b(0.14, l, e * 6.75, 8.76, 0, 6)),
        r.add(b(0.14, l, e * (5.2 - 1.55), 8.76, 0, 6)));
    }
    let N = D({ w: 6, steps: 3, rise: 0.2, tread: 0.4, mat: f });
    (N.position.set(0, 0, 2.75), r.add(N));
    let P = (e) => {
        let t = new d();
        return (
          t.add(x(1.35, 1, 1.25, h, 0, 0.5, 0)),
          t.add(x(0.62, 0.95, 0.9, f, 0, 1.45, 0)),
          t.add(b(0.4, f, 0, 2.1, 0.24, 9)),
          t.add(b(0.14, f, -0.34, 2.02, 0.2, 6)),
          t.add(b(0.14, f, 0.34, 2.02, 0.2, 6)),
          t.add(b(0.13, f, 0, 2.36, 0.34, 6)),
          t.position.set(e * 3.9, 0, 112.9),
          t
        );
      },
      F = (e) => {
        let t = new d(),
          n = E(`stone`, { color: 14933195, roughness: 0.55 });
        t.add(x(1.9, 0.5, 1.5, h, 0, 0.25, 0));
        for (let [e, n] of [
          [-0.55, -0.45],
          [0.55, -0.45],
          [-0.55, 0.45],
          [0.55, 0.45],
        ])
          t.add(x(0.34, 0.72, 0.34, f, e, 0.86, n));
        (t.add(x(1.5, 1, 1.18, f, 0, 1.76, 0)),
          t.add(x(1.12, 0.12, 0.92, h, 0, 2.31, 0)),
          t.add(x(0.78, 0.82, 0.7, f, 0, 2.18, 0.62)));
        for (let e of [-1, 1]) {
          let r = x(0.1, 0.54, 0.48, h, e * 0.47, 2.22, 0.66);
          ((r.rotation.y = e * 0.24), t.add(r));
          let i = C(0.03, 0.055, 0.5, n, e * 0.17, 1.94, 1.02, 5);
          ((i.rotation.x = -0.55), t.add(i));
        }
        let r = C(0.1, 0.14, 1, f, 0, 1.82, 0.99, 6);
        return (
          (r.rotation.x = 0.32),
          t.add(r),
          t.position.set(e * 8.1, 0, 113.3),
          t
        );
      };
    for (let e of [-1, 1])
      (v(P(e)),
        v(F(e)),
        g.push(
          { x: e * 3.9, z: 112.9, w: 2.2, d: 2 },
          { x: e * 8.1, z: 113.3, w: 2.2, d: 2 },
        ));
    (r.position.set(0, 0, m), v(r), g.push({ x: 0, z: m, w: 16.6, d: 5 }));
  }
  {
    E(`stone`, { color: 13617074, roughness: 0.93, repeat: 3 });
    let e = E(`stone`, { color: 7301724, roughness: 0.96, repeat: 3 }),
      t = E(`stone`, { color: 12103836, roughness: 0.95, repeat: 3 }),
      r = E(`stone`, { color: 14077885, roughness: 0.9, repeat: 2 });
    (v(x(47.4, 1.5, 1.5, e, 0, 0.75, 61.25)),
      v(x(47.4, 1.5, 1.5, e, 0, 0.75, 82.75)),
      v(x(1.5, 1.5, 22, e, -22.75, 0.75, 72)),
      v(x(1.5, 1.5, 22, e, 22.75, 0.75, 72)));
    let i = x(
      44,
      0.16,
      20,
      E(`water`, { color: 5204807, roughness: 0.24, metalness: 0.1 }),
      0,
      0.42,
      72,
    );
    ((i.receiveShadow = !0), v(i));
    let a = x(
      43.6,
      0.05,
      19.6,
      E(`plaster`, {
        color: 6125378,
        roughness: 0.5,
        metalness: 0.05,
        repeat: 4,
      }),
      0,
      0.515,
      72,
    );
    ((a.receiveShadow = !0), v(a));
    let o = E(`plaster`, { color: 7178837, roughness: 0.9, repeat: 1 });
    for (let [e, t] of [
      [-6, 66],
      [2, 79],
      [9, 65],
      [16, 76],
      [-18, 78],
    ])
      v(C(1.05, 1.05, 0.06, o, e, 0.53, t, 8));
    (v(x(6, 0.5, 24, t, 0, 2, 72)), v(x(6.3, 0.14, 24.2, r, 0, 2.32, 72)));
    for (let t of [-1, 1])
      (v(x(6.4, 2, 2.4, e, 0, 1, 72 + t * 7.4)),
        v(x(6.4, 2, 3.1, e, 0, 1, 72 + t * 9.3)));
    for (let t of [-1, 1]) v(x(6.2, 1.6, 0.85, e, 0, 1, 72 + t * 2.6));
    let c = (e, n, i, a) => {
      let o = ((Math.PI * Math.hypot(n, i)) / a) * 1.06;
      for (let s = 0; s < a; s++) {
        let c = ((s + 0.5) / a) * Math.PI,
          l = e - n * Math.cos(c),
          u = 0.35 + i * Math.sin(c),
          d = n * Math.sin(c),
          f = i * Math.cos(c),
          p = -Math.atan2(f, d),
          m = x(5.5, 0.55, o, t, 0, u, l);
        ((m.rotation.x = p), (m.castShadow = !0), (m.receiveShadow = !0), v(m));
        let h = x(5.5, 0.16, o * 1.02, r, 0, u + 0.38, l);
        ((h.rotation.x = p), (h.castShadow = !0), (h.receiveShadow = !0), v(h));
      }
    };
    (c(72, 2.2, 1.05, 12), c(67.3, 1.55, 0.78, 9), c(76.7, 1.55, 0.78, 9));
    for (let e of [-1, 1]) {
      let t = B(23, { h: 1, mat: r });
      ((t.rotation.y = Math.PI / 2), t.position.set(e * 2.72, 2.85, 72), v(t));
      for (let t of [-1, 1])
        v(x(0.24, 1.35, 0.24, r, e * 2.72, 2.85, 72 + t * 11.4));
    }
    for (let e of [-1, 1]) {
      let n = D({ w: 6, steps: 6, rise: 0.3, tread: 0.42, mat: t });
      ((n.rotation.y = e > 0 ? Math.PI : 0),
        n.position.set(0, 0, 72 + e * 13.2),
        v(n));
    }
    {
      let t = new d();
      v(C(3.1, 3.5, 0.7, e, -13, 0.7, 73.4, 10));
      let r = [
          E(`stone`, { color: 9146246, roughness: 0.98, repeat: 2 }),
          E(`stone`, { color: 7764850, roughness: 0.98, repeat: 2 }),
          E(`stone`, { color: 10133139, roughness: 0.98, repeat: 2 }),
        ],
        i = S(37);
      for (let e = 0; e < 11; e++) {
        let a = 0.55 + i() * 1.15,
          o = 1 + i() * 3.2,
          c = new n(new s(a, o, 5 + (e % 3)), r[e % 3]);
        (c.position.set(
          -13 + (i() - 0.5) * 4.2,
          1 + o / 2 + (e % 3) * 0.7,
          73.4 + (i() - 0.5) * 2.6,
        ),
          c.rotation.set((i() - 0.5) * 0.5, i() * Math.PI, (i() - 0.5) * 0.4),
          (c.castShadow = !0),
          (c.receiveShadow = !0),
          t.add(c));
      }
      let a = E(`plaster`, { color: 6190920, roughness: 0.95, repeat: 1 });
      for (let [e, r, i, o] of [
        [-14.2, 4.2, 73.8, 1.15],
        [-12, 4.6, 72.6, 1],
        [-13.3, 5, 74.4, 0.95],
        [-15.1, 3.4, 72.9, 0.85],
        [-11.3, 3.1, 74, 0.75],
      ]) {
        let s = new n(new h(o, 8, 6), a);
        (s.position.set(e, r, i), (s.castShadow = !0), t.add(s));
      }
      v(t);
    }
    let l = (e, t, n, i) => {
      let a = B(e, { h: 1, mat: r });
      ((a.rotation.y = i), a.position.set(t, 1.75, n), v(a));
    };
    for (let e of [-1, 1]) {
      let t = 72 + e * 11.25,
        n = 18.2;
      (l(n, -12.7, t, 0), l(n, 12.7, t, 0), v(x(47, 0.35, 0.8, r, 0, 1.45, t)));
    }
    for (let e of [-1, 1]) {
      let t = e * 23.4;
      (l(21.2, t, 72, Math.PI / 2), v(x(0.8, 0.35, 22.4, r, t, 1.45, 72)));
    }
    g.push({ x: 0, z: 72, w: 50, d: 30 });
  }
  for (let e of [
    {
      z: 38,
      w: 20,
      d: 12,
      h: 5.2,
      plinth: 0.9,
      bays: 3,
      name: `天王殿`,
      plaque: `真阿蘭若`,
      double: !1,
      shrink: 2,
      wallColor: 13146942,
      roofColor: 13081134,
      dadoColor: 10697260,
      colColor: 14209730,
      colSquare: !0,
      plaqueW: 3.2,
      plaqueH: 0.9,
    },
    {
      z: -8,
      w: 32,
      d: 22,
      h: 10.4,
      plinth: 2,
      bays: 5,
      name: `大雄宝殿`,
      plaque: `大雄寶殿`,
      double: !0,
      shrink: 6,
      wallColor: 10369839,
      roofColor: 12095791,
      dadoColor: 8268322,
      colColor: 10829871,
      paintedBand: !0,
      plaqueW: 6.4,
      plaqueH: 1.35,
    },
    {
      z: -88,
      w: 24,
      d: 16,
      h: 6.4,
      plinth: 2.6,
      bays: 5,
      name: `毗卢殿`,
      plaque: `毗盧殿`,
      double: !1,
      shrink: 2.2,
      wallColor: 13146942,
      roofColor: 13081134,
      dadoColor: 10697260,
      colColor: 14209730,
      colSquare: !0,
      plaqueW: 3.6,
      plaqueH: 0.95,
    },
  ]) {
    let t = ye({
      x: 0,
      z: e.z,
      w: e.w,
      d: e.d,
      h: e.h,
      plinth: e.plinth,
      bays: e.bays,
      name: e.plaque,
      double: e.double,
      roofColor: e.roofColor,
      wallColor: e.wallColor,
      roofStyle: `xieshan`,
      noDougong: !0,
      colStone: !0,
      wallShrink: e.shrink,
      dadoColor: e.dadoColor,
      colColor: e.colColor,
      colSquare: e.colSquare,
      paintedBand: e.paintedBand,
      plaqueW: e.plaqueW,
      plaqueH: e.plaqueH,
    });
    ((t.name = e.name === `大雄宝殿` ? `kaifu:mainhall` : `kaifu:${e.name}`),
      v(t),
      g.push({ x: 0, z: e.z, w: e.w + 8, d: e.d + 10 }));
  }
  for (let [e, t] of [
    [-1, `西厢房`],
    [1, `东厢房`],
  ]) {
    let n = ye({
      x: e * 40,
      z: -6,
      w: 100,
      d: 11,
      h: 3.4,
      plinth: 0.5,
      bays: 9,
      name: ``,
      roofColor: 7304312,
      wallColor: 13146942,
      ry: (e * Math.PI) / 2,
      roofStyle: `xieshan`,
      noDougong: !0,
      colStone: !0,
      wallShrink: 1.2,
      dadoColor: 9056038,
    });
    ((n.name = `kaifu:${t}`),
      v(n),
      g.push({ x: e * 40, z: -6, w: 16, d: 106 }));
  }
  for (let [e, t] of [
    [-40, `钟楼`],
    [40, `鼓楼`],
  ]) {
    let n = new d(),
      r = E(`stone`, { color: 12563872, roughness: 0.95, repeat: 3 }),
      i = E(`plaster`, { color: 10106154, roughness: 0.9, repeat: 2 }),
      a = E(`plaster`, { color: 8202786, roughness: 0.92, repeat: 2 }),
      o = E(`gold`, { color: 14135388, roughness: 0.4, metalness: 0.5 }),
      s = E(`wood`, { color: 7285280, roughness: 0.8, repeat: 1 });
    (n.add(x(12, 0.9, 12, r, 0, 0.45, 0)),
      n.add(
        x(
          12.6,
          0.18,
          12.6,
          E(`stone`, { color: 10261122, roughness: 0.95, repeat: 3 }),
          0,
          0.9,
          0,
        ),
      ),
      n.add(x(9.6, 4.6, 9.6, i, 0, 0.9 + 2.3, 0)),
      n.add(x(2.6, 3.2, 0.18, s, 0, 2.7, 4.83)),
      n.add(x(9.8, 0.4, 9.8, a, 0, 5.5, 0)),
      n.add(
        w({ text: t, w: 2.5, h: 0.75, bg: 2760984, fg: 14201962 })
          .translateY(4.55)
          .translateZ(4.87),
      ),
      n.add(x(11.2, 0.3, 11.2, a, 0, 5.68, 0)));
    let c = k({
      w: 11.4,
      d: 11.4,
      h: 1.9,
      overhang: 1.25,
      topW: 7.3,
      topD: 7.3,
      color: 13146670,
      curve: 0.4,
      rows: 3,
      cols: 14,
    });
    ((c.position.y = 5.8),
      n.add(c),
      n.add(x(8, 2.9, 8, i, 0, 7.25, 0)),
      E(`wood`, { color: 7285280, roughness: 0.85, repeat: 1 }));
    for (let [e, t, r] of [
      [0, 4.02, 0],
      [4.02, 0, Math.PI / 2],
      [-4.02, 0, Math.PI / 2],
      [0, -4.02, 0],
    ]) {
      let i = T({ w: 2.2, h: 1.4, cols: 3, rows: 2 });
      (i.position.set(e, 7.5, t), (i.rotation.y = r), n.add(i));
    }
    for (let [e, t, r] of [
      [0, 5.55, 0],
      [0, -5.55, 0],
      [5.55, 0, Math.PI / 2],
      [-5.55, 0, Math.PI / 2],
    ]) {
      let i = B(11, {
        h: 0.9,
        mat: E(`wood`, { color: 8010280, roughness: 0.9, repeat: 1 }),
      });
      (i.position.set(e, 6.15, t), (i.rotation.y = r), n.add(i));
    }
    let l = k({
      w: 10,
      d: 10,
      h: 2.5,
      overhang: 1.35,
      topW: 5.4,
      topD: 0.45,
      color: 13146670,
      curve: 0.4,
      rows: 3,
      cols: 12,
    });
    ((l.position.y = 8.7),
      n.add(l),
      n.add(
        x(
          5.6,
          0.3,
          0.5,
          E(`tile`, { color: 9594399, roughness: 0.86, repeat: 4 }),
          0,
          11.2,
          0,
        ),
      ),
      n.add(b(0.32, o, 0, 11.55, 0, 8)),
      n.add(C(0.12, 0.2, 1.1, o, 0, 12, 0, 8)),
      n.add(x(0.5, 0.2, 0.5, o, 0, 12.6, 0)),
      n.position.set(e, 0, 76),
      v(n),
      g.push({ x: e, z: 76, w: 13, d: 13 }));
  }
  (v(H(0, 7, 1.25)), g.push({ x: 0, z: 7, w: 3.4, d: 3.4 }));
  for (let [e, t] of [
    [-11, 58],
    [11, 58],
    [-11, 26],
    [11, 26],
    [-11, -34],
    [11, -34],
    [-16, 96],
    [16, 96],
  ])
    (v(V(e, t, 1)), g.push({ x: e, z: t, w: 1.4, d: 1.4 }));
  for (let [e, t, n] of [
    [-28, 58, Math.PI / 2],
    [28, 58, -Math.PI / 2],
    [-28, 96, Math.PI / 2],
    [28, 96, -Math.PI / 2],
  ])
    (v(G(e, t, n)), g.push({ x: e, z: t, w: 2.4, d: 1.2 }));
  for (let e = 0; e < 5; e++)
    (v(W(-56, -80 + e * 50, 4.2)),
      v(W(56, -80 + e * 50, 4.2)),
      g.push(
        { x: -56, z: -80 + e * 50, w: 0.8, d: 0.8 },
        { x: 56, z: -80 + e * 50, w: 0.8, d: 0.8 },
      ));
  for (let [e, t, n] of [
    [-30, 88, 1.15],
    [30, 88, 1.15],
    [-34, -34, 1.1],
    [34, -34, 1.1],
    [-62, 30, 1.05],
    [62, 30, 1.05],
  ])
    (v(
      K(e, t, 5.4, 5.4, {
        h: 0.5,
        kind: `ginkgo`,
        s: n,
        seed: Math.round(e + t + 100),
      }),
    ),
      g.push({ x: e, z: t, w: 8, d: 8 }));
  for (let [e, t, n] of [
    [-78, -92, 1.2],
    [78, -92, 1.2],
    [-78, 96, 1.1],
    [78, 96, 1.1],
  ])
    (v(
      K(e, t, 4.2, 4.2, {
        h: 0.45,
        kind: `tree`,
        s: n,
        seed: Math.round(e - t + 60),
      }),
    ),
      g.push({ x: e, z: t, w: 6, d: 6 }));
  (v(N(200, 38, 0, 131, { color: 9866620, cell: 1, y: 0.04 })),
    v(N(26, 42, 0, 129, { color: 12758406, cell: 1.4, y: 0.16 })),
    v(
      P({
        cx: -48,
        cz: 130,
        w: 68,
        d: 36,
        cols: 3,
        rows: 2,
        colorA: 10393220,
        colorB: 11576980,
        cell: 1.2,
        y: 0.07,
      }),
    ),
    v(
      P({
        cx: 48,
        cz: 130,
        w: 68,
        d: 36,
        cols: 3,
        rows: 2,
        colorA: 10393220,
        colorB: 11576980,
        cell: 1.2,
        y: 0.07,
      }),
    ),
    v(F({ cx: -48, cz: 130, w: 68, d: 36, cols: 3, rows: 2, y: 0.14 })),
    v(F({ cx: 48, cz: 130, w: 68, d: 36, cols: 3, rows: 2, y: 0.14 })),
    v(
      P({
        cx: 0,
        cz: 118,
        w: 30,
        d: 12,
        cols: 4,
        rows: 1,
        colorA: 12366236,
        colorB: 11050892,
        cell: 1.1,
        y: 0.12,
      }),
    ));
  for (let [e, t, n] of [
    [-40, 128, 1.25],
    [40, 128, 1.25],
  ])
    (v(
      K(e, t, 6.2, 6.2, {
        h: 0.55,
        kind: `ginkgo`,
        s: n,
        seed: Math.round(e * 3 + t),
      }),
    ),
      g.push({ x: e, z: t, w: 9, d: 9 }));
  let j = E(`stone`, { color: 10984842, roughness: 0.95, repeat: 2 }),
    M = E(`plaster`, { color: 6519116, roughness: 0.95, repeat: 1 });
  for (let [e, t] of [
    [-24, 120],
    [24, 120],
    [-24, 140],
    [24, 140],
    [-60, 116],
    [60, 116],
  ]) {
    (v(x(3.4, 0.62, 3.4, j, e, 0.31, t)),
      v(
        x(
          3.6,
          0.12,
          3.6,
          E(`stone`, { color: 9274484, roughness: 0.95, repeat: 2 }),
          e,
          0.6,
          t,
        ),
      ));
    let r = new n(new h(1.35, 8, 6), M);
    (r.position.set(e, 1.35, t),
      (r.castShadow = !0),
      v(r),
      g.push({ x: e, z: t, w: 4.2, d: 4.2 }));
  }
  for (let e = 0; e < 3; e++)
    (v(W(-92, 118 + e * 14, 4.6)),
      v(W(92, 118 + e * 14, 4.6)),
      v(W(-34, 114 + e * 14, 4.6)),
      v(W(34, 114 + e * 14, 4.6)),
      g.push(
        { x: -92, z: 118 + e * 14, w: 0.9, d: 0.9 },
        { x: 92, z: 118 + e * 14, w: 0.9, d: 0.9 },
      ));
  for (let [e, t, n] of [
    [-22, 132, 0],
    [22, 132, 0],
    [-22, 144, 0],
    [22, 144, 0],
  ])
    (v(G(e, t, n)), g.push({ x: e, z: t, w: 2.4, d: 1.2 }));
  (v(re(-10.5, 113, -10.5, 148, 6)),
    v(re(10.5, 113, 10.5, 148, 6)),
    v(H(-42, 114, 0.9)),
    v(H(42, 114, 0.9)),
    v(N(260, 20, 0, 160, { color: 7762024, cell: 3.2, y: 0.02 })),
    v(N(260, 7, 0, 146.5, { color: 10261380, cell: 0.9, y: 0.06 })),
    v(N(260, 7, 0, 173.5, { color: 10261380, cell: 0.9, y: 0.06 })));
  let I = E(`plaster`, { color: 14275262, roughness: 0.9, repeat: 1 });
  for (let e = -124; e <= 124; e += 9) v(x(4.2, 0.05, 0.22, I, e, 0.12, 160));
  for (let e = 0; e < 8; e++) v(x(1.1, 0.05, 14, I, -5 + e * 1.6, 0.12, 160));
  for (let e = 0; e < 13; e++) {
    let t = -124 + e * 20.8;
    (v(
      K(t, 146, 2.6, 2.6, { h: 0.35, kind: `tree`, s: 0.85, seed: e * 7 + 3 }),
    ),
      v(
        K(t + 10.4, 174, 2.6, 2.6, {
          h: 0.35,
          kind: `tree`,
          s: 0.8,
          seed: e * 7 + 9,
        }),
      ),
      e % 2 == 0 && (v(W(t + 4, 143.5, 6)), v(W(t + 4, 176.5, 6))),
      g.push({ x: t, z: 146, w: 4, d: 4 }));
  }
  {
    let e = [14272166, 13349777, 13809810, 12626055];
    for (let t = 0; t < 13; t++) {
      let n = -128 + t * 21,
        r = 190 + (t % 2) * 3,
        i = 17 + (t % 3) * 2.4,
        a = 12 + (t % 2) * 2,
        o = 7 + (t % 4) * 2.6,
        s = new d(),
        c = E(`plaster`, { color: e[t % 4], roughness: 0.92, repeat: 2 });
      (s.add(x(i, o, a, c, 0, o / 2, 0)),
        s.add(
          x(
            i + 0.4,
            0.3,
            a + 0.4,
            E(`stone`, { color: 10129536, roughness: 0.95, repeat: 2 }),
            0,
            0.15,
            0,
          ),
        ),
        s.add(
          x(
            i + 1,
            0.4,
            a + 1,
            E(`tile`, { color: 7169630, roughness: 0.9, repeat: 2 }),
            0,
            o - 0.1,
            0,
          ),
        ),
        s.add(
          x(
            i * 0.78,
            1.1,
            0.2,
            E(`wood`, { color: 8141606, roughness: 0.8, repeat: 1 }),
            0,
            3.6,
            -a / 2 - 0.08,
          ),
        ),
        s.add(x(i * 0.86, 2.6, 0.14, Z, 0, 1.6, -a / 2 - 0.08)));
      let l = E(`wood`, { color: 7291686, roughness: 0.85, repeat: 1 }),
        u = Math.max(2, Math.round(i / 4));
      for (let e = 0; e < u; e++) {
        let t = -i / 2 + ((e + 0.5) * i) / u;
        for (let e = 0; e < 2; e++)
          (o < 8 && e === 1) ||
            s.add(x(1.5, 1.3, 0.1, l, t, 5.2 + e * 2.6, -a / 2 - 0.02));
      }
      (s.position.set(n, 0, r),
        v(s),
        g.push({ x: n, z: r, w: i + 2, d: a + 2 }),
        v(q(n + i / 2 + 2.4, 178, 0.9, t + 21)));
    }
  }
  (v(
    ae({
      x0: -206,
      x1: 206,
      z0: -206,
      z1: 206,
      step: 27,
      seed: 7,
      avoid: [
        { x0: -114, x1: 114, z0: -114, z1: 114 },
        { x0: -104, x1: 104, z0: 106, z1: 152 },
        { x0: -132, x1: 132, z0: 146, z1: 206 },
        { x0: -150, x1: 150, z0: -150, z1: -116 },
      ],
      keep: 0.62,
      radius: 200,
      roofRows: 4,
      roofCols: 6,
    }),
  ),
    v(x(220, 0.24, 34, O, 0, 0.12, -127)));
  for (let e = 0; e < 14; e++)
    v(q(-100 + e * 15, -124 - (e % 3) * 6, 0.95 + (e % 3) * 0.12, e + 41));
  (v(N(9, 200, -117, -10, { color: 9407360, cell: 1, y: 0.05 })),
    v(N(9, 200, 117, 10, { color: 9407360, cell: 1, y: 0.05 })));
  let L = ee(g);
  return (L && v(L), i);
}
function xe(e) {
  let t = A[`changsha:hunanMuseum`],
    r = new d();
  ((r.name = `changsha:hunanmuseum`),
    (r.userData.focus = {
      x: 0,
      y: 22,
      z: 0,
      radius: 120,
      yaw: 0.1,
      pitch: 0.26,
      dist: 320,
    }));
  let i = t.bodyW,
    a = t.bodyD,
    o = t.height,
    s = t.roofW,
    c = t.roofWestD,
    l = t.roofEastD,
    u = t.columnH,
    p = u,
    m = 2.4,
    h = u - 5.9,
    v = o - u;
  (t.roofTrussH, t.height);
  let b = new n(
    new _(220, 220, 0.6, 56),
    new y({ color: 9141607, roughness: 1 }),
  );
  ((b.position.y = -0.3), (b.receiveShadow = !0), r.add(b));
  let S = (e) => (r.add(e), e),
    C = [],
    T = E(`stone`, {
      color: 7245731,
      roughness: 0.26,
      metalness: 0.35,
      repeat: 2,
    }),
    D = E(`stone`, {
      color: 5071988,
      roughness: 0.24,
      metalness: 0.4,
      repeat: 2,
    }),
    O = E(`stone`, { color: 13222838, roughness: 0.9, repeat: 2 }),
    k = E(`stone`, { color: 12433063, roughness: 0.9, repeat: 2 }),
    j = E(`stone`, { color: 12169891, roughness: 0.92, repeat: 2 });
  (E(`stone`, { color: 4869970, roughness: 0.46, metalness: 0.34, repeat: 2 }),
    E(`stone`, { color: 3356731, roughness: 0.52, metalness: 0.3, repeat: 2 }));
  let M = E(`stone`, {
      color: 7041140,
      roughness: 0.44,
      metalness: 0.5,
      repeat: 2,
    }),
    I = E(`stone`, { color: 12499116, roughness: 0.95, repeat: 3 }),
    L = E(`stone`, { color: 13815492, roughness: 0.94, repeat: 3 }),
    R = new d();
  ((R.name = `hunan:podium`),
    R.add(x(i, m, a, I, 0, m / 2, 0)),
    R.add(x(i - 0.6, 0.4, a - 0.6, L, 0, 2.1999999999999997, 0)));
  let z = E(`stone`, { color: 10130308, roughness: 0.95, repeat: 3 });
  for (let e = -i / 2 + 12; e < i / 2 - 6; e += 12)
    (R.add(x(0.14, m, 0.24, z, e, m / 2, -a / 2 - 0.01)),
      R.add(x(0.14, m, 0.24, z, e, m / 2, a / 2 + 0.01)));
  (S(R), C.push({ x: 0, z: 0, w: i + 2, d: a + 4 }));
  let V = new d();
  V.name = `hunan:body`;
  let H = h - m;
  V.add(x(i - 1, H, a - 1, T, 0, m + H / 2, 0));
  let U = 2.4,
    J = 0.5,
    Y = 0.5;
  for (let e = -i / 2 + 1.2; e <= i / 2 - 1.2; e += U) {
    let t = Math.abs(e) > i / 2 - 3.5;
    if (Math.round((e + i) * 10) % 13 < 3 && !t) continue;
    let n = Math.round(e * 7) % 2 == 0 ? O : k;
    (V.add(x(J, H, Y, n, e, m + H / 2, -a / 2 + Y / 2)),
      V.add(x(J, H, Y, n, e, m + H / 2, a / 2 - Y / 2)));
  }
  for (let e = -a / 2 + 1.2; e <= a / 2 - 1.2; e += U) {
    let t = Math.abs(e) > a / 2 - 3.5;
    if (Math.round((e + a) * 10) % 11 < 2 && !t) continue;
    let n = Math.round(e * 5) % 2 == 0 ? O : k;
    (V.add(x(Y, H, J, n, -i / 2 + Y / 2, m + H / 2, e)),
      V.add(x(Y, H, J, n, i / 2 - Y / 2, m + H / 2, e)));
  }
  for (let e of [m + H * 0.42, m + H * 0.74])
    (V.add(x(i, 0.4, 0.5, j, 0, e, -a / 2 + 0.25)),
      V.add(x(i, 0.4, 0.5, j, 0, e, a / 2 - 0.25)),
      V.add(x(0.5, 0.4, a, j, -i / 2 + 0.25, e, 0)),
      V.add(x(0.5, 0.4, a, j, i / 2 - 0.25, e, 0)));
  (V.add(x(i, 1.1, a, j, 0, h - 0.55, 0)),
    V.add(x(i - 1, 0.3, a - 1, I, 0, h - 0.15, 0)),
    S(V));
  let oe = (e) => c / 2 + ((l - c) / 2) * ((e + s / 2) / s),
    se = new d();
  se.name = `hunan:columns`;
  let ce = 2.5,
    le = (e, t) => {
      let n = Math.hypot(e, t) || 1,
        r = e - (e / n) * ce,
        i = t - (t / n) * ce,
        a = p - h;
      (se.add(x(0.9, a, 0.24, M, r, h + a / 2, i)),
        se.add(x(0.24, a, 0.9, M, r, h + a / 2, i)));
    };
  for (let e = 0; e <= 12; e++) {
    let t = -s / 2 + (e * s) / 12;
    (le(t, oe(t) - 0.2), le(t, -oe(t) + 0.2));
  }
  for (let e of [-1, 0, 1])
    (le(-s / 2, ((e * c) / 2) * 0.8), le(s / 2, ((e * l) / 2) * 0.6));
  S(se);
  for (let e = 0; e <= 6; e++) {
    let t = -60 + e * 20;
    S(x(0.16, 0.16, 2 * (oe(t) - 2), M, t, (h + p) / 2, 0));
  }
  let X = new d();
  ((X.name = `hunan:roof`),
    X.add(x(96, 4.6, 56, D, -8, h + 2.3, 0)),
    X.add(x(100, 0.5, 60, j, -8, h + 4.35, 0)));
  let Z = ve({
    L: s,
    wW: c,
    wE: l,
    h: v,
    color: 4869970,
    cols: 28,
    rows: 5,
    fasciaH: 2.2,
  });
  ((Z.position.y = p), X.add(Z));
  {
    Z.updateMatrixWorld(!0);
    let e = new f().setFromObject(Z),
      t = e.max.x - e.min.x,
      n = e.max.z - e.min.z;
    Z.scale.set(s / t, 1, c / n);
  }
  for (let e = 0; e < 6; e++) {
    let t = -40 + e * 16,
      r = new n(new g(0.22, 0.22, 3.4), M);
    (r.position.set(t, p - 1.4, 30), (r.rotation.x = -0.5), X.add(r));
  }
  S(X);
  let Q = a / 2;
  (S(
    N(240, 169 - Q, 0, (Q + 169) / 2, { color: 11774098, cell: 1.1, y: 0.05 }),
  ),
    S(
      P({
        cx: 0,
        cz: (Q + 169) / 2,
        w: 236,
        d: 169 - Q - 4,
        cols: 6,
        rows: 3,
        colorA: 12168598,
        colorB: 11379081,
        cell: 1.2,
        y: 0.1,
      }),
    ),
    S(
      N(28, 169 - Q - 4, 0, (Q + 169) / 2, {
        color: 12758146,
        cell: 1.7,
        y: 0.16,
      }),
    ),
    S(
      F({
        cx: 0,
        cz: (Q + 169) / 2,
        w: 236,
        d: 169 - Q - 4,
        cols: 6,
        rows: 3,
        y: 0.16,
      }),
    ),
    S(N(200, 12, 0, Q + 6, { color: 13090216, cell: 1, y: 0.05 })),
    S(te(64, 16, m / 16, 0.42, Q, I)),
    S(x(9, 0.26, 17.6, L, 0, 0.13, Q)),
    S(te(18, 12, m / 12, 0.42, Q, I).translateX(-66)),
    S(te(18, 12, m / 12, 0.42, Q, I).translateX(66)));
  for (let e of [-32.9, -56.6, -75.4, 32.9, 56.6, 75.4]) {
    let t = he({ w: 1.4, z0: Q, steps: 16, rise: m / 16, tread: 0.42, mat: L });
    ((t.position.x = e), S(t));
  }
  (S(me(-13, Q + 9.5, 1.15)), S(me(13, Q + 9.5, 1.15)));
  let $ = a / 2 + 2.2;
  S(x(60, 22, 12, D, 0, 13.4, a / 2 - 3.8));
  for (let e = -29.4; e <= 29.4; e += 2.4) S(x(0.24, 22, 0.4, M, e, 13.4, $));
  (S(x(60, 0.35, 0.6, j, 0, 24.4, $)),
    S(x(64, 0.8, 3, L, 0, 24.799999999999997, a / 2)),
    S(x(70, 0.7, 11, L, 0, 26.4, a / 2 + 0.6)));
  for (let e of [-29, -21, 21, 29]) S(x(1.8, 24, 1.6, O, e, 12, $ + 0.7));
  for (let e of [0, -14, 14])
    S(
      x(
        8,
        14,
        0.6,
        E(`stone`, {
          color: 2764595,
          roughness: 0.4,
          metalness: 0.3,
          repeat: 2,
        }),
        e,
        9.4,
        $ + 0.3,
      ),
    );
  S(
    w({ text: `湖南博物院`, w: 13, h: 2.6 })
      .translateY(19.9)
      .translateZ(a / 2 + 3.6),
  );
  for (let e of [-40, 40, -76, 76])
    (S(ie(e, Q + 21, 15)), C.push({ x: e, z: Q + 21, w: 1.6, d: 1.6 }));
  for (let e = 0; e < 5; e++)
    for (let t of [-1, 1])
      (S(W(t * 112, 68 + e * 22, 6.2)),
        C.push({ x: t * 112, z: 68 + e * 22, w: 1, d: 1 }));
  for (let e = 0; e < 5; e++)
    for (let t of [-1, 1]) S(W(t * 46, 86 + e * 20, 5.4));
  for (let e = 0; e < 4; e++)
    for (let t of [-1, 1])
      (S(G(t * 104, 92 + e * 24, 0)),
        C.push({ x: t * 104, z: 92 + e * 24, w: 2.6, d: 1.4 }));
  for (let [e, t, n, r] of [
    [-126, 118, 18, 46],
    [126, 118, 18, 46],
    [-74, 158, 46, 12],
    [74, 158, 46, 12],
  ])
    (S(
      K(e, t, n, r, { h: 0.55, kind: `shrub`, s: 1, seed: Math.round(e + t) }),
    ),
      C.push({ x: e, z: t, w: n + 2, d: r + 2 }));
  let ue = E(`water`, {
    color: 7246752,
    roughness: 0.26,
    metalness: 0.15,
    repeat: 2,
  });
  for (let e of [-1, 1]) {
    S(x(44, 0.5, 16, I, e * 56, 0.25, 130));
    let t = x(40, 0.14, 12, ue, e * 56, 0.53, 130);
    ((t.receiveShadow = !0), S(t), C.push({ x: e * 56, z: 130, w: 46, d: 18 }));
  }
  (S(re(-96, 165, 96, 165, 16, { h: 0.9, color: 10327947 })),
    S(ne(0, 168, 190, { w: 3.4, h: 1.35 })));
  for (let e = 0; e < 7; e++)
    for (let t of [-1, 1])
      (S(
        K(t * 68, 72 + e * 14, 5.6, 5.6, {
          h: 0.5,
          kind: `tree`,
          s: 1,
          seed: e * 11 + (t > 0 ? 5 : 2),
        }),
      ),
        C.push({ x: t * 68, z: 72 + e * 14, w: 8, d: 8 }));
  let de = E(`plaster`, { color: 6255176, roughness: 0.95, repeat: 2 });
  for (let e of [-1, 1])
    (S(x(24, 0.24, 100, de, e * 84, 0.12, 114)),
      S(ne(e * 97, 114, 100, { w: 1.4, h: 0.95, ry: 0 })));
  for (let e of [74, 94, 114])
    for (let t of [-1, 1])
      S(
        K(t * 38, e, 7, 14, {
          h: 0.5,
          kind: `shrub`,
          s: 0.95,
          seed: Math.round(e + t * 3),
        }),
      );
  (S(N(40, 22, 0, 98, { color: 13286560, cell: 1.3, y: 0.2 })),
    S(
      x(
        46,
        0.12,
        1.8,
        E(`stone`, { color: 7301728, roughness: 0.9, repeat: 3 }),
        0,
        0.22,
        85,
      ),
    ),
    S(
      x(
        46,
        0.12,
        1.8,
        E(`stone`, { color: 7301728, roughness: 0.9, repeat: 3 }),
        0,
        0.22,
        111,
      ),
    ),
    S(
      x(
        1.8,
        0.12,
        27.8,
        E(`stone`, { color: 7301728, roughness: 0.9, repeat: 3 }),
        -22.1,
        0.22,
        98,
      ),
    ),
    S(
      x(
        1.8,
        0.12,
        27.8,
        E(`stone`, { color: 7301728, roughness: 0.9, repeat: 3 }),
        22.1,
        0.22,
        98,
      ),
    ));
  for (let [e, t] of [
    [-26, 88],
    [26, 88],
    [-26, 108],
    [26, 108],
  ])
    (S(me(e, t, 0.95)), C.push({ x: e, z: t, w: 3, d: 3 }));
  let fe = x(60, 0.14, 130, ue, 178, 0.36, 0);
  ((fe.receiveShadow = !0), S(fe));
  let pe = E(`stone`, { color: 11117460, roughness: 0.95, repeat: 3 });
  (S(x(3, 0.62, 134, pe, 146.5, 0.31, 0)),
    S(x(64, 0.62, 3, pe, 179, 0.31, -66.5)),
    S(x(64, 0.62, 3, pe, 179, 0.31, 66.5)));
  let ge = E(`wood`, { color: 9071177, roughness: 0.9, repeat: 1 });
  for (let e = -56; e <= 56; e += 4) S(x(5, 0.22, 2.4, ge, 145, 0.5, e));
  let _e = B(104, { h: 0.95 });
  ((_e.rotation.y = Math.PI / 2), _e.position.set(142.6, 0.6, 0), S(_e));
  let ye = B(58, { h: 0.95 });
  (ye.position.set(146, 0.6, -58), S(ye));
  for (let e = 0; e < 14; e++) S(q(142, -60 + e * 10.2, 1.05, e + 31));
  (S(
    new n(new g(3, 0.6, 7.2), ge)
      .translateX(184)
      .translateZ(-30)
      .translateY(0.35),
  ),
    S(
      new n(new g(3, 0.6, 7.2), ge)
        .translateX(170)
        .translateZ(26)
        .translateY(0.35),
    ),
    S(
      ae({
        x0: -206,
        x1: 206,
        z0: -206,
        z1: 206,
        step: 28,
        seed: 9,
        avoid: [
          { x0: -120, x1: 120, z0: -64, z1: 64 },
          { x0: -126, x1: 126, z0: 58, z1: 172 },
          { x0: 140, x1: 212, z0: -70, z1: 70 },
          { x0: -190, x1: -120, z0: -96, z1: 66 },
          { x0: -108, x1: 108, z0: -130, z1: -70 },
          { x0: -160, x1: 160, z0: 166, z1: 192 },
        ],
        keep: 0.66,
        radius: 200,
        roofRows: 4,
        roofCols: 6,
      }),
    ),
    S(x(56, 0.24, 150, de, -150, 0.12, -10)),
    S(x(200, 0.24, 56, de, 0, 0.12, -100)));
  for (let e = 0; e < 8; e++)
    S(q(-150, -60 + e * 17, 1 + (e % 3) * 0.1, e + 3));
  for (let e = 0; e < 14; e++)
    S(q(-96 + e * 14, -96 - (e % 2) * 5, 0.95 + (e % 3) * 0.08, e + 40));
  S(N(300, 16, 0, 178, { color: 7762024, cell: 3.4, y: 0.03 }));
  for (let e = 0; e < 15; e++)
    S(
      K(-126 + e * 18, 178, 2.6, 2.6, {
        h: 0.35,
        kind: `tree`,
        s: 0.8,
        seed: e * 9 + 4,
      }),
    );
  let be = ee(C);
  return (be && S(be), r);
}
export { xe as buildHunanMuseum, be as buildKaifu };

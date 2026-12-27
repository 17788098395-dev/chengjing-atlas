import {
  I as e,
  J as t,
  L as n,
  O as r,
  U as i,
  f as a,
  k as o,
  p as s,
  x as c,
  z as l,
} from "./three-vendor-DY0bgGWj.js";
import {
  A as u,
  B as d,
  C as f,
  E as p,
  F as m,
  O as h,
  z as g,
} from "./index-B4hg1884.js";
import { l as _, r as v, s as y } from "./materials-XGWtRqu5.js";
import { n as b, t as x } from "./roof-C8oXb6Q0.js";
import { t as S } from "./osm-Dp4eb1iV.js";
import { a as C, i as w, l as T, u as E } from "./parts-CgHfPf_A.js";
var D = 7039587,
  O = (e) => v(`wood`, { color: e, roughness: 0.88, repeat: 1 }),
  k = (e, t = 4) => v(`stone`, { color: e, roughness: 0.95, repeat: t }),
  A = [
    `陈麻花`,
    `古镇鸡杂`,
    `毛血旺`,
    `酸辣粉`,
    `山城小汤圆`,
    `磁器口麻花`,
    `老街豆花`,
    `巴渝人家`,
    `椒盐花生`,
    `糍粑铺`,
    `老茶馆`,
    `竹编坊`,
    `蜀绣庄`,
    `码头鱼庄`,
    `糖关刀`,
    `合川桃片`,
  ];
function j(e) {
  let t = 1.6 + 1.25 * Math.sin((e + 60) / 105) + 0.35 * Math.sin(e / 47);
  return Math.max(0.05, t);
}
function M({
  x0: n,
  x1: i,
  z0: o,
  z1: s,
  seg: c = 120,
  yFn: l = j,
  yOff: u = 0,
  color: d = 11510927,
  cell: f = 0.5,
}) {
  let p = g(d, f),
    m = p.userData.tileMeters || 16,
    h = p.clone();
  ((h.map = p.map.clone()),
    (h.map.wrapS = h.map.wrapT = t),
    h.map.repeat.set(1, 1),
    (h.map.needsUpdate = !0),
    (h.roughness = 0.95),
    (h.metalness = 0));
  let _ = [],
    v = [],
    y = [];
  for (let e = 0; e <= c; e++) {
    let t = o + ((s - o) * e) / c,
      r = l(t) + u;
    (_.push(n, r, t, i, r, t), v.push(n / m, t / m, i / m, t / m));
  }
  for (let e = 0; e < c; e++) {
    let t = e * 2,
      n = t + 1,
      r = t + 2,
      i = t + 3;
    y.push(t, r, n, n, r, i);
  }
  let b = new a();
  (b.setAttribute(`position`, new r(_, 3)),
    b.setAttribute(`uv`, new r(v, 2)),
    b.setIndex(y),
    b.computeVertexNormals());
  let x = new e(b, h);
  return ((x.receiveShadow = !0), x);
}
var N = null,
  P = null;
function F() {
  if (P) return P;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    r = t.createRadialGradient(64, 64, 4, 64, 64, 64);
  return (
    r.addColorStop(0, `rgba(0,0,0,0.55)`),
    r.addColorStop(0.55, `rgba(0,0,0,0.30)`),
    r.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = r),
    t.fillRect(0, 0, 128, 128),
    (N = new s(e)),
    (P = new n({ map: N, transparent: !0, depthWrite: !1, opacity: 1 })),
    P
  );
}
function I(t, n) {
  let r = new e(new i(t, n), F());
  return (
    (r.rotation.x = -Math.PI / 2),
    (r.position.y = 0.02),
    (r.renderOrder = 1),
    r
  );
}
var L = null;
function R() {
  return (
    L ||
    ((L = new l({
      color: 2761504,
      emissive: 16764810,
      emissiveIntensity: 1.15,
      roughness: 0.6,
    })),
    L)
  );
}
function z({
  w: t = 1.6,
  h: n = 1.8,
  cols: r = 4,
  rows: a = 3,
  depth: s = 0.06,
} = {}) {
  let c = new o(),
    l = O(8014636),
    u = Math.min(0.07, t * 0.05);
  (c.add(p(t, u, s, l, 0, n / 2 - u / 2, 0)),
    c.add(p(t, u, s, l, 0, -n / 2 + u / 2, 0)),
    c.add(p(u, n, s, l, -t / 2 + u / 2, 0, 0)),
    c.add(p(u, n, s, l, t / 2 - u / 2, 0, 0)));
  for (let e = 1; e < r; e++)
    c.add(p(u * 0.6, n - u, s * 0.8, l, -t / 2 + (e / r) * t, 0, 0));
  for (let e = 1; e < a; e++)
    c.add(p(t - u, u * 0.6, s * 0.8, l, 0, -n / 2 + (e / a) * n, 0));
  let d = new e(new i(Math.max(0.2, t - u * 2), Math.max(0.2, n - u * 2)), R());
  return ((d.position.z = -s * 0.62), c.add(d), c);
}
var B = new Map();
function V(e, t = 2759698, n = 15123833) {
  let r = e + `|` + t.toString(16) + `|` + n.toString(16),
    i = B.get(r);
  if (i) return i;
  let a = document.createElement(`canvas`);
  ((a.width = 512), (a.height = 128));
  let o = a.getContext(`2d`),
    c = (e) => `#` + (e >>> 0).toString(16).padStart(6, `0`);
  ((o.fillStyle = c(t)),
    o.fillRect(0, 0, 512, 128),
    (o.strokeStyle = `rgba(240,214,150,0.65)`),
    (o.lineWidth = 7),
    o.strokeRect(9, 9, 494, 110),
    (o.fillStyle = c(n)),
    (o.font = `bold 74px "KaiTi","STKaiti",serif`),
    (o.textAlign = `center`),
    (o.textBaseline = `middle`),
    o.fillText(e, 256, 70));
  let u = new s(a);
  u.anisotropy = 4;
  let d = new l({ map: u, roughness: 0.72 });
  return (B.set(r, d), d);
}
var H = () => v(`wood`, { color: 2759698, roughness: 0.85, repeat: 1 });
function U(t, n, r, a, s) {
  let c = new o();
  c.add(p(n + 0.16, r + 0.16, 0.1, H(), 0, 0, 0));
  let l = new e(new i(n, r), V(t, a, s));
  return ((l.position.z = 0.06), c.add(l), c);
}
function W({ s: e = 1 } = {}) {
  let t = new o();
  (t.add(h(0.015 * e, 0.015 * e, 0.5 * e, f.woodDark, 0, 0.25 * e, 0, 4)),
    t.add(h(0.15 * e, 0.19 * e, 0.1 * e, f.woodDark, 0, 0, 0, 6)));
  let n = d(0.28 * e, f.lantern, 0, -0.3 * e, 0, 8);
  return (
    (n.scale.y = 1.22),
    t.add(n),
    t.add(h(0.17 * e, 0.13 * e, 0.08 * e, f.woodDark, 0, -0.63 * e, 0, 6)),
    t.add(h(0.03 * e, 0.05 * e, 0.2 * e, O(13148746), 0, -0.77 * e, 0, 4)),
    t
  );
}
function G(e = 1) {
  let t = new o();
  return (
    t.add(h(0.015, 0.015, 0.45 * e, f.woodDark, 0, 0.22 * e, 0, 4)),
    t.add(h(0.13 * e, 0.16 * e, 0.08 * e, f.woodDark, 0, 0, 0, 6)),
    t.add(h(0.17 * e, 0.2 * e, 0.34 * e, f.lantern, 0, -0.21 * e, 0, 8)),
    t.add(h(0.03 * e, 0.05 * e, 0.16 * e, O(13148746), 0, -0.44 * e, 0, 4)),
    t
  );
}
function K(e, t, n, r = 0.9) {
  let i = new o(),
    a = j(e);
  for (let o = 0; o < n; o++) {
    let s = (o + 0.5) / n,
      c = G(r);
    (c.position.set(-3 + 6 * s, a + t - Math.sin(s * Math.PI) * 0.5, e),
      i.add(c));
  }
  return (i.add(p(6.2, 0.04, 0.04, f.woodDark, 0, a + t + 0.28, e)), i);
}
function q() {
  let e = new o(),
    t = k(10130308, 3);
  return (
    e.add(p(1.4, 0.2, 1.4, t, 0, 0.1, 0)),
    e.add(h(0.75, 0.6, 0.9, t, 0, 0.65, 0, 12)),
    e.add(h(0.84, 0.84, 0.12, t, 0, 1.12, 0, 12)),
    e.add(
      h(
        0.66,
        0.66,
        0.08,
        v(`water`, { color: 4025199, roughness: 0.2, metalness: 0.2 }),
        0,
        1.1,
        0,
        12,
      ),
    ),
    e
  );
}
function J() {
  let e = new o(),
    t = k(9406584, 2);
  return (
    e.add(p(1.4, 0.35, 1, t, 0, 0.17, 0)),
    e.add(p(0.9, 1.7, 0.28, t, 0, 1.15, 0)),
    e.add(p(1.1, 0.18, 0.5, k(10130308, 2), 0, 2, 0)),
    e
  );
}
function Y(e) {
  let t = new o(),
    n = v(`plaster`, { color: 7178830, roughness: 0.9, repeat: 1 });
  return (
    t.add(h(0.22, 0.34, 3, O(6047282), 0, 1.5, 0, 6)),
    t.add(d(1.5, n, 0, 3.6, 0, 10)),
    t.add(d(1, n, 0.9, 3.1, 0.4, 8)),
    t
  );
}
function X(e, t, n) {
  let r = new o(),
    i = k(11050636, 2);
  (r.add(p(1, 0.6, 1, i, 0, 0.3, 0)),
    r.add(p(1.12, 0.12, 1.12, k(9866620, 2), 0, 0.62, 0)));
  let a = v(`plaster`, { color: 7637327, roughness: 0.9, repeat: 1 });
  return (
    r.add(d(0.52, a, 0, 0.95, 0, 8)),
    r.position.set(e, j(t), t),
    (r.rotation.y = n),
    r
  );
}
function ee(e, t, n, r) {
  let i = new o(),
    a = O(8017205);
  (i.add(p(1.8, 0.85, 0.95, a, 0, 0.42, 0)),
    i.add(p(2, 0.1, 1.1, O(5256736), 0, 0.9, 0)));
  for (let [e, t] of [
    [-0.8, -0.4],
    [0.8, -0.4],
    [-0.8, 0.4],
    [0.8, 0.4],
  ])
    i.add(h(0.04, 0.045, 2, f.woodDark, e, 1, t, 4));
  let s = p(
    2.2,
    0.07,
    1.35,
    r === 0 ? f.red : r === 1 ? f.plasterWarm : f.roofBlue,
    0,
    2.02,
    0,
  );
  ((s.rotation.x = 0.1), i.add(s));
  let c = W({ s: 0.5 });
  return (
    c.position.set(0, 1.7, 0.5),
    i.add(c),
    (i.rotation.y = n),
    i.position.set(e, j(t), t),
    i
  );
}
function te(e, t, n, r = 2) {
  let i = new o();
  return (
    i.add(p(0.7, 0.05, 0.05, f.woodDark, 0, r, 0)),
    i.add(p(0.5, r - 0.12, 0.05, n, 0, r / 2, 0)),
    i.add(p(0.56, 0.1, 0.06, O(13148746), 0, r - 0.04, 0)),
    i.position.set(e, j(t) + 1, t),
    i
  );
}
function ne({ w: e = 8, d: t = 7, floors: n = 1, seed: r = 1 } = {}) {
  let i = new o(),
    a = m(r * 131 + 7),
    s = (n === 2 ? 3.1 : 3.6) + a() * (n === 2 ? 0.8 : 1.05),
    c = O(7227950),
    l = v(`wood`, { color: 8017462, roughness: 0.9, repeat: 2 }),
    u = v(`plaster`, { color: 15129024, roughness: 0.93, repeat: 2 });
  v(`tile`, { color: D, roughness: 0.88, repeat: 3 });
  let d = k(11050636, 2);
  (i.add(p(e + 0.5, 1.7, t + 0.5, d, 0, -0.35, 0)),
    i.add(p(e + 0.34, 0.42, t + 0.34, k(9866620, 2), 0, 0.34, 0)),
    i.add(p(e + 0.2, 0.14, t + 0.2, c, 0, 0.6, 0)));
  let f = 0.62;
  i.add(p(e, s, 0.22, l, 0, f + s / 2, -t / 2 + 0.11));
  for (let n of [-1, 1])
    i.add(p(0.2, s, t, u, n * (e / 2 - 0.1), f + s / 2, 0));
  for (let n of [-e / 2 + 0.16, e / 2 - 0.16])
    for (let e of [-t / 2 + 0.16, t / 2 - 0.22])
      i.add(h(0.15, 0.17, s, c, n, f + s / 2, e, 6));
  let g = e / 3;
  for (let n = 0; n <= 3; n++)
    i.add(p(0.16, s, 0.16, c, -e / 2 + g * n, f + s / 2, t / 2 - 0.06));
  i.add(p(e + 0.06, 0.14, 0.1, c, 0, 1.6400000000000001, t / 2 - 0.03));
  for (let n = 0; n < 3; n++) {
    let r = -e / 2 + g * (n + 0.5);
    if (n === 1) {
      let e = g * 0.62,
        n = s * 0.7;
      (i.add(p(e, n, 0.12, O(4993568), r, f + n / 2, t / 2 - 0.06)),
        i.add(p(e + 0.24, 0.14, 0.32, d, r, 0.69, t / 2 + 0.02)),
        i.add(p(e + 0.34, 0.12, 0.18, c, r, f + n + 0.04, t / 2 - 0.02)));
    } else {
      let e = z({ w: g * 0.76, h: s * 0.56, cols: 4, rows: 4 });
      (e.position.set(r, f + s * 0.55, t / 2 - 0.02), i.add(e));
    }
  }
  (i.add(p(e + 0.6, 0.3, 0.3, c, 0, f + s - 0.12, t / 2 + 0.2)),
    i.add(
      p(
        e + 0.9,
        0.14,
        0.95,
        v(`tile`, { color: 6120028, roughness: 0.9 }),
        0,
        f + s + 0.12,
        t / 2 + 0.45,
      ),
    ));
  let _ = O(5256736),
    y = Math.max(3, Math.round(e / 1.6));
  for (let n = 0; n <= y; n++) {
    let r = -e / 2 + (e * n) / y;
    (i.add(p(0.16, 0.2, 0.62, _, r, f + s, t / 2 + 0.3)),
      i.add(p(0.26, 0.12, 0.34, _, r, f + s + 0.16, t / 2 + 0.12)));
  }
  let S = f + s;
  if (n === 2) {
    let n = 2.4 + a() * 0.5,
      r = x({
        w: e + 1.4,
        d: t + 1.2,
        h: 0.62,
        overhang: 0.5,
        color: 6120028,
        curve: 0.3,
        rows: 2,
        cols: Math.max(8, Math.round(e)),
      });
    ((r.position.y = S + 0.02), i.add(r));
    let o = e - 0.5,
      s = t - 0.6;
    i.add(p(o, n, s, u, 0, S + n / 2, -0.25));
    for (let e of [-o / 2 + 0.12, o / 2 - 0.12])
      i.add(h(0.12, 0.13, n, c, e, S + n / 2, s / 2 - 0.32, 6));
    let l = z({ w: o * 0.68, h: n * 0.46, cols: 6, rows: 3 });
    (l.position.set(0, S + n * 0.54, s / 2 - 0.28),
      i.add(l),
      i.add(p(o + 0.3, 0.12, 0.5, c, 0, S + 0.36, s / 2 - 0.06)),
      (S += n));
  }
  let C = 1.7 + a() * 0.5,
    w = e + 0.9,
    T = t + 0.7,
    E = b({
      w,
      d: T,
      h: C,
      overhang: 0.72,
      topW: w - 0.4,
      topD: 0.5,
      color: D,
      curve: 0.3,
      rows: 3,
      cols: Math.max(6, Math.round(w / 1.1)),
      finial: !1,
      ridge: !0,
    });
  ((E.position.y = S),
    (E.rotation.y = Math.PI / 2),
    E.traverse((e) => {
      e.isMesh && ((e.castShadow = !0), (e.receiveShadow = !0));
    }),
    i.add(E));
  let j = S - f + C + 0.75,
    M = v(`plaster`, { color: 14734008, roughness: 0.93, repeat: 1 }),
    N = v(`tile`, { color: 6120028, roughness: 0.9, repeat: 1 });
  for (let n of [-1, 1]) {
    let r = n * (e / 2 + 0.02);
    (i.add(p(0.2, j, t + 0.2, M, r, f + j / 2, 0)),
      i.add(p(0.34, 0.16, t + 0.36, N, r, f + j + 0.02, 0)),
      i.add(p(0.26, j * 0.42, t * 0.5, M, r, f + j + j * 0.21, 0)),
      i.add(p(0.4, 0.16, t * 0.5 + 0.3, N, r, f + j + j * 0.42 + 0.02, 0)));
  }
  let P = A[Math.floor(a() * A.length)],
    F = U(P, Math.min(3.4, e * 0.46), 0.84, 2759698, 15123833);
  (F.position.set(0, f + s - 0.72, t / 2 + 0.26), i.add(F));
  for (let n of [-1, 1]) {
    let r = W({ s: 0.95 });
    (r.position.set(n * (e / 2 - 0.72), f + s - 0.18, t / 2 + 0.44), i.add(r));
  }
  return (i.add(I(e + 2.4, t + 2.4)), i);
}
function Z({
  x: e = 0,
  y: t = 0,
  z: n = 0,
  ry: r = 0,
  w: i = 10,
  h: a = 7.2,
  text: s = `磁器口`,
  color: c = D,
} = {}) {
  let l = new o(),
    u = O(9321259),
    d = O(3104602),
    f = k(11116686, 2);
  for (let e of [-1, 1])
    (l.add(p(1.2, 0.42, 1.2, f, e * i * 0.38, 0.2, 0)),
      l.add(h(0.29, 0.35, a, u, e * i * 0.38, a / 2, 0, 8)),
      l.add(p(0.42, 0.5, 0.5, d, e * i * 0.3, a - 1.4, 0)));
  (l.add(p(i, 0.5, 0.7, d, 0, a - 0.6, 0)),
    l.add(p(i * 0.82, 0.36, 0.55, d, 0, a - 1.15, 0)));
  let m = b({
    w: i + 1.6,
    d: 4,
    h: 1.5,
    overhang: 0.85,
    color: c,
    curve: 0.42,
    rows: 5,
    cols: Math.round(i * 1.4),
  });
  ((m.position.y = a - 0.3), l.add(m));
  let g = U(s, 3.2, 1.05, 2365970, 15254647);
  (g.position.set(0, a - 2, 0.42), l.add(g));
  for (let e of [-1, 1]) {
    let t = W({ s: 1.1 });
    (t.position.set(e * i * 0.3, a - 1.55, 0.3), l.add(t));
  }
  return (
    l.add(I(i + 2.4, 5.2)),
    l.position.set(e, t, n),
    (l.rotation.y = r),
    l
  );
}
function re({
  w: t = 8,
  d: n = 7,
  seed: r = 1,
  waterY: i = -0.8,
  deckY: a = 1.9,
} = {}) {
  let s = new o();
  m(r * 97 + 3);
  let c = O(7227950),
    l = O(5125153),
    u = [
      v(`plaster`, { color: 14997181, roughness: 0.92, repeat: 2 }),
      v(`wood`, { color: 8214072, roughness: 0.9, repeat: 2 }),
      v(`plaster`, { color: 14469544, roughness: 0.92, repeat: 2 }),
    ][r % 3],
    d = v(`tile`, { color: D, roughness: 0.88, repeat: 3 }),
    f = i - a,
    g = -f;
  for (let e of [-1, 1])
    for (let r of [-1, 1])
      s.add(
        h(0.24, 0.28, g, l, e * (t / 2 - 0.6), f + g / 2, r * (n / 2 - 0.6), 6),
      );
  for (let e of [-1, 1])
    s.add(
      h(0.2, 0.24, g + 0.5, l, e * (t / 2 - 0.2), f + g / 2, n / 2 + 0.5, 6),
    );
  for (let e of [-n / 2 + 0.6, n / 2 - 0.6])
    s.add(p(t - 0.6, 0.2, 0.2, l, 0, f + g * 0.55, e));
  s.add(p(t + 1.8, 0.32, n + 1.4, c, 0, -0.12, 0.2));
  let y = 2.9;
  s.add(p(t, y, n, u, 0, y / 2, 0));
  let x = z({ w: t * 0.6, h: y * 0.48, cols: 5, rows: 3 });
  (x.position.set(0, y * 0.55, n / 2 + 0.02), s.add(x));
  let S = new o();
  for (let e = 0; e <= 6; e++)
    S.add(
      p(
        0.09,
        0.9,
        0.09,
        c,
        -t / 2 - 0.6 + (e * (t + 1.2)) / 6,
        0.45,
        n / 2 + 0.95,
      ),
    );
  (S.add(p(t + 1.2, 0.1, 0.14, c, 0, 0.92, n / 2 + 0.95)), s.add(S));
  let C = 2.5,
    w = t - 0.7,
    T = n - 0.7;
  s.add(p(w, C, T, u, 0, 4.15, -0.2));
  let E = z({ w: w * 0.58, h: C * 0.48, cols: 5, rows: 2 });
  (E.position.set(0, 4.275, T / 2 - 0.18), s.add(E));
  let k = b({
    w: w + 2.4,
    d: T + 1.6,
    h: 0.7,
    overhang: 0.4,
    topW: w + 0.4,
    topD: T + 0.2,
    color: D,
    curve: 0.3,
    rows: 3,
    cols: 10,
    ridge: !1,
  });
  ((k.position.y = 2.9499999999999997), s.add(k));
  let A = _({
      w: w + 0.6,
      d: T + 0.4,
      h: 1.7,
      overhang: 0.7,
      rows: 3,
      cols: 9,
    }),
    j = new e(A, d);
  (j.position.set(0, 5.4, -0.2),
    (j.rotation.y = Math.PI / 2),
    (j.castShadow = !0),
    (j.receiveShadow = !0),
    s.add(j));
  for (let e of [-1, 1]) {
    let r = W({ s: 0.9 });
    (r.position.set(e * t * 0.32, 3, n / 2 + 0.45), s.add(r));
  }
  return s;
}
function ie({ x: e = 0, y: t = 0, z: n = 0, ry: r = 0 } = {}) {
  let i = new o(),
    a = v(`wood`, { color: 7293484, roughness: 0.9, repeat: 2 }),
    s = O(4862496);
  i.add(p(10, 0.4, 6, a, 0, 0, 0));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      i.add(h(0.18, 0.2, 2.4, s, e * 4.4, -1.15, t * 2.6, 6));
  for (let e of [-1, 1]) {
    i.add(h(0.08, 0.09, 3.4, s, e * 4.6, 1.7, 2.7, 6));
    let t = W({ s: 1 });
    (t.position.set(e * 4.6, 3.3, 2.8), i.add(t));
  }
  return (
    i.add(
      y({ w: 6, steps: 7, rise: 0.24, tread: 0.5 })
        .translateY(-0.32)
        .translateZ(3.1),
    ),
    i.position.set(e, t, n),
    (i.rotation.y = r),
    i
  );
}
function Q({ x: t = 0, y: n = 0, z: r = 0, ry: i = 0, s: a = 1 } = {}) {
  let s = new o(),
    l = O(6044194);
  (s.add(p(4.2, 0.9, 1.7, l, 0, 0.45, 0)),
    s.add(
      p(
        3.4,
        0.16,
        1.5,
        v(`wood`, { color: 8017462, roughness: 0.9 }),
        0,
        0.95,
        0,
      ),
    ));
  let u = new e(
    new c(0.85, 0.85, 2.2, 10, 1, !0, 0, Math.PI),
    v(`tile`, { color: 5067342, roughness: 0.9, repeat: 2 }),
  );
  return (
    (u.rotation.z = Math.PI / 2),
    (u.rotation.y = Math.PI / 2),
    u.position.set(-0.4, 1, 0),
    s.add(u),
    s.position.set(t, n, r),
    (s.rotation.y = i),
    s.scale.setScalar(a),
    s
  );
}
function ae(e, t) {
  let n = new o();
  if (!e || !Array.isArray(e.elements)) return n;
  let r = 0,
    i = 0,
    a = 0,
    s = [];
  for (let t of e.elements) {
    if (
      !t ||
      t.type !== `way` ||
      !Array.isArray(t.geometry) ||
      !t.tags ||
      !t.tags.highway
    )
      continue;
    let e = !1;
    for (let n of t.geometry)
      n &&
        Number.isFinite(n.lat) &&
        Number.isFinite(n.lon) &&
        ((r += n.lat), (i += n.lon), a++, (e = !0));
    e && s.push(t);
  }
  if (a === 0) return n;
  try {
    let e = S(
      { center: [r / a, i / a], elements: s },
      { radiusMeters: 110, y: 0 },
    );
    (e.group.position.set(0, t + 0.03, -300), n.add(e.group));
  } catch {}
  return n;
}
function $(t) {
  let n = new o();
  n.name = `cikou`;
  let r = j(-215),
    a = -0.8;
  (n.add(
    M({
      x0: -13,
      x1: 13,
      z0: -215,
      z1: 168,
      seg: 158,
      color: 11510927,
      cell: 1,
    }),
  ),
    n.add(
      M({
        x0: -200,
        x1: 200,
        z0: -405,
        z1: -215,
        seg: 12,
        yFn: () => r,
        color: 11050892,
        cell: 1,
      }),
    ),
    n.add(p(400, 0.5, 0.6, k(9866620, 8), 0, r - 0.25, -215)));
  for (let e of [-1, 1])
    for (let t = 0; t < 16; t++) {
      let r = -215 + 23.9375 * (t + 0.5),
        i = j(r);
      (n.add(p(1.6, 2.4, 24.0375, k(9866620, 4), e * 13, i + 1, r)),
        n.add(p(2, 0.25, 24.0875, k(11774354, 3), e * 13, i + 2.3, r)));
    }
  let s = new e(
    new i(580, 430, 1, 1),
    v(`water`, {
      color: 3108220,
      roughness: 0.22,
      metalness: 0.15,
      repeat: 12,
    }),
  );
  ((s.rotation.x = -Math.PI / 2),
    s.position.set(0, a, 350),
    (s.receiveShadow = !0),
    n.add(s),
    n.add(p(410, 4.3, 2.4, k(9866620, 14), 0, 0.9, 167.6)),
    n.add(p(416, 0.28, 2.8, k(11774354, 10), 0, 3.1, 167.6)),
    n.add(
      M({
        x0: -3,
        x1: 3,
        z0: -160,
        z1: 158,
        seg: 158,
        yOff: 0.09,
        color: 10327172,
        cell: 0.5,
      }),
    ));
  for (let e of [-1, 1])
    n.add(
      M({
        x0: e * 3,
        x1: e * 3.5,
        z0: -160,
        z1: 158,
        seg: 158,
        yOff: 0.19,
        color: 9406070,
        cell: 0.5,
      }),
    );
  n.add(
    M({
      x0: -0.28,
      x1: 0.28,
      z0: -160,
      z1: 158,
      seg: 158,
      yOff: 0.1,
      color: 8748140,
      cell: 0.6,
    }),
  );
  let c = (e) => {
      let t = m(e > 0 ? 4711 : 9137),
        r = -158 + t() * 1.5,
        i = 0;
      for (; r < 150;) {
        let a = 6.2 + t() * 3,
          o = 6 + t() * 2,
          s = t() < 0.4 ? 2 : 1,
          c = r + a / 2,
          l = j(c),
          u = ne({ w: a, d: o, floors: s, seed: Math.floor(t() * 9973) + 1 });
        if (
          (u.position.set(e * (3.45 + o / 2), l, c),
          (u.rotation.y = e > 0 ? -Math.PI / 2 : Math.PI / 2),
          n.add(u),
          i % 4 == 2)
        ) {
          let r = C({ x: 0, z: 0, ry: 0, seed: Math.floor(t() * 5) });
          (r.position.set(e * 2, l + 0.08, c + (t() - 0.5) * a * 0.5),
            (r.rotation.y = e > 0 ? -Math.PI / 2 : Math.PI / 2),
            n.add(r));
        }
        (i++, (r += a + 0.3));
      }
      return i;
    },
    l = c(-1) + c(1);
  for (let e of [-1, 1])
    for (let t = -150; t < 148; t += 9) {
      let r = W({ s: 1 });
      (r.position.set(e * 3.12, j(t) + 4.45, t), n.add(r));
    }
  for (let e = -150; e <= 150; e += 26) n.add(K(e, 5.4, 6, 0.9));
  [-130, -78, -26, 26, 78, 130].forEach((e, t) => {
    let r = t % 3,
      i = r === 0 ? q() : r === 1 ? J() : Y(400 + t);
    (i.position.set(0, j(e), e), n.add(i));
  });
  for (let e of [-1, 1])
    for (let t = -146, r = 0; t <= 146; t += 22, r++)
      n.add(X(e * 2.72, t + (r % 2 ? 0.8 : -0.8), (e * 3 + t) * 0.1));
  for (let e of [-1, 1])
    for (let t = -138, r = 0; t <= 146; t += 30, r++)
      n.add(
        ee(
          e * 2.1,
          t + (r % 2 ? 1 : -1),
          e > 0 ? -Math.PI / 2 : Math.PI / 2,
          r % 3,
        ),
      );
  let d = [f.red, f.plasterWarm, f.woodRed];
  for (let e of [-1, 1])
    for (let t = -150, r = 0; t <= 150; t += 9, r++)
      n.add(te(e * 2.95, t, d[r % 3]));
  for (let e of [-1, 1]) {
    let t = v(`tile`, { color: 6120028, roughness: 0.9, repeat: 2 });
    for (let r = 0; r < 18; r++) {
      let i = -158 + 17.444444444444443 * (r + 0.5),
        a = p(1.3, 0.14, 17.544444444444444, t, e * 3.55, j(i) + 4.7, i);
      ((a.rotation.z = e * 0.12), n.add(a));
    }
  }
  for (let e of [-110, -20, 70]) {
    let t = y({ w: 6, steps: 3, rise: 0.14, tread: 0.42 });
    (t.position.set(0, j(e), e), n.add(t));
  }
  (n.add(Z({ x: 0, y: j(-160), z: -160, ry: 0, w: 7, h: 7.2, text: `宝轮寺` })),
    n.add(
      Z({ x: 0, y: j(158), z: 158, ry: Math.PI, w: 7, h: 7.2, text: `磁器口` }),
    ));
  for (let [e, t] of [
    [-156.5, 0.5],
    [154.5, -0.5],
  ])
    for (let r of [-1, 1]) {
      let i = T({ x: 0, z: 0, ry: r > 0 ? t : -t, s: 1.2 });
      (i.position.set(r * 3.05, j(e), e), n.add(i));
    }
  for (let [e, t, r, i, o] of [
    [-17, 187, 8, 7, 1],
    [5, 197, 9, 7, 2],
    [23, 185, 7, 6, 3],
    [-3, 214, 8, 6, 4],
  ]) {
    let s = re({ w: r, d: i, seed: o, waterY: a, deckY: 1.9 });
    (s.position.set(e, 1.9, t), n.add(s));
  }
  (n.add(ie({ x: 6, y: -0.32, z: 230 })),
    n.add(Q({ x: -26, y: -0.75, z: 246, ry: 0.3, s: 1.1 })),
    n.add(Q({ x: 30, y: -0.75, z: 258, ry: -0.2, s: 1 })),
    n.add(ae(t, r)));
  let h = E({ w: 18, d: 12, h: 6.5, roofColor: D, columns: 6, plinth: 1.2 });
  (h.position.set(0, r, -258), n.add(h));
  let g = I(21, 15);
  (g.position.set(0, r + 0.02, -258),
    n.add(g),
    n.add(
      y({ w: 6, steps: 6, rise: 0.2, tread: 0.42 })
        .translateY(r)
        .translateZ(-249),
    ));
  let _ = m(99),
    b = [f.plaster, f.plasterWarm, f.plasterCool],
    x = [f.roofGrey, f.roofRed, f.roofGreen];
  for (let e = 0; e < 16; e++) {
    let e = -170 + _() * 340,
      t = -236 - _() * 150;
    if (Math.abs(e) < 26 && t > -290) continue;
    let i = u({
      w: 6 + _() * 3.4,
      d: 5 + _() * 2.4,
      h: 3.2 + _() * 1.7,
      wall: b[Math.floor(_() * 3)],
      roof: x[Math.floor(_() * 3)],
      detail: !1,
      balcony: _() < 0.3,
    });
    (i.position.set(e, r, t), (i.rotation.y = _() * Math.PI), n.add(i));
    let a = I(10, 9);
    (a.position.set(e, r + 0.02, t), n.add(a));
  }
  for (let [e, t, r] of [
    [-5.5, -170],
    [5.5, -170],
    [-11, -166],
    [11, -166],
    [-11.5, 118],
    [11.5, 120],
    [-12, 126],
    [12, 126],
    [-2.6, 60, 4.4],
    [2.6, 20, 4.6],
  ]) {
    let i = w({
      x: 0,
      z: 0,
      h: r || 6.5 + (Math.abs(e + t) % 3),
      seed: Math.abs(e * 7 + t) % 97,
    });
    (i.position.set(e, j(t), t), n.add(i));
  }
  let S = m(451);
  for (let e = 0; e < 10; e++) {
    let t = -160 + S() * 320,
      i = -232 - S() * 160,
      a = w({ x: 0, z: 0, h: 6 + S() * 3, seed: 200 + e });
    (a.position.set(t, r, i), n.add(a));
  }
  return (
    (n.userData.cikou = {
      shopCount: l,
      streetWidth: 6,
      streetRangeM: [-160, 158],
    }),
    n
  );
}
export { $ as build, $ as default };

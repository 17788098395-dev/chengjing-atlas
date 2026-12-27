import {
  I as e,
  L as t,
  d as n,
  f as r,
  k as i,
  p as a,
  z as o,
} from "./three-vendor-DY0bgGWj.js";
import { B as s, C as c, E as l, O as u, R as d } from "./index-B4hg1884.js";
import { c as f, l as p } from "./parts-CgHfPf_A.js";
import { n as m, t as h } from "./roof-C8oXb6Q0.js";
import { a as g, r as _, t as v } from "./materials-XGWtRqu5.js";
import { i as y, n as b, t as x } from "./osm-Dp4eb1iV.js";
var S = [34.2155, 108.9622],
  C = 170,
  w = 22,
  T = -148,
  E = 17,
  D = [
    `长安十二时辰`,
    `大唐不夜城`,
    `胡姬酒肆`,
    `曲江书坊`,
    `贞观坊`,
    `开元茶楼`,
    `唐韵丝行`,
    `花月楼`,
    `太白轩`,
    `霓裳衣坊`,
    `朱雀茶肆`,
    `大唐西市`,
    `金樽酒家`,
    `长安驿`,
    `雁塔文创`,
    `芙蓉园`,
    `景云钟楼`,
    `尚食局`,
  ];
function O(e) {
  let t = (e * 9301 + 49297) >>> 0;
  return () => ((t = (t * 9301 + 49297) % 233280), t / 233280);
}
function k(e) {
  let t = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    i = -1 / 0;
  for (let a of e)
    (a[0] < t && (t = a[0]),
      a[0] > n && (n = a[0]),
      a[1] < r && (r = a[1]),
      a[1] > i && (i = a[1]));
  return [t, n, r, i];
}
function A(e, t, n, r = 1) {
  let a = new i();
  a.add(u(0.15 * r, 0.19 * r, 0.09 * r, c.woodDark, 0, 0.03 * r, 0, 6));
  let o = s(0.27 * r, c.lantern, 0, -0.26 * r, 0, 8);
  return (
    (o.scale.y = 1.25),
    a.add(o),
    a.add(u(0.15 * r, 0.1 * r, 0.07 * r, c.woodDark, 0, -0.55 * r, 0, 6)),
    a.add(u(0.02 * r, 0.045 * r, 0.18 * r, c.gold, 0, -0.67 * r, 0, 4)),
    a.position.set(e, t, n),
    a
  );
}
function j(e, t, n) {
  let r = new i();
  for (let i = 0; i < n; i++) {
    let a = (i + 0.5) / n,
      o = -20 + 40 * a;
    r.add(A(o, t - Math.sin(a * Math.PI) * 0.6, e, 0.8));
  }
  return (r.add(l(41, 0.05, 0.05, c.woodDark, 0, t + 0.35, e)), r);
}
function M(e, t, n, r, a) {
  let o = new i();
  return (
    o.add(l(1.6, 0.9, 1.6, e.stoneDark, 0, 0.45, 0)),
    o.add(l(1.8, 0.16, 1.8, e.stone, 0, 0.94, 0)),
    o.add(l(1.15, 0.12, 1.15, e.woodDark, 0, 0.9, 0)),
    o.add(u(0.13, 0.19, 2, e.woodDark, 0, 1.95, 0, 6)),
    o.add(s(1.15, t, 0, 3.25, 0, 10)),
    o.position.set(n, 0, r),
    (o.rotation.y = a),
    o
  );
}
function N(e, t, n, r, a) {
  let o = new i();
  (o.add(l(2.1, 0.9, 1.05, e.wood, 0, 0.47, 0)),
    o.add(l(2.3, 0.1, 1.2, e.woodDark, 0, 0.96, 0)));
  for (let [e, t] of [
    [-0.95, -0.45],
    [0.95, -0.45],
    [-0.95, 0.45],
    [0.95, 0.45],
  ])
    o.add(u(0.045, 0.05, 2.25, c.woodDark, e, 1.12, t, 4));
  let s = l(
    2.5,
    0.08,
    1.5,
    a === 0 ? e.red : a === 1 ? e.plaster : e.dougong,
    0,
    2.3,
    0,
  );
  return (
    (s.rotation.x = 0.1),
    o.add(s),
    o.add(A(0, 1.95, 0.7, 0.45)),
    (o.rotation.y = r),
    o.position.set(t, 0, n),
    o
  );
}
function P(e, t, n, r, a = 2.4) {
  let o = new i();
  return (
    o.add(l(0.9, 0.05, 0.05, c.woodDark, 0, a, 0)),
    o.add(l(0.72, a - 0.15, 0.06, r, 0, a / 2, 0)),
    o.add(l(0.78, 0.12, 0.08, e.gold, 0, a - 0.05, 0)),
    o.position.set(t, 1.1, n),
    o
  );
}
function F(e, t) {
  let n = new i();
  return (
    n.add(u(t, t, 0.06, e.stone, 0, 0.07, 0, 16)),
    n.add(u(t * 0.8, t * 0.8, 0.07, e.stoneDark, 0, 0.1, 0, 16)),
    n
  );
}
var I = null,
  L = null;
function R() {
  return (
    I ||
      ((I = _(`wood`, { color: 6044194, roughness: 0.82, repeat: 1 })),
      (L = new o({
        color: 15255948,
        emissive: 12159548,
        emissiveIntensity: 0.32,
        roughness: 0.62,
        metalness: 0.02,
      }))),
    { frame: I, glow: L }
  );
}
function z({
  w: e = 1.6,
  h: t = 1.8,
  cols: n = 3,
  rows: r = 3,
  depth: a = 0.07,
} = {}) {
  let { frame: o, glow: s } = R(),
    c = new i();
  c.add(l(e, t, a * 0.5, s, 0, 0, 0));
  let u = 0.08;
  (c.add(l(e, u, a, o, 0, t / 2 - u / 2, 0)),
    c.add(l(e, u, a, o, 0, -t / 2 + u / 2, 0)),
    c.add(l(u, t, a, o, -e / 2 + u / 2, 0, 0)),
    c.add(l(u, t, a, o, e / 2 - u / 2, 0, 0)));
  for (let r = 1; r < n; r++)
    c.add(l(0.06, t - 2 * u, a * 0.75, o, -e / 2 + (r * e) / n, 0, 0));
  for (let n = 1; n < r; n++)
    c.add(l(e - 2 * u, 0.06, a * 0.75, o, 0, -t / 2 + (n * t) / r, 0));
  return c;
}
var B = new Map();
function V(e) {
  return (
    B.has(e) ||
      B.set(e, g({ text: e, w: 2.6, h: 0.8, bg: 3811868, fg: 15123060 })),
    B.get(e).clone()
  );
}
function H(i, o = 0.5, s = 0.055) {
  let c = i.length;
  if (!c) return null;
  let l = new Float32Array(c * 12),
    u = new Float32Array(c * 8),
    d = new Uint32Array(c * 6);
  for (let e = 0; e < c; e++) {
    let [t, n, r, a] = i[e],
      o = e * 12,
      c = e * 8,
      f = e * 6,
      p = e * 4;
    ((l[o] = t - r),
      (l[o + 1] = s),
      (l[o + 2] = n - a),
      (l[o + 3] = t + r),
      (l[o + 4] = s),
      (l[o + 5] = n - a),
      (l[o + 6] = t + r),
      (l[o + 7] = s),
      (l[o + 8] = n + a),
      (l[o + 9] = t - r),
      (l[o + 10] = s),
      (l[o + 11] = n + a),
      (u[c] = 0),
      (u[c + 1] = 0),
      (u[c + 2] = 1),
      (u[c + 3] = 0),
      (u[c + 4] = 1),
      (u[c + 5] = 1),
      (u[c + 6] = 0),
      (u[c + 7] = 1),
      (d[f] = p),
      (d[f + 1] = p + 2),
      (d[f + 2] = p + 1),
      (d[f + 3] = p),
      (d[f + 4] = p + 3),
      (d[f + 5] = p + 2));
  }
  let f = new r();
  (f.setAttribute(`position`, new n(l, 3)),
    f.setAttribute(`uv`, new n(u, 2)),
    f.setIndex(new n(d, 1)),
    f.computeVertexNormals());
  let p = document.createElement(`canvas`);
  p.width = p.height = 128;
  let m = p.getContext(`2d`),
    h = m.createRadialGradient(64, 64, 0, 64, 64, 64);
  (h.addColorStop(0, `rgba(0,0,0,0.55)`),
    h.addColorStop(0.5, `rgba(0,0,0,0.30)`),
    h.addColorStop(0.8, `rgba(0,0,0,0.09)`),
    h.addColorStop(1, `rgba(0,0,0,0)`),
    (m.fillStyle = h),
    m.fillRect(0, 0, 128, 128));
  let g = new a(p);
  g.needsUpdate = !0;
  let _ = new t({
      map: g,
      color: 0,
      transparent: !0,
      opacity: o,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    }),
    v = new e(f, _);
  return ((v.renderOrder = 2), (v.userData.isAO = !0), v);
}
function U(e, t) {
  let { W: n, D: r, storeys: a, name: o, seed: s } = t,
    c = O(s),
    d = a >= 3 ? 11.6 + c() * 1.4 : 8.4 + c() * 1.2,
    f = new i();
  ((f.name = `shop`),
    f.add(l(n + 1, 0.5, r + 1, e.brick, 0, 0.25, 0)),
    f.add(l(n - 0.3, d, r - 0.3, e.plaster, 0, 0.5 + d / 2, 0)));
  let p = r / 2,
    h = 0.5;
  (f.add(l(n - 0.16, 0.7, r - 0.16, e.stoneDark, 0, 0.85, 0)),
    f.add(l(n - 0.1, 0.09, r - 0.1, e.stone, 0, 1.245, 0)),
    f.add(l(n - 0.12, 0.13, r - 0.12, e.stoneDark, 0, h + d * 0.46, 0)));
  for (let t of [-1, 1])
    for (let i of [-1, 1])
      f.add(
        l(
          0.34,
          d - 0.8,
          0.34,
          e.brick,
          t * (n / 2 - 0.22),
          1.3 + (d - 0.8) / 2,
          i * (r / 2 - 0.22),
        ),
      );
  for (let t = 0; t < 3; t++)
    f.add(
      l(
        Math.min(4.2, n * 0.4) + t * 0.5,
        0.17,
        0.34,
        e.stone,
        0,
        0.085 + (2 - t) * 0.17,
        p + 0.5 + t * 0.32,
      ),
    );
  let g = Math.max(3, Math.round(n / 3.4));
  for (let t = 0; t <= g; t++) {
    let r = -n / 2 + (t * n) / g;
    f.add(u(0.2, 0.24, d, e.red, r, h + d / 2, p + 0.06, 8));
  }
  (f.add(l(n + 0.25, 0.42, 0.26, e.red, 0, h + d - 0.34, p + 0.08)),
    f.add(l(n + 0.25, 0.3, 0.22, e.woodDark, 0, 0.78, p + 0.08)));
  let _ = Math.min(2.6, n * 0.3);
  f.add(l(_, 2.7, 0.16, e.woodDark, 0, 1.85, p + 0.04));
  let y = Math.max(1.3, Math.min(2, n * 0.22));
  for (let e of [-1, 1]) {
    let t = z({ w: y, h: 1.7, cols: 3, rows: 3, depth: 0.07 });
    (t.position.set(e * (_ / 2 + y / 2 + 0.5), 2.1, p + 0.02), f.add(t));
  }
  if (a >= 2) {
    let e = h + d * 0.62,
      t = Math.max(2, Math.round(n / 4.4));
    for (let r = 0; r < t; r++) {
      let i = -n / 2 + (n * (r + 0.5)) / t,
        a = z({ w: y, h: 1.9, cols: 3, rows: 3, depth: 0.07 });
      (a.position.set(i, e, p + 0.02), f.add(a));
    }
  }
  let b = Math.min(3, Math.max(2, Math.round(n / 4.6)));
  for (let t = 0; t < b; t++) {
    let r = -n / 2 + (n * (t + 0.5)) / b,
      i = v({ width: (n / b) * 0.7, tiers: 1, mat: e.dougong });
    (i.position.set(r, h + d - 0.12, p + 0.12), f.add(i));
  }
  let x = m({
    w: n,
    d: r,
    h: 2.4 + c() * 0.5,
    overhang: 1.35,
    color: 9143415,
    curve: 0.34,
    rows: Math.round(n * 0.52),
    cols: Math.max(8, Math.round(n * 0.7)),
    finial: !1,
    ridge: !0,
  });
  ((x.position.y = h + d), f.add(x));
  let S = V(o);
  (S.position.set(0, h + d * 0.8, p + 0.16), f.add(S));
  let C = h + d * 0.62;
  for (let e of [-1, 1])
    f.add(A(e * Math.min(2.4, n * 0.34), C, p + 1.1, 0.72));
  return f;
}
function W(e, t, n, r) {
  let a = new i(),
    o = O(r);
  (a.add(u(3.6, 3.9, 0.55, e.stoneDark, 0, 0.275, 0, 8)),
    a.add(u(2.9, 3.2, 0.55, e.stone, 0, 0.8, 0, 8)),
    a.add(u(0.55, 0.86, 10.4, e.red, 0, 6.25, 0, 12)));
  for (let t = 0; t < 3; t++)
    a.add(u(0.92, 0.92, 0.22, e.gold, 0, 2.4 + t * 3.1, 0, 12));
  let c = h({
    w: 4.4,
    d: 4.4,
    h: 1,
    overhang: 0.9,
    color: 7303792,
    rows: 3,
    cols: 6,
  });
  ((c.position.y = 4.2), a.add(c));
  let l = 2.6;
  for (let [e, t] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ])
    a.add(A(e * l, 3.6, t * l, 0.62));
  return (
    a.add(u(0.16, 0.42, 1, e.gold, 0, 11.950000000000001, 0, 10)),
    a.add(s(0.5, e.gold, 0, 12.65, 0, 12)),
    a.add(s(0.26, e.gold, 0, 13.3, 0, 10)),
    a.position.set(t, 0, n),
    (a.rotation.y = o() * Math.PI),
    a
  );
}
function G(e, t, n, r, a = 0) {
  let o = new i(),
    s = 8.2;
  for (let t of [-1, 1])
    (o.add(u(0.4, 0.5, s, e.red, (t * 15) / 2, s / 2, 0, 12)),
      o.add(l(1.1, 0.5, 1.1, e.stoneDark, (t * 15) / 2, 0.25, 0)));
  (o.add(l(16.6, 0.55, 0.6, e.red, 0, 7.8999999999999995, 0)),
    o.add(l(14, 0.4, 0.45, e.woodDark, 0, 7.1, 0)));
  let c = m({
    w: 15,
    d: 2.6,
    h: 2,
    overhang: 1.2,
    color: 9143415,
    curve: 0.36,
    rows: 6,
    cols: 14,
    ridge: !0,
    finial: !0,
    finialH: 0.9,
  });
  ((c.position.y = 8.399999999999999), o.add(c));
  let d = g({ text: r, w: 5.2, h: 1.15, bg: 2760984, fg: 15255671 });
  return (
    d.position.set(0, 6.299999999999999, 0.35),
    o.add(d),
    o.position.set(t, 0, n),
    (o.rotation.y = a),
    o
  );
}
function K(e) {
  let t = new i();
  t.name = `xian-datang`;
  let n = e && e.center ? e : Object.assign({}, e, { center: S }),
    r = {
      stone: _(`stone`, { color: 12827302, roughness: 0.95, repeat: 4 }),
      stoneDark: _(`stone`, { color: 9406328, roughness: 0.95, repeat: 3 }),
      plaster: _(`plaster`, { color: 15326402, roughness: 0.9, repeat: 3 }),
      red: _(`wood`, { color: 10238762, roughness: 0.85, repeat: 1 }),
      woodDark: _(`wood`, { color: 6044196, roughness: 0.9, repeat: 1 }),
      dougong: _(`wood`, { color: 3105616, roughness: 0.8, repeat: 1 }),
      gold: _(`stone`, {
        color: 14134108,
        roughness: 0.4,
        metalness: 0.6,
        repeat: 2,
      }),
      brick: _(`brick`, { color: 11576462, roughness: 0.95, repeat: 3 }),
    };
  t.add(f({ w: 210, d: 500, cell: 0.5, color: 12891290, y: 0 }));
  let a = x(n, { radiusMeters: C, y: 0.01 });
  (t.add(a.group),
    t.add(d(42, 304, { color: 12891290, cell: 0.6, y: 0.05 })),
    t.add(d(7, 300, { color: 10129794, cell: 0.9, y: 0.062 })));
  let o = y(n, { radiusMeters: C, center: S }).buildings,
    s = [],
    c = [];
  for (let e of o) {
    let t = Math.abs(e.cx),
      n = Math.abs(e.cz);
    (t < 46 && n < 156) || (t <= 100 && n <= 152 ? s.push(e) : c.push(e));
  }
  let u = b(c, { style: `ancient`, detail: `far`, heightScale: 1 });
  t.add(u);
  let h = b(s, { style: `ancient`, detail: `far`, heightScale: 1 });
  t.add(h);
  let g = O(77);
  for (let e of s) {
    let [n, r, i, a] = k(e.poly),
      o = Math.max(6, r - n),
      s = Math.max(6, a - i),
      c = Math.max(4, e.height || 9);
    if (o > 60 || s > 60) continue;
    let l = m({
      w: o,
      d: s,
      h: 1.6 + g() * 0.8,
      overhang: 0.7,
      color: 4999234,
      curve: 0.26,
      rows: 5,
      cols: 6,
      finial: !1,
      ridge: !0,
    });
    (l.position.set((n + r) / 2, c, (i + a) / 2), t.add(l));
  }
  let v = 296 / E,
    A = 0,
    I = [];
  for (let e of [1, -1])
    for (let n = 0; n < E; n++) {
      let i = O(e * 100 + n * 7 + 3),
        a = 14 + i() * 3.2,
        o = 12 + i() * 2,
        s = i() < 0.42 ? 3 : 2,
        c = D[A++ % D.length],
        l = U(r, { W: a, D: o, storeys: s, name: c, seed: e * 50 + n });
      l.rotation.y = e > 0 ? -Math.PI / 2 : Math.PI / 2;
      let u = e * (w + o / 2),
        d = T + v * (n + 0.5);
      (l.position.set(u, 0, d),
        t.add(l),
        I.push([e * 21.3, d, 1.35, a * 0.46]));
    }
  for (let e of [1, -1])
    (t.add(l(0.55, 0.2, 306, r.stone, e * 21.8, 0.1, 0)),
      t.add(l(0.5, 0.12, 306, r.stoneDark, e * 21.8, 0.16, 0)));
  for (let e of [1, -1])
    (t.add(l(0.6, 6.5, 308, r.stoneDark, e * 44, 3.25, 0)),
      t.add(l(0.9, 0.4, 310, r.stone, e * 44, 6.6, 0)));
  for (let e of [-125, -75, -25, 25, 75, 125]) {
    t.add(W(r, 0, e, Math.round(e) + 500));
    let n = F(r, 7);
    ((n.position.z = e), t.add(n), I.push([0, e, 4.6, 4.6]));
  }
  for (let e = -140; e <= 140; e += 26) t.add(j(e, 6.4, 7));
  let L = _(`plaster`, { color: 7178830, roughness: 0.9, repeat: 1 });
  for (let e of [1, -1])
    for (let n = -136, i = 0; n <= 136; n += 17, i++) {
      let a = i % 2 ? 1.1 : -1.1;
      t.add(M(r, L, e * 19.8, n + a, (e * 7 + n) * 0.13));
    }
  (t.add(G(r, 0, -151, `大唐不夜城`, 0)),
    t.add(G(r, 0, 151, `长安万国`, Math.PI)));
  for (let e of [-151, 151])
    (t.add(p({ x: -9.5, z: e + (e < 0 ? 2 : -2), ry: 0, s: 1.15 })),
      t.add(p({ x: 9.5, z: e + (e < 0 ? 2 : -2), ry: 0, s: 1.15 })),
      I.push([0, e, 8.5, 2.4]));
  let R = O(31);
  for (let e of [1, -1])
    for (let n = -126; n <= 126; n += 25) {
      let i = n + (R() - 0.5) * 6;
      t.add(
        N(
          r,
          e * 21,
          i,
          e > 0 ? -Math.PI / 2 : Math.PI / 2,
          Math.floor(R() * 3),
        ),
      );
    }
  let z = [r.red, r.plaster, r.wood];
  for (let e of [1, -1])
    for (let n = -140, i = 0; n <= 140; n += 8, i++)
      t.add(P(r, e * 21.5, n, z[i % 3]));
  let B = H(I, 0.5, 0.055);
  return (B && t.add(B), t);
}
export { K as build };

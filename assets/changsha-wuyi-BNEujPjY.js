import {
  I as e,
  J as t,
  L as n,
  U as r,
  Y as i,
  k as a,
  p as o,
  z as s,
} from "./three-vendor-DY0bgGWj.js";
import { B as c, C as l, E as u, H as d, O as f } from "./index-B4hg1884.js";
import { r as p } from "./materials-XGWtRqu5.js";
import { n as m, t as h } from "./osm-Dp4eb1iV.js";
import { c as g, i as _ } from "./parts-CgHfPf_A.js";
var v = Math.PI * 2,
  y = [28.196, 112.9765],
  b = 90;
function x(e) {
  return function () {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
function S(e) {
  let t = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    i = -1 / 0;
  for (let a of e)
    (a[0] < t && (t = a[0]),
      a[0] > n && (n = a[0]),
      a[1] < r && (r = a[1]),
      a[1] > i && (i = a[1]));
  return { minX: t, maxX: n, minZ: r, maxZ: i };
}
var C = null,
  w = null;
function T() {
  if (w) return w;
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
    (C = new o(e)),
    (w = new n({ map: C, transparent: !0, depthWrite: !1, opacity: 1 })),
    w
  );
}
function E(t, n) {
  let i = new e(new r(t, n), T());
  return (
    (i.rotation.x = -Math.PI / 2),
    (i.position.y = 0.02),
    (i.renderOrder = 1),
    i
  );
}
var D = new Map();
function O(e, t = 2240570, n = 15261888) {
  let r = e + `|` + t.toString(16) + `|` + n.toString(16),
    i = D.get(r);
  if (i) return i;
  let a = document.createElement(`canvas`);
  ((a.width = 512), (a.height = 128));
  let c = a.getContext(`2d`),
    l = (e) => `#` + (e >>> 0).toString(16).padStart(6, `0`);
  ((c.fillStyle = l(t)),
    c.fillRect(0, 0, 512, 128),
    (c.strokeStyle = `rgba(240,230,190,0.6)`),
    (c.lineWidth = 6),
    c.strokeRect(8, 8, 496, 112),
    (c.fillStyle = l(n)),
    (c.font = `bold 64px "Microsoft YaHei","PingFang SC",sans-serif`),
    (c.textAlign = `center`),
    (c.textBaseline = `middle`),
    c.fillText(e, 256, 68));
  let u = new o(a);
  u.anisotropy = 4;
  let d = new s({ map: u, roughness: 0.7 });
  return (D.set(r, d), d);
}
var k = () =>
  p(`metal`, { color: 2764856, roughness: 0.6, metalness: 0.35, repeat: 1 });
function A(t, n, i, o, s) {
  let c = new a();
  c.add(u(n + 0.14, i + 0.14, 0.1, k(), 0, 0, 0));
  let l = new e(new r(n, i), O(t, o, s));
  return ((l.position.z = 0.06), c.add(l), c);
}
var j = null;
function M() {
  return (
    j ||
    ((j = new s({
      color: 11060428,
      roughness: 0.12,
      metalness: 0.35,
      transparent: !0,
      opacity: 0.42,
      side: 2,
    })),
    j)
  );
}
var N = null;
function P() {
  return (
    N ||
    ((N = new s({
      color: 2762274,
      emissive: 16760954,
      emissiveIntensity: 1.1,
      roughness: 0.5,
    })),
    N)
  );
}
var F = null,
  I = null;
function L() {
  if (I) return I;
  let e = document.createElement(`canvas`);
  e.width = e.height = 256;
  let n = e.getContext(`2d`);
  for (let e = 0; e < 4; e++)
    for (let t = 0; t < 4; t++)
      ((n.fillStyle = (e + t) % 2 ? `#cec7b7` : `#c1baa9`),
        n.fillRect(e * 64, t * 64, 64, 64));
  ((n.strokeStyle = `#a9a294`), (n.lineWidth = 3));
  for (let e = 0; e <= 4; e++)
    (n.beginPath(),
      n.moveTo(e * 64, 0),
      n.lineTo(e * 64, 256),
      n.stroke(),
      n.beginPath(),
      n.moveTo(0, e * 64),
      n.lineTo(256, e * 64),
      n.stroke());
  return (
    (F = new o(e)),
    (F.wrapS = F.wrapT = t),
    (I = new s({ map: F, roughness: 0.9 })),
    I
  );
}
function R(t, n, i = 1.5, a = 0.12) {
  let o = L();
  (o.map.repeat.set(t / (4 * i), n / (4 * i)), (o.map.needsUpdate = !0));
  let s = new e(new r(t, n), o);
  return (
    (s.rotation.x = -Math.PI / 2),
    (s.position.y = a),
    (s.receiveShadow = !0),
    s
  );
}
function z(t, n, r) {
  let a = new e(
    new i(t, n, 96),
    p(`stone`, { color: r, roughness: 0.9, repeat: 8 }),
  );
  return (
    (a.rotation.x = -Math.PI / 2),
    (a.position.y = 0.135),
    (a.receiveShadow = !0),
    a
  );
}
function B(e, t, n = 0) {
  let r = new a(),
    i = p(`wood`, { color: 9067066, roughness: 0.88, repeat: 1 }),
    o = p(`metal`, {
      color: 9080726,
      roughness: 0.4,
      metalness: 0.55,
      repeat: 1,
    });
  for (let e = -1; e <= 1; e++) r.add(u(2, 0.08, 0.16, i, 0, 0.46, e * 0.2));
  (r.add(u(2, 0.1, 0.14, i, 0, 0.72, -0.26)),
    r.add(u(2, 0.1, 0.14, i, 0, 0.9, -0.31)));
  for (let e of [-0.9, 0.9])
    (r.add(u(0.08, 0.46, 0.5, o, e, 0.23, 0)),
      r.add(u(0.08, 0.5, 0.08, o, e, 0.66, -0.3)));
  return (r.position.set(e, 0, t), (r.rotation.y = n), r);
}
function V(e, t, n = 5) {
  let r = new a(),
    i = p(`metal`, {
      color: 10133670,
      roughness: 0.4,
      metalness: 0.6,
      repeat: 1,
    }),
    o = P();
  (r.add(f(0.06, 0.09, 0.55, i, 0, 0.27, 0, 8)),
    r.add(f(0.05, 0.07, n, i, 0, n / 2 + 0.4, 0, 8)));
  for (let e of [-1, 1])
    (r.add(u(0.9, 0.07, 0.07, i, e * 0.45, n + 0.35, 0)),
      r.add(u(0.42, 0.14, 0.24, o, e * 0.88, n + 0.28, 0)));
  return (r.position.set(e, 0, t), r);
}
function H(t, n, i, o, s = 1) {
  let l = new a(),
    d = p(`stone`, { color: 12104356, roughness: 0.95, repeat: 3 }),
    f = p(`plaster`, { color: 8229985, roughness: 0.95, repeat: 2 }),
    m = p(`plaster`, {
      color: s % 2 ? 7309902 : 8229975,
      roughness: 0.9,
      repeat: 1,
    });
  l.add(u(i, 0.5, o, d, 0, 0.25, 0));
  let h = new e(new r(i - 0.5, o - 0.5), f);
  ((h.rotation.x = -Math.PI / 2),
    (h.position.y = 0.51),
    (h.receiveShadow = !0),
    l.add(h));
  let g = x(s * 97 + 11),
    _ = Math.max(2, Math.round((i * o) / 6));
  for (let e = 0; e < _; e++) {
    let e = (g() * 2 - 1) * (i / 2 - 0.7),
      t = (g() * 2 - 1) * (o / 2 - 0.7),
      n = 0.5 + g() * 0.4,
      r = c(n, m, e, 0.55 + n * 0.5, t, 8);
    ((r.scale.y = 0.8), l.add(r));
  }
  return (l.add(E(i + 1.4, o + 1.4)), l.position.set(t, 0, n), l);
}
function U(e, t, n = 8, r = 12, i = 0, o = `地铁`) {
  let s = new a(),
    c = p(`metal`, {
      color: 12106946,
      roughness: 0.35,
      metalness: 0.65,
      repeat: 1,
    }),
    l = p(`stone`, { color: 12564907, roughness: 0.95, repeat: 4 }),
    d = M();
  (s.add(u(n + 1.2, 0.4, r + 1.2, l, 0, 0.2, 0)),
    s.add(u(n + 0.6, 0.2, r + 0.6, l, 0, 0.5, 0)));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      s.add(
        f(0.09, 0.1, 3.1, c, e * (n / 2 - 0.4), 2.15, t * (r / 2 - 0.4), 8),
      );
  for (let e of [-1, 1]) s.add(u(n, 0.12, 0.12, c, 0, 3.6, e * (r / 2 - 0.4)));
  for (let e of [-1, 1]) s.add(u(0.12, 0.12, r, c, e * (n / 2 - 0.4), 3.6, 0));
  s.add(u(n + 0.5, 0.08, r + 0.5, d, 0, 3.95, 0));
  let m = Math.max(3, Math.round(r / 1.6));
  for (let e = 0; e < m; e++) {
    let t = -r / 2 + (e / (m - 1)) * r;
    s.add(u(n + 0.5, 0.05, 0.06, c, 0, 4.02, t));
  }
  for (let e of [-1, 1])
    s.add(u(0.06, 1.6, r - 1.4, d, e * (n / 2 - 0.4), 1.6, 0));
  for (let e of [-1, 1]) {
    for (let t = 0; t < 5; t++)
      s.add(
        f(0.035, 0.035, 1, c, e * (n / 2 - 0.9), 1.1, r / 2 - 0.3 - t * 0.7, 6),
      );
    s.add(u(0.06, 0.06, r * 0.55, c, e * (n / 2 - 0.9), 1.6, r / 2 - 1.4));
  }
  let h = A(o, Math.min(3.2, n * 0.42), 0.6, 2050642, 15266016);
  return (
    h.position.set(0, 3, r / 2 + 0.1),
    s.add(h),
    s.add(E(n + 2, r + 2)),
    s.position.set(e, 0, t),
    (s.rotation.y = i),
    s
  );
}
function W(e, t, n, r, i = 4) {
  let o = new a(),
    s = p(`metal`, {
      color: 10133670,
      roughness: 0.4,
      metalness: 0.55,
      repeat: 1,
    });
  o.add(f(0.09, 0.11, 2.6, s, 0, 1.3, 0, 8));
  let c = A(r, i, Math.max(0.55, i * 0.2), 1845811, 15783834);
  return (
    c.position.set(0, 2.35, 0.08),
    o.add(c),
    o.position.set(e, 0, t),
    (o.rotation.y = n),
    o
  );
}
function G(e, t, n, r) {
  let i = new a(),
    o = p(`metal`, {
      color: 10133670,
      roughness: 0.4,
      metalness: 0.55,
      repeat: 1,
    }),
    s = M();
  i.add(u(4.4, 0.1, 1.9, s, 0, 2.6, 0));
  for (let e of [-1, 1])
    (i.add(f(0.06, 0.07, 2.6, o, e * 2, 1.3, -0.8, 8)),
      i.add(f(0.06, 0.07, 2.6, o, e * 2, 1.3, 0.8, 8)));
  (i.add(u(4.4, 0.08, 0.08, o, 0, 2.6, 0.8)),
    i.add(
      u(
        3.6,
        0.1,
        0.45,
        p(`wood`, { color: 8018490, roughness: 0.88, repeat: 1 }),
        0,
        0.55,
        -0.5,
      ),
    ));
  let c = A(r, 2.6, 0.5, 2240570, 15261888);
  return (
    c.position.set(0, 2.05, 0.95),
    i.add(c),
    i.add(E(6, 4)),
    i.position.set(e, 0, t),
    (i.rotation.y = n),
    i
  );
}
function K(e, t, n, r, i) {
  let o = new a(),
    s = p(`plaster`, { color: 15131352, roughness: 0.82, repeat: 1 }),
    c = Math.max(4, Math.floor(r / 1.1));
  for (let e = 0; e < c; e++)
    o.add(u(n, 0.03, 0.5, s, 0, 0.14, -r / 2 + e * 1.1 + 0.3));
  return (o.position.set(e, 0, t), (o.rotation.y = i), o);
}
function q(e, t, n = 6.5) {
  let r = new a(),
    i = p(`metal`, {
      color: 9080726,
      roughness: 0.4,
      metalness: 0.55,
      repeat: 1,
    }),
    o = p(`stone`, { color: 10130308, roughness: 0.9, repeat: 1 });
  return (
    r.add(u(0.56, 0.32, 0.56, o, 0, 0.16, 0)),
    r.add(u(0.22, n, 0.22, i, 0, n / 2, 0)),
    r.add(u(0.34, 1.3, 0.34, P(), 0, n - 0.85, 0)),
    r.add(u(0.4, 0.14, 0.4, i, 0, n + 0.12, 0)),
    r.position.set(e, 0, t),
    r
  );
}
function J(e, t, n) {
  let r = new a(),
    i = p(`plaster`, { color: 14210248, roughness: 0.85, repeat: 1 }),
    o = p(`metal`, {
      color: 9080726,
      roughness: 0.4,
      metalness: 0.55,
      repeat: 1,
    });
  for (let e = 0; e <= 6; e++)
    r.add(u(0.08, 0.03, 2.4, i, -3.6 + e * 1.2, 0.14, 0));
  (r.add(u(7.4, 0.03, 0.08, i, 0, 0.14, 1.2)),
    r.add(u(7.4, 0.03, 0.08, i, 0, 0.14, -1.2)));
  for (let e = 0; e < 5; e++) {
    let t = -2.4 + e * 1.2;
    for (let e of [-0.55, 0.55]) r.add(f(0.03, 0.03, 0.72, o, t, 0.36, e, 6));
    r.add(u(0.06, 0.06, 1.14, o, t, 0.72, 0));
  }
  for (let e = 0; e < 3; e++) {
    let t = -2.2 + e * 2;
    for (let e of [0, 0.95]) {
      let n = f(0.3, 0.3, 0.06, o, 0, 0, 0, 10);
      ((n.rotation.x = Math.PI / 2),
        (n.rotation.z = 0),
        n.position.set(t + e, 0.3, -0.3),
        r.add(n));
    }
    (r.add(u(0.95, 0.05, 0.05, o, t + 0.48, 0.55, -0.3)),
      r.add(u(0.06, 0.5, 0.06, o, t + 0.1, 0.42, -0.3)));
  }
  return (r.add(E(9, 4)), r.position.set(e, 0, t), (r.rotation.y = n), r);
}
function Y(t, n) {
  let i = new a(),
    o = p(`stone`, { color: 11577237, roughness: 0.92, repeat: 6 }),
    s = p(`stone`, { color: 12696232, roughness: 0.9, repeat: 5 }),
    l = p(`water`, {
      color: 4161420,
      roughness: 0.18,
      metalness: 0.2,
      repeat: 4,
    }),
    u = p(`metal`, {
      color: 12567752,
      roughness: 0.3,
      metalness: 0.6,
      repeat: 1,
    });
  (i.add(f(8.6, 9, 0.16, s, 0, 0.08, 0, 56)),
    i.add(f(7.8, 8.2, 0.32, s, 0, 0.24, 0, 56)),
    i.add(f(6.9, 7.3, 0.5, o, 0, 0.5, 0, 56)));
  let d = new e(new r(12.4, 12.4), l);
  ((d.rotation.x = -Math.PI / 2),
    (d.position.y = 0.78),
    i.add(d),
    i.add(f(0.6, 0.85, 1.2, o, 0, 1.2, 0, 16)),
    i.add(f(0.14, 0.14, 2.4, u, 0, 2.9, 0, 10)),
    i.add(c(0.5, l, 0, 4, 0, 12)));
  for (let e of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    let t = Math.cos(e) * 7.7,
      n = Math.sin(e) * 7.7;
    (i.add(f(0.7, 0.55, 0.7, o, t, 0.5, n, 12)),
      i.add(
        c(
          0.6,
          p(`plaster`, { color: 7637327, roughness: 0.9, repeat: 1 }),
          t,
          1.05,
          n,
          8,
        ),
      ));
  }
  return (i.add(E(20, 20)), i.position.set(t, 0, n), i);
}
function X(e, t, n, r, i) {
  let o = new a(),
    s = p(`stone`, { color: 9077621, roughness: 0.95, repeat: 6 }),
    c = p(`stone`, { color: 12366755, roughness: 0.9, repeat: 4 }),
    l = p(`metal`, {
      color: 9146775,
      roughness: 0.45,
      metalness: 0.5,
      repeat: 1,
    }),
    d = p(`plaster`, { color: 10111802, roughness: 0.85, repeat: 2 }),
    f = p(`plaster`, { color: 3099224, roughness: 0.7, repeat: 1 });
  (o.add(u(n + 0.5, 1.3, 0.5, s, 0, 0.65, r / 2 + 0.25)),
    o.add(u(n + 0.5, 1.3, 0.5, s, 0, 0.65, -r / 2 - 0.25)),
    o.add(u(0.5, 1.3, r + 0.5, s, n / 2 + 0.25, 0.65, 0)),
    o.add(u(0.5, 1.3, r + 0.5, s, -n / 2 - 0.25, 0.65, 0)));
  let m = Math.max(2, Math.round(i / 4.2));
  for (let e = 1; e < m; e++) {
    let t = (i * e) / m;
    (o.add(u(n + 0.3, 0.32, 0.28, c, 0, t, r / 2 + 0.14)),
      o.add(u(n + 0.3, 0.32, 0.28, c, 0, t, -r / 2 - 0.14)),
      o.add(u(0.28, 0.32, r + 0.3, c, n / 2 + 0.14, t, 0)),
      o.add(u(0.28, 0.32, r + 0.3, c, -n / 2 - 0.14, t, 0)));
  }
  let h = Math.max(3, Math.round(n / 3.4));
  for (let e = 0; e <= h; e++) {
    let t = -n / 2 + (n * e) / h;
    (o.add(u(0.14, i * 0.82, 0.1, l, t, i * 0.45, r / 2 + 0.08)),
      o.add(u(0.14, i * 0.82, 0.1, l, t, i * 0.45, -r / 2 - 0.08)));
  }
  let g = Math.max(3, Math.round(r / 3.4));
  for (let e = 0; e <= g; e++) {
    let t = -r / 2 + (r * e) / g;
    (o.add(u(0.1, i * 0.82, 0.14, l, n / 2 + 0.08, i * 0.45, t)),
      o.add(u(0.1, i * 0.82, 0.14, l, -n / 2 - 0.08, i * 0.45, t)));
  }
  return (
    o.add(u(n * 0.72, 0.16, 1.8, d, 0, 3.7, r / 2 + 0.95)),
    o.add(u(n * 0.72, 0.16, 1.8, d, 0, 3.7, -r / 2 - 0.95)),
    o.add(u(1.8, 0.16, r * 0.72, d, n / 2 + 0.95, 3.7, 0)),
    o.add(u(1.8, 0.16, r * 0.72, d, -n / 2 - 0.95, 3.7, 0)),
    o.add(u(n * 0.34, i * 0.24, 0.18, f, 0, i * 0.6, r / 2 + 0.1)),
    o.add(u(n * 0.34, i * 0.24, 0.18, f, 0, i * 0.6, -r / 2 - 0.1)),
    o.position.set(e, 0, t),
    o
  );
}
var Z = () => p(`stone`, { color: 11051668, roughness: 0.95, repeat: 2 });
function Q(e, t, n) {
  let r = new a();
  r.add(f(0.95, 1.05, 0.12, Z(), 0, 0.14, 0, 12));
  let i = _({ x: 0, z: 0, h: 8 + (n % 5) * 0.6, seed: n });
  return ((i.position.y = 0.16), r.add(i), r.position.set(e, 0, t), r);
}
function ee(e, t) {
  let n = new a(),
    r = p(`metal`, {
      color: 4147770,
      roughness: 0.5,
      metalness: 0.4,
      repeat: 1,
    });
  return (
    n.add(f(0.28, 0.24, 0.8, r, 0, 0.4, 0, 10)),
    n.add(f(0.31, 0.31, 0.08, r, 0, 0.84, 0, 10)),
    n.position.set(e, 0, t),
    n
  );
}
function te(e, t) {
  let n = new a(),
    r = p(`stone`, { color: 12366753, roughness: 0.9, repeat: 2 }),
    i = p(`plaster`, { color: 7637327, roughness: 0.9, repeat: 1 });
  (n.add(f(0.7, 0.45, 0.9, r, 0, 0.45, 0, 14)),
    n.add(f(0.78, 0.78, 0.1, r, 0, 0.92, 0, 14)));
  let o = c(0.72, i, 0, 1.35, 0, 10);
  return (
    (o.scale.y = 0.8),
    n.add(o),
    n.add(E(2.2, 2.2)),
    n.position.set(e, 0, t),
    n
  );
}
function $(t) {
  let n = new a();
  n.name = `changsha-wuyi`;
  let i = {
    center:
      t && Array.isArray(t.center) && t.center.length === 2 ? t.center : y,
    elements: t && Array.isArray(t.elements) ? t.elements : [],
  };
  (n.add(g({ w: 460, d: 460, cell: 0.9, color: 11709598, y: 0 })),
    n.add(R(190, 190, 1.5, 0.12)));
  let o = p(`stone`, { color: 10262154, roughness: 0.95, repeat: 10 }),
    s = 92.8;
  for (let [e, t, r, i] of [
    [190, 4.4, 0, s],
    [190, 4.4, 0, -92.8],
    [4.4, 190, s, 0],
    [4.4, 190, -92.8, 0],
  ])
    n.add(u(e, 0.06, t, o, r, 0.15, i));
  (n.add(z(23, 25.5, 12037787)),
    n.add(z(44, 46.5, 12037787)),
    n.add(z(64, 66.5, 11511443)));
  let C = h(i, { radiusMeters: 170, y: 0.03 });
  n.add(C.group);
  let w = C.buildings.filter(
      (e) =>
        !(
          !Array.isArray(e.poly) ||
          e.poly.length < 3 ||
          Math.hypot(e.cx || 0, e.cz || 0) < b ||
          (e.height || 0) > 120
        ),
    ),
    T = w.filter((e) => {
      let t = S(e.poly),
        n = t.maxX - t.minX,
        r = t.maxZ - t.minZ,
        i = Math.hypot(e.cx || 0, e.cz || 0);
      return i > 92 && i < 158 && n > 12 && r > 12 && n * r > 420;
    }),
    D = new Set(T),
    O = w.filter((e) => !D.has(e));
  if (
    (O.length &&
      n.add(m(O, { style: `modern`, detail: `far`, heightScale: 0.9 })),
    T.length)
  ) {
    let e = T.map((e) => {
      let t = 12 + (Math.abs((e.id | 0) * 13 + 7) % 9);
      return Object.assign({}, e, { height: t });
    });
    n.add(m(e, { style: `modern`, detail: `far`, heightScale: 1 }));
    for (let e of T) {
      let t = S(e.poly),
        r = (t.minX + t.maxX) / 2,
        i = (t.minZ + t.maxZ) / 2,
        a = t.maxX - t.minX,
        o = t.maxZ - t.minZ,
        s = Math.abs((e.id | 0) * 31 + 5),
        c = 12 + (Math.abs((e.id | 0) * 13 + 7) % 9),
        f = Math.max(9, Math.min(28, Math.min(a, o) * 0.62)),
        m = Math.max(9, Math.min(28, Math.min(a, o) * 0.62)),
        h = Math.min(64, 34 + (s % 30)),
        g = s % 3 == 0 ? l.glassCool : l.glassWarm,
        _ = d({
          w: f,
          d: m,
          h,
          glass: g,
          crown: s % 2 == 0,
          taper: s % 4 == 0 ? 0.12 : 0,
        });
      (_.position.set(r, c - 0.4, i),
        n.add(_),
        n.add(
          u(
            f + 3,
            1,
            m + 3,
            p(`stone`, { color: 13221282, roughness: 0.9, repeat: 3 }),
            r,
            c + 0.3,
            i,
          ),
        ),
        n.add(X(r, i, a, o, c)));
      let v = E(a + 6, o + 6);
      (v.position.set(r, 0.03, i), n.add(v));
    }
  }
  let k = d({
    w: 30,
    d: 30,
    h: 152,
    taper: 0.12,
    crown: !0,
    glass: l.glassCool,
  });
  (k.position.set(-160, 0, -30), n.add(k));
  let A = d({
    w: 22,
    d: 22,
    h: 100,
    taper: 0.06,
    crown: !0,
    glass: l.glassWarm,
  });
  (A.position.set(-132, 0, 58), n.add(A), n.add(Y(0, 0)));
  let j = p(`plaster`, { color: 8229985, roughness: 0.95, repeat: 10 }),
    M = p(`stone`, { color: 12104356, roughness: 0.95, repeat: 6 });
  for (let t of [-17, 17]) {
    n.add(u(14, 0.36, 59, M, t, 0.3, -6));
    let i = new e(new r(13, 58), j);
    ((i.rotation.x = -Math.PI / 2),
      i.position.set(t, 0.49, -6),
      (i.receiveShadow = !0),
      n.add(i));
  }
  for (let e of [-9.5, 9.5]) n.add(u(0.5, 0.3, 66, M, e, 0.15, -6));
  (n.add(U(0, -44, 8.5, 13, 0, `地铁 1·2 号线`)),
    n.add(U(0, -74, 7.5, 10, 0, `五一广场站`)),
    n.add(U(0, 56, 7.5, 10, Math.PI, `黄兴南路`)));
  let N = x(20241130);
  for (let e of [-17, 17])
    for (let t = -32; t <= 20; t += 8)
      n.add(
        _({
          x: e + (N() * 2 - 1) * 1.6,
          z: t + (N() * 2 - 1) * 1.2,
          h: 8.5 + N() * 2.5,
          seed: Math.abs(Math.round(t)) + (e > 0 ? 7 : 3),
        }),
      );
  for (let e = -78; e <= 78; e += 13)
    (n.add(Q(78, e, Math.abs(Math.round(e)) + 11)),
      n.add(Q(-78, e + 6, Math.abs(Math.round(e)) + 21)),
      n.add(Q(e, 78, Math.abs(Math.round(e)) + 31)),
      n.add(Q(e + 6, -78, Math.abs(Math.round(e)) + 41)));
  for (let e = -30; e <= 18; e += 12)
    (n.add(B(-9.8, e, Math.PI / 2)), n.add(B(9.8, e, -Math.PI / 2)));
  for (let e = -60; e <= 60; e += 30)
    (n.add(B(e, 66, Math.PI)), n.add(B(e + 15, -66, 0)));
  for (let e = 0; e < 8; e++) {
    let t = (e / 8) * v;
    n.add(B(Math.cos(t) * 9.8, Math.sin(t) * 9.8, -t + Math.PI / 2));
  }
  for (let e = -84; e <= 84; e += 21)
    (n.add(V(e, 84, 5)),
      n.add(V(e + 10, -84, 5)),
      n.add(V(84, e, 5)),
      n.add(V(-84, e + 10, 5)));
  for (let e = -40; e <= 16; e += 16)
    (n.add(V(-11.5, e, 4.2)), n.add(V(11.5, e, 4.2)));
  for (let [e, t] of [
    [-30, 30],
    [30, 30],
    [-30, -4],
    [30, -4],
    [-52, 40],
    [52, 40],
    [-52, -20],
    [52, -20],
  ])
    n.add(q(e, t, 6.5));
  for (let [e, t, r] of [
    [-17, 32, 1],
    [17, 32, 2],
    [-17, -44, 3],
    [17, -44, 4],
    [-58, 58, 5],
    [58, 58, 6],
    [-58, -58, 7],
    [58, -58, 8],
    [-58, 4, 9],
    [58, 4, 10],
    [-14, 6, 11],
    [14, 6, 12],
  ])
    n.add(H(e, t, 9, 7, r));
  let P = p(`stone`, { color: 11578012, roughness: 0.95, repeat: 1 });
  for (let e = 0; e < 56; e++) {
    let t = (e / 56) * v,
      r = Math.cos(t) * 91,
      i = Math.sin(t) * 91;
    (n.add(f(0.24, 0.3, 0.8, P, r, 0.4, i, 8)),
      n.add(c(0.26, P, r, 0.85, i, 8)));
  }
  (n.add(W(74, 74, -Math.PI * 0.75, `五一广场`)),
    n.add(W(-74, 74, Math.PI * 0.75, `黄兴路步行街`)),
    n.add(W(74, -74, Math.PI * 0.25, `解放西路`)),
    n.add(W(-74, -74, -Math.PI * 0.25, `太平老街`)),
    n.add(G(40, 74, Math.PI, `五一广场 · 公交`)),
    n.add(G(-40, -74, 0, `黄兴南路 · 公交`)),
    n.add(K(0, 86, 12, 5, 0)),
    n.add(K(0, -86, 12, 5, 0)),
    n.add(K(86, 0, 12, 5, Math.PI / 2)),
    n.add(K(-86, 0, 12, 5, Math.PI / 2)),
    n.add(J(62, 20, 0)),
    n.add(J(-62, -24, 0)));
  for (let [e, t] of [
    [-8.8, -34],
    [8.8, -34],
    [-8.8, 30],
    [8.8, 30],
    [-46, 68],
    [46, 68],
    [-46, -68],
    [46, -68],
    [-72, 12],
    [72, 12],
    [-72, -12],
    [72, -12],
  ])
    n.add(ee(e, t));
  for (let [e, t] of [
    [-13.5, -30],
    [13.5, -30],
    [-13.5, 24],
    [13.5, 24],
    [-40, 44],
    [40, 44],
    [-40, -44],
    [40, -44],
  ])
    n.add(te(e, t));
  return (
    (n.userData.stats = {
      osmBuildingsKept: w.length,
      complexes: T.length,
      massing: O.length,
      towers: T.length,
      silhouette: 2,
      trees: 100,
      people: 0,
    }),
    (n.userData.focus = [0, 16, 0]),
    n
  );
}
var ne = { build: $ };
export { $ as build, ne as default };

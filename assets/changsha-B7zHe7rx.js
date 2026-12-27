import {
  I as e,
  J as t,
  L as n,
  O as r,
  U as i,
  X as a,
  b as o,
  d as s,
  f as c,
  j as l,
  k as u,
  p as d,
  tt as f,
  u as p,
  ut as m,
  y as h,
  z as g,
} from "./three-vendor-DY0bgGWj.js";
import { i as _, n as v, t as y } from "./osm-Dp4eb1iV.js";
import { n as b, t as x } from "./roof-C8oXb6Q0.js";
import { a as S, i as C, r as w } from "./parts-CgHfPf_A.js";
import {
  a as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./materials-XGWtRqu5.js";
import { B as j, C as M, E as N, F as P, O as F } from "./index-B4hg1884.js";
var ee = [28.1795, 112.97],
  I = 165,
  te = [28.190272, 112.977795],
  L = 165,
  R = -46,
  z = -0.8,
  B = 260,
  V = 66,
  ne = Math.round(V * 0.9577 * 10) / 10,
  re = -Math.round(V * 0.287 * 10) / 10,
  ie = 1720 / 100,
  ae = -242.8,
  oe = -0.788,
  H = 5.5,
  se = 8.4,
  ce = 7.7;
function le(e, t) {
  return {
    center:
      e && Array.isArray(e.center) && e.center.length === 2 ? e.center : t,
    elements: e && Array.isArray(e.elements) ? e.elements : [],
  };
}
function ue(e) {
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
function U(e, t, n, r, i) {
  return e.maxX > t && e.minX < n && e.maxZ > r && e.minZ < i;
}
var W = new Map();
function de(e = 11049606, n = 2.6, r = 9406328) {
  let i = e + `_` + n + `_` + r;
  if (W.has(i)) return W.get(i);
  let o = document.createElement(`canvas`);
  ((o.width = 256), (o.height = 256));
  let s = o.getContext(`2d`);
  ((s.fillStyle = `#` + new h(r).getHexString()), s.fillRect(0, 0, 256, 256));
  let c = new h(e),
    l = P((e ^ (n * 977) ^ (r * 31)) >>> 0),
    u = Math.max(3, Math.round(16 / n)),
    f = 256 / u;
  for (let e = 0; e < u; e++)
    for (let t = 0; t < u; t++) {
      let n = 1 + (l() - 0.5) * 0.09;
      s.fillStyle = `#` + c.clone().multiplyScalar(n).getHexString();
      let r = (e % 2) * f * 0.5;
      s.fillRect(t * f + 1 + r, e * f + 1, f - 1.7, f - 1.7);
    }
  let p = new d(o);
  ((p.colorSpace = a), (p.wrapS = p.wrapT = t), (p.anisotropy = 8));
  let m = new g({ map: p, roughness: 0.94, metalness: 0.02 });
  return ((m.userData.tileMeters = u * n), W.set(i, m), m);
}
function G(
  t,
  n,
  { color: r = 11049606, cell: a = 2.6, joint: o = 9406328, y: s = 0 } = {},
) {
  let c = de(r, a, o),
    l = c.clone();
  ((l.map = c.map.clone()), (l.map.needsUpdate = !0));
  let u = c.userData.tileMeters;
  (l.map.repeat.set(t / u, n / u), l.map.offset.set(0.5, 0.5));
  let d = new e(new i(t, n), l);
  return (
    (d.rotation.x = -Math.PI / 2),
    (d.position.y = s),
    (d.receiveShadow = !0),
    d
  );
}
function K({ x: e = 0, y: t = 3, z: n = 0, s: r = 1 } = {}) {
  let i = new u();
  return (
    i.add(F(0.02 * r, 0.02 * r, 0.3 * r, M.woodDark, 0, 0.34 * r, 0, 4)),
    i.add(N(0.17 * r, 0.06 * r, 0.17 * r, M.woodDark, 0, 0.16 * r, 0)),
    i.add(F(0.185 * r, 0.185 * r, 0.34 * r, M.lantern, 0, -0.04 * r, 0, 8)),
    i.add(N(0.14 * r, 0.05 * r, 0.14 * r, M.woodDark, 0, -0.24 * r, 0)),
    i.position.set(e, t, n),
    i
  );
}
function fe({
  x: e = 0,
  z: t = 0,
  dir: n = 1,
  y: r = 3.62,
  w: i = 0.92,
  h: a = 1.42,
  color: o = M.woodRed,
  text: s = null,
} = {}) {
  let c = new u();
  if (
    (c.add(N(1.02, 0.07, 0.07, M.woodDark, 0.51, 0.06, 0)),
    c.add(N(0.06, 0.3, 0.06, M.woodDark, 1, -0.14, 0)),
    c.add(N(i, a, 0.06, o, 0.62, -0.3 - a / 2, 0)),
    c.add(N(i + 0.08, 0.07, 0.09, M.gold, 0.62, -0.3 - a - 0.02, 0)),
    s)
  ) {
    let e = T({ text: s, w: i * 0.82, h: a * 0.78 });
    (e.position.set(0.62, -0.3 - a / 2, 0.05), c.add(e));
  }
  return ((c.rotation.y = n > 0 ? 0 : Math.PI), c.position.set(e, r, t), c);
}
function q({ x: e = 0, z: t = 0, ry: n = 0 } = {}) {
  let r = new u(),
    i = O(`wood`, { color: 9071173, roughness: 0.88 }),
    a = O(`stone`, { color: 10985103, roughness: 0.95 });
  return (
    r.add(N(1.8, 0.09, 0.46, i, 0, 0.44, 0)),
    r.add(N(1.7, 0.09, 0.1, i, 0, 0.78, -0.2)),
    r.add(N(0.16, 0.4, 0.4, a, -0.68, 0.2, 0)),
    r.add(N(0.16, 0.4, 0.4, a, 0.68, 0.2, 0)),
    r.add(N(0.1, 0.36, 0.1, a, -0.68, 0.6, -0.2)),
    r.add(N(0.1, 0.36, 0.1, a, 0.68, 0.6, -0.2)),
    (r.rotation.y = n),
    r.position.set(e, 0, t),
    r
  );
}
function pe({ x: t = 0, z: n = 0, h: r = 9, seed: i = 1 } = {}) {
  let a = new u(),
    s = P(Math.floor(i * 977 + 31)),
    c = O(`plaster`, {
      color: i % 2 ? 9679464 : 8824671,
      roughness: 0.92,
      repeat: 1,
    });
  a.add(F(0.14, 0.32, r * 0.58, M.trunk, 0, r * 0.29, 0, 8));
  for (let [e, t, n] of [
    [r * 0.62, r * 0.3, 0.8],
    [r * 0.8, r * 0.22, 0.72],
  ]) {
    let r = j(t * 0.56, c, 0, e, 0, 9);
    (r.scale.set(1.3, n, 1.3), a.add(r));
  }
  for (let t = 0; t < 8; t++) {
    let n = (t / 8) * Math.PI * 2 + s() * 0.5,
      i = r * 0.24 + s() * r * 0.1,
      l = new e(new o(0.4 + s() * 0.12, r * 0.34, 6), c);
    (l.position.set(Math.cos(n) * i, r * 0.5, Math.sin(n) * i),
      (l.rotation.z = Math.PI),
      (l.castShadow = !0),
      a.add(l));
  }
  return (a.position.set(t, 0, n), a);
}
function me({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  text: r = `春望`,
  w: i = 1.25,
  h: a = 2.15,
} = {}) {
  let o = new u(),
    s = O(`stone`, { color: 11906203, roughness: 0.96, repeat: 1 });
  (o.add(N(i + 0.75, 0.3, 0.95, s, 0, 0.15, 0)),
    o.add(N(i, a, 0.34, s, 0, 0.3 + a / 2, 0)),
    o.add(N(i + 0.16, 0.17, 0.44, s, 0, 0.3 + a + 0.08, 0)));
  let c = T({ text: r, w: i * 0.84, h: a * 0.78 });
  return (
    c.position.set(0, 0.3 + a / 2, 0.2),
    o.add(c),
    (o.rotation.y = n),
    o.position.set(e, 0, t),
    o
  );
}
function he({ x: e = 0, z: t = 0 } = {}) {
  let n = new u(),
    r = O(`stone`, { color: 11116691, roughness: 0.96, repeat: 1 });
  return (
    n.add(F(0.34, 0.4, 0.22, r, 0, 0.11, 0, 8)),
    n.add(F(0.13, 0.16, 0.9, r, 0, 0.67, 0, 8)),
    n.add(N(0.62, 0.16, 0.62, r, 0, 1.2, 0)),
    n.add(N(0.46, 0.44, 0.46, M.winWarm, 0, 1.5, 0)),
    n.add(F(0.06, 0.42, 0.34, r, 0, 1.89, 0, 4)),
    n.position.set(e, 0, t),
    n
  );
}
function ge({ x: e = 0, z: t = 0, s: n = 1, ry: r = 0 } = {}) {
  let i = new u(),
    a = O(`wood`, { color: 6112816, roughness: 0.9, repeat: 1 }),
    o = O(`wood`, { color: 8215354, roughness: 0.88, repeat: 1 });
  (i.add(N(10 * n, 1 * n, 3.1 * n, a, 0, 0.5 * n, 0)),
    i.add(N(2.2 * n, 0.45 * n, 2.4 * n, a, 5.2 * n, 0.95 * n, 0)),
    i.add(N(2.2 * n, 0.45 * n, 2.4 * n, a, -5.2 * n, 0.95 * n, 0)));
  for (let e of [-1, 1])
    i.add(N(9.6 * n, 0.16 * n, 0.14 * n, M.woodDark, 0, 1.06 * n, e * 1.5 * n));
  i.add(N(5.2 * n, 1.6 * n, 2.35 * n, o, 0, 1.9 * n, 0));
  for (let e of [-1.7, -0.57, 0.57, 1.7])
    i.add(N(0.9 * n, 0.72 * n, 0.07, M.winCream, e * n, 2.05 * n, 1.19 * n));
  let s = b({
    w: 6 * n,
    d: 2.9 * n,
    h: 0.95 * n,
    overhang: 0.55 * n,
    rows: 3,
    cols: 8,
    color: 5528403,
  });
  ((s.position.y = 2.72 * n), i.add(s));
  for (let e of [-1, 1])
    i.add(N(6.4 * n, 0.1 * n, 0.1 * n, M.woodDark, 0, 1.12 * n, e * 1.55 * n));
  return ((i.rotation.y = r), i.position.set(e, -1.22, t), i);
}
function _e({ x: e = 0, z: t = 0, s: n = 1, ry: r = 0 } = {}) {
  let i = new u(),
    a = O(`wood`, { color: 4865073, roughness: 0.92, repeat: 1 });
  (i.add(N(16 * n, 1.5 * n, 4.6 * n, a, 0, 0.75 * n, 0)),
    i.add(N(1.6 * n, 0.6 * n, 4.2 * n, a, 8.2 * n, 1.3 * n, 0)));
  for (let e of [-1, 1])
    i.add(N(16.4 * n, 0.18 * n, 0.2 * n, M.metal, 0, 1.5 * n, e * 2.3 * n));
  (i.add(N(6.4 * n, 0.9 * n, 3.6 * n, M.stoneDark, -2.2 * n, 1.95 * n, 0)),
    i.add(
      N(
        3.2 * n,
        1.8 * n,
        3 * n,
        O(`plaster`, { color: 14078146, roughness: 0.9 }),
        5.2 * n,
        2.4 * n,
        0,
      ),
    ),
    i.add(N(3.3 * n, 0.2 * n, 3.1 * n, M.metal, 5.2 * n, 3.4 * n, 0)));
  for (let e of [-1, 1])
    i.add(
      N(1.1 * n, 0.6 * n, 0.1, M.glassCool, 5.2 * n, 2.6 * n, e * 1.55 * n),
    );
  return ((i.rotation.y = r), i.position.set(e, -1.42, t), i);
}
var ve = 9,
  ye = 0,
  be = null;
function xe() {
  if (be) return be;
  let e = document.createElement(`canvas`);
  e.width = e.height = 160;
  let n = e.getContext(`2d`),
    r = P(5813),
    i = new h(11055270);
  ((n.fillStyle = `#${i.getHexString()}`), n.fillRect(0, 0, 160, 160));
  for (let e = 0; e < 160; e += 8)
    ((n.fillStyle = `#${i
      .clone()
      .multiplyScalar(0.84 + r() * 0.3)
      .getHexString()}`),
      n.fillRect(e, 0, 7, 160));
  for (let e = 0; e < 160; e += 10)
    ((n.fillStyle = `rgba(30,36,33,0.30)`),
      n.fillRect(0, e, 160, 1.6),
      (n.fillStyle = `rgba(255,255,255,0.11)`),
      n.fillRect(0, e + 1.6, 160, 1));
  for (let e = 0; e < 30; e++) {
    let e = r() * 160,
      t = r() * 160,
      i = 5 + r() * 18,
      a = n.createRadialGradient(e, t, 0, e, t, i);
    (a.addColorStop(0, `rgba(46,56,48,${(0.1 + r() * 0.12).toFixed(3)})`),
      a.addColorStop(1, `rgba(46,56,48,0)`),
      (n.fillStyle = a),
      n.fillRect(e - i, t - i, i * 2, i * 2));
  }
  let o = new d(e);
  return (
    (o.colorSpace = a),
    (o.wrapS = o.wrapT = t),
    (o.anisotropy = 8),
    (be = o),
    o
  );
}
function J(e, n, { repeat: r = 3.2 } = {}) {
  let i = new h(n).getHex(),
    a = new Set();
  return (
    e.traverse((e) => {
      let n = e.isMesh && e.material;
      if (n && n.color && !a.has(n) && (a.add(n), !n.userData._tileDress)) {
        if (((n.userData._tileDress = !0), n.color.getHex() === i)) {
          let e = xe().clone();
          ((e.wrapS = e.wrapT = t),
            e.repeat.set(r, r),
            (e.needsUpdate = !0),
            (n.map = e),
            (n.roughness = Math.min(n.roughness ?? 0.85, 0.78)),
            (n.metalness = 0));
        } else
          (n.color.multiplyScalar(0.86),
            (n.roughness = 0.95),
            (n.metalness = 0));
        n.needsUpdate = !0;
      }
    }),
    e
  );
}
var Se = null;
function Ce() {
  if (Se) return Se;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let n = e.getContext(`2d`),
    r = P(7717),
    i = new h(10468220);
  ((n.fillStyle = `#${i.getHexString()}`), n.fillRect(0, 0, 128, 128));
  for (let e = 0; e < 240; e++)
    ((n.fillStyle = `#${i
      .clone()
      .multiplyScalar(0.84 + r() * 0.32)
      .getHexString()}`),
      n.beginPath(),
      n.arc(r() * 128, r() * 128, 1.5 + r() * 4.5, 0, Math.PI * 2),
      n.fill());
  for (let e = 0; e < 16; e++) {
    let e = r() * 128,
      t = r() * 128,
      i = 12 + r() * 30,
      a = n.createRadialGradient(e, t, 0, e, t, i);
    (a.addColorStop(0, `rgba(70,92,48,${(0.1 + r() * 0.14).toFixed(3)})`),
      a.addColorStop(1, `rgba(70,92,48,0)`),
      (n.fillStyle = a),
      n.fillRect(e - i, t - i, i * 2, i * 2));
  }
  let o = new d(e);
  return (
    (o.colorSpace = a),
    (o.wrapS = o.wrapT = t),
    (o.anisotropy = 8),
    (Se = o),
    o
  );
}
function we(e = 7309906, n = 6) {
  let r = O(`plaster`, { color: e, roughness: 0.94, repeat: 2 }).clone(),
    i = Ce().clone();
  return (
    (i.wrapS = i.wrapT = t),
    i.repeat.set(n, n),
    (i.needsUpdate = !0),
    (r.map = i),
    (r.needsUpdate = !0),
    r
  );
}
var Y = null;
function Te() {
  if (Y) return Y;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 2.56, 32, 32, 32);
  return (
    n.addColorStop(0, `rgba(40, 30, 20, 0.55)`),
    n.addColorStop(0.55, `rgba(40, 30, 20, 0.30)`),
    n.addColorStop(1, `rgba(40, 30, 20, 0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64),
    (Y = new d(e)),
    (Y.colorSpace = a),
    Y
  );
}
function Ee(t) {
  if (!t || !t.length) return null;
  let i = [],
    a = [],
    o = [],
    l = 0;
  for (let e of t) {
    let { x: t, z: n, w: r, d: s, y: c = 0.04 } = e,
      u = r / 2,
      d = s / 2;
    (i.push(t - u, c, n - d, t + u, c, n - d, t + u, c, n + d, t - u, c, n + d),
      a.push(0, 0, 1, 0, 1, 1, 0, 1),
      o.push(l, l + 1, l + 2, l, l + 2, l + 3),
      (l += 4));
  }
  let u = new c();
  (u.setAttribute(`position`, new r(i, 3)),
    u.setAttribute(`uv`, new r(a, 2)),
    u.setIndex(o));
  let d = new Float32Array(i.length);
  for (let e = 1; e < d.length; e += 3) d[e] = 1;
  u.setAttribute(`normal`, new s(d, 3));
  let f = new n({ map: Te(), transparent: !0, opacity: 0.9, depthWrite: !1 }),
    p = new e(u, f);
  return ((p.renderOrder = 1), (p.frustumCulled = !1), p);
}
function De(t = R, n = B) {
  let r = new u();
  r.name = `dufu-river`;
  let a = t - n / 2,
    o = t - n,
    s = P(9001);
  r.add(
    N(
      n + 70,
      0.12,
      1126,
      O(`plaster`, { color: 2381647, roughness: 0.98 }),
      a,
      -2.6,
      0,
    ),
  );
  let c = O(`water`, {
    color: 4885892,
    roughness: 0.22,
    metalness: 0.16,
    transparent: !0,
    opacity: 0.9,
    repeat: 46,
    normalScale: 1.35,
  });
  c.map && ((c.map.anisotropy = 8), (c.map.needsUpdate = !0));
  let l = new e(new i(n, 1100, 1, 1), c);
  ((l.rotation.x = -Math.PI / 2),
    l.position.set(a, z, 0),
    (l.receiveShadow = !0),
    (l.name = `xiangjiang-water`),
    (l.userData.river = {
      bankX: t,
      farX: o,
      width: n,
      length: 1100,
      y: z,
      normalMap: !!c.map,
      roughness: c.roughness,
      metalness: c.metalness,
    }),
    r.add(l));
  let d = O(`water`, {
      color: 14479337,
      roughness: 0.55,
      metalness: 0.02,
      transparent: !0,
      opacity: 0.2,
    }),
    f = [
      [t - 7, -14],
      [t - 12, 17],
      [t - 4, 36],
      [t - 9, -40],
      [t - 30, 62],
      [t - 44, -76],
      [t - 66, 8],
      [t - 96, -120],
      [t - 130, 92],
      [t - 168, -46],
      [t - 196, 30],
    ];
  for (let [e, t] of f) {
    let n = 8 + s() * 14;
    r.add(N(n, 0.02, 0.5 + s() * 0.35, d, e, oe, t));
  }
  let p = O(`water`, {
    color: 12900560,
    roughness: 0.7,
    metalness: 0,
    transparent: !0,
    opacity: 0.18,
  });
  for (let e = 0; e < 3; e++) {
    let n = t - 1.6 - e * 1.9;
    r.add(N(0.45 - e * 0.08, 0.015, 230 - e * 26, p, n, -0.78 + e * 0.004, 0));
  }
  let m = O(`plaster`, { color: 7832447, roughness: 0.96 }),
    h = O(`plaster`, { color: 6122087, roughness: 0.96 });
  (r.add(N(6, 1.5, 1110, m, o + 1.4, -0.30000000000000004, 0)),
    r.add(N(520, 0.6, 1120, m, o - 260, -0.6000000000000001, 0)));
  for (let e = 0; e < 11; e++) {
    let t = 14 + s() * 20,
      n = 9 + s() * 16,
      i = 14 + s() * 12,
      a = -230 + e * 46 + s() * 12;
    (r.add(N(t, n, i, m, o - 8 - s() * 16, z + n / 2, a)),
      r.add(N(t + 0.8, 0.5, i + 0.8, h, o - 8, z + n + 0.2, a)));
  }
  return r;
}
function Oe() {
  let t = new u(),
    n = O(`stone`, { color: 10327690, roughness: 0.95, repeat: 3 }),
    r = O(`stone`, { color: 11577237, roughness: 0.94, repeat: 3 }),
    i = [
      [-33, -26],
      [36, 43],
    ],
    a = (e) => i.some(([t, n]) => e > t - 1.8 && e < n + 1.8);
  for (let e = -172; e < 172; e += 3.2)
    a(e + 1.6) ||
      (t.add(N(2.3, 1, 3, n, -47.1, -0.30000000000000004, e + 1.6)),
      t.add(N(2.5, 0.7, 3, n, -47, 0.05, e + 1.6)),
      t.add(N(2.9, 0.24, 3, r, -46.9, 0.52, e + 1.6)));
  for (let [e, n] of i) {
    let i = k({ w: n - e, steps: 6, rise: 0.22, tread: 0.42, mat: r });
    ((i.rotation.y = Math.PI / 2),
      i.position.set(-48.5, -1.22, (e + n) / 2),
      t.add(i));
  }
  for (let [e, r] of [
    [-124, -34],
    [-24, 34],
    [44, 124],
  ]) {
    let i = r - e,
      a = Math.max(6, Math.round(i / 2.2) + 1),
      o = D({ len: i, h: 1.02, posts: a, mat: n });
    ((o.rotation.y = Math.PI / 2),
      o.position.set(-46.5, 0.64, (e + r) / 2),
      t.add(o));
  }
  t.add(
    N(
      12,
      0.36,
      17,
      O(`wood`, { color: 9136712, roughness: 0.9, repeat: 4 }),
      -52,
      0.34,
      0,
    ),
  );
  for (let e = 0; e < 7; e++)
    t.add(
      F(
        0.24,
        0.26,
        2.4,
        O(`stone`, { color: 9275001, roughness: 0.95 }),
        -47 - (e % 2) * 9,
        -0.4,
        -7.6 + e * 2.6,
        6,
      ),
    );
  for (let [e, r, i, a] of [
    [-58, 0, Math.PI / 2, 17],
    [-52, -8.5, 0, 12],
    [-52, 8.5, 0, 12],
  ]) {
    let o = D({
      len: a,
      h: 1.02,
      posts: Math.max(6, Math.round(a / 2.2) + 1),
      mat: n,
    });
    ((o.rotation.y = i), o.position.set(e, 0.55, r), t.add(o));
  }
  let o = O(`stone`, {
      color: 7043185,
      roughness: 0.7,
      metalness: 0.03,
      repeat: 2,
    }),
    s = O(`stone`, {
      color: 8424580,
      roughness: 0.72,
      metalness: 0.02,
      repeat: 2,
    });
  (t.add(N(2.4, 0.62, 316, o, -47.5, -0.68, 0)),
    t.add(N(1.1, 0.3, 316, s, -48.2, -0.38000000000000006, 0)));
  let c = P(4413);
  for (let n = 0; n < 9; n++) {
    let r = new l(1, 0),
      i = new e(r, n % 2 ? o : s),
      a = 0.5 + c() * 0.75;
    (i.scale.set(
      a * (1 + c() * 0.5),
      a * (0.5 + c() * 0.4),
      a * (1 + c() * 0.5),
    ),
      i.rotation.set(c() * 3, c() * 3, c() * 3),
      i.position.set(
        -48.6 - c() * 3.2,
        -0.6200000000000001 + c() * 0.18,
        -46 + n * 11 + c() * 5,
      ),
      (i.castShadow = !0),
      t.add(i));
  }
  return t;
}
var X = 3751996,
  ke = 9255471,
  Ae = 7285281,
  je = 15262161,
  Me = 14209213;
function Ne() {
  let e = O(`tile`, { color: X, roughness: 0.93 }).clone(),
    n = xe().clone();
  return (
    (n.wrapS = n.wrapT = t),
    n.repeat.set(1, 1),
    (n.needsUpdate = !0),
    (e.map = n),
    (e.side = 2),
    (e.needsUpdate = !0),
    e
  );
}
var Pe = null;
function Fe() {
  if (Pe) return Pe;
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 128));
  let n = e.getContext(`2d`);
  ((n.fillStyle = `#8b382c`),
    n.fillRect(0, 0, 512, 128),
    (n.fillStyle = `#e9e2d0`),
    n.fillRect(0, 0, 512, 36),
    (n.strokeStyle = `#9c3d2f`),
    (n.lineWidth = 5));
  for (let e = 4; e < 512; e += 36)
    (n.beginPath(),
      n.moveTo(e, 32),
      n.lineTo(e + 15, 8),
      n.lineTo(e + 30, 32),
      n.stroke());
  ((n.fillStyle = `rgba(0,0,0,0.18)`), n.fillRect(0, 34, 512, 3));
  for (let e = 0; e < 512; e += 36)
    ((n.fillStyle = `#5e231b`),
      n.fillRect(e + 2, 42, 32, 10),
      (n.fillStyle = `#e2d9c2`),
      n.fillRect(e + 4, 44, 28, 3),
      (n.fillStyle = `#7b2f24`),
      n.fillRect(e + 1, 60, 34, 14),
      (n.fillStyle = `rgba(255,255,255,0.12)`),
      n.fillRect(e + 2, 61, 32, 2),
      (n.fillStyle = `#6b291f`),
      n.fillRect(e + 9, 76, 18, 46),
      (n.strokeStyle = `#55201a`),
      (n.lineWidth = 6),
      n.beginPath(),
      n.moveTo(e + 18, 60),
      n.lineTo(e + 18, 92),
      n.stroke());
  let r = n.createLinearGradient(0, 112, 0, 128);
  (r.addColorStop(0, `rgba(0,0,0,0)`),
    r.addColorStop(1, `rgba(0,0,0,0.45)`),
    (n.fillStyle = r),
    n.fillRect(0, 112, 512, 16));
  let i = new d(e);
  return (
    (i.colorSpace = a),
    (i.wrapS = i.wrapT = t),
    (i.anisotropy = 8),
    (Pe = i),
    i
  );
}
function Ie(e) {
  let n = O(`plaster`, { color: 16777215, roughness: 0.9 }).clone(),
    r = Fe().clone();
  return (
    (r.wrapS = r.wrapT = t),
    r.repeat.set(Math.max(1, Math.round(e / 2.4)), 1),
    (r.needsUpdate = !0),
    (n.map = r),
    (n.needsUpdate = !0),
    n
  );
}
var Le = null;
function Re() {
  if (Le) return Le;
  let e = document.createElement(`canvas`);
  e.width = e.height = 192;
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#4d241b`),
    t.fillRect(0, 0, 192, 192),
    (t.fillStyle = `#231d16`),
    t.fillRect(12, 12, 168, 168));
  let n = t.createRadialGradient(96, 96, 8, 96, 96, 192 * 0.6);
  (n.addColorStop(0, `rgba(255,206,138,0.30)`),
    n.addColorStop(1, `rgba(255,206,138,0)`),
    (t.fillStyle = n),
    t.fillRect(12, 12, 168, 168),
    (t.strokeStyle = `#c3ad80`),
    (t.lineWidth = 4));
  for (let e = 1; e <= 4; e++) {
    let n = 12 + (168 * e) / 5;
    (t.beginPath(), t.moveTo(n, 14), t.lineTo(n, 178), t.stroke());
  }
  for (let e = 1; e <= 3; e++) {
    let n = 12 + (168 * e) / 4;
    (t.beginPath(), t.moveTo(14, n), t.lineTo(178, n), t.stroke());
  }
  ((t.strokeStyle = `#6d2f22`),
    (t.lineWidth = 10),
    t.strokeRect(5, 5, 182, 182));
  let r = new d(e);
  return ((r.colorSpace = a), (r.anisotropy = 8), (Le = r), r);
}
function ze() {
  let e = O(`plaster`, { color: 16777215, roughness: 0.9 }).clone();
  return ((e.map = Re()), (e.needsUpdate = !0), e);
}
var Be = null;
function Ve() {
  if (Be) return Be;
  let e = document.createElement(`canvas`);
  ((e.width = 256), (e.height = 320));
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#6f2a21`),
    t.fillRect(0, 0, 256, 320),
    (t.fillStyle = `#5a2119`),
    t.fillRect(125, 0, 6, 320),
    (t.strokeStyle = `#b98f45`),
    (t.lineWidth = 6),
    t.strokeRect(6, 6, 244, 308));
  for (let e of [71.68, 184.32]) {
    for (let n = 0; n < 4; n++)
      for (let r = -1; r <= 1; r++)
        ((t.fillStyle = `#c9a24a`),
          t.beginPath(),
          t.arc(e + r * 26, 58 + n * 56, 7, 0, Math.PI * 2),
          t.fill());
    ((t.strokeStyle = `#c9a24a`),
      (t.lineWidth = 5),
      t.beginPath(),
      t.arc(e, 198.4, 17, 0, Math.PI * 2),
      t.stroke());
  }
  let n = new d(e);
  return ((n.colorSpace = a), (n.anisotropy = 8), (Be = n), n);
}
function He() {
  let e = O(`wood`, { color: 16777215, roughness: 0.86 }).clone();
  return ((e.map = Ve()), (e.needsUpdate = !0), e);
}
var Ue = null;
function We() {
  if (Ue) return Ue;
  let e = document.createElement(`canvas`);
  e.width = e.height = 256;
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#eae3d1`),
    t.fillRect(0, 0, 256, 256),
    (t.strokeStyle = `#8d3a2f`),
    (t.lineWidth = 12),
    t.beginPath(),
    t.moveTo(4, 250),
    t.lineTo(128, 10),
    t.lineTo(252, 250),
    t.stroke(),
    (t.strokeStyle = `#7d2f26`),
    (t.lineWidth = 5));
  for (let e = 0; e < 6; e++) {
    let n = (e / 6) * Math.PI * 2;
    (t.beginPath(),
      t.arc(
        128 + Math.cos(n) * 30,
        143.36 + Math.sin(n) * 30,
        16,
        n,
        n + Math.PI * 1.2,
      ),
      t.stroke());
  }
  ((t.fillStyle = `#4a6a52`),
    t.beginPath(),
    t.arc(128, 143.36, 11, 0, Math.PI * 2),
    t.fill(),
    (t.fillStyle = `#c9a24a`),
    t.beginPath(),
    t.arc(128, 143.36, 5, 0, Math.PI * 2),
    t.fill());
  let n = new d(e);
  return ((n.colorSpace = a), (n.anisotropy = 8), (Ue = n), n);
}
function Z({ len: e = 10, h: t = 0.92, posts: n = null, mat: r }) {
  let i = new u(),
    a = r || O(`stone`, { color: Me, roughness: 0.9 }),
    o = n == null ? Math.max(2, Math.round(e / 1.9) + 1) : Math.max(2, n),
    s = e / (o - 1);
  for (let n = 0; n < o; n++) {
    let r = -e / 2 + n * s;
    (i.add(N(0.16, t, 0.16, a, r, t / 2, 0)),
      i.add(N(0.22, 0.09, 0.22, a, r, t + 0.045, 0)));
  }
  return (
    i.add(N(e, 0.12, 0.19, a, 0, t - 0.06, 0)),
    i.add(N(e, 0.09, 0.13, a, 0, t * 0.38, 0)),
    i
  );
}
function Ge(
  e,
  {
    cx: t,
    cz: n,
    half: r,
    len: i,
    y: a,
    bandH: o = 0.85,
    beamMat: s,
    postMat: c,
    beamLen: l = null,
  },
) {
  let u = Ie(i),
    d = l ?? i + 0.9;
  for (let [l, f, p] of [
    [0, -r, 0],
    [0, r, Math.PI],
    [-r, 0, -Math.PI / 2],
    [r, 0, Math.PI / 2],
  ]) {
    let r = N(i, o, 0.26, u, t + l, a + o / 2, n + f);
    ((r.rotation.y = p), e.add(r));
    let m = N(d, 0.18, 0.22, s || c, t + l * 1.02, a + o + 0.09, n + f * 1.02);
    ((m.rotation.y = p), e.add(m));
  }
}
function Ke({ X: t, h: n, Hg: i, tileHex: a = X, darkM: s }) {
  let l = new u(),
    d = (t * (n - i)) / n,
    f = b({
      w: 2 * t,
      d: 2 * t,
      h: i,
      overhang: 0,
      topW: 2 * d,
      topD: 2 * d,
      color: a,
      curve: 0.95,
      rows: 5,
      cols: 20,
      ridge: !1,
      finial: !1,
    });
  (J(f, a, { repeat: 3.4 }), l.add(f));
  for (let [n, r] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    let a = new m(n * t, 0, r * t),
      c = new m(n * d, i, r * d),
      u = new m().subVectors(c, a),
      f = u.length(),
      h = new e(new p(0.34, 0.38, f * 1.02), s);
    (h.position.copy(a).addScaledVector(u, 0.5),
      h.lookAt(c),
      (h.castShadow = !0),
      l.add(h));
    let g = new e(new o(0.17, 0.78, 8), s);
    (g.position.set(a.x * 0.985, 0.34, a.z * 0.985),
      (g.rotation.z = -n * 0.8),
      (g.rotation.x = r * 0.8),
      (g.castShadow = !0),
      l.add(g));
  }
  let h = Ne(),
    g = [],
    _ = [],
    v = [];
  for (let e of [-1, 1]) {
    let t = g.length / 3;
    (g.push(e * d, i, -d, e * d, i, d, 0, n, d, 0, n, -d),
      _.push(
        -d * 0.85,
        0,
        d * 0.85,
        0,
        d * 0.85,
        (n - i) * 0.55,
        -d * 0.85,
        (n - i) * 0.55,
      ),
      e > 0
        ? v.push(t, t + 1, t + 2, t, t + 2, t + 3)
        : v.push(t, t + 2, t + 1, t, t + 3, t + 2));
  }
  let y = new c();
  (y.setAttribute(`position`, new r(g, 3)),
    y.setAttribute(`uv`, new r(_, 2)),
    y.setIndex(v),
    y.computeVertexNormals());
  let x = new e(y, h);
  ((x.castShadow = !0), (x.receiveShadow = !0), l.add(x));
  let S = O(`plaster`, { color: 16777215, roughness: 0.92 }).clone();
  ((S.map = We()), (S.side = 2), (S.needsUpdate = !0));
  for (let t of [-1, 1]) {
    let a = [-d, i, 0, d, i, 0, 0, n, 0],
      o = new c();
    (o.setAttribute(`position`, new r(a, 3)),
      o.setAttribute(`uv`, new r([0, 0, 1, 0, 0.5, 1], 2)),
      o.setIndex([0, 1, 2]),
      o.computeVertexNormals());
    let u = new e(o, S);
    ((u.position.z = t * (d + 0.02)), (u.castShadow = !0), l.add(u));
    for (let e of [-1, 1]) {
      let r = new m(e * d, i, t * (d + 0.08)),
        a = new m(0, n + 0.04, t * (d + 0.08)),
        o = new m().subVectors(a, r),
        c = N(o.length(), 0.3, 0.15, s, 0, 0, 0);
      (c.position.copy(r).addScaledVector(o, 0.5),
        (c.rotation.z = Math.atan2(o.y, o.x)),
        l.add(c));
    }
    l.add(N(0.3, 0.44, 0.1, s, 0, i + 0.02, t * (d + 0.16)));
  }
  l.add(N(0.56, 0.34, 2 * d + 0.5, s, 0, n + 0.16, 0));
  for (let e = 0; e < 4; e++) {
    let t = -d + (e + 0.5) * ((2 * d) / 4);
    l.add(N(0.62, 0.15, 0.45, s, 0, n + 0.36, t));
  }
  for (let e of [-1, 1]) {
    let t = new u();
    t.add(N(0.66, 0.52, 0.52, s, 0, 0.26, 0));
    let r = N(0.42, 0.66, 0.44, s, -0.04, 0.78, 0);
    ((r.rotation.z = 0.24), t.add(r));
    let i = N(0.34, 0.62, 0.34, s, -0.26, 1.12, 0);
    ((i.rotation.z = 0.95), t.add(i));
    let a = N(0.42, 0.3, 0.28, s, -0.5, 1.3, 0);
    ((a.rotation.z = 1.5), t.add(a));
    let o = N(0.36, 0.34, 0.34, s, 0.26, 0.62, 0);
    ((o.rotation.z = -0.35), t.add(o));
    let c = N(0.2, 0.2, 0.24, s, 0.44, 0.78, 0);
    ((c.rotation.z = -0.6),
      t.add(c),
      t.position.set(0, n + 0.3, e * (d + 0.06)),
      (t.rotation.y = e > 0 ? 0 : Math.PI),
      l.add(t));
  }
  return l;
}
function qe(e, t) {
  let n = new u(),
    r = 1.68,
    i = O(`stone`, { color: 13221286, roughness: 0.95, repeat: 3 }),
    a = O(`stone`, { color: Me, roughness: 0.92, repeat: 3 }),
    o = O(`stone`, { color: 15130832, roughness: 0.9, repeat: 2 }),
    s = O(`wood`, { color: ke, roughness: 0.8 }),
    c = O(`wood`, { color: Ae, roughness: 0.82 }),
    l = O(`plaster`, { color: je, roughness: 0.92, repeat: 2 }),
    d = O(`tile`, { color: 2501673, roughness: 0.95 }),
    f = ze(),
    p = He();
  (n.add(N(25.2, 0.62, 25.2, i, e, 0.31, t)),
    n.add(N(23.4, 0.56, 23.4, a, e, 0.9, t)),
    n.add(N(21.8, 0.5, 21.8, i, e, 1.43, t)),
    n.add(N(25.6, 0.08, 25.6, a, e, 0.66, t)),
    n.add(N(21.9, 0.1, 21.9, o, e, 1.73, t)));
  let m = k({ w: 8.4, steps: 12, rise: 0.14, tread: 0.36, mat: a });
  ((m.rotation.y = Math.PI / 2),
    m.position.set(e - 12.6 - 4.32, 0, t),
    n.add(m));
  let h = Z({ len: 21.2, h: 0.92, posts: 12, mat: o });
  (h.position.set(e + 10.72, r, t), (h.rotation.y = Math.PI / 2));
  let g = Z({ len: 21.2, h: 0.92, posts: 12, mat: o });
  g.position.set(e, r, t - 10.72);
  let _ = Z({ len: 21.2, h: 0.92, posts: 12, mat: o });
  (_.position.set(e, r, t + 10.72), n.add(h), n.add(g), n.add(_));
  for (let i of [-1, 1]) {
    let a = Z({ len: 7, h: 0.92, posts: 5, mat: o });
    (a.position.set(e - 10.72, r, t + i * 7.1),
      (a.rotation.y = Math.PI / 2),
      n.add(a));
  }
  let v = [
      {
        half: 9.9,
        colH: 2.95,
        bandH: 0.8,
        skirtH: 1.3,
        ov: 2.9,
        wallH: 2.8,
        bays: 4,
        door: !0,
      },
      {
        half: 7.9,
        colH: 2.25,
        bandH: 0.78,
        skirtH: 1.15,
        ov: 2.7,
        wallH: 1.95,
        bays: 3,
        door: !1,
      },
      {
        half: 6.5,
        colH: 1.9,
        bandH: 0.72,
        skirtH: 1,
        ov: 2.5,
        wallH: 1.65,
        bays: 3,
        door: !1,
      },
      {
        half: 5.4,
        colH: 1.55,
        bandH: 0.61,
        skirtH: 0,
        ov: 0,
        wallH: 1.45,
        bays: 3,
        door: !1,
      },
    ],
    y = r;
  for (let r = 0; r < v.length; r++) {
    let i = v[r],
      m = i.half,
      h = y + i.colH,
      g = r === v.length - 1,
      _ = r === 0 ? 0.31 : r === 1 ? 0.27 : 0.24,
      b = i.wallH,
      S = r === 0 ? 0.42 : 0.38,
      C = m - 0.5,
      w = m - 0.24,
      E = (2 * m) / i.bays;
    for (let r = 0; r <= i.bays; r++) {
      let o = -m + r * E;
      for (let r of [-1, 1])
        (n.add(F(_, _ + 0.03, i.colH, s, e + o, y + i.colH / 2, t + r * m, 8)),
          n.add(F(_, _ + 0.03, i.colH, s, e + r * m, y + i.colH / 2, t + o, 8)),
          n.add(N(0.8, 0.16, 0.8, a, e + o, y + 0.08, t + r * m)),
          n.add(N(0.8, 0.16, 0.8, a, e + r * m, y + 0.08, t + o)));
    }
    (n.add(N(2 * C, b, S, l, e, y + b / 2, t - C)),
      n.add(N(2 * C, b, S, l, e, y + b / 2, t + C)),
      n.add(N(S, b, 2 * C, l, e + C, y + b / 2, t)),
      n.add(N(S, b, 2 * C, l, e - C, y + b / 2, t)));
    for (let r of [-1, 1])
      (n.add(N(2 * C + 0.5, 0.35, S + 0.1, a, e, y + 0.17, t + r * C)),
        n.add(N(2 * C + 0.3, 0.14, S + 0.08, c, e, y + b * 0.7, t + r * C)),
        n.add(N(S + 0.1, 0.35, 2 * C + 0.5, a, e + r * C, y + 0.17, t)),
        n.add(N(S + 0.08, 0.14, 2 * C + 0.3, c, e + r * C, y + b * 0.7, t)));
    let D = r === 0 ? 2.3 : 2.1,
      O = Math.min(b * 0.72, r === 0 ? 2.35 : 1.8),
      k = y + b * 0.5;
    if (i.door) {
      n.add(N(4.9, b * 0.92, 0.3, c, e - w - 0.02, y + b * 0.46, t));
      let r = N(4.2, b * 0.84, 0.12, p, e - w - 0.14, y + b * 0.46, t);
      ((r.rotation.y = Math.PI / 2), n.add(r));
      for (let r of [-3.4, 3.4]) {
        let i = N(2.3, O, 0.12, f, e - w, k, t + r);
        ((i.rotation.y = Math.PI / 2), n.add(i));
      }
    } else
      for (let r of [-2.2, 0, 2.2]) {
        let i = N(D, O, 0.12, f, e - w, k, t + r);
        ((i.rotation.y = Math.PI / 2), n.add(i));
      }
    for (let [r, i, a] of [
      [e - 3.4, t - w, 0],
      [e + 3.4, t - w, 0],
      [e - 3.4, t + w, Math.PI],
      [e + 3.4, t + w, Math.PI],
      [e + w, t - 3.4, Math.PI / 2],
      [e + w, t + 3.4, Math.PI / 2],
    ]) {
      if (Math.abs(r - e) > m - 1.2 && Math.abs(i - t) > m - 1.2) continue;
      let o = N(D, O, 0.12, f, r, k, i);
      ((o.rotation.y = a), n.add(o));
    }
    for (let [r, i, a] of [
      [0, -m, 0],
      [0, m, Math.PI],
      [-m, 0, -Math.PI / 2],
      [m, 0, Math.PI / 2],
    ]) {
      let o = N(2 * m + 0.25, 0.34, 0.46, c, e + r, h - 0.17, t + i);
      ((o.rotation.y = a), n.add(o));
    }
    if (
      (Ge(n, {
        cx: e,
        cz: t,
        half: m + 0.08,
        len: 2 * m + 0.2,
        y: h,
        bandH: i.bandH,
        beamMat: c,
      }),
      g)
    ) {
      let r = h + i.bandH,
        a = Ke({ X: 9.6, h: 2.95, Hg: 1, tileHex: X, darkM: d });
      (a.position.set(e, r, t), n.add(a));
      let o = 9.4;
      Ge(n, {
        cx: e,
        cz: t,
        half: o,
        len: 2 * o,
        y: r - 1,
        bandH: 0.34,
        beamMat: c,
        beamLen: 2 * o - 0.7,
      });
      let s = T({ text: `杜甫江阁`, w: 3.9, h: 0.9 });
      (s.position.set(e - 5.42, y + 1.02, t),
        (s.rotation.y = -Math.PI / 2),
        n.add(s));
    } else {
      let a = m + 0.55,
        s = h + i.bandH,
        l = r === 0 ? Math.min(i.ov, 12.45 - a) : i.ov,
        d = x({
          w: 2 * a,
          d: 2 * a,
          h: i.skirtH,
          overhang: l,
          color: X,
          curve: 0.95,
          rows: 6,
          cols: r === 0 ? 22 : 18,
        }),
        f = new u();
      (f.position.set(e, s, t), f.add(d), J(d, X, { repeat: 3.4 }), n.add(f));
      let p = a + l - 0.2;
      Ge(n, {
        cx: e,
        cz: t,
        half: p,
        len: 2 * p,
        y: s - 1,
        bandH: 0.34,
        beamMat: c,
        beamLen: 2 * p - 0.7,
      });
      let g = s + i.skirtH,
        _ = g + 0.42;
      n.add(N(2 * a, 0.42, 2 * a, o, e, g + 0.21, t));
      for (let [r, i, s] of [
        [0, -a, 0],
        [0, a, Math.PI],
        [-a, 0, -Math.PI / 2],
        [a, 0, Math.PI / 2],
      ]) {
        let c = Z({ len: 2 * a - 0.1, h: 0.95, mat: o });
        (c.position.set(e + r, _ + 0.02, t + i), (c.rotation.y = s), n.add(c));
      }
      y = _;
    }
  }
  for (let r of [-3, 3]) {
    let i = T({ text: `江阁临风`, w: 0.5, h: 2.3, bg: 9186083, fg: 15254646 });
    (i.position.set(e - 9.68, 3.4299999999999997, t + r),
      (i.rotation.y = -Math.PI / 2),
      n.add(i));
  }
  for (let [r, i] of [
    [-13.4, -13.4],
    [-13.4, 13.4],
    [13.4, -13.4],
    [13.4, 13.4],
  ])
    n.add(he({ x: e + r, z: t + i }));
  for (let r of [-5.8, 5.8])
    n.add(Q({ x: e - 13, z: t + r, ry: -Math.PI / 2 }));
  return n;
}
function Q({ x: e = 0, z: t = 0, ry: n = 0 } = {}) {
  let r = new u(),
    i = O(`stone`, { color: 11051156, roughness: 0.95, repeat: 1 });
  return (
    r.add(N(1.15, 0.5, 0.9, i, 0, 0.25, 0)),
    r.add(N(0.6, 0.68, 0.9, i, 0, 0.84, 0)),
    r.add(j(0.33, i, 0, 1.3, 0.26, 8)),
    r.add(F(0.05, 0.14, 0.24, i, 0, 1.62, 0.34, 5)),
    (r.rotation.y = n),
    r.position.set(e, 0, t),
    r
  );
}
function Je() {
  let t = new u(),
    n = G(10, 340, { color: 11117204, cell: 1.5, joint: 9407102, y: 0.06 });
  ((n.position.x = -39), t.add(n));
  let r = O(`stone`, { color: 9341052, roughness: 0.95, repeat: 4 });
  for (let e of [-44.2, -33.8]) t.add(N(0.32, 0.16, 340, r, e, 0.08, 0));
  let a = new e(new i(18, 300), we(7178066, 26));
  ((a.rotation.x = -Math.PI / 2),
    a.position.set(-25, 0.05, 0),
    (a.receiveShadow = !0),
    (a.name = `dufu-greenbelt-lawn`),
    t.add(a));
  for (let [e, n, r] of [
    [-25, -120, -60],
    [-25, 60, 120],
  ]) {
    let i = G(2.4, r - n, {
      color: 11773584,
      cell: 0.4,
      joint: 9077106,
      y: 0.075,
    });
    (i.position.set(e, 0.075, (n + r) / 2), t.add(i));
  }
  let o = P(4242);
  for (let e = 0; e < 18; e++) {
    let n = -158 + e * 17.6 + (o() - 0.5) * 9,
      r = pe({
        x: -42 + (o() - 0.5) * 5.4,
        z: n,
        h: 7.4 + o() * 5.4,
        seed: e + 3,
      });
    ((r.rotation.y = o() * Math.PI * 2), t.add(r));
  }
  for (let e = 0; e < 20; e++) {
    let n = -148 + e * 15.6 + (o() - 0.5) * 5,
      r = -19 + (o() - 0.5) * 4,
      i = 9 + o() * 3.5,
      a = Math.abs(n) < 34;
    t.add(
      C({
        x: a ? -23.8 : r,
        z: n,
        h: a ? 6.4 : i,
        s: a ? 0.8 : 1.15,
        seed: e + 11,
      }),
    );
  }
  let s = O(`plaster`, { color: 7310158, roughness: 0.92 });
  for (let e = 0; e < 16; e++) {
    let n = -140 + e * 17.5;
    t.add(
      N(
        2.6,
        0.5,
        1.2,
        O(`stone`, { color: 10984845, roughness: 0.95 }),
        -31.5,
        0.25,
        n,
      ),
    );
    for (let r = 0; r < 3; r++) {
      let i = j(
        0.45 + (e % 3) * 0.08,
        s,
        -32.5 + r * 1,
        0.62,
        n + (r - 1) * 0.3,
        7,
      );
      ((i.scale.y = 0.8), t.add(i));
    }
  }
  for (let e = 0; e < 12; e++) {
    let n = Ye({ x: -34.6, z: -140 + e * 25 });
    t.add(n);
  }
  for (let e = 0; e < 9; e++) {
    let n = -128 + e * 32;
    t.add(q({ x: -37.5, z: n, ry: Math.PI * 0.5 }));
  }
  let c = new u(),
    l = O(`wood`, { color: 8014384, roughness: 0.88, repeat: 1 });
  for (let e = 0; e < 7; e++) {
    let t = -36 + e * 12;
    for (let e of [-27.6, -20.4]) c.add(F(0.13, 0.16, 3.1, l, e, 1.55, t, 8));
    c.add(N(8.4, 0.22, 0.3, l, -24, 3.05, t));
  }
  for (let e of [-26.8, -21.2]) c.add(N(0.26, 0.2, 72, l, e, 3.16, 0));
  let d = b({
    w: 8.6,
    d: 72,
    h: 1.1,
    overhang: 0.9,
    rows: 3,
    cols: 20,
    color: 5528403,
    topW: 0,
    topD: 0,
  });
  return (d.position.set(-24, 3.4, 0), c.add(d), t.add(c), t);
}
function Ye({ x: e = 0, z: t = 0, h: n = 4.2 } = {}) {
  let r = new u();
  return (
    r.add(F(0.07, 0.1, n, M.metal, 0, n / 2, 0, 6)),
    r.add(N(0.34, 0.1, 0.34, M.metal, 0, n + 0.04, 0)),
    r.add(j(0.26, M.winWarm, 0, n + 0.24, 0, 8)),
    r.add(F(0.04, 0.3, 0.2, M.metal, 0, n + 0.5, 0, 6)),
    r.position.set(e, 0, t),
    r
  );
}
function Xe() {
  let e = new u(),
    t = G(17, 50, { color: 11839634, cell: 1.8, joint: 10326653, y: 0.12 });
  (t.position.set(-5.5, 0.12, 0), e.add(t));
  let n = O(`stone`, { color: 9669501, roughness: 0.95, repeat: 3 });
  for (let [t, r, i, a] of [
    [17.4, 1.2, -5.5, -24.6],
    [17.4, 1.2, -5.5, 24.6],
    [1.2, 50.4, -14.6, 0],
    [1.2, 50.4, 3.6, 0],
  ])
    e.add(N(t, 0.06, r, n, i, 0.15, a));
  [`春望`, `登高`, `望岳`, `绝句`, `石壕吏`, `丽人行`].forEach((t, n) => {
    e.add(me({ x: -11.6, z: -18 + n * 7.2, ry: -Math.PI / 2, text: t }));
  });
  for (let t of [-22, 22]) e.add(he({ x: 1.2, z: t }));
  return e;
}
function Ze() {
  let t = new u(),
    n = G(100, 116, { color: 11049606, cell: 2.6, joint: 9406328, y: 0.1 });
  (n.position.set(76, 0.1, 4), t.add(n));
  let r = we(7309906, 7),
    i = O(`plaster`, { color: 6126148, roughness: 0.92, repeat: 2 }),
    a = O(`stone`, { color: 10261636, roughness: 0.96, repeat: 2 });
  for (let [n, o, s, c] of [
    [60, -24, 30, 30],
    [60, 34, 30, 30],
    [100, -24, 30, 30],
    [100, 34, 30, 30],
  ]) {
    (t.add(N(s, 0.34, c, r, n, 0.17, o)),
      t.add(N(s + 0.52, 0.42, 0.26, a, n, 0.21, o - c / 2 - 0.13)),
      t.add(N(s + 0.52, 0.42, 0.26, a, n, 0.21, o + c / 2 + 0.13)),
      t.add(N(0.26, 0.42, c + 0.52, a, n - s / 2 - 0.13, 0.21, o)),
      t.add(N(0.26, 0.42, c + 0.52, a, n + s / 2 + 0.13, 0.21, o)));
    for (let [e, r] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      let i = N(
        0.9,
        0.44,
        0.9,
        a,
        n + e * (s / 2 + 0.12),
        0.22,
        o + r * (c / 2 + 0.12),
      );
      ((i.rotation.y = Math.PI / 4), t.add(i));
    }
    (t.add(N(s + 1.5, 0.5, 0.5, i, n, 0.35, o - c / 2 - 0.78)),
      t.add(N(s + 1.5, 0.5, 0.5, i, n, 0.35, o + c / 2 + 0.78)),
      t.add(N(0.5, 0.5, c + 1.5, i, n - s / 2 - 0.78, 0.35, o)),
      t.add(N(0.5, 0.5, c + 1.5, i, n + s / 2 + 0.78, 0.35, o)));
    for (let [i, a, s] of [
      [-7.5, -6.5, 5.6],
      [6.5, 5.5, 4.6],
      [1, -9.8, 3.6],
    ]) {
      let c = new e(new f(s, 12, 8), r);
      (c.scale.set(1, 0.13, 0.86),
        c.position.set(n + i, 0.3, o + a),
        (c.name = `dufu-lawn-mound`),
        (c.castShadow = !0),
        (c.receiveShadow = !0),
        t.add(c));
    }
  }
  let o = P(6188);
  for (let e = 0; e < 6; e++)
    for (let n of [-44, 54])
      t.add(
        C({
          x: 46 + e * 14 + (o() - 0.5) * 3,
          z: n + (o() - 0.5) * 2.5,
          h: 6.2 + o() * 2.8,
          s: 0.82 + o() * 0.2,
          seed: e * 7 + (n > 0 ? 3 : 1),
        }),
      );
  for (let [e, n] of [
    [32, -38],
    [32, 48],
    [30, 21],
    [30, -14],
  ])
    t.add(C({ x: e, z: n, h: 6.8 + o() * 2.2, s: 0.9, seed: 91 + e + n }));
  let s = O(`plaster`, { color: 7178830, roughness: 0.93 });
  for (let [e, n] of [
    [46, -10],
    [46, 20],
    [74, -10],
    [74, 20],
    [86, -10],
    [86, 20],
    [114, -10],
    [114, 20],
    [30, -40],
    [30, 50],
  ])
    for (let r = 0; r < 3; r++) {
      let i = j(
        0.55 + o() * 0.35,
        s,
        e + (r - 1) * 1.1,
        0.72,
        n + (o() - 0.5) * 0.9,
        7,
      );
      ((i.scale.y = 0.82), t.add(i));
    }
  for (let e of [-7, 17])
    for (let n of [52, 72, 92, 112]) t.add(q({ x: n, z: e, ry: Math.PI }));
  for (let [e, n] of [
    [50, 1],
    [78, 1],
    [106, 1],
    [50, 11],
    [78, 11],
    [106, 11],
  ])
    t.add(Ye({ x: e, z: n, h: 3.4 }));
  return t;
}
function Qe({ x: e = 0, z: t = 0, s: n = 1, ry: r = 0 } = {}) {
  let i = new u(),
    a = O(`stone`, { color: 11774360, roughness: 0.95, repeat: 3 }),
    o = O(`wood`, { color: 10235688, roughness: 0.8, repeat: 1 }),
    s = O(`wood`, { color: 7159848, roughness: 0.86, repeat: 1 });
  i.add(N(6.4 * n, 0.36, 6.4 * n, a, 0, 0.18, 0));
  for (let [e, t] of [
    [-2.4, -2.4],
    [2.4, -2.4],
    [-2.4, 2.4],
    [2.4, 2.4],
  ])
    i.add(F(0.26 * n, 0.3 * n, 3.4 * n, o, e * n, 0.36 + 1.7 * n, t * n, 10));
  for (let [e, t, r, a] of [
    [0, -2.4, 5, 0.28],
    [0, 2.4, 5, 0.28],
    [-2.4, 0, 0.28, 5],
    [2.4, 0, 0.28, 5],
  ])
    i.add(N(r * n, 0.3 * n, a * n, s, e * n, 0.36 + 0.5 * n, t * n));
  let c = b({
    w: 6.2 * n,
    d: 6.2 * n,
    h: 1.9 * n,
    overhang: 0.85 * n,
    color: 5528147,
    topW: 0.5,
    topD: 0,
    curve: 0.34,
    rows: 5,
    cols: 8,
  });
  return (
    (c.position.y = 0.36 + 3.4 * n + 0.1),
    i.add(c),
    i.add(j(0.2 * n, M.gold, 0, 0.36 + 3.4 * n + 2 * n, 0, 10)),
    (i.rotation.y = r),
    i.position.set(e, 0, t),
    i
  );
}
function $e() {
  let e = new u(),
    t = P(9091),
    n = O(`stone`, { color: 10261636, roughness: 0.95, repeat: 2 }),
    r = O(`plaster`, { color: 7178830, roughness: 0.93 });
  for (let [r, i] of [
    [24, -13],
    [24, 13],
    [36, -13],
    [36, 13],
    [48, -4],
    [48, 4],
  ])
    (e.add(N(2.6, 0.42, 2.6, n, r, 0.21, i)),
      e.add(
        N(2, 0.1, 2, O(`stone`, { color: 7036748, roughness: 1 }), r, 0.44, i),
      ),
      e.add(
        C({ x: r, z: i, h: 5.4 + t() * 1.6, s: 0.7, seed: 200 + r * 3 + i }),
      ));
  for (let [i, a, o] of [
    [30, -22, 0],
    [30, 22, 0],
    [50, -1, Math.PI / 2],
    [50, 9, Math.PI / 2],
  ]) {
    let s = new u();
    s.add(N(4.2, 0.5, 1.2, n, 0, 0.25, 0));
    for (let e = 0; e < 4; e++) {
      let n = j(0.36 + t() * 0.14, r, -1.5 + e * 1, 0.62, (t() - 0.5) * 0.3, 7);
      ((n.scale.y = 0.85), s.add(n));
    }
    ((s.rotation.y = o), s.position.set(i, 0, a), e.add(s));
  }
  for (let [t, n, r] of [
    [28, -5, Math.PI],
    [28, 5, Math.PI],
    [40, -5, Math.PI],
    [40, 5, Math.PI],
    [50, -16, Math.PI / 2],
    [50, 18, Math.PI / 2],
  ])
    e.add(q({ x: t, z: n, ry: r }));
  for (let [t, n] of [
    [22, 20],
    [38, 20],
    [56, -8],
    [56, 8],
  ])
    e.add(he({ x: t, z: n }));
  return e;
}
function et(e, t) {
  let n = _(e, { radiusMeters: I }).buildings.filter((e) => {
    if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
    let n = ue(e.poly);
    return Math.hypot(e.cx || 0, e.cz || 0) > I ? !1 : !t(n);
  });
  return {
    kept: n,
    group: n.length
      ? v(n, { style: `ancient`, detail: `near`, heightScale: 1 })
      : null,
  };
}
function tt() {
  let e = new u();
  e.name = `dufu-far-skyline`;
  let t = -0.287,
    n = P(6161),
    r = O(`plaster`, { color: 9080968, roughness: 0.96 }),
    i = O(`plaster`, { color: 8028280, roughness: 0.96 }),
    a = O(`plaster`, { color: 7107178, roughness: 0.96 });
  for (let o = 0; o < 0; o++) {
    let s = (-1 + (2 * o) / -1) * 0.3106,
      c = Math.cos(s),
      l = Math.sin(s),
      u = 0.9577 * c + t * l,
      d = -0.9577 * l + t * c,
      f = 250 + n() * 150,
      p = -74.6 + u * f,
      m = 25 + d * f,
      h = 14 + n() * 22,
      g = 14 + n() * 20,
      _ = 12 + n() * 16;
    (e.add(N(h, _, g, o % 2 ? r : i, p, _ / 2, m)),
      e.add(N(h + 1.2, 0.9, g + 1.2, a, p, _ + 0.45, m)));
  }
  for (let t of [
    { r: 720, h: 34, color: 11055275, seed: 11 },
    { r: 950, h: 44, color: 11712948, seed: 23 },
    { r: 1150, h: 56, color: 12370621, seed: 37 },
  ]) {
    let n = O(`plaster`, { color: t.color, roughness: 1 }),
      r = P(t.seed),
      i = 1600 / 13;
    for (let a = 0; a < 13; a++) {
      let o = -800 + a * i + r() * i * 0.3,
        s = t.h * (0.55 + r() * 0.6),
        c = i * (1.5 + r() * 1.3),
        l = 40 + r() * 60,
        u = o;
      e.add(N(l, s, c, n, -t.r, s / 2, u));
    }
  }
  return e;
}
function nt(e) {
  let t = new u();
  t.name = `changsha-dufu-jiangge`;
  let n = le(e, ee),
    r = new u();
  ((r.name = `dufu-east-bank`), r.position.set(ne, 0, re), t.add(r));
  let i = G(400, 760, { color: 11049606, cell: 2.6, joint: 9406328, y: 0 });
  ((i.position.x = 154),
    r.add(i),
    t.add(De(ie, B)),
    r.add(Oe()),
    r.add(Je()),
    r.add(Xe()),
    r.add(Ze()),
    r.add($e()),
    r.add(qe(ve, ye)),
    t.add(ge({ x: 5.199999999999999, z: 16, s: 0.62, ry: 0.16 })),
    t.add(ge({ x: -114.8, z: 86, s: 1, ry: -0.3 })),
    t.add(_e({ x: -168.8, z: -74, s: 1, ry: 0.12 })));
  let a = _(n, { radiusMeters: 420 }),
    o = new Set();
  for (let e of a.roads)
    Array.isArray(e.pts) && e.pts.some((e) => e[0] < R) && o.add(e.id);
  let s = {
      center: n.center,
      elements: n.elements.filter((e) => !o.has(e.id)),
    },
    c = {
      center: s.center,
      elements: s.elements.filter((e) => {
        let t = (e && e.tags) || {};
        return !(
          t.natural === `water` ||
          t.waterway ||
          t.landuse === `reservoir` ||
          t.water
        );
      }),
    },
    l = y(c, { radiusMeters: I, y: 0.03 });
  r.add(l.group);
  let { kept: d, group: f } = et(
    s,
    (e) =>
      e.maxX < -42 ||
      U(e, R, 27, -90, 90) ||
      U(e, -15, 28, -30, 30) ||
      U(e, 26, 122, -30, 58) ||
      U(e, 40, 132, -112, -34) ||
      U(e, 120, 180, -36, 14),
  );
  (f && r.add(f), t.add(tt()));
  let p = $({ x: 86, z: -68, w: 26, d: 16, wallH: 9.5, roofH: 4.4 });
  ((p.rotation.y = -Math.PI / 2),
    r.add(p),
    r.add(Qe({ x: 138, z: -8, s: 1, ry: -Math.PI / 2 })),
    r.add(Qe({ x: 128, z: 16, s: 0.78, ry: -Math.PI / 2 })));
  let m = Ee([
    { x: ve, z: ye, w: 27, d: 27, y: 0.05 },
    { x: 86, z: -68, w: 30, d: 19, y: 0.05 },
    { x: 138, z: -8, w: 12, d: 12, y: 0.05 },
    { x: 128, z: 16, w: 10, d: 10, y: 0.05 },
  ]);
  return (
    m && r.add(m),
    (t.userData.dufuJiangge = {
      district: `changsha:dufu-jiangge`,
      center: ee,
      radius: I,
      pavilion: {
        footprint: [21, 21],
        height: 20.9,
        levels: 2,
        roof: `重檐歇山（仿唐）`,
      },
      river: { width: B, bankX: ie, farX: ae, waterY: z, landShift: V },
      counts: { buildings: d.length, steles: 6, boats: 3, people: 0 },
    }),
    (t.userData.hidePod = !0),
    t
  );
}
var rt =
    `火宫殿.向群锅饺.双燕楼.杨裕兴.和记粉馆.德园包子.又一村.甘长顺.黄春和.李合盛.九如斋.三吉斋.同利长.老照璧.雷同茂.文记粉店.双燕馄饨.陈记糖画.刘记刮凉粉.湘春酒家.玉楼东.潇湘酒家.四怡堂.铁陀打铁.裕湘纱厂.裕源祥.楚源春.罗记甜酒.易记面馆.王记卤味`.split(
      `.`,
    ),
  it = [
    `臭豆腐`,
    `糖油粑粑`,
    `口味虾`,
    `刮凉粉`,
    `葱油粑粑`,
    `火宫殿`,
    `向群锅饺`,
    `双燕楼`,
    `杨裕兴`,
    `和记粉馆`,
    `德园包子`,
    `糖画`,
    `剁椒鱼头`,
    `甜酒冲蛋`,
    `米粉`,
    `卤味`,
  ];
function at({
  w: e = 7.6000000000000005,
  d: t = se,
  seed: n = 1,
  name: r = null,
  twoFloor: i = !0,
} = {}) {
  let a = new u();
  a.name = `pozi-shop`;
  let o = P(n * 7919 + 13),
    s = 0.4,
    c = 3.32,
    l = O(`plaster`, { color: 14273976, roughness: 0.92, repeat: 2 }),
    d = O(`brick`, { color: 9407878, roughness: 0.95, repeat: 2 }),
    f = O(`stone`, { color: 10722446, roughness: 0.95, repeat: 2 }),
    p = O(`wood`, { color: 8014384, roughness: 0.86, repeat: 1 }),
    m = 7041640;
  a.add(N(e + 0.24, s, t + 0.24, f, 0, s / 2, 0));
  let h = t - 1.2,
    g = -t / 2 + h / 2;
  (a.add(N(e - 0.16, c, h, l, 0, 2.06, g)),
    a.add(N(e, 1.15, 0.18, d, 0, 0.98, g + h / 2 + 0.03)),
    a.add(N(e + 0.02, 0.3, h + 0.06, f, 0, 0.55, g)),
    a.add(N(e + 0.04, 0.15, h + 0.1, p, 0, 1.7000000000000002, g)));
  for (let n of [-1, 1])
    (a.add(F(0.14, 0.16, c, p, n * (e / 2 - 0.32), 2.06, t / 2 - 0.28, 8)),
      a.add(
        N(
          0.34,
          0.14,
          0.34,
          f,
          n * (e / 2 - 0.32),
          0.47000000000000003,
          t / 2 - 0.28,
        ),
      ));
  a.add(N(1.2, 2.3, 0.1, M.woodDark, 0, 1.5499999999999998, g + h / 2 + 0.08));
  let _ = E({ w: 1.75, h: 1.35, cols: 4, rows: 2 });
  (_.position.set(-e * 0.25, 2.5, g + h / 2 + 0.17),
    a.add(_),
    a.add(N(0.1, 2.2, 0.12, p, e * 0.24, 1.5, g + h / 2 + 0.1)));
  let v = new u();
  (v.position.set(0, 3.67, t / 2 - 0.35),
    (v.rotation.x = 0.17),
    v.add(
      N(
        e + 1,
        0.15,
        1.75,
        O(`tile`, { color: m, roughness: 0.9, repeat: 2 }),
        0,
        0,
        0,
      ),
    ));
  let y = O(`tile`, { color: 9146759, roughness: 0.86, repeat: 1 });
  for (let t = 0; t < 7; t++)
    v.add(N(e + 1, 0.055, 0.07, y, 0, 0.09, -0.72 + t * 0.24));
  (v.add(N(e + 0.96, 0.14, 1.74, p, 0, -0.13, 0)),
    v.add(N(e + 1, 0.26, 0.14, p, 0, -0.2, 0.86)),
    a.add(v),
    a.add(N(e + 0.6, 0.42, 0.5, p, 0, 3.88, t / 2 - 1.31)),
    a.add(N(e + 0.2, 0.16, 0.24, p, 0, 3.7399999999999998, t / 2 - 0.62)),
    a.add(
      N(
        e + 1,
        0.15,
        0.1,
        O(`tile`, { color: 4146495, roughness: 0.9 }),
        0,
        3.4999999999999996,
        t / 2 + 0.5,
      ),
    ));
  for (let n of [-e * 0.3, 0, e * 0.3]) {
    let e = A({ width: 0.9, tiers: 2, mat: p });
    (e.position.set(n, 3.2199999999999998, t / 2 - 0.18), a.add(e));
  }
  (a.add(N(e * 0.5, 0.18, 0.5, f, 0, s * 0.5, t / 2 + 0.34)),
    a.add(N(e - 0.4, 2.62, h - 0.5, l, 0, 5.029999999999999, g - 0.15)),
    a.add(N(e - 0.2, 0.82, 0.14, p, 0, 4.17, g + (h - 0.5) / 2 + 0.05)));
  for (let t of [-1, 1])
    (a.add(
      N(
        1.3,
        0.95,
        0.07,
        M.winCream,
        t * e * 0.24,
        5.369999999999999,
        g + (h - 0.5) / 2 + 0.02,
      ),
    ),
      a.add(
        N(
          1.45,
          1.1,
          0.09,
          p,
          t * e * 0.24,
          5.369999999999999,
          g + (h - 0.5) / 2 - 0.04,
        ),
      ));
  let x = 6.34,
    S = b({
      w: e - 0.28,
      d: t - 0.7,
      h: 1.72,
      overhang: 0.06,
      color: m,
      curve: 0.2,
      rows: 5,
      cols: 8,
      topW: (e - 0.28) * 0.38,
      topD: 0,
      ridge: !0,
    });
  (S.position.set(0, x, -0.35),
    (S.name = `pozi-shop-roof`),
    (S.userData.benchmark = {
      roofY: x,
      span: e - 0.28 + 0.12,
      zOffset: -0.35,
    }),
    J(S, m, { repeat: 2.2 }),
    a.add(S));
  let C = 7.26 + (n % 3) * 0.14;
  for (let n of [-1, 1])
    (a.add(N(0.3, C, t - 0.2, d, n * (e / 2 + 0.02), C / 2, -0.1)),
      a.add(
        N(
          0.44,
          0.16,
          t,
          O(`tile`, { color: 4146495, roughness: 0.9 }),
          n * (e / 2 + 0.02),
          C + 0.08,
          -0.1,
        ),
      ),
      a.add(N(0.3, 0.62, t * 0.46, d, n * (e / 2 + 0.02), C + 0.39, -t * 0.16)),
      a.add(
        N(
          0.4,
          0.14,
          t * 0.5,
          O(`tile`, { color: 4146495, roughness: 0.9 }),
          n * (e / 2 + 0.02),
          C + 0.72,
          -t * 0.16,
        ),
      ));
  if (r) {
    let t = T({ text: r, w: Math.min(2.9, e * 0.46), h: 0.78 });
    (t.position.set(0, 3.0999999999999996, g + h / 2 + 0.3), a.add(t));
  }
  for (let n of [-1, 1])
    a.add(K({ x: n * e * 0.3, y: 3.17, z: t / 2 + 0.42, s: 0.9 + o() * 0.12 }));
  return a;
}
function ot() {
  let e = new u(),
    t = G(H * 2, 306, { color: 10196879, cell: 0.42, joint: 9341568, y: 0.06 });
  e.add(t);
  let n = O(`stone`, { color: 9341568, roughness: 0.95, repeat: 1 });
  for (let t = -150; t <= 150; t += 12)
    e.add(N(H * 2, 0.008, 0.06, n, 0, 0.062, t));
  let r = O(`stone`, { color: 9144190, roughness: 0.95, repeat: 4 });
  for (let t of [-1, 1])
    (e.add(N(0.34, 0.2, 306, r, t * 5.33, 0.1, 0)),
      e.add(
        N(
          0.4,
          0.06,
          306,
          O(`stone`, { color: 7301988, roughness: 0.95 }),
          t * 4.95,
          0.09,
          0,
        ),
      ));
  return e;
}
function st({
  ax: e,
  ay: t,
  az: n,
  bx: r,
  by: i,
  bz: a,
  sag: o = 0.5,
  r: s = 0.034,
  mat: c = M.metal,
  segs: l = 8,
} = {}) {
  let d = new u(),
    f = (s) =>
      new m(
        e + (r - e) * s,
        t + (i - t) * s - Math.sin(s * Math.PI) * o,
        n + (a - n) * s,
      ),
    p = f(0);
  for (let e = 1; e <= l; e++) {
    let t = f(e / l),
      n = p.clone().add(t).multiplyScalar(0.5),
      r = t.clone().sub(p),
      i = F(s, s, r.length(), c, n.x, n.y, n.z, 4);
    ((i.rotation.z = Math.atan2(-r.x, r.y)), d.add(i), (p = t));
  }
  return d;
}
function ct() {
  let e = new u(),
    t = 5.8,
    n = 5.4,
    r = 0.5;
  for (let i = 0; i < 12; i++) {
    let a = -138 + i * 25;
    e.add(st({ ax: -5.8, ay: n, az: a, bx: t, by: n, bz: a, sag: r }));
    for (let t = 0; t < 8; t++) {
      let i = (t + 0.5) / 8,
        o = -5.7 + 11.4 * i,
        s = n - Math.sin(i * Math.PI) * r;
      e.add(K({ x: o, y: s - 0.44, z: a, s: 0.9 }));
    }
    for (let n of [-1, 1])
      e.add(F(0.03, 0.03, 0.36, M.metal, n * t, 5.220000000000001, a, 4));
  }
  return e;
}
function lt({ x: t = 0, z: n = 0, ry: r = 0, seed: i = 1 } = {}) {
  let a = new u(),
    s = O(`brick`, {
      color: [7301730, 7828074][i % 2],
      roughness: 0.95,
      repeat: 1,
    });
  (a.add(N(0.92, 0.82, 0.72, s, 0, 0.41, 0)),
    a.add(N(1, 0.09, 0.8, M.stoneDark, 0, 0.86, 0)),
    a.add(F(0.3, 0.26, 0.15, M.metal, 0, 0.98, -0.06, 10)),
    a.add(F(0.24, 0.24, 0.1, M.woodDark, 0, 1.09, -0.06, 8)),
    a.add(
      F(
        0.21,
        0.21,
        0.34,
        O(`wood`, { color: 11569746, roughness: 0.9 }),
        0.28,
        1.14,
        0.16,
        8,
      ),
    ));
  let c = new e(new o(0.14, 0.34, 6), M.lantern);
  return (
    c.position.set(0, 0.14, 0.42),
    a.add(c),
    (a.rotation.y = r),
    a.position.set(t, 0, n),
    a
  );
}
function ut({ x: e = 0, z: t = 0 } = {}) {
  let n = new u(),
    r = O(`wood`, { color: 10235688, roughness: 0.8, repeat: 1 }),
    i = O(`wood`, { color: 8201245, roughness: 0.82, repeat: 1 }),
    a = O(`stone`, { color: 11774360, roughness: 0.95, repeat: 3 }),
    o = O(`wood`, { color: 4025178, roughness: 0.8, repeat: 1 });
  n.add(N(16.2, 0.35, 4.4, a, 0, 0.175, 0));
  for (let e of [-7.2, -2.6, 2.6, 7.2])
    (n.add(F(0.27, 0.31, 6.4, r, e, 3.5500000000000003, 0, 10)),
      n.add(N(0.78, 0.22, 0.78, a, e, 0.46, 0)));
  (n.add(N(15, 0.55, 0.72, i, 0, 5.55, 0)),
    n.add(N(15.4, 0.3, 0.92, i, 0, 5.96, 0)));
  for (let e of [-4.9, 4.9]) n.add(N(0.6, 0.42, 0.5, i, e, 5.2, 0));
  for (let e of [-6.2, -2.4, 2.4, 6.2]) {
    let t = A({ width: 3.1, tiers: 2, mat: o });
    (t.position.set(e, 6.1, 0), n.add(t));
  }
  let s = b({
    w: 16.8,
    d: 3.4,
    h: 2.3,
    overhang: 1.25,
    color: 5528147,
    topW: 7.6,
    topD: 0,
    curve: 0.4,
    rows: 4,
    cols: 7,
  });
  ((s.position.y = 7.2), n.add(s));
  let c = T({ text: `火宫殿`, w: 4.2, h: 1.25 });
  (c.position.set(0, 4.35, 0.42), n.add(c));
  for (let [e, t] of [
    [-4.9, 3.6],
    [0, 4.6],
    [4.9, 3.6],
  ]) {
    n.add(N(t, 4, 0.16, i, e, 2.35, 0.2));
    for (let r = 0; r < 3; r++)
      n.add(N(t * 0.18, 0.12, 0.2, M.gold, e + (r - 1) * t * 0.28, 3.4, 0.3));
  }
  for (let e of [-7.2, 7.2]) n.add(F(0.42, 0.42, 0.3, a, e, 0.62, 1.5, 10));
  n.add(
    k({ w: 5.2, steps: 3, rise: 0.12, tread: 0.32, mat: a })
      .rotateY(Math.PI)
      .translateZ(3.16),
  );
  for (let e of [-6.4, -1.8, 1.8, 6.4]) n.add(K({ x: e, y: 5, z: 0.9, s: 1 }));
  return ((n.rotation.y = Math.PI / 2), n.position.set(e, 0, t), n);
}
function dt({ x: e = 0, z: t = 0 } = {}) {
  let n = new u(),
    r = 8.6,
    i = 0.9,
    a = 4.6,
    o = O(`stone`, { color: 11774360, roughness: 0.95, repeat: 3 }),
    s = O(`wood`, { color: 10235688, roughness: 0.8, repeat: 1 }),
    c = O(`plaster`, { color: 14208184, roughness: 0.9, repeat: 2 }),
    l = O(`wood`, { color: 4025178, roughness: 0.8, repeat: 1 });
  (n.add(N(14.6, i, 11, o, 0, i / 2, 0)),
    n.add(
      k({ w: 3.4, steps: 5, rise: i / 5, tread: 0.3, mat: o })
        .rotateY(Math.PI)
        .translateZ(7),
    ));
  for (let e of [-5.2, -2, 2, 5.2])
    n.add(F(0.24, 0.27, a, s, e, 3.1999999999999997, r / 2 - 0.6, 10));
  (n.add(N(10.8, a, 6.8, c, 0, 3.1999999999999997, -0.6)),
    n.add(N(2.2, 2.9, 0.16, M.woodDark, 0, 2.35, r / 2 - 1.42)));
  for (let e of [-3.4, 3.4]) {
    let t = E({ w: 1.7, h: 1.5, cols: 4, rows: 2 });
    (t.position.set(e, 3.1999999999999997, r / 2 - 1.42), n.add(t));
  }
  for (let e of [-4.8, -2.4, 0, 2.4, 4.8]) {
    let t = A({ width: 2.6, tiers: 2, mat: l });
    (t.position.set(e, 5.5, r / 2 - 0.7), n.add(t));
  }
  let d = b({
    w: 14.6,
    d: 10.8,
    h: 3,
    overhang: 1.35,
    color: 5528147,
    topW: 7.4,
    topD: 0,
    curve: 0.4,
    rows: 6,
    cols: 8,
  });
  (d.position.set(0, 6.55, 0), n.add(d));
  let f = T({ text: `火神庙`, w: 2.5, h: 0.85 });
  (f.position.set(0, 5.05, r / 2 - 1.3), n.add(f));
  for (let e of [-3, 3]) n.add(K({ x: e, y: 4.8, z: r / 2 - 0.2, s: 0.95 }));
  return ((n.rotation.y = Math.PI / 2), n.position.set(e, 0, t), n);
}
function $({
  x: e = 0,
  z: t = 0,
  w: n = 34,
  d: r = 18,
  wallH: i = 12.5,
  roofH: a = 5.4,
} = {}) {
  let o = new u();
  o.name = `pozi-endcap-hall`;
  let s = 5528147,
    c = O(`stone`, { color: 11774360, roughness: 0.95, repeat: 3 }),
    l = O(`brick`, { color: 9404266, roughness: 0.95, repeat: 2 }),
    d = O(`plaster`, { color: 14208184, roughness: 0.9, repeat: 2 }),
    f = O(`wood`, { color: 10235688, roughness: 0.8, repeat: 1 }),
    p = O(`wood`, { color: 8201245, roughness: 0.82, repeat: 1 }),
    m = O(`wood`, { color: 4025178, roughness: 0.8, repeat: 1 }),
    h = i;
  (o.add(N(n + 2.6, 1, r + 2.6, c, 0, 1 / 2, 0)),
    o.add(N(n + 0.5, 1.2, r + 0.5, l, 0, 1.6, 0)),
    o.add(N(n, i, r, d, 0, 1 + i / 2, -0.3)));
  let g = O(`wood`, { color: 7159848, roughness: 0.86, repeat: 1 }),
    _ = (e, t, n, r, i = 1.5, a = 1.9) => {
      let s = new u();
      (s.add(N(i + 0.26, a + 0.26, 0.1, g, 0, 0, 0.02)),
        s.add(N(i, a, 0.09, M.winCream, 0, 0, 0.07)),
        s.add(N(0.07, a, 0.1, g, 0, 0, 0.1)),
        s.add(N(i, 0.07, 0.1, g, 0, 0, 0.1)),
        s.add(N(i + 0.4, 0.16, 0.22, g, 0, -a / 2 - 0.2, 0.06)),
        s.position.set(e, t, n),
        (s.rotation.y = r),
        (s.name = `endcap-window`),
        (o.userData.windows = (o.userData.windows || 0) + 1),
        o.add(s));
    },
    v = [3.9, 7.5].filter((e) => e < 1 + i - 1.5),
    y = Math.max(2, Math.floor(n / 5.2)),
    x = Math.max(2, Math.floor(r / 4.4));
  for (let e of v) {
    for (let t = 0; t < y; t++) {
      let i = -n / 2 + (n / y) * (t + 0.5);
      (_(i, e, -0.3 - r / 2 - 0.04, Math.PI), _(i, e, -0.3 + r / 2 + 0.04, 0));
    }
    for (let t = 0; t < x; t++) {
      let i = -0.3 - r / 2 + (r / x) * (t + 0.5);
      (_(-n / 2 - 0.04, e, i, -Math.PI / 2),
        _(n / 2 + 0.04, e, i, Math.PI / 2));
    }
  }
  o.add(N(n + 0.14, 0.34, r + 0.14, l, 0, 7.2, -0.3));
  let S = [-n / 2 + 1.1, -n / 6, n / 6, n / 2 - 1.1];
  for (let e of S)
    for (let t of [r / 2 + 1.05, r / 2 - 0.55])
      (o.add(F(0.3, 0.34, h, f, e, 1 + h / 2, t, 10)),
        o.add(N(0.86, 0.2, 0.86, c, e, 1.1, t)));
  (o.add(N(n + 1.4, 0.6, 1.1, p, 0, 1 + h - 0.3, r / 2 + 0.6)),
    o.add(N(n + 1.7, 0.32, 1.3, p, 0, 1 + h + 0.08, r / 2 + 0.6)));
  for (let e of [-n / 2 + 2, -n / 6, 0, n / 6, n / 2 - 2]) {
    let t = A({ width: 2.8, tiers: 2, mat: m });
    (t.position.set(e, 1 + h + 0.26, r / 2 + 0.6), o.add(t));
  }
  let C = b({
    w: n + 3,
    d: r + 3,
    h: a,
    overhang: 1.6,
    color: s,
    topW: (n + 3) * 0.56,
    topD: 0,
    curve: 0.42,
    rows: 6,
    cols: 9,
    ridge: !0,
  });
  return (
    C.position.set(0, 1 + h + 0.42, 0),
    J(C, s, { repeat: 3 }),
    o.add(C),
    o.position.set(e, 0, t),
    o
  );
}
function ft({ x: e = 0, z: t = 0 } = {}) {
  let n = new u(),
    r = 9.2,
    i = 6.6,
    a = 1.25,
    o = O(`stone`, { color: 11576981, roughness: 0.95, repeat: 3 }),
    s = O(`wood`, { color: 10235688, roughness: 0.8, repeat: 1 }),
    c = O(`wood`, { color: 7159848, roughness: 0.86, repeat: 1 }),
    l = O(`wood`, { color: 4025178, roughness: 0.8, repeat: 1 });
  (n.add(N(10.6, a, 7.8, o, 0, a / 2, 0)),
    n.add(N(r, 0.14, i, c, 0, 1.32, 0)),
    n.add(
      k({ w: 2.6, steps: 4, rise: a / 4, tread: 0.3, mat: o })
        .rotateY(Math.PI)
        .translateZ(5.3),
    ));
  for (let e of [-4.1, 0, r / 2 - 0.5])
    n.add(F(0.22, 0.25, 4, s, e, 3.25, i / 2 - 0.5, 10));
  n.add(
    N(
      9.799999999999999,
      4,
      0.4,
      O(`brick`, { color: 9407878, roughness: 0.95, repeat: 2 }),
      0,
      3.25,
      -6.6 / 2 + 0.2,
    ),
  );
  for (let e of [-1, 1])
    n.add(
      N(
        0.4,
        4,
        5.6,
        O(`brick`, { color: 9868172, roughness: 0.95, repeat: 2 }),
        (r / 2) * e,
        3.25,
        -0.45,
      ),
    );
  (n.add(N(10, 0.42, 0.5, s, 0, 5.05, i / 2 - 0.5)),
    n.add(N(10.2, 0.26, 0.7, s, 0, 5.31, i / 2 - 0.5)));
  for (let e of [-3, 0, 3]) {
    let t = A({ width: 2.4, tiers: 2, mat: l });
    (t.position.set(e, 5.45, i / 2 - 0.5), n.add(t));
  }
  let d = b({
    w: 11.6,
    d: 8.6,
    h: 2.5,
    overhang: 1.2,
    color: 5528147,
    topW: 5.6,
    topD: 0,
    curve: 0.42,
    rows: 5,
    cols: 8,
  });
  (d.position.set(0, 6.4, 0), n.add(d));
  let f = T({ text: `古戏台`, w: 2.3, h: 0.8 });
  (f.position.set(0, 4.3, i / 2 - 0.18), n.add(f));
  for (let e of [-2.6, 2.6]) n.add(K({ x: e, y: 4.5, z: 3.55, s: 0.9 }));
  return ((n.rotation.y = -Math.PI / 2), n.position.set(e, 0, t), n);
}
function pt({ x: e = 0, z: t = 0 } = {}) {
  let n = new u(),
    r = O(`stone`, {
      color: 7037525,
      roughness: 0.7,
      metalness: 0.25,
      repeat: 1,
    });
  (n.add(
    N(
      1.5,
      0.4,
      1.5,
      O(`stone`, { color: 11051156, roughness: 0.95 }),
      0,
      0.2,
      0,
    ),
  ),
    n.add(
      N(
        1.1,
        0.7,
        1.1,
        O(`stone`, { color: 11051156, roughness: 0.95 }),
        0,
        0.75,
        0,
      ),
    ),
    n.add(F(0.52, 0.44, 0.6, r, 0, 1.4, 0, 10)),
    n.add(F(0.56, 0.56, 0.1, r, 0, 1.74, 0, 10)));
  for (let e of [-1, 1]) n.add(N(0.1, 0.42, 0.16, r, e * 0.6, 1.66, 0));
  return (n.add(j(0.16, r, 0, 1.92, 0, 7)), n.position.set(e, 0, t), n);
}
function mt() {
  let e = new u(),
    t = O(`stone`, { color: 11051156, roughness: 0.95, repeat: 4 }),
    n = G(33, 45, { color: 11577498, cell: 0.5, joint: 9406328, y: 0.1 });
  (n.position.set(-23.2, 0.1, 42), e.add(n));
  for (let t of [
    [
      [-6.6, 19.5],
      [-6.6, 33.5],
    ],
    [
      [-6.6, 48.5],
      [-6.6, 66.5],
    ],
    [
      [-40.5, 19.5],
      [-40.5, 66.5],
    ],
    [
      [-40.5, 66.5],
      [-6.6, 66.5],
    ],
    [
      [-40.5, 19.5],
      [-6.6, 19.5],
    ],
  ])
    e.add(w({ pts: t, h: 3.4, thick: 0.6 }));
  for (let [n, r] of [
    [-6.6, 19.5],
    [-6.6, 66.5],
    [-40.5, 66.5],
    [-40.5, 19.5],
  ])
    e.add(N(1, 3.9, 1, t, n, 1.95, r));
  (e.add(ut({ x: -6.6, z: 41 })),
    e.add(Q({ x: -4.4, z: 33.2, ry: Math.PI / 2 })),
    e.add(Q({ x: -4.4, z: 48.8, ry: Math.PI / 2 })),
    e.add(dt({ x: -30, z: 41 })),
    e.add(ft({ x: -14.5, z: 41 })),
    e.add(pt({ x: -22.5, z: 41 })));
  for (let [t, n] of [[28, 54]]) {
    let r = t - 5,
      i = n + 5;
    e.add(
      st({ ax: -22.5, ay: 4.6, az: r, bx: -22.5, by: 4.6, bz: i, sag: 0.45 }),
    );
    for (let t = 0; t < 7; t++) {
      let n = (t + 0.5) / 7;
      e.add(
        K({
          x: -22.5,
          y: 4.6 - Math.sin(n * Math.PI) * 0.45 - 0.42,
          z: r + n * (i - r),
          s: 0.9,
        }),
      );
    }
  }
  (e.add(C({ x: -35.5, z: 24.5, h: 9, s: 1.2, seed: 21 })),
    e.add(C({ x: -36, z: 58, h: 8.4, s: 1.15, seed: 22 })),
    e.add(C({ x: -10.5, z: 56, h: 7.6, s: 1, seed: 23 })));
  for (let t of [26, 56]) e.add(q({ x: -21, z: t, ry: 0 }));
  return e;
}
function ht(e) {
  let t = new u();
  t.name = `changsha-pozi-street`;
  let n = le(e, te);
  for (let e of [-1, 1]) {
    let n = G(229.5, 470, {
      color: 10196879,
      cell: 0.42,
      joint: 9341568,
      y: 0,
    });
    ((n.position.x = e * 120.25),
      (n.name = e < 0 ? `pozi-ground-west` : `pozi-ground-east`),
      t.add(n));
  }
  t.add(ot());
  let r = P(20261124),
    i = (e, t = 13) => Math.abs(e - -73.9) < t || Math.abs(e - -226.1) < t,
    a = 0,
    o = 0;
  for (let e of [-1, 1]) {
    let n = e < 0 ? Math.PI / 2 : -Math.PI / 2,
      i = e * 9.7;
    for (let s = 0; s < 39; s++) {
      let c = -152 + (s + 0.5) * ce;
      if (e < 0 && c > 19 && c < 67) continue;
      let l = Math.floor(r() * 9999),
        u = r() < 0.14 ? rt[Math.floor(r() * rt.length)] : null,
        d = at({
          w: 7 + r() * 0.2,
          d: se - r() * 0.9,
          seed: l,
          name: u,
          twoFloor: r() < 0.72,
        });
      if (
        ((d.rotation.y = n),
        d.position.set(i, 0, c),
        t.add(d),
        (a += 1),
        r() < 0.86)
      ) {
        let n = r() < 0.22 ? it[Math.floor(r() * it.length)] : null;
        (t.add(
          fe({
            x: e * 4.3,
            z: c + (r() < 0.5 ? -1.5 : 1.5),
            dir: e < 0 ? 1 : -1,
            y: 3.58,
            w: 0.86,
            h: 1.3,
            color: [M.woodRed, M.terracotta, M.plasterWarm][
              Math.floor(r() * 3)
            ],
            text: n,
          }),
        ),
          (o += 1));
      }
    }
  }
  (t.add(mt()), t.add(ct()));
  let s = ut({ x: 0, z: -153.5 });
  ((s.rotation.y = 0), s.scale.setScalar(1.18), t.add(s));
  let c = dt({ x: -14.5, z: -165 });
  ((c.rotation.y = 0), t.add(c));
  let l = ft({ x: 14.5, z: -164 });
  ((l.rotation.y = 0),
    t.add(l),
    t.add($({ x: 0, z: -238, w: 34, d: 18, wallH: 12.5, roofH: 5.4 })),
    t.add($({ x: -27, z: -186, w: 14, d: 10, wallH: 8.2, roofH: 3.4 })),
    t.add($({ x: 27, z: -186, w: 14, d: 10, wallH: 8.2, roofH: 3.4 })));
  let d = P(818),
    f = O(`stone`, { color: 9341052, roughness: 0.95, repeat: 1 }),
    p = [];
  for (let e = 0; e < 7; e++) {
    let n = e % 2 == 0 ? -1 : 1,
      r = -140 + e * 28 + (d() - 0.5) * 7;
    p.push(r);
    let i = 7 + d() * 1.9;
    (t.add(N(1.4, 0.18, 1.4, f, n * 4.6, 0.09, r)),
      t.add(C({ x: n * 4.6, z: r, h: i, s: 0.7 + d() * 0.12, seed: e + 40 })));
  }
  for (let e = 0; e < 3; e++) {
    let n = e % 2 == 0 ? -1 : 1,
      r = -168 - e * 15;
    (t.add(N(1.4, 0.18, 1.4, f, n * 4.6, 0.09, r)),
      t.add(C({ x: n * 4.6, z: r, h: 7.4 + e * 0.5, s: 0.74, seed: 60 + e })));
  }
  let m = P(5150),
    h = 0;
  for (let e = 0; e < 24; e++) {
    let n = e % 2 == 0 ? -1 : 1,
      r = -142 + e * 12.2 + (m() - 0.5) * 2.4;
    if ((p.some((e) => Math.abs(e - r) < 4.6) && (r += 3.1), i(r, 16)))
      continue;
    let a = n * (3.85 + m() * 0.28),
      o = n < 0 ? -Math.PI / 2 : Math.PI / 2,
      s = S({ x: a, z: r, ry: o, seed: e });
    ((s.name = `pozi-stall`),
      t.add(s),
      t.add(lt({ x: a, z: r + 1.62, ry: o, seed: e })),
      (h += 1));
  }
  let g = 0;
  for (let e = 0; e < 12; e++) {
    let n = e % 2 == 0 ? -1 : 1,
      r = -130 + e * 24.5;
    i(r, 10) || (t.add(Ye({ x: n * 5.15, z: r, h: 3.9 })), (g += 1));
  }
  (t.add(Q({ x: -3.4, z: -149, ry: 0 })), t.add(Q({ x: 3.4, z: -149, ry: 0 })));
  let _ = Ee([
    { x: -9.7, z: 0, w: 9, d: 306, y: 0.04 },
    { x: 9.7, z: 0, w: 9, d: 306, y: 0.04 },
    { x: 0, z: -238, w: 36, d: 20, y: 0.04 },
    { x: -27, z: -186, w: 16, d: 12, y: 0.04 },
    { x: 27, z: -186, w: 16, d: 12, y: 0.04 },
  ]);
  _ && t.add(_);
  let b = y(n, { radiusMeters: L, y: 0.03 });
  t.add(b.group);
  let x = b.buildings.filter((e) => {
    if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
    let t = ue(e.poly);
    return !(
      Math.hypot(e.cx || 0, e.cz || 0) > L ||
      U(t, -15.5, 15.5, -158, 158) ||
      U(t, -41.5, -6, 19, 67) ||
      U(t, -45, 45, -252, -150)
    );
  });
  return (
    x.length &&
      t.add(v(x, { style: `ancient`, detail: `near`, heightScale: 0.9 })),
    (t.userData.poziStreet = {
      district: `changsha:pozi-street`,
      center: te,
      radius: L,
      street: { length: 300, width: H * 2, paving: `麻石 0.42m 见方` },
      shops: a,
      huogongdian: {
        gateWidth: 15,
        gateColumnH: 6.4,
        temple: [12, 8.6],
        stageBaseH: 1.25,
      },
      counts: {
        buildings: x.length,
        shops: a,
        stalls: h,
        lanternStrings: 12,
        banners: o,
        people: 0,
        trees: p.length + 3,
        endcapWindows: (() => {
          let e = 0;
          return (
            t.traverse((t) => {
              t.name === `endcap-window` && e++;
            }),
            e
          );
        })(),
      },
    }),
    t
  );
}
var gt = { buildDufuJiangge: nt, buildPoziStreet: ht };
export { nt as buildDufuJiangge, ht as buildPoziStreet, gt as default };

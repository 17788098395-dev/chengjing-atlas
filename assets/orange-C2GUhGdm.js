import {
  I as e,
  Y as t,
  k as n,
  tt as r,
  y as i,
} from "./three-vendor-DY0bgGWj.js";
import {
  S as a,
  _ as o,
  a as s,
  b as c,
  c as l,
  d as u,
  f as d,
  g as f,
  h as p,
  i as m,
  l as h,
  m as g,
  n as _,
  o as v,
  p as y,
  r as b,
  s as x,
  u as S,
  v as C,
  x as w,
  y as ee,
} from "./index-B4hg1884.js";
import { t as te } from "./mao-statue-CH7LMH1n.js";
var T = {
    x: 0,
    y: 4,
    z: 0,
    radius: 62,
    yaw: 0.6,
    pitch: 0.33,
    dist: 188,
    hidePod: !0,
    nearLight: {
      key: 3.1,
      hemi: 0.55,
      amb: 0.2,
      fill: 0.35,
      fillColor: 10467024,
    },
  },
  E = Math.PI * 2;
function D(e, t, n, r, i, a, o, s, c) {
  let l = r - t,
    u = i - n;
  return b(
    e,
    Math.hypot(l, u) || 0.01,
    a,
    o,
    s,
    (t + r) / 2,
    c,
    (n + i) / 2,
    -Math.atan2(u, l),
  );
}
function O(e, t, n, r, i, a = 24) {
  let o = [];
  for (let s = 0; s <= a; s++) {
    let c = r + ((i - r) * s) / a;
    o.push({ x: e + Math.cos(c) * n, z: t + Math.sin(c) * n });
  }
  return o;
}
function k(n, r, i, a, o = 0, s = 0, c = 0.03, l = 1) {
  let u = new e(new t(r, i, 64), x(a, { opacity: l }));
  return (
    (u.rotation.x = -Math.PI / 2),
    u.position.set(o, c, s),
    (u.renderOrder = 2),
    n.add(u),
    u
  );
}
function A(e, t, n, r, i, a, o, s, c = 0.06) {
  let u = (i + a) / 2;
  return l(e, a - i, o, s, t + Math.cos(r) * u, n + Math.sin(r) * u, c, -r);
}
function j(e, t, r, i = 1) {
  let a = new n();
  return (
    a.position.set(t, 0, r),
    s(a, 0.34 * i, 0.44 * i, 0.22 * i, u(_.stoneDark), 0, 0.11 * i, 0, 6),
    s(a, 0.11 * i, 0.17 * i, 1.05 * i, u(_.stone), 0, 0.74 * i, 0, 6),
    b(a, 0.7 * i, 0.12 * i, 0.7 * i, u(_.stone), 0, 1.34 * i, 0),
    b(
      a,
      0.5 * i,
      0.42 * i,
      0.5 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.3 }),
      0,
      1.62 * i,
      0,
    ),
    m(a, 0.55 * i, 0.3 * i, u(_.stoneDark), 0, 1.98 * i, 0, 4),
    c(a, 0.09 * i, u(_.gold), 0, 2.18 * i, 0, 6),
    e.add(a),
    a
  );
}
function M(e, t, r, i = 1) {
  let a = new n();
  return (
    a.position.set(t, 0, r),
    s(a, 0.07 * i, 0.12 * i, 2.6 * i, u(_.stoneDark), 0, 1.3 * i, 0, 6),
    c(
      a,
      0.27 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.55 }),
      0,
      2.76 * i,
      0,
      8,
    ),
    m(a, 0.2 * i, 0.18 * i, u(_.stoneDark), 0, 3 * i, 0, 6),
    e.add(a),
    a
  );
}
function ne(e, t, r, i = 0) {
  let a = new n();
  (a.position.set(t, 0, r),
    (a.rotation.y = i),
    b(a, 3.4, 0.16, 0.78, u(_.woodLight), 0, 0.55, 0),
    b(a, 3.4, 0.5, 0.14, u(_.wood), 0, 0.95, -0.4));
  for (let e of [-1.3, 1.3]) b(a, 0.14, 0.55, 0.7, u(_.woodDark), e, 0.28, 0);
  return (e.add(a), a);
}
function N(e, t, n = 0.95) {
  let r = [];
  for (let e = 0; e < t.length - 1; e++) {
    let n = t[e],
      i = t[e + 1],
      a = Math.hypot(i.x - n.x, i.z - n.z),
      o = Math.max(1, Math.round(a / 1.6));
    for (let e = 0; e < o; e++)
      r.push({
        x: n.x + ((i.x - n.x) * e) / o,
        z: n.z + ((i.z - n.z) * e) / o,
      });
  }
  r.push(t[t.length - 1]);
  let i = u(10848845),
    a = u(12887912);
  for (let t of r)
    (s(e, 0.055, 0.08, n, i, t.x, n / 2, t.z, 5),
      c(e, 0.075, i, t.x, n + 0.03, t.z, 5));
  for (let t = 0; t < r.length - 1; t++) {
    let i = r[t],
      o = r[t + 1];
    (D(e, i.x, i.z, o.x, o.z, 0.055, 0.055, a, n * 0.72),
      D(e, i.x, i.z, o.x, o.z, 0.05, 0.05, a, n * 0.38));
  }
  return r.length;
}
function P(e, t, r, i = 0, a = 1) {
  let o = new n();
  (o.position.set(t, 0.12, r),
    (o.rotation.y = i),
    o.scale.setScalar(a),
    c(o, 1, u(_.wood), 0, 0.22, 0, 14).scale.set(2.6, 0.32, 0.72),
    b(o, 4, 0.1, 0.95, u(_.woodLight), 0, 0.48, 0),
    b(o, 1.55, 0.62, 0.8, u(_.plasterWarm), -0.35, 0.86, 0),
    b(
      o,
      1.6,
      0.24,
      0.84,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.25 }),
      -0.35,
      0.98,
      0,
    ),
    b(o, 1.85, 0.1, 0.98, u(_.roofRed), -0.35, 1.26, 0),
    s(o, 0.025, 0.025, 1.1, u(_.woodDark), 1.5, 1.05, 0, 4),
    b(o, 0.45, 0.24, 0.025, u(_.red), 1.72, 1.48, 0));
  let l = m(o, 0.38, 0.8, u(_.woodDark), 2.55, 0.3, 0, 5);
  return ((l.rotation.z = -Math.PI / 2), e.add(o), o);
}
function re(e, t, r, i = 1) {
  let a = new n();
  a.position.set(t, 0, r);
  let o = u(_.stone),
    l = u(_.stoneDark),
    d = u(_.redDeep),
    f = u(_.gold),
    h = u(13081151, { flat: !0 }),
    g = u(11106095, { flat: !0 });
  (s(a, 5.4 * i, 5.9 * i, 0.42 * i, l, 0, 0.21 * i, 0, 8),
    s(a, 4.7 * i, 5.1 * i, 0.3 * i, o, 0, 0.57 * i, 0, 8));
  for (let e = 0; e < 3; e++)
    b(
      a,
      2.6 * i,
      0.16 * i,
      0.6 * i,
      o,
      0,
      (0.5 - 0.16 * e) * i,
      (4.8 + e * 0.55) * i,
    );
  for (let [e, t] of [
    [-3, -3],
    [3, -3],
    [-3, 3],
    [3, 3],
    [0, -3.15],
    [0, 3.15],
    [-3.15, 0],
    [3.15, 0],
  ])
    (s(a, 0.17 * i, 0.22 * i, 3.25 * i, d, e * i, 2.36 * i, t * i, 8),
      s(a, 0.3 * i, 0.34 * i, 0.18 * i, l, e * i, 0.81 * i, t * i, 8));
  (b(a, 6.8 * i, 0.28 * i, 0.28 * i, d, 0, 3.94 * i, 3.05 * i),
    b(a, 6.8 * i, 0.28 * i, 0.28 * i, d, 0, 3.94 * i, -3.05 * i),
    b(a, 0.28 * i, 0.28 * i, 6.8 * i, d, 3.05 * i, 3.94 * i, 0),
    b(a, 0.28 * i, 0.28 * i, 6.8 * i, d, -3.05 * i, 3.94 * i, 0));
  let v = s(a, 3.9 * i, 6.7 * i, 0.85 * i, h, 0, 4.52 * i, 0, 4);
  v.rotation.y = Math.PI / 4;
  let y = s(a, 3.4 * i, 5 * i, 0.55 * i, g, 0, 5.18 * i, 0, 4);
  y.rotation.y = Math.PI / 4;
  for (let [e, t] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    let n = m(a, 0.22 * i, 0.8 * i, f, e * 4.7 * i, 4.25 * i, t * 4.7 * i, 5);
    ((n.rotation.z = -e * 0.8), (n.rotation.x = t * 0.8));
  }
  (b(a, 3 * i, 1.25 * i, 3 * i, u(_.plasterWarm), 0, 5.95 * i, 0),
    b(
      a,
      3.06 * i,
      0.5 * i,
      0.08 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.25 }),
      0,
      6.08 * i,
      1.52 * i,
    ),
    b(
      a,
      3.06 * i,
      0.5 * i,
      0.08 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.25 }),
      0,
      6.08 * i,
      -1.52 * i,
    ),
    b(
      a,
      0.08 * i,
      0.5 * i,
      3.06 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.25 }),
      1.52 * i,
      6.08 * i,
      0,
    ),
    b(
      a,
      0.08 * i,
      0.5 * i,
      3.06 * i,
      u(_.window, { emissive: _.window, emissiveIntensity: 0.25 }),
      -1.52 * i,
      6.08 * i,
      0,
    ));
  for (let [e, t] of [
    [1.55, 1.55],
    [-1.55, 1.55],
    [1.55, -1.55],
    [-1.55, -1.55],
  ])
    s(a, 0.11 * i, 0.13 * i, 1.5 * i, d, e * i, 5.9 * i, t * i, 6);
  let x = m(a, 3.3 * i, 2.2 * i, h, 0, 7.35 * i, 0, 4);
  x.rotation.y = Math.PI / 4;
  let S = m(a, 0.34 * i, 0.55 * i, g, 0, 8.55 * i, 0, 4);
  ((S.rotation.y = Math.PI / 4),
    c(a, 0.25 * i, f, 0, 8.95 * i, 0, 8),
    m(a, 0.1 * i, 0.45 * i, f, 0, 9.3 * i, 0, 5));
  let C = p(`望江亭`, {
    w: 1.9 * i,
    h: 0.62 * i,
    bg: `#3a261a`,
    fg: `#ffe9b8`,
    size: 0.55,
  });
  (C.position.set(0, 3.62 * i, 3.2 * i), a.add(C));
  for (let e of [-2.9, 2.9])
    (c(
      a,
      0.2 * i,
      u(_.lantern, { emissive: _.lantern, emissiveIntensity: 0.5 }),
      e * i,
      4.2 * i,
      2.7 * i,
      7,
    ),
      b(
        a,
        0.04 * i,
        0.25 * i,
        0.04 * i,
        u(_.woodDark),
        e * i,
        4.5 * i,
        2.7 * i,
      ));
  for (let e of [-1, 1])
    (b(a, 5.2 * i, 0.12 * i, 0.16 * i, u(_.wood), 0, 1.05 * i, e * 3.4 * i),
      b(a, 0.16 * i, 0.12 * i, 5.2 * i, u(_.wood), e * 3.4 * i, 1.05 * i, 0));
  return (e.add(a), a);
}
function ie(e, t = 0, n = 45.5) {
  (s(e, 10.8, 11.4, 0.45, u(_.stoneDark), t, 0.225, n, 48),
    s(e, 9.2, 9.7, 0.45, u(_.stoneWarm), t, 0.675, n, 48),
    s(e, 7.8, 8.2, 0.42, u(_.stone), t, 1.11, n, 48),
    v(e, 7.8, 15327176, t, n, 1.325),
    k(e, 3.05, 3.3, 8351317, t, n, 1.335),
    k(e, 6.55, 6.95, 12102029, t, n, 1.335),
    v(e, 3.05, 14602417, t, n, 1.34));
  for (let r = 0; r < 8; r++)
    A(e, t, n, (r / 8) * E + Math.PI / 8, 3.3, 6.55, 0.16, 10193258, 1.341);
  v(e, 0.7, 9074263, t, n, 1.345);
  let r = [];
  for (let i = 0; i < 24; i++) {
    let a = (i / 24) * E;
    if (Math.abs(a - Math.PI / 2) < 0.2) continue;
    let o = t + Math.cos(a) * 8.35,
      l = n + Math.sin(a) * 8.35;
    (s(e, 0.1, 0.14, 0.88, u(_.stone), o, 1.34, l, 6),
      c(e, 0.13, u(_.gold), o, 1.82, l, 6),
      r.push([o, l]));
  }
  for (let t = 0; t < r.length - 1; t++) {
    let n = r[t],
      i = r[t + 1];
    Math.hypot(n[0] - i[0], n[1] - i[1]) < 2.4 &&
      D(e, n[0], n[1], i[0], i[1], 0.08, 0.12, u(_.stoneDark), 1.66);
  }
  for (let r = 0; r < 4; r++)
    b(
      e,
      13.4 - r * 0.5,
      0.28,
      0.95,
      u(_.stone),
      t,
      0.98 - r * 0.28,
      n + 7.9 + r * 0.8,
    );
  for (let r of [-1, 1])
    (c(e, 0.34, u(_.stone), t + r * 6.9, 1.15, n + 7.6, 8),
      s(e, 0.18, 0.22, 0.7, u(_.stone), t + r * 6.9, 0.78, n + 7.6, 6));
  b(e, 1.8, 2.5, 0.5, u(_.stone), t + 5.6, 1.25, n - 2.9);
  let i = p(`问天台`, {
    w: 1.5,
    h: 0.55,
    bg: `#5a3423`,
    fg: `#ffe9b8`,
    size: 0.5,
  });
  return (
    i.position.set(t + 5.6, 1.6, n - 2.62),
    e.add(i),
    (i.rotation.y = 0.12),
    j(e, t - 6.4, n - 2.4, 0.9),
    j(e, t + 6.4, n - 2.4, 0.9),
    r.length
  );
}
function ae(e, t, n, r) {
  for (let i = 0; i < n.length - 1; i++) {
    let a = n[i],
      o = n[i + 1],
      s = o.x - a.x,
      c = o.z - a.z,
      l = Math.max(
        0,
        Math.min(1, ((e - a.x) * s + (t - a.z) * c) / (s * s + c * c || 1)),
      );
    if (Math.hypot(e - (a.x + s * l), t - (a.z + c * l)) < r) return !0;
  }
  return !1;
}
async function F() {
  let t = new n();
  t.add(C({ radius: 57, depth: 9, top: `grass`, waterRing: 7 }));
  for (let [n, i, a, o] of [
    [-31, -12, 13, 0.14],
    [29, -20, 15, 0.13],
    [-42, 21, 8, 0.16],
    [34, 26, 10, 0.1],
    [0, -49, 9, 0.1],
  ]) {
    let s = new e(new r(a, 18, 10), u(_.grass, { unique: !1 }));
    ((s.scale.y = o),
      s.position.set(n, -0.55, i),
      (s.receiveShadow = !0),
      t.add(s));
  }
  (l(t, 72, 50, 12168598, 0, 7, 0.02),
    l(t, 69, 47, 14077110, 0, 7, 0.03),
    l(t, 21, 45, 15130056, 0, 7, 0.035));
  for (let e of [-17.8, 31.8]) l(t, 72, 0.55, 9668461, 0, e, 0.043);
  for (let e of [-35.8, 35.8]) l(t, 0.55, 50, 9668461, e, 7, 0.043);
  for (let e of [-14, -7, 0, 7, 14, 21, 28])
    l(t, 66, 0.12, 12103061, 0, e, 0.041);
  for (let e of [-30, -20, -10, 10, 20, 30])
    l(t, 0.12, 43, 12103061, e, 7, 0.041);
  for (let e of [-10.8, 10.8]) l(t, 0.28, 44, 12036492, e, 7, 0.042);
  let m = [];
  for (let e of [-1, 1])
    for (let n = 0; n < 5; n++) {
      let r = e * 30.4,
        i = -12 + n * 8;
      (l(t, 3.8, 3.8, 9272416, r, i, 0.045),
        l(t, 2.9, 2.9, 7298371, r, i, 0.046),
        y(t, r, i, 1 + (n % 2) * 0.08),
        m.push([r, i]));
    }
  let x = await te();
  for (let e of [`mao-sun-halo`, `mao-sun-core`]) {
    let t = x.getObjectByName(e);
    t && ((t.visible = !1), x.remove(t));
  }
  x.traverse((e) => {
    if (!e.isMesh || !e.material) return;
    let t = Array.isArray(e.material) ? e.material : [e.material];
    for (let n of t)
      e.name === `mao-plat` || e.parent?.name === `mao-plat`
        ? ((n.color = new i(15853786)),
          (n.roughness = 0.86),
          (n.metalness = 0.01),
          n.emissive && (n.emissive.setHex(0), (n.emissiveIntensity = 0)),
          (n.needsUpdate = !0))
        : (n.map
            ? ((n.color = new i(16774111)),
              (n.roughness = 0.9),
              (n.metalness = 0))
            : ((n.color = new i(14208443)),
              (n.roughness = 0.88),
              (n.metalness = 0)),
          n.normalScale && n.normalScale.set(2.2, 2.2),
          n.emissive && (n.emissive.setHex(0), (n.emissiveIntensity = 0)),
          (n.needsUpdate = !0));
  });
  let F = x.getObjectByName(`mao-plat`);
  (F &&
    F.traverse((e) => {
      if (!e.isMesh || !e.material) return;
      let t = Array.isArray(e.material) ? e.material : [e.material];
      for (let e of t)
        ((e.color = new i(15853786)),
          (e.roughness = 0.86),
          (e.metalness = 0.01),
          e.emissive && (e.emissive.setHex(0), (e.emissiveIntensity = 0)),
          (e.needsUpdate = !0));
    }),
    I(x, 0, 0, 8),
    t.add(x),
    ee(t, 32, 0, 8, 0.26),
    ie(t, 0, 45.5));
  let L = b(t, 2.6, 4.2, 0.8, u(_.stone), 6.8, 2.1, 37.5);
  L.rotation.y = -0.2;
  let R = p(`橘子洲头`, {
    w: 2.2,
    h: 0.72,
    bg: `#8c3b2a`,
    y: 2.95,
    z: 0,
    size: 0.62,
  });
  (R.position.set(6.8, 2.95, 37.95), (R.rotation.y = -0.2), t.add(R));
  for (let e of [-1, 1])
    (s(t, 0.05, 0.07, 3.4, u(_.stoneDark), e * 10, 1.7, 44.2, 5),
      b(t, 0.8, 0.48, 0.03, u(_.red), e * 10.35, 3.1, 44.2));
  (j(t, -9.4, 36, 0.85), j(t, 9.4, 36, 0.85));
  for (let e of [-1, 1])
    for (let n = 0; n < 4; n++)
      c(
        t,
        1.15 + (n % 2) * 0.18,
        u(n % 2 ? _.leafDark : _.leaf),
        e * (13 + n * 4.5),
        0.75,
        32.2,
        8,
      ).scale.set(1.2, 0.7, 1.2);
  let z = new n();
  (z.position.set(-28.2, 0, 30.2),
    s(z, 4.4, 4.75, 0.4, u(_.stoneDark), 0, 0.2, 0, 32),
    v(z, 4.1, _.waterLight, 0, 0, 0.44),
    k(z, 4.1, 4.35, 14209208, 0, 0, 0.45));
  for (let e = 0; e < 5; e++)
    v(
      z,
      0.42,
      _.leafLight,
      Math.cos(e * 1.7) * 2.5,
      Math.sin(e * 1.7) * 2.1,
      0.46,
    );
  for (let [e, t, n] of [
    [0, 0, 4],
    [-1.7, 1.2, 2.6],
    [1.8, -0.9, 3],
  ])
    s(z, 0.1, 0.15, n, u(_.foam, { rough: 0.2 }), e, 0.44 + n / 2, t, 6);
  (t.add(z),
    re(t, -15.5, 36.5, 1),
    o(
      t,
      [
        { x: -8.8, z: 36.4 },
        { x: -11.2, z: 39.4 },
        { x: -13.4, z: 41.4 },
        { x: -15.5, z: 42.8 },
      ],
      2.4,
      _.stone,
      0.062,
    ));
  let B = [
    { x: -33, z: 25.5 },
    { x: -37.5, z: 25.5 },
    { x: -41, z: 22 },
    { x: -40.5, z: 17.5 },
    { x: -36, z: 14 },
    { x: -36.5, z: 9.5 },
    { x: -41, z: 7 },
    { x: -43.5, z: 2.5 },
    { x: -41.5, z: -2.5 },
    { x: -37, z: -6 },
    { x: -37.5, z: -11 },
    { x: -41, z: -15 },
    { x: -36, z: -18.5 },
    { x: -30, z: -20.5 },
    { x: -25.5, z: -17.5 },
    { x: -23, z: -13 },
  ];
  o(t, B, 2.6, 14273970, 0.064);
  for (let e = 1; e < B.length - 1; e += 2)
    v(t, 0.62, 12694682, B[e].x, B[e].z, 0.066);
  b(t, 0.14, 1.25, 0.14, u(_.woodDark), -39.2, 0.62, 23.3);
  let V = p(`曲径`, {
    w: 1.1,
    h: 0.42,
    bg: `#4a3222`,
    fg: `#ffe9b8`,
    size: 0.5,
  });
  (V.position.set(-39.2, 1.32, 23.42), t.add(V));
  let H = d(4411),
    U = 0,
    W = 0;
  for (; W < 20 && U++ < 600;) {
    let e = -47 + H() * 12.5,
      n = -16 + H() * 40;
    Math.hypot(e, n) > 49 ||
      ae(e, n, B, 2.8) ||
      m.some(([t, r]) => Math.hypot(t - e, r - n) < 3.2) ||
      (y(t, e, n, 0.82 + H() * 0.32), m.push([e, n]), W++);
  }
  for (U = 0, W = 0; W < 16 && U++ < 600;) {
    let e = 36.5 + H() * 10,
      n = -19 + H() * 32;
    Math.hypot(e, n) > 49 ||
      (e > 42 && n > -2 && n < 15) ||
      (e > 38 && e < 45 && n > -23 && n < 0) ||
      m.some(([t, r]) => Math.hypot(t - e, r - n) < 3.2) ||
      (y(t, e, n, 0.82 + H() * 0.32), m.push([e, n]), W++);
  }
  b(t, 1.5, 2.1, 0.5, u(_.stone), -46.2, 1.05, 16);
  let G = p(`橘林`, {
    w: 1.3,
    h: 0.5,
    bg: `#5a3423`,
    fg: `#ffe9b8`,
    size: 0.52,
  });
  (G.position.set(-46.2, 1.35, 16.28),
    t.add(G),
    N(
      t,
      [
        [20, -20],
        [20, -32],
        [38, -32],
        [38, -20],
      ],
      1,
    ),
    N(
      t,
      [
        [20, -20],
        [25, -20],
      ],
      1,
    ),
    N(
      t,
      [
        [33, -20],
        [38, -20],
      ],
      1,
    ));
  for (let e = 0; e < 4; e++)
    for (let n = 0; n < 2; n++) {
      let r = 23.5 + e * 3.8,
        i = -29.5 + n * 5;
      (y(t, r, i, 0.85 + ((e + n) % 2) * 0.1), m.push([r, i]));
    }
  b(t, 0.14, 1.1, 0.14, u(_.woodDark), 29, 0.55, -20.2);
  let K = p(`橘园`, {
    w: 1.1,
    h: 0.42,
    bg: `#4a3222`,
    fg: `#ffe9b8`,
    size: 0.5,
  });
  (K.position.set(29, 1.18, -20.08), t.add(K));
  let q = [];
  for (let e = 0; e < 64; e++) {
    let t = (e / 64) * E;
    q.push({ x: Math.cos(t) * 50, z: Math.sin(t) * 50 });
  }
  (q.push(q[0]),
    o(t, q, 4, _.stone, 0.06),
    k(t, 47.7, 47.95, 11840147, 0, 0, 0.061),
    k(t, 52.1, 52.35, 11840147, 0, 0, 0.061),
    k(t, 54.6, 56.9, _.waterShore, 0, 0, 0.026));
  let J = d(917);
  for (let e = 0; e < 26; e++) {
    let e = J() * E,
      n = 54.9 + J() * 1.4;
    Math.abs(Math.atan2(Math.sin(e), Math.cos(e))) < 0.16 ||
      c(
        t,
        0.45 + J() * 0.42,
        u(J() < 0.5 ? _.rock : _.rockDark),
        Math.cos(e) * n,
        0.12,
        Math.sin(e) * n,
        6,
      ).scale.set(1.2, 0.45, 1.05);
  }
  let Y = O(0, 0, 53, 0.16 * Math.PI, 0.84 * Math.PI, 18);
  for (let e of Y) s(t, 0.08, 0.11, 0.8, u(_.stone), e.x, 0.4, e.z, 6);
  (o(t, Y, 0.12, 11708558, 0.82),
    o(
      t,
      O(0, 0, 52.3, -0.05 * Math.PI, 0.28 * Math.PI, 16),
      2,
      _.woodLight,
      0.065,
    ));
  for (let e = 0; e < 12; e++)
    A(
      t,
      0,
      0,
      -0.05 * Math.PI + (e / 12) * 0.33 * Math.PI,
      51.4,
      53.2,
      0.09,
      _.woodDark,
      0.067,
    );
  (f(t, 40, -34, 9, 1),
    f(t, -36, -30, 7, 0.9),
    f(t, -50, 26, 6, 0.85),
    f(t, 18, 55, 5, 0.8),
    b(t, 12.5, 0.22, 5.6, u(_.woodLight), 50.2, 0.14, 2),
    b(t, 9.5, 0.22, 3.4, u(_.woodLight), 61.2, 0.14, 2),
    b(t, 6, 0.22, 9, u(_.woodLight), 67.5, 0.14, 2));
  for (let e = 58; e < 70; e += 1.5)
    b(t, 0.05, 0.04, e > 64.5 ? 8.6 : 3.2, u(_.woodDark), e, 0.255, 2);
  for (let e of [57, 60, 63, 66, 69.5])
    for (let n of [0.7, 3.3])
      s(t, 0.15, 0.19, 1.5, u(_.woodDark), e, -0.5, n, 6);
  for (let e of [0.45, 3.55]) {
    let n = null;
    for (let r = 57; r <= 64; r += 1.75)
      (s(t, 0.07, 0.09, 0.78, u(_.woodDark), r, 0.64, e, 5),
        n !== null && D(t, n, e, r, e, 0.07, 0.08, u(_.wood), 1),
        (n = r));
  }
  for (let e of [-2.9, 2.9])
    b(t, 0.3, 3.3, 0.3, u(_.woodDark), 45, 1.65, 2 + e);
  (b(t, 0.45, 0.5, 6.3, u(_.woodDark), 45, 3.35, 2),
    b(t, 0.9, 0.12, 6.9, u(_.roofTeal), 45, 3.66, 2));
  for (let e of [-1.6, 1.6])
    c(
      t,
      0.18,
      u(_.lantern, { emissive: _.lantern, emissiveIntensity: 0.5 }),
      45,
      3,
      2 + e,
      7,
    );
  let X = p(`橘子洲码头`, {
    w: 3.2,
    h: 0.82,
    bg: `#3a261a`,
    fg: `#ffe9b8`,
    size: 0.46,
  });
  (X.position.set(45, 2.95, 4.94), t.add(X), w(t, 50.2, 6.8, -0.35, _.roofRed));
  for (let [e, n] of [
    [-1.5, -1.1],
    [1.5, -1.1],
    [-1.5, 1.1],
    [1.5, 1.1],
  ])
    s(t, 0.09, 0.11, 2.2, u(_.woodDark), 52 + e, 1.1, -0.3 + n, 6);
  (b(t, 4, 0.18, 2.8, u(_.roofTeal), 52, 2.3, -0.3),
    P(t, 62.5, 7.8, 0, 1),
    P(t, 66.2, -4, Math.PI, 0.92),
    P(t, -51.5, 27, 0.65, 0.8),
    l(t, 30, 16, 13616557, 0, -35, 0.027),
    l(t, 26, 12, 14669245, 0, -35.5, 0.034),
    h(t, {
      w: 16,
      d: 7.2,
      h: 4.4,
      roofH: 2.2,
      wall: _.plasterWarm,
      roof: _.roofTeal,
      x: 0,
      z: -38.5,
      columns: !0,
      doubleEave: !0,
      plaqueText: `橘洲文化园`,
    }));
  for (let e of [-1, 1]) b(t, 0.3, 2.8, 0.3, u(_.redDeep), e * 3.2, 1.4, -28);
  (b(t, 7.2, 0.35, 0.35, u(_.redDeep), 0, 2.95, -28),
    b(t, 8, 0.15, 1.1, u(_.roofTeal), 0, 3.2, -28));
  let Z = p(`橘洲文化园`, {
    w: 2.8,
    h: 0.66,
    bg: `#3a261a`,
    fg: `#ffe9b8`,
    size: 0.48,
  });
  (Z.position.set(0, 2.62, -27.76),
    t.add(Z),
    l(t, 7, 11, 14603453, 0, -22.5, 0.028));
  for (let e of [-1, 1]) a(t, e * 19, -33, { s: 1.2, kind: `broad` });
  for (let e of [-1, 1]) {
    for (let n of [2, 14, 26])
      ne(t, e * 34.2, n, e > 0 ? Math.PI / 2 : -Math.PI / 2);
    for (let n of [-14, 0, 14, 28]) M(t, e * 35.4, n, 1);
  }
  for (let e of [-1, 1]) {
    (b(t, 2.8, 0.45, 1, u(_.wood), e * 14, 0.32, 29.5),
      b(t, 2.5, 0.18, 0.8, u(_.leafLight), e * 14, 0.62, 29.5));
    for (let n = 0; n < 3; n++)
      c(
        t,
        0.16,
        u(n % 2 ? _.orange : _.lantern),
        e * 14 - 0.8 + n * 0.8,
        0.82,
        29.5,
        5,
      );
  }
  (S(t, -9, 31, 9, 31, 7, 3.6), S(t, -8, -22, 8, -22, 7, 3.4));
  let Q = d(17);
  for (let [e, n] of [
    [-6, 34],
    [4, 33],
    [-2, 39],
    [8, 40],
    [-9, 42],
    [22, 18],
    [-20, 15],
    [16, 26],
    [-26, 8],
    [24, -10],
    [-22, -14],
    [2, 24],
    [15, 30],
    [-15, 30],
    [46, 2],
    [51, 4],
    [-30, -25],
    [30, -26],
    [12, -30],
    [-14, -30],
  ])
    g(t, e, n, { s: 0.95 + Q() * 0.25, ry: Q() * 6.28 });
  let $ = new n();
  ($.position.set(0, 0, -51.5),
    b($, 13, 0.8, 3.4, u(_.stoneGray), 0, 2.3, 0),
    b($, 13, 0.24, 3.2, u(_.stoneDark), 0, 1.9, 0));
  for (let e = -2; e <= 2; e++)
    b($, 0.7, 1.9, 2.6, u(_.stoneGray), e * 2.8, 0.9, 0);
  for (let e = -6; e <= 6; e += 2.6)
    b($, 0.1, 0.55, 0.1, u(_.stone), e, 2.65, 1.55);
  for (let e = -5; e <= 5; e++)
    b($, 0.08, 0.45, 0.08, u(_.stone), e * 1.2, 2.9, 1.6);
  return (
    t.add($),
    w(t, -23, 28, -0.5, _.roofOrange),
    (t.userData.focus = T),
    (t.userData.hidePod = !0),
    (t.userData.round6 = !0),
    t
  );
}
function I(e, t, n, r) {
  (e.position.set(t, n, r), (e.rotation.y = Math.PI + 0.38));
}
var L = F;
export { T as FOCUS, L as build, F as buildOrange };

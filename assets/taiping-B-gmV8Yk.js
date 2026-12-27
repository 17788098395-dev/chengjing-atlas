import {
  $ as e,
  D as t,
  I as n,
  L as r,
  O as i,
  U as a,
  X as o,
  Y as s,
  f as c,
  g as l,
  k as u,
  ot as d,
  p as f,
} from "./three-vendor-DY0bgGWj.js";
import {
  S as p,
  _ as m,
  a as h,
  b as g,
  c as _,
  d as v,
  f as y,
  h as b,
  i as x,
  m as S,
  n as C,
  o as w,
  p as T,
  r as E,
  s as D,
  u as ee,
  v as te,
  x as O,
} from "./index-B4hg1884.js";
var k = {
    x: 0,
    y: 1.5,
    z: 0,
    radius: 54,
    yaw: 0.16,
    pitch: 0.6,
    dist: 175,
    hidePod: !0,
  },
  A = 41,
  j = 7,
  M = j / 2,
  N = 1.6;
function P(e) {
  return N * Math.sin(((e + A) / 82) * Math.PI);
}
function F(e) {
  let t = N * Math.cos(((e + A) / 82) * Math.PI) * (Math.PI / 82);
  return Math.atan(t);
}
var I = {
    plaster: v(C.plaster),
    plasterWarm: v(C.plasterWarm),
    brick: v(C.brickGray),
    wood: v(C.wood),
    woodDark: v(C.woodDark),
    woodLight: v(C.woodLight),
    stone: v(C.stone),
    stoneDark: v(C.stoneDark),
    stoneGray: v(C.stoneGray),
    roofGray: v(5858662, { flat: !0, rough: 0.86 }),
    roofRed: v(13587253, { flat: !0, rough: 0.8 }),
    roofTeal: v(2785142, { flat: !0, rough: 0.8 }),
    gold: v(C.gold, { rough: 0.35, metal: 0.55 }),
    redDeep: v(C.redDeep, { rough: 0.62 }),
    window: v(C.window, {
      emissive: C.window,
      emissiveIntensity: 0.45,
      rough: 0.5,
    }),
    lantern: v(C.lantern, { emissive: C.lantern, emissiveIntensity: 0.5 }),
    skin: v(C.skin),
    leaf: v(C.leaf),
    leafLight: v(C.leafLight),
    leafDark: v(C.leafDark),
    orange: v(C.orange),
  },
  L = { gray: I.roofGray, red: I.roofRed, teal: I.roofTeal },
  R = new Map();
function z(e, t = 1) {
  let n = e + `|` + t;
  return (R.has(n) || R.set(n, D(e, { opacity: t })), R.get(n));
}
function B(e, t, r, i, o, s, c = 0.035, l = 0) {
  let u = new n(new a(t, r), z(i));
  return (
    (u.rotation.x = -Math.PI / 2),
    (u.rotation.z = l),
    u.position.set(o, c, s),
    (u.renderOrder = 2),
    e.add(u),
    u
  );
}
function V(e, t, r, i, a, o = 0.035, s = 1) {
  let c = new n(new l(t, 48), z(r, s));
  return (
    (c.rotation.x = -Math.PI / 2),
    c.position.set(i, o, a),
    (c.renderOrder = 2),
    e.add(c),
    c
  );
}
function H(e, t, r, i, a, o, c = 0.04) {
  let l = new n(new s(t, r, 96), z(i));
  return (
    (l.rotation.x = -Math.PI / 2),
    l.position.set(a, c, o),
    (l.renderOrder = 2),
    e.add(l),
    l
  );
}
function ne(
  e,
  t,
  r,
  a,
  o,
  { x: s = 0, y: l = 0, z: u = 0, ry: d = 0, overhang: f = 0.55 } = {},
) {
  let p = t / 2 + f,
    m = r / 2 + f,
    h = [-p, 0, -m, p, 0, -m, p, 0, m, -p, 0, m, -p, a, 0, p, a, 0],
    g = [3, 2, 5, 3, 5, 4, 1, 0, 4, 1, 4, 5, 0, 3, 4, 2, 1, 5],
    _ = new c();
  (_.setAttribute(`position`, new i(h, 3)),
    _.setIndex(g),
    _.computeVertexNormals());
  let v = new n(_, o);
  return (
    v.position.set(s, l, u),
    (v.rotation.y = d),
    (v.castShadow = !0),
    (v.receiveShadow = !0),
    e.add(v),
    v
  );
}
function U(
  e,
  {
    w: t,
    d: n,
    h: r = 2,
    material: i = L.gray,
    x: a = 0,
    y: o = 0,
    z: s = 0,
    ry: c = 0,
    overhang: l = 0.55,
    eave: u = !0,
    ridge: d = !0,
  },
) {
  u && E(e, t + l * 2, 0.15, n + l * 2, I.woodDark, a, o - 0.02, s, c);
  let f = ne(e, t, n, r, i, { x: a, y: o, z: s, ry: c, overhang: l });
  return (
    d && E(e, Math.max(1.2, t * 0.58), 0.18, 0.26, i, a, o + r - 0.02, s, c),
    f
  );
}
function W(r, i, a, o, s = I.brick, c = I.stoneDark) {
  let l = o / 2,
    u = new e();
  (u.moveTo(-l, 0),
    u.lineTo(-l, 0.6),
    u.lineTo(-l * 0.38, 0.6),
    u.lineTo(-l * 0.38, 1.15),
    u.lineTo(-l * 0.13, 1.15),
    u.lineTo(-l * 0.13, 1.7),
    u.lineTo(l * 0.13, 1.7),
    u.lineTo(l * 0.13, 1.15),
    u.lineTo(l * 0.38, 1.15),
    u.lineTo(l * 0.38, 0.6),
    u.lineTo(l, 0.6),
    u.lineTo(l, 0),
    u.closePath());
  let d = new t(u, { depth: 0.28, bevelEnabled: !1 }),
    f = new n(d, s);
  ((f.rotation.y = Math.PI / 2),
    f.position.set(i - 0.14, a, 0),
    (f.castShadow = !0),
    (f.receiveShadow = !0),
    r.add(f),
    E(r, 0.42, 0.1, l * 0.26 + 0.08, c, i, a + 1.75, 0));
  for (let e of [-1, 1])
    (E(r, 0.42, 0.1, l * 0.25 + 0.08, c, i, a + 1.2, e * l * 0.255),
      E(r, 0.42, 0.1, l * 0.12 + 0.08, c, i, a + 0.65, e * l * 0.44));
}
function re(e) {
  let t = Math.ceil(e.length / 2),
    i = document.createElement(`canvas`);
  ((i.width = 1520), (i.height = 136 * t));
  let s = i.getContext(`2d`);
  e.forEach((e, t) => {
    let n = (t % 2) * 760,
      r = Math.floor(t / 2) * 136;
    ((s.fillStyle = `#6e2a1e`),
      s.fillRect(n, r, 760, 136),
      (s.strokeStyle = `#f3d27e`),
      (s.lineWidth = 9),
      s.strokeRect(n + 10, r + 10, 740, 116),
      (s.fillStyle = `#ffe9b8`),
      (s.textAlign = `center`),
      (s.textBaseline = `middle`));
    let i = 76;
    do
      ((s.font = `bold ${i}px "STKaiti","KaiTi","Microsoft YaHei",serif`),
        (i -= 2));
    while (s.measureText(e).width > 690 && i > 40);
    s.fillText(e, n + 380, r + 68 + 3);
  });
  let c = new f(i);
  ((c.colorSpace = o), (c.anisotropy = 8));
  let l = new r({ map: c }),
    u = new Map(e.map((e, t) => [e, t]));
  function d(e, r, i) {
    let o = u.get(e) ?? 0,
      s = o % 2,
      c = Math.floor(o / 2),
      d = new a(r, i),
      f = d.attributes.uv,
      p = s / 2,
      m = (s + 1) / 2,
      h = 1 - (c + 1) / t,
      g = 1 - c / t;
    for (let e = 0; e < f.count; e++)
      f.setXY(e, p + f.getX(e) * (m - p), h + f.getY(e) * (g - h));
    return ((f.needsUpdate = !0), new n(d, l));
  }
  return d;
}
function G(
  e,
  {
    side: t,
    z: n,
    w: r,
    d: i,
    h: a,
    floors: o,
    seed: s,
    wall: c,
    roof: l,
    awning: d,
    lanterns: f,
  },
) {
  let p = P(n),
    m = (t > 0 ? -Math.PI / 2 : Math.PI / 2) + F(n),
    h = new u();
  (h.position.set(p + t * (M + i / 2), 0, n),
    (h.rotation.y = m),
    (h.userData.kind = `shop`),
    (h.userData.side = t),
    (h.userData.slotZ = n),
    (h.userData.shopW = r),
    e.add(h));
  let _ = y(s);
  (E(h, r + 0.18, 0.42, i + 0.18, I.stoneDark, 0, 0.21, 0),
    E(h, r, a, i, c, 0, a / 2, 0),
    E(h, r + 0.06, 0.85, i + 0.06, I.brick, 0, 0.78, 0));
  for (let e of [-r / 2 + 0.12, r / 2 - 0.12])
    E(h, 0.18, a * 0.62, 0.18, I.woodDark, e, a * 0.31, i / 2 - 0.05);
  let v = i / 2;
  (E(h, r - 0.24, 2.7, 0.15, I.wood, 0, 1.62, v - 0.02),
    E(h, r - 0.66, 2.35, 0.1, I.woodDark, 0, 1.45, v + 0.06),
    E(h, 1.02, 2.28, 0.09, I.woodDark, -r * 0.26, 1.28, v + 0.14));
  let b = Math.min(1.55, r * 0.38);
  (E(h, b + 0.14, 1.34, 0.08, I.woodDark, r * 0.2, 1.56, v + 0.14),
    E(h, b, 1.14, 0.06, I.window, r * 0.2, 1.56, v + 0.2));
  for (let e of [-0.28, 0, 0.28])
    E(h, 0.045, 1.12, 0.05, I.woodDark, r * 0.2 + e * b, 1.56, v + 0.24);
  if ((g(h, 0.055, I.gold, -r * 0.26 + 0.28, 1.48, v + 0.2, 6), d)) {
    let e = E(h, r * 0.94, 0.08, 1.18, d, 0, 2.95, v + 0.62);
    ((e.rotation.x = -0.16), E(h, r * 0.94, 0.2, 0.05, d, 0, 2.8, v + 1.18));
  }
  (E(h, r * 0.84, 0.72, 0.16, I.woodDark, 0, 3.44, v + 0.14),
    E(h, r * 0.84, 0.06, 0.18, I.gold, 0, 3.82, v + 0.15));
  let x = new u();
  (x.position.set(0, 3.44, v + 0.24), h.add(x));
  for (let e = 1; e < o; e++) {
    let t = 3.2 + (e - 1) * 2.55,
      n = Math.max(2, Math.min(4, Math.round(r / 1.5)));
    for (let e = 0; e < n; e++) {
      let i = -r / 2 + (e + 0.5) * (r / n);
      (E(h, 0.74, 1.06, 0.12, I.woodDark, i, t + 1.28, v + 0.03),
        E(h, 0.58, 0.88, 0.06, I.window, i, t + 1.28, v + 0.11),
        E(h, 0.62, 0.05, 0.08, I.woodDark, i, t + 0.74, v + 0.12),
        E(h, 0.92, 0.1, 0.34, I.wood, i, t + 0.68, v + 0.16));
    }
    E(
      h,
      r + 0.08,
      0.14,
      0.24,
      e === 1 ? I.wood : I.brick,
      0,
      t - 0.06,
      v + 0.1,
    );
  }
  let S = 1.75 + _() * 0.5;
  U(h, { w: r, d: i, h: S, material: l, y: a, x: 0, z: 0, overhang: 0.06 });
  let C = c === I.brick ? I.brick : I.plaster,
    w = a + S - 1.68;
  if (
    (_() < 0.55 && W(h, -r / 2 - 0.02, w, i, C, I.stoneDark),
    _() < 0.55 && W(h, r / 2 + 0.02, w, i, C, I.stoneDark),
    f)
  )
    for (let e of [-r * 0.36, r * 0.36])
      ((g(h, 0.2, I.lantern, e, 2.55, v + 0.9, 8).scale.y = 1.28),
        E(h, 0.045, 0.38, 0.045, I.woodDark, e, 2.92, v + 0.9));
  return { group: h, side: t, z: n, w: r, d: i, signAnchor: x, lanterns: f };
}
function K(e, t, n) {
  let r = n(t, Math.min(e.w * 0.74, 3.15), 0.56);
  (r.position.set(0, 0, 0), e.signAnchor.add(r));
}
function q(e, t, n, r) {
  let i = new u();
  (i.position.set(P(t), 0, t), (i.rotation.y = n > 0 ? 0 : Math.PI), e.add(i));
  for (let e of [-4.15, 4.15])
    (E(i, 1, 0.55, 0.9, I.stoneGray, e, 0.275, 0),
      h(i, 0.34, 0.44, 6.1, I.stoneGray, e, 3.3, 0, 10),
      E(i, 0.8, 0.3, 0.7, I.stone, e, 6.35, 0),
      g(i, 0.42, I.stone, e, 0.6, 0.55, 8).scale.set(1, 0.85, 0.6));
  (E(i, 9.4, 0.52, 0.62, I.woodDark, 0, 6.48, 0),
    E(i, 10, 0.2, 0.72, I.gold, 0, 6.82, 0),
    E(i, 8.9, 0.28, 0.5, I.woodDark, 0, 6.98, 0),
    U(i, { w: 10.6, d: 2.5, h: 1.55, material: L.gray, y: 7.2, overhang: 0.5 }),
    r.position.set(0, 6.45, 0.38),
    i.add(r));
  let a = r.clone();
  ((a.rotation.y = Math.PI), a.position.set(0, 6.45, -0.38), i.add(a));
  for (let e of [-3.3, 3.3])
    ((g(i, 0.24, I.lantern, e, 5.55, 0.28, 8).scale.y = 1.3),
      E(i, 0.05, 0.5, 0.05, I.woodDark, e, 5.95, 0.28));
  return i;
}
function J(e) {
  let t = P(-4) - M,
    n = t - 18;
  (B(e, 17.2, 25.6, C.stoneGray, t - 9, -4, 0.045),
    B(e, 11.5, 3.4, C.stoneGray, t - 9.4, -4, 0.06));
  for (let n of [-1, 1])
    (E(e, 0.6, 3.25, 9.4, I.brick, t - 0.3, 1.625, -4 + n * 8.3),
      E(e, 0.9, 0.16, 9.6, L.gray, t - 0.3, 3.34, -4 + n * 8.3));
  for (let n of [-1, 1])
    (E(e, 18.2, 3.6, 0.6, I.brick, t - 9, 1.8, -4 + n * 13),
      E(e, 18.4, 0.16, 0.9, L.gray, t - 9, 3.68, -4 + n * 13));
  (E(e, 0.65, 4.2, 26, I.brick, n, 2.1, -4),
    E(e, 0.95, 0.18, 26.3, L.gray, n, 4.28, -4),
    E(e, 4.8, 4.8, 7.2, I.brick, t - 2.4, 2.4, -4),
    E(e, 5.4, 0.35, 7.8, I.stone, t - 2.4, 0.175, -4),
    E(e, 0.22, 3, 3.5, I.woodDark, t + 0.02, 1.62, -4),
    E(e, 0.12, 2.75, 2.9, I.redDeep, t + 0.14, 1.55, -4));
  for (let n of [-0.52, 0.52])
    for (let r of [1.1, 1.65, 2.2]) g(e, 0.07, I.gold, t + 0.23, r, -4 + n, 6);
  U(e, {
    w: 7.2,
    d: 4.8,
    h: 1.65,
    material: L.gray,
    x: t - 2.4,
    y: 4.8,
    z: -4,
    ry: Math.PI / 2,
    overhang: 0.72,
  });
  let r = b(`贾谊故居`, { w: 3.3, h: 0.92, y: 0, z: 0, size: 0.64 });
  ((r.rotation.y = Math.PI / 2),
    r.position.set(t + 0.18, 4.15, -4),
    e.add(r),
    E(e, 1.2, 0.18, 4.2, I.stone, t + 0.55, 0.09, -4),
    E(e, 0.7, 0.18, 3.4, I.stoneDark, t + 1.15, 0.09, -4));
  let i = t - 14;
  (E(e, 10.4, 0.6, 15.4, I.stone, i, 0.3, -4),
    E(e, 9.2, 0.32, 14.2, I.stoneDark, i, 0.72, -4),
    E(e, 7.6, 4.3, 13, I.plasterWarm, i, 3.03, -4));
  for (let t = 0; t <= 4; t++)
    h(e, 0.22, 0.26, 3.7, I.redDeep, i + 4, 2.73, -9.2 + t * 2.6, 8);
  (U(e, {
    w: 13,
    d: 7.6,
    h: 2,
    material: L.gray,
    x: i,
    y: 5.18,
    z: -4,
    ry: Math.PI / 2,
    overhang: 1,
  }),
    E(e, 2.8, 0.7, 0.16, I.woodDark, i + 4, 4.7, -4),
    E(e, 2.5, 0.48, 0.1, I.gold, i + 4.06, 4.7, -4));
  let a = t - 7.2;
  (h(e, 0.95, 1.05, 0.72, I.stoneGray, a, 0.36, -7, 12),
    h(e, 0.72, 0.72, 0.08, I.woodDark, a, 0.74, -7, 12));
  for (let t of [-1, 1])
    E(e, 0.14, 1.7, 0.14, I.woodDark, a, 0.85, -7 + t * 0.9);
  (U(e, {
    w: 2.4,
    d: 2,
    h: 0.75,
    material: L.gray,
    x: a,
    y: 1.7,
    z: -7,
    overhang: 0.3,
    eave: !1,
    ridge: !1,
  }),
    p(e, t - 15.2, -11.4, { s: 1.75, kind: `broad` }),
    p(e, t - 15, 3.2, { s: 1.3, kind: `broad` }),
    T(e, t - 8.4, -2, 0.9));
  for (let n of [-1, 1])
    ((g(e, 0.26, I.lantern, t + 0.55, 3.45, -4 + n * 2.9, 8).scale.y = 1.3),
      E(e, 0.05, 0.55, 0.05, I.woodDark, t + 0.55, 3.9, -4 + n * 2.9));
  return { xf: t, zc: -4 };
}
function Y(e, t, r, i = 13) {
  let a = P(r),
    o = new u();
  (o.position.set(a + t * M, 0, r),
    (o.rotation.y = t > 0 ? Math.PI / 2 : -Math.PI / 2),
    e.add(o),
    B(o, 2.5, i, C.stoneGray, 0, i / 2, 0.045));
  for (let e of [-1, 1])
    (E(o, 0.4, 2.8, i, I.brick, e * 1.45, 1.4, i / 2),
      E(o, 0.66, 0.14, i, L.gray, e * 1.45, 2.86, i / 2),
      (g(o, 0.16, I.lantern, e * 1.2, 2.2, i * 0.45, 8).scale.y = 1.25));
  (E(o, 3.3, 3.1, 0.45, I.brick, 0, 1.55, i),
    E(o, 3.5, 0.16, 0.7, L.gray, 0, 3.18, i));
  let s = new n(new d(0.92, 0.16, 6, 18), I.stoneGray);
  (s.position.set(0, 1.5, i - 0.24), o.add(s));
  let c = new n(new l(0.82, 20), I.woodDark);
  return (
    c.position.set(0, 1.5, i - 0.26),
    (c.rotation.y = Math.PI),
    o.add(c),
    (g(o, 0.2, I.lantern, 0, 3, i - 0.3, 8).scale.y = 1.25),
    o
  );
}
function X(e, t, n, r, i, a, o, s) {
  let c = new u();
  (c.position.set(t, 0, n),
    e.add(c),
    E(c, r, a, i, o, 0, a / 2, 0),
    E(c, r + 0.24, 0.36, i + 0.24, I.stoneDark, 0, 0.18, 0),
    U(c, {
      w: i,
      d: r,
      h: 1.65,
      material: s,
      x: 0,
      y: a,
      z: 0,
      ry: Math.PI / 2,
      overhang: 0.42,
    }));
  let l = t > 0 ? -r / 2 - 0.03 : r / 2 + 0.03;
  for (let e = -1; e <= 1; e++)
    (E(c, 0.1, 0.9, 1, I.woodDark, l, a * 0.62, e * 2),
      E(
        c,
        0.06,
        0.7,
        0.78,
        I.window,
        l + (t > 0 ? -0.03 : 0.03),
        a * 0.62,
        e * 2,
      ));
  return (E(c, 0.12, 2.1, 1.3, I.redDeep, l, 1.05, 0), c);
}
function Z(e, t, n, r) {
  let i = n,
    a = 0;
  for (; i < r - 2.4;) {
    let n = Math.min(4.2 - (a % 3) * 0.3, r - i),
      o = 3.4 + (a % 3) * 0.55,
      s = a % 3 == 0 ? I.brick : a % 3 == 1 ? I.plasterWarm : I.plaster;
    (X(
      e,
      t * (18.8 + (a % 2) * 1.1),
      i + n / 2,
      7.2 + (a % 2) * 0.6,
      n - 0.18,
      o,
      s,
      L.gray,
    ),
      (i += n + 0.08),
      a++);
  }
}
function ie(e, t, n) {
  let r = new u();
  (r.position.set(t * 32.5, 0, n),
    (r.rotation.y = t > 0 ? -Math.PI / 2 : Math.PI / 2),
    e.add(r),
    _(r, 17.5, 13.5, 0, 0, 0.06, 11971479),
    X(r, 0, -4.1, 12.6, 5.4, 4, I.plasterWarm, L.gray),
    X(r, -5.9, 2, 4.2, 4.8, 3, I.brick, L.gray),
    X(r, 5.9, 2, 4.2, 4.8, 3, I.plaster, L.teal),
    E(r, 17, 2.2, 0.28, I.plaster, 0, 1.1, -6.55),
    E(r, 7, 2.2, 0.28, I.plaster, -5.2, 1.1, 6.55),
    E(r, 7, 2.2, 0.28, I.plaster, 5.2, 1.1, 6.55),
    E(r, 0.28, 2.2, 13.2, I.plaster, -8.3, 1.1, 0),
    E(r, 0.28, 2.2, 13.2, I.plaster, 8.3, 1.1, 0),
    p(r, 0.5, 1.8, { s: 0.8, kind: `broad` }),
    p(r, -2.2, 2.4, { s: 0.62, kind: `round` }));
}
function Q(e, t, n, r) {
  let i = y(r),
    a = [],
    o = [...n].sort((e, t) => e[0] - t[0]),
    s = [],
    c = -39;
  for (let [e, t] of o)
    (e > c && s.push([c, Math.min(e, 39)]), (c = Math.max(c, t)));
  c < 39 && s.push([c, 39]);
  for (let [n, r] of s) {
    let o = r - n;
    if (o < 2.6) continue;
    let s = Math.max(1, Math.round(o / 4.1)),
      c = (o - (s - 1) * 0.13) / s;
    (c > 5.2 && ((s = Math.ceil(o / 5.2)), (c = (o - (s - 1) * 0.13) / s)),
      c < 3 &&
        ((s = Math.max(1, Math.floor(o / 3))), (c = (o - (s - 1) * 0.13) / s)));
    let l = n;
    for (let n = 0; n < s; n++) {
      let o =
          n === s - 1
            ? Math.max(2.8, r - l)
            : Math.max(3, Math.min(5, c + (i() - 0.5) * 0.35)),
        u = 5 + i() * 1.9,
        d = i() > 0.62 ? 3 : 2,
        f = d === 3 ? 8.5 + i() * 0.5 : 5.9 + i() * 0.5,
        p = i(),
        m = p < 0.55 ? I.plaster : p < 0.8 ? I.plasterWarm : I.brick,
        h = i(),
        g = h < 0.72 ? L.gray : h < 0.9 ? L.teal : L.red,
        _ = i(),
        v = _ < 0.45 ? I.roofRed : _ < 0.78 ? I.roofTeal : I.redDeep;
      (a.push(
        G(e, {
          side: t,
          z: l + o / 2,
          w: o,
          d: u,
          h: f,
          floors: d,
          seed: Math.floor(i() * 9e4) + (t > 0 ? 5e3 : 2e4),
          wall: m,
          roof: g,
          awning: v,
          lanterns: i() < 0.38,
        }),
      ),
        (l += o + 0.13));
    }
  }
  return a;
}
async function $() {
  let e = new u(),
    t = te({ radius: 52, depth: 8.5, top: `stone`, topColor: 9801088 });
  ((t.userData.radius = 52),
    ae(t),
    e.add(t),
    H(e, 47.8, 50.2, C.stoneGray, 0, 0, 0.032),
    V(e, 6.8, C.stoneGray, P(43), 43, 0.04),
    V(e, 6.8, C.stoneGray, P(-43), -43, 0.04));
  let n = [];
  for (let e = -41; e <= 41.01; e += 4) n.push({ x: P(e), z: e });
  (m(e, n, j, 9741214, 0.06), m(e, n, 0.1, 7240309, 0.072));
  for (let t = -38; t <= 38; t += 6)
    B(e, 6.6, 0.06, 8227460, P(t), t, 0.075, F(t));
  for (let t = -39; t <= 39; t += 4)
    for (let n of [-1, 1])
      B(e, 0.55, 4.15, C.stoneGray, P(t) + n * 3.32, t, 0.068, F(t));
  let r = J(e);
  (Y(e, -1, -30, 14), Y(e, 1, 20.5, 14), Y(e, 1, -22.5, 12));
  let i = Q(
      e,
      -1,
      [
        [-17.7, 9.7],
        [-31.7, -28.3],
      ],
      20261124,
    ),
    a = Q(
      e,
      1,
      [
        [19.1, 21.9],
        [-23.9, -21.1],
      ],
      20261125,
    ),
    o = [...i, ...a];
  (Z(e, -1, -38.5, -19.5), Z(e, -1, 11.5, 38.5), Z(e, 1, -38.5, 38.5));
  for (let t of [-1, 1]) for (let n of [-30, 6, 32]) ie(e, t, n);
  for (let t = 0; t < 18; t++) {
    let n = (t / 18) * Math.PI * 2 + 0.17,
      r = 44 + (t % 3) * 1.6,
      i = Math.cos(n) * r,
      a = Math.sin(n) * r;
    Math.abs(i) < 12 ||
      (w(e, 4.2, 7314004, i, a, 0.08),
      p(e, i, a, { s: 0.7 + (t % 3) * 0.1, kind: t % 2 ? `broad` : `round` }));
  }
  let s = re([
      `老长沙臭豆腐`,
      `糖油粑粑`,
      `茶香小铺`,
      `口味虾馆`,
      `湘绣坊`,
      `长沙米粉`,
    ]),
    c = [
      { side: -1, z: -35, text: `老长沙臭豆腐` },
      { side: 1, z: -8, text: `糖油粑粑` },
      { side: -1, z: -25, text: `茶香小铺` },
      { side: 1, z: 6, text: `口味虾馆` },
      { side: -1, z: 16, text: `湘绣坊` },
      { side: 1, z: 29, text: `长沙米粉` },
    ],
    l = new Set();
  for (let e of c) {
    let t = null,
      n = 1e9;
    for (let r of o) {
      if (r.side !== e.side || l.has(r)) continue;
      let i = Math.abs(r.z - e.z);
      i < n && ((n = i), (t = r));
    }
    t && (K(t, e.text, s), l.add(t));
  }
  for (let e of [3, 9, 16, 23, 31]) {
    let t = o[e];
    t &&
      (E(
        t.group,
        0.46,
        1.55,
        0.055,
        I.redDeep,
        t.w / 2 - 0.08,
        2.35,
        t.d / 2 + 0.58,
      ),
      E(t.group, 0.1, 1.55, 0.02, I.gold, t.w / 2 - 0.08, 2.35, t.d / 2 + 0.61),
      E(
        t.group,
        0.06,
        1.7,
        0.06,
        I.woodDark,
        t.w / 2 - 0.08,
        2.42,
        t.d / 2 + 0.48,
      ));
  }
  let d = b(`太平街`, { w: 3.5, h: 0.95, y: 0, z: 0, size: 0.66 });
  (q(e, -41.5, 1, d), q(e, 41.5, -1, d.clone()));
  let f = [
    { side: 1, z: -34 },
    { side: -1, z: -26 },
    { side: 1, z: -13 },
    { side: -1, z: 14 },
    { side: 1, z: 26 },
    { side: -1, z: 33 },
    { side: 1, z: 38 },
  ];
  for (let t of f) {
    let n = P(t.z),
      r = (t.side > 0 ? -Math.PI / 2 : Math.PI / 2) + F(t.z),
      i = t.side > 0 ? I.roofRed : I.roofTeal,
      a = O(e, n + t.side * 2.72, t.z, r, C.roofRed);
    a.children[2].material = i;
    for (let e = 0; e < 3; e++)
      E(
        a,
        0.42,
        0.2,
        0.36,
        e === 1 ? I.gold : I.woodDark,
        -0.82 + e * 0.72,
        1.32,
        0.18,
      );
    (h(a, 0.24, 0.24, 0.18, I.plaster, 0.55, 1.31, -0.3, 10),
      h(a, 0.2, 0.2, 0.16, I.plaster, 0.55, 1.47, -0.3, 10));
  }
  let g = [
    [-41, -18, 1.2],
    [41, -10, 1.1],
    [-39, 20, 1.25],
    [40, 24, 1.05],
    [-26, 38, 1.15],
    [28, 36, 1.2],
    [-35, 30, 1],
    [32, 29, 1.1],
  ];
  for (let [t, n, r] of g)
    (h(e, 1.28, 1.42, 0.34, I.stoneGray, t, 0.17, n, 10),
      p(e, t, n, { s: r, kind: r > 1.15 ? `broad` : `pine` }));
  T(e, P(43) + 6.4, 42.2, 1);
  let _ = [
      [-1.9, -37],
      [1.6, -33],
      [-2.2, -24],
      [2, -16],
      [-1.2, -10],
      [1.4, -2],
      [-2, 4],
      [1.8, 11],
      [-1.5, 17],
      [2.2, 23],
      [-1, 30],
      [1.5, 36],
      [0.4, 40],
    ],
    v = [C.redDeep, C.leafLight, C.orange, C.leafDark, C.wood, C.woodLight];
  _.forEach(([t, n], r) => {
    let i = 0.92 + (r % 4) * 0.045;
    (S(e, P(n) + t, n, { s: i, color: v[r % v.length], ry: (r * 1.7) % 6.28 }),
      r % 4 == 1 && x(e, 0.36, 0.24, I.woodLight, P(n) + t, 1.58 * i, n, 8));
  });
  let y = [
    [r.xf - 6.2, r.zc + 4.2],
    [r.xf - 10.4, r.zc - 1.2],
    [r.xf - 4.2, r.zc + 7.4],
  ];
  y.forEach(([t, n], r) =>
    S(e, t, n, { s: 1, color: v[(r + 2) % v.length], ry: r * 2.1 }),
  );
  for (let t of [-36, -26, -16, -5, 7, 18, 29, 37]) {
    let n = P(t);
    ee(e, n - 3.3, t, n + 3.3, t, t === 37 ? 6 : 7, 3.8);
  }
  return (
    (e.userData.focus = k),
    (e.userData.hidePod = !0),
    (e.userData.round6 = !0),
    (e.userData.stats = {
      shops: o.length,
      westShops: i.length,
      eastShops: a.length,
      stalls: f.length,
      trees: g.length + 3,
      people: _.length + y.length,
      signs: c.length,
    }),
    oe(e),
    e
  );
}
function ae(e) {
  let t = v(C.soilDark, { rough: 1 }),
    n = v(C.rock, { rough: 1 });
  e.traverse((e) => {
    if (!e.isMesh) return;
    let r = e.material;
    if (!r || !r.isMeshStandardMaterial) return;
    let i = r.color.getHex();
    i === C.soilDark ? (e.material = t) : i === C.rock && (e.material = n);
  });
}
function oe(e) {
  let t = new Map();
  e.traverse((e) => {
    if (!e.isMesh) return;
    let n = e.material;
    if (
      !n ||
      Array.isArray(n) ||
      !n.isMeshStandardMaterial ||
      n.map ||
      n.transparent
    )
      return;
    let r = [
      n.color.getHexString(),
      n.roughness.toFixed(3),
      n.metalness.toFixed(3),
      +!!n.flatShading,
      n.emissive ? n.emissive.getHexString() : `0`,
      n.emissiveIntensity == null ? `` : n.emissiveIntensity.toFixed(2),
      n.side,
    ].join(`|`);
    t.has(r) ? (e.material = t.get(r)) : t.set(r, n);
  });
}
var se = $;
export { k as FOCUS, $ as build, se as buildTaiping };

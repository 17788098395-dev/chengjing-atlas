import {
  B as e,
  C as t,
  E as n,
  F as r,
  H as i,
  M as a,
  O as o,
  R as s,
} from "./index-B4hg1884.js";
import {
  a as c,
  n as l,
  r as u,
  s as d,
  t as f,
} from "./materials-XGWtRqu5.js";
import { n as p, t as m } from "./roof-C8oXb6Q0.js";
import { n as h, r as g, t as _ } from "./osm-Dp4eb1iV.js";
import {
  $ as v,
  D as y,
  I as b,
  L as x,
  U as S,
  V as C,
  X as w,
  Y as T,
  et as E,
  i as D,
  k as O,
  ot as k,
  p as A,
  z as j,
} from "./three-vendor-DY0bgGWj.js";
import {
  a as M,
  c as N,
  i as P,
  l as F,
  o as I,
  s as L,
} from "./parts-CgHfPf_A.js";
var R = (e) =>
    Array.isArray(e.poly) && e.poly.length >= 3 ? g(e.poly) : [0, 0],
  z = 4156234,
  B = 6778473,
  ee = 4936270,
  te = 4872803,
  V = (e, t = 6) => u(`stone`, { color: e, roughness: 0.95, repeat: t }),
  H = (e) => u(`plaster`, { color: e, roughness: 0.92, repeat: 3 }),
  U = (e) => u(`wood`, { color: e, roughness: 0.88, repeat: 1 }),
  W = (e, t = 4) => u(`brick`, { color: e, roughness: 0.95, repeat: t }),
  G = (e) => u(`tile`, { color: e, roughness: 0.88, repeat: 4 }),
  K = null,
  q = null,
  J = [],
  ne = new j({
    color: 2761504,
    emissive: 16764810,
    emissiveIntensity: 1.15,
    roughness: 0.62,
    side: 2,
  });
function Y(e) {
  let t = l(e);
  return (
    t.traverse((e) => {
      e.isMesh && e.material && e.material.emissive && (e.material = ne);
    }),
    t
  );
}
function re() {
  if (q) return q;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.58)`),
    n.addColorStop(0.45, `rgba(0,0,0,0.34)`),
    n.addColorStop(0.78, `rgba(0,0,0,0.12)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (K = new A(e)),
    (K.colorSpace = w),
    (q = new x({
      map: K,
      transparent: !0,
      opacity: 0.92,
      depthWrite: !1,
      side: 2,
      color: 16777215,
    })),
    q
  );
}
function X(e, t, n, r, i = 0.02, a = 0) {
  J.push([e, t, n, r, i, a]);
}
function Z(e = 0) {
  if (!J.length) return null;
  let t = [];
  for (let [n, r, i, a, o, s] of J) {
    let c = new S(n, r);
    (c.rotateX(-Math.PI / 2),
      s && c.rotateY(s),
      c.translate(i, o + e, a),
      t.push(c));
  }
  let n = D(t, !1),
    r = new b(n, re());
  return ((r.renderOrder = 1), (r.receiveShadow = !1), (J.length = 0), r);
}
var ie = [
  `陈麻花`,
  `山城小汤圆`,
  `老火锅`,
  `酸辣粉`,
  `毛血旺`,
  `豆花饭`,
  `吊脚楼茶铺`,
  `两江游`,
];
function ae({
  w: e,
  d: t,
  x: n = 0,
  z: r = 0,
  y: i = -0.55,
  color: a = 2909816,
}) {
  let o = new b(
    new S(e, t, 1, 1),
    u(`water`, {
      color: a,
      roughness: 0.22,
      metalness: 0.15,
      repeat: Math.max(6, Math.round(e / 40)),
    }),
  );
  return (
    (o.rotation.x = -Math.PI / 2),
    o.position.set(n, i, r),
    (o.receiveShadow = !0),
    o
  );
}
function oe({ len: e = 10, h: t = 0.95, gap: r = 1.6, mat: i = null }) {
  let a = new O(),
    o = i || U(9067576),
    s = Math.max(2, Math.round(e / r) + 1);
  for (let r = 0; r < s; r++) {
    let i = -e / 2 + (r * e) / (s - 1);
    a.add(n(0.13, t, 0.13, o, i, t / 2, 0));
  }
  return (
    a.add(n(e, 0.1, 0.16, o, 0, t - 0.05, 0)),
    a.add(n(e, 0.08, 0.12, o, 0, t * 0.45, 0)),
    a
  );
}
function Q({ len: e = 20, h: t = 1.05, step: r = 2.4, mat: i = null }) {
  let a = new O(),
    o = i || V(12169632, 3),
    s = Math.max(2, Math.round(e / r));
  for (let r = 0; r <= s; r++) {
    let i = -e / 2 + (r * e) / s;
    a.add(n(0.24, t + 0.2, 0.24, o, i, (t + 0.2) / 2, 0));
  }
  return (
    a.add(n(e, 0.16, 0.22, o, 0, t, 0)),
    a.add(n(e, t * 0.5, 0.1, o, 0, t * 0.46, 0)),
    a
  );
}
function $({ x: e = 0, z: t = 0, ry: r = 0, s: i = 1 }) {
  let a = new O(),
    o = U(10119746),
    s = U(6044196);
  (a.add(n(2.2, 0.12, 0.6, o, 0, 0.44, 0)),
    a.add(n(2.2, 0.46, 0.1, o, 0, 0.7, -0.24)));
  for (let e of [-0.85, 0.85]) a.add(n(0.14, 0.44, 0.55, s, e, 0.22, 0));
  return (a.position.set(e, 0, t), (a.rotation.y = r), a.scale.setScalar(i), a);
}
function se({ x: e, z: t, r: n = 2.2, h: r = 0.55, seed: i = 1 }) {
  let a = new O();
  return (
    a.add(o(n, n, r, V(12629666, 3), 0, r / 2, 0, 16)),
    a.add(
      o(
        n - 0.38,
        n - 0.38,
        0.14,
        u(`plaster`, { color: 7309902, roughness: 0.95, repeat: 2 }),
        0,
        r + 0.02,
        0,
        16,
      ),
    ),
    a.add(P({ x: 0, z: 0, h: 4.6, seed: i })),
    a.position.set(e, 0, t),
    a
  );
}
function ce({
  x: e = 0,
  z: t = 0,
  ry: r = 0,
  w: i = 11,
  h: a = 7.4,
  text: s = `洪崖洞`,
  color: l = B,
}) {
  let u = new O(),
    d = U(9321259);
  for (let e of [-1, 1])
    (u.add(n(1.3, 0.4, 1.3, V(11576981, 2), e * i * 0.4, 0.2, 0)),
      u.add(o(0.34, 0.42, a, d, e * i * 0.4, a / 2, 0, 10)));
  (u.add(n(i, 0.55, 0.8, U(3104602), 0, a - 0.5, 0)),
    u.add(n(i * 0.8, 0.4, 0.6, U(3104602), 0, a - 1.1, 0)));
  let f = p({
    w: i + 2,
    d: 4.6,
    h: 1.6,
    overhang: 0.9,
    color: l,
    curve: 0.44,
    rows: 6,
    cols: 16,
  });
  ((f.position.y = a - 0.22), u.add(f));
  let m = c({ text: s, w: 3.4, h: 1.1 });
  return (
    m.position.set(0, a - 2.1, 0.46),
    u.add(m),
    u.position.set(e, 0, t),
    (u.rotation.y = r),
    u
  );
}
function le({
  levels: e = 11,
  w0: t = 46,
  wStep: r = 1.5,
  d0: i = 34,
  dStep: s = 1,
  tierGap: l = 7.05,
  wallH: u = 3.9,
  y0Base: d = 0.6,
  seed: f = 1,
  roofColors: m = [z, B, ee],
}) {
  let h = new O(),
    g = H(15259056),
    _ = H(14469026),
    v = H(15326400),
    y = U(9067576),
    b = U(6044196),
    x = U(9321259);
  for (let S = 0; S < e; S++) {
    let C = d + S * l,
      w = t - S * r,
      T = i - S * s,
      E = -i / 2 + S * s,
      D = E + T / 2,
      O = m[S % m.length],
      k = [g, _, v][S % 3],
      A = S === e - 1;
    (h.add(n(w + 2.4, 0.42, T + 2.2, b, 0, C, D)),
      h.add(n(w, u, 0.9, k, 0, C + u / 2, D + T / 2 - 0.45)));
    for (let e of [-1, 1])
      h.add(n(0.9, u, T, k, e * (w / 2 - 0.45), C + u / 2, D));
    let j = V(11050893, 7);
    h.add(n(w + 0.4, 0.52, 1.2, j, 0, C + 0.26, D + T / 2 - 0.5));
    for (let e of [-1, 1])
      h.add(n(0.34, 0.52, T + 0.3, j, e * (w / 2 + 0.08), C + 0.26, D));
    (h.add(n(w + 0.5, 0.2, 0.62, x, 0, C + u * 0.62, E + 0.2)),
      h.add(n(w + 0.5, 0.14, 0.56, x, 0, C + 0.52, E + 0.18)));
    let M = Math.max(3, Math.round(w / 6)),
      N = w / M;
    for (let e = 0; e < M; e++) {
      let t = Y({ w: N * 0.74, h: Math.min(2.7, u * 0.68), cols: 5, rows: 4 });
      (t.position.set(-w / 2 + (e + 0.5) * N, C + u * 0.55, E + 0.55),
        (t.rotation.y = Math.PI),
        h.add(t));
    }
    for (let e = 0; e <= M; e++)
      (h.add(o(0.15, 0.18, u, x, -w / 2 + e * N, C + u / 2, E + 0.3, 8)),
        e > 0 &&
          e < M &&
          h.add(
            n(0.32, u * 0.9, 0.22, x, -w / 2 + e * N, C + u * 0.45, E + 0.24),
          ));
    (h.add(n(w + 2.6, 0.3, 2.6, y, 0, C - 0.08, E - 1.5)),
      h.add(n(w, 0.24, 0.2, x, 0, C + u * 0.44, E + 0.26)),
      h.add(n(w, 0.22, 0.2, x, 0, C + u * 0.8, E + 0.26)));
    for (let e = 0; e <= M; e++)
      h.add(n(0.18, 0.22, 1.6, b, -w / 2 + e * N, C + u - 0.16, E - 0.7));
    let P = oe({ len: w + 2.6, h: 0.95 });
    (P.position.set(0, C + 0.06, E - 2.68), h.add(P));
    for (let e of [-1, 1])
      h.add(
        o(
          0.16,
          0.2,
          Math.max(1.4, l - 1.1),
          b,
          e * (w / 2 + 0.9),
          C - l / 2,
          E - 2.6,
          6,
        ),
      );
    for (let e of [-1, 0, 1])
      h.add(a({ x: e * (w / 2 - 1.6), y: C + u + 0.12, z: E - 1.5, s: 0.75 }));
    let F = p({
      w,
      d: T + 1.8,
      h: A ? 3.4 : 1.95,
      overhang: 1.15,
      color: O,
      curve: A ? 0.42 : 0.3,
      rows: A ? 7 : 5,
      cols: Math.max(8, Math.round(w * 0.42)),
      finial: A,
      finialH: A ? 2.2 : 0,
    });
    if ((F.position.set(0, C + u, D), h.add(F), S % 3 == 1)) {
      let e = c({
        text: ie[(S + f) % ie.length],
        w: Math.min(5.2, w * 0.26),
        h: 0.92,
        bg: 2759698,
        fg: 15123833,
      });
      (e.position.set(-w * 0.24, C + u - 1, E - 0.02),
        (e.rotation.y = Math.PI),
        h.add(e));
    }
  }
  return h;
}
function ue(e) {
  let a = new O(),
    l = N({ w: 470, d: 300, color: 11576979 });
  (l.position.set(0, 0, 96), a.add(l));
  let f = N({ w: 470, d: 100, color: 11051151 });
  (f.position.set(0, 0, -300),
    a.add(f),
    a.add(ae({ w: 470, d: 198, x: 0, z: -153, color: 2909816 })),
    a.add(n(470, 1.6, 2.2, V(10327171, 10), 0, -0.7, -54.2)));
  let p = u(`stone`, { color: 9406070, roughness: 0.98, repeat: 14 });
  for (let e = 0; e < 6; e++)
    a.add(n(470, 64 / 6, 3.4, p, 0, (64 / 6) * (e + 0.5), 16.5 + e * 1.7));
  let m = N({ w: 470, d: 232, color: 11971737 });
  (m.position.set(0, 64, 132), a.add(m));
  let g = s(470, 15, { color: 10327172, cell: 0.72 });
  if ((g.position.set(0, 64.06, 26), a.add(g), e)) {
    let t = _(e, { radiusMeters: 165, y: 0.03 });
    a.add(t.group);
    let n = [],
      r = [];
    for (let e of t.buildings) {
      let [t, i] = R(e);
      i < -52 || (Math.abs(t) < 50 && i < 34) || (i > 16 ? r : n).push(e);
    }
    if (
      (n.length && a.add(h(n, { style: `modern`, detail: `near` })), r.length)
    ) {
      let e = h(r, { style: `ancient`, detail: `near` });
      ((e.position.y = 64), a.add(e));
    }
    let i = (e, t) => {
      for (let n of e) {
        if (!Array.isArray(n.poly) || n.poly.length < 3) continue;
        let e = 1 / 0,
          r = -1 / 0,
          i = 1 / 0,
          a = -1 / 0;
        for (let t of n.poly)
          (t[0] < e && (e = t[0]),
            t[0] > r && (r = t[0]),
            t[1] < i && (i = t[1]),
            t[1] > a && (a = t[1]));
        X(
          Math.max(2.4, (r - e) * 1.18),
          Math.max(2.4, (a - i) * 1.18),
          (e + r) / 2,
          (i + a) / 2,
          t,
        );
      }
    };
    (i(n, 0.04), i(r, 64.04));
  }
  a.add(n(50, 1.3, 38, V(10985100, 8), 0, 0.1, 0));
  let v = le({
    levels: 11,
    w0: 46,
    wStep: 1.5,
    d0: 34,
    dStep: 1,
    tierGap: 6.35,
    seed: 3,
  });
  ((v.name = `landmark`), a.add(v));
  let y = c({ text: `洪崖洞`, w: 6.2, h: 1.9, bg: 2365970, fg: 15254647 });
  (y.position.set(0, 46.9, -10.15), (y.rotation.y = Math.PI), a.add(y));
  let b = le({
    levels: 5,
    w0: 22,
    wStep: 2,
    d0: 17,
    dStep: 1.2,
    tierGap: 5,
    seed: 7,
  });
  (b.position.set(50, 0, 2), a.add(b));
  let x = le({
    levels: 4,
    w0: 18,
    wStep: 2.2,
    d0: 15,
    dStep: 1.4,
    tierGap: 4.6,
    seed: 11,
  });
  (x.position.set(-52, 0, 4), a.add(x));
  let S = s(230, 42, { color: 11642773, cell: 0.85 });
  (S.position.set(0, 0.06, -34), a.add(S));
  for (let e = -110; e <= 110; e += 12)
    a.add(n(4.6, 0.04, 0.36, t.white, e, 0.1, -46));
  let C = Q({ len: 232, h: 1, step: 2.5 });
  (C.position.set(0, 0.05, -53), a.add(C));
  for (let e of [-1, 1]) {
    let t = d({ w: 9, steps: 7, rise: 0.2, tread: 0.36 });
    (t.position.set(e * 66, -1.2, -54), (t.rotation.x = 0), a.add(t));
  }
  a.add(ce({ x: 0, z: -26.5, text: `洪崖洞` }));
  for (let e of [-1, 1])
    a.add(F({ x: e * 7.4, z: -23.4, ry: e > 0 ? -0.5 : 0.5, s: 1.35 }));
  let w = new O(),
    T = u(`stone`, { color: 12104356, roughness: 0.9, repeat: 8 }),
    E = u(`stone`, { color: 10787722, roughness: 0.95, repeat: 4 });
  (w.add(n(19, 1.4, 210, T, 0, 15, -140)),
    w.add(
      n(
        20.6,
        0.5,
        210,
        u(`stone`, { color: 10261636, roughness: 0.9, repeat: 8 }),
        0,
        16,
        -140,
      ),
    ));
  for (let e of [20, -60, -130, -210]) w.add(n(6, 15, 7, E, 0, 7.5, e));
  for (let e of [-1, 1]) {
    let t = n(
      2.4,
      44,
      3.2,
      u(`stone`, { color: 12893614, roughness: 0.88, repeat: 4 }),
      e * 6.4,
      37,
      -118,
    );
    ((t.rotation.z = e * 0.055), w.add(t));
  }
  w.add(
    n(
      14,
      3.2,
      3.4,
      u(`stone`, { color: 12893614, roughness: 0.88, repeat: 4 }),
      0,
      58,
      -118,
    ),
  );
  let D = u(`stone`, {
    color: 14209732,
    roughness: 0.5,
    metalness: 0.4,
    repeat: 1,
  });
  for (let e = 0; e < 9; e++)
    for (let t of [1, -1]) {
      let r = 24 + e * 8,
        i = n(0.14, 0.14, r, D, t * 6.4, 52 - e * 1.1, -118 + (r / 2) * t),
        a = Math.atan2(16, r);
      ((i.rotation.x = t * a * 0.9), w.add(i));
    }
  (w.position.set(62, 0, 0), a.add(w));
  let k = r(19),
    A = u(`stone`, {
      color: 9212054,
      roughness: 0.78,
      metalness: 0.06,
      repeat: 8,
    });
  for (let e = 0; e < 7; e++) {
    let t = -186 + e * 60 + k() * 12,
      n = 38 + k() * 62;
    a.add(
      i({ w: 15 + k() * 6, d: 15 + k() * 6, h: n, crown: n > 78, glass: A })
        .translateX(t)
        .translateY(0)
        .translateZ(-296 - k() * 24),
    );
  }
  for (let [e, t, r, i] of [
    [-40, -170, 0.1, 1.1],
    [96, -196, -0.2, 0.9],
  ]) {
    let o = new O(),
      s = U(7291686);
    o.add(n(30, 2, 8.6, s, 0, 1, 0));
    for (let e = 0; e < 3; e++)
      o.add(
        n(
          26 - e * 4,
          2.2,
          7.4 - e * 1.2,
          u(`plaster`, { color: 15261903, roughness: 0.85, repeat: 2 }),
          -1 - e,
          3.1 + e * 2.3,
          0,
        ),
      );
    (o.add(
      n(
        28,
        0.4,
        8.9,
        u(`tile`, { color: te, roughness: 0.9, repeat: 3 }),
        0,
        2.1,
        0,
      ),
    ),
      o.position.set(e, -0.3, t),
      (o.rotation.y = r),
      o.scale.setScalar(i),
      a.add(o));
  }
  for (let e = 0; e < 14; e++)
    a.add(
      P({
        x: -104 + e * 16,
        z: -37 + (e % 2) * 3,
        h: 7 + (e % 3),
        seed: e + 2,
      }),
    );
  for (let e of [-88, -52, -18, 18, 52, 88])
    a.add(
      M({
        x: e,
        z: -26 + (Math.abs(e) % 3),
        ry: Math.PI,
        seed: Math.abs(e) % 5,
      }),
    );
  for (let e of [-84, -42, 0, 42, 84])
    a.add(I({ x0: e, z0: -52, x1: e, z1: -16, count: 8, y: 5.6, s: 0.95 }));
  for (let e of [-64, -30, 30, 64])
    (a.add($({ x: e, z: -49, ry: Math.PI })),
      a.add($({ x: e + 8, z: -49, ry: Math.PI })));
  for (let e of [-70, -20, 30, 80])
    a.add(se({ x: e, z: -20, r: 2.4, seed: Math.abs(e) }));
  let j = V(10130047, 3);
  for (let e = -104; e <= 104; e += 26)
    a.add(o(0.32, 0.42, 0.95, j, e, 0.48, -51.4, 10));
  (X(58, 46, 0, 0, 0.04), X(29, 24, 50, 2, 0.04), X(25, 22, -52, 4, 0.04));
  let L = Z();
  return (L && a.add(L), a);
}
function de({ r: e = 1.15 }) {
  let t = new O(),
    r = u(`plaster`, { color: 15919830, roughness: 0.55, repeat: 1 }),
    i = u(`wood`, { color: 2827808, roughness: 0.6, repeat: 1 });
  t.add(o(e, e, 0.16, r, 0, 0, 0, 24).rotateX(Math.PI / 2));
  let a = new b(
    new k(e * 0.98, 0.07, 6, 26),
    u(`stone`, { color: 12890500, roughness: 0.45, metalness: 0.5, repeat: 1 }),
  );
  t.add(a);
  for (let r = 0; r < 12; r++) {
    let a = (r / 12) * Math.PI * 2;
    t.add(
      n(
        0.07,
        0.2,
        0.06,
        i,
        Math.cos(a) * e * 0.82,
        Math.sin(a) * e * 0.82,
        0.1,
      ),
    );
  }
  let s = n(0.09, e * 0.52, 0.05, i, 0, e * 0.24, 0.12);
  ((s.rotation.z = -0.6), t.add(s));
  let c = n(0.07, e * 0.76, 0.05, i, 0, e * 0.34, 0.14);
  return ((c.rotation.z = 0.9), t.add(c), t);
}
function fe(e, r = {}) {
  let a = new O();
  if ((a.add(N({ w: 430, d: 430, color: 11971479 })), e)) {
    let t = _(e, { radiusMeters: 205, y: 0.03 });
    a.add(t.group);
    let n = t.buildings
      .filter((e) => {
        let [t, n] = R(e);
        return !(
          Math.hypot(t, n) <= 32 ||
          Math.abs(t) < 18 ||
          Math.abs(n) < 18
        );
      })
      .map((e) => {
        let t = e.height ?? 9,
          n = t <= 12 ? 17 + ((e.area ?? 200) % 9) * 2.6 : Math.min(190, t);
        return { ...e, height: n };
      });
    a.add(h(n, { style: `modern`, detail: `near`, clip: r.clip }));
  }
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2,
      n = s(31, 136, { color: 11774100, cell: 0.78 });
    ((n.rotation.z = -t),
      n.position.set(Math.cos(t) * 92, 0.055, Math.sin(t) * 92),
      a.add(n));
    let r = s(3.2, 136, { color: 10984584, cell: 0.6 });
    ((r.rotation.z = -t),
      r.position.set(Math.cos(t) * 92, 0.065, Math.sin(t) * 92),
      a.add(r));
  }
  let l = new b(
    new T(17, 30, 64),
    u(`stone`, { color: 12432288, roughness: 0.92, repeat: 10 }),
  );
  ((l.rotation.x = -Math.PI / 2),
    (l.position.y = 0.06),
    (l.receiveShadow = !0),
    a.add(l));
  let d = new O();
  d.name = `landmark`;
  let f = u(`plaster`, { color: 15326660, roughness: 0.86, repeat: 3 }),
    g = u(`stone`, { color: 13222060, roughness: 0.93, repeat: 4 });
  for (let e = 0; e < 3; e++)
    d.add(o(7.4 - e * 0.7, 7.4 - e * 0.7, 0.44, g, 0, 0.22 + e * 0.44, 0, 8));
  (d.add(
    o(
      4.5,
      4.8,
      1.9,
      u(`stone`, { color: 12893095, roughness: 0.9, repeat: 3 }),
      0,
      2.27,
      0,
      8,
    ),
  ),
    d.add(o(4.9, 4.9, 0.3, g, 0, 3.1, 0, 8)),
    d.add(o(2.7, 3.2, 13.3, f, 0, 9.9, 0, 8)));
  for (let [e, t] of [
    [0, `解放碑`],
    [Math.PI, `人民解放纪念碑`],
    [Math.PI / 2, `抗战胜利纪功碑`],
    [-Math.PI / 2, `一九五零`],
  ]) {
    let n = c({ text: t, w: 1.5, h: 4.6, bg: 14207400, fg: 4864548 });
    (n.position.set(Math.sin(e) * 3.35, 10.6, Math.cos(e) * 3.35),
      (n.rotation.y = e),
      d.add(n));
  }
  let v = 17.3;
  d.add(
    o(
      3.35,
      3.35,
      2.5,
      u(`plaster`, { color: 14865074, roughness: 0.85, repeat: 2 }),
      0,
      v,
      0,
      8,
    ),
  );
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2,
      n = de({ r: 1.25 });
    (n.position.set(Math.sin(t) * 3.4, v, Math.cos(t) * 3.4),
      (n.rotation.y = t),
      d.add(n));
  }
  let y = m({
    w: 6.6,
    d: 6.6,
    h: 1.5,
    overhang: 1.2,
    color: B,
    curve: 0.42,
    rows: 6,
    cols: 16,
  });
  ((y.position.y = 18.55),
    d.add(y),
    d.add(
      o(
        2.5,
        2.6,
        1.9,
        u(`plaster`, { color: 14865074, roughness: 0.85, repeat: 2 }),
        0,
        20.2,
        0,
        8,
      ),
    ));
  for (let e of [-1, 1]) {
    let t = Y({ w: 1.1, h: 1.2, cols: 3, rows: 2 });
    (t.position.set(0, 20.2, e * 2.45),
      e < 0 && (t.rotation.y = Math.PI),
      d.add(t));
  }
  let x = p({
    w: 6.2,
    d: 6.2,
    h: 2.4,
    overhang: 1.1,
    color: z,
    curve: 0.45,
    rows: 7,
    cols: 12,
    finial: !0,
    finialH: 0.6,
  });
  ((x.position.y = 21.150000000000002),
    d.add(x),
    a.add(d),
    X(17.5, 17.5, 0, 0, 0.04));
  for (let [e, r, o, s] of [
    [104, 96, 11, 128],
    [128, -74, 12, 156],
    [-96, 112, 11, 142],
    [-134, -84, 10, 118],
    [74, -128, 11, 136],
    [-64, -146, 10, 104],
    [162, 40, 12, 168],
    [-170, 42, 11, 150],
  ]) {
    (a.add(
      i({ w: o, d: o, h: s, crown: s > 120 })
        .translateX(e)
        .translateZ(r),
    ),
      a.add(
        n(
          o * 1.4,
          9.5,
          o * 1.4,
          u(`stone`, { color: 11840151, roughness: 0.9, repeat: 6 }),
          e,
          4.75,
          r,
        ),
      ),
      a.add(
        n(
          o * 1.5,
          0.35,
          o * 1.5,
          u(`stone`, { color: 10261378, roughness: 0.92, repeat: 6 }),
          e,
          9.7,
          r,
        ),
      ));
    for (let i of [-1, 1])
      (a.add(n(o * 1.42, 0.22, 1.6, t.stoneDark, e, 4.2, r + o * 0.72 * i)),
        a.add(n(1.6, 0.22, o * 1.42, t.stoneDark, e + o * 0.72 * i, 4.2, r)));
    X(o * 1.7, o * 1.7, e, r, 0.04);
  }
  let S = 26.9,
    C = (e, t, n, r) => {
      let i = L({
        x0: 0,
        z: 0,
        count: 5,
        spacing: 9.4,
        depth: 10.5,
        faceZ: 1,
        seed: r,
      });
      ((i.rotation.y = n), i.position.set(e, 0, t), a.add(i));
    };
  for (let e of [92, -92])
    for (let t of [1, -1]) {
      let n = t > 0 ? Math.PI : 0,
        r = t > 0 ? { x: e, z: S } : { x: e, z: -26.9 };
      C(r.x, r.z, n, 21 + (e > 0 ? 0 : 3) + t);
    }
  for (let e of [92, -92])
    for (let t of [1, -1]) {
      let n = t > 0 ? -Math.PI / 2 : Math.PI / 2;
      C(t * S, e, n, 41 + (e > 0 ? 0 : 3) + t);
    }
  for (let e = 0; e < 4; e++) {
    let r = (e * Math.PI) / 2;
    for (let i = 34; i <= 158; i += 20)
      for (let o of [-11, 11]) {
        let s = Math.cos(r) * i - Math.sin(r) * o,
          c = Math.sin(r) * i + Math.cos(r) * o;
        (a.add(P({ x: s, z: c, h: 6.4 + (i % 3), seed: e + i })),
          a.add(n(2, 0.16, 2, t.stoneDark, s, 0.09, c)));
        for (let e of [-1, 1])
          (a.add(n(2.2, 0.26, 0.18, t.stone, s, 0.15, c + e * 1)),
            a.add(n(0.18, 0.26, 2.2, t.stone, s + e * 1, 0.15, c)));
      }
  }
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let e of [58, 104]) {
      let n = Math.cos(t) * e,
        r = Math.sin(t) * e;
      a.add(
        I({
          x0: n - Math.sin(t) * 13,
          z0: r + Math.cos(t) * 13,
          x1: n + Math.sin(t) * 13,
          z1: r - Math.cos(t) * 13,
          count: 6,
          y: 5.4,
          s: 0.85,
        }),
      );
    }
  }
  for (let [e, t] of [
    [20, -20],
    [-20, -20],
    [20, 20],
    [-20, 20],
    [0, -22],
    [22, 0],
    [-22, 0],
    [0, 22],
  ])
    a.add($({ x: e, z: t, ry: Math.atan2(e, t) }));
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2 + Math.PI / 4;
    for (let n of [19.6, 24.6])
      a.add(
        se({ x: Math.cos(t) * n, z: Math.sin(t) * n, r: 1.9, seed: e + n }),
      );
  }
  for (let [e, t, n] of [
    [34, -12, 0.4],
    [-34, 12, -0.4],
    [12, -34, 1.2],
    [-12, 34, -1.2],
    [40, 20, 0.8],
    [-40, -20, -0.8],
  ])
    a.add(M({ x: e, z: t, ry: n, seed: Math.abs(e + t) % 5 }));
  let w = Z();
  return (w && a.add(w), a);
}
function pe() {
  let e = new O(),
    t = W(12827562, 10),
    r = V(13353906, 5),
    i = new v();
  (i.moveTo(-22, 0),
    i.lineTo(22, 0),
    i.lineTo(22, 22),
    i.lineTo(-22, 22),
    i.closePath());
  let a = [
    [0, 7.2, 13],
    [-10.5, 5.6, 10],
    [10.5, 5.6, 10],
  ];
  for (let [e, t, n] of a) {
    let r = new C();
    (r.moveTo(e - t / 2, 0),
      r.lineTo(e - t / 2, n),
      r.absarc(e, n, t / 2, Math.PI, 0, !0),
      r.lineTo(e + t / 2, 0),
      r.closePath(),
      i.holes.push(r));
  }
  let s = new y(i, { depth: 24, bevelEnabled: !1, curveSegments: 18 });
  s.translate(0, 0, -12);
  let l = new b(s, t);
  ((l.rotation.y = -Math.PI / 2),
    (l.castShadow = !0),
    (l.receiveShadow = !0),
    e.add(l));
  for (let [t, n, i] of a) {
    let a = new b(new k(n / 2 + 0.26, 0.26, 6, 22, Math.PI), r);
    (a.position.set(12.02, i + 0.1, t), (a.rotation.y = Math.PI / 2), e.add(a));
  }
  e.add(n(26.6, 0.85, 46.6, r, 0, 22.42, 0));
  for (let [t, n, r, i] of [
    [46.6, 13.3, 0, Math.PI / 2],
    [46.6, -13.3, 0, Math.PI / 2],
    [26.6, 0, 23.3, 0],
    [26.6, 0, -23.3, 0],
  ]) {
    let a = Q({ len: t, h: 1.05, step: 2.5 });
    (a.position.set(n, 22.85, r), (a.rotation.y = i), e.add(a));
  }
  let u = c({ text: `朝天门`, w: 6.4, h: 2, bg: 2365970, fg: 15254647 });
  (u.position.set(12.12, 17.6, 0), (u.rotation.y = Math.PI / 2), e.add(u));
  let d = H(15127470),
    h = U(9321259),
    g = [
      {
        y: 22.85,
        h: 25.2,
        dx: 17.5,
        dz: 34,
        roofH: 6.6,
        over: 2.8,
        cols: 6,
        bays: 4,
      },
      {
        y: 54.65,
        h: 16,
        dx: 13,
        dz: 26,
        roofH: 5.6,
        over: 2.3,
        cols: 5,
        bays: 3,
      },
      {
        y: 74.85,
        h: 12,
        dx: 9.6,
        dz: 18,
        roofH: 5.6,
        over: 2.1,
        cols: 4,
        bays: 3,
      },
    ];
  return (
    g.forEach((t, r) => {
      let { y: i, h: a, dx: s, dz: c } = t;
      (e.add(n(s, a, c, d, 0, i + a / 2, 0)),
        e.add(n(s + 0.26, 0.26, c + 0.26, h, 0, i + a * 0.6, 0)),
        e.add(n(s + 0.18, 0.18, c + 0.18, h, 0, i + 0.55, 0)));
      for (let n = 0; n <= t.cols; n++) {
        let r = -c / 2 + 0.4 + (n * (c - 0.8)) / t.cols;
        for (let t of [-1, 1])
          e.add(o(0.32, 0.36, a, h, t * (s / 2 - 0.2), i + a / 2, r, 8));
      }
      for (let t = 0; t <= 3; t++) {
        let n = -s / 2 + 0.4 + (t * (s - 0.8)) / 3;
        for (let t of [-1, 1])
          e.add(o(0.32, 0.36, a, h, n, i + a / 2, t * (c / 2 - 0.2), 8));
      }
      for (let n = 0; n < t.bays; n++) {
        let r = -c / 2 + ((n + 0.5) * c) / t.bays,
          o = Y({
            w: Math.min(4.2, (c / t.bays) * 0.7),
            h: a * 0.52,
            cols: 6,
            rows: 5,
          });
        (o.position.set(s / 2 + 0.06, i + a * 0.5, r),
          (o.rotation.y = Math.PI / 2),
          e.add(o));
      }
      for (let t of [-1, 1])
        for (let n = 0; n < 2; n++) {
          let r = -s / 2 + ((n + 1) * s) / 3,
            o = Y({ w: Math.min(3.4, s * 0.3), h: a * 0.48, cols: 5, rows: 4 });
          (o.position.set(r, i + a * 0.5, t * (c / 2 + 0.06)),
            t < 0 && (o.rotation.y = Math.PI),
            e.add(o));
        }
      let l = r === 0 ? 12 : 9;
      for (let t = 0; t < l; t++) {
        let n = (t / l) * Math.PI * 2,
          r = 0.5;
        e.add(
          f({ width: 2.1, tiers: 2 })
            .translateX(
              Math.cos(n) *
                (s / 2 + 0.5) *
                (Math.abs(Math.cos(n)) > 0.5 ? 1 : r),
            )
            .translateZ(
              Math.sin(n) *
                (c / 2 + 0.5) *
                (Math.abs(Math.sin(n)) > 0.5 ? 1 : r),
            )
            .translateY(i + a - 0.2),
        );
      }
      if (r < g.length - 1) {
        let n = m({
          w: s,
          d: c,
          h: t.roofH,
          overhang: t.over,
          color: r === 0 ? z : B,
          curve: 0.42,
          rows: 7,
          cols: r === 0 ? 24 : 18,
        });
        ((n.position.y = i + a), e.add(n));
      } else {
        let n = p({
          w: s,
          d: c,
          h: t.roofH,
          overhang: t.over,
          color: z,
          curve: 0.46,
          rows: 8,
          cols: 16,
          finial: !0,
          finialH: 2.4,
        });
        ((n.position.y = i + a), e.add(n));
      }
    }),
    e
  );
}
function me(t) {
  let r = new O(),
    i = N({ w: 470, d: 470, color: 11708309 });
  (i.position.set(-65, 0, 0), r.add(i));
  let c = new v();
  (c.moveTo(95, 0), c.lineTo(470, -520), c.lineTo(470, 520), c.closePath());
  let l = new E(c);
  l.rotateX(-Math.PI / 2);
  let f = u(`water`, {
      color: 2844023,
      roughness: 0.22,
      metalness: 0.15,
      repeat: 14,
    }),
    p = new b(l, f);
  ((p.position.y = -0.55), (p.receiveShadow = !0), r.add(p));
  let m = s(126, 116, { color: 11905944, cell: 0.95 });
  (m.position.set(30, 0.05, 0), r.add(m));
  for (let e = -28; e <= 84; e += 8)
    r.add(
      n(
        0.5,
        0.04,
        112,
        u(`stone`, { color: 10984842, roughness: 0.95, repeat: 6 }),
        e,
        0.11,
        0,
      ),
    );
  let g = Q({ len: 116, h: 1.1, step: 2.4 });
  (g.position.set(86, 0.05, 0), (g.rotation.y = Math.PI / 2), r.add(g));
  for (let e of [-44, 0, 44]) {
    let t = d({ w: 16, steps: 9, rise: 0.22, tread: 0.42 });
    (t.position.set(90, -1.4, e), (t.rotation.y = Math.PI / 2), r.add(t));
  }
  if (t) {
    let e = _(t, { radiusMeters: 210, y: 0.03 });
    r.add(e.group);
    let n = e.buildings.filter((e) => {
      let [t, n] = R(e);
      return t > 83 ? !1 : t < -22 || Math.abs(n) > 62;
    });
    r.add(h(n, { style: `modern`, detail: `near` }));
  }
  let y = pe();
  ((y.name = `landmark`), r.add(y));
  for (let e of [-1, 1])
    (r.add(F({ x: 17, z: e * 15, ry: Math.PI / 2, s: 1.6 })),
      r.add(F({ x: 26, z: e * 15, ry: Math.PI / 2, s: 1.6 })));
  for (let e of [-1, 1]) {
    let t = new O();
    t.add(n(3.2, 9.5, 52, W(12367011, 8), 0, 4.75, 0));
    for (let e = 0; e < 17; e++)
      t.add(n(3.6, 1.5, 1.9, W(11774874, 6), 0, 10.2, -24 + e * 3));
    (t.add(n(3.8, 0.5, 52, V(12103840, 6), 0, 9.7, 0)),
      t.position.set(-4, 0, e * 50),
      r.add(t));
  }
  for (let e of [-9, -3, 3, 9]) r.add(a({ x: 13.6, y: 23.6, z: e, s: 1.35 }));
  for (let e of [-6, 6]) r.add(a({ x: 9.6, y: 40, z: e, s: 1 }));
  let x = (e, t) => {
    let r = new O();
    (r.add(n(e, 2, e * 0.3, U(7029542), 0, 1, 0)),
      r.add(n(e * 0.92, 0.5, e * 0.32, G(te), 0, 2.15, 0)));
    for (let t = 0; t < 3; t++)
      (r.add(
        n(
          e * (0.8 - t * 0.16),
          2.3,
          e * (0.26 - t * 0.04),
          u(`plaster`, { color: 15327953, roughness: 0.85, repeat: 2 }),
          -e * 0.06,
          3.5 + t * 2.4,
          0,
        ),
      ),
        r.add(
          n(
            e * (0.78 - t * 0.16),
            0.7,
            e * (0.24 - t * 0.04),
            u(`wood`, { color: 3815992, roughness: 0.5, repeat: 1 }),
            -e * 0.06,
            3.9 + t * 2.4,
            0,
          ),
        ));
    return (
      r.add(n(e * 0.2, 0.4, e * 0.2, G(B), e * 0.2, 10.4, 0)),
      r.scale.setScalar(t),
      r
    );
  };
  for (let [e, t, n, i, a] of [
    [168, -30, -0.12, 34, 1],
    [206, 46, 0.18, 40, 1.15],
    [142, 24, -0.05, 22, 0.8],
  ]) {
    let o = x(i, a);
    (o.position.set(e, -0.35, t), (o.rotation.y = n), r.add(o));
  }
  for (let e of [-30, 34]) {
    let t = new O();
    (t.add(n(9, 1.4, 22, U(6044196), 0, 0.7, 0)),
      t.add(
        n(
          8,
          2.4,
          16,
          u(`plaster`, { color: 14998731, roughness: 0.85, repeat: 2 }),
          0,
          2.6,
          0,
        ),
      ),
      t.add(n(8.6, 0.35, 16.6, G(B), 0, 3.95, 0)),
      t.position.set(108, -0.4, e),
      r.add(t));
  }
  for (let e = 0; e < 16; e++) {
    let t = -52 + e * 7;
    Math.abs(t) < 22 ||
      (r.add(P({ x: 62 + (e % 2) * 10, z: t, h: 7.5 + (e % 3), seed: e + 5 })),
      r.add(P({ x: -16 - (e % 2) * 8, z: t, h: 7 + (e % 2), seed: e + 30 })),
      r.add(P({ x: 40 + (e % 2) * 6, z: t, h: 6.6 + (e % 3), seed: e + 60 })));
  }
  for (let [e, t, n] of [
    [30, -30, 0.6],
    [30, 30, -0.6],
    [48, -20, 0.2],
    [48, 20, -0.2],
    [16, -34, 1],
    [16, 34, -1],
    [66, -38, 0.9],
    [66, 38, -0.9],
    [22, -46, 0.3],
    [22, 46, -0.3],
  ])
    r.add(M({ x: e, z: t, ry: n, seed: Math.abs(e + t) % 5 }));
  for (let e of [-48, -36, -24, 0, 24, 36, 48])
    r.add(I({ x0: 20, z0: e, x1: 76, z1: e, count: 8, y: 6, s: 0.95 }));
  let S = s(18, 118, { color: 11576980, cell: 0.66 });
  (S.position.set(81, 0.07, 0), r.add(S));
  for (let t of [-1, 1]) {
    let i = new O();
    (i.add(o(1.15, 1.35, 0.7, V(12761511, 4), 0, 0.35, 0, 8)),
      i.add(o(0.62, 0.86, 11.2, V(13814198, 4), 0, 6.3, 0, 8)),
      i.add(o(0.9, 0.9, 0.36, V(12761511, 4), 0, 12, 0, 8)),
      i.add(n(1.5, 1.1, 1.5, V(14077370, 3), 0, 12.9, 0)),
      i.add(
        e(
          0.55,
          u(`stone`, {
            color: 15251558,
            roughness: 0.42,
            metalness: 0.5,
            repeat: 1,
          }),
          0,
          13.8,
          0,
          12,
        ),
      ),
      i.position.set(79, 0, t * 52),
      r.add(i));
  }
  for (let [e, t] of [
    [40, -46],
    [40, 46],
    [58, -40],
    [58, 40],
    [-6, -46],
    [-6, 46],
  ])
    r.add($({ x: e, z: t, ry: Math.atan2(e - 30, t) }));
  for (let [e, t] of [
    [24, -46],
    [24, 46],
    [66, -48],
    [66, 48],
  ])
    r.add(se({ x: e, z: t, r: 2.6, seed: Math.abs(e + t) }));
  r.add(
    ce({
      x: -18,
      z: 0,
      ry: Math.PI / 2,
      w: 12,
      h: 7.8,
      text: `朝天门`,
      color: z,
    }),
  );
  let C = V(10261634, 3);
  for (let e = -46; e <= 46; e += 11.5)
    r.add(o(0.34, 0.46, 1, C, 87.5, 0.5, e, 10));
  (X(32, 52, 0, 0, 0.04), X(6.5, 58, -4, 50, 0.04), X(6.5, 58, -4, -50, 0.04));
  let w = Z();
  return (w && r.add(w), r);
}
var he = {
  buildHongyaDistrict: ue,
  buildJiefangbeiDistrict: fe,
  buildChaotianmenDistrict: me,
};
export {
  he as CHONGQING_HEROES,
  me as buildChaotianmenDistrict,
  ue as buildHongyaDistrict,
  fe as buildJiefangbeiDistrict,
};

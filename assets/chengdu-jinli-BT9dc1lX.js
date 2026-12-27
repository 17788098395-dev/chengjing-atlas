import {
  I as e,
  J as t,
  L as n,
  O as r,
  X as i,
  d as a,
  f as o,
  k as s,
  ot as c,
  p as l,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as u,
  C as d,
  E as f,
  M as p,
  O as m,
  R as h,
  V as g,
  z as _,
} from "./index-B4hg1884.js";
import { a as v, n as y, r as b, s as x } from "./materials-XGWtRqu5.js";
import { n as S } from "./roof-C8oXb6Q0.js";
import { i as C, n as w, r as T, t as E } from "./osm-Dp4eb1iV.js";
import { a as D, c as O, i as k, l as A } from "./parts-CgHfPf_A.js";
var j = null;
function M() {
  if (j) return j;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3.84, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(22,18,14,0.88)`),
    n.addColorStop(0.45, `rgba(24,20,16,0.55)`),
    n.addColorStop(0.78, `rgba(26,22,18,0.18)`),
    n.addColorStop(1, `rgba(26,22,18,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (j = new l(e)),
    (j.colorSpace = i),
    j
  );
}
var N = [],
  P = [];
function F(e, t, n, r, i = 0.045, a = 0) {
  let o = Math.cos(a),
    s = Math.sin(a),
    c = [
      [-n, -r],
      [n, -r],
      [n, r],
      [-n, r],
    ].map(([n, r]) => [e + n * o + r * s, i, t - n * s + r * o]),
    l = [
      [0, 1],
      [1, 1],
      [1, 0],
      [0, 0],
    ];
  for (let e of [0, 1, 2, 0, 2, 3])
    (N.push(c[e][0], c[e][1], c[e][2]), P.push(l[e][0], l[e][1]));
}
function I() {
  if (!N.length) return null;
  let t = new o();
  (t.setAttribute(`position`, new r(N, 3)),
    t.setAttribute(`uv`, new r(P, 2)),
    t.computeVertexNormals());
  let i = new n({
      map: M(),
      transparent: !0,
      opacity: 0.9,
      depthWrite: !1,
      side: 2,
      fog: !0,
    }),
    a = new e(t, i);
  return ((a.name = `ao-batch`), (a.renderOrder = 2), a);
}
function L({ w: e = 1.4, h: t = 1, cols: n = 4, rows: r = 3 } = {}) {
  let i = new s(),
    a = b(`wood`, { color: 8014636, roughness: 0.8, repeat: 1 }),
    o = b(`stone`, { color: 12432544, roughness: 0.9, repeat: 1 });
  i.add(y({ w: e, h: t, cols: n, rows: r, depth: 0.07 }));
  let c = 0.12,
    l = 0.16;
  (i.add(f(e + c * 2, c, l, a, 0, t / 2 + c / 2, 0.02)),
    i.add(f(e + c * 2, c * 1.5, l * 1.35, o, 0, -t / 2 - c * 0.75, 0.02)));
  for (let n of [-1, 1])
    i.add(f(c, t + c * 2, l, a, n * (e / 2 + c / 2), 0, 0.02));
  return i;
}
function R({ cx: t = 0, cz: i = 0, seg: a = 128 } = {}) {
  let c = new s();
  c.name = `far-silhouette`;
  let l = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    u = (s, c, u, d, f, p) => {
      let m = [],
        h = [];
      for (let e = 0; e <= a; e++) {
        let n = (e / a) * Math.PI * 2,
          r = (Math.sin(n * f + p) * 0.5 + 0.5) * 0.7 + l(e, f) * 0.3,
          o = c + (u - c) * r,
          d = t + Math.cos(n) * s,
          h = i + Math.sin(n) * s;
        m.push(d, -14, h, d, o, h);
      }
      for (let e = 0; e < a; e++) {
        let t = e * 2;
        h.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let g = new o();
      (g.setAttribute(`position`, new r(m, 3)),
        g.setIndex(h),
        g.computeVertexNormals());
      let _ = new e(g, new n({ color: d, fog: !0, side: 2 }));
      return (
        (_.name = `silhouette`),
        (_.castShadow = !1),
        (_.receiveShadow = !1),
        _
      );
    };
  return (
    c.add(u(620, 10, 24, 10722448, 17, 0.7)),
    c.add(u(860, 26, 58, 9867139, 9, 2.1)),
    c.add(u(1120, 48, 92, 9143674, 5, 4.3)),
    c
  );
}
var z = 6249299,
  ee = 6512471,
  B = 4867905,
  V = -150,
  H = 150,
  U = 7,
  W = 7,
  G = 1,
  K = 5.4,
  te = [30.645, 104.0487];
function q(e) {
  let t = (e - V) / 300;
  return W * Math.sin(t * Math.PI);
}
function J(e) {
  let t = (e - V) / 300;
  return (Math.PI / 300) * W * Math.cos(t * Math.PI);
}
function Y(e) {
  let t = J(e),
    n = Math.hypot(t, 1) || 1;
  return [1 / n, -t / n];
}
function ne(e, t, n, i, { step: s = 2, vPeriod: c = 4 } = {}) {
  let l = [];
  for (let n = e; n < t; n += s) l.push(n);
  l.push(t);
  let u = [],
    d = [],
    f = [],
    p = 0,
    m = q(l[0]),
    h = l[0];
  for (let e = 0; e < l.length; e++) {
    let t = l[e],
      r = q(t),
      [a, o] = Y(t);
    (e > 0 && (p += Math.hypot(r - m, t - h)), (m = r), (h = t));
    let s = r + a * (n + i),
      f = t + o * (n + i),
      g = r + a * (n - i),
      _ = t + o * (n - i);
    (u.push(s, 0, f, g, 0, _), d.push(0, p / c, 1, p / c));
  }
  let g = new Float32Array(u.length);
  for (let e = 1; e < g.length; e += 3) g[e] = 1;
  for (let e = 0; e < l.length - 1; e++) {
    let t = e * 2,
      n = t + 1,
      r = t + 2,
      i = t + 3;
    f.push(t, n, r, n, i, r);
  }
  let _ = new o();
  return (
    _.setAttribute(`position`, new r(u, 3)),
    _.setAttribute(`uv`, new r(d, 2)),
    _.setAttribute(`normal`, new a(g, 3)),
    _.setIndex(f),
    _
  );
}
function X(t, n, r, i, a, o, s) {
  let c = ne(t, n, r, i, s),
    l = new e(c, o);
  return ((l.position.y = a), (l.receiveShadow = !0), l);
}
function Z(e, n, r, i) {
  let a = _(e, n),
    o =
      (a.userData && a.userData.tileMeters) ||
      Math.max(1, Math.round(16 / n)) * n,
    s = a.clone();
  return (
    (s.map = a.map.clone()),
    (s.map.needsUpdate = !0),
    (s.map.wrapS = s.map.wrapT = t),
    s.map.repeat.set(r / o, i / o),
    s
  );
}
function re() {
  let e = new s(),
    t = Z(9209981, 0.42, U, 5),
    n = b(`stone`, { color: 7762534, roughness: 0.9, repeat: 8 }),
    r = Z(9406586, 0.22, 0.9, 3);
  (e.add(X(-154, 154, 0, U / 2, 0.05, t, { step: 2, vPeriod: 5 })),
    e.add(X(-154, 154, 0, U * 0.12, 0.062, n, { step: 2, vPeriod: 4 })));
  for (let t of [-1, 1])
    (e.add(X(-154, 154, t * 3.95, 0.45, 0.055, r, { step: 2, vPeriod: 3 })),
      e.add(X(-154, 154, t * 3.55, 0.1, 0.075, n, { step: 2, vPeriod: 3 })));
  return e;
}
function ie() {
  let e = new s(),
    t = b(`water`, {
      color: 4878175,
      roughness: 0.55,
      metalness: 0.08,
      repeat: 6,
      transparent: !0,
      opacity: 0.9,
    }),
    n = b(`stone`, { color: 11051149, roughness: 0.95, repeat: 5 }),
    r = b(`stone`, { color: 11840407, roughness: 0.95, repeat: 3 }),
    i = G * K;
  e.add(X(-154, 154, i, 1.5, 0.035, t, { step: 2, vPeriod: 6 }));
  for (let t of [-1, 1])
    e.add(X(-154, 154, i + t * 1.72, 0.28, 0.11, n, { step: 2, vPeriod: 3 }));
  let a = [-70, 55];
  for (let t of [-1, 1]) {
    let n = i + t * 1.88,
      o = 0;
    for (let t = -146; t <= 146; t += 2.8, o++) {
      let i = !1;
      for (let e of a) Math.abs(t - e) < 4.4 && (i = !0);
      if (i) continue;
      let [s, c] = Y(t),
        l = q(t) + s * n,
        p = t + c * n;
      e.add(f(0.16, 0.86, 0.16, r, l, 0.53, p));
      let m = f(0.12, 0.12, 2.9, r, l, 0.92, p);
      if (((m.rotation.y = -Math.atan(J(t))), e.add(m), !(o & 1))) {
        let t = u(0.34, d.foliageA, l, 0.66, p, 6);
        ((t.scale.y = 0.82), e.add(t));
      }
    }
  }
  return e;
}
function ae({
  x: t = 0,
  z: n = 0,
  ry: r = 0,
  span: i = 5.4,
  width: a = 2.6,
} = {}) {
  let o = new s(),
    l = b(`stone`, { color: 12169632, roughness: 0.95, repeat: 3 });
  o.add(f(i, 0.42, a, l, 0, 0.55, 0));
  let u = new e(new c(i / 4.4, 0.26, 8, 14, Math.PI), l);
  (u.position.set(0, 0.5, 0), (u.castShadow = !0), o.add(u));
  for (let e of [-1, 1]) {
    o.add(f(i, 0.12, 0.12, l, 0, 0.95, (e * a) / 2));
    for (let t = 0; t <= 5; t++)
      o.add(f(0.12, 0.55, 0.12, l, -i / 2 + (t * i) / 5, 0.72, (e * a) / 2));
  }
  return (o.position.set(t, 0, n), (o.rotation.y = r), o);
}
function Q({ x: e = 0, y: t = 0, z: n = 0, s: r = 0.6 } = {}) {
  let i = new s();
  i.add(f(0.035 * r, 0.3 * r, 0.035 * r, d.woodDark, 0, 0.3 * r, 0));
  let a = u(0.2 * r, d.lantern, 0, 0, 0, 8);
  return (
    (a.scale.y = 1.28),
    i.add(a),
    i.add(m(0.1 * r, 0.13 * r, 0.05 * r, d.woodDark, 0, 0.24 * r, 0, 6)),
    i.add(m(0.13 * r, 0.09 * r, 0.045 * r, d.woodDark, 0, -0.24 * r, 0, 6)),
    i.position.set(e, t, n),
    i
  );
}
function oe({ z: e = 0, xL: t = -4.7, xR: n = 7.3, h: r = 5.3 } = {}) {
  let i = new s(),
    a = b(`stone`, { color: 11577237, roughness: 0.95, repeat: 3 }),
    o = b(`wood`, { color: 7031345, roughness: 0.9, repeat: 1 });
  for (let e of [t, n])
    (i.add(f(0.66, r, 0.66, a, e, r / 2, 0)),
      i.add(f(1, 0.4, 1, a, e, 0.2, 0)));
  let c = (t + n) / 2,
    l = n - t;
  (i.add(f(l + 0.7, 0.5, 0.5, o, c, r - 0.3, 0)),
    i.add(f(l - 1.2, 0.18, 0.34, o, c, r - 0.78, 0)));
  let u = S({
    w: l + 1,
    d: 1.9,
    h: 0.95,
    overhang: 0.55,
    color: B,
    curve: 0.45,
    rows: 3,
    cols: 16,
  });
  (u.position.set(c, r, 0), i.add(u));
  for (let e of [t + 0.9, n - 0.9])
    i.add(Q({ x: e, y: r - 1.15, z: 0.32, s: 0.6 }));
  return (i.position.set(q(e), 0, e), (i.rotation.y = -Math.atan(J(e))), i);
}
function se({
  x: e = 0,
  z: t = 0,
  seed: n = 0,
  pit: r = 1.4,
  h: i = 6.8,
} = {}) {
  let a = new s(),
    o = b(`stone`, { color: 11116945, roughness: 0.96, repeat: 2 }),
    c = b(`stone`, { color: 5719606, roughness: 1, repeat: 1 });
  (a.add(f(r, 0.3, r, o, 0, 0.15, 0)),
    a.add(f(r - 0.32, 0.32, r - 0.32, c, 0, 0.17, 0)));
  let l = k({ x: 0, z: 0, h: i, s: 0.95, seed: n });
  return (
    (l.position.y = 0.16),
    a.add(l),
    a.position.set(e, 0, t),
    (a.rotation.y = n * 0.7),
    a
  );
}
function ce({
  x: e = 0,
  z: t = 0,
  ry: n = 0,
  w: r = 9,
  d: i = 6.4,
  h: a = 4.4,
  twoStory: o = !1,
  wall: c = 15129800,
  roofC: l = z,
  name: u = null,
  seed: d = 0,
} = {}) {
  let m = new s(),
    h = 0.4,
    g = Math.max(2.6, a - h),
    _ = i / 2,
    y = b(`wood`, { color: 7031345, roughness: 0.9, repeat: 1 }),
    x = b(`wood`, { color: 4731426, roughness: 0.9, repeat: 1 }),
    C = b(`plaster`, { color: c, roughness: 0.93, repeat: 2 }),
    w = b(`stone`, { color: 11709080, roughness: 0.95, repeat: 3 }),
    T = b(`brick`, { color: 9144446, roughness: 0.95, repeat: 3 }),
    E = b(`tile`, { color: l, roughness: 0.85, repeat: 4 });
  (m.add(f(r + 1, h, i + 1, w, 0, h / 2, 0)),
    m.add(f(r, g, i, C, 0, h + g / 2, 0)),
    m.add(f(r + 0.05, 0.9, i + 0.05, T, 0, 0.8500000000000001, 0)),
    m.add(f(r + 0.06, 0.1, i + 0.06, w, 0, 1.9, 0)));
  let D = Math.max(2, Math.round(r / 3));
  for (let e = 0; e <= D; e++) {
    let t = -r / 2 + (e * r) / D;
    m.add(f(0.16, g - 0.9, 0.08, y, t, 1.3 + (g - 0.9) / 2, -_ - 0.04));
  }
  for (let e = 0; e <= D; e++) {
    let t = -r / 2 + (e * r) / D;
    m.add(f(0.2, g, 0.2, y, t, h + g / 2, _ + 0.05));
  }
  m.add(f(r + 0.3, 0.3, 0.26, y, 0, h + g - 0.16, _ + 0.08));
  let O = Math.min(2.3, g * 0.62);
  m.add(f(1.7, O, 0.16, x, 0, h + O / 2, _ + 0.04));
  for (let e of [-1, 1])
    m.add(
      f(0.12, O + 0.16, 0.2, y, e * 0.9099999999999999, h + O / 2, _ + 0.06),
    );
  m.add(f(2.04, 0.13, 0.32, w, 0, 0.47000000000000003, _ + 0.1));
  for (let e = 0; e < 3; e++)
    for (let t of [h + O * 0.42, h + O * 0.74])
      m.add(f(0.09, 0.09, 0.05, w, (e - 1) * 0.5, t, _ + 0.14));
  let k = Math.min(1.9, r * 0.24),
    A = Math.min(1.7, g * 0.46);
  for (let e of [-1, 1]) {
    let t = L({ w: k, h: A, cols: 4, rows: 3 });
    (t.position.set(e * r * 0.3, h + g * 0.58, _ + 0.04), m.add(t));
  }
  if (o) {
    let e = h + g * 0.78;
    for (let t = 0; t < 3; t++) {
      let n = L({
        w: Math.min(1.5, k),
        h: Math.min(1.3, A * 0.8),
        cols: 3,
        rows: 2,
      });
      (n.position.set(-r * 0.3 + t * r * 0.3, e, _ + 0.04), m.add(n));
    }
    m.add(f(r * 0.92, 0.16, 0.8, y, 0, h + g * 0.55, _ + 0.42));
    for (let e = 0; e <= 8; e++)
      m.add(
        f(
          0.08,
          0.62,
          0.08,
          y,
          -r * 0.46 + e * ((r * 0.92) / 8),
          h + g * 0.55 + 0.32,
          _ + 0.8,
        ),
      );
    m.add(f(r * 0.92, 0.1, 0.1, x, 0, h + g * 0.55 + 0.64, _ + 0.8));
  }
  let j = f(r + 0.7, 0.14, 1.9, E, 0, a - 0.22, _ + 0.72);
  ((j.rotation.x = 0.22),
    m.add(j),
    m.add(f(r + 0.5, 0.18, 0.22, y, 0, a - 0.48, _ + 0.9)));
  let M = S({
    w: r + 1.3,
    d: i + 1.3,
    h: 1.9,
    overhang: 1,
    color: l,
    curve: 0.42,
    rows: 4,
    cols: Math.max(10, Math.round(r * 1.15)),
  });
  if (((M.position.y = a), m.add(M), u)) {
    let e = v({
      text: u,
      w: Math.min(3.2, r * 0.42),
      h: 0.72,
      bg: 2366227,
      fg: 14860409,
    });
    (e.position.set(0, a - 0.82, _ + 0.34), m.add(e));
  }
  if (d % 3 == 1) {
    let e = v({
      text: [`酒`, `茶`, `锦`, `食`, `蜀`][d % 5],
      w: 0.5,
      h: 1.5,
      bg: 8006432,
      fg: 15783834,
    });
    (e.position.set(r * 0.4, a - 1.35, _ + 0.92),
      (e.rotation.y = Math.PI / 2),
      m.add(e),
      m.add(f(0.9, 0.06, 0.06, x, r * 0.4 - 0.3, a - 0.55, _ + 0.92)));
  }
  (m.add(p({ x: -r * 0.33, y: a - 0.62, z: _ + 0.93, s: 0.6 })),
    m.add(p({ x: r * 0.33, y: a - 0.62, z: _ + 0.93, s: 0.6 })));
  let N = b(`plaster`, {
      color: d % 2 ? 10238764 : 3099243,
      roughness: 0.95,
      repeat: 1,
    }),
    P = (d % 2 ? -1 : 1) * r * 0.2;
  return (
    m.add(f(0.05, 0.05, 1, x, P, a - 0.55, _ + 1.02)),
    m.add(f(0.06, 1.15, 0.46, N, P, a - 1.14, _ + 1.44)),
    m.position.set(e, 0, t),
    (m.rotation.y = n),
    m
  );
}
function le({ x: e = 0, z: t = 0, ry: n = 0, name: r = `锦里` } = {}) {
  let i = new s(),
    a = b(`stone`, { color: 11971994, roughness: 0.95, repeat: 3 }),
    o = b(`stone`, { color: 9406070, roughness: 0.95, repeat: 3 }),
    c = 9.2,
    l = 6.2;
  for (let e of [-1, 1])
    (i.add(f(0.5, l, 0.5, a, (e * c) / 2, l / 2, 0)),
      i.add(f(0.82, 0.5, 0.82, o, (e * c) / 2, 0.25, 0)),
      i.add(f(0.42, l * 0.86, 0.42, a, e * c * 0.22, l * 0.43, 0)));
  i.add(f(c * 0.62, 0.55, 0.5, o, 0, l * 0.78, 0));
  for (let e of [-1, 1])
    i.add(f(c * 0.28, 0.42, 0.42, o, e * c * 0.36, l * 0.7, 0));
  i.add(f(10.399999999999999, 0.4, 0.6, a, 0, 6.0200000000000005, 0));
  let u = S({
    w: c * 0.66,
    d: 2.2,
    h: 1.2,
    overhang: 0.7,
    color: B,
    curve: 0.5,
    rows: 4,
    cols: 16,
  });
  ((u.position.y = 6.25), i.add(u));
  for (let e of [-1, 1]) {
    let t = S({
      w: c * 0.3,
      d: 1.7,
      h: 0.85,
      overhang: 0.5,
      color: B,
      curve: 0.45,
      rows: 3,
      cols: 10,
    });
    (t.position.set(e * c * 0.35, l * 0.9, 0), i.add(t));
  }
  let d = v({ text: r, w: 3, h: 0.95, bg: 2042404, fg: 14201946 });
  (d.position.set(0, l * 0.78 - 0.02, 0.34), i.add(d));
  for (let e of [-1, 1])
    i.add(A({ x: e * 5.699999999999999, z: 1.1, ry: e * 0.15, s: 0.9 }));
  return (i.position.set(e, 0, t), (i.rotation.y = n), i);
}
function ue({ x: e = 0, z: t = 0, ry: n = 0 } = {}) {
  let r = new s(),
    i = b(`stone`, { color: 12103840, roughness: 0.95, repeat: 3 }),
    a = b(`wood`, { color: 9190186, roughness: 0.85, repeat: 1 }),
    o = b(`wood`, { color: 7031345, roughness: 0.9, repeat: 1 }),
    c = b(`plaster`, { color: 14667958, roughness: 0.9, repeat: 2 }),
    l = 1.1,
    u = 4.4;
  (r.add(f(11, l, 9, i, 0, l / 2, 0)),
    r.add(x({ w: 3.2, steps: 4, rise: l / 4, tread: 0.32 }).translateZ(4.6)),
    r.add(f(8.6, 0.12, 6.6, o, 0, 1.1600000000000001, 0)));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      r.add(
        m(
          0.24,
          0.26,
          u,
          a,
          e * (9 / 2 - 0.4),
          3.3000000000000003,
          t * (7 / 2 - 0.4),
          10,
        ),
      );
  (r.add(f(9, u * 0.92, 0.5, c, 0, 3.1240000000000006, -3.2)),
    r.add(f(8.6, 0.36, 0.5, a, 0, 5.3, 0)));
  let d = S({
    w: 10.4,
    d: 8.4,
    h: 2.6,
    overhang: 1.1,
    color: B,
    curve: 0.5,
    rows: 6,
    cols: 18,
  });
  ((d.position.y = 5.5), r.add(d));
  let h = v({ text: `戏台`, w: 2.6, h: 0.8, bg: 2366227, fg: 14860409 });
  return (
    h.position.set(0, 4.6, 7 / 2 - 0.05),
    r.add(h),
    r.add(p({ x: -9 * 0.36, y: 4.7, z: 7 / 2 - 0.2, s: 0.62 })),
    r.add(p({ x: 9 * 0.36, y: 4.7, z: 7 / 2 - 0.2, s: 0.62 })),
    r.position.set(e, 0, t),
    (r.rotation.y = n),
    r
  );
}
function $(e) {
  let t = new s();
  t.name = `chengdu-jinli`;
  let n = {
    center:
      e && Array.isArray(e.center) && e.center.length === 2 ? e.center : te,
    elements: (e && e.elements) || [],
    radius: e && e.radius,
  };
  t.add(O({ w: 380, d: 380, cell: 9, color: 8353642, y: -0.05 }));
  let r = O({ w: 44, d: 316, cell: 0.85, color: 11774874, y: 0 });
  ((r.position.x = -3), t.add(r));
  let i = E(n, { radiusMeters: 160, y: 0.02 });
  t.add(i.group);
  let a = C(n, { radiusMeters: 160 }).buildings.filter((e) => {
    if (!Array.isArray(e.poly) || e.poly.length < 3) return !1;
    let t = T(e.poly),
      n = Math.abs(t[0] - q(t[1]));
    return t[1] > -158 && t[1] < 158 && n < 14.5
      ? !1
      : Math.hypot(t[0], t[1]) > 72;
  });
  (t.add(w(a, { style: `ancient`, detail: `far`, heightScale: 0.55 })),
    t.add(re()),
    t.add(ie()));
  for (let e of [-70, 55]) {
    let n = q(e),
      [r, i] = Y(e);
    t.add(
      ae({ x: n + G * K * r, z: e + G * K * i, ry: 0, span: 5.4, width: 2.6 }),
    );
  }
  let o = [
      `锦里人家`,
      `三顾园`,
      `蜀锦坊`,
      `龙抄手`,
      `张飞牛肉`,
      `陈麻婆豆腐`,
      `钟水饺`,
      `赖汤圆`,
      `糖油果子`,
      `三大炮`,
      `伤心凉粉`,
      `钵钵鸡`,
      `川剧变脸`,
      `蜀绣坊`,
      `老茶馆`,
      `竹叶青`,
      `军屯锅盔`,
      `蛋烘糕`,
      `甜水面`,
      `夫妻肺片`,
    ],
    c = 0,
    l = 0;
  for (let e of [-1, 1])
    for (let n = -140; n <= 140; n += 13.5) {
      if (e < 0 && n > -26 && n < 26) continue;
      let [r, i] = Y(n),
        a = 6.2 + (l % 3) * 0.5,
        s = (e > 0 ? 6.9 + 0.9 : 4.9) + a / 2,
        u = q(n) + r * e * s,
        d = n + i * e * s,
        f = l % 3 == 0,
        p = 8.2 + ((l * 7) % 3) * 1.1,
        m = f ? 6.25 + (l % 2) * 0.35 : 4.15 + (l % 3) * 0.35,
        h = (e > 0 ? -Math.PI / 2 : Math.PI / 2) - Math.atan(J(n));
      (t.add(
        ce({
          x: u,
          z: d,
          ry: h,
          w: p,
          d: a,
          h: m,
          twoStory: f,
          wall: [15129800, 14866109, 15392456][(l + +(e > 0)) % 3],
          roofC: [z, ee, 5525577][l % 3],
          name: l % 2 == 0 ? o[l % o.length] : null,
          seed: l,
        }),
      ),
        F(u, d, p * 0.55, a * 0.55, 0.045, h),
        c++,
        l++);
    }
  let u = q(0) - 12.1,
    d = h(24, 34, { color: 11577489, cell: 0.55, y: 0.058 });
  (d.position.set(u, 0.058, 0),
    t.add(d),
    F(u, 0, 12.5, 17.5, 0.045),
    t.add(ue({ x: u - 4.5, z: 0, ry: Math.PI / 2 })),
    F(u - 4.5, 0, 6, 5.5, 0.05));
  for (let e of [-12, 12]) t.add(g({ x: u + 7.5, z: e, h: 4 }));
  t.add(le({ x: q(149), z: 149, ry: 0, name: `锦里` }));
  let p = b(`wood`, { color: 3811868, roughness: 0.95, repeat: 1 }),
    m = 0;
  for (let e = -134; e <= 138; e += 24) {
    let n = q(e),
      [r, i] = Y(e),
      a = n + r * 4,
      o = e + i * 4,
      s = n - r * 4,
      c = e - i * 4;
    for (let e = 0; e < 6; e++) {
      let n = (e + 0.5) / 6,
        r = Math.sin(n * Math.PI) * 0.55;
      (t.add(
        Q({ x: a + (s - a) * n, y: 5.15 - r, z: o + (c - o) * n, s: 0.62 }),
      ),
        m++);
    }
    let l = f(
      Math.hypot(s - a, c - o),
      0.04,
      0.04,
      p,
      (a + s) / 2,
      5.41,
      (o + c) / 2,
    );
    ((l.rotation.y = Math.atan2(-(c - o), s - a)), t.add(l));
  }
  let _ = 0;
  for (let e of [-118, -58, 58, 118]) (t.add(oe({ z: e })), _++);
  let v = 1,
    y = 0;
  for (let e of [-1, 1])
    for (let n = -134; n <= 134; n += 22) {
      if (e < 0 && Math.abs(n) < 27) continue;
      let [r, i] = Y(n),
        a = e * (U / 2 - 0.8);
      (t.add(
        D({
          x: q(n) + r * a,
          z: n + i * a,
          ry: e > 0 ? -Math.PI / 2 : Math.PI / 2,
          seed: v,
        }),
      ),
        v++,
        y++);
    }
  let x = 0;
  for (let e of [-1, 1])
    for (let n = -140; n <= 140; n += 13) {
      if (
        (e < 0 && Math.abs(n) < 27) ||
        (e > 0 && Math.abs(n - 55) < 5) ||
        (e > 0 && Math.abs(n + 70) < 5)
      )
        continue;
      let [r, i] = Y(n),
        a = e > 0 ? 7.7 : -4.1;
      (t.add(
        se({
          x: q(n) + r * a,
          z: n + i * a,
          seed: x,
          pit: e > 0 ? 1.1 : 1.4,
          h: 6.6 + (x % 3) * 0.6,
        }),
      ),
        x++);
    }
  t.add(R());
  let S = I();
  return (
    S && t.add(S),
    (t.userData.jinli = {
      street: { z0: V, z1: H, width: U },
      shops: c,
      trees: x,
      stalls: y,
      gates: _,
      lanterns: m,
      crowd: 0,
      osmKept: a.length,
    }),
    t
  );
}
export { $ as build, $ as default };

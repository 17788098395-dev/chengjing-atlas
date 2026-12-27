import {
  $ as e,
  D as t,
  I as n,
  J as r,
  L as i,
  O as a,
  U as o,
  X as s,
  d as c,
  f as l,
  k as u,
  p as d,
  tt as f,
  u as p,
  z as m,
} from "./three-vendor-DY0bgGWj.js";
import { t as h } from "./osm-Dp4eb1iV.js";
import { n as g, t as _ } from "./roof-C8oXb6Q0.js";
import {
  a as v,
  c as y,
  l as b,
  r as x,
  s as S,
  t as C,
} from "./materials-XGWtRqu5.js";
import { c as w, i as T, n as E, r as D, t as O } from "./parts-CgHfPf_A.js";
import { E as k, O as A } from "./index-B4hg1884.js";
var ee = [34.2545, 108.94443],
  j = 168,
  M = [34.2528, 108.9421],
  N = 168;
function P(e) {
  let t = e >>> 0 || 2654435769;
  return () => ((t = (t * 1664525 + 1013904223) >>> 0), t / 4294967296);
}
var F = new Map();
function I(e, t) {
  let n = e + `|` + JSON.stringify(t || {}),
    r = F.get(n);
  return (r || ((r = x(e, t)), F.set(n, r)), r);
}
function L(e, t, r, i, a = 0, o = 0, s = 0, c = 0.5) {
  let l = new p(e, t, r),
    u = l.attributes.uv,
    d = [
      [r, t],
      [r, t],
      [e, r],
      [e, r],
      [e, t],
      [e, t],
    ];
  for (let e = 0; e < 6; e++) {
    let [t, n] = d[e];
    for (let r = 0; r < 4; r++) {
      let i = e * 4 + r;
      u.setXY(i, u.getX(i) * t * c, u.getY(i) * n * c);
    }
  }
  u.needsUpdate = !0;
  let f = new n(l, i);
  return (
    f.position.set(a, o, s),
    (f.castShadow = !0),
    (f.receiveShadow = !0),
    f
  );
}
function R({ c: e, mat: t, s: r = 0.42 }) {
  let i = [
      [0, 1, 2, 3],
      [5, 4, 7, 6],
      [3, 2, 6, 7],
      [0, 4, 5, 1],
      [4, 0, 3, 7],
      [1, 5, 6, 2],
    ],
    o = [],
    s = [],
    c = [];
  for (let t = 0; t < 6; t++) {
    let n = i[t],
      a = e[n[0]],
      l = e[n[1]],
      u = e[n[3]],
      d = Math.hypot(l[0] - a[0], l[1] - a[1], l[2] - a[2]),
      f = Math.hypot(u[0] - a[0], u[1] - a[1], u[2] - a[2]),
      p = [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ];
    for (let t = 0; t < 4; t++) {
      let i = e[n[t]];
      (o.push(i[0], i[1], i[2]), s.push(p[t][0] * d * r, p[t][1] * f * r));
    }
    let m = t * 4;
    c.push(m, m + 1, m + 2, m, m + 2, m + 3);
  }
  let u = new l();
  (u.setAttribute(`position`, new a(o, 3)),
    u.setAttribute(`uv`, new a(s, 2)),
    u.setIndex(c),
    u.computeVertexNormals());
  let d = new n(u, t);
  return ((d.castShadow = !0), (d.receiveShadow = !0), d);
}
function te(n, r, i) {
  let a = new e();
  (a.moveTo(-n, 0), a.lineTo(n, 0), a.lineTo(0, r), a.closePath());
  let o = new t(a, { depth: i, bevelEnabled: !1, steps: 1, curveSegments: 1 });
  return (o.rotateY(Math.PI / 2), o.translate(-i / 2, 0, 0), o);
}
function z(e, t, r, i, a, o, s) {
  let c = new n(te(e, t, r), i);
  return (
    c.position.set(a, o, s),
    (c.castShadow = !0),
    (c.receiveShadow = !0),
    c
  );
}
function B({ w: e = 1.8, h: t = 1.9, cols: r = 4, rows: i = 3 } = {}) {
  let a = new u(),
    s = I(`wood`, { color: 8014636, roughness: 0.8, repeat: 1 }),
    c = I(`plaster`, { color: 3483679, roughness: 0.6, repeat: 1 }),
    l = 0.1,
    d = 0.07;
  (a.add(k(e, l, d, s, 0, t / 2 - l / 2, 0)),
    a.add(k(e, l, d, s, 0, -t / 2 + l / 2, 0)),
    a.add(k(l, t, d, s, -e / 2 + l / 2, 0, 0)),
    a.add(k(l, t, d, s, e / 2 - l / 2, 0, 0)));
  let f = e - l * 2,
    p = t - l * 2,
    m = new n(new o(f, p), c);
  ((m.position.z = -0.07 * 0.45), a.add(m));
  let h = 0.045,
    g = Math.max(2, r + 1),
    _ = Math.max(2, i + 1);
  for (let e = 0; e < g; e++) {
    let t = -f / 2 + (e / (g - 1)) * f;
    a.add(k(h, p, d * 0.9, s, t, 0, 0));
  }
  for (let e = 0; e < _; e++) {
    let t = -p / 2 + (e / (_ - 1)) * p;
    a.add(k(f, h, d * 0.9, s, 0, t, 0));
  }
  return a;
}
function V({ x: e = 0, y: t = 0, z: n = 0, s: r = 1, mat: i = null } = {}) {
  let a = new u(),
    o = i || I(`plaster`, { color: 12731692, roughness: 0.55, repeat: 1 }),
    s = I(`wood`, { color: 4861726, roughness: 0.9, repeat: 1 });
  return (
    a.add(A(0.13 * r, 0.13 * r, 0.34 * r, o, 0, 0, 0, 8)),
    a.add(A(0.145 * r, 0.145 * r, 0.05 * r, s, 0, 0.19 * r, 0, 8)),
    a.add(A(0.145 * r, 0.145 * r, 0.05 * r, s, 0, -0.19 * r, 0, 8)),
    a.add(k(0.025, 0.3 * r, 0.025, s, 0, 0.36 * r, 0)),
    a.position.set(e, t, n),
    a
  );
}
function ne({
  x0: e,
  z0: t,
  x1: n,
  z1: r,
  count: i = 5,
  y: a = 4.6,
  s: o = 0.85,
  sag: s = 0.55,
}) {
  let c = new u(),
    l = I(`wood`, { color: 3812384, roughness: 0.9, repeat: 1 });
  for (let u = 0; u < i; u++) {
    let d = (u + 0.5) / i,
      f = e + (n - e) * d,
      p = t + (r - t) * d,
      m = -Math.sin(d * Math.PI) * s;
    (c.add(V({ x: f, y: a + m, z: p, s: o })),
      c.add(k(0.02, Math.abs(m) + 0.22, 0.02, l, f, a + m / 2 + 0.26, p)));
  }
  let d = Math.hypot(n - e, r - t) + 0.6,
    f = k(d, 0.09, 0.09, l, (e + n) / 2, a + 0.5, (t + r) / 2);
  return ((f.rotation.y = Math.atan2(-(r - t), n - e)), c.add(f), c);
}
function re(
  e,
  {
    z0: t = -6.85,
    z1: n = 6.85,
    y: r = 4.75,
    beamY: i = 6.15,
    count: a = 6,
    s: o = 0.95,
  } = {},
) {
  let s = new u();
  s.userData.span = { x: e, z0: t, z1: n, y: r, ropeY: r + 0.5, beamY: i };
  let c = I(`wood`, { color: 4861726, roughness: 0.9, repeat: 1 });
  s.add(ne({ x0: e, z0: t, x1: e, z1: n, count: a, y: r, s: o }));
  let l = r + 0.5;
  for (let r of [t, n]) {
    let t = i + 0.16,
      n = A(0.1, 0.14, t, c, e, t / 2, r, 8);
    ((n.userData.role = `lanternPost`), s.add(n));
  }
  let d = k(0.17, 0.17, n - t + 0.4, c, e, i, (t + n) / 2);
  ((d.userData.role = `lanternBeam`), s.add(d));
  for (let r of [0, 0.5, 1]) {
    let a = t + (n - t) * r,
      o = k(0.055, Math.max(0.12, i - l), 0.055, c, e, (i + l) / 2, a);
    ((o.userData.role = `lanternHanger`), s.add(o));
  }
  return s;
}
function ie({
  x: e = 0,
  y: t = 0,
  z: n = 0,
  h: r = 1.5,
  face: i = 1,
  color: a = 11813679,
}) {
  let o = new u(),
    s = I(`plaster`, { color: a, roughness: 0.92, repeat: 1 }),
    c = I(`wood`, { color: 4861726, roughness: 0.9, repeat: 1 });
  return (
    o.add(k(0.05, 0.05, 0.85, c, 0, r + 0.1, i * 0.42)),
    o.add(k(0.42, r, 0.035, s, 0, r / 2, i * 0.8)),
    o.add(k(0.46, 0.05, 0.06, c, 0, r + 0.02, i * 0.8)),
    o.position.set(e, t, n),
    o
  );
}
function ae({ w: e = 2.4, h: t = 0.62, gold: n = !1 }) {
  let r = new u(),
    i = I(`wood`, { color: 2366484, roughness: 0.7, repeat: 1 });
  if ((r.add(k(e, t, 0.09, i, 0, 0, 0)), n)) {
    let n = I(`stone`, {
      color: 13215850,
      roughness: 0.4,
      metalness: 0.5,
      repeat: 1,
    });
    (r.add(k(e + 0.1, 0.05, 0.11, n, 0, t / 2, 0.005)),
      r.add(k(e + 0.1, 0.05, 0.11, n, 0, -t / 2, 0.005)),
      r.add(k(0.05, t, 0.11, n, -e / 2, 0, 0.005)),
      r.add(k(0.05, t, 0.11, n, e / 2, 0, 0.005)));
  }
  return r;
}
function oe({
  w: e,
  d: t,
  h: r,
  overhang: i = 0.35,
  rows: a = 6,
  cols: o = 8,
  color: s = 6973279,
  repeat: c = 3,
}) {
  let l = b({ w: e, d: t, h: r, overhang: i, rows: a, cols: o }),
    u = new n(l, I(`tile`, { color: s, roughness: 0.9, repeat: c }));
  return ((u.castShadow = !0), (u.receiveShadow = !0), u);
}
function se(e, { bays: t = 6, seed: n = 1 } = {}) {
  let r = new u(),
    i = I(`wood`, { color: 4025178, roughness: 0.8, repeat: 1 }),
    a = I(`wood`, { color: 10242612, roughness: 0.8, repeat: 1 }),
    o = I(`wood`, { color: 4863268, roughness: 0.85, repeat: 1 }),
    s = I(`wood`, { color: 7292466, roughness: 0.82, repeat: 1 }),
    c = P(n);
  (r.add(k(e, 0.1, 0.3, s, 0, 0.05, 0)),
    r.add(k(e, 0.3, 0.09, o, 0, 0.25, -0.03)));
  let l = Math.max(3, t);
  for (let t = 0; t < l; t++) {
    let n = -e / 2 + (t + 0.5) * (e / l);
    (r.add(k(0.15, 0.13, 0.15, i, n, 0.16, 0.01)),
      r.add(k(0.34, 0.1, 0.12, i, n, 0.255, 0.03)));
    let o = k(0.09, 0.11, 0.26, a, n, 0.3, 0.15);
    ((o.rotation.x = -0.32),
      r.add(o),
      c() < 0.5 && r.add(k(0.1, 0.09, 0.09, a, n, 0.235, -0.06)));
  }
  return (
    r.add(k(e, 0.12, 0.34, s, 0, 0.4, 0.01)),
    r.add(k(e, 0.03, 0.36, o, 0, 0.475, 0.01)),
    (r.userData.band = { width: e, top: 0.475, bays: l }),
    r
  );
}
function ce({
  w: e,
  d: t,
  h: n,
  roofH: r,
  seed: i,
  twoEave: a = !1,
  dougongOn: o = !0,
  plaqueTextStr: s = null,
}) {
  let c = new u(),
    l = P(i),
    d = I(`brick`, {
      color: [13023132, 12496530, 13483940][i % 3],
      roughness: 0.94,
      repeat: 1,
    }),
    f = I(`wood`, { color: 8145452, roughness: 0.85, repeat: 1 }),
    p = I(`stone`, { color: 11576981, roughness: 0.95, repeat: 1 }),
    m = I(`stone`, { color: 9143157, roughness: 0.96, repeat: 1 });
  (c.add(L(e + 0.5, 0.3, t + 0.5, p, 0, 0.15, -t / 2, 0.6)),
    c.add(L(e, n, t, d, 0, 0.3 + n / 2, -t / 2, 0.5)),
    c.add(L(e + 0.08, 0.62, t + 0.08, m, 0, 0.61, -t / 2, 0.7)),
    c.add(L(e + 0.12, 0.07, t + 0.12, p, 0, 0.3 + 0.655, -t / 2, 0.9)),
    c.add(L(e + 0.06, 0.11, t + 0.06, m, 0, 0.3 + n * 0.58, -t / 2, 0.9)));
  for (let r of [-1, 1])
    for (let i of [-1, 0, 1])
      c.add(
        L(
          0.26,
          n - 0.62,
          0.26,
          m,
          r * (e / 2 - 0.02),
          0.3 + 0.62 + (n - 0.62) / 2,
          -t / 2 + i * (t / 2 - 0.05),
          0.8,
        ),
      );
  for (let t of [-1, 0, 1])
    c.add(A(0.13, 0.14, n, f, t * (e / 2 - 0.26), 0.3 + n / 2, 0.16, 8));
  (c.add(k(e + 0.12, 0.3, 0.26, f, 0, 0.3 + n - 0.2, 0.16)),
    c.add(k(1.15, 2.35, 0.12, f, e * 0.06, 1.475, 0.02)),
    c.add(k(1.3, 0.12, 0.2, p, e * 0.06, 0.32, 0.06)));
  let h = Math.min(1.35, e * 0.3);
  for (let t of [-1, 1]) {
    let n = B({ w: h, h: 1.45, cols: 4, rows: 3 });
    (n.position.set(t * (e / 2 - 0.92), 1.72, 0.03), c.add(n));
  }
  let g = ae({ w: Math.min(2.3, e * 0.52), h: 0.58, gold: a });
  (g.position.set(0, 0.3 + n - 0.72, 0.14), c.add(g));
  let b = o ? 0.62 : 0;
  if (o) {
    let t = se(e * 0.99, { bays: Math.max(4, Math.round(e / 0.85)), seed: i });
    (t.position.set(0, 0.3 + n - 0.02, 0.14), c.add(t));
  }
  let x = oe({
    w: e + 0.3,
    d: t + 0.5,
    h: r,
    overhang: 0.22,
    rows: 6,
    cols: Math.max(6, Math.round(e / 0.45)),
    color: 6973279,
  });
  (x.position.set(0, 0.3 + n - 0.12 + b, -t / 2), c.add(x));
  let S = I(`tile`, { color: 5591627, roughness: 0.9, repeat: 2 }),
    C = y({ len: e + 0.34, h: 0.28, mat: S });
  (C.position.set(0, 0.3 + n - 0.12 + b + r, -t / 2), c.add(C));
  let w = 0.3 + n - 0.12 + b + r,
    T = (t + 0.5) / 2,
    E = Math.hypot(T, r),
    D = Math.atan2(r, T);
  for (let n of [-1, 1])
    for (let i of [-1, 1]) {
      let a = k(
        0.15,
        0.16,
        E,
        S,
        n * (e / 2 + 0.08),
        w - r / 2,
        -t / 2 + (i * T) / 2,
      );
      ((a.rotation.x = i > 0 ? D : -D),
        c.add(a),
        c.add(
          k(
            0.2,
            0.13,
            0.5,
            S,
            n * (e / 2 + 0.08),
            w - r + 0.12,
            -t / 2 + i * (T + 0.16),
          ),
        ));
    }
  for (let n of [-1, 1])
    c.add(k(e + 0.56, 0.16, 0.1, f, 0, w - r + 0.02, -t / 2 + n * (T + 0.04)));
  for (let i of [-1, 1])
    (b > 0 &&
      c.add(
        L(
          0.34,
          b + 0.06,
          t + 0.5,
          d,
          i * (e / 2 - 0.04),
          0.3 + n + (b + 0.06) / 2 - 0.03,
          -t / 2,
          0.5,
        ),
      ),
      c.add(
        z(
          (t + 0.5) / 2,
          r,
          0.36,
          d,
          i * (e / 2 - 0.04),
          0.3 + n - 0.06 + b,
          -t / 2,
        ),
      ));
  if (a) {
    c.add(
      L(
        e * 0.66,
        1.5,
        t * 0.66,
        d,
        0,
        0.3 + n + r * 0.45 + b,
        -t / 2 - 0.1,
        0.5,
      ),
    );
    let i = _({
      w: e * 0.72,
      d: t * 0.72,
      h: 1.1,
      overhang: 0.75,
      color: 6973279,
      rows: 4,
      cols: Math.max(6, Math.round(e / 0.9)),
    });
    (i.position.set(0, 0.3 + n + r * 0.72 + b, -t / 2 - 0.1), c.add(i));
    let a = B({ w: e * 0.36, h: 0.95, cols: 3, rows: 2 });
    (a.position.set(0, 0.3 + n + r * 0.5 + b, -t / 2 - 0.1 + t * 0.33),
      c.add(a));
  }
  c.add(
    ie({
      x: -e / 2 + 0.7,
      y: 0.3 + n - 1.9,
      z: 0,
      h: 1.35 + (l() - 0.5) * 0.3,
      face: 1,
      color: l() > 0.5 ? 11813679 : 3100003,
    }),
  );
  for (let t of [-1, 1])
    c.add(V({ x: t * (e / 2 - 0.55), y: 0.3 + n - 0.55, z: 0.62, s: 0.9 }));
  if ((c.add(k(e * 0.34, 0.16, 0.5, p, 0, 0.08, 0.35)), s)) {
    let t = v({ text: s, w: Math.min(2, e * 0.46), h: 0.5 });
    (t.position.set(0, 0.3 + n - 0.72, 0.2), c.add(t));
  }
  return (
    (c.userData.shop = {
      w: e,
      d: t,
      h: n,
      roofH: r,
      twoEave: a,
      dougongOn: o,
      lift: b,
      columnTop: +(0.3 + n).toFixed(3),
      bandTop: o ? +(0.3 + n - 0.02 + 0.475).toFixed(3) : null,
      roofBase: +(0.3 + n - 0.12 + b).toFixed(3),
      eaveGap: o
        ? +(0.3 + n - 0.12 + b - (0.3 + n - 0.02 + 0.475)).toFixed(3)
        : null,
    }),
    c
  );
}
function le(e, t, r = 0) {
  let i = new u(),
    a = I(`brick`, { color: 12564132, roughness: 0.96, repeat: 2 }),
    o = I(`brick`, { color: 11050635, roughness: 0.96, repeat: 2 }),
    s = I(`stone`, { color: 11445654, roughness: 0.95, repeat: 2 }),
    c = I(`tile`, { color: 7039075, roughness: 0.9, repeat: 3 }),
    l = I(`stone`, {
      color: 13675356,
      roughness: 0.35,
      metalness: 0.65,
      repeat: 1,
    });
  (i.add(L(11.4, 0.62, 11.4, s, 0, 0.25, 0, 0.7)),
    i.add(L(10.9, 0.44, 10.9, s, 0, 0.76, 0, 0.7)),
    i.add(L(10.3, 0.42, 10.3, s, 0, 1.19, 0, 0.7)),
    i.add(L(12, 0.16, 12, s, 0, 0.02, 0, 0.9)));
  let d = ye({
    w: 4.2,
    steps: r > 0 ? 4 : 6,
    rise: r > 0 ? 0.35 : 0.2333,
    tread: r > 0 ? 0.3 : 0.34,
    mat: s,
  });
  (d.position.set(0, 0, 5.65),
    i.add(d),
    i.add(ge(0, 0, r > 0 ? 6.4 : 7.6, r > 0 ? 6.4 : 7.6, 0.045, 0.72)));
  let p = 1.4;
  for (let e = 0; e < 7; e++) {
    let t = 6.3 - e * 0.22,
      r = e === 0 ? 3.6 : 3,
      s = O({
        w: t,
        d: t,
        h: r,
        mat: e % 2 ? a : o,
        door: e > 0 || !0,
        columns: 8,
        lit: !0,
      });
    ((s.position.y = p), i.add(s), (p += r));
    let l = E({
      w: t + 0.35,
      d: t + 0.35,
      tiers: 6,
      step: 0.2,
      thick: 0.15,
      mat: o,
    });
    ((l.position.y = p - 0.1), i.add(l));
    for (let [e, n, r] of [
      [0, t / 2 + 0.55, 0],
      [0, -t / 2 - 0.55, Math.PI],
      [t / 2 + 0.55, 0, Math.PI / 2],
      [-t / 2 - 0.55, 0, -Math.PI / 2],
    ]) {
      let a = C({ width: t * 0.72, tiers: 1, mat: o });
      (a.position.set(e, p + 0.42, n), (a.rotation.y = r), i.add(a));
    }
    p += 0.95;
    let u = new n(
      b({ w: t + 1.5, d: t + 1.5, h: 0.55, overhang: 0.3, rows: 3, cols: 6 }),
      c,
    );
    (u.position.set(0, p - 0.35, 0), (u.castShadow = !0), i.add(u));
  }
  let m = g({
    w: 4.6,
    d: 4.6,
    h: 2.4,
    overhang: 1.15,
    topW: 0,
    topD: 0,
    color: 7039075,
    curve: 0.42,
    rows: 8,
    cols: 10,
    finial: !1,
    ridge: !0,
  });
  ((m.position.y = p), i.add(m));
  let h = A(0.5, 0.72, 0.8, l, 0, p + 2.5, 0, 12);
  i.add(h);
  for (let e = 0; e < 5; e++)
    i.add(
      A(
        0.42 - e * 0.06,
        0.42 - e * 0.06,
        0.16,
        l,
        0,
        p + 3.05 + e * 0.28,
        0,
        12,
      ),
    );
  let _ = new n(new f(0.34, 12, 9), l);
  (_.position.set(0, p + 4.5, 0),
    i.add(_),
    i.add(A(0.05, 0.05, 1.1, l, 0, p + 5.2, 0, 8)));
  for (let [e, t] of [
    [-4.6, 4.6],
    [4.6, 4.6],
    [-4.6, -4.6],
    [4.6, -4.6],
  ])
    (i.add(L(0.55, 0.9, 0.55, s, e, 0.45, t, 0.8)),
      i.add(L(0.75, 0.2, 0.75, s, e, 0.98, t, 0.8)),
      i.add(V({ x: e, y: 1.28, z: t, s: 0.8 })));
  if (r > 0) {
    let e = new u();
    for (let t of [...i.children]) e.add(t);
    ((e.position.y = r),
      i.add(e),
      i.add(L(15, r * 0.44, 15, s, 0, r * 0.22 - 0.08, 0, 0.55)),
      i.add(L(14.2, r * 0.34, 14.2, s, 0, r * 0.6, 0, 0.6)),
      i.add(L(13.4, r * 0.24, 13.4, s, 0, r * 0.88, 0, 0.7)),
      i.add(L(15.6, 0.18, 15.6, s, 0, 0.01, 0, 0.9)),
      i.add(L(14.4, 0.16, 14.4, s, 0, r + 0.02, 0, 0.9)));
    let t = ye({ w: 4.4, steps: 8, rise: r / 8, tread: 0.36, mat: s });
    (t.position.set(0, 0, 7.45),
      i.add(t),
      i.add(ge(0, 0, 9.6, 9.6, 0.045, 0.78)));
  }
  return (
    (i.userData.pagoda = {
      podiumH: r,
      baseTiers: [11.4, 10.9, 10.3],
      baseTop: +(1.4 + r).toFixed(3),
      stairs: d.userData.stairs,
      podiumStairs:
        r > 0
          ? {
              steps: 8,
              rise: +(r / 8).toFixed(4),
              tread: 0.36,
              setback: 0.04,
              bury: 0.1,
            }
          : null,
    }),
    i.position.set(e, 0, t),
    i
  );
}
function ue({
  w: e = 12,
  h: t = 5.4,
  roofH: n = 2,
  plaqueStr: r = null,
  roofColor: i = 6973279,
  columns: a = 4,
}) {
  let o = new u(),
    s = I(`wood`, { color: 10171942, roughness: 0.8, repeat: 1 }),
    c = I(`stone`, { color: 11116689, roughness: 0.95, repeat: 1 }),
    l = I(`wood`, { color: 4155992, roughness: 0.82, repeat: 1 });
  for (let n = 0; n < a; n++) {
    let r = -e / 2 + (n / (a - 1)) * e;
    (o.add(A(0.29, 0.33, t, s, r, t / 2 + 0.2, 0, 10)),
      o.add(L(1.1, 0.4, 1.1, c, r, 0.2, 0, 0.8)),
      o.add(L(0.9, 0.55, 0.9, c, r, 0.75, 0, 0.8)));
  }
  (o.add(k(e + 0.5, 0.42, 0.34, s, 0, t + 0, 0)),
    o.add(k(e + 0.5, 0.3, 0.3, s, 0, t - 1.25, 0)),
    o.add(k(e + 0.2, 0.8, 0.16, l, 0, t - 0.62, 0)));
  for (let n = 0; n < a - 1; n++) {
    let r = -e / 2 + ((n + 0.5) / (a - 1)) * e,
      i = C({ width: (e / (a - 1)) * 0.8, tiers: 2 });
    (i.position.set(r, t + 0.22, 0), o.add(i));
    let s = C({ width: (e / (a - 1)) * 0.8, tiers: 2 });
    (s.position.set(r, t + 0.22, -0.2), (s.rotation.y = Math.PI), o.add(s));
  }
  let d = g({
    w: e * 0.62,
    d: 1.9,
    h: n,
    overhang: 1.25,
    topW: e * 0.3,
    topD: 0,
    color: i,
    curve: 0.4,
    rows: 6,
    cols: 14,
  });
  (d.position.set(0, t + 1.55, 0), o.add(d));
  for (let r of [-1, 1]) {
    let a = g({
      w: e * 0.24,
      d: 1.6,
      h: n * 0.72,
      overhang: 0.9,
      topW: e * 0.1,
      topD: 0,
      color: i,
      curve: 0.4,
      rows: 5,
      cols: 7,
    });
    (a.position.set(r * e * 0.42, t + 1.1, 0), o.add(a));
  }
  if (r) {
    let n = v({ text: r, w: Math.min(4.4, e * 0.42), h: 1.15 });
    (n.position.set(0, t - 0.62, 0.2), o.add(n));
  }
  return o;
}
function de(e, t) {
  let r = new u(),
    i = I(`brick`, { color: 11708819, roughness: 0.95, repeat: 1 }),
    a = I(`tile`, { color: 6973279, roughness: 0.9, repeat: 3 }),
    o = I(`wood`, { color: 9646879, roughness: 0.82, repeat: 1 }),
    s = I(`stone`, { color: 11445654, roughness: 0.95, repeat: 1 }),
    c = D({
      pts: [
        [-28, -0.3],
        [-28, -48],
        [28, -48],
        [28, -0.3],
      ],
      h: 3.1,
      thick: 0.55,
    });
  (r.add(c),
    r.add(
      D({
        pts: [
          [-28, -0.3],
          [-4.4, -0.3],
        ],
        h: 3.1,
        thick: 0.55,
      }),
    ),
    r.add(
      D({
        pts: [
          [4.4, -0.3],
          [28, -0.3],
        ],
        h: 3.1,
        thick: 0.55,
      }),
    ));
  let l = ue({ w: 9.4, h: 5.2, roofH: 1.8, plaqueStr: `关中书院`, columns: 4 });
  (l.position.set(0, 0, -0.3), r.add(l));
  for (let e of [-1, 1]) r.add(L(1.5, 1.1, 0.6, s, e * 5.6, 0.55, -0.3, 0.8));
  let d = 7.2;
  r.add(L(22, 1, 13, s, 0, 0.5, -33, 0.7));
  let f = S({ w: 5, steps: 5, rise: 0.2, tread: 0.32, mat: s });
  (f.position.set(0, 0, -24.9),
    (f.rotation.y = Math.PI),
    r.add(f),
    r.add(L(20, d, 11, i, 0, 4.6, -33, 0.5)));
  for (let e = 0; e <= 5; e++) {
    let t = -10 + (e / 5) * 20;
    for (let e of [11 / 2 - 0.6, -4.9])
      r.add(A(0.24, 0.27, d, o, t, 4.6, -33 + e, 10));
  }
  for (let e = 0; e < 5; e++) {
    let t = -10 + ((e + 0.5) / 5) * 20,
      n = se(3.76, { bays: 3, seed: e + 11 });
    (n.position.set(t, 8.18, -27.8), r.add(n));
  }
  for (let e = 0; e < 5; e++) {
    let t = -10 + ((e + 0.5) / 5) * 20,
      n = B({ w: 2.2, h: 2.6, cols: 4, rows: 4 });
    (n.position.set(t, 4.6, -27.48), r.add(n));
  }
  let p = g({
    w: 20,
    d: 11,
    h: 4,
    overhang: 1.8,
    topW: 8,
    topD: 0,
    color: 6973279,
    curve: 0.34,
    rows: 10,
    cols: 18,
  });
  (p.position.set(0, 8.7, -33), r.add(p));
  let m = v({ text: `关中书院`, w: 3.6, h: 1 });
  (m.position.set(0, 6.6160000000000005, -27.4), r.add(m));
  for (let e of [-1, 1]) {
    let t = e * 20;
    r.add(L(7, 4.2, 26, i, t, 2.1, -20, 0.5));
    for (let n = 0; n < 5; n++) {
      let i = -8 - n * 6,
        a = B({ w: 2, h: 1.8, cols: 3, rows: 3 });
      (a.position.set(t + e * 3.55, 2.2, i),
        (a.rotation.y = e > 0 ? -Math.PI / 2 : Math.PI / 2),
        r.add(a));
    }
    let o = new n(
      b({ w: 27, d: 8, h: 1.7, overhang: 0.6, rows: 6, cols: 16 }),
      a,
    );
    (o.position.set(t, 4.2, -20), (o.rotation.y = Math.PI / 2), r.add(o));
  }
  let h = new u();
  for (let [e, t] of [
    [-2.2, -2.2],
    [2.2, -2.2],
    [-2.2, 2.2],
    [2.2, 2.2],
  ])
    h.add(A(0.16, 0.18, 3.2, o, e, 1.6, t, 8));
  let _ = g({
    w: 4.6,
    d: 4.6,
    h: 1.7,
    overhang: 0.9,
    topW: 0,
    topD: 0,
    color: 6973279,
    curve: 0.38,
    rows: 5,
    cols: 8,
  });
  return (
    (_.position.y = 3.2),
    h.add(_),
    h.add(L(2.4, 1.7, 0.5, s, 0, 0.85, 0, 0.7)),
    h.position.set(0, 0, -14),
    r.add(h),
    r.position.set(e, 0, t),
    r
  );
}
var H = null;
function fe() {
  if (H) return H;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.52)`),
    n.addColorStop(0.45, `rgba(0,0,0,0.32)`),
    n.addColorStop(0.78, `rgba(0,0,0,0.10)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (H = new d(e)),
    (H.needsUpdate = !0),
    H
  );
}
var U = null;
function pe() {
  if (U) return U;
  let e = document.createElement(`canvas`);
  ((e.width = 64), (e.height = 8));
  let t = e.getContext(`2d`),
    n = t.createLinearGradient(0, 0, 64, 0);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.50)`),
    n.addColorStop(0.3, `rgba(0,0,0,0.34)`),
    n.addColorStop(0.62, `rgba(0,0,0,0.16)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 8),
    (U = new d(e)),
    (U.needsUpdate = !0),
    U
  );
}
var me = new Map();
function he(e, t) {
  let n = Math.round(t * 4) / 4,
    r = (e === U ? `b` : `r`) + n;
  if (me.has(r)) return me.get(r);
  let a = new i({
    map: e,
    color: 0,
    transparent: !0,
    opacity: n,
    depthWrite: !1,
    polygonOffset: !0,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
    fog: !0,
  });
  return (me.set(r, a), a);
}
function ge(e, t, r, i, a = 0.03, s = 0.6) {
  let c = new n(new o(r * 2, i * 2), he(fe(), s));
  return (
    (c.rotation.x = -Math.PI / 2),
    c.position.set(e, a, t),
    (c.renderOrder = 2),
    (c.userData.isAO = !0),
    c
  );
}
function _e(e, t, r = 0.03, i = 0.6) {
  let a = new n(new o(e, t), he(pe(), i));
  return (
    (a.rotation.x = -Math.PI / 2),
    (a.position.y = r),
    (a.renderOrder = 2),
    (a.userData.isAO = !0),
    (a.userData.bandZ = [-t / 2, t / 2]),
    a
  );
}
function ve(e, t = 0.55, r = 0.035) {
  let i = e.length;
  if (!i) return null;
  let a = new Float32Array(i * 12),
    o = new Float32Array(i * 8),
    s = new Uint32Array(i * 6);
  for (let t = 0; t < i; t++) {
    let [n, i, c, l] = e[t],
      u = t * 12,
      d = t * 8,
      f = t * 6,
      p = t * 4;
    ((a[u] = n - c),
      (a[u + 1] = r),
      (a[u + 2] = i - l),
      (a[u + 3] = n + c),
      (a[u + 4] = r),
      (a[u + 5] = i - l),
      (a[u + 6] = n + c),
      (a[u + 7] = r),
      (a[u + 8] = i + l),
      (a[u + 9] = n - c),
      (a[u + 10] = r),
      (a[u + 11] = i + l),
      (o[d] = 0),
      (o[d + 1] = 0),
      (o[d + 2] = 1),
      (o[d + 3] = 0),
      (o[d + 4] = 1),
      (o[d + 5] = 1),
      (o[d + 6] = 0),
      (o[d + 7] = 1),
      (s[f] = p),
      (s[f + 1] = p + 2),
      (s[f + 2] = p + 1),
      (s[f + 3] = p),
      (s[f + 4] = p + 3),
      (s[f + 5] = p + 2));
  }
  let u = new l();
  (u.setAttribute(`position`, new c(a, 3)),
    u.setAttribute(`uv`, new c(o, 2)),
    u.setIndex(new c(s, 1)),
    u.computeVertexNormals());
  let d = new n(u, he(fe(), t));
  return (
    (d.renderOrder = 2),
    (d.userData.isAO = !0),
    (d.userData.kind = `aoMerged`),
    d
  );
}
function ye({
  w: e = 4.2,
  steps: t = 6,
  rise: n = 0.17,
  tread: r = 0.34,
  bury: i = 0.1,
  setback: a = 0.04,
  mat: o = null,
  seed: s = 7,
} = {}) {
  let c = new u(),
    l = o || I(`stone`, { color: 11708568, roughness: 0.95, repeat: 1 });
  P(s);
  for (let o = 0; o < t; o++) {
    let s = e - o * a * 2,
      u = (t - o) * n,
      d = u + i,
      f = o * r + r / 2,
      p = L(s, d, r + 0.01, l, 0, u - d / 2, f, 0.7);
    ((p.userData.step = { i: o, top: u, w: +s.toFixed(3), z: +f.toFixed(3) }),
      c.add(p));
  }
  let d = t * n,
    f = t * r,
    p = Math.hypot(d, f),
    m = Math.atan2(d, f);
  for (let t of [-1, 1]) {
    let n = k(
      0.34,
      0.16,
      p + 0.24,
      l,
      t * (e / 2 + 0.06),
      d / 2 - i + 0.16,
      f / 2,
    );
    ((n.rotation.x = m), c.add(n));
  }
  return (
    (c.userData.stairs = {
      steps: t,
      rise: n,
      tread: r,
      setback: a,
      bury: i,
      w: e,
      topY: d,
      spanZ: f,
    }),
    c
  );
}
function be(e, t = 0.36) {
  e.traverse((e) => {
    if (!e.isMesh || !e.castShadow || !e.geometry) return;
    e.geometry.boundingBox || e.geometry.computeBoundingBox();
    let n = e.geometry.boundingBox;
    if (!n) return;
    let r = Math.abs((n.max.x - n.min.x) * e.scale.x),
      i = Math.abs((n.max.z - n.min.z) * e.scale.z);
    Math.min(r, i) < t && (e.castShadow = !1);
  });
}
function xe({ x: e, z: t, h: n, s: r, seed: i }) {
  let a = T({ x: e, z: t, h: n, s: r, seed: i }),
    o = a.children.filter(
      (e) => e.geometry && e.geometry.type === `SphereGeometry`,
    ),
    s = i % 3,
    c = s === 0 ? 0.8 : s === 1 ? 0.92 : 0.7,
    l = s === 0 ? 0.6 : s === 1 ? 0.66 : 0.54,
    u = s === 1 ? 1.7 : 2,
    d = t > 0 ? -1 : 1;
  for (let e = 0; e < o.length; e++) {
    let t = o[e],
      n = e === 1 && s === 1 ? 1.05 : 1;
    (t.scale.set(c * n, 0.8, l * n),
      (t.position.y = t.position.y * 0.8 + 1),
      (t.position.z += d * u),
      s === 2 && (t.position.x += (e - 1) * 0.38),
      (t.userData.kind = `treeCanopy`),
      (t.userData.variant = s));
  }
  return ((a.userData.kind = `streetTree`), (a.userData.variant = s), a);
}
var Se = [
  `文房四宝`,
  `碑 帖`,
  `笔 墨`,
  `宣 纸`,
  `石 砚`,
  `印 谱`,
  `古 籍`,
  `茶 饮`,
];
function Ce({ w: e, h: t, seed: n, label: r }) {
  let i = new u(),
    a = I(`wood`, { color: 7028004, roughness: 0.86, repeat: 1 }),
    o = I(`stone`, { color: 11576981, roughness: 0.95, repeat: 1 }),
    s = e * 0.06;
  for (let e of [-1, 1]) {
    let t = L(0.12, 2.5, 0.14, a, s + e * 0.7, 1.55, 0.08, 0.4);
    ((t.userData.kind = `shopDoorFrame`), i.add(t));
  }
  let c = L(1.56, 0.17, 0.16, a, s, 2.86, 0.08, 0.4);
  if (
    ((c.userData.kind = `shopDoorFrame`),
    i.add(c),
    i.add(L(1.62, 0.11, 0.3, o, s, 0.06, 0.14, 0.5)),
    r)
  ) {
    let n = v({ text: r, w: Math.min(2.1, e * 0.5), h: 0.52 });
    (n.position.set(0, 0.3 + t - 0.74, 0.26),
      (n.userData.kind = `shopPlaque`),
      i.add(n));
  }
  let l = Math.min(1.35, e * 0.3);
  for (let t of [-1, 1]) {
    let n = t * (e / 2 - 0.92);
    for (let [e, t] of [
      [0.94, 0.12],
      [2.52, 0.12],
    ]) {
      let r = L(e < 1.72 ? l + 0.3 : l + 0.34, t, 0.16, o, n, e, 0.06, 0.5);
      ((r.userData.kind = `shopWinSurround`), i.add(r));
    }
    for (let e of [-1, 1]) {
      let t = L(0.12, 1.6, 0.14, o, n + e * (l / 2 + 0.09), 1.72, 0.06, 0.5);
      ((t.userData.kind = `shopWinSurround`), i.add(t));
    }
  }
  return i;
}
function we({ w: e, d: t, h: n, roofH: r, seed: i }) {
  let a = new u(),
    o = I(`brick`, {
      color: [12826009, 12365459, 13287075][i % 3],
      roughness: 0.94,
      repeat: 1,
    }),
    s = I(`wood`, { color: 5061162, roughness: 0.9, repeat: 1 }),
    c = I(`stone`, { color: 11576981, roughness: 0.95, repeat: 1 }),
    l = I(`tile`, { color: 5591627, roughness: 0.9, repeat: 2 });
  (a.add(L(e + 0.4, 0.3, t + 0.4, c, 0, 0.15, -t / 2, 0.6)),
    a.add(L(e, n, t, o, 0, 0.3 + n / 2, -t / 2, 0.5)));
  let d = 0.3 + n - 0.12,
    f = oe({
      w: e + 0.3,
      d: t + 0.5,
      h: r,
      overhang: 0.24,
      rows: 5,
      cols: Math.max(5, Math.round(e / 0.5)),
      color: 6775900,
    });
  (f.position.set(0, d, -t / 2), a.add(f));
  let p = y({ len: e + 0.34, h: 0.26, mat: l });
  (p.position.set(0, d + r, -t / 2), a.add(p));
  for (let i of [-1, 1])
    a.add(
      z((t + 0.5) / 2, r, 0.34, o, i * (e / 2 - 0.03), 0.3 + n - 0.06, -t / 2),
    );
  a.add(k(1.1, 2.3, 0.12, s, e * 0.05, 1.45, 0.02));
  for (let t of [-1, 1])
    a.add(k(Math.min(1.5, e * 0.26), 1.15, 0.12, s, e * 0.28 * t, 1.75, 0.02));
  return a;
}
function Te(e) {
  let t = new u();
  t.name = `shuyuanmen`;
  let r = new u();
  ((r.rotation.y = -Math.PI / 2), t.add(r));
  let i = { ...e, center: ee },
    a = h(i, { radiusMeters: j, y: 0.01 });
  r.add(a.group);
  let o = -116,
    s = I(`stone`, { color: 12366754, roughness: 0.96, repeat: 1 });
  r.add(w({ w: 260, d: 14.2, cell: 0.6, color: 12366754, y: 0.02 }));
  for (let e of [-1, 1]) r.add(L(260, 0.16, 0.8, s, 0, 0.08, e * 7.4, 0.8));
  let c = P(20261219),
    l = [
      [-112, -64],
      [36, 100],
    ],
    d = [
      [-54, -42],
      [100, 112],
    ],
    p = 0,
    m = [],
    g = (e, t, n, i, a) => {
      let o = i;
      for (; o < a;) {
        let i = 5.3 + c() * 2.1,
          s = o + i / 2;
        if (s + i / 2 > a) break;
        if (!n.some(([e, t]) => s + i / 2 > e && s - i / 2 < t)) {
          let n = 8.4 + c() * 1.6,
            a = 3.5 + c() * 1.3,
            o = 1.5 + c() * 0.55,
            l = c() > 0.82,
            u = c() > 0.14,
            d = ce({
              w: i,
              d: n,
              h: a,
              roofH: o,
              seed: p * 37 + 11,
              twoEave: l,
              dougongOn: u,
            });
          (d.position.set(s, 0, e), (d.rotation.y = t > 0 ? 0 : Math.PI));
          let f = Math.abs(s + 27.5) > 2.8 && Math.abs(s - 9.5) > 2.8;
          (d.add(
            Ce({
              w: i,
              h: a,
              seed: p + 1,
              label: f ? Se[p % Se.length] : null,
            }),
          ),
            r.add(d),
            m.push([s, e + t * 0.62, i * 0.66, 1.15]),
            (p += 1));
        }
        o += i + 0.26;
      }
    };
  (g(-7, 1, l, o, 120), g(7, -1, d, o, 120));
  let _ = v({ text: `文房四宝`, w: 2, h: 0.56 });
  (_.position.set(-27.5, 3.85, -6.76), r.add(_));
  let y = v({ text: `碑 帖`, w: 1.5, h: 0.56 });
  (y.position.set(9.5, 3.85, -6.76), r.add(y));
  let b = 0,
    x = (e, t, n, i, a, o = 7.2, s = 8.8) => {
      let l = i;
      for (; l < a;) {
        let i = 6 + c() * 2.6,
          u = l + i / 2;
        if (u + i / 2 > a) break;
        if (!n.some(([e, t]) => u + i / 2 > e && u - i / 2 < t)) {
          let n = we({
            w: i,
            d: o + c() * (s - o),
            h: 3.4 + c() * 1.1,
            roofH: 1.35 + c() * 0.5,
            seed: b * 29 + 7,
          });
          (n.position.set(u, 0, e),
            (n.rotation.y = t > 0 ? 0 : Math.PI),
            r.add(n),
            m.push([u, e + t * 0.55, i * 0.6, 1]),
            (b += 1));
        }
        l += i + 0.34;
      }
    };
  (x(-19.4, 1, l, -114, 118),
    x(19.4, -1, d, -114, 118),
    x(31.6, -1, [], -106, 106, 7, 8.2));
  let S = ue({ w: 12.6, h: 5.6, roofH: 2.1, plaqueStr: `书院门`, columns: 4 });
  (S.position.set(-122, 0, 0), (S.rotation.y = Math.PI / 2), r.add(S));
  let C = le(-88.5, -26.8, 2.4);
  ((C.userData.kind = `pagodaTower`),
    r.add(C),
    r.add(
      D({
        pts: [
          [-110, -8.4],
          [-110, -56],
          [-66, -56],
          [-66, -8.4],
        ],
        h: 2.9,
        thick: 0.5,
      }),
    ),
    r.add(
      D({
        pts: [
          [-110, -8.4],
          [-92.6, -8.4],
        ],
        h: 2.6,
        thick: 0.5,
      }),
    ),
    r.add(
      D({
        pts: [
          [-84.4, -8.4],
          [-66, -8.4],
        ],
        h: 2.6,
        thick: 0.5,
      }),
    ));
  let T = ue({ w: 7.4, h: 4.6, roofH: 1.5, plaqueStr: `宝庆寺`, columns: 4 });
  (T.position.set(-88.5, 0, -8.4),
    r.add(T),
    r.add(
      w({ w: 44, d: 46, cell: 0.5, color: 11840410, y: 0.03 })
        .translateX(-88)
        .translateZ(-32),
    ));
  let E = de(68, -10.5);
  (r.add(E),
    r.add(
      w({ w: 60, d: 14, cell: 0.55, color: 11971996, y: 0.03 })
        .translateX(68)
        .translateZ(-4),
    ));
  let O = I(`stone`, { color: 10392964, roughness: 0.95, repeat: 1 }),
    M = [];
  for (let e = 0; e < 12; e++) {
    let t = -115 + e * 21;
    (t > 34 && t < 102) || t > 114 || M.push(t);
  }
  for (let e = 0; e < 24; e++) {
    let t = -112 + e * 10 + (c() - 0.5) * 2.2;
    for (let e of M) Math.abs(t - e) < 2.7 && (t += t > e ? 3 : -3);
    if (
      Math.abs(t + 88) < 24 ||
      (t > 34 && t < 102) ||
      Math.abs(t + 122) < 6 ||
      t > 116
    )
      continue;
    let n = e % 2 == 0 ? -1 : 1;
    (r.add(
      xe({
        x: t,
        z: n * 6.35,
        h: 6 + c() * 2,
        s: 0.88 + c() * 0.18,
        seed: e + 1,
      }),
    ),
      r.add(L(1.4, 0.18, 1.4, O, t, 0.09, n * 6.35, 0.8)),
      m.push([t, n * 6.35, 1.55, 1.55]));
  }
  let N = [
    I(`plaster`, { color: 11813679, roughness: 0.9, repeat: 1 }),
    I(`plaster`, { color: 3100003, roughness: 0.9, repeat: 1 }),
    I(`plaster`, { color: 14207920, roughness: 0.9, repeat: 1 }),
  ];
  for (let e = 0; e < 16; e++) {
    let t = -108 + e * 14.4;
    if (
      Math.abs(t + 88) < 20 ||
      (t > 38 && t < 98) ||
      Math.abs(t + 122) < 5 ||
      t > 112
    )
      continue;
    let n = e % 2 ? 3.3 : -3.3,
      i = new u(),
      a = I(`wood`, { color: 9069632, roughness: 0.9, repeat: 1 });
    (i.add(L(2.3, 0.9, 1.15, a, 0, 0.45, 0, 0.7)),
      i.add(
        L(
          2.5,
          0.1,
          1.3,
          I(`wood`, { color: 4861726, roughness: 0.9, repeat: 1 }),
          0,
          0.95,
          0,
          0.7,
        ),
      ));
    for (let [e, t] of [
      [-1.05, -0.55],
      [1.05, -0.55],
      [-1.05, 0.55],
      [1.05, 0.55],
    ])
      i.add(A(0.05, 0.05, 2.25, a, e, 1.12, t, 6));
    let o = k(2.7, 0.07, 1.6, N[e % 3], 0, 2.26, 0);
    ((o.rotation.x = 0.12), i.add(o));
    for (let t = 0; t < 5; t++)
      i.add(
        k(
          0.34,
          0.22,
          0.3,
          N[(e + t) % 3],
          -0.9 + t * 0.45,
          1.05,
          (c() - 0.5) * 0.5,
        ),
      );
    (i.add(V({ x: 0, y: 2, z: 0.72, s: 0.7 })),
      i.position.set(t, 0, n),
      (i.rotation.y = n > 0 ? Math.PI : 0),
      r.add(i));
  }
  for (let e of M) r.add(re(e, { y: 4.75, s: 0.95 }));
  (m.push([-122, 0, 2.6, 9.6]),
    m.push([-88.5, -8.4, 5.6, 2]),
    m.push([-88.5, -26.8, 13, 13]),
    m.push([68, -4, 26, 8]));
  let F = ve(m, 0.5, 0.035);
  F && r.add(F);
  let R = I(`stone`, { color: 11116689, roughness: 0.95, repeat: 1 });
  for (let e of [-1, 1]) {
    let t = new u();
    (t.add(L(1, 0.45, 0.85, R, 0, 0.22, 0, 0.8)),
      t.add(L(0.6, 0.7, 0.9, R, 0, 0.8, 0, 0.8)),
      t.add(new n(new f(0.33, 10, 8), R).translateY(1.28)),
      t.position.set(68 + e * 5.4, 0, -9.6),
      r.add(t));
  }
  for (let e = 0; e < 8; e++)
    r.add(A(0.16, 0.19, 1.5, R, -110 + e * 9.2, 0.75, 6.6, 8));
  return (
    be(r),
    (t.userData.stats = {
      shops: p,
      backHouses: b,
      people: 0,
      radiusMeters: j,
      buildings: a.buildings.length,
    }),
    t
  );
}
var W = {
    x0: -95,
    x1: 95,
    inner: -70,
    outBase: -52,
    h: 12,
    outTop: -55,
    top: 12,
  },
  G = { x0: -20, x1: 20, z0: -72, z1: -52, top: 13.6, openW: 6, openH: 6.5 },
  K = { x0: -21, x1: 21, z0: -52, z1: -6, thick: 15, h: 12 },
  Ee = new Map();
function De(e) {
  if (Ee.has(e)) return Ee.get(e);
  let t = e === `dark`,
    n = document.createElement(`canvas`);
  ((n.width = 512), (n.height = 512));
  let i = n.getContext(`2d`),
    a = t ? [141, 133, 117] : [163, 154, 138];
  ((i.fillStyle = t ? `#605a4d` : `#787163`), i.fillRect(0, 0, 512, 512));
  let o = P(t ? 91 : 37);
  for (let e = 0; e < 8; e++) {
    let t = 1 + (o() - 0.5) * 0.14,
      n = (e % 2) * 64;
    for (let r = -1; r < 5; r++) {
      let s = r * 128 + n,
        c = e * 64,
        l = t * (1 + (o() - 0.5) * 0.24),
        u = a.map((e) => Math.max(0, Math.min(255, Math.round(e * l))));
      ((i.fillStyle = `rgb(${u[0]},${u[1]},${u[2]})`),
        i.fillRect(s + 5, c + 5, 118, 54),
        (i.fillStyle = `rgba(255,255,255,0.07)`),
        i.fillRect(s + 5, c + 5, 118, 3),
        (i.fillStyle = `rgba(0,0,0,0.11)`),
        i.fillRect(s + 5, c + 64 - 5 - 4, 118, 4));
    }
  }
  let c = new d(n);
  return (
    (c.wrapS = c.wrapT = r),
    (c.colorSpace = s),
    (c.anisotropy = 8),
    Ee.set(e, c),
    c
  );
}
var Oe = new Map();
function ke(e) {
  let t = Oe.get(e);
  return (
    t ||
      ((t = new m({
        color: 16777215,
        map: De(e),
        roughness: 0.95,
        metalness: 0,
      })),
      (t.userData.brickSurface = e),
      Oe.set(e, t)),
    t
  );
}
function q() {
  return ke(`light`);
}
function J() {
  return ke(`dark`);
}
function Y() {
  return I(`stone`, { color: 11051153, roughness: 0.95, repeat: 1 });
}
function X(e = 6973279) {
  return I(`tile`, { color: e, roughness: 0.92, repeat: 3 });
}
function Z() {
  return I(`tile`, { color: 3828562, roughness: 0.8, repeat: 2 });
}
function Q() {
  return I(`wood`, { color: 10237220, roughness: 0.78, repeat: 1 });
}
function Ae() {
  return I(`wood`, { color: 7160873, roughness: 0.88, repeat: 1 });
}
function je() {
  return I(`wood`, { color: 3760207, roughness: 0.8, repeat: 1 });
}
function Me({
  x0: e,
  x1: t,
  z: n,
  y: r,
  pitch: i = 1.2,
  merlonW: a = 0.8,
  h: o = 1.8,
  thick: s = 1.1,
  mat: c = null,
  anchor: l = 0,
}) {
  let d = new u(),
    f = c || q(),
    p = J(),
    m = Math.min(e, t),
    h = Math.max(e, t),
    g = Math.ceil((m - l) / i - 0.5),
    _ = Math.floor((h - l) / i - 0.5);
  for (let e = g; e <= _; e++) {
    let t = l + (e + 0.5) * i;
    t - a / 2 < m + 0.15 ||
      t + a / 2 > h - 0.15 ||
      (d.add(L(a, o, s, f, t, r + o / 2, n, 0.7)),
      d.add(L(0.18, 0.28, s + 0.06, p, t, r + o * 0.62, n, 0.9)),
      d.add(L(a + 0.1, 0.12, s + 0.1, p, t, r + o + 0.06, n, 0.9)));
  }
  return d;
}
function Ne({
  z0: e,
  z1: t,
  x: n,
  y: r,
  pitch: i = 1.2,
  merlonW: a = 0.8,
  h: o = 1.8,
  thick: s = 1.1,
  mat: c = null,
  anchor: l = 0,
}) {
  let d = new u(),
    f = c || q(),
    p = J(),
    m = Math.min(e, t),
    h = Math.max(e, t),
    g = Math.ceil((m - l) / i - 0.5),
    _ = Math.floor((h - l) / i - 0.5);
  for (let e = g; e <= _; e++) {
    let t = l + (e + 0.5) * i;
    t - a / 2 < m + 0.15 ||
      t + a / 2 > h - 0.15 ||
      (d.add(L(s, o, a, f, n, r + o / 2, t, 0.7)),
      d.add(L(s + 0.06, 0.28, 0.18, p, n, r + o * 0.62, t, 0.9)),
      d.add(L(s + 0.1, 0.12, a + 0.1, p, n, r + o + 0.06, t, 0.9)));
  }
  return d;
}
function Pe({
  w: e,
  d: t,
  y: n,
  step: r = 0.45,
  len: i = 0.55,
  fly: a = !0,
  mat: o = null,
}) {
  let s = new u(),
    c = o || Ae(),
    l = Math.max(2, Math.round(e / r)),
    d = Math.max(2, Math.round(t / r)),
    f = (e, t, r) => {
      for (let o of [0, 1]) {
        if (o === 1 && !a) break;
        let l = o ? i * 0.7 : i,
          u = n + o * 0.16;
        if (r) {
          let n = k(
            0.1,
            0.1,
            l,
            c,
            e,
            u,
            t + Math.sign(t) * (l / 2 + o * 0.18),
          );
          ((n.rotation.x = 0.16 * Math.sign(t)), s.add(n));
        } else {
          let n = k(
            l,
            0.1,
            0.1,
            c,
            e + Math.sign(e) * (l / 2 + o * 0.18),
            u,
            t,
          );
          ((n.rotation.z = -0.16 * Math.sign(e)), s.add(n));
        }
      }
    };
  for (let n = 0; n < l; n++) {
    let r = -e / 2 + ((n + 0.5) / l) * e;
    (f(r, t / 2, !0), f(r, -t / 2, !0));
  }
  for (let n = 0; n < d; n++) {
    let r = -t / 2 + ((n + 0.5) / d) * t;
    (f(e / 2, r, !1), f(-e / 2, r, !1));
  }
  return s;
}
function Fe({ x0: e, x1: t, z: n, y: r, h: i = 1.1, thick: a = 0.55 }) {
  let o = new u(),
    s = q(),
    c = J(),
    l = t - e;
  (o.add(L(l, i, a, s, (e + t) / 2, r + i / 2, n, 0.7)),
    o.add(L(l, 0.12, a + 0.1, c, (e + t) / 2, r + i + 0.06, n, 0.9)));
  let d = Math.floor(l / 4);
  for (let t = 0; t < d; t++) {
    let s = e + 4 * (t + 0.5);
    o.add(L(0.5, 0.34, a + 0.06, c, s, r + i * 0.62, n, 0.9));
  }
  return o;
}
function Ie({
  w: e = 6,
  h: t = 6.5,
  len: n = 20,
  cx: r = 0,
  cz: i = 0,
  y0: a = 0,
  mat: o = null,
}) {
  let s = new u(),
    c = o || q(),
    l = e / 2,
    d = t - l;
  for (let e = 0; e < 9; e++) {
    let t = (e / 9) * Math.PI,
      o = Math.PI * ((e + 1) / 9),
      u = (t + o) / 2,
      f = L(l * Math.abs(o - t) * 1.06, 0.34, n, c, 0, 0, 0, 0.9);
    (f.position.set(
      r + Math.cos(u) * (l + 0.1),
      a + d + Math.sin(u) * (l + 0.1),
      i,
    ),
      (f.rotation.z = u - Math.PI / 2),
      s.add(f));
  }
  for (let e of [i - n / 2 + 0.08, i + n / 2 - 0.08])
    for (let t = 0; t < 9; t++) {
      let n = Math.PI * ((t + 0.5) / 9),
        i = L((Math.PI / 9) * l * 1.2, 0.6, 0.3, Y(), 0, 0, 0, 0.7);
      (i.position.set(
        r + Math.cos(n) * (l + 0.42),
        a + d + Math.sin(n) * (l + 0.42),
        e,
      ),
        (i.rotation.z = n - Math.PI / 2),
        s.add(i));
    }
  for (let e of [-1, 1])
    s.add(L(0.5, d, n, c, r + e * (l + 0.25), a + d / 2, i, 0.6));
  return s;
}
var Le = null;
function Re() {
  return (
    Le ||
    ((Le = new m({
      color: 7170659,
      roughness: 0.97,
      metalness: 0,
      emissive: 2829617,
      emissiveIntensity: 1,
      fog: !0,
    })),
    Le)
  );
}
function ze({
  w: e = 6,
  zMouth: t,
  zDeep: n,
  cx: r = 0,
  y: i = 0.02,
  opacity: a = 0.7,
  withBand: o = !0,
} = {}) {
  let s = new u(),
    c = Math.abs(t - n),
    l = (t + n) / 2,
    d = I(`stone`, { color: 9407361, roughness: 0.97, repeat: 2 });
  s.add(L(e - 0.22, 0.14, c, d, 0, i + 0.07, 0, 0.55));
  for (let t of [-1, 1])
    s.add(L(0.22, 0.6, c, Re(), t * (e / 2 - 0.11), i + 0.3, 0, 0.5));
  if (o) {
    let t = _e(c - 0.3, e - 0.36, i + 0.155, a);
    s.add(t);
  }
  return (
    s.position.set(r, 0, l),
    (s.userData.tunnel = { w: e, len: +c.toFixed(2), zMouth: t, zDeep: n }),
    s
  );
}
function Be(e) {
  let t = new u(),
    r = q(),
    i = Q(),
    a = je(),
    o = Y(),
    s = 5.6,
    c = e;
  (t.add(L(44.4, 0.9, 21.4, o, 0, c + 0.45, 0, 0.6)),
    t.add(L(43.4, 0.35, 20.4, o, 0, c + 1.08, 0, 0.6)));
  let l = c + 1.2;
  for (let e = 0; e <= 7; e++) {
    let n = -20 + (e / 7) * 40;
    for (let r = 0; r <= 3; r++) {
      let a = -17 / 2 + (r / 3) * 17;
      (e > 0 && e < 7 && r > 0 && r < 3) ||
        (t.add(A(0.34, 0.38, 9, i, n, l + 9 / 2, a, 10)),
        t.add(A(0.46, 0.5, 0.22, o, n, l + 0.11, a, 12)));
    }
  }
  let d = 36.8,
    f = 8.1,
    m = 1.4;
  t.add(L(d, f, 12.4, r, 0, l + f / 2, -1.4 / 2, 0.45));
  let h = 6.4,
    y = [-6.2, 0, 6.2];
  for (let [e, n] of [
    [-36.8 / 2, -8.3],
    [-4.1, -2.1],
    [2.1, 4.1],
    [8.3, d / 2],
  ])
    t.add(L(n - e, f, m, r, (e + n) / 2, l + f / 2, 6.2, 0.45));
  for (let e of y)
    t.add(
      L(
        4.2,
        1.6999999999999993,
        m,
        r,
        e,
        l + h + 1.6999999999999993 / 2,
        6.2,
        0.45,
      ),
    );
  let b = Q(),
    x = I(`wood`, { color: 7156516, roughness: 0.86, repeat: 1 }),
    S = I(`stone`, {
      color: 12556886,
      roughness: 0.42,
      metalness: 0.5,
      repeat: 1,
    });
  for (let e of y) {
    let n = L(
      4.1000000000000005,
      6.300000000000001,
      0.14,
      b,
      e,
      l + 6.300000000000001 / 2,
      6.050000000000001,
      0.9,
    );
    ((n.userData.kind = `towerDoorLeaf`), t.add(n));
    for (let n = 0; n < 5; n++)
      for (let r = 0; r < 7; r++) {
        let i = A(
          0.085,
          0.085,
          0.1,
          S,
          e - 1.6 + n * 0.8,
          l + 0.85 + r * 0.78,
          6.180000000000001,
          6,
        );
        ((i.userData.kind = `towerDoorStud`), t.add(i));
      }
    for (let n of [-1, 1]) {
      let r = L(
        0.26,
        6.7,
        0.34,
        x,
        e + n * 2.23,
        l + 6.7 / 2,
        6.800000000000001,
        0.9,
      );
      ((r.userData.kind = `towerDoorFrame`), t.add(r));
    }
    (t.add(
      L(
        5.1000000000000005,
        0.3,
        0.34,
        x,
        e,
        l + h + 0.15,
        6.800000000000001,
        0.9,
      ),
    ),
      t.add(L(4.4, 0.18, 1.5999999999999999, Y(), e, l + 0.09, 6.2, 0.6)));
  }
  for (let e of [-1, 1])
    for (let n = 0; n < 4; n++) {
      let r = e * (9.6 + n * 1.9),
        i = B({ w: 1.5, h: 2.6, cols: 3, rows: 3 });
      (i.position.set(r, l + 5.58, 6.930000000000001), t.add(i));
    }
  (t.add(L(40.6, 0.55, 0.42, a, 0, l + 9 - 0.45, 17 / 2 - 0.1, 1)),
    t.add(L(40.6, 0.55, 0.42, a, 0, l + 9 - 0.45, -8.4, 1)),
    t.add(L(0.42, 0.55, 17.6, a, 19.9, l + 9 - 0.45, 0, 1)),
    t.add(L(0.42, 0.55, 17.6, a, -19.9, l + 9 - 0.45, 0, 1)),
    t.add(L(40.9, 0.34, 0.5, a, 0, l + 9 + 0.1, 17 / 2 - 0.08, 1)),
    t.add(L(40.9, 0.34, 0.5, a, 0, l + 9 + 0.1, -8.42, 1)));
  let w = l + 9 + 0.28,
    T = (e, n, r, i) => {
      let a = Math.max(2, Math.round(e / i)),
        o = Math.max(2, Math.round(n / i));
      for (let o = 0; o < a; o++) {
        let s = -e / 2 + ((o + 0.5) / a) * e;
        for (let e of [n / 2 - 0.1, -n / 2 + 0.1]) {
          let n = C({ width: i, tiers: 2 });
          (n.position.set(s, r, e),
            (n.rotation.y = e > 0 ? 0 : Math.PI),
            t.add(n));
        }
      }
      for (let a = 0; a < o; a++) {
        let s = -n / 2 + ((a + 0.5) / o) * n;
        for (let n of [e / 2 - 0.1, -e / 2 + 0.1]) {
          let e = C({ width: i, tiers: 2 });
          (e.position.set(n, r, s),
            (e.rotation.y = n > 0 ? Math.PI / 2 : -Math.PI / 2),
            t.add(e));
        }
      }
    };
  T(40.2, 17.2, w, 1.2);
  let E = _({
    w: 43.2,
    d: 20.2,
    h: 2.9,
    overhang: 2.6,
    color: 6973279,
    rows: 18,
    cols: 38,
  });
  (E.position.set(0, w + 1.15, 0), t.add(E));
  let D = w + 1.15;
  for (let [e, n, r, i] of [
    [0, 12.7, 48.6, 0],
    [0, -20.2 / 2 - 2.6, 48.6, 0],
    [43.2 / 2 + 2.6, 0, 25.6, Math.PI / 2],
    [-43.2 / 2 - 2.6, 0, 25.6, Math.PI / 2],
  ]) {
    let a = L(r, 0.2, 0.42, Z(), e, D - 0.15, n, 1);
    ((a.rotation.y = i), t.add(a));
  }
  t.add(Pe({ w: 43.2 + 5.2, d: 25.4, y: D - 0.32, step: 0.45, len: 0.55 }));
  let O = D + 1.35;
  (t.add(L(36.6, 0.42, 16.6, Ae(), 0, O, 0, 0.9)),
    T(32.3, 12.3, O - 0.62, 1.1));
  let k = O + 0.42;
  t.add(L(32, s, 12, r, 0, k + s / 2, 0, 0.45));
  for (let e = 0; e <= 6; e++) {
    let n = -16 + (e / 6) * 32;
    for (let e of [6.1, -6.1]) t.add(A(0.24, 0.26, s, i, n, k + s / 2, e, 8));
  }
  for (let e = 0; e < 6; e++) {
    let n = -16 + ((e + 0.5) / 6) * 32;
    for (let e of [6.06, -6.06]) {
      let r = B({ w: 2.6, h: 2.2, cols: 4, rows: 3 });
      (r.position.set(n, k + s * 0.55, e),
        e < 0 && (r.rotation.y = Math.PI),
        t.add(r));
    }
  }
  let ee = O + 0.2;
  for (let [e, n, r, i] of [
    [0, 16.6 / 2 - 0.2, 36.2, 0],
    [0, -16.6 / 2 + 0.2, 36.2, 0],
    [36.6 / 2 - 0.2, 0, 16.2, Math.PI / 2],
    [-18.1, 0, 16.2, Math.PI / 2],
  ]) {
    let a = new u(),
      o = Math.max(3, Math.round(r / 1.6));
    for (let e = 0; e <= o; e++) {
      let t = -r / 2 + (e / o) * r;
      a.add(L(0.16, 1, 0.16, Y(), t, 0.5, 0, 0.9));
    }
    (a.add(L(r, 0.12, 0.22, Y(), 0, 1, 0, 0.9)),
      a.position.set(e, ee, n),
      (a.rotation.y = i),
      t.add(a));
  }
  let j = k + s;
  (t.add(L(32.7, 0.5, 0.4, a, 0, j - 0.35, 5.95, 1)),
    t.add(L(32.7, 0.5, 0.4, a, 0, j - 0.35, -5.95, 1)),
    t.add(L(0.4, 0.5, 12.7, a, 15.95, j - 0.35, 0, 1)),
    t.add(L(0.4, 0.5, 12.7, a, -15.95, j - 0.35, 0, 1)),
    T(32.2, 12.2, j + 0.2, 1.2));
  let M = g({
    w: 34.4,
    d: 14.4,
    h: 6.2,
    overhang: 3,
    topW: 16,
    topD: 0,
    color: 6973279,
    curve: 0.4,
    rows: 24,
    cols: 34,
    ridge: !0,
  });
  (M.position.set(0, j + 1.5, 0),
    t.add(M),
    t.add(Pe({ w: 34.4 + 5.8, d: 20.2, y: j + 1.2, step: 0.45, len: 0.55 })));
  for (let e of [-1, 1]) t.add(z(4.6, 4.2, 0.4, je(), e * 17.2, j + 1.9, 0));
  let N = j + 1.5;
  for (let [e, n, r, i] of [
    [0, 10.2, 40.4, 0],
    [0, -14.4 / 2 - 3, 40.4, 0],
    [20.2, 0, 20.4, Math.PI / 2],
    [-34.4 / 2 - 3, 0, 20.4, Math.PI / 2],
  ]) {
    let a = L(r, 0.22, 0.46, Z(), e, N - 0.1, n, 1);
    ((a.rotation.y = i), t.add(a));
  }
  let P = new n(new p(16.8, 0.7, 0.9), X());
  (P.position.set(0, N + 6.2 + 0.35, 0), t.add(P));
  for (let e of [-1, 1])
    t.add(L(0.7, 1.2, 0.8, X(), e * 8.2, N + 6.2 + 0.9, 0, 1.2));
  let F = v({ text: `永宁门`, w: 3.8, h: 1.25 });
  (F.position.set(0, j - 1.15, 6.32), t.add(F));
  let R = v({ text: `古城雄镇`, w: 2.6, h: 0.9 });
  return (R.position.set(0, l + 9 - 1.35, 7.220000000000001), t.add(R), t);
}
function Ve() {
  let e = new u(),
    t = q(),
    r = J(),
    { x0: i, x1: a, z0: o, z1: s, thick: c, h: l } = K,
    d = l;
  for (let n of [1, -1]) {
    let u = n > 0 ? a - c / 2 : i + c / 2;
    if (n > 0) {
      (e.add(L(c, l, -32 - o, t, u, l / 2, (o + -29 - 3) / 2, 0.45)),
        e.add(L(c, l, s - -26, t, u, l / 2, (-26 + s) / 2, 0.45)),
        e.add(L(c, l - 6.5, 6, t, u, (l + 6.5) / 2, -29, 0.45)));
      let n = Ie({ w: 6, h: 6.5, len: c, cx: 0, cz: 0, y0: 0, mat: Re() });
      ((n.rotation.y = Math.PI / 2), n.position.set(u, 0, -29), e.add(n));
    } else e.add(L(c, l, s - o, t, u, l / 2, (o + s) / 2, 0.45));
    (e.add(L(c, 0.3, s - o, r, u, l + 0.15, (o + s) / 2, 0.9)),
      e.add(
        Ne({
          z0: o + 1,
          z1: s - 1.2,
          x: u + n * (c / 2 - 0.7),
          y: d,
          pitch: 1.2,
          h: 1.8,
          thick: 1.1,
        }),
      ));
  }
  for (let n of [1, -1]) {
    let r = n > 0 ? a - c + 0.88 : i + c - 0.88;
    e.add(L(0.55, 1.1, s - o - 2, t, r, d + 0.55, (o + s) / 2, 0.7));
  }
  let f = 6.5,
    p = s - c / 2;
  (e.add(L((a - i) / 2 - 3, l, c, t, (i - 3) / 2, l / 2, p, 0.45)),
    e.add(L((a - i) / 2 - 3, l, c, t, (a + 3) / 2, l / 2, p, 0.45)),
    e.add(L(6, l - f, c, t, 0, (l + f) / 2, p, 0.45)),
    e.add(Ie({ w: 6, h: f, len: c, cx: 0, cz: p, y0: 0, mat: Re() })),
    e.add(ze({ w: 6, zMouth: s, zDeep: s - c, cx: 0, y: 0.02, opacity: 0.7 })),
    e.add(L(a - i, 0.3, c, r, 0, l + 0.15, p, 0.9)),
    e.add(
      Me({
        x0: i + 0.6,
        x1: a - 0.6,
        z: p + c / 2 - 0.7,
        y: d,
        pitch: 1.2,
        h: 1.8,
      }),
    ),
    e.add(
      w({ w: a - i - 2 * c, d: s - o - c, cell: 0.5, color: 11774617, y: 0.04 })
        .translateX(0)
        .translateZ((o + s - c) / 2),
    ));
  for (let r = 0; r < 2; r++) {
    let i = a - c - 3.2,
      s = o + 6 + r * 8;
    e.add(L(5.4, 3.2, 6.2, t, i, 1.6, s, 0.5));
    let l = new n(
      b({ w: 6.4, d: 7.2, h: 1.6, overhang: 0.5, rows: 5, cols: 8 }),
      X(),
    );
    (l.position.set(i, 3.2, s), e.add(l));
  }
  return e;
}
function He({ w: e = 6.4, d: t = 8, h: r = 4, seed: i = 1 } = {}) {
  let a = new u(),
    o = I(`brick`, {
      color: [12562839, 13089440, 11839116][i % 3],
      roughness: 0.94,
      repeat: 1,
    }),
    s = I(`wood`, { color: 7292202, roughness: 0.86, repeat: 1 }),
    c = Y(),
    l = I(`wood`, { color: 2366484, roughness: 0.7, repeat: 1 });
  (a.add(L(e + 0.4, 0.28, t + 0.4, c, 0, 0.14, -t / 2, 0.6)),
    a.add(L(e, r, t, o, 0, 0.28 + r / 2, -t / 2, 0.5)),
    a.add(L(1.2, 2.2, 0.14, s, e * 0.06, 1.38, 0.02, 0.9)));
  for (let t of [-1, 1]) {
    let n = B({ w: Math.min(1.3, e * 0.26), h: 1.35, cols: 3, rows: 2 });
    (n.position.set(t * (e / 2 - 0.82), 1.75, 0.02), a.add(n));
  }
  a.add(k(e * 0.42, 0.5, 0.08, l, 0, 0.28 + r - 0.62, 0.1));
  let d = new n(
    b({
      w: e + 0.3,
      d: t + 0.5,
      h: 1.6,
      overhang: 0.4,
      rows: 6,
      cols: Math.max(6, Math.round(e / 0.5)),
    }),
    X(),
  );
  (d.position.set(0, 0.28 + r - 0.1, -t / 2), a.add(d));
  for (let n of [-1, 1])
    a.add(z((t + 0.5) / 2, 1.6, 0.38, o, (e / 2) * n, 0.28 + r - 0.05, -t / 2));
  return a;
}
function Ue({ w: e = 12, d: t = 7, bodyH: n = 5, roofH: r = 3.4 } = {}) {
  let i = new u(),
    a = q(),
    o = Q(),
    s = je(),
    c = Y();
  i.add(L(e + 2.2, 0.7, t + 2.2, c, 0, 0.35, 0, 0.7));
  let l = 0.7;
  for (let r = 0; r <= 3; r++) {
    let a = -e / 2 + (r / 3) * e;
    for (let e of [t / 2 - 0.3, -t / 2 + 0.3])
      (i.add(A(0.24, 0.26, n, o, a, l + n / 2, e, 8)),
        i.add(A(0.32, 0.34, 0.18, c, a, 0.7899999999999999, e, 10)));
  }
  (i.add(L(e - 1.6, n - 0.6, t - 1.6, a, 0, l + (n - 0.6) / 2, 0, 0.45)),
    i.add(L(3.4, 3.6, 0.22, o, 0, 2.5, (t - 1.6) / 2 + 0.02, 0.9)));
  for (let e of [-1, 1]) {
    let r = B({ w: 2, h: 1.7, cols: 3, rows: 2 });
    (r.position.set(e * 4, l + n * 0.58, (t - 1.6) / 2 + 0.03), i.add(r));
  }
  (i.add(L(e + 0.5, 0.42, 0.36, s, 0, l + n - 0.3, t / 2 - 0.1, 1)),
    i.add(L(e + 0.5, 0.42, 0.36, s, 0, l + n - 0.3, -t / 2 + 0.1, 1)));
  let d = Math.max(2, Math.round(e / 1.1));
  for (let r = 0; r < d; r++) {
    let a = -e / 2 + ((r + 0.5) / d) * e;
    for (let e of [t / 2 - 0.05, -t / 2 + 0.05]) {
      let t = C({ width: 1.1, tiers: 2 });
      (t.position.set(a, l + n + 0.2, e),
        (t.rotation.y = e > 0 ? 0 : Math.PI),
        i.add(t));
    }
  }
  for (let r = 0; r <= 2; r++) {
    let a = -t / 2 + (r / 2) * t;
    for (let t of [e / 2 - 0.05, -e / 2 + 0.05]) {
      let e = C({ width: 1.1, tiers: 2 });
      (e.position.set(t, l + n + 0.2, a),
        (e.rotation.y = t > 0 ? Math.PI / 2 : -Math.PI / 2),
        i.add(e));
    }
  }
  let f = g({
    w: e,
    d: t,
    h: r,
    overhang: 1.8,
    topW: e * 0.34,
    topD: 0,
    color: 6973279,
    curve: 0.38,
    rows: 12,
    cols: 16,
  });
  (f.position.set(0, l + n + 0.55, 0), i.add(f));
  let p = l + n + 0.55;
  for (let [n, r, a, o] of [
    [0, t / 2 + 1.8, e + 3.6, 0],
    [0, -(t / 2 + 1.8), e + 3.6, 0],
    [e / 2 + 1.8, 0, t + 3.6, Math.PI / 2],
    [-(e / 2 + 1.8), 0, t + 3.6, Math.PI / 2],
  ]) {
    let e = L(a, 0.2, 0.42, Z(), n, p + 0.05, r, 1);
    ((e.rotation.y = o), i.add(e));
  }
  i.add(Pe({ w: e + 3.4, d: t + 3.4, y: p - 0.2, step: 0.42, len: 0.5 }));
  for (let n of [-1, 1])
    i.add(z(t / 2 + 0.6, r * 0.6, 0.35, s, n * (e / 2 + 0.9), p + 0.5, 0));
  return i;
}
function We(e, t, n) {
  let r = new u(),
    i = Q(),
    a = q(),
    o = Y(),
    s = 8.4,
    c = 4.6;
  (r.add(L(10, 0.5, 10, o, 0, 0.25, 0, 0.7)),
    r.add(L(7.4, c, 7.4, a, 0, 2.8, 0, 0.5)));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      r.add(A(0.24, 0.26, c, i, e * (s / 2 - 0.2), 2.8, t * (s / 2 - 0.2), 8));
  for (let e = 0; e < 4; e++) {
    let t = C({ width: s * 0.8, tiers: 2 }),
      n = (e / 4) * Math.PI * 2;
    (t.position.set(
      Math.sin(n) * (s / 2 - 0.1),
      5.1 + 0.1,
      Math.cos(n) * (s / 2 - 0.1),
    ),
      (t.rotation.y = n),
      r.add(t));
  }
  let l = B({ w: 2.4, h: 1.9, cols: 4, rows: 2 });
  (l.position.set(0, 3.03, s / 2 - 0.48), r.add(l));
  let d = g({
    w: s,
    d: s,
    h: 3,
    overhang: 1.7,
    topW: 3.4,
    topD: 0,
    color: 6973279,
    curve: 0.4,
    rows: 8,
    cols: 10,
  });
  (d.position.set(0, 5.1 + 0.55, 0), r.add(d));
  for (let [e, t, n, i] of [
    [0, 5.9, 11.8, 0],
    [0, -5.9, 11.8, 0],
    [5.9, 0, 11.8, Math.PI / 2],
    [-5.9, 0, 11.8, Math.PI / 2],
  ]) {
    let a = L(n, 0.18, 0.4, Z(), e, 5.6, t, 1.2);
    ((a.rotation.y = i), r.add(a));
  }
  return (r.position.set(e, n, t), r);
}
var $ = { z0: 40, z1: 70, halfLen: 168, waterY: -0.45, bedY: -2.2, top: 0.78 };
function Ge() {
  let e = new u(),
    t = Y(),
    r = ($.z0 + $.z1) / 2,
    i = $.z1 - $.z0,
    a = $.halfLen,
    s = I(`water`, {
      color: 3103317,
      roughness: 0.34,
      metalness: 0.08,
      repeat: 1,
      transparent: !1,
      opacity: 1,
    });
  e.add(
    L(
      a * 2,
      0.2,
      i,
      I(`stone`, { color: 2305064, roughness: 1, repeat: 3 }),
      0,
      $.bedY,
      r,
      0.5,
    ),
  );
  let c = new n(new o(a * 2, i), s);
  ((c.rotation.x = -Math.PI / 2),
    c.position.set(0, $.waterY, r),
    (c.name = `moatWater`),
    e.add(c));
  let l = I(`water`, {
    color: 10407876,
    roughness: 0.3,
    metalness: 0.1,
    repeat: 1,
    transparent: !0,
    opacity: 0.13,
  });
  for (let t = 0; t < 9; t++) {
    let i = r - 12 + t * 3.05,
      s = P(t * 7.7);
    for (let r = 0; r < 11; r++) {
      if ((r * 5 + t * 3) % 4 == 0) continue;
      let c = 3.4 + s() * 8.6,
        u = -a + 8 + (r * (a * 2 - 16)) / 10.5 + s() * 3.2,
        d = new n(new o(c, 0.3 + s() * 0.34), l);
      ((d.rotation.x = -Math.PI / 2),
        d.position.set(u, $.waterY + 0.02, i + (s() - 0.5) * 0.9),
        (d.name = `moatGlint`),
        e.add(d));
    }
  }
  for (let [n, r] of [
    [$.z0, -1],
    [$.z1, 1],
  ]) {
    (e.add(
      L(
        a * 2,
        $.top - $.bedY + 0.2,
        1.2,
        t,
        0,
        ($.top + $.bedY) / 2,
        n + r * 0.6,
        0.55,
      ),
    ),
      e.add(L(a * 2, 0.24, 1.6, t, 0, $.top + 0.12, n + r * 0.6, 0.8)));
    for (let i = 0; i < 47; i++) {
      let o = -a + 4 + i * 7.2;
      e.add(L(3.2, 0.5, 0.2, t, o, $.waterY - 0.42, n + r * 1.24, 1));
    }
    for (let i = 0; i < 43; i++) {
      let o = -a + 6 + i * 7.6;
      Math.abs(o) < 6.2 ||
        e.add(L(0.24, 1.05, 0.24, t, o, $.top + 0.72, n + r * 2.2, 1));
    }
    let i = n + r * 2.2;
    for (let [n, r] of [
      [1.24, 0.16],
      [0.86, 0.42],
    ])
      for (let [o, s] of [
        [-a + 2, -6.4],
        [6.4, a - 2],
      ])
        e.add(L(s - o, r, 0.16, t, (o + s) / 2, $.top + n, i, 0.9));
  }
  let d = 9.5,
    f = 1.52,
    p = 3.9,
    m = 17.6125 / 3.1,
    h = -4.531451612903226,
    g = [46, 55, 64];
  for (let [n, r] of [
    [34, g[0] - p],
    [g[0] + p, g[1] - p],
    [g[1] + p, g[2] - p],
    [g[2] + p, 76],
  ])
    e.add(
      L(
        d,
        f - $.bedY + 0.3,
        Math.max(0.4, r - n),
        t,
        0,
        (f + $.bedY - 0.3) / 2,
        (n + r) / 2,
        0.5,
      ),
    );
  for (let n of g)
    for (let r = 0; r < 11; r++) {
      let i = -3.9 + (r / 11) * 2 * p,
        a = -3.9 + ((r + 1) / 11) * 2 * p,
        o = (i + a) / 2,
        s = h + Math.sqrt(Math.max(0.01, m * m - i * i)),
        c = h + Math.sqrt(Math.max(0.01, m * m - a * a)),
        l = (s + c) / 2,
        u = Math.hypot(a - i, c - s) * 1.12,
        d = -Math.atan(-o / Math.sqrt(Math.max(0.01, m * m - o * o))),
        f = L(9.66, 0.52, u, t, 0, l + 0.26, n + o, 0.8);
      ((f.rotation.x = d), e.add(f));
      for (let r of [-1, 1]) {
        let i = L(0.3, 0.66, u * 1.02, t, r * 4.95, l + 0.31, n + o, 1);
        ((i.rotation.x = d), e.add(i));
      }
    }
  (e.add(L(d, 0.4700000000000001, 42, t, 0, 2.57 / 2, 55, 0.5)),
    e.add(L(9, 0.1, 42, t, 0, 1.57, 55, 1.1)));
  for (let [n, r] of [
    [34, -1],
    [76, 1],
  ])
    for (let i = 0; i < 6; i++) {
      let a = f - (i + 1) * (f / 7);
      e.add(L(d, a, 0.36, t, 0, a / 2, n + r * (i + 0.5) * 0.36, 0.9));
    }
  for (let n of [-1, 1]) {
    let r = n * (d / 2 - 0.42);
    for (let n = 0; n <= 18; n++) {
      let i = 36 + (n / 18) * 38;
      e.add(L(0.24, 1.05, 0.24, t, r, 2.04, i, 1));
    }
    (e.add(L(0.34, 0.2, 38, t, r, 2.6, 55, 1)),
      e.add(L(0.26, 0.5, 38, t, r, 2.2800000000000002, 55, 1)));
    for (let n of [35.4, 74.6]) e.add(L(0.7, 0.9, 1, t, r, 1.97, n, 0.9));
  }
  return (
    (e.userData.stats = {
      arches: 3,
      span: p * 2,
      waterY: $.waterY,
      top: $.top,
    }),
    e
  );
}
function Ke() {
  let e = new u(),
    t = Y(),
    r = Ae(),
    i = w({ w: 152, d: 92, cell: 0.62, color: 11445394, y: 0.03 });
  (i.position.set(0, 0.03, -6), e.add(i));
  let a = w({ w: 16, d: 88, cell: 0.5, color: 10327170, y: 0.045 });
  (a.position.set(0, 0.045, -6), e.add(a));
  let o = w({ w: 152, d: 15, cell: 0.55, color: 11971479, y: 0.05 });
  (o.position.set(0, 0.05, 32), e.add(o));
  let s = w({ w: 22, d: 70, cell: 0.55, color: 11050894, y: 0.025 });
  (s.position.set(0, 0.025, -110), e.add(s));
  for (let n of [-1, 1]) {
    (e.add(L(1.1, 0.9, 34, t, n * 50, 0.45, 4, 0.7)),
      e.add(L(1.5, 0.16, 34, t, n * 50, 0.98, 4, 0.9)));
    for (let r = 0; r < 9; r++)
      e.add(L(0.34, 1.15, 0.34, t, n * 50, 0.57, -12 + r * 4.2, 1));
  }
  let c = I(`plaster`, { color: 10261380, roughness: 0.98, repeat: 1 }),
    l = [];
  for (let e = 0; e < 5; e++) l.push([-40, -44 + e * 16], [40, -44 + e * 16]);
  let d = [];
  for (let [n, r] of l) {
    let i = L(4.2, 0.42, 4.2, t, n, 0.21, r, 0.9);
    ((i.userData.kind = `pitSeat`),
      e.add(i),
      e.add(L(4.56, 0.14, 4.56, t, n, 0.49, r, 1)));
    let a = L(4, 0.1, 4, c, n, 0.3, r, 0.8);
    ((a.userData.kind = `pitSoil`), e.add(a));
    let o = T({
      x: n,
      z: r,
      h: 6.4,
      s: 1,
      seed: 40 + (n > 0 ? 7 : 0) + Math.round(r),
    });
    ((o.position.y = 0.4), (o.userData.kind = `pitTree`), d.push(o), e.add(o));
  }
  for (let n = 0; n < 10; n++)
    e.add(A(0.2, 0.24, 1, t, -27 + n * 6.2, 0.5, 24, 8));
  for (let r of [-1, 1]) {
    let i = new u();
    (i.add(L(1.3, 1.1, 1, t, 0, 0.55, 0, 0.8)),
      i.add(L(0.7, 0.85, 1.1, t, 0, 1.5, 0, 0.8)),
      i.add(new n(new f(0.4, 10, 8), t).translateY(2.15)),
      i.position.set(r * 4.85, 0, -48.6),
      e.add(i));
  }
  let p = I(`plaster`, { color: 11023914, roughness: 0.9, repeat: 1 });
  for (let i of [-1, 1])
    for (let a of [-1, 1]) {
      let o = i * 26,
        s = -34 + a * 8;
      (e.add(L(1.9, 0.34, 1.9, t, o, 0.17, s, 0.8)),
        e.add(L(1.4, 0.5, 1.4, t, o, 0.55, s, 0.9)),
        e.add(A(0.13, 0.19, 10.6, r, o, 6.1, s, 8)),
        e.add(
          new n(
            new f(0.17, 8, 6),
            I(`stone`, {
              color: 14201946,
              roughness: 0.4,
              metalness: 0.5,
              repeat: 1,
            }),
          )
            .translateY(11.5)
            .translateX(o)
            .translateZ(s),
        ));
      for (let t = 0; t < 3; t++) {
        let n = k(
          0.05,
          1.55,
          0.62 - t * 0.06,
          p,
          o + 0.12 + t * 0.02,
          10.4 - t * 0.06,
          s + 0.34 + t * 0.6,
        );
        ((n.rotation.x = 0.1 * (t % 2 ? -1 : 1)),
          (n.rotation.z = 0.06 * t),
          e.add(n));
      }
    }
  for (let t = 0; t < 6; t++) {
    let n = -45 + t * 18;
    (e.add(A(0.12, 0.16, 4.2, r, n, 2.1, -12, 8)),
      e.add(V({ x: n, y: 4.6, z: -12, s: 1.5 })));
  }
  be(e);
  for (let e of d)
    e.traverse((e) => {
      e.isMesh && (e.castShadow = !0);
    });
  return e;
}
function qe(e) {
  let t = new u(),
    n = q(),
    r = J(),
    i = Y(),
    { x0: a, x1: o, inner: s, outBase: c, h: l } = W,
    d = 7.2,
    f = c + 1.2,
    p = s - 1.2,
    m = f - p,
    h = (f + p) / 2,
    g = l + 1.4,
    _ = e > 0 ? o : a,
    v = e * d,
    y = Math.min(0, v),
    b = Math.max(0, v);
  return (
    t.add(
      R({
        c: [
          [0, 0, f],
          [v, 0, f],
          [v, g, f - 0.6],
          [0, g, f - 0.6],
          [0, 0, p],
          [v, 0, p],
          [v, g, p],
          [0, g, p],
        ],
        mat: n,
        s: 0.42,
      }),
    ),
    t.add(L(d, 0.3, m, r, v / 2, g + 0.15, h, 0.9)),
    t.add(L(7.6000000000000005, 0.8, m + 0.4, i, v / 2, 0.4, h, 0.8)),
    t.add(
      Me({
        x0: y,
        x1: b,
        z: f - 1.15,
        y: g + 0.28,
        pitch: 1.2,
        h: 1.8,
        thick: 1.1,
      }),
    ),
    t.add(
      Ne({
        z0: p + 0.6,
        z1: f - 0.6,
        x: v - e * 0.55,
        y: g + 0.28,
        pitch: 1.2,
        h: 1.8,
        thick: 1.1,
      }),
    ),
    t.add(
      Fe({
        x0: y + 0.3,
        x1: b - 0.3,
        z: p + 0.3,
        y: g + 0.28,
        h: 1.1,
        thick: 0.55,
      }),
    ),
    t.position.set(_, 0, 0),
    (t.userData.bastion = {
      sx: e,
      W: d,
      bw: m,
      top: g,
      x: _,
      xOut: _ + e * d,
    }),
    t
  );
}
function Je(e) {
  let t = new u();
  t.name = `yongningmen`;
  let r = { ...e, center: M },
    i = h(r, { radiusMeters: N, y: 0.01 });
  for (let e of [...i.group.children])
    (e.name === `waters` || e.name === `roads:dash`) && i.group.remove(e);
  t.add(i.group);
  let a = q(),
    o = J(),
    s = Y(),
    { x0: c, x1: l, inner: d, outBase: p, outTop: m, h: g } = W,
    _ = [
      [c, G.x0],
      [G.x1, l],
    ];
  for (let [e, n] of _) {
    let r = n - e,
      i = (e + n) / 2;
    (t.add(
      R({
        c: [
          [e, 0, p],
          [n, 0, p],
          [n, g, m],
          [e, g, m],
          [e, 0, d],
          [n, 0, d],
          [n, g, d],
          [e, g, d],
        ],
        mat: a,
        s: 0.42,
      }),
    ),
      t.add(L(r, 0.28, m - d, o, i, g + 0.14, (d + m) / 2, 0.9)),
      t.add(
        Me({
          x0: e,
          x1: n,
          z: m - 0.55,
          y: g + 0.28,
          pitch: 1.2,
          h: 1.8,
          thick: 1.1,
        }),
      ));
    let l = c + 24,
      u = l - 3.4,
      f = l + 3.4,
      h =
        f > e && u < n
          ? [
              [e + 0.3, u],
              [f, n - 0.3],
            ]
          : [[e + 0.3, n - 0.3]];
    for (let [e, n] of h)
      n - e < 1 ||
        t.add(
          Fe({ x0: e, x1: n, z: d + 0.3, y: g + 0.28, h: 1.1, thick: 0.55 }),
        );
    t.add(L(r, 0.8, p - d + 0.4, s, i, 0.4, (d + p) / 2, 0.8));
  }
  {
    let e = _e(l - c, 16, 0.055, 0.62);
    (e.position.set((c + l) / 2, 0.055, p + 8),
      (e.userData.kind = `wallFootShade`),
      t.add(e));
  }
  for (let e of [-1, 1]) t.add(qe(e));
  let v = Be(G.top);
  (v.position.set(0, 0, (G.z0 + G.z1) / 2), t.add(v));
  for (let e of [-1, 1]) {
    let n = e * (G.x1 - 1.2);
    t.add(L(2.4, g + 0.6, 4, a, n, (g + 0.6) / 2, d - 1.4, 0.5));
  }
  (t.add(Ve()), t.add(We(K.x1 - 7.5, K.z1 - 7.5, K.h + 0.3)));
  let y = Ue({ w: 12, d: 7 });
  ((y.rotation.y = Math.PI / 2),
    y.position.set(K.x1 - K.thick / 2, K.h + 0.3, -29),
    t.add(y));
  let b = g / 62;
  for (let e = 0; e < 62; e++) {
    let n = Math.max(0.22, g - e * b);
    t.add(L(5.4, n, 1, o, c + 24, n / 2, d - 1.6 - e * 1, 0.8));
  }
  let x = Math.atan2(g, 62),
    S = 62 / 8;
  for (let e of [-1, 1]) {
    for (let n = 0; n < 8; n++) {
      let r = d - 1.6 - (n + 0.5) * S,
        i = g - (n + 0.5) * (g / 8),
        o = L(
          0.5,
          1.05,
          S / Math.cos(x) + 0.1,
          a,
          c + 24 + e * 2.7,
          i + 0.5,
          r,
          0.7,
        );
      ((o.rotation.x = -x), t.add(o));
    }
    t.add(L(0.65, 1.4, 0.65, a, c + 24 + e * 2.7, 0.7, d - 1.6 - 62, 0.8));
  }
  let C = Ge();
  (t.add(C), t.add(Ke()));
  let w = P(4021),
    E = [];
  for (let e = 0; e < 24; e++) {
    let n = e % 2 ? 1 : -1,
      r = -78 - Math.floor(e / 2) * 7.4,
      i = He({ w: 6 + w() * 1.4, d: 8.2, h: 3.8 + w() * 0.8, seed: e + 5 });
    (i.position.set(n * 14.2, 0, r),
      (i.rotation.y = n > 0 ? -Math.PI / 2 : Math.PI / 2),
      t.add(i),
      E.push([n > 0 ? 9.5 : -9.5, r, 1.05, 3.4]));
  }
  let D = ve(E, 0.5, 0.045);
  D && t.add(D);
  for (let e = 0; e < 50; e++) {
    let n = -156 + e * 6.3 + (w() - 0.5) * 4.2,
      r = e % 3 == 0 ? -86 - w() * 56 : 2 + w() * 30;
    (Math.abs(n) < 14 && r > -20) ||
      (Math.abs(n) < 20 && r < -74) ||
      (r > $.z0 - 6 && r < $.z1 + 6) ||
      t.add(
        T({
          x: n,
          z: r,
          h: 6.8 + w() * 2.6,
          s: 0.95 + w() * 0.25,
          seed: e + 21,
        }),
      );
  }
  let O = I(`plaster`, { color: 7178830, roughness: 0.92, repeat: 1 });
  for (let e = 0; e < 44; e++) {
    let r = -92 + e * 4.3,
      i = new n(new f(0.9 + w() * 0.4, 7, 5), O);
    (i.position.set(r, 0.8, -48 - w() * 2), i.scale.set(1.2, 0.7, 1), t.add(i));
  }
  for (let e = 0; e < 15; e++) {
    let n = -84 + e * 12;
    t.add(L(0.7, 0.9, 1.6, Y(), n, g * 0.62, W.outTop - 0.5, 0.9));
  }
  let ee = I(`plaster`, { color: 10301218, roughness: 0.9, repeat: 1 });
  for (let e = 0; e < 12; e++) {
    let n = -88 + e * 16;
    if (Math.abs(n) < 22) continue;
    t.add(A(0.09, 0.11, 5.2, Ae(), n, g + 2.9, W.inner + 1.6, 6));
    let r = k(0.06, 1.9, 1.2, ee, n + 0.06, g + 4.5, W.inner + 1);
    ((r.rotation.y = 0.2), t.add(r));
  }
  return (
    (t.userData.stats = {
      radiusMeters: N,
      wallLength: l - c,
      soldiers: 0,
      buildings: i.buildings.length,
      roads: i.roads.length,
      moatArches: C.userData.stats.arches,
      moatWaterY: $.waterY,
      moatTop: $.top,
    }),
    t
  );
}
export { Te as buildShuyuan, Je as buildWall };

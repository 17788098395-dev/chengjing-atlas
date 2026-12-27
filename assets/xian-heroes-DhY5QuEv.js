import {
  $ as e,
  D as t,
  I as n,
  L as r,
  V as i,
  Y as a,
  d as o,
  f as s,
  k as c,
  ot as l,
  p as u,
  x as d,
  z as f,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as p,
  C as m,
  D as h,
  E as g,
  M as _,
  O as v,
  P as y,
} from "./index-B4hg1884.js";
import {
  a as b,
  l as x,
  o as S,
  r as C,
  t as w,
} from "./materials-XGWtRqu5.js";
import { n as T, t as E } from "./roof-C8oXb6Q0.js";
import { n as D, t as O } from "./osm-Dp4eb1iV.js";
import {
  a as k,
  c as A,
  i as j,
  l as M,
  n as N,
  o as P,
  r as F,
  t as I,
  u as L,
} from "./parts-CgHfPf_A.js";
function R({ w: e, d: t, h: n, color: r = 4156234, finialH: i = 0 }) {
  let a = Math.max(1.2, e * 0.06),
    o = e / 2 + a;
  return T({
    w: e,
    d: t,
    overhang: a,
    h: Math.max(n, o * 0.62),
    color: r,
    curve: 0.34,
    rows: 12,
    cols: Math.max(10, Math.round(e * 0.7)),
    finial: !0,
    finialH: i || 0,
  });
}
var z = null;
function B() {
  if (z) return z;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(0,0,0,0.55)`),
    n.addColorStop(0.5, `rgba(0,0,0,0.30)`),
    n.addColorStop(0.8, `rgba(0,0,0,0.09)`),
    n.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (z = new u(e)),
    (z.needsUpdate = !0),
    z
  );
}
function V(e, t = 0.5, i = 0.06) {
  let a = e.length;
  if (!a) return null;
  let c = new Float32Array(a * 12),
    l = new Float32Array(a * 8),
    u = new Uint32Array(a * 6);
  for (let t = 0; t < a; t++) {
    let [n, r, a, o] = e[t],
      s = t * 12,
      d = t * 8,
      f = t * 6,
      p = t * 4;
    ((c[s] = n - a),
      (c[s + 1] = i),
      (c[s + 2] = r - o),
      (c[s + 3] = n + a),
      (c[s + 4] = i),
      (c[s + 5] = r - o),
      (c[s + 6] = n + a),
      (c[s + 7] = i),
      (c[s + 8] = r + o),
      (c[s + 9] = n - a),
      (c[s + 10] = i),
      (c[s + 11] = r + o),
      (l[d] = 0),
      (l[d + 1] = 0),
      (l[d + 2] = 1),
      (l[d + 3] = 0),
      (l[d + 4] = 1),
      (l[d + 5] = 1),
      (l[d + 6] = 0),
      (l[d + 7] = 1),
      (u[f] = p),
      (u[f + 1] = p + 2),
      (u[f + 2] = p + 1),
      (u[f + 3] = p),
      (u[f + 4] = p + 3),
      (u[f + 5] = p + 2));
  }
  let d = new s();
  (d.setAttribute(`position`, new o(c, 3)),
    d.setAttribute(`uv`, new o(l, 2)),
    d.setIndex(new o(u, 1)),
    d.computeVertexNormals());
  let f = new r({
      map: B(),
      color: 0,
      transparent: !0,
      opacity: t,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    }),
    p = new n(d, f);
  return ((p.renderOrder = 2), (p.userData.isAO = !0), p);
}
function H({
  w: e,
  d: t,
  x: n = 0,
  z: r = 0,
  ry: i = 0,
  color: a = 11709081,
  cell: o = 0.5,
  y: s = 0.035,
}) {
  let c = A({ w: e, d: t, cell: o, color: a, y: s });
  return ((c.rotation.y = i), (c.position.x = n), (c.position.z = r), c);
}
var U = null,
  W = null;
function G() {
  return (
    U ||
      ((U = C(`wood`, { color: 5913122, roughness: 0.82, repeat: 1 })),
      (W = new f({
        color: 15124106,
        emissive: 11567674,
        emissiveIntensity: 0.3,
        roughness: 0.65,
        metalness: 0.02,
      }))),
    { frame: U, glow: W }
  );
}
function K({
  w: e = 2.2,
  h: t = 1.9,
  cols: n = 5,
  rows: r = 4,
  depth: i = 0.07,
} = {}) {
  let { frame: a, glow: o } = G(),
    s = new c();
  s.add(g(e, t, i * 0.5, o, 0, 0, 0));
  let l = 0.09;
  (s.add(g(e, l, i, a, 0, t / 2 - l / 2, 0)),
    s.add(g(e, l, i, a, 0, -t / 2 + l / 2, 0)),
    s.add(g(l, t, i, a, -e / 2 + l / 2, 0, 0)),
    s.add(g(l, t, i, a, e / 2 - l / 2, 0, 0)));
  for (let r = 1; r < n; r++)
    s.add(g(0.06, t - 2 * l, i * 0.75, a, -e / 2 + (r * e) / n, 0, 0));
  for (let n = 1; n < r; n++)
    s.add(g(e - 2 * l, 0.06, i * 0.75, a, 0, -t / 2 + (n * t) / r, 0));
  return s;
}
var q = new Map();
function J(e, t = 3, n = 0.62, r = 2365970, i = 15123833) {
  let a = e + `|` + t + `|` + n + `|` + r;
  return (
    q.has(a) || q.set(a, b({ text: e, w: t, h: n, bg: r, fg: i })),
    q.get(a).clone()
  );
}
function Y(r) {
  let o = new c();
  o.add(A({ w: 380, d: 380, color: 12235425 }));
  let s = C(`stone`, { color: 13025198, roughness: 0.93, repeat: 3 });
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2,
      n = Math.cos(t),
      r = Math.sin(t);
    o.add(
      H({
        w: 20,
        d: 150,
        x: n * 95,
        z: r * 95,
        ry: t,
        color: 11577495,
        cell: 0.48,
        y: 0.036,
      }),
    );
    for (let e of [-10.2, 10.2]) {
      let i = g(
        0.55,
        0.18,
        150,
        s,
        n * 95 + Math.cos(t + Math.PI / 2) * e,
        0.09,
        r * 95 + Math.sin(t + Math.PI / 2) * e,
      );
      ((i.rotation.y = t), o.add(i));
    }
  }
  if (r) {
    let e = O(r, { radiusMeters: 170, y: 0.02 });
    o.add(e.group);
    let t = e.buildings.filter((e) => Math.hypot(e.cx ?? 0, e.cz ?? 0) > 48);
    o.add(D(t, { style: `ancient`, detail: `far` }));
  }
  let u = 8.6,
    f = 35.5,
    p = C(`brick`, { color: 12893614, roughness: 0.95, repeat: 6 }),
    m = 29.5 / 2;
  for (let [e, t] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    let n = g(m, u, m, p, e * 10.375, u / 2, t * 10.375);
    ((n.castShadow = !0), (n.receiveShadow = !0), o.add(n));
  }
  let h = 1.2;
  for (let r = 0; r < 4; r++) {
    let a = new e();
    (a.moveTo(-3, 0),
      a.lineTo(3, 0),
      a.lineTo(3, u),
      a.lineTo(-3, u),
      a.closePath());
    let s = new i(),
      c = 2.82,
      d = 3.2;
    (s.moveTo(-2.82, 0),
      s.lineTo(-2.82, d),
      s.absarc(0, d, c, Math.PI, 0, !0),
      s.lineTo(c, 0),
      s.closePath(),
      a.holes.push(s));
    let m = new t(a, { depth: h, bevelEnabled: !1, curveSegments: 16 }),
      g = new n(m, p);
    ((g.castShadow = !0), (g.receiveShadow = !0));
    let _ = (r * Math.PI) / 2;
    (g.position.set(
      Math.sin(_) * (f / 2 - h / 2),
      0,
      Math.cos(_) * (f / 2 - h / 2),
    ),
      (g.rotation.y = _));
    let v = new n(
      new l(3.04, 0.24, 6, 20, Math.PI),
      C(`stone`, { color: 13288370, roughness: 0.9, repeat: 2 }),
    );
    (v.position.copy(g.position),
      (v.rotation.y = _),
      (v.position.y = 3.3000000000000003),
      v.translateZ(0.62),
      (v.castShadow = !0),
      o.add(g),
      o.add(v));
  }
  let _ = C(`brick`, { color: 12433062, roughness: 0.95, repeat: 4 });
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2,
      r = new c(),
      i = new n(new d(3, 3, 1.6, 22, 1, !1, 0, Math.PI), _);
    ((i.rotation.z = Math.PI / 2),
      i.position.set(0, 6.3999999999999995, 0),
      r.add(i),
      r.add(g(6, 2.2, 1.4, _, 0, 7.5, 0)),
      (r.rotation.y = t),
      o.add(r));
  }
  let y = C(`stone`, { color: 9275003, roughness: 0.95, repeat: 3 }),
    x = C(`stone`, { color: 13814456, roughness: 0.92, repeat: 4 }),
    T = 29.5 / 2;
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let e of [-1, 1]) {
      let n = new c(),
        r = e * 10.375,
        i = f / 2 - 0.2;
      (n.add(g(T, 1.3, 0.5, y, r, 0.65, i)),
        n.add(g(T, 0.12, 0.62, x, r, 1.36, i)),
        n.add(g(T, 0.22, 0.58, y, r, u * 0.56, i)),
        n.add(g(1, 6.85, 0.46, y, r, 4.785, i)),
        n.add(g(1.16, 0.18, 0.56, x, r, 8.18, i)),
        (n.rotation.y = t),
        o.add(n));
    }
  }
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let e of [-1, 1]) {
      let n = new c();
      (n.add(g(0.9, 0.55, 1.5, y, e * 3.45, 0.275, f / 2 - 0.75)),
        (n.rotation.y = t),
        o.add(n));
    }
  }
  o.add(
    g(
      f,
      0.35,
      f,
      C(`stone`, { color: 13222577, roughness: 0.9, repeat: 5 }),
      0,
      8.77,
      0,
    ),
  );
  for (let [e, t, n, r] of [
    [f, 0, f / 2 - 0.35, 0],
    [f, 0, -17.4, 0],
    [f, f / 2 - 0.35, 0, Math.PI / 2],
    [f, -17.4, 0, Math.PI / 2],
  ]) {
    let i = S({ len: e, h: 1.05, posts: Math.round(e / 1.1) });
    (i.position.set(t, 8.95, n), (i.rotation.y = r), o.add(i));
  }
  let k = C(`wood`, { color: 9321259, roughness: 0.82, repeat: 1 }),
    N = C(`wood`, { color: 3104602, roughness: 0.8, repeat: 1 }),
    F = 12.4;
  for (let e = 0; e < 24; e++) {
    let t = (e / 24) * Math.PI * 2;
    o.add(v(0.3, 0.34, 8.16, k, Math.cos(t) * F, 12.68, Math.sin(t) * F, 16));
  }
  for (let e = 0; e < 24; e++) {
    let t = (e / 24) * Math.PI * 2,
      n = ((e + 1) / 24) * Math.PI * 2,
      r = Math.cos(t) * F,
      i = Math.sin(t) * F,
      a = Math.cos(n) * F,
      s = Math.sin(n) * F,
      c = Math.hypot(a - r, s - i),
      l = g(c, 0.55, 0.32, N, (r + a) / 2, 16.5, (i + s) / 2);
    ((l.rotation.y = Math.atan2(-(s - i), a - r)), o.add(l));
  }
  o.add(
    g(
      9.8,
      8.16,
      9.8,
      C(`plaster`, { color: 14207920, roughness: 0.9, repeat: 3 }),
      0,
      12.68,
      0,
    ),
  );
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let e = -1; e <= 1; e++) {
      let n = K({ w: 2.5, h: 3.4, cols: 6, rows: 5 }),
        r = new c();
      (n.position.set(e * 3.1, 0, 4.95),
        r.add(n),
        (r.rotation.y = t),
        (r.position.y = 12.2),
        o.add(r));
    }
  }
  let I = E({
    w: 13.6,
    d: 13.6,
    h: 3.6,
    overhang: 4,
    color: 4156234,
    curve: 0.44,
    rows: 8,
    cols: 24,
  });
  ((I.position.y = 16.759999999999998), o.add(I));
  for (let e = 0; e < 16; e++) {
    let t = (e / 16) * Math.PI * 2;
    o.add(
      w({ width: 2, tiers: 2 })
        .translateX(Math.cos(t) * 11.6)
        .translateZ(Math.sin(t) * 11.6)
        .translateY(15.5),
    );
  }
  o.add(
    g(
      13.4,
      2.54,
      13.4,
      C(`plaster`, { color: 14471092, roughness: 0.9, repeat: 3 }),
      0,
      18.029999999999998,
      0,
    ),
  );
  for (let [e, t, n, r] of [
    [13.4, 0, 6.7, 0],
    [13.4, 0, -6.7, 0],
    [13.4, 6.7, 0, Math.PI / 2],
    [13.4, -6.7, 0, Math.PI / 2],
  ]) {
    let i = S({ len: e, h: 0.95, posts: Math.round(e / 1.05) });
    (i.position.set(t, 19.099999999999998, n), (i.rotation.y = r), o.add(i));
  }
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2;
    o.add(
      v(
        0.26,
        0.3,
        5.54,
        k,
        Math.cos(t) * 6.2,
        22.069999999999997,
        Math.sin(t) * 6.2,
        16,
      ),
    );
  }
  o.add(
    g(
      11.2,
      5.54,
      11.2,
      C(`plaster`, { color: 14471092, roughness: 0.9, repeat: 3 }),
      0,
      22.069999999999997,
      0,
    ),
  );
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let e = -1; e <= 1; e++) {
      let n = K({ w: 2.2, h: 2.6, cols: 5, rows: 4 }),
        r = new c();
      (n.position.set(e * 3, 0, 5.65),
        r.add(n),
        (r.rotation.y = t),
        (r.position.y = 21.9),
        o.add(r));
    }
  }
  let L = E({
    w: 11,
    d: 11,
    h: 2.8,
    overhang: 3,
    color: 4156234,
    curve: 0.42,
    rows: 7,
    cols: 20,
  });
  ((L.position.y = 24.839999999999996), o.add(L));
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2;
    o.add(
      w({ width: 1.7, tiers: 2 })
        .translateX(Math.cos(t) * 5.9)
        .translateZ(Math.sin(t) * 5.9)
        .translateY(23.599999999999998),
    );
  }
  let z = R({ w: 15.2, d: 15.2, h: 3.66, color: 4156234, finialH: 4.2 });
  ((z.position.y = 26.739999999999995), o.add(z));
  for (let [e, t] of [
    [17.77, 0],
    [-35.5 / 2 - 0.02, Math.PI],
  ]) {
    let n = b({ text: `钟 楼`, w: 4.2, h: 1.5, bg: 2042404, fg: 14201946 });
    (n.position.set(0, 7.6, e), (n.rotation.y = t), o.add(n));
  }
  let B = new n(
    new a(24, 34, 64),
    C(`stone`, { color: 11774616, roughness: 0.95, repeat: 8 }),
  );
  ((B.rotation.x = -Math.PI / 2),
    (B.position.y = 0.04),
    (B.receiveShadow = !0),
    o.add(B));
  for (let [e, t] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ])
    o.add(M({ x: e * 20.5, z: t * 20.5, ry: Math.atan2(e, t), s: 1.5 }));
  for (let e of [1, -1])
    o.add(
      P({
        x0: -4,
        z0: e * 25.75,
        x1: 4,
        z1: e * 25.75,
        count: 7,
        y: 6.2,
        s: 1.1,
      }),
    );
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * Math.PI * 2 + 0.2;
    o.add(
      j({
        x: Math.cos(t) * 30,
        z: Math.sin(t) * 30,
        h: 6.5 + (e % 3),
        seed: e,
      }),
    );
  }
  let U = [
    [0, 0, 25, 25, 0.5],
    [20.5, 20.5, 2.6, 2.6, 0.45],
    [20.5, -20.5, 2.6, 2.6, 0.45],
    [-20.5, 20.5, 2.6, 2.6, 0.45],
    [-20.5, -20.5, 2.6, 2.6, 0.45],
  ];
  {
    let e = V(
      U.map(([e, t, n, r]) => [e, t, n, r]),
      0.5,
      0.055,
    );
    e && o.add(e);
  }
  for (let e = 0; e < 4; e++) {
    let t = (e * Math.PI) / 2;
    for (let n = 40; n < 165; n += 15) {
      let r = Math.cos(t) * n,
        i = Math.sin(t) * n;
      for (let a of [-9, 9])
        o.add(
          j({
            x: r + Math.cos(t + Math.PI / 2) * a,
            z: i + Math.sin(t + Math.PI / 2) * a,
            h: 6,
            seed: e + n,
          }),
        );
    }
  }
  return o;
}
function X(e) {
  let t = new c();
  if ((t.add(A({ w: 380, d: 380, color: 11118236 })), e)) {
    let n = O(e, { radiusMeters: 170, y: 0.02 });
    t.add(n.group);
    let r = n.buildings.filter((e) => Math.hypot(e.cx ?? 0, e.cz ?? 0) > 21);
    t.add(D(r, { style: `ancient`, detail: `far` }));
  }
  t.add(H({ w: 15, d: 320, x: 0, z: 0, color: 9606799, cell: 0.55, y: 0.055 }));
  let r = C(`stone`, { color: 12170148, roughness: 0.93, repeat: 3 });
  for (let e of [-1, 1]) t.add(g(0.5, 0.17, 320, r, e * 7.75, 0.085, 0));
  for (let e = -150; e <= 150; e += 4)
    t.add(
      g(
        0.5,
        0.06,
        1.6,
        C(`stone`, { color: 8748916, roughness: 0.9, repeat: 1 }),
        0,
        0.1,
        e,
      ),
    );
  let i = [],
    a = C(`stone`, { color: 9537916, roughness: 0.95, repeat: 2 }),
    o = C(`stone`, { color: 13222320, roughness: 0.93, repeat: 3 });
  for (let e of [1, -1]) {
    let n = e > 0 ? -Math.PI / 2 : Math.PI / 2;
    for (let r = 0; r < 20; r++) {
      let s = -133 + r * 14,
        l = 9.5 + ((r * 37) % 5) * 0.5,
        u = 4.2 + ((r * 53) % 4) * 0.35,
        d = C(`plaster`, {
          color: [15128248, 14469544, 15326402, 14074788][r % 4],
          roughness: 0.92,
          repeat: 2,
        });
      C(`tile`, {
        color: [5920592, 6512470, 5131077][r % 3],
        roughness: 0.88,
        repeat: 4,
      });
      let f = new c();
      (f.add(g(l, u, 9, d, 0, u / 2, 0)),
        f.add(
          g(
            l + 0.4,
            0.5,
            9.4,
            C(`stone`, { color: 11050894, roughness: 0.95, repeat: 2 }),
            0,
            0.25,
            0,
          ),
        ),
        f.add(g(l + 0.06, 0.6, 9.06, a, 0, 0.8, 0)),
        f.add(g(l + 0.1, 0.08, 9.1, o, 0, 1.12, 0)),
        f.add(g(l + 0.04, 0.12, 9.04, a, 0, 0.5 + u * 0.46, 0)));
      for (let e of [-1, 1])
        (f.add(
          g(
            0.3,
            u - 0.75,
            0.3,
            a,
            e * (l / 2 - 0.16),
            1.12 + (u - 0.75) / 2,
            4.42,
          ),
        ),
          f.add(
            g(
              0.3,
              u - 0.75,
              0.3,
              a,
              e * (l / 2 - 0.16),
              1.12 + (u - 0.75) / 2,
              -4.42,
            ),
          ));
      let p = T({
        w: l,
        d: 9,
        h: 2,
        overhang: 1,
        color: 5920592,
        curve: 0.5,
        rows: 8,
        cols: 14,
      });
      ((p.position.y = u),
        f.add(p),
        f.add(
          g(
            l * 0.96,
            0.5,
            1.5,
            C(`wood`, { color: 7031347, roughness: 0.9, repeat: 2 }),
            0,
            u - 0.35,
            5,
          ),
        ));
      let m = J(
        [
          `老米家`,
          `贾三灌汤包`,
          `魏家凉皮`,
          `泡馍`,
          `腊牛肉`,
          `柿子饼`,
          `酸梅汤`,
          `甑糕`,
        ][r % 8],
        3,
        0.62,
      );
      (m.position.set(0, u - 1.1, 4.56), f.add(m));
      let h = K({ w: 2.2, h: 1.9, cols: 5, rows: 4 });
      (h.position.set(-l * 0.28, 2.35, 4.55), f.add(h));
      let v = K({ w: 2.2, h: 1.9, cols: 5, rows: 4 });
      (v.position.set(l * 0.28, 2.35, 4.55),
        f.add(v),
        f.add(
          g(
            1.7,
            2.5,
            0.22,
            C(`wood`, { color: 8010278, roughness: 0.85, repeat: 1 }),
            0,
            1.25,
            4.52,
          ),
        ));
      for (let e of [-1, 1])
        f.add(
          _(1.05, C(`red`, { color: 12597547, roughness: 0.55, repeat: 1 }))
            .translateX(l * 0.42 * e)
            .translateY(u - 1.5)
            .translateZ(4.9),
        );
      (f.add(
        g(
          l * 0.9,
          0.14,
          2.6,
          C(`wood`, { color: 9071178, roughness: 0.9, repeat: 2 }),
          0,
          u - 2.1,
          5.9,
        ),
      ),
        (f.rotation.y = n),
        f.position.set(e * 12.4, 0, s),
        t.add(f),
        i.push([e * 7.3, s, 1.05, l * 0.46]));
    }
  }
  for (let e = -140; e <= 140; e += 22)
    t.add(P({ x0: -7.5, z0: e, x1: 7.5, z1: e, count: 9, y: 5.4, s: 0.9 }));
  for (let e = -130; e <= 130; e += 17)
    (t.add(
      k({ x: -3.4, z: e + 3, ry: Math.PI / 2, seed: Math.abs(Math.round(e)) }),
    ),
      t.add(
        k({
          x: 3.4,
          z: e - 4,
          ry: -Math.PI / 2,
          seed: Math.abs(Math.round(e / 2)) + 1,
        }),
      ));
  (i.push([0, 158, 7, 2.4]),
    i.push([-62, 60, 34, 26]),
    i.push([-86, 68, 6, 6]),
    i.push([0, -156, 2.6, 2.6]));
  for (let e = -160; e <= 160; e += 26)
    (i.push([-17, e, 1.7, 1.7]), i.push([17, e + 8, 1.6, 1.6]));
  for (let e = -130; e <= 130; e += 17)
    (i.push([-3.4, e + 3, 1.5, 1]), i.push([3.4, e - 4, 1.5, 1]));
  {
    let e = V(i, 0.5, 0.062);
    e && t.add(e);
  }
  for (let e = -160; e <= 160; e += 26)
    (t.add(j({ x: -17, z: e, h: 7, seed: Math.abs(e) })),
      t.add(j({ x: 17, z: e + 8, h: 6.5, seed: Math.abs(e) + 3 })));
  let s = new c();
  for (let e of [-4.6, 4.6])
    s.add(
      v(
        0.34,
        0.4,
        7.4,
        C(`wood`, { color: 9321259, roughness: 0.85, repeat: 1 }),
        e,
        3.7,
        0,
        10,
      ),
    );
  s.add(
    g(
      11.4,
      0.7,
      1,
      C(`wood`, { color: 3104602, roughness: 0.8, repeat: 2 }),
      0,
      7.2,
      0,
    ),
  );
  let l = new n(
    x({ w: 13, d: 4.4, h: 1.5, overhang: 0.9, rows: 10, cols: 30 }),
    C(`tile`, { color: 6117458, roughness: 0.9, repeat: 3 }),
  );
  ((l.position.y = 7.6), (l.castShadow = !0), s.add(l));
  let u = b({ text: `北院门`, w: 3, h: 0.8, bg: 2235157, fg: 14201946 });
  (u.position.set(0, 6.2, 0.55), s.add(u), s.position.set(0, 0, 158), t.add(s));
  let d = new c();
  d.add(
    F({
      pts: [
        [-30, 0],
        [30, 0],
        [30, 44],
        [-30, 44],
        [-30, 0],
      ],
      h: 4.2,
    }),
  );
  let f = L({
    w: 20,
    d: 13,
    h: 6.8,
    roofColor: 6122338,
    columns: 7,
    plinth: 1.4,
  });
  (f.position.set(0, 0, 20), d.add(f));
  let p = new c();
  for (let e = 0; e < 3; e++) {
    p.add(
      g(
        7.4 - e * 1.1,
        4.2,
        7.4 - e * 1.1,
        C(`brick`, { color: 12761511, roughness: 0.95, repeat: 3 }),
        0,
        2.1 + e * 4.2,
        0,
      ),
    );
    let t = N({ w: 7.4 - e * 1.1, d: 7.4 - e * 1.1, tiers: 4, step: 0.18 });
    ((t.position.y = 4.2 + e * 4.2), p.add(t));
  }
  let m = R({ w: 8, d: 8, h: 2.6, color: 4873042, finialH: 1.8 });
  ((m.position.y = 13.9),
    p.add(m),
    p.position.set(-24, 0, 8),
    d.add(p),
    d.position.set(-62, 0, 60),
    (d.rotation.y = -0.15),
    t.add(d));
  let h = new c();
  h.add(
    g(
      0.3,
      6,
      0.3,
      C(`wood`, { color: 6044196, roughness: 0.9, repeat: 1 }),
      0,
      3,
      0,
    ),
  );
  let y = b({ text: `回民街`, w: 4.2, h: 1.5, bg: 1906450, fg: 14729328 });
  return (
    y.position.set(0, 5.4, 0.2),
    h.add(y),
    h.position.set(0, 0, -156),
    t.add(h),
    t
  );
}
function Z(e) {
  let t = new c();
  if ((t.add(A({ w: 400, d: 400, color: 12103840 })), e)) {
    let n = O(e, { radiusMeters: 170, y: 0.02 });
    t.add(n.group);
    let r = n.buildings.filter((e) => Math.hypot(e.cx ?? 0, e.cz ?? 0) > 34);
    t.add(D(r, { style: `ancient`, detail: `far` }));
  }
  (t.add(
    F({
      pts: [
        [-96, -164],
        [-96, 26],
        [96, 26],
        [96, -164],
        [-96, -164],
      ],
      h: 4.6,
      thick: 0.9,
    }),
  ),
    t.add(
      H({ w: 190, d: 158, x: 0, z: -69, color: 11445909, cell: 0.6, y: 0.05 }),
    ));
  let n = h({ w: 26, wallH: 8.2, roof: m.roofGrey });
  (n.position.set(0, 0, -132), t.add(n));
  let r = L({
    w: 30,
    d: 17,
    h: 8.6,
    roofColor: 6972765,
    columns: 9,
    plinth: 1.8,
  });
  (r.position.set(0, 0, -100), t.add(r));
  let i = L({
    w: 24,
    d: 14,
    h: 7.4,
    roofColor: 6972765,
    columns: 7,
    plinth: 1.5,
  });
  (i.position.set(0, 0, -62), t.add(i));
  let a = new c();
  a.add(
    g(
      45.5,
      4.2,
      48.5,
      C(`brick`, { color: 12432804, roughness: 0.95, repeat: 8 }),
      0,
      2.1,
      0,
    ),
  );
  let o = C(`stone`, { color: 9341052, roughness: 0.95, repeat: 4 }),
    s = C(`stone`, { color: 13485491, roughness: 0.92, repeat: 5 });
  (a.add(g(46.1, 1.6, 49.1, o, 0, 0.8, 0)),
    a.add(g(46.3, 0.16, 49.3, s, 0, 1.66, 0)),
    a.add(g(45.8, 0.26, 48.8, o, 0, 3.2, 0)),
    a.add(
      g(
        30,
        0.8,
        30,
        C(`stone`, { color: 12893354, roughness: 0.92, repeat: 6 }),
        0,
        4.6,
        0,
      ),
    ));
  for (let [e, t, n, r] of [
    [30, 0, 15, 0],
    [30, 0, -15, 0],
    [30, 15, 0, Math.PI / 2],
    [30, -15, 0, Math.PI / 2],
  ]) {
    let i = S({ len: e, h: 0.9, posts: 26 });
    (i.position.set(t, 5, n), (i.rotation.y = r), a.add(i));
  }
  let l = [7.76, 7.23, 6.79, 6.35, 5.91, 5.46, 4.88],
    u = 5,
    d = 25.5,
    f = 25.5;
  for (let e = 0; e < 7; e++) {
    let t = l[e];
    a.add(
      I({
        w: d,
        d: f,
        h: t,
        door: !0,
        columns: e < 2 ? 10 : e < 4 ? 8 : 6,
        lit: !0,
      }).translateY(u),
    );
    let n = N({ w: d, d: f, tiers: 6, step: 0.26, thick: 0.16 });
    ((n.position.y = u + t), a.add(n));
    for (let e = 0; e < 8; e++) {
      let n = (e / 8) * Math.PI * 2;
      a.add(
        g(
          0.5,
          0.4,
          0.5,
          C(`brick`, { color: 11576978, roughness: 0.95, repeat: 1 }),
          Math.cos(n) * (d / 2 + 0.3),
          u + t - 0.6,
          Math.sin(n) * (f / 2 + 0.3),
        ),
      );
    }
    ((u += t + 0.55), (d *= 0.937), (f *= 0.937));
  }
  let b = R({ w: d + 1.2, d: f + 1.2, h: 2.6, color: 9078138, finialH: 0 });
  ((b.position.y = u + 2.6 / 2), a.add(b));
  let x = C(`stone`, {
    color: 13349754,
    roughness: 0.45,
    metalness: 0.55,
    repeat: 1,
  });
  a.add(v(0.42, 0.5, 0.9, x, 0, u + 3.05, 0, 12));
  for (let e = 0; e < 3; e++)
    a.add(
      v(0.7 - e * 0.1, 0.7 - e * 0.1, 0.12, x, 0, u + 3.55 + e * 0.16, 0, 14),
    );
  (a.add(p(0.38, x, 0, u + 3.95, 0)),
    (a.name = `audit:dayanta`),
    a.position.set(0, 0, 0),
    t.add(a),
    t.add(
      H({ w: 150, d: 90, x: 0, z: -186, color: 11709081, cell: 0.6, y: 0.045 }),
    ));
  let w = new c();
  w.add(
    g(
      6,
      2.2,
      6,
      C(`stone`, { color: 12761768, roughness: 0.9, repeat: 3 }),
      0,
      1.1,
      0,
    ),
  );
  let T = y({ h: 7.2, r: 1.5 });
  ((T.position.y = 2.2), w.add(T), w.position.set(0, 0, -184), t.add(w));
  for (let e of [-1, 1]) {
    let n = L({
      w: 16,
      d: 9,
      h: 5.6,
      roofColor: 6972765,
      columns: 5,
      plinth: 1,
    });
    (n.position.set(e * 42, 0, -100), t.add(n));
    let r = L({
      w: 9,
      d: 9,
      h: 5.2,
      roofColor: 6972765,
      columns: 4,
      plinth: 0.9,
    });
    (r.position.set(e * 34, 0, -132), t.add(r));
  }
  for (let e = 0; e < 26; e++) {
    let n = -88 + ((e * 37) % 176),
      r = -160 + ((e * 53) % 176);
    (Math.abs(n) < 30 && Math.abs(r) < 32) ||
      t.add(j({ x: n, z: r, h: 8 + (e % 4), seed: e }));
  }
  let E = [
    [0, 0, 30, 32, 0],
    [0, -132, 16, 6, 0],
    [0, -100, 19, 11, 0],
    [0, -62, 15, 9, 0],
    [0, -184, 4.2, 4.2, 0],
    [-42, -100, 10, 6, 0],
    [42, -100, 10, 6, 0],
    [-34, -132, 5.5, 5.5, 0],
    [34, -132, 5.5, 5.5, 0],
  ];
  for (let e = 0; e < 26; e++) {
    let t = -88 + ((e * 37) % 176),
      n = -160 + ((e * 53) % 176);
    (Math.abs(t) < 30 && Math.abs(n) < 32) || E.push([t, n, 1.8, 1.8, 0]);
  }
  {
    let e = V(
      E.map(([e, t, n, r]) => [e, t, n, r]),
      0.5,
      0.058,
    );
    e && t.add(e);
  }
  for (let e of [-1, 1])
    for (let n = -210; n <= -150; n += 20)
      t.add(_({ x: e * 26, y: 4.4, z: n, s: 0.9 }));
  return t;
}
var Q = {
  buildBellTowerDistrict: Y,
  buildMuslimDistrict: X,
  buildPagodaDistrict: Z,
};
export {
  Q as XIAN_HEROES,
  Y as buildBellTowerDistrict,
  X as buildMuslimDistrict,
  Z as buildPagodaDistrict,
};

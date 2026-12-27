import {
  I as e,
  J as t,
  U as n,
  k as r,
  tt as i,
  u as a,
  x as o,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as s,
  C as c,
  E as l,
  M as u,
  O as d,
  k as f,
  z as p,
} from "./index-B4hg1884.js";
import {
  a as m,
  l as h,
  n as g,
  r as _,
  s as v,
  t as y,
} from "./materials-XGWtRqu5.js";
function b({
  w: i = 340,
  d: a = 340,
  cell: o = 0.45,
  color: s = 12169376,
  y: c = 0,
} = {}) {
  let l = new r(),
    u = p(s, o),
    d = u.clone();
  if (d.map) {
    ((d.map = d.map.clone()), (d.map.wrapS = t), (d.map.wrapT = t));
    let e = u.userData.tileMeters || 6;
    (d.map.repeat.set(Math.max(2, i / e), Math.max(2, a / e)),
      (d.map.needsUpdate = !0));
  }
  ((d.roughness = 0.95), (d.metalness = 0));
  let f = new n(i, a),
    m = new e(f, d);
  return (
    (m.rotation.x = -Math.PI / 2),
    (m.position.y = c),
    (m.receiveShadow = !0),
    l.add(m),
    l
  );
}
function x({
  w: e = 20,
  d: t = 20,
  tiers: n = 6,
  step: i = 0.22,
  thick: a = 0.14,
  mat: o = null,
} = {}) {
  let s = new r(),
    c = o || _(`brick`, { color: 12170150, roughness: 0.95, repeat: 3 });
  for (let r = 0; r < n; r++) {
    let n = e + r * i * 2,
      o = t + r * i * 2;
    s.add(l(n, a, o, c, 0, r * (a + 0.02), 0));
  }
  let u = 2.2;
  return (
    s.add(
      l(
        e + n * i * 2 + u,
        0.2,
        t + n * i * 2 + u,
        c,
        0,
        n * (a + 0.02) + 0.1,
        0,
      ),
    ),
    s
  );
}
function S({
  w: t,
  d: n,
  h: i,
  mat: a = null,
  door: s = !0,
  columns: u = 10,
  lit: d = !0,
} = {}) {
  let f = new r(),
    p =
      a ||
      _(`brick`, {
        color: 12629668,
        roughness: 0.95,
        repeat: Math.max(3, Math.round(t / 3)),
      });
  f.add(l(t, i, n, p, 0, i / 2, 0));
  let m = _(`brick`, { color: 11708564, roughness: 0.95, repeat: 2 }),
    h = Math.max(2, u);
  for (let e = 0; e <= h; e++) {
    let r = -t / 2 + (e * t) / h;
    for (let e of [n / 2 + 0.06, -n / 2 - 0.06])
      f.add(l(0.42, i * 0.94, 0.16, m, r, i * 0.47, e));
    for (let r of [t / 2 + 0.06, -t / 2 - 0.06])
      f.add(l(0.16, i * 0.94, 0.42, m, r, i * 0.47, -n / 2 + (e * n) / h));
  }
  if (
    (f.add(l(t + 0.3, 0.42, 0.2, m, 0, i - 0.5, n / 2 + 0.1)),
    f.add(l(t + 0.3, 0.42, 0.2, m, 0, i - 0.5, -n / 2 - 0.1)),
    f.add(l(0.2, 0.42, n + 0.3, m, t / 2 + 0.1, i - 0.5, 0)),
    f.add(l(0.2, 0.42, n + 0.3, m, -t / 2 - 0.1, i - 0.5, 0)),
    s)
  ) {
    let a = c.woodDark;
    for (let [s, c, u] of [
      [0, n / 2 + 0.02, 0],
      [0, -n / 2 - 0.02, Math.PI],
      [t / 2 + 0.02, 0, Math.PI / 2],
      [-t / 2 - 0.02, 0, -Math.PI / 2],
    ]) {
      let n = new r(),
        d = Math.min(2.6, t * 0.24),
        p = Math.min(3.4, i * 0.6);
      n.add(l(d, p, 0.16, a, 0, p / 2, 0));
      let m = new e(new o(d / 2, d / 2, 0.16, 16, 1, !1, 0, Math.PI), a);
      ((m.rotation.z = Math.PI / 2),
        (m.rotation.y = Math.PI / 2),
        m.position.set(0, p, 0),
        n.add(m),
        n.position.set(s, 0, c),
        (n.rotation.y = u),
        f.add(n));
    }
  }
  if (d) {
    let e = _(`brick`, { color: 11313545, roughness: 0.95, repeat: 2 });
    for (let r = 0; r <= h; r++) {
      let a = -t / 2 + (r * t) / h;
      for (let t of [n / 2 + 0.18, -n / 2 - 0.18])
        (f.add(l(0.34, 0.3, 0.36, e, a, i - 0.28, t)),
          f.add(l(0.6, 0.16, 0.3, e, a, i - 0.1, t)));
    }
  }
  return f;
}
function C({
  x0: t = 0,
  z: n = 0,
  count: i = 8,
  spacing: o = 7.2,
  depth: s = 9,
  faceZ: c = 1,
  seed: l = 1,
} = {}) {
  let d = new r(),
    p = l * 9301 + 49297,
    v = () => ((p = (p * 9301 + 49297) % 233280), p / 233280);
  for (let r = 0; r < i; r++) {
    let l = 5.4 + v() * 1.6,
      p = 3.4 + v() * 1.6 + (r % 3 == 0 ? 2.6 : 0),
      y = t - ((i - 1) * o) / 2 + r * o,
      b = _(`brick`, {
        color: [13219739, 12562068, 13812646][r % 3],
        roughness: 0.92,
        repeat: 2,
      }),
      x = f(new e(new a(l, p, s), b));
    (x.position.set(y, p / 2, n + (c * s) / 2), d.add(x));
    let S = h({
        w: l + 1.2,
        d: s + 1.2,
        h: 1.9,
        overhang: 0.7,
        rows: 10,
        cols: 20,
      }),
      C = new e(S, _(`tile`, { color: 7301731, roughness: 0.9, repeat: 2 }));
    (C.position.set(y, p, n + (c * s) / 2),
      (C.castShadow = !0),
      (C.receiveShadow = !0),
      d.add(C));
    let w = g({ w: l * 0.62, h: Math.min(1.7, p * 0.42), cols: 5, rows: 3 });
    (w.position.set(y, p * 0.52, n + c * (s / 2 + 0.02) + c * 0.06),
      (w.rotation.y = c > 0 ? 0 : Math.PI),
      d.add(w));
    let T = [
        `老孙家`,
        `贾三灌汤包`,
        `同盛祥`,
        `西安饭庄`,
        `德发长`,
        `老米家`,
        `刘纪孝`,
        `花奶奶`,
      ],
      E = m({
        text: T[Math.floor(v() * T.length)],
        w: Math.min(3.2, l * 0.55),
        h: 0.85,
      });
    (E.position.set(y, p * 0.86, n + c * (s / 2 + 0.16)),
      (E.rotation.y = c > 0 ? 0 : Math.PI),
      d.add(E),
      d.add(
        u({ x: y - l * 0.34, y: p * 0.74, z: n + c * (s / 2 + 0.9), s: 0.9 }),
      ),
      d.add(
        u({ x: y + l * 0.34, y: p * 0.74, z: n + c * (s / 2 + 0.9), s: 0.9 }),
      ));
  }
  return d;
}
function w({ x0: e, z0: t, x1: n, z1: i, count: a = 8, y: o = 4.2, s = 0.8 }) {
  let d = new r();
  for (let r = 0; r < a; r++) {
    let c = (r + 0.5) / a;
    d.add(
      u({
        x: e + (n - e) * c,
        y: o - Math.sin(c * Math.PI) * 0.7,
        z: t + (i - t) * c,
        s,
      }),
    );
  }
  let f = l(
    Math.hypot(n - e, i - t),
    0.05,
    0.05,
    c.woodDark,
    (e + n) / 2,
    o + 0.35,
    (t + i) / 2,
  );
  return ((f.rotation.y = Math.atan2(-(i - t), n - e)), d.add(f), d);
}
function T({ x: e = 0, z: t = 0, ry: n = 0, seed: i = 3 }) {
  let a = new r(),
    o = _(`wood`, { color: 9069632, roughness: 0.9, repeat: 1 });
  (a.add(l(2.2, 0.95, 1.1, o, 0, 0.48, 0)),
    a.add(l(2.4, 0.1, 1.25, c.woodDark, 0, 0.98, 0)));
  for (let [e, t] of [
    [-1, -0.5],
    [1, -0.5],
    [-1, 0.5],
    [1, 0.5],
  ])
    a.add(d(0.05, 0.05, 2.3, c.woodDark, e, 1.15, t, 6));
  let s = l(
    2.6,
    0.08,
    1.5,
    [c.red, c.plasterWarm, c.roofBlue][i % 3],
    0,
    2.35,
    0,
  );
  return (
    (s.rotation.x = 0.1),
    a.add(s),
    a.add(u({ x: 0, y: 2, z: 0.75, s: 0.5 })),
    (a.rotation.y = n),
    a.position.set(e, 0, t),
    a
  );
}
function E({ x: e = 0, z: t = 0, ry: n = 0, s: i = 1 }) {
  let a = new r(),
    o = _(`stone`, { color: 11051156, roughness: 0.95, repeat: 1 });
  return (
    a.add(l(1.1, 0.5, 0.9, o, 0, 0.25, 0)),
    a.add(l(0.62, 0.72, 0.95, o, 0, 0.86, 0)),
    a.add(s(0.36, o, 0, 1.34, 0.28)),
    a.add(s(0.16, o, -0.22, 1.5, 0.34)),
    a.add(s(0.16, o, 0.22, 1.5, 0.34)),
    a.scale.setScalar(i),
    (a.rotation.y = n),
    a.position.set(e, 0, t),
    a
  );
}
function D({ x: t = 0, z: n = 0, h: a = 7, s: o = 1, seed: s = 1 }) {
  let c = new r(),
    l = _(`wood`, { color: 7033400, roughness: 0.95, repeat: 1 });
  c.add(d(0.18 * o, 0.28 * o, a * 0.42, l, 0, a * 0.21, 0, 8));
  let u = _(`plaster`, {
      color: s % 2 ? 8229975 : 7178830,
      roughness: 0.9,
      repeat: 1,
    }),
    f = [
      [a * 0.46, a * 0.42],
      [a * 0.66, a * 0.34],
      [a * 0.84, a * 0.24],
    ];
  for (let [t, n] of f) {
    let r = new e(new i(n * 0.62 * o, 10, 8), u);
    (r.position.set(0, t, 0), (r.castShadow = !0), c.add(r));
  }
  return (c.position.set(t, 0, n), c);
}
function O({
  w: t = 18,
  d: n = 12,
  h: i = 6.5,
  roofColor: a = 7301731,
  columns: o = 6,
  plinth: s = 1.2,
} = {}) {
  let c = new r();
  (c.add(
    l(
      t + 3,
      s,
      n + 3,
      _(`stone`, { color: 12103840, roughness: 0.95, repeat: 3 }),
      0,
      s / 2,
      0,
    ),
  ),
    c.add(
      v({ w: t * 0.42, steps: 5, rise: s / 5, tread: 0.32 })
        .translateY(0)
        .translateZ(n / 2 + 1.6),
    ));
  let u = _(`wood`, { color: 9190186, roughness: 0.85, repeat: 1 });
  for (let e = 0; e <= o; e++) {
    let r = -t / 2 + (e * t) / o;
    for (let e of [n / 2 - 0.5, -n / 2 + 0.5])
      c.add(d(0.28, 0.32, i, u, r, s + i / 2, e, 10));
  }
  c.add(
    l(
      t - 1.2,
      i * 0.9,
      n - 1.2,
      _(`plaster`, { color: 14207922, roughness: 0.9, repeat: 2 }),
      0,
      s + i * 0.45,
      0,
    ),
  );
  for (let e = 0; e < o; e++) {
    let n = -t / 2 + ((e + 0.5) * t) / o;
    c.add(
      y({ width: (t / o) * 0.7, tiers: 2 })
        .translateX(n)
        .translateY(s + i),
    );
  }
  let f = new e(
    h({ w: t + 3.2, d: n + 3.2, h: 3.2, overhang: 1.1, rows: 14, cols: 26 }),
    _(`tile`, { color: a, roughness: 0.9, repeat: 3 }),
  );
  ((f.position.y = s + i + 0.9),
    (f.castShadow = !0),
    (f.receiveShadow = !0),
    c.add(f));
  let p = m({ text: `大雄宝殿`, w: 3.4, h: 0.9 });
  return (p.position.set(0, s + i * 0.72, n / 2 + 0.05), c.add(p), c);
}
function k({ pts: e = [], h: t = 3.2, thick: n = 0.6 } = {}) {
  let i = new r(),
    a = _(`brick`, { color: 11577237, roughness: 0.95, repeat: 4 }),
    o = _(`tile`, { color: 7038559, roughness: 0.9, repeat: 4 });
  for (let r = 0; r < e.length - 1; r++) {
    let [s, c] = e[r],
      [u, d] = e[r + 1],
      f = Math.hypot(u - s, d - c),
      p = Math.atan2(-(d - c), u - s),
      m = l(f, t, n, a, (s + u) / 2, t / 2, (c + d) / 2);
    ((m.rotation.y = p), i.add(m));
    let h = l(f, 0.3, n + 0.4, o, (s + u) / 2, t + 0.15, (c + d) / 2);
    ((h.rotation.y = p), i.add(h));
  }
  return i;
}
export {
  T as a,
  b as c,
  D as i,
  E as l,
  x as n,
  w as o,
  k as r,
  C as s,
  S as t,
  O as u,
};

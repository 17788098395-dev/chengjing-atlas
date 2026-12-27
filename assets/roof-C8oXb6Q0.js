import {
  I as e,
  J as t,
  O as n,
  b as r,
  f as i,
  k as a,
  p as o,
  tt as s,
  u as c,
  x as l,
} from "./three-vendor-DY0bgGWj.js";
import { r as u } from "./materials-XGWtRqu5.js";
var d = {};
function f() {
  if (d.t) return d.t;
  let e = document.createElement(`canvas`);
  ((e.width = 128), (e.height = 128));
  let n = e.getContext(`2d`);
  ((n.fillStyle = `#ffffff`), n.fillRect(0, 0, 128, 128));
  for (let e = 0; e < 8; e++) {
    let t = (e + 0.5) * 16,
      r = n.createLinearGradient(t - 8, 0, t + 8, 0);
    (r.addColorStop(0, `rgba(150,150,150,0.55)`),
      r.addColorStop(0.35, `rgba(255,255,255,0.0)`),
      r.addColorStop(0.62, `rgba(255,255,255,0.0)`),
      r.addColorStop(1, `rgba(120,120,120,0.65)`),
      (n.fillStyle = r),
      n.fillRect(t - 8, 0, 16, 128));
  }
  ((n.strokeStyle = `rgba(90,90,90,0.35)`), (n.lineWidth = 2));
  for (let e = 1; e < 4; e++)
    (n.beginPath(),
      n.moveTo(0, (e * 128) / 4),
      n.lineTo(128, (e * 128) / 4),
      n.stroke());
  let r = new o(e);
  return ((r.wrapS = r.wrapT = t), (d.t = r), r);
}
var p = (e, t = 0.78) => {
  let n = Math.round(((e >> 16) & 255) * t),
    r = Math.round(((e >> 8) & 255) * t),
    i = Math.round((e & 255) * t);
  return (n << 16) | (r << 8) | i;
};
function m({
  w: t,
  d: o,
  h: d,
  overhang: m = 1.3,
  topW: h = 0,
  topD: g = 0,
  color: _ = 4156234,
  curve: v = 0.34,
  rows: y = 12,
  cols: b = 14,
  finial: x = !1,
  finialH: S = 0,
  ridge: C = !0,
} = {}) {
  let w = new a(),
    T = Math.max(d, 0.6),
    E = t / 2 + m,
    D = o / 2 + m,
    O = Math.max(0, Math.min(h / 2, E - 0.4)),
    k = Math.max(0, Math.min(g / 2, D - 0.4)),
    A = Math.max(3, y),
    j = u(`tile`, { color: _, roughness: 0.82, repeat: 6 });
  j.side = 2;
  {
    let e = f().clone();
    ((e.needsUpdate = !0),
      e.repeat.set(Math.max(6, Math.round(b * 0.6)), 4),
      (j.map = e));
  }
  let M = u(`tile`, { color: p(_, 0.72), roughness: 0.78, repeat: 3 });
  M.side = 2;
  let N = u(`wood`, { color: p(_, 0.55), roughness: 0.88, repeat: 2 });
  N.side = 2;
  let P = v * T * 0.42,
    F = (e) => ({ x: E + (O - E) * e, z: D + (k - D) * e, y: T * e });
  [
    { key: `front`, uAxis: `x`, fixed: `z`, sign: 1 },
    { key: `back`, uAxis: `x`, fixed: `z`, sign: -1 },
    { key: `right`, uAxis: `z`, fixed: `x`, sign: 1 },
    { key: `left`, uAxis: `z`, fixed: `x`, sign: -1 },
  ].forEach((t) => {
    let r = Math.max(4, b) * 2,
      a = [],
      o = [],
      s = [],
      c = r + 1;
    for (let e = 0; e <= A; e++) {
      let n = e / A,
        { x: i, z: s, y: c } = F(n),
        l = t.uAxis === `x` ? i : s,
        u = t.fixed === `z` ? s : i;
      for (let e = 0; e <= r; e++) {
        let i = e / r - 0.5,
          s = i * 2 * l,
          d = t.sign * u,
          f = (Math.abs(i) * 2) ** 3,
          p = P * f * (1 - n) ** 2.2,
          m = 0.05 * Math.cos(e * Math.PI) * (0.3 + 0.7 * (1 - n)),
          h = c + p + m;
        (t.uAxis === `x` ? a.push(s, h, d) : a.push(d, h, s),
          o.push(i + 0.5, n));
      }
    }
    for (let e = 0; e < A; e++)
      for (let n = 0; n < r; n++) {
        let r = e * c + n,
          i = r + 1,
          a = r + c,
          o = a + 1;
        t.sign > 0 ? s.push(r, a, i, i, a, o) : s.push(r, i, a, i, o, a);
      }
    let l = new i();
    (l.setAttribute(`position`, new n(a, 3)),
      l.setAttribute(`uv`, new n(o, 2)),
      l.setIndex(s),
      l.computeVertexNormals());
    let u = new e(l, j);
    ((u.castShadow = !0), (u.receiveShadow = !0), w.add(u));
  });
  for (let [t, n, r, i] of [
    [0, D, 2 * E + 0.2, 0],
    [0, -D, 2 * E + 0.2, 0],
    [E, 0, 2 * D + 0.2, Math.PI / 2],
    [-E, 0, 2 * D + 0.2, Math.PI / 2],
  ]) {
    let a = new e(new c(r, 0.58, 0.18), N);
    (a.position.set(t, -0.24, n),
      (a.rotation.y = i),
      (a.castShadow = !0),
      (a.receiveShadow = !0),
      w.add(a));
    let o = new e(new c(r, 0.16, 0.3), N);
    (o.position.set(t, -0.5, n),
      (o.rotation.y = i),
      (o.castShadow = !0),
      (o.receiveShadow = !0),
      w.add(o));
  }
  for (let [t, n, r, i] of [
    [0, D, 2 * E, 0],
    [0, -D, 2 * E, 0],
    [E, 0, 2 * D, Math.PI / 2],
    [-E, 0, 2 * D, Math.PI / 2],
  ]) {
    let a = new e(new c(r, 0.26, 0.34), M);
    (a.position.set(t, 0.02, n),
      (a.rotation.y = i),
      (a.castShadow = !0),
      (a.receiveShadow = !0),
      w.add(a));
  }
  if (C) {
    Math.hypot(Math.max(0, E - O), T) + Math.hypot(Math.max(0, D - k), 0);
    for (let [t, n] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      let i = t * E,
        a = n * D,
        o = t * O,
        s = n * k,
        l = Math.hypot(o - i, T, s - a),
        u = new e(new c(0.34, 0.38, l), M);
      (u.position.set((i + o) / 2, T / 2, (a + s) / 2),
        u.lookAt(o, T, s),
        (u.castShadow = !0),
        w.add(u));
      let d = new e(new r(0.16, 0.7, 8), M);
      (d.position.set(i * 0.99, 0.35 + P * 0.5, a * 0.99),
        (d.rotation.z = -t * 0.85),
        (d.rotation.x = n * 0.85),
        (d.castShadow = !0),
        w.add(d));
    }
    if (k < 0.6 && O > 0.4) {
      let t = new e(new c(O * 2 + 0.5, 0.5, 0.46), M);
      ((t.position.y = T + 0.14), (t.castShadow = !0), w.add(t));
    } else if (O < 0.6 && k > 0.4) {
      let t = new e(new c(0.46, 0.5, k * 2 + 0.5), M);
      ((t.position.y = T + 0.14), (t.castShadow = !0), w.add(t));
    } else if (O > 0.6 && k > 0.6) {
      let t = new e(new c(O * 2, 0.42, k * 2), M);
      ((t.position.y = T + 0.2), (t.castShadow = !0), w.add(t));
    }
  }
  if (x) {
    let t = u(`stone`, {
        color: 14201946,
        roughness: 0.35,
        metalness: 0.7,
        repeat: 1,
      }),
      n = new e(new l(0.55, 0.8, 1.2, 12), t);
    ((n.position.y = T), (n.castShadow = !0), w.add(n));
    for (let n = 0; n < 4; n++) {
      let r = 0.6 - n * 0.1,
        i = new e(new l(r, r, 0.24, 12), t);
      ((i.position.y = T + 1.5 + n * 0.42), (i.castShadow = !0), w.add(i));
    }
    let r = new e(new s(0.46, 14, 10), t);
    if (
      ((r.position.y = T + 1.5 + 1.68 + 0.3),
      (r.castShadow = !0),
      w.add(r),
      S > 0)
    ) {
      let n = new e(new l(0.07, 0.07, S, 8), t);
      ((n.position.y = T + 1.5 + S / 2), w.add(n));
    }
  }
  return w;
}
function h({
  w: e,
  d: t,
  h: n = 2.2,
  overhang: r = 1.9,
  color: i = 4156234,
  curve: a = 0.4,
  rows: o = 6,
  cols: s = 16,
}) {
  return m({
    w: e + r * 2,
    d: t + r * 2,
    h: n,
    overhang: 0,
    topW: e - 0.2,
    topD: t - 0.2,
    color: i,
    curve: a,
    rows: o,
    cols: s,
    ridge: !0,
    finial: !1,
  });
}
export { m as n, h as t };

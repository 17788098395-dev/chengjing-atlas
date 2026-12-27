import {
  I as e,
  J as t,
  L as n,
  O as r,
  U as i,
  X as a,
  Y as o,
  _ as s,
  b as c,
  f as l,
  k as u,
  lt as d,
  ot as f,
  p,
  u as m,
  ut as h,
  x as g,
  y as _,
  z as v,
} from "./three-vendor-DY0bgGWj.js";
import {
  B as y,
  C as b,
  E as x,
  F as S,
  O as C,
  T as ee,
  V as te,
} from "./index-B4hg1884.js";
import { i as w, l as T, r as E } from "./materials-XGWtRqu5.js";
import { i as ne, n as re, t as ie } from "./osm-Dp4eb1iV.js";
import { a as ae, i as D, l as oe } from "./parts-CgHfPf_A.js";
import { t as se } from "./real-dims-Dd9ROfQs.js";
var O = [30.581, 104.064],
  ce = [30.624, 104.044],
  k = Math.PI * 2,
  le = (e) => `#` + new _(e).getHexString();
function A(
  e,
  {
    w: t,
    d: n,
    h: r,
    x: i = 0,
    y: a = 0,
    z: o = 0,
    colM: s,
    bandM: c,
    pilM: l,
  },
) {
  let u = s || E(`stone`, { color: 10130308, roughness: 0.96, repeat: 3 }),
    d = c || E(`stone`, { color: 13222318, roughness: 0.9, repeat: 3 }),
    f = l || u,
    p = Math.min(0.42, r * 0.16),
    m = 0.06;
  (e.add(x(t + m * 2, p, n + m * 2, u, i, a + p / 2, o)),
    e.add(x(t + 0.05, 0.1, n + 0.05, d, i, a + Math.min(1.9, r * 0.58), o)));
  let h = Math.max(2, Math.round(t / 3.6));
  for (let s = 0; s <= h; s++) {
    let c = i - t / 2 + (t * s) / h;
    for (let t of [-1, 1])
      e.add(x(0.16, r, 0.05, f, c, a + r / 2, o + t * (n / 2 + 0.05)));
  }
  let g = Math.max(1, Math.round(n / 3.6));
  for (let s = 0; s <= g; s++) {
    let c = o - n / 2 + (n * s) / g;
    for (let n of [-1, 1])
      e.add(x(0.05, r, 0.16, f, i + n * (t / 2 + 0.05), a + r / 2, c));
  }
}
function ue(e, t) {
  return e && e.center ? e : Object.assign({}, e || {}, { center: t });
}
var j = new Map();
function M(e, n, r, i, { repeat: o = !0 } = {}) {
  if (j.has(e)) return j.get(e);
  let c = document.createElement(`canvas`);
  ((c.width = n), (c.height = r), i(c.getContext(`2d`), n, r));
  let l = new p(c);
  return (
    (l.colorSpace = a),
    (l.wrapS = l.wrapT = o ? t : s),
    (l.anisotropy = 4),
    (l.needsUpdate = !0),
    j.set(e, l),
    l
  );
}
function N({
  base: e = 11773844,
  joint: t = 9076850,
  cells: n = 8,
  seed: r = 7,
} = {}) {
  return M(`slab:${e}:${t}:${n}:${r}`, 512, 512, (i, a, o) => {
    let s = new _(e),
      c = S(r * 131 + 17);
    ((i.fillStyle = le(t)), i.fillRect(0, 0, a, o));
    let l = a / n;
    for (let e = 0; e < n; e++)
      for (let t = 0; t < n; t++) {
        let n = 0.87 + c() * 0.22,
          r = s.clone().multiplyScalar(n),
          a = 1.6 + c() * 1.5,
          o = t * l + a,
          u = e * l + a,
          d = l - a * 2,
          f = l - a * 2;
        ((i.fillStyle = `#` + r.getHexString()),
          i.fillRect(o, u, d, f),
          (i.strokeStyle = `rgba(255,255,255,0.055)`),
          (i.lineWidth = 1));
        for (let e = 0; e < 3; e++) {
          let e = u + 5 + c() * Math.max(1, f - 10);
          (i.beginPath(),
            i.moveTo(o + 3, e),
            i.lineTo(o + d - 3, e + (c() - 0.5) * 5),
            i.stroke());
        }
        ((i.fillStyle = `rgba(62,50,34,0.05)`),
          i.fillRect(o + c() * d * 0.6, u + c() * f * 0.6, d * 0.34, f * 0.3));
      }
  });
}
function P(
  t,
  n,
  {
    y: r = 0,
    base: a = 11773844,
    joint: o = 9076850,
    cell: s = 0.58,
    cells: c = 8,
    rough: l = 0.95,
    seed: u = 7,
    normalScale: f = 0.55,
    name: p = `paving`,
  } = {},
) {
  let m = N({ base: a, joint: o, cells: c, seed: u }).clone();
  ((m.needsUpdate = !0),
    m.repeat.set(Math.max(1, t / (s * c)), Math.max(1, n / (s * c))));
  let h = w(`stone`, { size: 256 }).clone();
  (h.repeat.set(m.repeat.x, m.repeat.y), (h.needsUpdate = !0));
  let g = new v({
      map: m,
      color: 16777215,
      roughness: l,
      metalness: 0.02,
      normalMap: h,
      normalScale: new d(f, f),
    }),
    _ = new e(new i(t, n), g);
  return (
    (_.rotation.x = -Math.PI / 2),
    (_.position.y = r),
    (_.receiveShadow = !0),
    (_.name = p),
    _
  );
}
function F() {
  return M(`water-surface-v2`, 512, 512, (e, t, n) => {
    let r = S(4241);
    ((e.fillStyle = `#6f9a90`), e.fillRect(0, 0, t, n));
    for (let i = 0; i < 30; i++) {
      let a = (i / 30) * n + (r() - 0.5) * 10;
      ((e.strokeStyle =
        i % 2 ? `rgba(178,208,200,0.18)` : `rgba(28,52,50,0.20)`),
        (e.lineWidth = 1.5 + r() * 6),
        e.beginPath());
      for (let n = 0; n <= t; n += 14) {
        let t = a + Math.sin(n * 0.021 + i * 1.7) * (3 + r() * 3);
        n === 0 ? e.moveTo(n, t) : e.lineTo(n, t);
      }
      e.stroke();
    }
    for (let i = 0; i < 14; i++)
      ((e.fillStyle = `rgba(24,44,42,0.10)`),
        e.fillRect(r() * t, r() * n, 20 + r() * 90, 6 + r() * 14));
  });
}
function de({
  repeat: e = [2, 2],
  tint: t = 16777215,
  opacity: n = 0.95,
} = {}) {
  let r = F().clone();
  ((r.needsUpdate = !0), r.repeat.set(e[0], e[1]));
  let i = w(`water`, { size: 256 }).clone();
  return (
    i.repeat.set(e[0] * 2, e[1] * 2),
    (i.needsUpdate = !0),
    new v({
      map: r,
      color: t,
      roughness: 0.18,
      metalness: 0.18,
      normalMap: i,
      normalScale: new d(1.1, 1.1),
      transparent: !0,
      opacity: n,
    })
  );
}
function I(
  e,
  {
    rough: t = 0.62,
    metal: n = 0.12,
    repeat: r = 1,
    emissive: i = null,
    emissiveIntensity: a = 0,
  } = {},
) {
  let o = `#` + e.toString(16).padStart(6, `0`),
    s = M(`flat-${e}`, 32, 32, (e, t, n) => {
      ((e.fillStyle = o), e.fillRect(0, 0, t, n));
    }).clone();
  (s.repeat.set(r, r), (s.needsUpdate = !0));
  let c = new v({ map: s, color: 16777215, roughness: t, metalness: n });
  return (
    i != null && ((c.emissive = new _(i)), (c.emissiveIntensity = a)),
    (c.userData.keep = !0),
    c
  );
}
function fe(t, r, a, { y: o = 0.08, opacity: s = 0.52, size: c = 1024 } = {}) {
  let l = ``;
  for (let e of a) l += e.x.toFixed(1) + `,` + e.z.toFixed(1) + `,`;
  let u = M(
      `shadow:${t}x${r}:${a.length}:${l}`,
      c,
      c,
      (e, n, i) => {
        e.clearRect(0, 0, n, i);
        let o = (i * t) / (n * r);
        for (let s of a) {
          let a = (s.x / t + 0.5) * n,
            c = (s.z / r + 0.5) * i,
            l = Math.max(2.5, (s.r / t) * n * 1.35),
            u = s.a == null ? 0.45 : s.a;
          (e.save(), e.translate(a, c), e.scale(1, o));
          let d = e.createRadialGradient(0, 0, 0, 0, 0, l);
          (d.addColorStop(0, `rgba(48,34,20,${u})`),
            d.addColorStop(0.55, `rgba(48,34,20,${u * 0.5})`),
            d.addColorStop(1, `rgba(48,34,20,0)`),
            (e.fillStyle = d),
            e.beginPath(),
            e.arc(0, 0, l, 0, k),
            e.fill(),
            e.restore());
        }
      },
      { repeat: !1 },
    ),
    d = new n({
      map: u,
      transparent: !0,
      opacity: s,
      depthWrite: !1,
      color: 16777215,
    }),
    f = new e(new i(t, r), d);
  return (
    (f.rotation.x = -Math.PI / 2),
    (f.position.y = o),
    (f.renderOrder = 2),
    (f.name = `contact-shadow`),
    f
  );
}
function L(e, t, n, r = 1) {
  let i = new u(),
    a = E(`wood`, { color: 5911840, roughness: 0.88 });
  (i.add(C(0.018 * r, 0.018 * r, 0.5 * r, a, 0, 0.25 * r, 0, 4)),
    i.add(C(0.16 * r, 0.19 * r, 0.07 * r, a, 0, 0, 0, 6)));
  let o = y(0.28 * r, b.lantern, 0, -0.3 * r, 0, 8);
  return (
    (o.scale.y = 1.18),
    i.add(o),
    i.add(C(0.14 * r, 0.16 * r, 0.06 * r, a, 0, -0.56 * r, 0, 6)),
    i.add(C(0.03 * r, 0.06 * r, 0.2 * r, b.gold, 0, -0.69 * r, 0, 4)),
    i.position.set(e, t, n),
    i
  );
}
function pe(
  e,
  t,
  n,
  r,
  { count: i = 7, y: a = 4.6, s: o = 0.85, sag: s = 0.75 } = {},
) {
  let c = new u();
  for (let l = 0; l < i; l++) {
    let u = (l + 0.5) / i;
    c.add(
      L(e + (n - e) * u, a - Math.sin(u * Math.PI) * s, t + (r - t) * u, o),
    );
  }
  let l = x(
    Math.hypot(n - e, r - t),
    0.035,
    0.035,
    b.woodDark,
    (e + n) / 2,
    a + 0.12,
    (t + r) / 2,
  );
  return ((l.rotation.y = Math.atan2(-(r - t), n - e)), c.add(l), c);
}
function me(e, t, n, r = 2.4) {
  let i = new u();
  (i.add(x(r, 0.13, 0.6, b.wood, 0, 0.45, 0)),
    i.add(x(r, 0.42, 0.1, b.woodDark, 0, 0.72, -0.25)));
  for (let e of [-1, 1])
    i.add(x(0.12, 0.45, 0.52, b.woodDark, e * (r / 2 - 0.18), 0.22, 0));
  return (i.position.set(e, 0, t), (i.rotation.y = n), i);
}
function he(e, t, n = 2.2) {
  let r = new u(),
    i = E(`stone`, { color: 12892580, roughness: 0.92 }),
    a = E(`stone`, { color: 4867130, roughness: 0.8, metalness: 0.2 });
  for (let e = 0; e < 8; e++) {
    let t = (e / 8) * k + Math.PI / 8,
      a = x(0.92, 0.28, 0.24, i, Math.cos(t) * n, 0.14, Math.sin(t) * n);
    ((a.rotation.y = -t - Math.PI / 2), r.add(a));
  }
  for (let e = -2; e <= 2; e++)
    r.add(x(0.09, 0.02, n * 1.5, a, e * 0.42, 0.07, 0));
  return (r.position.set(e, 0, t), r);
}
function ge(e, t, n, r = 3.2) {
  let i = new u(),
    a = E(`stone`, { color: 12103064, roughness: 0.93 }),
    o = E(`plaster`, { color: 7035459, roughness: 0.96 });
  (i.add(x(r, 0.5, 1.1, a, 0, 0.25, 0)),
    i.add(x(r - 0.3, 0.18, 0.8, o, 0, 0.55, 0)));
  for (let e = 0; e < 3; e++) {
    let t = y(
      0.52,
      e % 2 ? b.foliageB : b.foliageA,
      -r / 2 + 0.65 + e * ((r - 1.3) / 2),
      0.86,
      0,
      8,
    );
    ((t.scale.y = 0.8), i.add(t));
  }
  return (i.position.set(e, 0, t), (i.rotation.y = n), i);
}
function _e(t, n, r = 1) {
  let i = new u(),
    a = S(r * 733 + 91),
    o = E(`wood`, { color: 9069632, roughness: 0.88 });
  (i.add(C(0.52, 0.52, 0.06, b.wood, 0, 0.74, 0, 10)),
    i.add(C(0.07, 0.09, 0.72, o, 0, 0.37, 0, 6)));
  for (let e = 0; e < 3; e++) {
    let t = (e / 3) * k + a();
    i.add(
      C(0.24, 0.26, 0.42, o, Math.cos(t) * 1.15, 0.21, Math.sin(t) * 1.15, 8),
    );
  }
  i.add(C(0.05, 0.06, 2.6, b.woodDark, 0, 1.3, 0, 6));
  let s = new e(
    new c(1.75, 0.6, 8),
    E(`plaster`, {
      color: [14207144, 13134170, 7311238][r % 3],
      roughness: 0.9,
    }),
  );
  return (
    (s.position.y = 2.62),
    (s.castShadow = !0),
    i.add(s),
    i.position.set(t, 0, n),
    (i.rotation.y = a() * k),
    i
  );
}
var R = null;
function ve({
  w: t = 1.6,
  h: n = 1.5,
  cols: r = 4,
  rows: a = 3,
  depth: o = 0.07,
} = {}) {
  let s = new u(),
    c = E(`wood`, { color: 7029543, roughness: 0.82, repeat: 1 });
  R ||
    (R = new v({
      color: 2761504,
      emissive: 16764810,
      emissiveIntensity: 1.15,
      roughness: 0.6,
      side: 2,
    }));
  let l = 0.085;
  (s.add(x(t, l, o, c, 0, n / 2 - l / 2, 0)),
    s.add(x(t, l, o, c, 0, -n / 2 + l / 2, 0)),
    s.add(x(l, n, o, c, -t / 2 + l / 2, 0, 0)),
    s.add(x(l, n, o, c, t / 2 - l / 2, 0, 0)));
  let d = new e(new i(t - l * 2, n - l * 2), R);
  ((d.position.z = -o * 0.4), s.add(d));
  let f = t - l * 2,
    p = n - l * 2,
    m = Math.max(2, r + 3),
    h = Math.max(2, a + 1);
  for (let e = 0; e < m; e++)
    s.add(x(0.045, p, o * 0.9, c, -f / 2 + (e / (m - 1)) * f, 0, 0));
  for (let e = 0; e < h; e++)
    s.add(x(f, 0.045, o * 0.9, c, 0, -p / 2 + (e / (h - 1)) * p, 0));
  return s;
}
function z({
  w: e = 1.7,
  h: t = 1.8,
  cols: n = 4,
  rows: r = 3,
  frameMat: i = null,
  sillMat: a = null,
} = {}) {
  let o = new u(),
    s = i || E(`wood`, { color: 8014636, roughness: 0.85, repeat: 1 }),
    c = a || E(`stone`, { color: 12432544, roughness: 0.9, repeat: 1 });
  o.add(ve({ w: e, h: t, cols: n, rows: r }));
  let l = 0.12,
    d = 0.16;
  (o.add(x(e + l * 2, l, d, s, 0, t / 2 + l / 2, 0.02)),
    o.add(x(e + l * 2, l * 1.4, d * 1.5, c, 0, -t / 2 - l * 0.7, 0.04)));
  for (let n of [-1, 1])
    o.add(x(l, t + l * 2, d, s, n * (e / 2 + l / 2), 0, 0.02));
  return o;
}
function ye({ cx: t = 0, cz: i = 0, seg: a = 128 } = {}) {
  let o = new u();
  o.name = `far-silhouette`;
  let s = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    c = (o, c, u, d, f, p) => {
      let m = [],
        h = [];
      for (let e = 0; e <= a; e++) {
        let n = (e / a) * Math.PI * 2,
          r = (Math.sin(n * f + p) * 0.5 + 0.5) * 0.7 + s(e, f) * 0.3,
          l = c + (u - c) * r,
          d = t + Math.cos(n) * o,
          h = i + Math.sin(n) * o;
        m.push(d, -14, h, d, l, h);
      }
      for (let e = 0; e < a; e++) {
        let t = e * 2;
        h.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let g = new l();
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
    o.add(c(620, 10, 24, 10722448, 17, 0.7)),
    o.add(c(860, 26, 58, 9867139, 9, 2.1)),
    o.add(c(1120, 48, 92, 9143674, 5, 4.3)),
    o
  );
}
function be(e, t, n, r = 11813679) {
  let i = new u(),
    a = E(`wood`, { color: 7030054, roughness: 0.9 }),
    o = E(`plaster`, { color: r, roughness: 0.92 });
  (i.add(C(0.05, 0.06, 3.4, a, 0, 1.7, 0, 6)),
    i.add(x(0.06, 0.05, 0.9, a, 0, 3.3, -0.42)));
  let s = x(0.07, 1.35, 0.62, o, 0, 2.62, -0.42);
  return (
    i.add(s),
    i.add(C(0.05, 0.05, 0.12, b.gold, 0, 3.42, -0.42, 5)),
    i.position.set(e, 0, t),
    (i.rotation.y = n),
    i
  );
}
function B(
  e,
  t,
  n,
  {
    h: r = 8.5,
    s: i = 1,
    seed: a = 1,
    pit: o = !0,
    blobs: s = null,
    r: c = 3.2,
  } = {},
) {
  (o && e.add(he(t, n, Math.max(1.6, 2.4 * i))),
    e.add(D({ x: t, z: n, h: r, s: i, seed: a })),
    s && s.push({ x: t, z: n, r: c, a: 0.45 }));
}
function xe(t, n, r, i, a = 128) {
  let s = new e(new o(t, n, a, 1), i);
  return (
    (s.rotation.x = -Math.PI / 2),
    (s.position.y = r),
    (s.receiveShadow = !0),
    s
  );
}
var V = [
    `铁像寺`,
    `水街茶舍`,
    `蜀锦坊`,
    `陈麻婆`,
    `临水轩`,
    `川味小馆`,
    `竹里馆`,
    `听雨楼`,
    `老成都`,
    `锦官驿`,
    `水岸书坊`,
    `蜀绣坊`,
  ],
  H = 4,
  U = 3,
  W = null;
function Se() {
  if (!W) {
    let e = M(
      `plaque-atlas-v2`,
      1024,
      512,
      (e, t, n) => {
        let r = t / H,
          i = n / U;
        ((e.fillStyle = `#2a2118`), e.fillRect(0, 0, t, n));
        for (let t = 0; t < V.length; t++) {
          let n = (t % H) * r,
            a = Math.floor(t / H) * i;
          ((e.fillStyle = `#241c14`),
            e.fillRect(n + 6, a + 6, r - 12, i - 12),
            (e.strokeStyle = `#c9a25e`),
            (e.lineWidth = 7),
            e.strokeRect(n + 16, a + 16, r - 32, i - 32),
            (e.fillStyle = `#e8c98a`),
            (e.textAlign = `center`),
            (e.textBaseline = `middle`),
            (e.font = `bold ${Math.floor(i * 0.4)}px "Noto Serif SC", "Songti SC", serif`),
            e.fillText(V[t], n + r / 2, a + i / 2 + 3));
        }
      },
      { repeat: !1 },
    );
    W = new v({ map: e, roughness: 0.72, metalness: 0.06, side: 2 });
  }
  return W;
}
function Ce(t, n, r, a, o, s) {
  let c = new i(n, r),
    l = c.getAttribute(`uv`),
    u = [];
  for (let e = 0; e < l.count; e++) u.push([l.getX(e), l.getY(e)]);
  let d = (t % H) / H,
    f = 1 - (Math.floor(t / H) + 1) / U;
  for (let e = 0; e < l.count; e++)
    l.setXY(e, d + u[e][0] / H, f + u[e][1] / U);
  l.needsUpdate = !0;
  let p = new e(c, Se());
  return (p.position.set(a, o, s), p);
}
function we(
  e,
  {
    count: t = 16,
    rMin: n = 130,
    rMax: r = 200,
    seed: i = 1,
    hMin: a = 12,
    hMax: o = 42,
    skip: s = null,
    palette: c = null,
  } = {},
) {
  let l = S(i * 977 + 13),
    u = (c || [9274487, 8617330, 9866107, 8025452, 9405812]).map((e) =>
      E(`plaster`, { color: e, roughness: 0.95, repeat: 6 }),
    ),
    d = E(`plaster`, { color: 6512213, roughness: 0.96, repeat: 3 }),
    f = E(`stone`, { color: 7301209, roughness: 0.96, repeat: 4 });
  for (let i = 0; i < t; i++) {
    let c = (i / t) * k + l() * 0.16,
      p = n + l() * (r - n),
      m = Math.cos(c) * p,
      h = Math.sin(c) * p;
    if (s && s(m, h)) continue;
    let g = 10 + l() * 16,
      _ = 10 + l() * 16,
      v = a + l() * (o - a);
    e.add(x(g, v, _, u[i % u.length], m, v / 2, h));
    for (let t = 3.4; t < v - 1.6; t += 4.2)
      e.add(x(g + 0.07, 0.7, _ + 0.07, d, m, t, h));
    e.add(x(g * 0.94, 0.7, _ * 0.94, f, m, v + 0.35, h));
  }
}
function G(t) {
  let n = new u();
  n.name = `jiaoxi`;
  let r = ue(t, O),
    a = S(31415),
    s = [];
  function c(e, t) {
    let n = M(`asphalt-v1`, 256, 256, (e, t, n) => {
      ((e.fillStyle = `#3c3e41`), e.fillRect(0, 0, t, n));
      let r = S(7717);
      for (let i = 0; i < 2400; i++) {
        let i = 46 + Math.floor(r() * 62);
        ((e.fillStyle = `rgba(${i},${i},${i + 2},${0.12 + r() * 0.3})`),
          e.fillRect(r() * t, r() * n, 1 + r() * 1.7, 1 + r() * 1.7));
      }
      e.fillStyle = `rgba(126,130,134,0.05)`;
      for (let n = 0; n < 6; n++) e.fillRect(0, n * 40 + 10, t, 7);
    }).clone();
    ((n.needsUpdate = !0), n.repeat.set(e, t));
    let r = w(`stone`, { size: 256 }).clone();
    return (
      r.repeat.set(e, t),
      (r.needsUpdate = !0),
      new v({
        map: n,
        roughness: 0.94,
        metalness: 0.02,
        normalMap: r,
        normalScale: new d(0.3, 0.3),
      })
    );
  }
  function l(t, n, r, a, o, s = 0.062, c = 0) {
    let l = new e(new i(t, n), r);
    return (
      l.rotation.set(-Math.PI / 2, 0, c),
      l.position.set(a, s, o),
      (l.receiveShadow = !0),
      (l.renderOrder = 1),
      l
    );
  }
  let p = se[`chengdu:chengdu4-13`],
    _ = p.ringOuterDia / 2,
    b = p.ringInnerDia / 2;
  p.deckW;
  let ee = p.clearance,
    T = 3.4,
    D = ee + T,
    oe = p.twinTowerH,
    ce = p.twinTowerFloors,
    le = [15723226, 14916232, 12873820, 12600367],
    A = I(14172972, { rough: 0.5, metal: 0.3 }),
    j = I(11547935, { rough: 0.52, metal: 0.3 }),
    F = I(14673126, { rough: 0.46, metal: 0.35 }),
    pe = I(11449526, { rough: 0.62, metal: 0.22 }),
    he = I(3108816, { rough: 0.85, metal: 0.06 }),
    R = I(14697594, { rough: 0.85, metal: 0.06 }),
    ve = I(14209474, { rough: 0.8, metal: 0.08 }),
    z = I(16730660, {
      rough: 0.35,
      metal: 0.2,
      emissive: 16726552,
      emissiveIntensity: 1.15,
    }),
    be = I(16773592, {
      rough: 0.35,
      metal: 0.2,
      emissive: 16770749,
      emissiveIntensity: 0.7,
    }),
    V = E(`stone`, { color: 12102549, roughness: 0.94, repeat: 6 }),
    H = E(`stone`, {
      color: 13353129,
      roughness: 0.92,
      repeat: 4,
      normalScale: 0.7,
    }),
    U = E(`stone`, { color: 9274485, roughness: 0.95, repeat: 4 }),
    W = E(`stone`, {
      color: 10984070,
      roughness: 0.52,
      metalness: 0.38,
      repeat: 3,
    });
  E(`stone`, { color: 14267044, roughness: 0.45, metalness: 0.42, repeat: 2 });
  let Se = E(`stone`, {
      color: 13081173,
      roughness: 0.35,
      metalness: 0.7,
      repeat: 2,
    }),
    Ce = E(`stone`, {
      color: 10466230,
      roughness: 0.22,
      metalness: 0.55,
      repeat: 2,
    }),
    G = E(`plaster`, { color: 6123592, roughness: 1, repeat: 3 }),
    Te = E(`plaster`, { color: 6114618, roughness: 1, repeat: 3 }),
    K = E(`plaster`, {
      color: 15921382,
      roughness: 0.8,
      repeat: 2,
      normalScale: 0.1,
    }),
    Ee = E(`plaster`, {
      color: 14660938,
      roughness: 0.82,
      repeat: 2,
      normalScale: 0.1,
    }),
    De = E(`stone`, {
      color: 3356474,
      roughness: 0.7,
      metalness: 0.3,
      repeat: 1,
    });
  (E(`stone`, { color: 9414328, roughness: 0.3, metalness: 0.45, repeat: 3 }),
    E(`stone`, { color: 13161178, roughness: 0.4, metalness: 0.5, repeat: 2 }));
  let Oe = E(`stone`, {
      color: 10465464,
      roughness: 0.18,
      metalness: 0.6,
      repeat: 1,
    }),
    ke = E(`plaster`, { color: 2500652, roughness: 0.95, repeat: 1 }),
    Ae = [14343648, 3093304, 9386548, 3493995].map((e) =>
      E(`plaster`, {
        color: e,
        roughness: 0.4,
        metalness: 0.25,
        repeat: 1,
        normalScale: 0.2,
      }),
    );
  (le.map((e) => {
    let t = E(`stone`, {
      color: e,
      roughness: 0.42,
      metalness: 0.32,
      repeat: 2,
      normalScale: 0.35,
    });
    return ((t.side = 2), t);
  }),
    E(`stone`, { color: 2829874, roughness: 0.9, repeat: 2 }),
    E(`stone`, { color: 7037786, roughness: 0.5, metalness: 0.35, repeat: 2 }));
  let je = N({ base: 13617855, joint: 2829874, cells: 8, seed: 21 }).clone();
  ((je.needsUpdate = !0), je.repeat.set(12, 2));
  let Me = w(`stone`, { size: 256 }).clone();
  (Me.repeat.set(12, 2), (Me.needsUpdate = !0));
  let Ne = new v({
    map: je,
    roughness: 0.9,
    metalness: 0.05,
    normalMap: Me,
    normalScale: new d(0.35, 0.35),
  });
  (n.add(
    P(440, 440, {
      base: 10393225,
      joint: 7169884,
      cell: 1.1,
      seed: 3,
      y: 0,
      rough: 0.97,
      name: `ground-outer`,
    }),
  ),
    n.add(
      P(240, 240, {
        base: 10255464,
        joint: 7165256,
        cell: 0.4,
        cells: 8,
        seed: 12,
        y: 0.03,
        rough: 0.95,
        normalScale: 0.65,
        name: `paver-apron`,
      }),
    ));
  let Pe = c(44, 3.6),
    Fe = c(3.2, 20),
    q = new e(new i(430, 36), Pe);
  ((q.rotation.x = -Math.PI / 2),
    q.position.set(0, 0.05, 0),
    (q.receiveShadow = !0),
    (q.name = `road-jiaozidadao`),
    n.add(q));
  for (let t of [-1, 1]) {
    let r = new e(new i(30, 197), Fe);
    ((r.rotation.x = -Math.PI / 2),
      r.position.set(0, 0.049, t * 116.5),
      (r.receiveShadow = !0),
      (r.name = `road-yizhoudadao`),
      n.add(r));
  }
  for (let e of [-13.5, -9, -4.5, 4.5, 9, 13.5])
    for (let t = -215; t < 215; t += 10)
      Math.abs(t) < 24 || n.add(l(4, 0.15, K, t + 2, e));
  for (let e of [-11.25, -7.5, -3.75, 3.75, 7.5, 11.25])
    for (let t = -215; t < 215; t += 10)
      Math.abs(t) < 27 || n.add(l(0.15, 4, K, e, t + 2));
  for (let e of [-1, 1]) {
    for (let t of [-0.3, 0.3]) n.add(l(192, 0.16, Ee, e * 119, t));
    for (let t of [-0.3, 0.3]) n.add(l(0.16, 188, Ee, t, e * 121));
  }
  (n.add(l(0.7, 17.4, K, 23.6, 9.3)),
    n.add(l(0.7, 17.4, K, -23.6, -9.3)),
    n.add(l(14.4, 0.7, K, 7.8, 27.8)),
    n.add(l(14.4, 0.7, K, -7.8, -27.8)));
  for (let e of [-1, 1])
    for (let t = -16.9; t < 18; t += 1.15)
      n.add(l(5.2, 0.62, K, e * 18.8, t, 0.063));
  for (let e of [-1, 1])
    for (let t = -13.9; t < 15; t += 1.15)
      n.add(l(0.62, 5.2, K, t, e * 21.8, 0.063));
  for (let e of [-1, 1])
    for (let t of [-1, 1]) {
      let r = e * 17.2,
        i = t * 20.8;
      for (let [e, t, a, o] of [
        [0, -2.2, 4.4, 0.26],
        [0, 2.2, 4.4, 0.26],
        [-2.2, 0, 0.26, 4.4],
        [2.2, 0, 0.26, 4.4],
      ])
        n.add(x(a, 0.32, o, H, r + e, 0.16, i + t));
      (n.add(x(3.9, 0.2, 3.9, Te, r, 0.34, i)),
        n.add(x(3.5, 0.5, 3.5, G, r, 0.62, i)));
      for (let e = 0; e < 3; e++)
        n.add(
          y(0.45, G, r - 1.05 + e * 1.05, 1.02, i + (e % 2 ? 0.65 : -0.65), 8),
        );
    }
  function Ie(e, t, n, r) {
    let i = new u(),
      a = Ae[r % Ae.length];
    (i.add(x(1.8, 0.72, 4.5, a, 0, 0.62, 0)),
      i.add(x(1.62, 0.54, 2.4, Oe, 0, 1.2, -0.1)),
      i.add(x(1.56, 0.5, 2.3, a, 0, 1.44, -0.1)),
      i.add(x(1.66, 0.34, 0.05, Oe, 0, 1.16, 1)));
    for (let e of [-1, 1])
      for (let t of [-1, 1]) {
        let n = C(0.33, 0.33, 0.22, ke, e * 0.85, 0.33, t * 1.42, 10);
        ((n.rotation.z = Math.PI / 2), i.add(n));
      }
    return ((i.rotation.y = n), i.position.set(e, 0.05, t), i);
  }
  [
    [-78, 6.75, Math.PI / 2],
    [-118, 11.25, Math.PI / 2],
    [52, -6.75, Math.PI / 2],
    [104, -11.25, Math.PI / 2],
    [7.2, -66, 0],
    [-7.2, 58, 0],
    [11.2, 116, 0],
  ].forEach(([e, t, r], i) => n.add(Ie(e, t, r, i)));
  let Le = null,
    Re = () => {
      if (!Le) {
        let e = (e, t) =>
          new v({
            color: e,
            emissive: t,
            emissiveIntensity: 0.85,
            roughness: 0.45,
          });
        Le = [e(4855058, 16726831), e(4864530, 16763195), e(1194530, 3932042)];
      }
      return Le;
    };
  for (let e of [-1, 1])
    for (let t of [-1, 1]) {
      let r = e * 19.6,
        i = t * 23.2,
        a = Math.atan2(-t, -e),
        o = new u();
      o.add(C(0.13, 0.17, 6.8, W, 0, 3.4, 0, 8));
      let s = 7.6,
        c = x(
          s,
          0.15,
          0.15,
          W,
          (Math.cos(a) * s) / 2,
          6.55,
          (Math.sin(a) * s) / 2,
        );
      ((c.rotation.y = -a), o.add(c));
      let l = Math.cos(a) * 6.8999999999999995,
        d = Math.sin(a) * 6.8999999999999995;
      o.add(x(0.42, 1.4, 0.5, De, l, 6.1, d));
      let f = Re();
      (o.add(y(0.12, f[0], l, 6.5, d + 0.27, 8)),
        o.add(y(0.12, f[1], l, 6.1, d + 0.27, 8)),
        o.add(y(0.12, f[2], l, 5.7, d + 0.27, 8)),
        o.position.set(r, 0, i),
        n.add(o));
    }
  let J = new u();
  J.name = `jiaoxiRing`;
  let ze = xe(b, _, D, Ne, 160);
  ((ze.castShadow = !0), J.add(ze));
  let Be = new e(new o(50.35, _ - 0.45, 160, 1), he);
  ((Be.rotation.x = -Math.PI / 2),
    (Be.position.y = D + 0.015),
    (Be.receiveShadow = !0),
    J.add(Be));
  let Ve = new e(new o(b + 0.45, 49.65, 160, 1), R);
  ((Ve.rotation.x = -Math.PI / 2),
    (Ve.position.y = D + 0.017),
    (Ve.receiveShadow = !0),
    J.add(Ve));
  for (let t of [49.65, 50.35]) {
    let n = new e(new f(t, 0.045, 4, 150), be);
    ((n.rotation.x = -Math.PI / 2), (n.position.y = D + 0.024), J.add(n));
  }
  let He = new e(new o(b, _, 160, 1), F);
  ((He.rotation.x = Math.PI / 2), (He.position.y = D - T), J.add(He));
  for (let [t, n] of [
    [_, F],
    [b, pe],
  ]) {
    let r = new e(new g(t, t, T, 150, 1, !0), n);
    ((r.position.y = D - T / 2), (r.castShadow = !0), J.add(r));
  }
  for (let e = 0; e < 96; e++) {
    let t = (e / 96) * k,
      n = x(
        0.1,
        3.16,
        0.3,
        pe,
        Math.cos(t) * (_ + 0.05),
        D - T / 2,
        Math.sin(t) * (_ + 0.05),
      );
    ((n.rotation.y = Math.PI / 2 - t), J.add(n));
  }
  let Ue = new e(new g(_ + 0.02, _ + 0.02, 0.62, 150, 1, !0), A);
  ((Ue.position.y = D - 0.31), J.add(Ue));
  let We = new e(new f(_ + 0.02, 0.09, 6, 150), j);
  ((We.rotation.x = -Math.PI / 2), (We.position.y = D - 0.04), J.add(We));
  let Ge = new e(new f(_ - 0.08, 0.12, 6, 150), j);
  ((Ge.rotation.x = -Math.PI / 2), (Ge.position.y = D - T + 0.1), J.add(Ge));
  let Ke = E(`stone`, {
    color: 13617338,
    roughness: 0.62,
    metalness: 0.25,
    repeat: 3,
  });
  {
    let t = b + 0.42,
      n = new e(new g(t, t, 1, 150, 1, !0), ve);
    ((n.position.y = D + 0.5), (n.castShadow = !0), J.add(n));
    let r = new e(new f(t, 0.09, 6, 150), A);
    ((r.rotation.x = -Math.PI / 2), (r.position.y = D + 1.02), J.add(r));
  }
  {
    let t = _ - 0.42;
    for (let e = 0; e < 80; e++) {
      let n = (e / 80) * k,
        r = x(0.09, 1.05, 0.09, A, Math.cos(n) * t, D + 0.52, Math.sin(n) * t);
      ((r.rotation.y = Math.PI / 2 - n), J.add(r));
    }
    for (let [n, r] of [
      [D + 1.06, 0.07],
      [D + 0.56, 0.05],
    ]) {
      let i = new e(new f(t, r, 5, 150), A);
      ((i.rotation.x = -Math.PI / 2), (i.position.y = n), J.add(i));
    }
  }
  let Y = 4.6,
    X = _ - 0.62,
    qe = D + 0.32,
    Je = D + Y,
    Ye = (t, n, r) => {
      let i = new e(new f(X, n, 5, 160), r);
      ((i.rotation.x = -Math.PI / 2), (i.position.y = t), J.add(i));
    };
  for (let e = 0; e < 72; e++) {
    let t = (e / 72) * k,
      n = x(0.2, 4.3, 0.2, A, Math.cos(t) * X, D + 4.3 / 2, Math.sin(t) * X);
    ((n.rotation.y = Math.PI / 2 - t), J.add(n));
  }
  (Ye(qe, 0.16, A), Ye(D + Y * 0.55, 0.1, j), Ye(Je, 0.18, A));
  for (let t = 0; t < 72; t++) {
    let n = (t / 72) * k,
      r = ((t + 1) / 72) * k,
      i = (e, t) => new h(Math.cos(e) * X, t, Math.sin(e) * X),
      a = [
        [i(n, qe), i(r, D + Y - 0.2)],
        [i(r, qe), i(n, D + Y - 0.2)],
      ];
    for (let [t, n] of a) {
      let r = n.clone().sub(t),
        i = r.length(),
        a = new e(new m(0.16, i, 0.16), A);
      (a.position.copy(t).addScaledVector(r, 0.5),
        a.quaternion.setFromUnitVectors(new h(0, 1, 0), r.normalize()),
        (a.castShadow = !0),
        J.add(a));
    }
  }
  {
    let e = I(3117016, { rough: 0.4, metal: 0.2 }),
      t = I(14697594, { rough: 0.4, metal: 0.2 });
    ((e.transparent = !0),
      (e.opacity = 0.55),
      (t.transparent = !0),
      (t.opacity = 0.55));
    for (let n = 0; n < 8; n++) {
      let r = ((n + 0.5) / 8) * k,
        i = x(
          2.6,
          2,
          0.07,
          n % 2 ? t : e,
          Math.cos(r) * (X - 0.14),
          D + Y * 0.52,
          Math.sin(r) * (X - 0.14),
        );
      ((i.rotation.y = Math.PI / 2 - r), J.add(i));
    }
  }
  {
    let t = new e(new f(X, 0.06, 5, 160), z);
    ((t.rotation.x = -Math.PI / 2), (t.position.y = Je + 0.16), J.add(t));
    for (let e = 0; e < 72; e += 2) {
      let t = (e / 72) * k;
      J.add(x(0.16, 0.1, 0.1, be, Math.cos(t) * X, Je + 0.02, Math.sin(t) * X));
    }
  }
  {
    let t = new e(new f(_ - 0.18, 0.07, 5, 150), z);
    ((t.rotation.x = -Math.PI / 2), (t.position.y = D + 0.05), J.add(t));
    let n = new e(new f(b + 0.18, 0.06, 5, 150), z);
    ((n.rotation.x = -Math.PI / 2), (n.position.y = D + 0.05), J.add(n));
    let r = new e(new f(_ - 0.55, 0.06, 5, 150), z);
    ((r.rotation.x = -Math.PI / 2), (r.position.y = D - T + 0.14), J.add(r));
    for (let e = 0; e < 24; e++) {
      let t = (e / 24) * k + 0.13;
      J.add(
        x(
          0.32,
          0.04,
          0.32,
          z,
          Math.cos(t) * 50,
          D - T + 0.02,
          Math.sin(t) * 50,
        ),
      );
    }
  }
  n.add(J);
  function Xe(t, n, r, i, a, o, s, c) {
    let l = i - t,
      u = a - n,
      d = o - r,
      f = Math.hypot(l, u, d),
      p = new e(new g(s, s * 1.15, f, 14), c);
    return (
      p.position.set((t + i) / 2, (n + a) / 2, (r + o) / 2),
      p.quaternion.setFromUnitVectors(
        new h(0, 1, 0),
        new h(l, u, d).normalize(),
      ),
      (p.castShadow = !0),
      p
    );
  }
  let Z = new u();
  Z.name = `jiaoxiSupports`;
  let Q = ee - 0.18,
    Ze = [Math.PI / 4, (Math.PI * 3) / 4, (Math.PI * 5) / 4, (Math.PI * 7) / 4];
  for (let e of Ze) {
    let t = Math.cos(e),
      n = Math.sin(e),
      r = (e) => t * e,
      i = (e) => n * e;
    (Z.add(Xe(r(59), 0.3, i(59), r(50), Q, i(50), 0.92, A)),
      Z.add(Xe(r(41), 0.3, i(41), r(50), Q, i(50), 0.92, A)),
      Z.add(C(0.62, 0.8, Q - 0.3, A, r(50), (Q - 0.3) / 2 + 0.3, i(50), 12)),
      Z.add(x(2.6, 0.5, 2.6, U, r(50), 0.22, i(50))));
    for (let e of [41, 59]) {
      let t = r(e),
        n = i(e);
      (Z.add(x(2.2, 0.5, 2.2, U, t, 0.22, n)),
        Z.add(C(0.95, 1.08, 0.44, V, t, 0.58, n, 12)),
        Z.add(x(1.25, 0.12, 1.25, j, t, 0.86, n)));
    }
    let a = x(11.2, 0.62, 1.1, j, r(50), Q - 0.31, i(50));
    ((a.rotation.y = -e), Z.add(a), Z.add(y(0.62, A, r(50), Q, i(50), 12)));
    for (let e of [45, 55]) Z.add(x(1.2, 0.2, 1, F, r(e), Q + 0.22, i(e)));
  }
  n.add(Z);
  let Qe = [(Math.PI * 2) / 3, (Math.PI * 5) / 3];
  for (let e of Qe) {
    let t = new u(),
      r = Math.PI / 2 - e;
    (t.add(x(7.2, 0.5, 7.2, U, 0, 0.25, 0)),
      t.add(x(6.6, 0.16, 6.6, H, 0, 0.58, 0)));
    for (let [e, n] of [
      [-2.85, -2.85],
      [2.85, -2.85],
      [-2.85, 2.85],
      [2.85, 2.85],
    ])
      t.add(C(0.17, 0.21, 10.2, W, e, 5.7, n, 8));
    t.add(x(2.6, 8.4, 2.6, Ce, 0, 4.9, -0.5));
    for (let e of [-1, 1]) {
      let n = e * 2.3;
      for (let e = 0; e < 10; e++)
        (t.add(x(1.2, 0.16, 0.34, H, n, 0.62 + e * 0.33, -2.55 + e * 0.34)),
          t.add(x(1.2, 0.16, 0.34, H, n, 3.95 + e * 0.3, 1.1 - e * 0.34)));
    }
    for (let e = 0; e < 7; e++)
      t.add(x(1.2, 0.16, 0.34, H, 0, 6.95 + e * 0.26, -2.3 + e * 0.34));
    for (let e of [3.55, 6.95, 8.75]) t.add(x(6.4, 0.24, 6.4, H, 0, e, 0));
    t.add(x(6.8, 0.14, 6.8, Ke, 0, 9.7, 0));
    for (let [e, n] of [
      [-2.9, -2.9],
      [2.9, -2.9],
      [-2.9, 2.9],
      [2.9, 2.9],
    ])
      t.add(C(0.09, 0.09, 1, W, e, 9.35, n, 6));
    (t.add(x(7.6, 0.16, 7.6, A, 0, 10.3, 0)),
      t.add(L(0, 9.2, 0, 0.9)),
      t.add(x(2.4, 0.34, 7.6, H, 0, 8.72, -7.1)));
    for (let e of [-1, 1]) t.add(x(0.1, 1.05, 7.6, A, e * 1.15, 9.4, -7.1));
    (t.position.set(Math.cos(e) * 66, 0, Math.sin(e) * 66),
      (t.rotation.y = r),
      n.add(t),
      s.push({ x: Math.cos(e) * 66, z: Math.sin(e) * 66, r: 5.2, a: 0.45 }));
  }
  let $e = (e, t) => Math.abs(e) < 18.6 || Math.abs(t) < 21.6,
    et = (e, t) =>
      Qe.some(
        (n) => Math.hypot(e - Math.cos(n) * 66, t - Math.sin(n) * 66) < 9.5,
      ),
    $ = (e, t) => !$e(e, t) && !et(e, t);
  for (let e of [
    Math.PI / 4,
    (Math.PI * 3) / 4,
    (Math.PI * 5) / 4,
    (Math.PI * 7) / 4,
  ]) {
    let t = e - 0.36,
      r = e + 0.36;
    for (let e = 0; e < 10; e++) {
      let i = t + ((e + 0.5) / 10) * (r - t),
        a = x(6.972, 0.85, 0.85, G, Math.cos(i) * 96, 0.42, Math.sin(i) * 96);
      ((a.rotation.y = -i - Math.PI / 2), n.add(a));
    }
  }
  for (let e = 0; e < 36; e++) {
    let t = (e / 36) * k + 0.05,
      r = Math.cos(t) * 58.6,
      i = Math.sin(t) * 58.6;
    $(r, i) &&
      (n.add(C(0.16, 0.2, 0.95, H, r, 0.5, i, 8)),
      n.add(y(0.17, Se, r, 0.98, i, 8)));
  }
  for (let e = 0; e < 12; e++) {
    let t = (e / 12) * k + 0.26,
      r = Math.cos(t) * 63.5,
      i = Math.sin(t) * 63.5;
    $(r, i) &&
      (n.add(me(r, i, -Math.PI / 2 - t, 3)),
      s.push({ x: r, z: i, r: 1.9, a: 0.4 }));
  }
  for (let e = 0; e < 16; e++) {
    let t = (e / 16) * k + 0.1,
      r = Math.cos(t) * 72,
      i = Math.sin(t) * 72;
    $(r, i) &&
      (n.add(te({ x: r, z: i, h: 9.2 })),
      s.push({ x: r, z: i, r: 1.2, a: 0.35 }));
  }
  for (let e = 0; e < 10; e++) {
    let t = (e / 10) * k + 0.44,
      r = Math.cos(t) * 68,
      i = Math.sin(t) * 68;
    $(r, i) &&
      (n.add(ge(r, i, -Math.PI / 2 - t, 3.4)),
      s.push({ x: r, z: i, r: 2, a: 0.35 }));
  }
  for (let e = 0; e < 14; e++) {
    let t = (e / 14) * k + 0.17,
      r = Math.cos(t) * 79,
      i = Math.sin(t) * 79;
    $(r, i) &&
      B(n, r, i, {
        h: 9 + a() * 2.6,
        s: 0.95 + a() * 0.16,
        seed: e + 51,
        blobs: s,
        r: 3.2,
      });
  }
  for (let e = 0; e < 6; e++) {
    let t = (e / 6) * k + 0.36,
      r = Math.cos(t) * 85,
      i = Math.sin(t) * 85;
    $(r, i) && (n.add(_e(r, i, e + 3)), s.push({ x: r, z: i, r: 2.2, a: 0.4 }));
  }
  for (let e of [0.42, 3.62])
    for (let t = 0; t < 4; t++) {
      let r = e + (t - 1.5) * 0.11,
        i = Math.cos(r) * 91,
        a = Math.sin(r) * 91;
      $(i, a) &&
        (n.add(ae({ x: i, z: a, ry: -r - Math.PI / 2, seed: t + 2 })),
        n.add(L(i + Math.cos(r) * 1.4, 2.6, a + Math.sin(r) * 1.4, 0.9)),
        s.push({ x: i, z: a, r: 2.4, a: 0.42 }));
    }
  for (let e = 0; e < 16; e++) {
    let t = (e / 16) * k + 0.31,
      r = Math.cos(t) * 96.5,
      i = Math.sin(t) * 96.5;
    $(r, i) &&
      B(n, r, i, {
        h: 6.4 + a() * 2,
        s: 0.72 + a() * 0.12,
        seed: e + 81,
        blobs: s,
        r: 2.5,
      });
  }
  {
    let t = P(52, 38, {
      base: 10129276,
      joint: 7169365,
      cell: 1.1,
      seed: 23,
      y: 0.045,
      name: `park-plaza`,
    });
    (t.position.set(-152, 0, 118), n.add(t));
    let r = de({ repeat: [3, 2], tint: 6124393, opacity: 0.97 }),
      a = new e(new i(34, 20), r);
    ((a.rotation.x = -Math.PI / 2), a.position.set(-155, 0.06, 118), n.add(a));
    for (let [e, t, r, i] of [
      [0, -10.2, 35, 0.5],
      [0, 10.2, 35, 0.5],
      [-17.2, 0, 0.5, 20.4],
      [17.2, 0, 0.5, 20.4],
    ])
      n.add(x(r, 0.4, i, H, -155 + e, 0.2, 118 + t));
    for (let e = 0; e < 3; e++)
      n.add(x(30, 0.22, 0.5, H, -155, 0.11 - e * 0.06, 129.2 + e * 0.5));
    (B(n, -134, 106, { h: 11, s: 1.1, seed: 71, blobs: s, r: 3.6 }),
      B(n, -174, 130, { h: 9.5, s: 1, seed: 72, blobs: s, r: 3.2 }));
  }
  let tt = I(9414840, { rough: 0.55, metal: 0.12 }),
    nt = I(11058889, { rough: 0.55, metal: 0.1 }),
    rt = I(14542055, { rough: 0.6, metal: 0.08 }),
    it = I(12767704, { rough: 0.6, metal: 0.08 });
  function at(e, t, { w: n = 24, h: r = 70, rot: i = 0, cool: a = !1 } = {}) {
    let o = new u(),
      c = a ? nt : tt,
      l = r - 9.4;
    (o.add(x(n + 5, 2.2, n + 5, U, 0, 1.1, 0)),
      o.add(x(n + 1.8, 3.6, n + 1.8, V, 0, 1.8, 0)),
      o.add(x(n, l, n, c, 0, 3.6 + l / 2, 0)));
    let d = Math.max(6, Math.round(l / 4));
    for (let e = 1; e < d; e++)
      o.add(x(n + 0.4, 0.2, n + 0.4, rt, 0, 3.6 + (l / d) * e, 0));
    for (let e of [-1, 1])
      for (let t of [-1, 1])
        o.add(
          x(
            1.1,
            l + 0.4,
            1.1,
            rt,
            e * (n / 2 - 0.25),
            3.6 + l / 2,
            t * (n / 2 - 0.25),
          ),
        );
    return (
      o.add(x(n + 0.8, 0.5, n + 0.8, rt, 0, 3.6 + l + 0.15, 0)),
      o.add(x(n * 0.9, 2.8, n * 0.9, it, 0, 3.6 + l + 1.4, 0)),
      o.add(x(n * 0.66, 1.6, n * 0.66, rt, 0, 3.6 + l + 3.4, 0)),
      (o.rotation.y = i),
      o.position.set(e, 0, t),
      s.push({ x: e, z: t, r: n * 0.8, a: 0.4 }),
      o
    );
  }
  function ot(e, t, n) {
    let r = at(e, t, { w: 21, h: 70, rot: n, cool: !0 });
    return (
      (r.name = `twin-tower`),
      (r.userData = { height: oe, floors: ce, visibleHeight: 70 }),
      r.add(x(18, 2, 18, it, 0, 68.8, 0)),
      r
    );
  }
  let st = [
    [-56, -150],
    [46, -150],
  ];
  (n.add(ot(-56, -150, 0.08)), n.add(ot(46, -150, -0.06)));
  for (let [e, t, r, i, a] of [
    [-128, -96, 28, 56, 0.3],
    [128, -88, 26, 50, -0.2],
    [-160, -22, 24, 48, 0.12],
    [162, -12, 24, 46, -0.1],
    [-104, -138, 22, 60, 0.5],
    [98, -140, 22, 54, 0.4],
    [-138, 66, 24, 50, 0.2],
    [140, 74, 24, 46, -0.3],
  ])
    Math.hypot(e, t) > 168 || n.add(at(e, t, { w: r, h: i, rot: a }));
  {
    let e = I(10133154, { rough: 0.95, metal: 0 }),
      t = I(9672603, { rough: 0.95, metal: 0 }),
      r = I(15921641, { rough: 0.8, metal: 0 }),
      i = I(14267980, { rough: 0.8, metal: 0 }),
      a = I(14144454, { rough: 0.95, metal: 0 }),
      o = I(7312983, { rough: 0.95, metal: 0 }),
      s = [
        [-150, -30],
        [-30, 30],
        [30, 150],
      ];
    for (let [t, r] of s) {
      let i = r - t,
        o = (t + r) / 2;
      n.add(x(i, 0.1, 30, e, o, 0.05, 0));
      for (let e of [-1, 1]) n.add(x(i, 0.17, 7, a, o, 0.085, e * 18.5));
    }
    for (let [e, r] of s) {
      let i = r - e,
        o = (e + r) / 2;
      n.add(x(26, 0.13, i, t, 0, 0.065, o));
      for (let e of [-1, 1]) n.add(x(7, 0.17, i, a, e * 16.5, 0.085, o));
    }
    for (let [e, t] of [
      [-168, -30],
      [30, 168],
    ])
      n.add(x(t - e, 0.26, 2.4, o, (e + t) / 2, 0.14, 0));
    for (let e = 34; e < 168; e += 9)
      for (let t of [-1, 1])
        for (let i of [5.8, 10.4])
          (n.add(x(4.6, 0.03, 0.34, r, t * e, 0.12, i)),
            n.add(x(4.6, 0.03, 0.34, r, t * e, 0.12, -i)));
    for (let e of [-1, 1])
      (n.add(x(136, 0.03, 0.28, i, e * 98, 0.13, 1.35)),
        n.add(x(136, 0.03, 0.28, i, e * 98, 0.13, -1.35)));
    for (let e = 34; e < 168; e += 9)
      for (let t of [-1, 1])
        for (let i of [4.4, 8.8])
          (n.add(x(0.34, 0.03, 4.6, r, i, 0.14, t * e)),
            n.add(x(0.34, 0.03, 4.6, r, -i, 0.14, t * e)));
    for (let e of [-1, 1]) {
      for (let t = -13; t <= 13.01; t += 2.6)
        n.add(x(5.6, 0.035, 1.25, r, e * 20, 0.145, t));
      for (let t = -11; t <= 11.01; t += 2.6)
        n.add(x(1.25, 0.035, 5.6, r, t, 0.15, e * 20));
      (n.add(x(0.55, 0.035, 12.6, r, e * 24.2, 0.145, 7.2)),
        n.add(x(0.55, 0.035, 12.6, r, e * 24.2, 0.145, -7.2)));
    }
  }
  (we(n, {
    count: 20,
    rMin: 122,
    rMax: 198,
    seed: 5,
    hMin: 10,
    hMax: 38,
    palette: [10134184, 9278875, 10791856, 8686739, 9936805],
    skip: (e, t) =>
      st.some(([n, r]) => Math.hypot(e - n, t - r) < 36) ||
      (Math.abs(e + 152) < 34 && Math.abs(t - 118) < 26),
  }),
    n.add(ye()),
    n.add(fe(330, 330, s, { y: 0.085, opacity: 0.5 })));
  let ct = ie(r, { radiusMeters: 205, y: 0.02 });
  n.add(ct.group);
  let lt = ne(r, { radiusMeters: 205 }).buildings.filter((e) => {
    let t = Math.hypot(e.cx, e.cz),
      n = st.some(([t, n]) => Math.hypot(e.cx - t, e.cz - n) < 40),
      r = Math.abs(e.cx + 152) < 36 && Math.abs(e.cz - 118) < 28;
    return !n && !r && t > 112 && t < 215;
  });
  return (
    n.add(re(lt, { style: `modern`, detail: `near`, heightScale: 1 })),
    (n.userData = {
      name: `交子之环`,
      radius: 205,
      people: 0,
      osmBuildings: lt.length,
      note: `1:1 真数据 · 环桥外径 110m / 内径 90m / 桥面宽 10m / 周长约 300m / 桥下净空 5.5m；4 组 V 形斜柱（8 个落地肢）；环心为交子大道×益州大道十字路口（已删除环心水池/喷泉/环凳）；交子双塔 218m、46 层`,
      focus: {
        x: 0,
        y: 12,
        z: 0,
        radius: 78,
        yaw: 0.32,
        pitch: 0.2,
        dist: 176,
      },
    }),
    n
  );
}
function Te(t) {
  let n = new u();
  n.name = `tiexiang`;
  let r = ue(t, ce),
    i = S(9091),
    a = [],
    o = se[`chengdu:chengdu4-12`],
    s = o.streetW[1],
    l = 6.4,
    d = 0.35,
    p = (s - l) / 2 - d,
    m = s / 2,
    h = 9.6,
    g = 1.35,
    _ = 3.5500000000000003,
    b = [20, 56, 92],
    te = o.woodColumnDia,
    w = I(5660006, { rough: 0.9 }),
    O = I(3877924, { rough: 0.85 }),
    le = I(5849135, { rough: 0.85 }),
    j = [15921386, 15460317, 16118765].map((e) => I(e, { rough: 0.95 })),
    M = I(9146001, { rough: 0.93 }),
    N = I(12172214, { rough: 0.9 }),
    P = I(6448746, { rough: 0.94 }),
    F = I(4869714, { rough: 0.95 }),
    de = I(7632762, { rough: 0.94 }),
    fe = I(5073466, { rough: 1 });
  I(5719863, { rough: 1 });
  let me = I(1322023, { rough: 0.92, metal: 0 });
  me.side = 2;
  let he = I(10328721, { rough: 0.95 }),
    ge = I(9144703, { rough: 0.95 });
  for (let e of [-1, 1])
    for (let [t, r] of [
      [-180, -60],
      [-60, 60],
      [60, 180],
    ])
      n.add(
        x(176.8, 0.12, r - t, he, e * 91.60000000000001, 0.06, (t + r) / 2),
      );
  let R = 3.5500000000000003 + p / 2;
  for (let e of [-1, 1]) {
    for (let [t, r] of [
      [-103, -34],
      [-34, 34],
      [34, 103],
    ])
      n.add(x(p, 0.06, r - t, ge, e * R, 0.1, (t + r) / 2));
    n.add(x(0.52, 0.05, 204, P, e * R, 0.145, 0));
  }
  n.add(x(7.1000000000000005, 0.08, 194, me, 0, 0.06999999999999999, 0));
  for (let e of [-1, 1]) {
    let t = e * 3.375;
    (n.add(x(d, 0.9, 194, de, t, 0.12, 0)),
      n.add(x(0.6, 0.16, 196, N, e * 3.405, 0.5, 0)));
    for (let t = 0; t < 82; t++)
      n.add(x(0.03, 0.8, 0.08, F, e * 3.56, 0.12, -95.8 + t * 1.2));
    for (let t = 0; t < 26; t++)
      n.add(x(0.3, 0.42, 0.3, N, e * 3.35, 0.7, -92 + t * 7.2));
    for (let t = 0; t < 14; t++) {
      let r = -93 + t * 14 + i() * 4,
        a = x(
          0.6 + i() * 0.5,
          0.4 + i() * 0.3,
          0.7 + i() * 0.5,
          P,
          e * (l / 2 - 0.15 - i() * 0.5),
          0.24,
          r,
        );
      ((a.rotation.y = i() * k), n.add(a));
    }
  }
  for (let [e, t] of [
    [-1, -24],
    [1, 58],
    [-1, -70],
  ])
    for (let r = 0; r < 4; r++)
      n.add(
        x(0.42, 0.22, 2.2, N, e * (l / 2 - 0.22 - r * 0.4), 0.32 - r * 0.22, t),
      );
  for (let e = 0; e < 22; e++) {
    let t = e % 2 == 0 ? -1 : 1,
      r = -91 + e * 8.4 + i() * 3,
      a = t * (1 + i() * 1.9),
      o = E(`plaster`, {
        color: e % 3 ? 6126668 : 7178834,
        roughness: 0.9,
        repeat: 1,
      }),
      s = C(0.3 + i() * 0.34, 0.32, 0.04, o, a, 0.16, r, 9);
    ((s.scale.z = 0.82), n.add(s));
  }
  (n.add(ee({ x: 1.1, z: 24, s: 0.9 })),
    n.add(ee({ x: -1.2, z: -42, s: 0.8 })));
  function ve(t, n, r, i) {
    let a = new u();
    S(i * 271 + 3);
    let o = 0.32 + r,
      s = o + 0.22;
    for (let t of [-1, 1]) {
      let i = new e(new f(_, 0.28, 6, 30, Math.PI), N);
      (i.position.set(0, 0.3, t * (n / 2 - 0.14)),
        (i.scale.y = r / _),
        (i.castShadow = !0),
        a.add(i));
    }
    for (let e of [-1, 1])
      a.add(x(1.5, 1.6, n, M, e * 3.4000000000000004, 0.4, 0));
    a.add(x(4.4, 0.32, n, M, 0, o + 0.06, 0));
    for (let e of [-1, 1]) {
      a.add(x(2, 0.3, n, M, e * 3.2, o - 0.12, 0));
      for (let t = 0; t < 5; t++)
        a.add(
          x(0.3, 0.26, n, N, e * (4.35 + t * 0.29), s - 0.32 - t * 0.36, 0),
        );
    }
    for (let e of [-1, 1]) {
      let t = e * (n / 2 - 0.13);
      for (let e of [-4.2, -2.1, 0, 2.1, 4.2])
        a.add(x(0.18, 0.9, 0.18, N, e, o + 0.55, t));
      a.add(x(8.6, 0.16, 0.2, N, 0, o + 1, t));
    }
    for (let e of [-1, 1])
      a.add(x(0.5, 0.4, 0.14, P, 0, o - 0.2, e * (n / 2 - 0.12)));
    if (i % 3 == 0)
      for (let e of [-1, 1])
        a.add(y(0.32, N, e * 4.6, o - 0.1, n / 2 - 0.2, 8));
    return (
      a.add(x(2.4, 0.06, 0.08, P, 0, 0.16999999999999998, 0)),
      a.position.set(0, 0, t),
      (a.name = `stone-bridge`),
      (a.userData = { width: n, rise: r, span: 11 }),
      a
    );
  }
  let xe = [3, 7, 11, 5, 9, 13];
  b.forEach((e, t) => {
    let r = 3.2 + i() * 0.6,
      a = 1.55 + i() * 0.3;
    for (let i of [-1, 1]) n.add(ve(i * e, r, a, xe[t] + +(i > 0)));
  });
  function V({ w: t, depth: n, h: r, seed: i, floors: a }) {
    let o = new u(),
      s = j[i % j.length];
    (o.add(x(t, r, n, s, 0, r / 2, n / 2)),
      A(o, { w: t, d: n, h: r, z: n / 2, colM: P, bandM: N, pilM: O }));
    let c = (n / 2 + g) * 0.5,
      l = 0.22 * c * 0.55,
      d = new e(
        T({
          w: t - 2 * g,
          d: n,
          h: c,
          overhang: g,
          rows: 5,
          cols: Math.max(8, Math.round((t - 2 * g) / 0.32)),
        }),
        w,
      );
    (d.position.set(0, r - l, n / 2),
      (d.castShadow = !0),
      (d.receiveShadow = !0),
      o.add(d),
      o.add(x(t, 0.2, 0.2, O, 0, r - 0.12, -0.1)));
    let f = Math.max(4, Math.round(t / 0.8));
    for (let e = 0; e < f; e++) {
      let n = -t / 2 + 0.35 + (e / (f - 1)) * (t - 0.7),
        i = x(
          0.08,
          0.08,
          1.7000000000000002,
          O,
          n,
          r - 0.06 + 0.37400000000000005,
          -1.35 / 2 - 0.05,
        );
      ((i.rotation.x = 0.46), o.add(i));
    }
    let p = Math.max(3, Math.round(t / 2.6) + 1),
      h = i % 2 ? O : le;
    for (let e = 0; e < p; e++) {
      let n = -t / 2 + 0.32 + (e / (p - 1)) * (t - 0.64);
      (o.add(
        C(
          te / 2,
          te / 2 + 0.02,
          r - 0.35,
          h,
          n,
          (r - 0.35) / 2 + 0.15,
          -0.14,
          8,
        ),
      ),
        o.add(x(0.34, 0.3, 0.34, N, n, 0.15, -0.14)));
    }
    (o.add(x(t - 0.3, 0.16, 0.14, O, 0, r * 0.44, -0.2)),
      o.add(x(t - 0.3, 0.14, 0.14, O, 0, r - 0.5, -0.2)),
      r > 9 && o.add(x(t - 0.3, 0.14, 0.14, O, 0, 3.1, -0.2)),
      o.add(x(2.6, 2.7, 0.1, O, 0, 1.4, -0.02)),
      o.add(x(2.9, 0.14, 0.42, N, 0, 0.07, -0.12)));
    for (let e of [-1, 1]) o.add(x(0.16, 2.9, 0.16, O, e * 1.38, 1.45, -0.02));
    for (let e = 0; e < 3; e++)
      for (let t of [1, 1.75])
        o.add(x(0.09, 0.09, 0.05, N, (e - 1) * 0.55, t, -0.065));
    for (let e of [-1, 1]) {
      let n = z({ w: 1.4, h: 1, cols: 3, rows: 2 });
      (n.position.set(e * (t / 2 - 1.4), 1.95, -0.05), o.add(n));
    }
    let _ = Ce(i % 12, 1.5, 0.42, 0, 3.2, -0.07);
    if ((o.add(_), i % 3 != 1)) {
      let e = x(
        t * 0.8,
        0.06,
        1.1,
        E(`plaster`, { color: 11813679, roughness: 0.92, repeat: 1 }),
        0,
        3.15,
        -0.62,
      );
      ((e.rotation.x = 0.14), o.add(e));
      for (let e of [-1, 1])
        o.add(C(0.04, 0.04, 1.05, O, e * t * 0.36, 3.6, -0.6, 5));
    }
    if (a >= 2)
      for (let e = 0; e < 3; e++)
        (o.add(x(1.5, 1.3, 0.1, O, (e - 1) * (t / 3.4), r - 1.85, -0.03)),
          o.add(x(1.3, 1.1, 0.06, U(), (e - 1) * (t / 3.4), r - 1.85, -0.07)),
          o.add(
            x(1.6, 0.1, 0.16, N, (e - 1) * (t / 3.4), r - 1.85 - 0.62, -0.05),
          ));
    if (a >= 3)
      for (let e = 0; e < 3; e++)
        (o.add(x(1.3, 1.1, 0.1, O, (e - 1) * (t / 3.4), r - 4.1, -0.03)),
          o.add(x(1.1, 0.9, 0.06, U(), (e - 1) * (t / 3.4), r - 4.1, -0.07)),
          o.add(x(1.4, 0.09, 0.14, N, (e - 1) * (t / 3.4), r - 4.63, -0.05)));
    (o.add(L(-1.55, 2.5, -0.55, 0.8)),
      o.add(L(1.55, 2.5, -0.55, 0.8)),
      o.add(x(3, 0.12, 0.6, P, 0, 0.06, -0.3)));
    for (let e of [-1, 1])
      (o.add(
        x(
          0.5,
          0.5,
          0.5,
          E(`stone`, { color: 10128762, roughness: 0.95 }),
          e * (t / 2 - 0.6),
          0.3,
          -0.45,
        ),
      ),
        o.add(y(0.32, fe, e * (t / 2 - 0.6), 0.75, -0.45, 7)));
    return (
      (o.userData = {
        face: `street`,
        width: t,
        depth: n,
        floors: a,
        wallH: r,
        eave: r,
        ridge: r + c - l,
        roofH: c,
        frontX: m,
      }),
      o
    );
  }
  let H = null;
  function U() {
    return (
      H ||
        (H = new v({
          color: 2761504,
          emissive: 16764810,
          emissiveIntensity: 1,
          roughness: 0.6,
        })),
      H
    );
  }
  for (let e of [-1, 1])
    for (let t = 0; t < 25; t++) {
      let r = -100 + 8 * (t + 0.5),
        o = 7.2 + i() * 0.7,
        s = i(),
        c = s < 0.14 ? 1 : s < 0.86 ? 2 : 3,
        l = V({
          w: o,
          depth: h,
          h: c === 1 ? 4.1 : c === 2 ? 7.15 + i() * 0.3 : 10.2 + i() * 0.4,
          seed: t * 2 + +(e > 0),
          floors: c,
        });
      ((l.name = `shop`),
        (l.rotation.y = e > 0 ? Math.PI / 2 : -Math.PI / 2),
        l.position.set(e * m, 0, r),
        n.add(l),
        a.push({ x: e * (m + 2.4), z: r, r: 4.6, a: 0.34 }));
    }
  for (let t of [-1, 1])
    for (let r = 0; r < 7; r++) {
      let o = -84 + r * 26,
        s = 8 + i() * 3,
        c = 9 + i() * 4,
        l = 3.6 + i() * 1.2,
        u = t * (m + h + 1.4 + i() * 3);
      (n.add(x(c, l, s, j[(r + 1) % j.length], u, l / 2, o)),
        n.add(x(c + 0.2, 0.35, s + 0.2, P, u, 0.18, o)));
      let d = (s / 2 + 0.9) * 0.5,
        f = 0.22 * d * 0.55,
        p = new e(
          T({
            w: c - 1.8,
            d: s,
            h: d,
            overhang: 0.9,
            rows: 4,
            cols: Math.max(6, Math.round((c - 1.8) / 0.34)),
          }),
          w,
        );
      (p.position.set(u, l - f, o),
        n.add(p),
        n.add(x(0.2, 2, s + 1, j[(r + 2) % j.length], t * (m + h), 1, o)),
        a.push({ x: u, z: o, r: c * 0.6, a: 0.3 }));
    }
  for (let [e, t] of [
    [1, -72],
    [-1, -32],
    [1, 8],
    [-1, 64],
    [-1, -72],
    [1, -32],
    [-1, 8],
    [1, 64],
  ]) {
    let r = e * (m - 1.2);
    (n.add(_e(r, t + (e > 0 ? 1.7 : -1.7), (Math.abs(t) % 7) + 2)),
      a.push({ x: r, z: t, r: 1.8, a: 0.4 }));
  }
  for (let e = 0; e < 8; e++) {
    let t = -84 + e * 24;
    n.add(
      pe(-m + 0.3, t, m - 0.3, t, { count: 7, y: 6.4, s: 0.62, sag: 0.85 }),
    );
  }
  for (let e = 0; e < 10; e++) {
    let t = e % 2 == 0 ? -1 : 1,
      r = -84 + e * 17 + 3;
    n.add(
      be(
        t * (m - 0.5),
        r,
        t > 0 ? -Math.PI / 2 : Math.PI / 2,
        e % 2 ? 11813679 : 4026218,
      ),
    );
  }
  for (let [e, t] of [
    [1, -78],
    [-1, 22],
  ]) {
    let r = e * 4.9;
    t + 28;
    let i = new u();
    for (let e = 0; e <= 20; e++) {
      let n = t + (e / 20) * 56;
      for (let e of [-0.95, 0.95]) i.add(C(0.08, 0.09, 2.9, O, e, 1.5, n, 7));
      (i.add(x(2.3, 0.13, 0.15, O, 0, 2.85, n)),
        i.add(x(0.15, 0.12, 2.5, O, -0.95, 3.32, n)),
        e % 2 == 0 && i.add(L(-0.95, 2.35, n, 0.5)));
    }
    for (let e of [-1, 1]) {
      let t = x(2.05, 0.13, 56, w, e * 0.98, 3.42, 0);
      ((t.rotation.z = -e * 0.33), i.add(t));
    }
    i.add(x(0.34, 0.16, 56, P, 0, 3.78, 0));
    for (let e of [-1, 1]) i.add(x(0.1, 0.22, 56, O, e * 1.86, 3.06, 0));
    for (let e = 0; e < 18; e++) {
      let n = t + 2 + e * 3.1;
      (i.add(x(0.42, 0.1, 1.5, O, -0.55, 0.85, n)),
        i.add(x(0.4, 0.8, 0.12, O, -0.55, 0.42, n - 0.6)),
        i.add(x(0.4, 0.8, 0.12, O, -0.55, 0.42, n + 0.6)));
    }
    (i.position.set(r, 0, 0), (i.rotation.y = e > 0 ? 0 : Math.PI), n.add(i));
  }
  function W(e, t) {
    let n = new u(),
      r = I(15723489, { rough: 0.9 }),
      i = I(13214298, { rough: 0.5, metal: 0.3 });
    (n.add(C(5.4, 6, 1.2, N, 0, 0.6, 0, 8)),
      n.add(C(4.8, 5.1, 0.7, P, 0, 1.55, 0, 8)));
    let a = 1.9,
      o = 3.9;
    for (let e = 0; e < 7; e++) {
      let t = e === 0 ? 4 : 2.7 - 0.18 * e;
      n.add(C(o * 0.7, o * 0.76, t, r, 0, a + t / 2, 0, 8));
      for (let e = 0; e < 8; e++) {
        let r = (e / 8) * k + Math.PI / 8;
        n.add(
          x(
            0.16,
            t,
            0.16,
            N,
            Math.cos(r) * o * 0.72,
            a + t / 2,
            Math.sin(r) * o * 0.72,
          ),
        );
      }
      n.add(C(o + 0.9, o + 0.42, 0.34, w, 0, a + t + 0.08, 0, 8));
      for (let e = 0; e < 8; e++) {
        let r = (e / 8) * k,
          i = x(
            0.95,
            0.1,
            0.14,
            w,
            Math.cos(r) * (o + 0.62),
            a + t + 0.26,
            Math.sin(r) * (o + 0.62),
          );
        ((i.rotation.y = -r), n.add(i));
      }
      if (e > 0 && e % 2 == 1)
        for (let e of [0, Math.PI / 2, Math.PI, -Math.PI / 2])
          n.add(
            x(
              0.5,
              0.9,
              0.12,
              O,
              Math.cos(e) * o * 0.74,
              a + t * 0.55,
              Math.sin(e) * o * 0.74,
            ),
          );
      ((a += t + 0.42), (o *= 0.9));
    }
    n.add(C(0.55, 0.8, 1.4, i, 0, a + 0.7, 0, 8));
    for (let e = 0; e < 4; e++)
      n.add(
        C(
          0.12 + 0.1 * (3 - e),
          0.12 + 0.1 * (3 - e),
          0.14,
          i,
          0,
          a + 1.5 + e * 0.22,
          0,
          8,
        ),
      );
    return (n.add(y(0.42, i, 0, a + 2.5, 0, 8)), n.position.set(e, 0, t), n);
  }
  n.add(W(15, 132));
  for (let [e, t] of [
    [-6, -4],
    [6, 4],
  ])
    (n.add(x(6, 1.6, 0.3, j[1], 15 + e, 0.8, 132 + t)),
      n.add(D({ x: 15 + e * 1.6, z: 132 + t * 2.2, s: 1.05 })));
  function Se(t, n) {
    let r = new u(),
      i = S(n * 91 + 7);
    for (let e of [-1, 1]) {
      for (let t of [0, 2.4]) {
        let n = e * (m - t);
        (r.add(x(0.62, 7.6, 0.62, O, n, 3.8, 0)),
          r.add(x(1, 0.5, 1, N, n, 0.25, 0)),
          r.add(x(0.9, 0.35, 0.9, P, n, 7.75, 0)));
      }
      (r.add(x(5.6, 0.42, 0.5, O, e * 2.4, 5.6, 0)),
        r.add(x(5, 0.3, 0.4, O, e * 2.6, 4.4, 0)));
    }
    r.add(x(7, 0.5, 0.55, O, 0, 7, 0));
    let a = 1.5,
      o = new e(T({ w: 6, d: 2.6, h: a, overhang: 0.8, rows: 3, cols: 12 }), w);
    (o.position.set(0, 7.6 - 0.22 * a * 0.55, 0),
      r.add(o),
      r.add(Ce(n % 12, 2.6, 0.7, 0, 6.5, -0.36)));
    for (let e of [-1, 1])
      (r.add(L(e * 2.6, 4.6, -0.6, 1)), r.add(L(e * 2.6, 4.6, 0.6, 1)));
    return (r.position.set(0, 0, t), (r.rotation.y = i() * 0.02), r);
  }
  (n.add(Se(104, 3)), n.add(Se(-104, 5)));
  for (let [e, t] of [
    [108, 1],
    [-108, 1],
  ]) {
    (n.add(oe({ x: m - 0.8, z: e - 2.4, ry: -Math.PI / 2, s: 1 })),
      n.add(oe({ x: -(m - 0.8), z: e - 2.4, ry: Math.PI / 2, s: 1 })));
    for (let r = 0; r < 3; r++) {
      let i = (r - 1) * 4.4;
      (n.add(
        ae({ x: i, z: e + 5.5 + (r % 2) * 2.2, ry: t * 0.1, seed: r + 4 }),
      ),
        a.push({ x: i, z: e + 5.5, r: 2.6, a: 0.4 }));
    }
    for (let t = 0; t < 2; t++) n.add(_e((t ? 1 : -1) * 4.8, e + 11.5, t + 7));
    for (let t of [-1, 1])
      B(n, t * (m + 5.5), e + 3, {
        h: 8.5,
        s: 0.95,
        seed: 61 + (t > 0 ? 1 : 2),
        blobs: a,
        r: 3,
      });
  }
  function G(t, n, r) {
    let i = new u(),
      a = S(r * 313 + 7),
      o = I(5981490, { rough: 0.95 });
    i.add(C(0.2, 0.32, 4.2, o, 0, 2.1, 0, 7));
    for (let e = 0; e < 3; e++) {
      let e = a() * k,
        t = C(0.08, 0.14, 2.2, o, Math.cos(e) * 0.5, 4.4, Math.sin(e) * 0.5, 5);
      ((t.rotation.z = (a() - 0.5) * 0.7), i.add(t));
    }
    let s = I(r % 2 ? 9086300 : 8099666, { rough: 0.9 });
    for (let e = 0; e < 5; e++) {
      let t = (e / 5) * k,
        n = y(
          1.5 + a() * 0.5,
          s,
          Math.cos(t) * 1.5,
          5.6 + (e % 2) * 0.5,
          Math.sin(t) * 1.5,
          8,
        );
      ((n.scale.y = 0.55), i.add(n));
    }
    for (let t = 0; t < 7; t++) {
      let n = (t / 7) * k,
        r = 1.5 + a() * 1.3,
        o = new e(new c(0.3, 3.4 + a() * 1.4, 5), I(8888922, { rough: 0.9 }));
      (o.position.set(Math.cos(n) * r, 3.1, Math.sin(n) * r),
        (o.scale.y = 0.9),
        i.add(o));
    }
    return (
      i.position.set(t, 0, n),
      (i.rotation.y = a() * k),
      i.scale.setScalar(0.84),
      i
    );
  }
  for (let e of [-88, -36, 36, 88])
    for (let t of [-1, 1]) {
      let r = t * 4.15;
      (n.add(G(r, e, Math.abs(e) + (t > 0 ? 3 : 1))),
        a.push({ x: r, z: e, r: 3, a: 0.42 }));
    }
  (we(n, {
    count: 18,
    rMin: 106,
    rMax: 172,
    seed: 9,
    hMin: 8,
    hMax: 24,
    palette: [10134184, 9278875, 10791856, 8686739, 9936805],
    skip: (e, t) => Math.abs(e) < 46 && Math.abs(t) < 126,
  }),
    n.add(ye()));
  let Te = ie(r, { radiusMeters: 205, y: 0.02 }),
    K = new Set([`roads:asphalt`, `roads:stone`, `roads:dash`, `waters`]);
  (Te.group.traverse((e) => {
    K.has(e.name) && (e.visible = !1);
  }),
    n.add(Te.group));
  let Ee = ne(r, { radiusMeters: 205 }).buildings.filter((e) => {
    let t = Math.hypot(e.cx, e.cz);
    return !(Math.abs(e.cx) < 46 && Math.abs(e.cz) < 132) && t > 52 && t < 205;
  });
  return (
    n.add(re(Ee, { style: `hui`, detail: `far`, heightScale: 0.85 })),
    (n.userData = {
      name: `铁像寺水街`,
      radius: 205,
      people: 0,
      osmBuildings: Ee.length,
      note: `1:1 真数据 · 街宽 12m（铺面间 10–12m）/ 铺面 1–3 层（2 层为主，檐口 7.1–7.5m）/ 双坡青瓦 1:2（26.5°）深出檐 1.35m / 穿斗柱径 0.25m / 跨河石桥 12 座 / 可见水面 6.4m`,
      focus: { x: 0, y: 7, z: 0, radius: 52, yaw: 0.38, pitch: 0.28, dist: 58 },
    }),
    n
  );
}
export { G as buildJiaoxi, Te as buildTiexiang };

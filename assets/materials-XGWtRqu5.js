import {
  I as e,
  J as t,
  O as n,
  U as r,
  X as i,
  b as a,
  f as o,
  i as s,
  k as c,
  lt as l,
  p as u,
  tt as d,
  u as f,
  x as p,
  y as m,
  z as h,
} from "./three-vendor-DY0bgGWj.js";
function g(e) {
  return function () {
    ((e |= 0), (e = (e + 1831565813) | 0));
    let t = Math.imul(e ^ (e >>> 15), 1 | e);
    return (
      (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
function _(t, n, r, i, a = 0, o = 0, s = 0) {
  let c = new e(new f(t, n, r), i);
  return (
    c.position.set(a, o, s),
    (c.castShadow = !0),
    (c.receiveShadow = !0),
    c
  );
}
function v(e, t, n) {
  let r = (e | 0) * 374761393 + (t | 0) * 668265263 + (n | 0) * 1442695040;
  return (
    (r = Math.imul(r ^ (r >>> 13), 1274126177)),
    (r ^= r >>> 16),
    (r >>> 0) / 4294967296
  );
}
var y = (e) => e * e * (3 - 2 * e);
function b(e, t, n, r) {
  let i = Math.floor(e),
    a = Math.floor(t),
    o = e - i,
    s = t - a,
    c = y(o),
    l = y(s),
    u = (e) => ((e % n) + n) % n,
    d = v(u(i), u(a), r),
    f = v(u(i + 1), u(a), r),
    p = v(u(i), u(a + 1), r),
    m = v(u(i + 1), u(a + 1), r),
    h = d + (f - d) * c;
  return h + (p + (m - p) * c - h) * l;
}
function x(e, t, n, r, i) {
  let a = 1,
    o = 1,
    s = 0,
    c = 0;
  for (let l = 0; l < r; l++)
    ((s += a * b(e * o, t * o, n * o, i + l * 101)),
      (c += a),
      (a *= 0.5),
      (o *= 2));
  return s / c;
}
function S(e, t, n, r) {
  let i = Math.PI * 2;
  switch (e) {
    case `brick`: {
      let e = Math.floor(n * 6),
        i = (e % 2) * 0.5,
        a = t * 3 + i,
        o = a - Math.floor(a),
        s = n * 6 - e,
        c = 0;
      (o < 0.06 || o > 0.94 || s < 0.14 || s > 0.86) && (c = -0.7);
      let l = (x(t * 24, n * 24, 24, 3, r) - 0.5) * 0.5,
        u = (x(t * 8, n * 8, 8, 2, r + 7) - 0.5) * 0.25;
      return c + l + u;
    }
    case `tile`: {
      let e = Math.sin(t * 7 * i) * 0.5,
        a = (1 - ((n * 5) % 1)) ** 2 * 0.35,
        o = (x(t * 30, n * 30, 30, 2, r) - 0.5) * 0.12;
      return e + a + o;
    }
    case `wood`: {
      let e = x(t * 4, n * 1.2, 4, 3, r) * 1.4,
        a = Math.sin(t * 22 * i * 0.12 + e * 3),
        o = 0;
      for (let [e, r, a] of [
        [0.32, 0.28, 0.06],
        [0.68, 0.62, 0.05],
        [0.5, 0.85, 0.045],
      ]) {
        let s = t - e,
          c = (n - r) * 1.3,
          l = Math.sqrt(s * s + c * c);
        l < a * 3 &&
          (o += Math.cos((l / a) * i) * Math.exp(-(l / a) * 2) * 0.5);
      }
      return a * 0.18 + o + (x(t * 18, n * 18, 18, 2, r + 3) - 0.5) * 0.08;
    }
    case `stone`: {
      let e = (x(t * 6 + 0.3, n * 6, 6, 2, r) - 0.5) * 0.6,
        a = (x(t * 6, n * 6 + 0.7, 6, 2, r + 9) - 0.5) * 0.6,
        o = (t * 4 + e) % 1,
        s = (n * 4 + a) % 1,
        c = Math.min(o, 1 - o, s, 1 - s) < 0.03 ? -0.5 : 0,
        l =
          Math.sin(
            (t * 60 + n * 60) * i * 0.05 + x(t * 20, n * 20, 20, 2, r) * 6,
          ) * 0.08,
        u = (x(t * 40, n * 40, 40, 3, r + 1) - 0.5) * 0.22;
      return c + l + u;
    }
    case `plaster`:
      return (
        (x(t * 60, n * 60, 60, 3, r) - 0.5) * 0.35 +
        (x(t * 160, n * 160, 160, 2, r + 5) - 0.5) * 0.18
      );
    case `water`: {
      let e = Math.sin((t * 4 + n * 3) * i + 0.6) * 0.055,
        a = Math.sin((t * 7 - n * 5) * i + 1.7) * 0.038,
        o = Math.sin((t * 9 + n * 8) * i + 4.2) * 0.026,
        s = Math.sin((t * 14 - n * 11) * i + 2.4) * 0.018,
        c =
          (x(t * 22, n * 22, 22, 3, r) - 0.5) * 0.19 +
          (x(t * 54, n * 54, 54, 2, r + 3) - 0.5) * 0.08;
      return e + a + o + s + c;
    }
    default:
      return (x(t * 30, n * 30, 30, 3, r) - 0.5) * 0.3;
  }
}
function C(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
function w(e, t, n) {
  let r = C(e),
    i = new Uint8ClampedArray(t * t * 4),
    a = new Float32Array(t * t);
  for (let i = 0; i < t; i++)
    for (let o = 0; o < t; o++) a[i * t + o] = S(e, o / t, i / t, r) * n;
  let o = (e, n) => a[((n + t) % t) * t + ((e + t) % t)],
    s = 2.2;
  for (let e = 0; e < t; e++)
    for (let n = 0; n < t; n++) {
      let r =
          o(n + 1, e - 1) +
          2 * o(n + 1, e) +
          o(n + 1, e + 1) -
          (o(n - 1, e - 1) + 2 * o(n - 1, e) + o(n - 1, e + 1)),
        a =
          o(n - 1, e + 1) +
          2 * o(n, e + 1) +
          o(n + 1, e + 1) -
          (o(n - 1, e - 1) + 2 * o(n, e - 1) + o(n + 1, e - 1)),
        c = -r * s,
        l = -a * s,
        u = 1 / Math.hypot(c, l, 1),
        d = (e * t + n) * 4;
      ((i[d] = Math.round((c * u * 0.5 + 0.5) * 255)),
        (i[d + 1] = Math.round((l * u * 0.5 + 0.5) * 255)),
        (i[d + 2] = Math.round((1 * u * 0.5 + 0.5) * 255)),
        (i[d + 3] = 255));
    }
  return i;
}
var T = new Map();
function E(e, { size: n = 512, scale: r = 1 } = {}) {
  let i = `n:${e}:${n}:${r}`;
  if (T.has(i)) return T.get(i);
  let a = w(e, n, r),
    o = document.createElement(`canvas`);
  ((o.width = n), (o.height = n));
  let s = o.getContext(`2d`),
    c = s.createImageData(n, n);
  (c.data.set(a), s.putImageData(c, 0, 0));
  let l = new u(o);
  return (
    (l.wrapS = l.wrapT = t),
    (l.colorSpace = ``),
    (l.anisotropy = 4),
    (l.needsUpdate = !0),
    (l.userData = { kind: e, size: n, scale: r }),
    (l._normalData = a),
    T.set(i, l),
    l
  );
}
var D = {
    brick: { color: 9080710, nsFactor: 1.4 },
    tile: { color: 7039587, nsFactor: 1.5 },
    wood: { color: 10250818, nsFactor: 1.1 },
    stone: { color: 13482138, nsFactor: 1.2 },
    plaster: { color: 15786700, nsFactor: 0.5 },
    water: { color: 7313320, nsFactor: 0.8 },
  },
  O = new Map(),
  k = {
    brick: `brick`,
    tile: `roof`,
    wood: `wood`,
    stone: `stone`,
    plaster: `wall`,
    water: `water`,
  };
function A(
  e,
  {
    color: n,
    roughness: r = 0.85,
    metalness: i = 0,
    repeat: a = 1,
    normalScale: o = 0.6,
    transparent: s = !1,
    opacity: c = 1,
  } = {},
) {
  let u = D[e] || D.plaster,
    d = n ?? u.color,
    f = o * u.nsFactor,
    p = `m:${e}:${d}:${r}:${i}:${a}:${f}:${s}:${c}`;
  if (O.has(p)) return O.get(p);
  let m = E(e, { size: 256, scale: 1 }).clone();
  ((m.wrapS = m.wrapT = t),
    m.repeat.set(a, a),
    (m.anisotropy = 4),
    (m.needsUpdate = !0));
  let g = new h({
    color: d,
    roughness: r,
    metalness: i,
    normalMap: m,
    normalScale: new l(f, f),
    transparent: s,
    opacity: c,
  });
  return (
    (g.userData.paletteRole = k[e] || null),
    (g.userData.setAniso = (e = 8) => {
      ((m.anisotropy = Math.max(1, e | 0)), (m.needsUpdate = !0));
    }),
    (g.userData.kind = e),
    O.set(p, g),
    g
  );
}
function j(e, t, n, r, i = 0, a = 0, o = 0) {
  return (
    i && e.rotateX(i),
    a && e.rotateY(a),
    o && e.rotateZ(o),
    e.translate(t, n, r),
    e
  );
}
function M({
  w: e,
  d: t,
  h: r,
  overhang: i = 1.2,
  rows: a = null,
  cols: c = null,
  curve: l = 0.22,
} = {}) {
  let u = e + i * 2,
    d = t / 2 + i,
    m = Math.min(120, Math.max(2, a ?? Math.ceil(t / 0.35))),
    h = Math.min(60, Math.max(2, c ?? Math.ceil(e / 0.32))) * 2,
    g = [],
    _ = l * r * 0.55,
    v = (e) => {
      let t = [],
        i = [],
        a = [],
        s = h + 1;
      for (let n = 0; n <= m; n++) {
        let a = n / m;
        for (let n = 0; n <= h; n++) {
          let o = n / h,
            s = (o - 0.5) * u,
            c = e * a * d,
            f = r * (1 - a);
          ((f += -l * r * 0.16 * Math.sin(Math.PI * a)),
            (f += l * r * 0.55 * a ** 5));
          let p = 0.06 * Math.cos(n * Math.PI);
          ((f += p), t.push(s, f, c), i.push(o, a));
        }
      }
      for (let t = 0; t < m; t++)
        for (let n = 0; n < h; n++) {
          let r = t * s + n,
            i = r + 1,
            o = r + s,
            c = o + 1;
          e > 0 ? a.push(r, o, i, i, o, c) : a.push(r, i, o, i, c, o);
        }
      let c = new o();
      return (
        c.setAttribute(`position`, new n(t, 3)),
        c.setAttribute(`uv`, new n(i, 2)),
        c.setIndex(a),
        c.computeVertexNormals(),
        c
      );
    };
  (g.push(v(1)), g.push(v(-1)));
  for (let e of [1, -1])
    for (let t = 0; t <= h; t += 2) {
      let n = (t / h - 0.5) * u,
        r = new p(0.085, 0.085, 0.14, 6);
      (j(r, n, _ - 0.02, e * (d + 0.05), Math.PI / 2), g.push(r));
    }
  let y = Math.max(0.12, r * 0.12);
  g.push(j(new f(u + 0.2, y, 0.42), 0, r + y * 0.4, 0));
  for (let e of [1, -1]) {
    let t = Math.hypot(d, r - _),
      n = Math.atan2(r - _, d);
    for (let i of [-1, 1]) {
      let a = new f(0.16, 0.16, t);
      (j(a, (u / 2) * i, (r + _) / 2, (d / 2) * e, e * n, 0, 0), g.push(a));
    }
  }
  let b = s(g, !1);
  return (
    g.forEach((e) => {
      e !== b && e.dispose();
    }),
    b.computeVertexNormals(),
    b
  );
}
function N({
  w: t = 1.6,
  h: n = 1.8,
  cols: i = 4,
  rows: a = 3,
  depth: o = 0.06,
} = {}) {
  let s = new c(),
    l = A(`wood`, { color: 8014636, roughness: 0.8 }),
    u = 0.09;
  (s.add(_(t, u, o, l, 0, n / 2 - u / 2, 0)),
    s.add(_(t, u, o, l, 0, -n / 2 + u / 2, 0)),
    s.add(_(u, n, o, l, -t / 2 + u / 2, 0, 0)),
    s.add(_(u, n, o, l, t / 2 - u / 2, 0, 0)));
  let d = new h({
      color: 2761504,
      emissive: 16764810,
      emissiveIntensity: 1.2,
      roughness: 0.6,
      side: 2,
    }),
    f = new e(new r(t - u * 2, n - u * 2), d);
  ((f.position.z = -o * 0.4), s.add(f));
  let p = t - u * 2,
    m = n - u * 2,
    g = Math.max(2, i + 3),
    v = Math.max(2, a + 1),
    y = 0.05;
  for (let e = 0; e < g; e++) {
    let t = -p / 2 + (e / (g - 1)) * p;
    s.add(_(y, m, o * 0.9, l, t, 0, 0));
  }
  for (let e = 0; e < v; e++) {
    let t = -m / 2 + (e / (v - 1)) * m;
    s.add(_(p, y, o * 0.9, l, 0, t, 0));
  }
  return s;
}
function P({ width: e = 3.2, tiers: t = 2, mat: n } = {}) {
  let r = new c(),
    i = n || A(`wood`, { color: 4025178, roughness: 0.8 }),
    a = A(`wood`, { color: 10242612, roughness: 0.8 });
  r.add(_(e * 1.02, 0.26, 0.5, i, 0, 0.13, 0));
  let o = Math.max(2, Math.round(e / 1.1)),
    s = e / o;
  for (let n = 0; n < o; n++) {
    let o = -e / 2 + s * (n + 0.5);
    if (
      (r.add(_(0.44, 0.26, 0.44, i, o, 0.26, 0.06)),
      r.add(_(s * 0.92, 0.2, 0.3, i, o, 0.5, 0.2)),
      r.add(_(0.2, 0.22, 0.3, a, o - s * 0.42, 0.62, 0.2)),
      r.add(_(0.2, 0.22, 0.3, a, o + s * 0.42, 0.62, 0.2)),
      t > 1)
    ) {
      (r.add(_(0.34, 0.2, 0.34, i, o, 0.72, 0.28)),
        r.add(_(s * 0.7, 0.18, 0.28, i, o, 0.9, 0.36)));
      let e = _(0.18, 0.18, 0.9, a, o, 0.86, 0.62);
      ((e.rotation.x = -0.42),
        r.add(e),
        r.add(_(0.24, 0.18, 0.26, a, o, 1, 0.86)));
    }
  }
  return (r.add(_(e * 1.02, 0.24, 0.62, i, 0, t > 1 ? 1.14 : 0.76, 0.3)), r);
}
function F({ len: t = 10, h: n = 1, posts: r = null, mat: i } = {}) {
  let o = new c(),
    s = i || A(`stone`),
    l = r == null ? Math.max(2, Math.round(t / 1.1) + 1) : Math.max(2, r),
    u = t / (l - 1);
  for (let r = 0; r < l; r++) {
    let i = -t / 2 + r * u;
    o.add(_(0.18, n, 0.18, s, i, n / 2, 0));
    let c = new e(new d(0.09, 10, 8), s);
    (c.position.set(i, n + 0.09, 0), (c.castShadow = !0));
    let l = new e(new a(0.07, 0.16, 8), s);
    (l.position.set(i, n + 0.22, 0), (l.castShadow = !0), o.add(c), o.add(l));
  }
  o.add(_(t, 0.12, 0.2, s, 0, n - 0.04, 0));
  let f = n * 0.55;
  for (let e = 0; e < l - 1; e++) {
    let r = -t / 2 + (e + 0.5) * u;
    o.add(_(u * 0.86, f, 0.08, s, r, n * 0.5, 0));
  }
  return o;
}
function I({
  w: e = 8,
  steps: t = 9,
  rise: n = 0.16,
  tread: r = 0.34,
  mat: i,
} = {}) {
  let a = new c(),
    o = i || A(`stone`),
    s = g(12345);
  for (let i = 0; i < t; i++) {
    let t = (s() - 0.5) * 0.0016,
      c = (i + 1) * n + t,
      l = _(e, c, r, o, 0, c / 2, i * r + r / 2);
    ((l.rotation.x = (s() - 0.5) * 0.012), a.add(l));
  }
  let l = t * n,
    u = t * r,
    d = Math.hypot(l, u),
    f = Math.atan2(l, u);
  for (let t of [-1, 1]) {
    let n = _(0.35, 0.16, d + 0.3, o, t * (e / 2 + 0.17), l / 2 + 0.05, u / 2);
    ((n.rotation.x = -f), a.add(n));
  }
  return a;
}
function L({ len: e, h: t = 0.5, mat: n } = {}) {
  let r = new c(),
    i = n || A(`tile`);
  r.add(_(e, t * 0.5, 0.5, i, 0, t * 0.25, 0));
  let a = Math.max(2, Math.round(e / 0.5));
  for (let n = 0; n < a; n++) {
    let o = -e / 2 + (n + 0.5) * (e / a);
    r.add(_((e / a) * 0.8, t * 0.28, 0.62, i, o, t * 0.62, 0));
  }
  r.add(_(e, 0.08, 0.3, i, 0, t * 0.82, 0));
  for (let n of [-1, 1]) {
    let a = n * (e / 2 - 0.1);
    r.add(_(0.4, t * 0.9, 0.4, i, a, t * 0.55, 0));
    let o = _(0.3, 0.3, 0.3, i, a, t * 1, 0.12);
    ((o.rotation.z = n * 0.6), r.add(o));
  }
  return r;
}
function R({
  text: t,
  w: n = 3,
  h: r = 1.1,
  bg: a = 2760984,
  fg: o = 14201962,
} = {}) {
  let s = Math.round((512 * r) / n),
    c = document.createElement(`canvas`);
  ((c.width = 512), (c.height = s));
  let l = c.getContext(`2d`),
    d = `#` + new m(a).getHexString(),
    p = `#` + new m(o).getHexString();
  ((l.fillStyle = d), l.fillRect(0, 0, 512, s));
  let g = Math.max(4, s * 0.03);
  ((l.strokeStyle = p),
    (l.lineWidth = g),
    l.strokeRect(g, g, 512 - g * 2, s - g * 2));
  let _ = Math.floor(s * 0.6),
    v = (e) => `bold ${e}px "Noto Serif SC", "Songti SC", serif`;
  for (l.font = v(_); l.measureText(t).width > 460.8 && _ > 10;)
    ((_ -= 4), (l.font = v(_)));
  ((l.fillStyle = p),
    (l.textAlign = `center`),
    (l.textBaseline = `middle`),
    l.fillText(t, 256, s / 2));
  let y = new u(c);
  ((y.colorSpace = i), (y.anisotropy = 4));
  let b = new h({ map: y, roughness: 0.6, metalness: 0.1 }),
    x = new h({ color: a, roughness: 0.7, metalness: 0.1 }),
    S = Math.min(0.14, n * 0.06),
    C = new f(n, r, S),
    w = new e(C, [x, x, x, x, b, b]);
  return ((w.castShadow = !0), (w.receiveShadow = !0), w);
}
export {
  R as a,
  L as c,
  E as i,
  M as l,
  N as n,
  F as o,
  A as r,
  I as s,
  P as t,
};

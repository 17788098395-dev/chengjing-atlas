import {
  I as e,
  J as t,
  O as n,
  X as r,
  at as i,
  d as a,
  f as o,
  it as s,
  k as c,
  lt as l,
  p as u,
  rt as d,
  t as f,
  u as p,
  ut as m,
  y as h,
  z as g,
} from "./three-vendor-DY0bgGWj.js";
var _ = (e, t, n) => Math.min(n, Math.max(t, e)),
  v = (e, t, n) => {
    let r = _((e - t) / (n - t), 0, 1);
    return r * r * (3 - 2 * r);
  },
  y = 9.2,
  b = 1.6,
  x = [
    { w: 46, d: 32, h: 0.62 },
    { w: 40, d: 27, h: 0.62 },
    { w: 34, d: 22, h: 0.62 },
  ],
  S = 1.86,
  C = 10984580;
function ee(e) {
  let t = document.createElement(`canvas`);
  t.width = t.height = 512;
  let n = t.getContext(`2d`, { willReadFrequently: !0 });
  if (!n) return null;
  n.drawImage(e, 0, 0, 512, 512);
  let i = n.getImageData(0, 0, 512, 512),
    a = i.data,
    o = new Float32Array(1024);
  for (let e = 0; e < 32; e++)
    for (let t = 0; t < 32; t++) {
      let n = Math.floor((t * 512) / 32),
        r = Math.floor(((t + 1) * 512) / 32),
        i = Math.floor((e * 512) / 32),
        s = Math.floor(((e + 1) * 512) / 32),
        c = 0,
        l = 0;
      for (let e = i; e < s; e += 2)
        for (let t = n; t < r; t += 2) {
          let n = (e * 512 + t) * 4;
          ((c += 0.299 * a[n] + 0.587 * a[n + 1] + 0.114 * a[n + 2]), l++);
        }
      o[e * 32 + t] = c / Math.max(1, l);
    }
  let s = 0.06,
    c = (e, t) => {
      let n = _(e, 0, 31),
        r = _(t, 0, 31),
        i = Math.floor(n),
        a = Math.floor(r),
        s = Math.min(31, i + 1),
        c = Math.min(31, a + 1),
        l = n - i,
        u = r - a,
        d = o[a * 32 + i],
        f = o[a * 32 + s],
        p = o[c * 32 + i],
        m = o[c * 32 + s];
      return (d * (1 - l) + f * l) * (1 - u) + (p * (1 - l) + m * l) * u;
    };
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 512; t++) {
      let n = (e * 512 + t) * 4,
        r = t / 511,
        i = e / 511,
        o = v(r, 0, s) * v(1 - r, 0, s) * v(i, 0, s) * v(1 - i, 0, s),
        l = c(r * 31, i * 31),
        u = (190 / Math.max(12, l)) * o + 1 * (1 - o);
      ((a[n] = _(a[n] * u, 0, 255)),
        (a[n + 1] = _(a[n + 1] * u, 0, 255)),
        (a[n + 2] = _(a[n + 2] * u, 0, 255)),
        (a[n + 3] = 255));
    }
  n.putImageData(i, 0, 0);
  let l = new u(t);
  return ((l.colorSpace = r), (l.anisotropy = 8), l);
}
var w = null;
function T() {
  if (w !== null) return w;
  if (typeof document > `u`) return ((w = !1), null);
  let e = new i(),
    t = e.load(`/tex/mao-head-wrap.jpg`, (e) => {
      let t = ee(e.image);
      t && w && ((w.map = t), w.onAlbedo && w.onAlbedo(t));
    });
  ((t.colorSpace = r), (t.anisotropy = 8));
  let n = e.load(`/tex/mao-head-normal.jpg`);
  return (
    e.load(`/tex/mao-head-depth.jpg`),
    (n.anisotropy = 8),
    (w = { map: t, normalMap: n }),
    w
  );
}
var E = null;
function D() {
  if (E) return E;
  let e = (e) => new i().load(`/` + e),
    n = e(`tex/mao-granite-fine.jpg?v=8`),
    a = e(`tex/mao-granite-fine-normal.jpg?v=8`),
    o = e(`tex/mao-granite-fine-rough.jpg?v=8`);
  for (let e of [n, a, o]) ((e.wrapS = e.wrapT = t), (e.anisotropy = 8));
  return (
    (n.colorSpace = r),
    (E = { map: n, normalMap: a, roughnessMap: o }),
    E
  );
}
var O = null;
function k() {
  let e = (e) => new i().load(`/` + e),
    n = e(`tex/mao-granite.jpg`),
    a = e(`tex/mao-granite-normal.jpg`);
  return (
    (n.wrapS = n.wrapT = t),
    (a.wrapS = a.wrapT = t),
    (n.colorSpace = r),
    (n.anisotropy = 8),
    (a.anisotropy = 8),
    (O = { map: n, normalMap: a }),
    O
  );
}
var A = null;
function j() {
  let e = (e) => new i().load(`/` + e),
    n = e(`tex/mao-granite-block.jpg?v=1`),
    a = e(`tex/mao-granite-block-normal.jpg?v=1`);
  return (
    (n.wrapS = n.wrapT = t),
    (a.wrapS = a.wrapT = t),
    (n.colorSpace = r),
    (n.anisotropy = 8),
    (a.anisotropy = 8),
    (A = { map: n, normalMap: a }),
    A
  );
}
var M = null;
function N() {
  if (M !== null) return M;
  if (typeof window < `u`) {
    if (window.__maoStoneBlocks === !1) return ((M = !1), M);
    let e = new URLSearchParams(location.search).get(`blocks`);
    if (e === `0` || e === `off`) return ((M = !1), M);
  }
  return ((M = !0), M);
}
function P(e, t = 3.6, n = 3) {
  let r = e.attributes.position,
    i = e.attributes.normal,
    a = e.attributes.uv;
  if (r && i && a) {
    for (let e = 0; e < r.count; e++) {
      let o = Math.abs(i.getX(e)),
        s = Math.abs(i.getY(e)),
        c = Math.abs(i.getZ(e)),
        l = r.getX(e),
        u = r.getY(e),
        d = r.getZ(e),
        f,
        p;
      (c >= o && c >= s
        ? ((f = l), (p = u))
        : s >= o && s >= c
          ? ((f = l), (p = d))
          : ((f = d), (p = u)),
        a.setXY(e, f / t, p / n));
    }
    a.needsUpdate = !0;
  }
}
function F(
  e,
  {
    rough: t = 0.95,
    textured: n = !1,
    bumpScale: r = 1,
    rock: i = !1,
    fine: a = !1,
    blocks: o = !1,
  } = {},
) {
  let s = new g({ color: e, roughness: t, metalness: 0 });
  if (a) {
    let t = D();
    ((s.map = t.map),
      (s.normalMap = t.normalMap),
      (s.roughnessMap = t.roughnessMap),
      (s.normalScale = new l(5.2, 5.2)),
      (s.bumpMap = t.roughnessMap),
      (s.bumpScale = 0.26),
      (s.roughness = 0.96),
      (s.color = new h(e).multiply(new h().setRGB(1.22, 1.17, 1.08))),
      (s.envMapIntensity = 0.6),
      (s.emissive = new h(9071176)),
      (s.emissiveMap = t.map),
      (s.emissiveIntensity = 0.5));
  }
  if (
    (i &&
      (O || k(),
      (s.map = O.map),
      (s.normalMap = O.normalMap),
      (s.normalScale = new l(0.9, 0.9)),
      (s.color = new h(16777215))),
    o)
  ) {
    A || j();
    let t = D();
    ((s.map = A.map),
      (s.normalMap = A.normalMap),
      (s.normalScale = new l(1.25, 1.25)),
      t &&
        ((s.roughnessMap = t.roughnessMap),
        (s.bumpMap = t.roughnessMap),
        (s.bumpScale = 0.18)),
      (s.roughness = 0.92),
      (s.color = new h(e).multiply(new h().setRGB(1.1, 0.985, 0.9))));
  }
  if (n) {
    let e = T();
    e &&
      ((s.map = e.map),
      (s.normalMap = e.normalMap),
      (s.normalScale = new l(r, r)),
      typeof e.onAlbedo != `function` &&
        (e.onAlbedo = (e) => {
          ((s.map = e), (s.needsUpdate = !0));
        }),
      e.depthMap &&
        ((s.displacementMap = e.depthMap),
        (s.displacementScale = b),
        (s.displacementBias = -0.8)),
      (s.color = new h(16777215)));
  }
  return s;
}
var I = (t, n, r, i) => {
  let a = new e(n, r);
  return (
    i && (a.name = i),
    (a.castShadow = !0),
    (a.receiveShadow = !0),
    t.add(a),
    a
  );
};
function L(
  e,
  { seg: t = 96, capTop: n = !0, capBottom: r = !0, uv: i = `none` } = {},
) {
  let s = t + 1,
    c = [],
    l = [],
    u = [];
  for (let n of e) {
    let e = (n.zB - n.zF) / 2,
      r = (n.zB + n.zF) / 2,
      a = n.cx || 0,
      o = n.p ?? 3;
    for (let s = 0; s <= t; s++) {
      let l = (s / t) * Math.PI * 2,
        d = Math.cos(l),
        f = Math.sin(l),
        p = n.hw * Math.sign(d) * Math.abs(d) ** (2 / o),
        m = e * Math.sign(f) * Math.abs(f) ** (2 / o);
      if ((c.push(p + a, n.y, m + r), i === `cyl`)) {
        let e = Math.atan2(p, -m);
        u.push(0.5 + e / (Math.PI * 2), (n.y - 19.2) / 12.8);
      } else
        i === `planar`
          ? u.push(0.5 + p / (y * 1.36), (n.y - 19.2) / 12.8)
          : u.push(0.5, 0.5);
    }
  }
  for (let n = 0; n < e.length - 1; n++)
    for (let e = 0; e < t; e++) {
      let t = n * s + e,
        r = t + 1,
        i = t + s,
        a = i + 1;
      l.push(t, i, r, r, i, a);
    }
  let d = (n, r) => {
    let i = c.length / 3;
    (c.push(n.cx || 0, n.y, (n.zF + n.zB) / 2),
      u.push(0.5, (n.y - 19.2) / 12.8));
    let a = n === e[0] ? 0 : (e.length - 1) * s;
    for (let e = 0; e < t; e++)
      r ? l.push(i, a + e + 1, a + e) : l.push(i, a + e, a + e + 1);
  };
  (r && d(e[0], !0), n && d(e[e.length - 1], !1));
  let f = new o();
  return (
    f.setAttribute(`position`, new a(new Float32Array(c), 3)),
    f.setIndex(l),
    f.setAttribute(`uv`, new a(new Float32Array(u), 2)),
    f
  );
}
function R(t) {
  let n = N(),
    r = [13219997, 14009513, 14799544].map((e) =>
      F(e, { rough: 0.94, blocks: n }),
    ),
    i = F(15721163, { rough: 0.9, blocks: n }),
    a = 0;
  for (let [o, s] of x.entries()) {
    let c = new p(s.w, s.h, s.d, 8, 1, 4);
    (n && P(c),
      I(t, c, r[o], `mao-plat`).position.set(0, a + s.h / 2, 0),
      (a += s.h));
    let l = new p(s.w + 0.18, 0.07, s.d + 0.18);
    (n && P(l), I(t, l, i, `mao-plat-cap`).position.set(0, a - 0.035, 0));
    let u = new e(
      new p(s.w * 0.999, 0.045, s.d * 0.999),
      F(C, { rough: 1, rock: !0 }),
    );
    (u.position.set(0, a + 0.001, 0), (u.receiveShadow = !0), t.add(u));
  }
}
function z(e) {
  let t = N(),
    n = F(13351325, { rough: 0.95, blocks: t }),
    r = S;
  for (let [i, a, o] of [
    [18, 1.6, -17.2],
    [16.5, 1.6, -18.8],
    [15, 1.6, -20.4],
  ]) {
    let s = 0.465;
    r -= s;
    let c = new p(i, s, a);
    (t && P(c), I(e, c, n, `mao-step`).position.set(0, r - s / 2, o));
  }
}
var B = [
  { y: 1.86, hw: 18, zF: -9, zB: 9, p: 2.15 },
  { y: 3.2, hw: 18.2, zF: -8.8, zB: 8.8, p: 2.2 },
  { y: 5, hw: 18.4, zF: -8.6, zB: 8.6, p: 2.28 },
  { y: 6.8, hw: 17.5, zF: -8.2, zB: 8.2, p: 2.36 },
  { y: 8.6, hw: 15.5, zF: -7.6, zB: 7.6, p: 2.45 },
  { y: 10.2, hw: 11.8, zF: -6.8, zB: 6.8, p: 2.55 },
  { y: 11.2, hw: 8, zF: -5.2, zB: 5.4, p: 2.6 },
  { y: 11.9, hw: 4.6, zF: -4.2, zB: 4.4, p: 2.85 },
];
function V(e, t, n, r, i) {
  let a = 1 - v(t, 2, 10.5),
    o = 1 - v(t, 3, 13),
    s = r + (e - r) * (e > r ? 1 + 0.24 * a : 1),
    c = i + (n - i) * (n > i ? 1 + 0.22 * o : 1 + 0.08 * o),
    l = 0.34 * n + 0.18 * e,
    u =
      0.045 * Math.cos((t + l) * 1.55) +
      0.018 * Math.cos((t + l * 1.7) * 3.4 + 0.8),
    d =
      0.34 * Math.abs(Math.sin(e * 0.115 + n * 0.091 + t * 0.052)) +
      0.2 * Math.abs(Math.sin(e * 0.26 - n * 0.21 + 2.1)),
    f =
      0.62 * Math.sin(e * 0.19 + n * 0.23 + t * 0.11) +
      0.3 * Math.sin(e * 0.47 - n * 0.39 + 1.7) +
      0.16 * Math.sin(e * 1.1 + n * 0.97 + t * 0.42),
    p = Math.atan2(n - i, e - r),
    m =
      -0.5 * (0.5 + 0.5 * Math.cos(p * 3 + t * 0.1 + 1.1)) ** 5 -
      0.3 * (0.5 + 0.5 * Math.cos(p * 7 - t * 0.08)) ** 7 -
      0.14 * (0.5 + 0.5 * Math.cos(p * 12 + 0.4)) ** 9,
    h =
      -0.11 *
      (0.5 +
        0.5 *
          Math.cos(
            (t + l * 0.6) * 2.9 + 0.5 * Math.sin(e * 0.33 + n * 0.27),
          )) **
        3 *
      (0.45 + 0.55 * Math.sin(e * 0.21 + n * 0.17 + 0.6)),
    g = 1 - v(t, 9, 11.5),
    _ = s - r,
    y = c - i,
    b = Math.hypot(_, y) || 1,
    x = 0.55 + 0.55 * Math.min(1, b / 11),
    S = (u + f + d * 0.7 + m + h) * g * x;
  return ((s += (_ / b) * S), (c += (y / b) * S), [s, t, c]);
}
function H(e) {
  let t = L(U(B, 4), { seg: 128, capTop: !1, capBottom: !0, uv: `none` }),
    n = t.attributes.position;
  for (let e = 0; e < n.count; e++) {
    let [t, r, i] = V(n.getX(e), n.getY(e), n.getZ(e), 0, 0);
    n.setXYZ(e, t, r, i);
  }
  let r = new Float32Array(n.count * 2);
  for (let e = 0; e < n.count; e++)
    ((r[e * 2] = n.getX(e) / 3.6), (r[e * 2 + 1] = n.getY(e) / 3));
  (t.setAttribute(`uv`, new a(r, 2)), t.computeVertexNormals());
  let i = N(),
    o = i
      ? F(14206118, { rough: 0.97, blocks: !0 })
      : F(14206118, { rough: 0.97, fine: !0 });
  i ||
    ((o.map = null),
    (o.normalMap = null),
    (o.roughnessMap = null),
    (o.bumpMap = null),
    o.normalScale.set(0, 0),
    (o.bumpScale = 0));
  let s = I(e, t, o, `mao-body`);
  s.receiveShadow = !1;
}
function U(e, t = 4) {
  let n = [],
    r = e.length,
    i = (e, t, n, r, i) => {
      let a = i * i,
        o = a * i;
      return (
        0.5 *
        (2 * t +
          (-e + n) * i +
          (2 * e - 5 * t + 4 * n - r) * a +
          (-e + 3 * t - 3 * n + r) * o)
      );
    },
    a = (t) => e[_(t, 0, r - 1)];
  for (let e = 0; e < r - 1; e++) {
    let r = a(e - 1),
      o = a(e),
      s = a(e + 1),
      c = a(e + 2);
    for (let e = 0; e < t; e++) {
      let a = e / t;
      n.push({
        y: i(r.y, o.y, s.y, c.y, a),
        hw: i(r.hw, o.hw, s.hw, c.hw, a),
        zF: i(r.zF, o.zF, s.zF, c.zF, a),
        zB: i(r.zB, o.zB, s.zB, c.zB, a),
        cx: i(r.cx || 0, o.cx || 0, s.cx || 0, c.cx || 0, a),
        p: o.p ?? 3,
      });
    }
  }
  return (n.push({ ...e[r - 1] }), n);
}
var W = null;
function G() {
  if (W || typeof document > `u`) return W;
  let e = document.createElement(`canvas`);
  ((e.width = 512), (e.height = 512));
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(256, 256, 0, 256, 256, 256);
  (n.addColorStop(0, `rgba(255,248,226,0.95)`),
    n.addColorStop(0.1, `rgba(255,232,176,0.75)`),
    n.addColorStop(0.3, `rgba(255,206,130,0.30)`),
    n.addColorStop(0.62, `rgba(255,188,104,0.10)`),
    n.addColorStop(1, `rgba(255,176,84,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 512, 512),
    t.save(),
    t.translate(256, 256),
    (t.globalCompositeOperation = `lighter`),
    (t.filter = `blur(5px)`));
  for (let e = 0; e < 16; e++) {
    (t.save(), t.rotate((e / 16) * Math.PI * 2 + 0.06));
    let n = t.createLinearGradient(30, 0, 250, 0);
    (n.addColorStop(0, `rgba(255,238,190,0.20)`),
      n.addColorStop(0.55, `rgba(255,220,150,0.09)`),
      n.addColorStop(1, `rgba(255,204,126,0)`),
      (t.fillStyle = n),
      t.beginPath(),
      t.moveTo(26, -3),
      t.lineTo(248, -26),
      t.lineTo(248, 26),
      t.lineTo(26, 3),
      t.closePath(),
      t.fill(),
      t.restore());
  }
  (t.restore(), t.save(), (t.globalCompositeOperation = `destination-out`));
  let i = t.createLinearGradient(0, 256, 0, 512);
  return (
    i.addColorStop(0, `rgba(0,0,0,0)`),
    i.addColorStop(0.05, `rgba(0,0,0,0.92)`),
    i.addColorStop(0.12, `rgba(0,0,0,1)`),
    (t.fillStyle = i),
    t.fillRect(0, 256, 512, 256),
    t.restore(),
    (W = new u(e)),
    (W.colorSpace = r),
    W
  );
}
function K(e) {
  let t = G();
  if (!t) return;
  let n = new d(
    new s({
      map: t,
      color: 16757856,
      transparent: !0,
      opacity: 0.62,
      blending: 2,
      depthWrite: !1,
      depthTest: !0,
      toneMapped: !1,
    }),
  );
  ((n.name = `mao-sun-halo`),
    n.position.set(0, 26.6, 1.5),
    n.scale.set(74, 74, 1),
    (n.renderOrder = 6),
    e.add(n));
  let r = new d(
    new s({
      map: t,
      color: 16773836,
      transparent: !0,
      opacity: 0.45,
      blending: 2,
      depthWrite: !1,
      depthTest: !0,
      toneMapped: !1,
    }),
  );
  ((r.name = `mao-sun-core`),
    r.position.set(0, 26.6, 1.9),
    r.scale.set(16, 16, 1),
    (r.renderOrder = 7),
    e.add(r));
}
var q = `/models/mao-bust.glb`,
  J = 20,
  Y = 11.1,
  X = null,
  Z = !1;
function Q() {
  X ||
    Z ||
    typeof window > `u` ||
    ((Z = !0),
    new f().load(
      q,
      (e) => {
        ((X = e), (Z = !1));
      },
      void 0,
      (e) => {
        ((Z = !1), console.warn(`[mao] 胸像预加载失败：`, e && e.message));
      },
    ));
}
Q();
function te(e, t) {
  let r = e.index ? e.toNonIndexed() : e,
    i = r.attributes.position,
    a = r.attributes.normal,
    s = [],
    c = [];
  for (let e = 0; e < i.count; e += 3)
    if (!((i.getY(e) + i.getY(e + 1) + i.getY(e + 2)) / 3 < t))
      for (let t = 0; t < 3; t++)
        (s.push(i.getX(e + t), i.getY(e + t), i.getZ(e + t)),
          a && c.push(a.getX(e + t), a.getY(e + t), a.getZ(e + t)));
  let l = new o();
  return (
    l.setAttribute(`position`, new n(s, 3)),
    a && l.setAttribute(`normal`, new n(c, 3)),
    l
  );
}
function ne(t) {
  let n = null;
  if (
    (t.scene.traverse((e) => {
      e.isMesh && !n && (n = e);
    }),
    !n)
  )
    return null;
  let r = te(n.geometry.clone(), 0.0495);
  r.computeBoundingBox();
  let i = r.boundingBox,
    o = new m();
  i.getSize(o);
  let s = J / o.y,
    c = r.attributes.position,
    l = new Float32Array(c.count * 2),
    u = 3.2;
  for (let e = 0; e < c.count; e++) {
    let t = c.getX(e) * s,
      n = c.getY(e) * s,
      r = c.getZ(e) * s,
      i = Math.atan2(t, r);
    ((l[e * 2] = ((i + Math.PI) * 9) / u), (l[e * 2 + 1] = n / u));
  }
  r.setAttribute(`uv`, new a(l, 2));
  let d = new e(r, F(16777215, { rough: 0.93, fine: !0 }));
  return (
    (d.name = `mao-bust-real`),
    d.scale.setScalar(s),
    d.position.set(
      -((i.min.x + i.max.x) / 2) * s,
      Y - i.min.y * s,
      -((i.min.z + i.max.z) / 2) * s,
    ),
    (d.castShadow = !0),
    (d.receiveShadow = !0),
    (d.userData.bustScale = s),
    (d.userData.bustTris = r.index ? r.index.count / 3 : c.count / 3),
    d
  );
}
function re(e) {
  if (!X) return (Q(), !1);
  let t = ne(X);
  return t
    ? (e.add(t),
      (e.userData.realBust = !0),
      typeof window < `u` &&
        (window.__maoBust = {
          state: `ok`,
          scale: t.userData.bustScale,
          tris: t.userData.bustTris,
        }),
      !0)
    : !1;
}
var $ = null;
function ie() {
  return X
    ? Promise.resolve(X)
    : ($ ||
        ($ = new Promise((e) => {
          let t = setInterval(() => {
            X && (clearInterval(t), e(X));
          }, 120);
          setTimeout(() => {
            (clearInterval(t), e(X));
          }, 12e3);
        })),
      $);
}
async function ae() {
  await ie();
  let e = new c();
  return (
    (e.name = `mao-sculpture`),
    (e.userData.noMerge = !0),
    R(e),
    z(e),
    H(e),
    re(e),
    K(e),
    (e.userData.triangles = oe(e)),
    e
  );
}
function oe(e) {
  let t = 0;
  return (
    e.traverse((e) => {
      if (e.isMesh && e.geometry) {
        let n = e.geometry.getIndex();
        t += n ? n.count / 3 : e.geometry.attributes.position.count / 3;
      }
    }),
    Math.round(t)
  );
}
x.map((e) => [e.w, e.d, e.h]);
export { ae as t };

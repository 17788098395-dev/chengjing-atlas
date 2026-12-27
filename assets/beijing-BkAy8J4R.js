import {
  $ as e,
  C as t,
  D as n,
  I as r,
  L as i,
  O as a,
  U as o,
  V as s,
  b as c,
  d as l,
  et as u,
  f as d,
  j as f,
  k as p,
  lt as m,
  ot as h,
  tt as g,
  u as _,
  ut as v,
  x as y,
  z as b,
} from "./three-vendor-DY0bgGWj.js";
import { E as x, O as S, T as C } from "./index-B4hg1884.js";
import {
  a as w,
  i as T,
  n as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./materials-XGWtRqu5.js";
import { n as j, t as M } from "./roof-C8oXb6Q0.js";
import { i as N } from "./osm-Dp4eb1iV.js";
import { i as P } from "./parts-CgHfPf_A.js";
var F = new b({
  color: 2761504,
  emissive: 16764810,
  emissiveIntensity: 1.2,
  roughness: 0.6,
  side: 2,
});
function I(e) {
  return (
    e.traverse((e) => {
      e.isMesh &&
        e.material &&
        !Array.isArray(e.material) &&
        e.material.color &&
        e.material.color.getHex() === 2761504 &&
        e.material.emissive &&
        (e.material = F);
    }),
    e
  );
}
function ee({ cx: e = 0, cz: t = 0, seg: n = 128 } = {}) {
  let o = new p();
  o.name = `far-silhouette`;
  let s = (e, t) => {
      let n = Math.sin(e * 12.9898 + t * 4.1414) * 43758.5453;
      return n - Math.floor(n);
    },
    c = (o, c, l, u, f, p) => {
      let m = [],
        h = [];
      for (let r = 0; r <= n; r++) {
        let i = (r / n) * Math.PI * 2,
          a = (Math.sin(i * f + p) * 0.5 + 0.5) * 0.7 + s(r, f) * 0.3,
          u = c + (l - c) * a,
          d = e + Math.cos(i) * o,
          h = t + Math.sin(i) * o;
        m.push(d, -14, h, d, u, h);
      }
      for (let e = 0; e < n; e++) {
        let t = e * 2;
        h.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
      }
      let g = new d();
      (g.setAttribute(`position`, new a(m, 3)),
        g.setIndex(h),
        g.computeVertexNormals());
      let _ = new r(g, new i({ color: u, fog: !0, side: 2 }));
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
var te = 14198076,
  ne = 11680298,
  re = 3103366,
  L = 5920592,
  ie = 4160110,
  R = () => O(`stone`, { color: 14274747, roughness: 0.94, repeat: 3 }),
  z = () => O(`stone`, { color: 13221798, roughness: 0.94, repeat: 4 }),
  B = () => O(`stone`, { color: 11577492, roughness: 0.96, repeat: 4 }),
  V = (e = 10129796, t = 4) =>
    O(`brick`, { color: e, roughness: 0.95, repeat: t }),
  ae = (e = L, t = 4) => O(`tile`, { color: e, roughness: 0.88, repeat: t }),
  oe = () => O(`wood`, { color: 9318178, roughness: 0.8, repeat: 1 }),
  se = () => O(`wood`, { color: ie, roughness: 0.8, repeat: 1 }),
  ce = () => O(`plaster`, { color: ne, roughness: 0.93, repeat: 3 }),
  H = (e = 9143412) =>
    O(`stone`, {
      color: e,
      roughness: 1,
      metalness: 0,
      repeat: 3,
      normalScale: 0.9,
    }),
  le = () => O(`stone`, { color: 13023903, roughness: 0.97, repeat: 6 });
function ue(e) {
  let t = e.attributes.position,
    n = new Map(),
    r = (e) =>
      `${Math.round(t.getX(e) * 100)},${Math.round(t.getY(e) * 100)},${Math.round(t.getZ(e) * 100)}`,
    i = new v(),
    a = new v(),
    o = new v(),
    s = new v(),
    c = new v();
  for (let e = 0; e < t.count; e += 3) {
    (i.fromBufferAttribute(t, e),
      a.fromBufferAttribute(t, e + 1),
      o.fromBufferAttribute(t, e + 2),
      s.subVectors(a, i),
      c.subVectors(o, i),
      s.cross(c));
    for (let t = 0; t < 3; t++) {
      let i = r(e + t),
        a = n.get(i);
      (a || ((a = [0, 0, 0]), n.set(i, a)),
        (a[0] += s.x),
        (a[1] += s.y),
        (a[2] += s.z));
    }
  }
  let u = new Float32Array(t.count * 3);
  for (let e = 0; e < t.count; e++) {
    let t = n.get(r(e)) || [0, 1, 0],
      i = Math.hypot(t[0], t[1], t[2]) || 1;
    ((u[e * 3] = t[0] / i),
      (u[e * 3 + 1] = t[1] / i),
      (u[e * 3 + 2] = t[2] / i));
  }
  return (e.setAttribute(`normal`, new l(u, 3)), e);
}
function de(e = 3356703, t = 0.3) {
  let n = [];
  return {
    add(e, t, r, i, a = 1) {
      for (let o = 0; o < 8; o++) {
        let s = (o / 8) * Math.PI * 2,
          c = ((o + 1) / 8) * Math.PI * 2,
          l = e + Math.cos(s) * i,
          u = r + Math.sin(s) * i * a,
          d = e + Math.cos(c) * i,
          f = r + Math.sin(c) * i * a;
        n.push(e, t, r, l, t, u, d, t, f);
      }
    },
    count() {
      return n.length / 9;
    },
    buildMesh(o = `contactShadow`) {
      let s = new d();
      (s.setAttribute(`position`, new a(n, 3)), s.computeVertexNormals());
      let c = new i({
          color: e,
          transparent: !0,
          opacity: t,
          depthWrite: !1,
          fog: !0,
          side: 2,
        }),
        l = new r(s, c);
      return ((l.name = o), (l.renderOrder = 2), l);
    },
  };
}
function fe(e) {
  let t = e >>> 0 || 1;
  return () => (
    (t = (Math.imul(t, 1664525) + 1013904223) >>> 0),
    t / 4294967296
  );
}
function pe(t, n, i) {
  let a = new e();
  (t.forEach((e, t) => {
    t === 0 ? a.moveTo(e[0], -e[1]) : a.lineTo(e[0], -e[1]);
  }),
    a.closePath());
  let o = new u(a);
  (o.rotateX(-Math.PI / 2), o.translate(0, n, 0));
  let s = new r(o, i);
  return ((s.receiveShadow = !0), s);
}
function me({
  w: e,
  d: t,
  segX: n,
  segZ: i,
  cx: s = 0,
  cz: c = 0,
  height: l,
  bands: u,
}) {
  let f = new o(e, t, n, i);
  f.rotateX(-Math.PI / 2);
  let m = f.attributes.position;
  for (let e = 0; e < m.count; e++) m.setY(e, l(m.getX(e) + s, m.getZ(e) + c));
  f.computeVertexNormals();
  let h = f.toNonIndexed(),
    g = h.attributes.position,
    _ = h.attributes.normal,
    y = u.map(() => ({ pos: [], uv: [], nrm: [] })),
    b = new v(),
    x = new v(),
    S = new v(),
    C = new v(),
    w = new v();
  for (let e = 0; e < g.count; e += 3) {
    (b.set(g.getX(e), g.getY(e), g.getZ(e)),
      x.set(g.getX(e + 1), g.getY(e + 1), g.getZ(e + 1)),
      S.set(g.getX(e + 2), g.getY(e + 2), g.getZ(e + 2)),
      C.subVectors(x, b),
      w.subVectors(S, b),
      C.cross(w).normalize());
    let t = 1 - Math.abs(C.y),
      n = (b.y + x.y + S.y) / 3,
      r = (b.x + x.x + S.x) / 3 + s,
      i = (b.z + x.z + S.z) / 3 + c,
      a = u.length - 1;
    for (let e = 0; e < u.length; e++)
      if (u[e].test(n, t, r, i)) {
        a = e;
        break;
      }
    let o = y[a];
    for (let t = 0; t < 3; t++) {
      let n = e + t;
      (o.pos.push(g.getX(n), g.getY(n), g.getZ(n)),
        o.nrm.push(_.getX(n), _.getY(n), _.getZ(n)),
        o.uv.push(g.getX(n) * 0.02, g.getZ(n) * 0.02));
    }
  }
  let T = new p();
  return (
    (T.name = `terrainBands`),
    T.position.set(s, 0, c),
    y.forEach((e, t) => {
      if (!e.pos.length) return;
      let n = new d();
      (n.setAttribute(`position`, new a(e.pos, 3)),
        n.setAttribute(`normal`, new a(e.nrm, 3)),
        n.setAttribute(`uv`, new a(e.uv, 2)));
      let i = new r(n, u[t].mat);
      ((i.name = `terrainBand` + t),
        (i.castShadow = !0),
        (i.receiveShadow = !0),
        T.add(i));
    }),
    T
  );
}
function he(e, t) {
  return (
    0.24 * Math.sin(e * 0.31 + t * 0.27) +
    0.28 * Math.sin(e * 0.13 - t * 0.19 + 1.7)
  );
}
function ge(e, t, n, i, { width: o = 2.6, minH: s = 0.35 } = {}) {
  let c = N(e, { radiusMeters: n, center: t }),
    l = [],
    u = (e, t, n) => {
      let r = t[0] - e[0],
        a = t[1] - e[1],
        o = Math.hypot(r, a);
      if (o < 0.2) return;
      let s = (-a / o) * n * 0.5,
        c = (r / o) * n * 0.5,
        u = i(e[0], e[1]) + 0.12,
        d = i(t[0], t[1]) + 0.12,
        f = [e[0] + s, u, e[1] + c],
        p = [e[0] - s, u, e[1] - c],
        m = [t[0] + s, d, t[1] + c],
        h = [t[0] - s, d, t[1] - c];
      l.push(...f, ...p, ...m, ...p, ...h, ...m);
    };
  for (let e of c.roads)
    for (let t = 0; t < e.pts.length - 1; t++) {
      let n = e.pts[t],
        r = e.pts[t + 1];
      i(n[0], n[1]) < s || i(r[0], r[1]) < s || u(n, r, o);
    }
  if (!l.length) return null;
  let f = new d();
  (f.setAttribute(`position`, new a(l, 3)),
    f.setAttribute(`uv`, new a(new Float32Array((l.length / 3) * 2), 2)),
    f.computeVertexNormals());
  let p = new r(f, z());
  return ((p.name = `osmTrails`), (p.receiveShadow = !0), p);
}
function _e({
  w: e = 30,
  d: t = 16,
  bodyH: n = 8,
  roofH: r = 6,
  roofColor: i = te,
  double: a = !1,
  eaveH: o = 3.6,
  upperH: s = 4,
  plinthH: c = 0,
  plinthPad: l = 2.6,
  plinthStairs: u = !0,
  columns: d = !0,
  windows: f = !0,
  brackets: m = !0,
  plaque: h = null,
  plaqueBg: g = 1845820,
  plaqueFg: _ = 15254634,
  roofRows: v = 8,
  roofCols: y = 24,
  curve: b = 0.42,
  wallColor: C = ne,
  columnPitch: T = 4.2,
  finial: M = !1,
  finialH: N = 0,
  bracketTiers: P = 2,
} = {}) {
  let F = new p(),
    I = O(`plaster`, { color: C, roughness: 0.93, repeat: 3 }),
    ee = oe(),
    re = se(),
    L = 0;
  if (c > 0) {
    let n = e + l * 2,
      r = t + l * 2;
    (F.add(x(n, c, r, R(), 0, c / 2, 0)),
      F.add(x(n + 0.5, 0.22, r + 0.5, R(), 0, c + 0.11, 0)));
    for (let [e, t, i, a] of [
      [n, 0, r / 2 - 0.3, 0],
      [n, 0, -r / 2 + 0.3, 0],
      [r, n / 2 - 0.3, 0, Math.PI / 2],
      [r, -n / 2 + 0.3, 0, Math.PI / 2],
    ]) {
      let n = D({ len: e, h: 0.9, posts: Math.max(4, Math.round(e / 1.8)) });
      (n.position.set(t, c + 0.22, i), (n.rotation.y = a), F.add(n));
    }
    if (u) {
      let n = Math.max(3, Math.round(c / 0.36)),
        r = k({ w: Math.min(e * 0.4, 12), steps: n, rise: c / n, tread: 0.36 });
      ((r.rotation.y = Math.PI),
        r.position.set(0, 0, t / 2 + l + n * 0.36),
        F.add(r));
    }
    L = c + 0.22;
  }
  if ((F.add(x(e, n, t, I, 0, L + n / 2, 0)), d)) {
    let r = Math.max(3, Math.round(e / T));
    for (let i = 0; i <= r; i++) {
      let a = -e / 2 + (i * e) / r;
      for (let e of [t / 2 + 0.5, -t / 2 - 0.5])
        F.add(S(0.38, 0.45, n, ee, a, L + n / 2, e, 12));
    }
    (F.add(x(e + 1.4, 0.8, 0.66, re, 0, L + n - 0.4, t / 2 + 0.5)),
      F.add(x(e + 1.4, 0.8, 0.66, re, 0, L + n - 0.4, -t / 2 - 0.5)));
  }
  if (f) {
    let r = Math.max(2, Math.round(e / 5.2));
    for (let i = 0; i < r; i++) {
      let a = -e / 2 + ((i + 0.5) * e) / r;
      for (let [i, o] of [
        [t / 2 + 0.02, 0],
        [-t / 2 - 0.02, Math.PI],
      ]) {
        let t = E({
          w: Math.min(2.6, (e / r) * 0.6),
          h: n * 0.5,
          cols: 5,
          rows: 4,
        });
        (t.position.set(a, L + n * 0.42, i), (t.rotation.y = o), F.add(t));
      }
    }
  }
  if (m) {
    let r = Math.max(4, Math.round(e / 3.4));
    for (let i = 0; i <= r; i++) {
      let a = -e / 2 + (i * e) / r;
      for (let i of [t / 2 + 0.45, -t / 2 - 0.45])
        F.add(
          A({ width: (e / r) * 0.8, tiers: P })
            .translateX(a)
            .translateY(L + n)
            .translateZ(i),
        );
    }
  }
  if (a) {
    let a = j({
      w: e + 2.6,
      d: t + 2.6,
      h: o,
      overhang: 2.4,
      color: i,
      curve: b,
      rows: Math.max(6, v - 3),
      cols: y,
    });
    ((a.position.y = L + n), F.add(a));
    let c = e * 0.82,
      l = t * 0.82;
    F.add(x(c, s, l, I, 0, L + n + s / 2, 0));
    let u = Math.max(2, Math.round(c / 5));
    for (let e = 0; e < u; e++) {
      let t = -c / 2 + ((e + 0.5) * c) / u;
      for (let [e, r] of [
        [l / 2 + 0.02, 0],
        [-l / 2 - 0.02, Math.PI],
      ]) {
        let i = E({
          w: Math.min(2.2, (c / u) * 0.6),
          h: s * 0.6,
          cols: 4,
          rows: 3,
        });
        (i.position.set(t, L + n + s * 0.5, e), (i.rotation.y = r), F.add(i));
      }
    }
    for (let e = 0; e <= u; e++) {
      let t = -c / 2 + (e * c) / u;
      for (let e of [l / 2 + 0.35, -l / 2 - 0.35])
        F.add(S(0.26, 0.3, s, ee, t, L + n + s / 2, e, 10));
    }
    let d = j({
      w: c + 1.2,
      d: l + 1.2,
      h: r,
      overhang: 1.7,
      color: i,
      curve: b,
      rows: v,
      cols: Math.round(y * 0.8),
      finial: M,
      finialH: N,
    });
    ((d.position.y = L + n + s), F.add(d));
  } else {
    let a = j({
      w: e + 1.4,
      d: t + 1.4,
      h: r,
      overhang: 1.9,
      color: i,
      curve: b,
      rows: v,
      cols: y,
      finial: M,
      finialH: N,
    });
    ((a.position.y = L + n), F.add(a));
  }
  if (h) {
    let r = w({ text: h, w: Math.min(e * 0.28, 6.5), h: 1.4, bg: g, fg: _ });
    (r.position.set(0, L + n * 0.74, t / 2 + 1.3), F.add(r));
  }
  return F;
}
var ve = -6,
  U = -118,
  ye = 150,
  be = 116,
  xe = 46;
function W(e, t) {
  let n = (e - ve) / ye,
    r = (t - U) / be,
    i = Math.hypot(n, r);
  if (i >= 1) return -2;
  let a = 1 - i,
    o = xe * a ** 1.4;
  return (
    (o += 7 * a ** 2.2 * Math.cos((e + 40) * 0.012)),
    (o += 1.6 * Math.sin(e * 0.08) * Math.sin(t * 0.07) * a ** 1.1),
    o - 2
  );
}
function G(e) {
  let t = (e - ve) / ye,
    n = Math.max(0, 1 - t * t);
  return U + be * Math.sqrt(n) * 0.94;
}
function Se(e, t, n) {
  let i = new p(),
    a = te,
    o = oe();
  {
    let e = le(),
      t = new r(new y(17, 21.5, 22, 8), e);
    ((t.name = `foxiangPlinth`),
      (t.position.y = -5.95),
      (t.castShadow = !0),
      (t.receiveShadow = !0),
      i.add(t));
    for (let t = 0; t < 8; t++) {
      let n = (t / 8) * Math.PI * 2 + Math.PI / 8;
      for (let t of [-0.66, 0, 0.66]) {
        let a = 18.3088 + 0.1,
          o = new r(new _(0.5, 10.2, 0.3), e);
        (o.position.set(
          Math.cos(n) * a + Math.sin(n) * t * 11,
          -1.3500000000000005,
          Math.sin(n) * a - Math.cos(n) * t * 11,
        ),
          (o.rotation.y = -n + Math.PI / 2),
          (o.castShadow = !0),
          (o.receiveShadow = !0),
          i.add(o));
      }
    }
    let n = O(`stone`, { color: 10327168, roughness: 0.97, repeat: 6 });
    for (let e = 0; e < 8; e++) {
      let t = 0.9 + e * 2.9,
        a = 17 + 0.2045 * t + 0.12,
        o = new r(new y(a + 0.16, a + 0.42, 0.44, 8), n);
      ((o.position.y = 5.05 - t),
        (o.castShadow = !0),
        (o.receiveShadow = !0),
        i.add(o));
    }
    let a = new r(new y(17.6, 17.9, 0.4, 8), le());
    ((a.position.y = 5.05), (a.receiveShadow = !0), i.add(a));
    let o = new r(new y(21.6, 24.4, 2.6, 8), z());
    ((o.name = `foxiangApron1`),
      (o.position.y = -10),
      (o.receiveShadow = !0),
      (o.castShadow = !0),
      i.add(o));
    let s = new r(new y(24.4, 27.2, 2.6, 8), B());
    ((s.name = `foxiangApron2`),
      (s.position.y = -12.6),
      (s.receiveShadow = !0),
      i.add(s));
    for (let e of [9.4, 12.2, 15, 16.9]) {
      let t = new r(
        new y(e, e, 0.06, 8),
        O(`stone`, { color: 11774354, roughness: 0.98, repeat: 4 }),
      );
      ((t.position.y = 5.27), (t.receiveShadow = !0), i.add(t));
    }
    for (let e = 0; e < 8; e++) {
      let t = (e / 8) * Math.PI * 2 + Math.PI / 8,
        n = D({ len: 11.9, h: 0.9, posts: 9 });
      (n.position.set(Math.cos(t) * 14.2, 5.45, Math.sin(t) * 14.2),
        (n.rotation.y = -t + Math.PI / 2),
        (n.name = `foxiangTerraceRail`),
        i.add(n));
    }
  }
  let s = 5,
    c = [
      { r: 9, h: 8, eave: { w: 17.6, h: 2.3, o: 2.6 } },
      { r: 7.2, h: 6.2, eave: { w: 13.6, h: 2, o: 2.2 } },
      { r: 5.6, h: 5.2, eave: { w: 10.4, h: 1.8, o: 2 } },
    ];
  for (let e = 0; e < c.length; e++) {
    let t = c[e],
      n = new r(new y(t.r, t.r + 0.3, t.h, 8), ce());
    ((n.position.y = s + t.h / 2),
      (n.castShadow = !0),
      (n.receiveShadow = !0),
      i.add(n));
    for (let e = 0; e < 8; e++) {
      let n = (e / 8) * Math.PI * 2 + Math.PI / 8;
      i.add(
        S(
          0.22,
          0.26,
          t.h,
          o,
          Math.cos(n) * t.r,
          s + t.h / 2,
          Math.sin(n) * t.r,
          10,
        ),
      );
    }
    for (let e = 0; e < 8; e++) {
      let n = (e / 8) * Math.PI * 2 + Math.PI / 8,
        r = E({ w: t.r * 0.72, h: t.h * 0.55, cols: 4, rows: 3 });
      (r.position.set(
        Math.cos(n) * (t.r + 0.05),
        s + t.h * 0.46,
        Math.sin(n) * (t.r + 0.05),
      ),
        (r.rotation.y = -n + Math.PI / 2),
        i.add(r));
    }
    let l = new r(new y(t.r + 0.35, t.r + 0.35, 0.6, 8), se());
    ((l.position.y = s + t.h - 0.3), i.add(l));
    for (let e = 0; e < 8; e++) {
      let n = (e / 8) * Math.PI * 2 + Math.PI / 8;
      i.add(
        A({ width: 1.9, tiers: 2 })
          .translateX(Math.cos(n) * (t.r + 0.3))
          .translateZ(Math.sin(n) * (t.r + 0.3))
          .translateY(s + t.h - 0.1)
          .rotateY(-n + Math.PI / 2),
      );
    }
    let u = M({
      w: t.eave.w,
      d: t.eave.w,
      h: t.eave.h,
      overhang: t.eave.o,
      color: a,
      curve: 0.46,
      rows: 6,
      cols: 24,
    });
    ((u.position.y = s + t.h), i.add(u), (s += t.h + t.eave.h * 0.55));
  }
  let l = j({
    w: 8.6,
    d: 8.6,
    h: 6.2,
    overhang: 2,
    color: a,
    curve: 0.5,
    rows: 10,
    cols: 22,
    finial: !0,
    finialH: 2,
    ridge: !1,
  });
  ((l.position.y = s), i.add(l));
  let u = w({ text: `佛香阁`, w: 3.6, h: 1.1, bg: 1780284, fg: 15257474 });
  return (u.position.set(0, 9.8, 9.3), i.add(u), i.position.set(e, n, t), i);
}
function Ce(e) {
  let t = new p();
  t.name = `bj-summer`;
  let n = fe(20261202),
    s = new r(
      new o(1400, 1400),
      O(`plaster`, { color: 4151896, roughness: 1, repeat: 90 }),
    );
  ((s.rotation.x = -Math.PI / 2),
    (s.position.y = -2.6),
    (s.receiveShadow = !0),
    t.add(s));
  let c = [];
  for (let e = -148; e <= 138; e += 4) c.push([e, G(e)]);
  let l = { x: 0, z: 60, rx: 580, rz: 470 };
  {
    let e = [l.x, -1, l.z],
      n = [l.x / 34, l.z / 34];
    for (let t = 0; t <= 260; t++) {
      let r = (t / 260) * Math.PI * 2,
        i = l.x + Math.cos(r) * l.rx,
        a = l.z + Math.sin(r) * l.rz;
      (e.push(i, -1, a), n.push(i / 34, a / 34));
    }
    let o = new d();
    (o.setAttribute(`position`, new a(e, 3)),
      o.setAttribute(`uv`, new a(n, 2)));
    let s = [];
    for (let e = 1; e <= 260; e++) s.push(0, e + 1, e);
    (o.setIndex(s), o.computeVertexNormals());
    let u = null;
    try {
      u = T(`water`, { size: 512, scale: 8 });
    } catch {
      u = null;
    }
    let f = new b({
      color: 5603196,
      roughness: 0.44,
      metalness: 0.02,
      transparent: !0,
      opacity: 0.94,
      side: 2,
    });
    u &&
      (u.repeat.set(1, 1),
      (f.normalMap = u),
      (f.normalScale = new m(0.55, 0.55)));
    let p = new r(o, f);
    ((p.name = `lakeWater`), (p.receiveShadow = !0), t.add(p));
    {
      let e = [],
        n = [],
        o = [];
      for (let t = 0; t < 2; t++) {
        let r = t === 0 ? 0.62 : 1;
        for (let t = 0; t <= 260; t++) {
          let i = (t / 260) * Math.PI * 2,
            a = l.x + Math.cos(i) * l.rx * r,
            o = l.z + Math.sin(i) * l.rz * r;
          (e.push(a, -0.98, o), n.push(0, 0));
        }
      }
      for (let e = 0; e < 260; e++) {
        let t = e,
          n = e + 1,
          r = 261 + e,
          i = r + 1;
        o.push(t, r, i, t, i, n);
      }
      let s = new d();
      (s.setAttribute(`position`, new a(e, 3)),
        s.setAttribute(`uv`, new a(n, 2)),
        s.setIndex(o),
        s.computeVertexNormals());
      let c = new i({
          color: 14083038,
          transparent: !0,
          opacity: 0.16,
          depthWrite: !1,
          fog: !0,
          side: 2,
        }),
        u = new r(s, c);
      ((u.name = `lakeAerial`), t.add(u));
    }
    let h = (e, n, i, o, s, c) => {
      let l = fe(s),
        u = [],
        f = [];
      for (let t = -146; t < 134; t += c) {
        let r = t + l() * c * 0.4,
          i = 2.6 + l() * 7.2,
          a = Math.min(134, r + i);
        if (a - r < 1.4) continue;
        let o = e + (l() - 0.5) * 1.6,
          s = Y(r),
          d = Y(a),
          p = G(r),
          m = G(a),
          h = [r + s.lx * o, -0.98, p + s.lz * o],
          g = [r + s.lx * (o + n), -0.98, p + s.lz * (o + n)],
          _ = [a + d.lx * o, -0.98, m + d.lz * o],
          v = [a + d.lx * (o + n), -0.98, m + d.lz * (o + n)],
          y = [h, g, v, h, v, _];
        for (let e of y) (u.push(e[0], e[1], e[2]), f.push(0, 0));
      }
      if (!u.length) return;
      let p = new d();
      (p.setAttribute(`position`, new a(u, 3)),
        p.setAttribute(`uv`, new a(f, 2)),
        p.computeVertexNormals());
      let m = new b({
          color: i,
          roughness: 0.3,
          metalness: 0.1,
          transparent: !0,
          opacity: o,
          depthWrite: !1,
          side: 2,
        }),
        h = new r(p, m);
      ((h.name = `lakeSheen`), (h.receiveShadow = !1), t.add(h));
    };
    (h(2.6, 0.55, 15135983, 0.14, 6011, 9),
      h(7.4, 0.8, 14085349, 0.1, 6012, 11),
      h(13.5, 1.1, 12573908, 0.08, 6013, 13));
    {
      let e = c.map(([e, t]) => {
          let n = Y(e);
          return [
            [e + n.lx * 0.45, -0.99, t + n.lz * 0.45],
            [e + n.lx * 0.62, -0.99, t + n.lz * 0.62],
            [e + n.lx * 1.55, -0.99, t + n.lz * 1.55],
            [e + n.lx * 1.9, -0.99, t + n.lz * 1.9],
          ];
        }),
        n = new b({
          color: 3099720,
          roughness: 0.5,
          metalness: 0.2,
          transparent: !0,
          opacity: 0.22,
          depthWrite: !1,
          side: 2,
        }),
        i = new r(K(e, 2), n);
      ((i.name = `lakeReflection`), t.add(i));
    }
  }
  t.userData.farShoreRows = 0;
  {
    let e = (e) => new b({ color: e, roughness: 1, metalness: 0 }),
      n = [e(6256454), e(7638096), e(9149026), e(9341040)];
    (t.add(
      me({
        w: 360,
        d: 300,
        segX: 168,
        segZ: 140,
        cx: 0,
        cz: -60,
        height: J,
        bands: [
          { test: (e) => e < 1.6, mat: n[0] },
          { test: (e, t, n, r) => e + he(n, r) < 17 - t * 8, mat: n[1] },
          { test: (e, t, n, r) => e + he(n * 1.7, r) < 35 + t * 22, mat: n[2] },
          { test: () => !0, mat: n[3] },
        ],
      }),
    ),
      (t.userData.terrainSegs = [168, 140]),
      (t.userData.hillBands = n.length));
  }
  {
    let e = q(O(`stone`, { color: 10328968, roughness: 0.98, repeat: 3 })),
      n = q(O(`stone`, { color: 11117972, roughness: 0.95, repeat: 2 })),
      a = new i({
        color: 4280367,
        transparent: !0,
        opacity: 0.32,
        depthWrite: !1,
        side: 2,
        fog: !0,
      }),
      o = 0,
      s = 0;
    for (let i of [8.5, 16.5, 24.5]) {
      let c = [],
        l = null;
      for (let e = -120; e <= 120; e += 3) {
        let t = U,
          n = G(e) - 1.5;
        if (W(e, t) < i || W(e, n) > i) {
          l = null;
          continue;
        }
        let r = t,
          a = n;
        for (let t = 0; t < 22; t++) {
          let t = (r + a) / 2;
          W(e, t) > i ? (r = t) : (a = t);
        }
        let o = (r + a) / 2;
        (Math.abs(e) < 28 && o > -92 && o < -32) || o > G(e) - 13
          ? (l = null)
          : (l || ((l = []), c.push(l)), l.push([e, o]));
      }
      for (let l of c) {
        if (l.length < 5) continue;
        let c = [],
          u = [],
          d = [],
          f = [],
          p = [],
          m = [],
          h = [];
        for (let [e, t] of l) {
          let n = t + 1.9;
          (c.push([e, W(e, n) - 0.22, n]),
            u.push([e, i + 0.14, t + 0.56]),
            d.push([e, i + 0.3, t + 0.4]),
            f.push([e, i + 0.34, t - 0.12]),
            p.push([e, W(e, t - 0.9) + 0.1, t - 0.9]),
            m.push([e, W(e, n) + 0.06, n - 0.04]),
            h.push([e, W(e, n + 1.5) + 0.06, n + 1.5]));
        }
        let g = new r(K([c, u], 3), e);
        ((g.name = `hillTerraceFace`),
          (g.castShadow = !0),
          (g.receiveShadow = !0),
          t.add(g),
          s++);
        let _ = new r(K([u, d, f, p], 3), n);
        ((_.name = `hillTerraceCope`),
          (_.castShadow = !0),
          (_.receiveShadow = !0),
          t.add(_),
          s++);
        let v = new r(K([m, h], 3), a);
        ((v.name = `hillTerraceShade`), t.add(v), (o += l.length));
      }
    }
    ((t.userData.hillTerraces = o), (t.userData.hillTerraceMeshes = s));
  }
  {
    let e = new b({
        color: 5070914,
        roughness: 1,
        transparent: !0,
        opacity: 0.5,
        depthWrite: !1,
      }),
      n = (n, i, a, o, s = 18) => {
        let c = [[], []];
        for (let e = 0; e <= s; e++) {
          let t = (e / s) * Math.PI * 2;
          for (let [e, r] of [
            [0, 1],
            [1, 0.42],
          ]) {
            let s = n + Math.cos(t) * a * r,
              l = i + Math.sin(t) * o * r;
            c[e].push([s, J(s, l) + 0.06, l]);
          }
        }
        let l = new r(K([c[1], c[0]]), q(e));
        ((l.name = `groundShade`), (l.receiveShadow = !1), t.add(l));
      };
    (n(0, -55, 27, 19),
      n(0, -88, 26, 24),
      n(6, -122, 13, 11),
      (t.userData.buildingShades = 3));
  }
  let u = ge(
    e,
    (() => {
      let t = 0,
        n = 0,
        r = 0;
      for (let i of (e && e.elements) || [])
        for (let e of i.geometry || [])
          e && e.lat != null && ((t += e.lat), (n += e.lon), r++);
      return r ? [t / r, n / r] : [39.9747, 116.2791];
    })(),
    168,
    W,
    { width: 2.4, minH: 1.2 },
  );
  u && t.add(u);
  {
    let e = G(0) - 7.6,
      n = we({
        x: 0,
        z0: -55,
        z1: e,
        y0: W(0, -55) + 0.1,
        y1: J(0, e) + 0.1,
        w: 9,
      });
    (t.add(n), (t.userData.godRoadSteps = n.userData.steps));
  }
  {
    let e = W(0, -55),
      n = x(46, 8, 32, z(), 0, e - 4 + 0.1, -55);
    t.add(n);
    let r = e + 0.1;
    t.add(x(47, 0.3, 33, R(), 0, r, -55));
    let i = _e({
      w: 30,
      d: 15,
      bodyH: 7.5,
      roofH: 6,
      roofColor: te,
      double: !0,
      eaveH: 3.4,
      upperH: 3.8,
      plinthH: 0,
      columns: !0,
      windows: !0,
      brackets: !0,
      plaque: `排云殿`,
      plaqueBg: 1780284,
      plaqueFg: 15257474,
      roofRows: 8,
      roofCols: 26,
      bracketTiers: 2,
    });
    (i.position.set(0, r, -55), t.add(i));
    for (let [e, n, i, a] of [
      [46, 0, -39, 0],
      [46, 0, -71, 0],
    ]) {
      let o = D({ len: e, h: 0.85, posts: 16 });
      (o.position.set(n, r + 0.1, i), (o.rotation.y = a), t.add(o));
    }
    let a = k({ w: 12, steps: 8, rise: 0.5, tread: 0.36 });
    ((a.rotation.y = Math.PI), a.position.set(0, 0, -36.12), t.add(a));
  }
  t.add(Se(0, -88, W(0, -88) - 2.2));
  {
    let e = -122,
      n = -99,
      r = 99;
    for (let t = 0; t < 3; t++)
      for (let i = 0; i < 3; i++) {
        let a = W(6 + (t / 2 - 0.5) * 16, e + (i / 2 - 0.5) * 12);
        ((n = Math.max(n, a)), (r = Math.min(r, a)));
      }
    let i = n + 1.1,
      a = i - (r - 1.6),
      o = new p();
    (o.position.set(6, i - 2, e),
      o.add(x(17.6, a, 13.2, R(), 0, 2 - a / 2, 0)),
      o.add(
        x(
          13,
          7.5,
          9,
          O(`plaster`, { color: 12159806, roughness: 0.8, repeat: 3 }),
          0,
          5.75,
          0,
        ),
      ));
    for (let [e, t] of [
      [4.6, 0],
      [-4.6, Math.PI],
    ])
      for (let n of [-3, 3]) {
        let r = E({ w: 1.6, h: 2.4, cols: 3, rows: 3 });
        (r.position.set(n, 5.2, e), (r.rotation.y = t), o.add(r));
      }
    let s = j({
      w: 14,
      d: 10,
      h: 3,
      overhang: 1.6,
      color: re,
      curve: 0.4,
      rows: 5,
      cols: 16,
    });
    ((s.position.y = 9.5), o.add(s));
    let c = w({ text: `智慧海`, w: 2.6, h: 0.9, bg: 1780284, fg: 15257474 });
    (c.position.set(0, 7.2, 4.7),
      o.add(c),
      (t.userData.zhihuihaiBase = +i.toFixed(2)),
      (t.userData.zhihuihaiGroundHi = +n.toFixed(2)),
      (t.userData.zhihuihaiPlinthBot = +(i - a).toFixed(2)),
      (t.userData.zhihuihaiFoot = { x: 6, z: e, w: 17.6, d: 13.2 }),
      t.add(o));
  }
  {
    let e = Ee();
    ((e.name = `longCorridor`),
      t.add(e),
      (t.userData.corridorBays = e.userData.bays),
      (t.userData.corridorColumns = e.userData.columns),
      (t.userData.corridorPitch = e.userData.pitch),
      (t.userData.corridorFloorY = e.userData.floorY));
  }
  {
    let e = [];
    for (let t = -134; t <= 124; t += 4) e.push(t);
    let n = e.map((e) => {
        let t = G(e),
          n = Y(e),
          r = (r) => [e + n.lx * r, t + n.lz * r],
          i = r(0.62),
          a = r(0.06),
          o = r(-0.95),
          s = r(-4.2),
          c = r(-7.2),
          l = r(-9.6),
          u = Math.max(0.3, J(o[0], o[1]) + 0.06),
          d = Math.max(0.33999999999999997, J(s[0], s[1]) + 0.06),
          f = Math.max(0.38, J(c[0], c[1]) + 0.06),
          p = Math.max(0.44, J(l[0], l[1]) + 0.06);
        return [
          [i[0], -2.6, i[1]],
          [i[0], 0.18, i[1]],
          [a[0], 0.3, a[1]],
          [o[0], u, o[1]],
          [s[0], d, s[1]],
          [c[0], f, c[1]],
          [l[0], p, l[1]],
        ];
      }),
      i = new r(K(n, 3), q(B()));
    ((i.name = `lakeRevetment`),
      (i.receiveShadow = !0),
      (i.castShadow = !0),
      t.add(i),
      (t.userData.revetmentStations = n.length));
    let a = 0;
    for (let e = -128; e < 120; e += 10) {
      if (e > 42 && e < 62) continue;
      let n = e,
        r = e + 10,
        i = Y(n),
        o = Y(r),
        s = G(n) + i.lz * -0.2,
        c = G(r) + o.lz * -0.2,
        l = Math.hypot(r - n, c - s),
        u = D({ len: l, h: 0.92, posts: Math.max(3, Math.round(l / 2.2)) });
      (u.position.set((n + r) / 2, 0.3, (s + c) / 2),
        (u.rotation.y = Math.atan2(-(c - s), r - n)),
        t.add(u),
        a++);
    }
    ((t.userData.lakeRailingSegs = a),
      (t.userData.waterY = -1),
      (t.userData.bankLipY = 0.18));
  }
  {
    let e = 0.62,
      n = 0.785,
      r = [];
    for (let t = 0; t <= 3; t++) {
      let i = 15.049999999999999 + (t / 3) * 13;
      r.push([78 + e * i, 96 + n * i]);
    }
    for (let e = 0; e < r.length - 1; e++) {
      let [n, i] = r[e],
        [a, o] = r[e + 1],
        s = Math.hypot(a - n, o - i),
        c = Math.atan2(-(o - i), a - n),
        l = (a - n) / s,
        u = -((o - i) / s),
        d = l,
        f = (n + a) / 2,
        p = (i + o) / 2,
        m = x(s + 0.3, 3, 7.4, B(), f, -0.55, p);
      ((m.rotation.y = c),
        (m.castShadow = !0),
        (m.receiveShadow = !0),
        t.add(m));
      let h = x(s + 0.35, 0.24, 7.9, z(), f, 1.07, p);
      ((h.rotation.y = c), (h.receiveShadow = !0), t.add(h));
      for (let e of [-1, 1]) {
        let n = x(
          s + 0.36,
          0.46,
          0.62,
          B(),
          f + u * 3.55 * e,
          0.82,
          p + d * 3.55 * e,
        );
        ((n.rotation.y = c), (n.receiveShadow = !0), t.add(n));
        let r = D({ len: s, h: 0.85, posts: Math.max(3, Math.round(s / 1.6)) });
        (r.position.set(f + u * 3.5 * e, 1.19, p + d * 3.5 * e),
          (r.rotation.y = c),
          (r.name = `islandJettyRail`),
          t.add(r));
      }
    }
    let [i, a] = r[r.length - 1],
      o = -0.785,
      s = e;
    (t.add(x(8.6, 3.2, 8.6, B(), i, -0.66, a)),
      t.add(x(9.2, 0.26, 9.2, z(), i, 1.03, a)));
    for (let [r, c, l] of [
      [e * 4.4, n * 4.4, 0],
      [o * 4.4, s * 4.4, 1],
      [0.785 * 4.4, -2.728, 1],
    ]) {
      let n = l ? Math.atan2(-0.785, e) : Math.atan2(-0.62, o),
        s = x(9, 0.46, 0.62, B(), i + r, 0.82, a + c);
      ((s.rotation.y = n), (s.receiveShadow = !0), t.add(s));
      let u = D({ len: 8.2, h: 0.85, posts: 5 });
      (u.position.set(i + r, 1.19, a + c),
        (u.rotation.y = n),
        (u.name = `islandJettyRail`),
        t.add(u));
    }
    for (let r of [-1, 1])
      t.add(
        S(
          0.17,
          0.19,
          1.15,
          z(),
          i + e * 3.4 + o * 2.6 * r,
          1.3,
          a + n * 3.4 + s * 2.6 * r,
          6,
        ),
      );
    t.userData.islandJetty = r.length;
  }
  {
    let e = 17.5,
      n = G(52) + 0.35,
      r = n - 96,
      i = Math.hypot(-26, r),
      a = 78 + (-26 / i) * e * 0.94,
      o = 96 + (r / i) * e * 0.94,
      s = 2.5,
      c = Te({
        ax: 52,
        az: n,
        bx: a,
        bz: o,
        arches: 17,
        width: 8,
        deckY: s,
        hump: 1.2,
        springY: -0.5,
        bedY: -2.6,
        pierW: 1.7,
        rise: 2.35,
        railH: 1,
        mat: le(),
      });
    ((c.name = `seventeenArchBridge`), t.add(c));
    let l = (a - 52) / Math.hypot(a - 52, o - n),
      u = (o - n) / Math.hypot(a - 52, o - n),
      d = Math.atan2(-(o - n), a - 52);
    for (let [e, r, i] of [
      [52, n, -1],
      [a, o, 1],
    ]) {
      let n = e + l * i * 3,
        a = r + u * i * 3,
        o = x(9.2, 4.2, 8.6, B(), n, 0.3999999999999999, a);
      ((o.rotation.y = d), t.add(o));
      let s = x(9.7, 0.26, 9.1, z(), n, 2.52, a);
      ((s.rotation.y = d), t.add(s));
      for (let e of [-1, 1]) {
        let r = D({ len: 8.4, h: 0.98, posts: 5, mat: z() });
        (r.position.set(
          n - l * i * 4.2 + -u * e * 4.4,
          2.7,
          a - u * i * 4.2 + l * e * 4.4,
        ),
          (r.rotation.y = d + Math.PI / 2),
          t.add(r));
      }
    }
    for (let [e, r, i] of [
      [52, n, -1],
      [a, o, 1],
    ])
      for (let n = 0; n < 9; n++) {
        let a = e + l * i * (5.6 + n * 0.54),
          o = r + u * i * (5.6 + n * 0.54),
          c = x(8.4, 0.28, 0.58, z(), a, s - 0.26 * (n + 1), o);
        ((c.rotation.y = d), t.add(c));
      }
    ((t.userData.bridgeArches = c.userData.arches),
      (t.userData.bridgeSpan = +c.userData.span.toFixed(2)),
      (t.userData.bridgeLength = +c.userData.length.toFixed(1)),
      (t.userData.bridgeDeckMax = +c.userData.deckMax.toFixed(2)));
  }
  {
    let e = 17.5,
      i = 0.78,
      a = [];
    for (let t = 0; t < 28; t++) {
      let n = (t / 28) * Math.PI * 2,
        r =
          e * (1 + 0.11 * Math.sin(n * 3 + 0.7) + 0.06 * Math.sin(n * 5 + 2.1));
      a.push([78 + Math.cos(n) * r, 96 + Math.sin(n) * r * 0.88]);
    }
    let o = pe(a, i, z());
    ((o.name = `isleShore`), t.add(o));
    let s = [];
    for (let e = 0; e <= a.length; e++) {
      let t = a[e % a.length];
      s.push([
        [t[0], i, t[1]],
        [t[0], -1.8, t[1]],
      ]);
    }
    let c = new r(K(s), q(B()));
    ((c.name = `isleQuay`), (c.castShadow = !0), t.add(c));
    let l = new r(
      new g(1, 16, 8),
      new b({ color: 7768154, roughness: 1, flatShading: !0 }),
    );
    (l.scale.set(e * 1.02, 2.6, e * 0.86),
      l.position.set(78, -0.72, 96),
      (l.receiveShadow = !0),
      t.add(l));
    let u = new r(new h(e * 0.99, 0.45, 6, 26), B());
    ((u.rotation.x = Math.PI / 2),
      u.position.set(78, 0.73, 96),
      u.scale.set(1, 0.88, 1),
      t.add(u));
    let d = new p();
    (d.add(x(9, 0.8, 8, R(), 0, 0.4, 0)),
      d.add(x(6.5, 3.2, 5.2, ce(), 0, 0.8 + 1.6, 0)));
    let f = j({
      w: 7.5,
      d: 6.2,
      h: 2.4,
      overhang: 1.1,
      color: L,
      curve: 0.4,
      rows: 5,
      cols: 12,
    });
    ((f.position.y = 4), d.add(f));
    let m = w({ text: `龙王庙`, w: 2.6, h: 0.8, bg: 2042404, fg: 14201962 });
    (m.position.set(0, 3, 2.7),
      d.add(m),
      d.position.set(76, 1.83, 93),
      t.add(d));
    let _ = [5466431, 6387530].map((e) =>
      O(`plaster`, { color: e, roughness: 1, repeat: 1 }),
    );
    [
      [-6, 6, 6.4],
      [7, -4, 5.8],
      [8, 6, 5.2],
      [-8, -5, 4.6],
      [2, 8, 3.4],
    ].forEach(([e, n, r], i) => {
      t.add(P({ x: 78 + e, z: 96 + n, h: r, seed: 11 + i }));
    });
    for (let n = 0; n < 9; n++) {
      let r = (n / 9) * Math.PI * 2 + 0.4,
        i = e * 0.86;
      t.add(
        X(
          1.1 + (n % 3) * 0.5,
          _[n % 2],
          78 + Math.cos(r) * i,
          1.48 + (n % 2) * 0.3,
          96 + Math.sin(r) * i * 0.88,
        ),
      );
    }
    (t.add(Z(1.6, B(), 66, 0.5800000000000001, 101, n)),
      t.add(Z(1.2, B(), 89, 0.53, 90, n)),
      (t.userData.isleRadius = e));
  }
  {
    let e = G(-24) + 4.6;
    (t.add(x(17, 1.6, 8, B(), -24, -0.62, e)),
      t.add(x(17.6, 0.28, 8.6, z(), -24, 0.24, e)));
    for (let n = 0; n < 5; n++)
      t.add(x(7.4, 0.16, 0.86, R(), -20.6 + n * 0.86, 0.22 - n * 0.2, e - 2.9));
    for (let n of [-1, 1]) {
      t.add(S(0.16, 0.18, 1.1, z(), -24 + n * 7.2, 0.85, e + 3.2, 6));
      let r = D({ len: 8, h: 0.8, posts: 5 });
      (r.position.set(-24 + n * 8.2, 0.45, e),
        (r.rotation.y = Math.PI / 2),
        t.add(r));
    }
  }
  for (let [e, n, r, i] of [
    [40, 58, 0.4, 1.1],
    [-46, 74, -0.3, 1],
    [18, 120, 0.9, 1.2],
    [-70, 108, 0.2, 0.95],
  ]) {
    let a = C({ x: e, y: -0.85, z: n, s: i });
    ((a.rotation.y = r), t.add(a));
  }
  {
    let e = 0;
    for (let r of [-1, 1])
      for (let i = 0; i < 20; i++) {
        let i = r * (12 + n() * 92),
          a = G(i) - (11.5 + n() * 12);
        W(i, a) < 0.6 ||
          (t.add(P({ x: i, z: a, h: 6.5 + n() * 2.5, seed: 20 + e })), e++);
      }
    for (let e = 0; e < 34; e++) {
      let r = n() * Math.PI * 2,
        i = 20 + n() * 110,
        a = ve + Math.cos(r) * i,
        o = U + Math.sin(r) * i * 0.85;
      W(a, o) < 2 ||
        (Math.abs(a) < 22 && o > -100 && o < -35) ||
        t.add(P({ x: a, z: o, h: 5.5 + n() * 3, seed: 60 + e }));
    }
    t.userData.liu = e;
  }
  {
    let e = H(8419690),
      r = de(4147756, 0.3),
      i = [5466431, 6387530, 4676659, 7044938].map((e) =>
        O(`plaster`, { color: e, roughness: 1, repeat: 1 }),
      ),
      a = 0,
      o = 0;
    for (let i = 0; i < 420 && a < 42; i++) {
      let i = -120 + n() * 240,
        o = -150 + n() * 140,
        s = W(i, o);
      if (s < 4 || s > 43 || (Math.abs(i) < 18 && o > -104 && o < -50))
        continue;
      let c = 1.5 + n() * 2.2,
        l = Z(c, e, i, s + c * 0.18, o, n);
      (t.add(l), a++, r.add(i, s + 0.06, o, c * 1.7, 0.62));
    }
    for (let e = 0; e < 1100 && o < 240; e++) {
      let r = n() * Math.PI * 2,
        a = 22 + n() * 118,
        s = ve + Math.cos(r) * a,
        c = U + Math.sin(r) * a * 0.9,
        l = W(s, c);
      if (l < 1.5 || l > 43 || (Math.abs(s) < 16 && c > -108 && c < -48))
        continue;
      let u = 0.95 + n() * 1.9,
        d = X(u, i[e % 4], s, l + u * 0.44, c);
      (d.scale.set(1.15, 0.6 + n() * 0.3, 1.05), t.add(d), o++);
    }
    for (let r = 0; r < 18; r++) {
      let a = (r / 18) * Math.PI * 2 + 0.22,
        o = 26.5 + (r % 3) * 1.7,
        s = Math.cos(a) * o,
        c = -88 + Math.sin(a) * o,
        l = W(s, c);
      (t.add(Z(1.3 + (r % 4) * 0.4, e, s, l - 0.3, c, n)),
        r % 2 == 0 && t.add(X(1.2 + (r % 3) * 0.5, i[r % 4], s, l + 0.45, c)));
    }
    ((t.userData.hillRocks = a),
      (t.userData.hillShrubs = o),
      r.count() && t.add(r.buildMesh(`contactShadowHill`)));
  }
  {
    let e = 0,
      n = 0,
      r = 0,
      i = O(`plaster`, { color: 15326394, roughness: 0.65 }),
      a = B(),
      o = [4877116, 5667394, 6457162];
    for (let s = -52, c = 0; s <= 56; s += 9.5, c++) {
      let l = Y(s),
        u = (e) => [s + l.lx * e, G(s) + l.lz * e],
        d = u(-1.1),
        f = J(d[0], d[1]) + 0.02,
        m = new p();
      if (
        (m.add(x(0.5, 0.46, 0.5, B(), 0, 0.23, 0)),
        m.add(x(0.17, 1.75, 0.17, B(), 0, 1.33, 0)),
        m.add(x(0.56, 0.66, 0.56, i, 0, 2.5, 0)),
        m.add(x(0.78, 0.17, 0.78, B(), 0, 2.9, 0)),
        m.position.set(d[0], f, d[1]),
        (m.rotation.y = l.ang),
        t.add(m),
        e++,
        c % 2 == 1)
      ) {
        let e = u(-2.25),
          r = J(e[0], e[1]),
          i = x(1.7, 0.16, 0.42, z(), e[0], r + 0.44, e[1]);
        ((i.rotation.y = l.ang), t.add(i));
        let o = x(1.5, 0.3, 0.22, a, e[0], r + 0.22, e[1]);
        ((o.rotation.y = l.ang), t.add(o), n++);
      } else {
        let e = u(-2.15),
          n = J(e[0], e[1]),
          i = x(1.05, 0.34, 1.05, a, e[0], n + 0.17, e[1]);
        ((i.rotation.y = l.ang),
          t.add(i),
          t.add(
            X(
              0.52,
              new b({ color: o[c % 3], roughness: 1, flatShading: !0 }),
              e[0],
              n + 0.62,
              e[1],
            ),
          ),
          r++);
      }
      if (c % 3 == 0) {
        let e = u(-0.55),
          n = u(-2.6),
          r = x(
            4.6,
            0.06,
            Math.hypot(n[0] - e[0], n[1] - e[1]),
            z(),
            (e[0] + n[0]) / 2,
            Math.max(J(e[0], e[1]), J(n[0], n[1])) + 0.03,
            (e[1] + n[1]) / 2,
          );
        ((r.rotation.y = l.ang + Math.PI / 2), t.add(r));
      }
    }
    ((t.userData.lakesideLamps = e),
      (t.userData.lakesideBenches = n),
      (t.userData.lakesidePlanters = r));
  }
  return ((t.userData.people = 0), t.add(ee({ cx: 0, cz: 40 })), I(t), t);
}
function K(e, t = 1) {
  let n = [],
    r = [],
    i = e.length,
    o = e[0].length;
  for (let a = 0; a < i - 1; a++)
    for (let i = 0; i < o - 1; i++) {
      let s = e[a][i],
        c = e[a][i + 1],
        l = e[a + 1][i + 1],
        u = e[a + 1][i],
        d = a * t,
        f = (a + 1) * t,
        p = i / (o - 1),
        m = (i + 1) / (o - 1);
      (n.push(s[0], s[1], s[2], c[0], c[1], c[2], l[0], l[1], l[2]),
        r.push(d, p, d, m, f, m),
        n.push(s[0], s[1], s[2], l[0], l[1], l[2], u[0], u[1], u[2]),
        r.push(d, p, f, m, f, p));
    }
  let s = new d();
  return (
    s.setAttribute(`position`, new a(n, 3)),
    s.setAttribute(`uv`, new a(r, 2)),
    s.computeVertexNormals(),
    s
  );
}
function q(e) {
  let t = e.clone();
  return ((t.side = 2), t);
}
function J(e, t) {
  let n = G(e) - t;
  if (n <= 0) return W(e, t);
  let r = 0.16 + 0.1 * Math.min(1, n / 2),
    i = W(e, t);
  return i > r ? i : r;
}
function Y(e) {
  let t = G(e + 0.5) - G(e - 0.5),
    n = Math.hypot(1, t);
  return { lx: -t / n, lz: 1 / n, ang: Math.atan2(-t, 1) };
}
function we({
  x: e = 0,
  z0: t,
  z1: n,
  y0: r,
  y1: i,
  w: a = 8,
  H: o = W,
  mat: s = null,
}) {
  let c = new p();
  c.name = `terrainStairs`;
  let l = s || z(),
    u = Math.max(1, Math.ceil(Math.abs(i - r) / 0.34)),
    d = (n - t) / u;
  for (let s = 0; s < u; s++) {
    let f = (s + 0.5) / u,
      p = t + (n - t) * f,
      m = r + (i - r) * f,
      h = Math.min(o(e - a / 2, p), o(e, p), o(e + a / 2, p)),
      g = Math.max(0.26, m - h + 0.9);
    c.add(x(a, g, Math.abs(d) * 1.04, l, e, m - g / 2, p));
  }
  let f = i - r,
    m = Math.abs(n - t),
    h = Math.atan2(-f, m);
  for (let o of [-1, 1]) {
    let s = x(
      0.4,
      0.18,
      Math.hypot(f, m) + 0.4,
      B(),
      e + o * (a / 2 + 0.2),
      (r + i) / 2 + 0.08,
      (t + n) / 2,
    );
    ((s.rotation.x = h), c.add(s));
  }
  return ((c.userData.steps = u), c);
}
function Te({
  ax: t,
  az: i,
  bx: a,
  bz: o,
  arches: c = 17,
  width: l = 8,
  deckY: u = 1.15,
  springY: d = -0.85,
  bedY: f = -1.25,
  pierW: m = 1.2,
  rise: h = 1.7,
  hump: g = 0,
  railH: _ = 0.85,
  mat: v = null,
}) {
  let y = a - t,
    S = o - i,
    C = Math.hypot(y, S),
    w = C / c,
    T = Math.max(1, w - m),
    E = T / 2,
    O = (e) => u + g * Math.sin(Math.PI * Math.min(1, Math.max(0, e))),
    k = g > 0 ? Math.max(8, c) : 1,
    A = new e();
  (A.moveTo(0, f), A.lineTo(0, O(0)));
  for (let e = 1; e <= k; e++) A.lineTo((C * e) / k, O(e / k));
  (A.lineTo(C, f), A.closePath());
  for (let e = 0; e < c; e++) {
    let t = w * (e + 0.5),
      n = new s();
    (n.moveTo(t - E, f),
      n.lineTo(t - E, d),
      n.absellipse(t, d, E, h, Math.PI, 0, !0),
      n.lineTo(t + E, f),
      A.holes.push(n));
  }
  let j = new n(A, { depth: l, bevelEnabled: !1, curveSegments: 10 });
  (j.translate(0, 0, -l / 2), j.computeVertexNormals());
  let M = new p(),
    N = v || le(),
    P = new r(j, N);
  ((P.castShadow = !0), (P.receiveShadow = !0), M.add(P));
  let F = K(
      [
        Array.from({ length: k + 1 }, (e, t) => {
          let n = t / k;
          return [C * n, O(n) + 0.06, -(l / 2 + 0.17)];
        }),
        Array.from({ length: k + 1 }, (e, t) => {
          let n = t / k;
          return [C * n, O(n) + 0.06, l / 2 + 0.17];
        }),
      ],
      4,
    ),
    I = new r(F, z());
  ((I.receiveShadow = !0), M.add(I));
  {
    let e = new b({
      color: 7170140,
      roughness: 1,
      metalness: 0,
      transparent: !0,
      opacity: 0.72,
      side: 2,
    });
    for (let t of [-1, 1]) {
      let n = [],
        i = [];
      for (let e = 0; e <= k; e++) {
        let r = e / k;
        (n.push([C * r, O(r) + 0.04, t * (l / 2 + 0.16)]),
          i.push([C * r, O(r) - 0.46, t * (l / 2 + 0.02)]));
      }
      let a = new r(K([n, i], 4), e);
      ((a.name = `bridgeCornice`), M.add(a));
    }
  }
  if (_ > 0) {
    let e = new b({ color: 10327429, roughness: 1, metalness: 0 }),
      t = Math.max(6, Math.round(C / 7));
    for (let n = 1; n < t; n++) {
      let r = n / t,
        i = x(0.22, 0.07, l - 0.5, e, C * r, O(r) + 0.04, 0);
      ((i.name = `bridgeDeckSeam`), M.add(i));
    }
    let n = g > 0 ? Math.max(6, Math.round(C / 9)) : 1,
      r = C / n;
    for (let e = 0; e < n; e++) {
      let t = e / n,
        i = (e + 1) / n,
        a = (t + i) / 2,
        o = O(t),
        s = (O(i) - o) / r;
      for (let e of [-1, 1]) {
        let t = D({
          len: r * 1.02,
          h: _,
          posts: Math.max(2, Math.round(r / 1.7)),
          mat: B(),
        });
        ((t.name = `bridgeRailing`),
          t.scale.set(1, 1.15, 1.7),
          t.position.set(C * a, O(a) + 0.1, e * (l / 2 - 0.16)),
          (t.rotation.z = Math.atan(s)),
          M.add(t));
      }
    }
  }
  return (
    M.position.set(t, 0, i),
    (M.rotation.y = Math.atan2(-S, y)),
    (M.userData = {
      arches: c,
      length: C,
      span: T,
      pier: m,
      deckY: u,
      hump: g,
      deckMax: u + g,
      rise: h,
      springY: d,
    }),
    M
  );
}
function Ee() {
  let e = new p(),
    t = 2.49,
    n = [];
  for (let e = 0; e <= 45; e++) {
    let r = -56 + t * e,
      i = G(r) - 5,
      a = Y(r);
    n.push({ x: r, z: i, lx: a.lx, lz: a.lz, ang: a.ang });
  }
  let i = (e, t) => [e.x + e.lx * t, e.z + e.lz * t],
    a = -99;
  for (let e of n)
    for (let t of [-2.4, 0, 2.4]) {
      let n = i(e, t);
      a = Math.max(a, J(n[0], n[1]));
    }
  let o = a + 0.42,
    s = o + 2.68;
  {
    let t = n.map((e) => {
        let t = i(e, -2.3),
          n = i(e, 2.3);
        return [
          [t[0], -0.5, t[1]],
          [t[0], o, t[1]],
          [n[0], o, n[1]],
          [n[0], -0.5, n[1]],
        ];
      }),
      a = new r(K(t, 2), q(B()));
    ((a.name = `corridorBase`),
      (a.receiveShadow = !0),
      (a.castShadow = !0),
      e.add(a));
  }
  let c = oe();
  for (let t of n)
    for (let n of [-1.85, 1.85]) {
      let r = i(t, n);
      e.add(S(0.17, 0.21, 2.68, c, r[0], o + 1.34, r[1], 8));
    }
  let l = se(),
    u = z();
  for (let t = 0; t < 45; t++) {
    let r = n[t],
      i = n[t + 1],
      a = (r.x + i.x) / 2,
      c = (r.z + i.z) / 2,
      d = Math.hypot(i.x - r.x, i.z - r.z),
      f = r.ang;
    for (let t of [-1.85, 1.85]) {
      let n = a + ((r.lx + i.lx) / 2) * t,
        p = c + ((r.lz + i.lz) / 2) * t,
        m = x(d - 0.08, 0.42, 0.26, l, n, s, p);
      ((m.rotation.y = f), e.add(m));
      let h = x(d - 0.3, 0.34, 0.06, l, n, s - 0.44, p);
      ((h.rotation.y = f), e.add(h));
      let g = x(d - 0.22, 0.13, 0.46, u, n, o + 0.52, p);
      ((g.rotation.y = f), e.add(g));
      let _ = x(d - 0.22, 0.1, 0.1, l, n, o + 0.26, p);
      ((_.rotation.y = f), e.add(_));
    }
  }
  {
    let t = [
        [-3.25, 0.02],
        [-2.85, 0.2],
        [-1.4, 0.64],
        [0, 0.82],
        [1.4, 0.64],
        [2.85, 0.2],
        [3.25, 0.02],
      ],
      a = n.map((e) =>
        t.map(([t, n]) => {
          let r = i(e, t);
          return [r[0], s + 0.1 + n, r[1]];
        }),
      ),
      o = new r(K(a, 2), q(ae(L)));
    ((o.name = `corridorRoof`),
      (o.castShadow = !0),
      (o.receiveShadow = !0),
      e.add(o));
    let c = n.map((e) => {
        let t = i(e, -0.26),
          n = i(e, 0.26);
        return [
          [t[0], s + 0.94, t[1]],
          [n[0], s + 0.94, n[1]],
        ];
      }),
      l = new r(K(c, 2), q(ae(7170658)));
    ((l.name = `corridorRidge`), e.add(l));
  }
  return (
    (e.userData = {
      bays: 45,
      columns: 92,
      pitch: t,
      floorY: +o.toFixed(2),
      inset: 5,
      span: 4.6,
    }),
    e
  );
}
function X(e, t, n, i, a) {
  let o = new r(new f(e, 0), t);
  return (
    (o.name = `shrub`),
    o.position.set(n, i, a),
    (o.castShadow = !0),
    (o.receiveShadow = !0),
    o
  );
}
function Z(e, n, i, a, o, s) {
  let c = ue(new t(e, 1)),
    l = new r(c, n);
  return (
    (l.name = `boulder`),
    l.position.set(i, a, o),
    l.scale.set(1.25 + s() * 0.5, 0.45 + s() * 0.3, 0.9 + s() * 0.4),
    l.rotation.set((s() - 0.5) * 0.5, s() * 3.1, (s() - 0.5) * 0.5),
    (l.castShadow = !0),
    (l.receiveShadow = !0),
    l
  );
}
var Q = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - 2 * r);
};
function De(e, t, n) {
  let r = new p();
  r.name = `gubeiTown`;
  let i = O(`stone`, { color: 11905944, roughness: 0.96, repeat: 10 });
  r.add(x(124, 0.24, 50, i, 0, 2.3200000000000003, 110));
  let a = (e) =>
      116 + 4.2 * Math.sin(e * 0.055 + 0.3) + 1.6 * Math.sin(e * 0.13 - 1),
    o = [],
    s = [];
  for (let e = -60; e <= 60; e += 6) {
    let t = 4.6 + 0.9 * Math.sin(e * 0.09 + 0.7);
    (o.push([e, a(e) - t - 0.7]), s.push([e, a(e) - t]));
  }
  for (let e = 60; e >= -60; e -= 6) {
    let t = 4.6 + 0.9 * Math.sin(e * 0.09 + 0.7);
    (o.push([e, a(e) + t + 0.7]), s.push([e, a(e) + t]));
  }
  r.add(
    pe(o, 2.47, O(`stone`, { color: 10327171, roughness: 0.95, repeat: 6 })),
  );
  let c = pe(
    s,
    2.5100000000000002,
    new b({ color: 5014928, roughness: 0.24, metalness: 0.12 }),
  );
  ((c.name = `townRiver`), r.add(c));
  let l = [12168857, 11576720, 12695458],
    u = 0,
    d = (e, t, n, i, a, o) => {
      let s = new p(),
        c = O(`brick`, { color: l[u % 3], roughness: 0.94, repeat: 1.4 }),
        d = O(`wood`, { color: 5913126, roughness: 0.88, repeat: 1 }),
        f = O(`stone`, { color: 10984843, roughness: 0.95, repeat: 2 });
      (s.add(x(n + 0.5, 0.5, i + 0.5, f, 0, 2.45, 0)),
        s.add(x(n, a, i, c, 0, 2.7 + a / 2, 0)),
        s.add(x(1.25, 2.1, 0.14, d, n * 0.06, 3.75, i / 2 + 0.04)));
      for (let e of [-1, 1])
        s.add(
          x(
            Math.min(1.5, n * 0.24),
            1,
            0.14,
            d,
            e * n * 0.3,
            4.45,
            i / 2 + 0.04,
          ),
        );
      let m = j({
        w: n + 0.7,
        d: i + 0.7,
        h: 1.55,
        overhang: 0.45,
        color: L,
        curve: 0.32,
        rows: 3,
        cols: Math.max(5, Math.round(n / 1.2)),
      });
      (m.position.set(0, 2.7 + a, 0),
        s.add(m),
        s.position.set(e, 0, t),
        (s.rotation.y = o > 0 ? 0 : Math.PI),
        r.add(s),
        u++);
    },
    f = -54;
  for (; f < 54;) {
    let e = 6.2 + n() * 2.6,
      t = f + e / 2;
    if (t + e / 2 > 56) break;
    let r = 6.2 + n() * 1.8,
      i = 3.3 + n() * 1.1;
    (Math.abs(t + 26) > 5.5 &&
      Math.abs(t - 20) > 5.5 &&
      d(t, a(t) - 5.4 - 1.55 - r / 2, e, r, i, 1),
      (f += e + 0.5));
  }
  for (f = -51; f < 54;) {
    let e = 6 + n() * 2.8,
      t = f + e / 2;
    if (t + e / 2 > 56) break;
    let r = 6 + n() * 1.8,
      i = 3.2 + n() * 1.2;
    (Math.abs(t + 26) > 5.5 &&
      Math.abs(t - 20) > 5.5 &&
      d(t, a(t) + 5.4 + 1.55 + r / 2, e, r, i, -1),
      (f += e + 0.55));
  }
  let m = O(`stone`, { color: 11774354, roughness: 0.95, repeat: 3 });
  for (let e of [-26, 20]) {
    let t = a(e),
      n = new p();
    n.add(x(4.6, 0.42, 13.2, m, 0, 2.75, 0));
    for (let e of [-1, 1])
      (n.add(x(0.28, 0.62, 13.2, m, e * 2.05, 3.25, 0)),
        n.add(x(0.4, 1, 0.4, m, e * 2.05, 3.4000000000000004, -6.3)),
        n.add(x(0.4, 1, 0.4, m, e * 2.05, 3.4000000000000004, 6.3)),
        n.add(x(0.9, 1.4, 1, m, e * 1.7, 2.3000000000000003, 0)));
    (n.position.set(e, 0, t), r.add(n));
  }
  let h = [5136952, 6058308].map((e) =>
      O(`plaster`, { color: e, roughness: 0.95, repeat: 1 }),
    ),
    g = O(`wood`, { color: 6046502, roughness: 0.95, repeat: 1 });
  for (let e = 0; e < 12; e++) {
    let t = -56 + e * 10.3;
    if (Math.abs(t + 26) < 4.2 || Math.abs(t - 20) < 4.2) continue;
    let n = e % 2 ? 1 : -1,
      i = a(t) + n * 6.4;
    (r.add(S(0.16, 0.24, 2.4, g, t, 3.4000000000000004, i, 6)),
      r.add(X(2 + (e % 3) * 0.35, h[e % 2], t, 5.300000000000001, i)));
  }
  (e.add(r), (e.userData.townHouses = u), (e.userData.townRivers = 1));
}
function Oe(e, t) {
  let { H: n, wp: r, N: i, rng: a } = t,
    o = H(9077618),
    s = V(9406842, 2),
    c = t.contactShadowBatch(3949096, 0.3),
    l = [
      [0.34, 0.05],
      [0.57, 0.045],
      [0.78, 0.045],
    ];
  for (let [t, u] of l) {
    let l = Math.round(t * i),
      d = r[l],
      f = r[Math.min(i, l + 2)],
      p = Math.atan2(f.x - d.x, f.z - d.z);
    for (let t = 0; t < 9; t++) {
      let r = (a() - 0.5) * u * 2.6 * 200,
        i = (a() - 0.5) * 11,
        l = d.x + Math.cos(p) * r + Math.sin(p) * i,
        f = d.z - Math.sin(p) * r + Math.cos(p) * i,
        m = n(l, f);
      if (t < 4) {
        let t = 1.2 + a() * 1.6,
          n = 0.7 + a() * 1.1,
          r = 1.2 + a() * 1.4,
          i = x(t, n, r, s, l, m + n * 0.32, f);
        (i.rotation.set((a() - 0.5) * 0.5, a() * 3.14, (a() - 0.5) * 0.5),
          (i.castShadow = !0),
          e.add(i),
          c.add(l, m + 0.06, f, Math.max(t, r) * 0.62, 0.8));
      } else {
        let t = 0.7 + a() * 1.3;
        (e.add(Z(t, o, l, m - t * 0.35, f, a)),
          c.add(l + 0.25, m + 0.06, f + 0.3, t * 1.05, 0.72));
      }
    }
  }
  (e.add(c.buildMesh(`contactShadowRuin`)), (e.userData.ruinGaps = l.length));
}
var ke = {
  badaling: {
    name: `bj-greatwall`,
    seed: 20261203,
    path: (e) => ({
      x: -108 + 216 * e,
      z:
        44 * Math.sin(e * Math.PI * 1.75 - 0.15) -
        7 * Math.sin(e * Math.PI * 3.5),
    }),
    crest: (e) =>
      50 +
      16 * Math.sin(e * Math.PI * 2.1 - 0.5) +
      4 * Math.sin(e * Math.PI * 5),
    fallR: 96,
    edgeR: 185,
    edgeW: 55,
    noiseA: 6,
    noiseB: 2,
    bandColors: [6384967, 7306315, 7764816, 8222809],
    bandT: { low: 2.4, grass: 14, grassSl: 6, rock: 52, rockSl: 5 },
    valleyColor: 7176014,
    wall: {
      bot: () => 3.4,
      top: () => 2.25,
      wh: (e) => 6 + 1 * Math.sin(e * Math.PI * 3 + 0.4),
    },
    towers: [{ t: 0.14 }, { t: 0.4 }, { t: 0.66 }, { t: 0.9 }],
    platform: { t: 0.53 },
    hike: { t: 0.3, z0: 74, z1: 6, xoff: 1.2, steps: 46 },
    pines: { max: 95, tries: 320 },
    bushes: { max: 210, tries: 1500 },
    rocks: { max: 44, tries: 420 },
    boulders: { max: 40, tries: 240 },
    endPiers: !0,
  },
  mutianyu: {
    name: `bj-mutianyu`,
    seed: 20261211,
    path: (e) => ({
      x: -110 + 220 * e,
      z:
        32 * Math.sin(e * Math.PI * 1.55 - 0.25) +
        8 * Math.sin(e * Math.PI * 3.1 + 0.6),
    }),
    crest: (e) =>
      29 +
      32 * (Math.abs(e - 0.5) * 2) ** 1.12 +
      5 * Math.sin(e * Math.PI * 4.6 + 0.9) * Math.abs(e - 0.5) * 2,
    fallR: 92,
    edgeR: 185,
    edgeW: 55,
    noiseA: 6,
    noiseB: 2,
    bandColors: [6253381, 7109705, 8158544, 8354652],
    bandT: { low: 2.4, grass: 15, grassSl: 6, rock: 48, rockSl: 5 },
    valleyColor: 7044427,
    wall: {
      bot: () => 3.4,
      top: () => 2.25,
      wh: (e) => 6.2 + 0.8 * Math.sin(e * Math.PI * 4.2 + 0.3),
    },
    dualMerlons: !0,
    towers: [
      { t: 0.08, plaque: `大角楼` },
      { t: 0.2, plaque: `慕字一号` },
      { t: 0.33, plaque: `慕字四号` },
      { t: 0.5, w: 16.2, d: 9.4, h: 10.4, roofs: 3, plaque: `正关台` },
      { t: 0.68, plaque: `慕字十五号` },
      { t: 0.84, plaque: `二十号敌楼` },
      { t: 0.95, plaque: `牛犄角边` },
    ],
    platform: null,
    hike: { t: 0.52, z0: 76, z1: 7, xoff: 1.4, steps: 44 },
    pines: { max: 140, tries: 580, autumn: 28, hMin: 4.4, hVar: 4.6 },
    bushes: { max: 250, tries: 1700 },
    rocks: { max: 40, tries: 420 },
    boulders: { max: 36, tries: 240 },
    endPiers: !0,
  },
  simatai: {
    name: `bj-simatai`,
    seed: 20261218,
    path: (e) => ({
      x: -104 + 208 * e,
      z:
        22 * Math.sin(e * Math.PI * 1.15 - 0.25) +
        6 * Math.sin(e * Math.PI * 3 + 1.2),
    }),
    crest: (e) =>
      55 +
      13 * Math.sin(e * Math.PI * 1.6 + 0.3) +
      12 * Math.exp(-(((e - 0.64) / 0.075) ** 2)) +
      6 * Math.exp(-(((e - 0.36) / 0.06) ** 2)),
    fallR: 82,
    edgeR: 185,
    edgeW: 55,
    noiseA: 5,
    noiseB: 1.6,
    heightMod: (e, t, n) => {
      let r =
        Math.min(1, Math.max(0, (66 - Math.abs(t)) / 12)) *
        (Math.min(1, Math.max(0, (136 - n) / 12)) *
          Math.min(1, Math.max(0, (n - 84) / 10)));
      return e * (1 - r) + 2.2 * r;
    },
    bandColors: [6319174, 7175242, 8026448, 8288344],
    bandT: { low: 2.4, grass: 15, grassSl: 6, rock: 46, rockSl: 5 },
    valleyColor: 7044170,
    wall: {
      bot: (e) => 3.4 - 1.5 * Q(0.58, 0.64, e) + 1.5 * Q(0.9, 0.95, e),
      top: (e) => 2.25 - 1.1 * Q(0.58, 0.64, e) + 1.1 * Q(0.9, 0.95, e),
      wh: (e) =>
        5.6 +
        0.7 * Math.sin(e * Math.PI * 4 + 0.5) -
        0.5 * Q(0.58, 0.64, e) * (1 - Q(0.9, 0.95, e)),
    },
    merlonOuter: (e) => !(e > 0.62 && e < 0.9),
    towers: [
      { t: 0.09, w: 8.6, d: 8.6, h: 9.6, plaque: `司马台` },
      { t: 0.26, w: 8.8, d: 8.8, h: 10, plaque: `将军楼` },
      { t: 0.43, w: 8.4, d: 8.4, h: 10, plaque: `猫眼楼` },
      { t: 0.64, w: 8.6, d: 8.6, h: 12.4, plaque: `望京楼` },
      { t: 0.78, w: 6.6, d: 6.6, h: 8.4, plaque: `仙女楼`, tower: !1 },
      { t: 0.94, w: 8.8, d: 8.8, h: 9.8, plaque: `聚仙楼` },
    ],
    platform: null,
    hike: { t: 0.43, z0: 66, z1: 6, xoff: 1.6, steps: 40 },
    pines: { max: 70, tries: 400, minD: 8, maxD: 90, eastThin: 0.3 },
    bushes: { max: 160, tries: 1300, minH: 4.2 },
    rocks: { max: 56, tries: 480 },
    boulders: { max: 44, tries: 240 },
    endPiers: !0,
    town: De,
  },
  jiankou: {
    name: `bj-jiankou`,
    seed: 20261225,
    path: (e) => ({
      x: -104 + 208 * e,
      z:
        36 * Math.sin(e * Math.PI * 1.5 + 0.05) +
        9 * Math.sin(e * Math.PI * 3.4 + 0.8),
    }),
    crest: (e) =>
      48 +
      12 * Math.sin(e * Math.PI * 2 + 0.1) +
      15 * Math.exp(-(((e - 0.86) / 0.085) ** 2)) +
      9 * Math.exp(-(((e - 0.42) / 0.07) ** 2)) +
      7 * Math.exp(-(((e - 0.2) / 0.07) ** 2)),
    fallR: 88,
    edgeR: 185,
    edgeW: 55,
    noiseA: 8,
    noiseB: 3.2,
    bandColors: [6449992, 7304780, 8223314, 8682590],
    bandT: { low: 2.4, grass: 15, grassSl: 6, rock: 46, rockSl: 5 },
    valleyColor: 7174224,
    wall: {
      bot: () => 3.3,
      top: () => 2.2,
      wh: (e) => {
        let t = 6 + 0.8 * Math.sin(e * Math.PI * 3.4 + 0.6),
          n = 1;
        for (let t of [0.34, 0.57, 0.78]) {
          let r = Math.abs(e - t) / 0.045;
          r < 1 && (n = Math.min(n, 0.18 + 0.82 * r * r));
        }
        return t * n;
      },
    },
    merlonKeep: (e, t) => {
      if ([0.34, 0.57, 0.78].some((t) => Math.abs(e - t) < 0.055)) return !1;
      let n = Math.sin(t * 12.9898 + e * 78.233) * 43758.5453;
      return n - Math.floor(n) > 0.42;
    },
    towers: [
      { t: 0.015, w: 8.8, d: 8.8, h: 9.8, plaque: `西大墙楼` },
      { t: 0.2, w: 8.6, d: 8.6, h: 10, plaque: `天梯` },
      { t: 0.42, w: 9.2, d: 9.2, h: 10.2, plaque: `鹰飞倒仰` },
      { t: 0.62, w: 8.6, d: 8.6, h: 10.4, plaque: `涧口` },
      { t: 0.86, w: 10.2, d: 10.2, h: 11.4, plaque: `正北楼` },
      { t: 0.985, w: 8.6, d: 8.6, h: 9.6, plaque: `牛犄角边` },
    ],
    platform: null,
    hike: null,
    pines: {
      max: 44,
      tries: 380,
      minD: 8,
      maxD: 84,
      leafCols: [3821360, 4545078],
    },
    bushes: {
      max: 190,
      tries: 1500,
      bushColors: [5923904, 7040837, 5003318, 7696454],
    },
    rocks: { max: 70, tries: 520 },
    boulders: { max: 56, tries: 260 },
    endPiers: !1,
    extra: Oe,
  },
};
function $(e, t) {
  let n = new p();
  n.name = t.name;
  let i = fe(t.seed),
    s = [];
  for (let e = 0; e <= 140; e++) {
    let n = e / 140,
      r = t.path(n);
    s.push({ x: r.x, z: r.z, t: n });
  }
  let l = (e) => t.crest(e);
  function u(e, t) {
    let n = 1 / 0,
      r = 0,
      i = 0;
    for (let a = 0; a < s.length - 1; a++) {
      let o = s[a],
        c = s[a + 1],
        l = c.x - o.x,
        u = c.z - o.z,
        d = l * l + u * u || 1,
        f = ((e - o.x) * l + (t - o.z) * u) / d;
      f = f < 0 ? 0 : f > 1 ? 1 : f;
      let p = o.x + l * f,
        m = o.z + u * f,
        h = (e - p) * (e - p) + (t - m) * (t - m);
      h < n && ((n = h), (r = a), (i = f));
    }
    return { d: Math.sqrt(n), t: (r + i) / 140 };
  }
  function f(e, n) {
    let r = u(e, n),
      i = Math.max(0, 1 - r.d / t.fallR) ** 1.3,
      a = 5 + (l(r.t) - 5) * i;
    ((a +=
      (t.noiseA ?? 6) *
      Math.sin(e * 0.021 + 1.3) *
      Math.cos(n * 0.017 - 0.6) *
      i),
      (a += (t.noiseB ?? 2) * Math.sin(e * 0.09) * Math.sin(n * 0.11) * i),
      t.heightMod && (a = t.heightMod(a, e, n, r)));
    let o = Math.hypot(e, n),
      s = Math.min(1, Math.max(0, (t.edgeR - o) / t.edgeW)),
      c = s * s * (3 - 2 * s);
    return ((a = a * c + 0.05 * (1 - c)), a);
  }
  let m = t.bandColors,
    h = t.bandT,
    g = m.map((e) => new b({ color: e, roughness: 1 }));
  (n.add(
    me({
      w: 380,
      d: 380,
      segX: 200,
      segZ: 190,
      cx: 0,
      cz: 0,
      height: f,
      bands: [
        { test: (e) => e < h.low, mat: g[0] },
        {
          test: (e, t, n, r) => e + he(n, r) < h.grass - t * h.grassSl,
          mat: g[1],
        },
        {
          test: (e, t, n, r) => e + he(n * 1.6, r) < h.rock + t * h.rockSl,
          mat: g[2],
        },
        { test: () => !0, mat: g[3] },
      ],
    }),
  ),
    (n.userData.gwBands = g.length));
  let _ = new r(
    new o(1800, 1800),
    O(`plaster`, { color: t.valleyColor ?? 7176014, roughness: 1, repeat: 90 }),
  );
  ((_.rotation.x = -Math.PI / 2),
    (_.position.y = -0.45),
    (_.receiveShadow = !0),
    (_.name = `groundApron`),
    n.add(_));
  let v = ge(
    e,
    (() => {
      let t = 0,
        n = 0,
        r = 0;
      for (let i of (e && e.elements) || [])
        for (let e of i.geometry || [])
          e && e.lat != null && ((t += e.lat), (n += e.lon), r++);
      return r ? [t / r, n / r] : [40.3629, 116.0219];
    })(),
    168,
    f,
    { width: 2, minH: 2 },
  );
  v && n.add(v);
  let C = s.map((e) => ({
    x: e.x,
    z: e.z,
    t: e.t,
    y: f(e.x, e.z),
    wh: t.wall.wh(e.t),
    wb: t.wall.bot(e.t),
    wt: t.wall.top(e.t),
  }));
  {
    let e = [0];
    for (let t = 1; t < C.length; t++) {
      let n = C[t - 1],
        r = C[t];
      e.push(e[t - 1] + Math.hypot(r.x - n.x, r.z - n.z));
    }
    let t = new Map(),
      i = (e, n, r) => {
        let i = t.get(e);
        i || ((i = { pos: [], uv: [] }), t.set(e, i));
        for (let e = 0; e < n.length; e++)
          (i.pos.push(n[e][0], n[e][1], n[e][2]), i.uv.push(r[e][0], r[e][1]));
      },
      o = (e) => (e < 0.2 || e > 0.8 ? 0 : e < 0.34 || e > 0.66 ? 1 : 2);
    for (let t = 0; t < C.length - 1; t++) {
      let n = C[t],
        r = C[t + 1],
        a = r.x - n.x,
        s = r.z - n.z,
        c = Math.hypot(a, s) || 1;
      ((a /= c), (s /= c));
      let l = -s,
        u = a,
        d = e[t] * 0.34,
        f = e[t + 1] * 0.34,
        p = [n.x + l * n.wb, n.y + -6, n.z + u * n.wb],
        m = [n.x - l * n.wb, n.y + -6, n.z - u * n.wb],
        h = [r.x + l * r.wb, r.y + -6, r.z + u * r.wb],
        g = [r.x - l * r.wb, r.y + -6, r.z - u * r.wb],
        _ = [n.x + l * n.wt, n.y + n.wh, n.z + u * n.wt],
        v = [n.x - l * n.wt, n.y + n.wh, n.z - u * n.wt],
        y = [r.x + l * r.wt, r.y + r.wh, r.z + u * r.wt],
        b = [r.x - l * r.wt, r.y + r.wh, r.z - u * r.wt],
        x = o(n.t),
        S = (e, t, n, r, a, o, s = x) => {
          i(
            s,
            [e, t, n, e, n, r],
            [
              [d, a],
              [f, a],
              [f, o],
              [d, a],
              [f, o],
              [d, o],
            ],
          );
        },
        w = (n.wh + 1.3) * 0.34;
      (S(_, y, b, v, 0, (n.wt + r.wt) * 0.34, x + 3),
        S(p, h, y, _, 0, w),
        S(m, v, b, g, w, 0));
    }
    let s = [
        V(10261636, 1.1),
        V(10261636, 3.2),
        V(10261636, 6),
        V(8682344, 1.1),
        V(8682344, 3.2),
        V(8682344, 6),
      ],
      c = [
        `wallBodyFar`,
        `wallBodyMid`,
        `wallBodyNear`,
        `wallWalkFar`,
        `wallWalkMid`,
        `wallWalkNear`,
      ];
    for (let [e, i] of t) {
      let t = new d();
      (t.setAttribute(`position`, new a(i.pos, 3)),
        t.setAttribute(`uv`, new a(i.uv, 2)),
        t.computeVertexNormals());
      let o = s[e].clone();
      o.side = 2;
      let l = new r(t, o);
      ((l.castShadow = !0),
        (l.receiveShadow = !0),
        (l.name = c[e]),
        n.add(l),
        e === 2 && (l.userData.isNear = !0));
    }
    ((n.userData.wallWalkBands = 3), (n.userData.wallLength = e[e.length - 1]));
  }
  if (t.endPiers !== !1) {
    let e = V(9867392, 5),
      t = V(9274999, 4),
      i = V(11051150, 4),
      o = O(`stone`, { color: 12103063, roughness: 0.96, repeat: 4 }),
      s = 0;
    for (let c of [0, 1]) {
      let l = c === 0 ? 0 : C.length - 1,
        u = C[l],
        p = C[c === 0 ? 1 : l - 1],
        m = u.x - p.x,
        h = u.z - p.z,
        g = Math.hypot(m, h) || 1;
      ((m /= g), (h /= g));
      let _ = Math.atan2(-h, m),
        v = -h,
        y = m,
        b = u.y,
        S = u.y + u.wh,
        w = 2.8,
        T = u.wb * 2 + 1.2,
        E = u.x + m * (w * 0.5 - 0.3),
        D = u.z + h * (w * 0.5 - 0.3),
        O = x(4.199999999999999, 4, T + 1.2, o, E, b - 1.4, D);
      ((O.rotation.y = _), (O.name = `wallEndPier`), n.add(O));
      let k = S + 0.9 - (b + 0.6),
        A = x(w, k, T, e, E, b + 0.6 + k / 2, D);
      ((A.rotation.y = _), (A.name = `wallEndPier`), n.add(A));
      let j = Math.max(3, Math.round(k / 1.3));
      for (let e = 1; e < j; e++) {
        let r = x(2.88, 0.1, T + 0.08, t, E, b + 0.6 + (k / j) * e, D);
        ((r.rotation.y = _), n.add(r));
      }
      let M = x(3.3, 0.34, T + 0.5, i, E, S + 1.07, D);
      ((M.rotation.y = _), n.add(M));
      for (let t = -1; t <= 1; t++) {
        let r = E + v * t * 1.5 + m * 0.35,
          a = D + y * t * 1.5 + h * 0.35,
          o = x(0.5, 1.04, 0.44, e, r, S + 1.24 + 0.52, a);
        ((o.rotation.y = _), (o.name = `endPierMerlon`), n.add(o));
        let s = x(0.58, 0.09, 0.52, i, r, S + 1.24 + 1.085, a);
        ((s.rotation.y = _), (s.name = `endPierMerlonCap`), n.add(s));
      }
      s++;
      {
        let t = [];
        for (let e = 0; e <= 4; e++) {
          let n = u.x + m * (w + e * 3.4),
            r = u.z + h * (w + e * 3.4);
          t.push({
            x: n,
            z: r,
            y: f(n, r),
            wh: Math.max(0.55, u.wh - e * (u.wh * 0.24)),
            wb: u.wb,
            wt: u.wt,
          });
        }
        let o = [],
          s = [],
          c = (e, t, n, r, i, a) => {
            (o.push(...e, ...t, ...n, ...e, ...n, ...r),
              s.push(i, 0, a, 0, a, 1, i, 0, a, 1, i, 1));
          };
        for (let e = 0; e < t.length - 1; e++) {
          let n = t[e],
            r = t[e + 1],
            i = r.x - n.x,
            a = r.z - n.z,
            o = Math.hypot(i, a) || 1;
          ((i /= o), (a /= o));
          let s = -a,
            l = i,
            u = [n.x + s * n.wb, n.y + -6, n.z + l * n.wb],
            d = [n.x - s * n.wb, n.y + -6, n.z - l * n.wb],
            f = [r.x + s * r.wb, r.y + -6, r.z + l * r.wb],
            p = [r.x - s * r.wb, r.y + -6, r.z - l * r.wb],
            m = [n.x + s * n.wt, n.y + n.wh, n.z + l * n.wt],
            h = [n.x - s * n.wt, n.y + n.wh, n.z - l * n.wt],
            g = [r.x + s * r.wt, r.y + r.wh, r.z + l * r.wt],
            _ = [r.x - s * r.wt, r.y + r.wh, r.z - l * r.wt],
            v = e * 1.1,
            y = (e + 1) * 1.1;
          (c(m, g, _, h, v, y), c(u, f, g, m, v, y), c(d, h, _, p, y, v));
        }
        let l = new d();
        (l.setAttribute(`position`, new a(o, 3)),
          l.setAttribute(`uv`, new a(s, 2)),
          l.computeVertexNormals());
        let p = V(10261636, 3.2);
        p.side = 2;
        let g = new r(l, p);
        ((g.name = `wallEndWing`),
          (g.castShadow = !0),
          (g.receiveShadow = !0),
          n.add(g));
        for (let r = 0; r < t.length - 1; r++) {
          let a = t[r],
            o = t[r + 1],
            s = o.x - a.x,
            c = o.z - a.z,
            l = Math.hypot(s, c) || 1;
          ((s /= l), (c /= l));
          let u = -c,
            d = s,
            f = Math.atan2(-c, s),
            p = Math.max(1, Math.round(l / 1.4));
          for (let t = 0; t < p; t++) {
            let r = (t + 0.5) / p,
              s = a.x + (o.x - a.x) * r + u * (a.wt - 0.24),
              c = a.z + (o.z - a.z) * r + d * (a.wt - 0.24),
              l = a.y + a.wh + (o.y + o.wh - (a.y + a.wh)) * r,
              m = x(0.5, 1.04, 0.44, e, s, l + 0.52, c);
            ((m.rotation.y = f), (m.name = `wallEndMerlon`), n.add(m));
            let h = x(0.58, 0.09, 0.52, i, s, l + 1.085, c);
            ((h.rotation.y = f), n.add(h));
          }
        }
        {
          let r = t[t.length - 1],
            i = t[t.length - 2],
            a = Math.atan2(-(r.z - i.z), r.x - i.x),
            o = x(
              0.9,
              r.wh + 0.5,
              r.wb * 2 + 0.25,
              e,
              r.x,
              r.y + r.wh / 2,
              r.z,
            );
          ((o.rotation.y = a),
            (o.name = `wallEndWingCap`),
            (o.castShadow = !0),
            n.add(o));
        }
      }
    }
    n.userData.endPiers = s;
  }
  {
    let e = V(9143153, 2);
    e.side = 2;
    let t = [],
      i = [],
      o = (e, n, r, a) => {
        (t.push(...e, ...n, ...r, ...e, ...r, ...a),
          i.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1));
      },
      s = 0;
    for (let e = 4; e < C.length - 4; e += 9) {
      let t = C[e],
        n = C[e - 1],
        r = C[e + 1];
      if (t.wh < 3.2) continue;
      let i = r.x - n.x,
        a = r.z - n.z,
        c = Math.hypot(i, a) || 1;
      ((i /= c), (a /= c));
      let l = -a,
        u = i;
      for (let e of [1, -1]) {
        let n = 0.04 * e,
          r = [t.x + l * e * (t.wb + n), t.y - 1.2, t.z + u * e * (t.wb + n)],
          s = [r[0] + i * 0.46, r[1], r[2] + a * 0.46],
          c = [
            t.x + l * e * (t.wt + n),
            t.y + t.wh + 0.14,
            t.z + u * e * (t.wt + n),
          ];
        o(r, s, [c[0] + i * 0.46, c[1], c[2] + a * 0.46], c);
      }
      s++;
    }
    if (t.length) {
      let o = new d();
      (o.setAttribute(`position`, new a(t, 3)),
        o.setAttribute(`uv`, new a(i, 2)),
        o.computeVertexNormals());
      let s = new r(o, e);
      ((s.name = `wallRibs`), (s.receiveShadow = !0), n.add(s));
    }
    n.userData.wallRibs = s;
  }
  {
    let e = V(9866878, 5),
      i = V(11051150, 4),
      o = V(10327172, 5),
      s = O(`wood`, { color: 2761242, roughness: 0.9, repeat: 1 }),
      c = [0];
    for (let e = 1; e < C.length; e++) {
      let t = C[e - 1],
        n = C[e];
      c.push(c[e - 1] + Math.hypot(n.x - t.x, n.z - t.z));
    }
    let l = c[c.length - 1],
      u = () => l,
      f = (e) => {
        let t = 1;
        for (; t < c.length - 1 && c[t] < e;) t++;
        let n = C[t - 1],
          r = C[t],
          i = Math.max(1e-4, c[t] - c[t - 1]),
          a = Math.min(1, Math.max(0, (e - c[t - 1]) / i)),
          o = r.x - n.x,
          s = r.z - n.z,
          l = Math.hypot(o, s) || 1;
        return {
          x: n.x + o * a,
          z: n.z + s * a,
          y: n.y + (r.y - n.y) * a + n.wh + (r.wh - n.wh) * a,
          nx: -s / l,
          nz: o / l,
          ang: Math.atan2(-s / l, o / l),
          wh: n.wh + (r.wh - n.wh) * a,
          wt: n.wt + (r.wt - n.wt) * a,
          t: n.t + (r.t - n.t) * a,
        };
      },
      p = (e, t, i, o, s, c) => {
        let l = [],
          u = [],
          f = (e, t, n, r) => {
            (l.push(...e, ...t, ...n, ...e, ...n, ...r),
              u.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1));
          };
        for (let n = 0; n < C.length - 1; n++) {
          let r = C[n],
            a = C[n + 1];
          if (r.wh < 3.2 || a.wh < 3.2) continue;
          let s = a.x - r.x,
            c = a.z - r.z,
            l = Math.hypot(s, c) || 1,
            u = -c / l,
            d = s / l,
            p = e * (r.wt - 0.19),
            m = e * (a.wt - 0.19),
            h = r.x + u * p,
            g = r.z + d * p,
            _ = a.x + u * m,
            v = a.z + d * m,
            y = r.y + r.wh + i,
            b = a.y + a.wh + i,
            x = r.y + r.wh - o,
            S = a.y + a.wh - o,
            w = t / 2;
          (f(
            [h + u * w, x, g + d * w],
            [_ + u * w, S, v + d * w],
            [_ + u * w, b, v + d * w],
            [h + u * w, y, g + d * w],
          ),
            f(
              [h - u * w, y, g - d * w],
              [_ - u * w, b, v - d * w],
              [_ - u * w, S, v - d * w],
              [h - u * w, x, g - d * w],
            ),
            f(
              [h - u * w, y, g - d * w],
              [_ - u * w, b, v - d * w],
              [_ + u * w, b, v + d * w],
              [h + u * w, y, g + d * w],
            ));
        }
        let p = new d();
        (p.setAttribute(`position`, new a(l, 3)),
          p.setAttribute(`uv`, new a(u, 2)),
          p.computeVertexNormals());
        let m = s.clone();
        m.side = 2;
        let h = new r(p, m);
        return (
          (h.name = c),
          (h.castShadow = !0),
          (h.receiveShadow = !0),
          n.add(h),
          h
        );
      };
    (p(-1, 0.34, 0.9, 0.6, o, `innerParapet`),
      p(1, 0.4, 0.15, 0.55, e, `outerParapetBase`));
    let m = 1.4,
      h = 1.04,
      g = 0.5,
      _ = 0,
      v = 0;
    for (let r = 1.1; r < u() - 0.5; r += m) {
      v++;
      let a = f(r);
      if (a.wh < 4.2 || (t.merlonOuter && !t.merlonOuter(a.t))) continue;
      let o = t.dualMerlons ? [1, -1] : [1];
      for (let r of o) {
        if (
          t.merlonKeep &&
          ((r === 1 && !t.merlonKeep(a.t, v)) ||
            (r === -1 && !t.merlonKeep(a.t, v + 7919)))
        )
          continue;
        let o = r * (a.wt - 0.2),
          c = a.x + a.nx * o,
          l = a.z + a.nz * o,
          u = x(g, h, 0.42, e, c, a.y + h / 2, l);
        ((u.rotation.y = a.ang), n.add(u));
        let d = x(0.58, 0.09, 0.5, i, c, a.y + h + 0.045, l);
        ((d.rotation.y = a.ang), n.add(d));
        let f = x(
          0.16,
          0.3,
          0.12,
          s,
          c + a.nx * r * 0.19,
          a.y + 0.62,
          l + a.nz * r * 0.19,
        );
        ((f.rotation.y = a.ang), n.add(f), _++);
      }
    }
    ((n.userData.merlons = _),
      (n.userData.merlonPitch = m),
      (n.userData.merlonHeight = h),
      (n.userData.merlonWidth = g),
      (n.userData.wallArchLength = u()));
  }
  function T(
    e,
    t,
    {
      w: n = 9,
      d: i = 9,
      h: a = 10,
      ry: o = 0,
      tower: s = !0,
      plaque: c = `北门锁钥`,
      roofs: l = 1,
    } = {},
  ) {
    let u = f(e, t),
      d = new p();
    d.name = `enemyTower`;
    let m = V(9867392, 5),
      h = V(9274999, 4),
      g = V(10196098, 4),
      _ = O(`stone`, { color: 11971477, roughness: 0.96, repeat: 4 }),
      v = O(`wood`, { color: 2366486, roughness: 0.9, repeat: 1 }),
      b = n + 4.4,
      S = i + 4.4,
      C = Math.cos(o),
      T = Math.sin(o),
      E = u;
    for (let n of [-1, 0, 1])
      for (let r of [-1, 0, 1]) {
        let i = (n * b) / 2,
          a = (r * S) / 2,
          o = f(e + i * C + a * T, t - i * T + a * C);
        o < E && (E = o);
      }
    let D = 0.2,
      k = E - u - 1;
    (d.add(x(b, D - k, S, _, 0, (D + k) / 2, 0)),
      d.add(x(n + 4.8, 0.3, i + 4.8, V(10721927, 4), 0, 0.2, 0)),
      d.add(x(n + 4.8, 0.16, i + 4.8, V(11051150, 4), 0, 0.42, 0)),
      d.add(x(n + 2.9, 0.75, i + 2.9, V(10721927, 4), 0, 0.72, 0)),
      d.add(x(n + 1.3, 0.62, i + 1.3, V(10130048, 4), 0, 1.4, 0)));
    let A = 1.71;
    d.add(x(n, a, i, m, 0, A + a / 2, 0));
    let M = Math.max(4, Math.round(a / 1.3));
    for (let e = 1; e < M; e++)
      d.add(x(n + 0.08, 0.1, i + 0.08, h, 0, A + (a / M) * e, 0));
    d.add(x(n + 0.5, 0.34, i + 0.5, V(11051150, 4), 0, A + a + 0.17, 0));
    for (let e of [-1, 1])
      for (let t of [-1, 1])
        d.add(
          x(
            0.74,
            a * 0.9,
            0.74,
            g,
            e * (n / 2 - 0.1),
            A + a * 0.45,
            t * (i / 2 - 0.1),
          ),
        );
    let N = [-2.4, 0, 2.4],
      P = A + a * 0.36;
    for (let [e, t, r, a, o] of [
      [0, i / 2, 0, 0, 1],
      [0, -i / 2, Math.PI, 0, -1],
      [n / 2, 0, Math.PI / 2, 1, 0],
      [-n / 2, 0, -Math.PI / 2, -1, 0],
    ])
      for (let i of N)
        for (let s of N) {
          if (Math.abs(s) > n / 2 - 0.9) continue;
          let c = r === 0 || r === Math.PI ? [s, i, 0] : [0, i, s],
            l = x(
              0.72,
              1.15,
              0.34,
              v,
              e + c[0] + a * 0.02,
              P + c[1],
              t + c[2] + o * 0.02,
            );
          ((l.rotation.y = r), d.add(l));
          let u = x(
            0.94,
            0.13,
            0.4,
            V(11182736, 4),
            e + c[0] + a * 0.06,
            P + c[1] + 0.62,
            t + c[2] + o * 0.06,
          );
          ((u.rotation.y = r), d.add(u));
        }
    for (let e of [1, -1]) {
      let t = 2.5,
        n = 3.4,
        a = (i / 2) * e;
      d.add(x(t, n, 0.4, v, 0, 3.41, a));
      let o = new r(new y(t / 2, t / 2, 0.4, 16, 1, !1, 0, Math.PI), v);
      ((o.rotation.z = Math.PI / 2),
        o.position.set(0, 5.109999999999999, a),
        d.add(o));
      for (let t = 0; t < 9; t++) {
        let n = (Math.PI * (t + 0.5)) / 9,
          r = Math.cos(n) * 1.42,
          i = 5.109999999999999 + Math.sin(n) * 1.42,
          o = x(0.36, 0.54, 0.54, V(11116943, 4), r, i, a + e * 0.03);
        ((o.rotation.z = n - Math.PI / 2), d.add(o));
      }
      d.add(x(3.6, 0.26, 0.8, _, 0, 1.8399999999999999, a + e * 0.06));
      for (let e of [-1, 1])
        d.add(x(0.46, n, 0.52, V(11116943, 4), e * 1.48, 3.41, a));
    }
    let F = A + a + 0.34,
      I = 0;
    for (let [e, t, r, a] of [
      [0, i / 2, n, 0],
      [0, -i / 2, n, 0],
      [n / 2, 0, i, Math.PI / 2],
      [-n / 2, 0, i, Math.PI / 2],
    ]) {
      let n = Math.max(2, Math.floor(r / 1.4));
      for (let i = 0; i < n; i++) {
        let o = -r / 2 + (i + 0.5) * (r / n),
          s = a === 0 ? e + o : e + Math.sign(e) * 0.2,
          c = a === 0 ? t + Math.sign(t) * 0.2 : t + o,
          l = x(0.5, 1, 0.42, m, s, F + 0.5, c);
        ((l.rotation.y = a), d.add(l));
        let u = x(0.58, 0.09, 0.5, V(11051150, 4), s, F + 1.045, c);
        ((u.rotation.y = a), d.add(u), I++);
      }
    }
    if (((d.userData.merlons = I), s)) {
      if (l <= 1) {
        d.add(x(4.4, 2.8, 3.6, ce(), 0, F + 1.4, -i * 0.1));
        let e = j({
          w: 5.2,
          d: 4.4,
          h: 1.3,
          overhang: 0.7,
          color: L,
          curve: 0.35,
          rows: 3,
          cols: 8,
        });
        (e.position.set(0, F + 2.8, -i * 0.1), d.add(e));
        let t = w({ text: c, w: 2.4, h: 0.8, bg: 2365970, fg: 14201962 });
        (t.position.set(0, F + 1.7, i * 0.1 + 0.9), d.add(t));
      } else {
        let e = (n - 1.2) / l;
        for (let t = 0; t < l; t++) {
          let r = -n / 2 + 0.6 + e * (t + 0.5);
          d.add(x(e - 0.7, 2.8, 3.6, ce(), r, F + 1.4, -i * 0.1));
          let a = j({
            w: e - 0.1,
            d: 4.4,
            h: 1.3,
            overhang: 0.7,
            color: L,
            curve: 0.35,
            rows: 3,
            cols: 8,
          });
          (a.position.set(r, F + 2.8, -i * 0.1), d.add(a));
        }
        let t = w({ text: c, w: 3.6, h: 0.9, bg: 2365970, fg: 14201962 });
        (t.position.set(0, F + 1.72, i * 0.1 + 0.9), d.add(t));
      }
    }
    return (d.position.set(e, u, t), (d.rotation.y = o), d);
  }
  let E = [];
  for (let e of t.towers) {
    let t = Math.round(e.t * 140),
      r = s[t],
      i = Math.atan2(
        -(s[Math.min(140, t + 1)].z - s[Math.max(0, t - 1)].z),
        s[Math.min(140, t + 1)].x - s[Math.max(0, t - 1)].x,
      );
    (n.add(
      T(r.x, r.z, {
        w: e.w ?? 9,
        d: e.d ?? 9,
        h: e.h ?? 10,
        ry: i,
        tower: e.tower !== !1,
        plaque: e.plaque ?? `北门锁钥`,
        roofs: e.roofs ?? 1,
      }),
    ),
      E.push({ x: r.x, z: r.z, y: f(r.x, r.z) + (e.h ?? 10) }));
  }
  if (t.platform) {
    let e = Math.round(t.platform.t * 140),
      r = s[e],
      i = Math.atan2(
        -(s[Math.min(140, e + 1)].z - s[Math.max(0, e - 1)].z),
        s[Math.min(140, e + 1)].x - s[Math.max(0, e - 1)].x,
      ),
      a = r.x - Math.sin(i + Math.PI / 2) * 9,
      o = r.z + Math.cos(i + Math.PI / 2) * 9,
      c = f(a, o),
      l = new p();
    l.name = `wallPlatform`;
    let u = V(9998719, 5),
      d = c;
    {
      let e = Math.cos(i),
        t = Math.sin(i);
      for (let n of [-1, 1])
        for (let r of [-1, 1]) {
          let i = n * 7,
            s = r * 6,
            c = f(a + i * e + s * t, o - i * t + s * e);
          c < d && (d = c);
        }
    }
    let m = d - c - 1;
    (l.add(x(14, 1 - m, 12, z(), 0, (1 + m) / 2, 0)),
      l.add(x(13, 5.2, 11, u, 0, 3.6, 0)));
    for (let e = 2.2; e < 6.2; e += 1.15)
      l.add(x(13.08, 0.1, 11.08, V(9274999, 4), 0, e, 0));
    l.add(x(13.5, 0.3, 11.5, V(11051150, 4), 0, 6.35, 0));
    let h = 0;
    for (let [e, t, n, r] of [
      [0, 5.6, 13, 0],
      [0, -5.6, 13, 0],
      [6.6, 0, 11, Math.PI / 2],
      [-6.6, 0, 11, Math.PI / 2],
    ]) {
      let i = Math.max(2, Math.floor(n / 1.4));
      for (let a = 0; a < i; a++) {
        let o = -n / 2 + (a + 0.5) * (n / i),
          s = r === 0 ? e + o : e + Math.sign(e) * 0.2,
          c = r === 0 ? t + Math.sign(t) * 0.2 : t + o,
          d = x(0.5, 1, 0.42, u, s, 6.8, c);
        ((d.rotation.y = r), l.add(d));
        let f = x(0.58, 0.09, 0.5, V(11051150, 4), s, 7.35, c);
        ((f.rotation.y = r), l.add(f), h++);
      }
    }
    ((l.userData.merlons = h),
      l.position.set(a, c, o),
      (l.rotation.y = i),
      n.add(l));
  }
  if (t.hike) {
    let e = t.hike,
      r = s[Math.round(e.t * 140)],
      i = e.steps ?? 46,
      a = r.z + (e.z0 ?? 74),
      o = r.z + (e.z1 ?? 6),
      c = O(`stone`, { color: 10127982, roughness: 1, repeat: 1 });
    for (let t = 0; t < i; t++) {
      let s = t / (i - 1),
        l = a + (o - a) * s,
        u = r.x + (e.xoff ?? 1.2) + s * 2,
        d = 1 / 0,
        p = -1 / 0;
      for (let e of [-1.3, 1.3])
        for (let t of [-0.8, 0.8]) {
          let n = f(u + e, l + t);
          (n < d && (d = n), n > p && (p = n));
        }
      let m = p + 0.16,
        h = Math.max(0.4, m - (d - 0.6));
      n.add(x(2.6, h, 1.62, c, u, m - h / 2, l));
    }
    n.userData.hikeSteps = i;
  }
  if (t.pines) {
    let e = t.pines,
      a = (e, n) => t.town && Math.abs(e) < 64 && n > 82 && n < 136,
      o = (t, n, i, a) => {
        let o = new p();
        o.add(
          S(
            0.16,
            0.26,
            i * 0.4,
            O(`wood`, { color: 6046502, roughness: 0.95, repeat: 1 }),
            0,
            i * 0.2,
            0,
            6,
          ),
        );
        let s =
            e.autumn && a % 100 < e.autumn
              ? [12080682, 13142319, 10633258]
              : e.leafCols || [4151860, 4875832],
          l = O(`plaster`, {
            color: s[a % s.length],
            roughness: 0.92,
            repeat: 1,
          });
        for (let e = 0; e < 3; e++) {
          let t = (1.8 - e * 0.45) * (1 + (a % 3) * 0.08),
            n = new r(new c(t, i * 0.45, 7), l);
          ((n.position.y = i * 0.32 + e * i * 0.2),
            (n.castShadow = !0),
            o.add(n));
        }
        return (o.position.set(t, f(t, n), n), o);
      },
      s = 0;
    for (let t = 0; t < (e.tries ?? 320) && s < e.max; t++) {
      let r = -160 + i() * 320,
        c = -160 + i() * 320,
        l = u(r, c).d;
      l < (e.minD ?? 7) ||
        l > (e.maxD ?? 78) ||
        f(r, c) < (e.minH ?? 6) ||
        a(r, c) ||
        (r > 0 && i() < (e.eastThin ?? 0.4)) ||
        (n.add(o(r, c, (e.hMin ?? 4.5) + i() * (e.hVar ?? 4.5), 30 + t)), s++);
    }
    n.userData.pines = s;
  }
  {
    let e = H(9143412),
      r = de(3949096, 0.34),
      a = (t.bushColors || [5136952, 6058308, 4347184, 6715722]).map((e) =>
        O(`plaster`, { color: e, roughness: 1, repeat: 1 }),
      ),
      o = t.rocks || { max: 44, tries: 420 },
      s = t.bushes || { max: 210, tries: 1500 },
      c = (e, n) => t.town && Math.abs(e) < 64 && n > 82 && n < 136,
      l = 0,
      d = 0;
    for (let t = 0; t < o.tries && l < o.max; t++) {
      let t = -170 + i() * 340,
        a = -170 + i() * 340,
        o = u(t, a).d;
      if (o < 9 || o > 120 || f(t, a) < 5 || c(t, a)) continue;
      let s = 1.5 + i() * 2.6,
        d = f(t, a);
      (n.add(Z(s, e, t, d - s * 0.35, a, i)),
        r.add(t + 0.35, d + 0.05, a + 0.42, s * 1.15, 0.72),
        l++);
    }
    for (let e = 0; e < s.tries && d < s.max; e++) {
      let t = -170 + i() * 340,
        o = -170 + i() * 340,
        l = u(t, o).d;
      if (
        l < 6.5 ||
        l > 100 ||
        f(t, o) < (s.minH ?? 4.5) ||
        c(t, o) ||
        (t > 0 && i() < 0.45)
      )
        continue;
      let p = 0.9 + i() * 1.7;
      (n.add(X(p, a[e % 4], t, f(t, o) + p * 0.35, o)),
        r.add(t + 0.2, f(t, o) + 0.05, o + 0.25, p * 0.9, 0.7),
        d++);
    }
    (n.add(r.buildMesh(`contactShadowSlope`)),
      (n.userData.rocks = l),
      (n.userData.shrubs = d),
      (n.userData.slopeShadows = r.count()));
  }
  ((n.userData.people = 0), (n.userData.peopleShadows = 0));
  {
    let e = t.boulders || { max: 40, tries: 240 },
      r = H(8748654),
      a = de(3949096, 0.32),
      o = (e, n) => t.town && Math.abs(e) < 64 && n > 82 && n < 136,
      s = 0;
    for (let t = 0; t < e.tries && s < e.max; t++) {
      let e = -150 + i() * 300,
        t = -150 + i() * 300;
      if (u(e, t).d < 9 || f(e, t) < 5 || o(e, t)) continue;
      let c = 1 + i() * 2.2,
        l = f(e, t);
      (n.add(Z(c, r, e, l - c * 0.4, t, i)),
        a.add(e + 0.3, l + 0.05, t + 0.36, c * 1.1, 0.72),
        s++);
    }
    (n.add(a.buildMesh(`contactShadowRocks`)), (n.userData.wallRocks = s));
  }
  return (
    t.town && t.town(n, f, i),
    t.extra &&
      t.extra(n, {
        H: f,
        nearest: u,
        wp: s,
        N: 140,
        rng: i,
        contactShadowBatch: de,
        mBrick: V,
        mRock: H,
        boulder: Z,
        box: x,
      }),
    n.add(ee({ cx: 0, cz: 0 })),
    (n.userData.horizonLayers = 3),
    (n.userData.mistBands = 0),
    I(n),
    n
  );
}
function Ae(e) {
  return $(e, ke.badaling);
}
function je(e) {
  return $(e, ke.mutianyu);
}
function Me(e) {
  return $(e, ke.simatai);
}
function Ne(e) {
  return $(e, ke.jiankou);
}
var Pe = {
  buildSummer: Ce,
  buildGreatwall: Ae,
  buildMutianyu: je,
  buildSimatai: Me,
  buildJiankou: Ne,
};
export {
  Ae as buildGreatwall,
  Ne as buildJiankou,
  je as buildMutianyu,
  Me as buildSimatai,
  Ce as buildSummer,
  Pe as default,
  $ as greatwallScene,
};

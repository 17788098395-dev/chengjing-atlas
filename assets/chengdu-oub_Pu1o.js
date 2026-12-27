import {
  C as e,
  I as t,
  J as n,
  L as r,
  N as i,
  O as a,
  U as o,
  X as s,
  Y as c,
  b as l,
  f as u,
  g as d,
  j as f,
  k as p,
  l as m,
  lt as h,
  ot as g,
  p as _,
  tt as v,
  u as y,
  x as b,
} from "./three-vendor-DY0bgGWj.js";
import { i as x, n as S, t as C } from "./osm-Dp4eb1iV.js";
import { n as w } from "./roof-C8oXb6Q0.js";
import { c as T, i as E } from "./parts-CgHfPf_A.js";
import { a as D, r as O } from "./materials-XGWtRqu5.js";
import {
  B as k,
  C as A,
  E as j,
  F as M,
  I as N,
  L as P,
  O as F,
  U as I,
} from "./index-B4hg1884.js";
var L = [30.6575, 104.0658],
  R = [30.740433, 104.14386],
  z = new f(1, 0),
  B = new e(1, 0);
function V(e, t) {
  return e && e.center ? e : Object.assign({}, e, { center: t });
}
function H(e, t, n) {
  let r = 1 / 0;
  for (let i of e) {
    let e = (i.width || 4) / 2;
    for (let a = 0; a < i.pts.length - 1; a++) {
      let o = i.pts[a],
        s = i.pts[a + 1],
        c = s[0] - o[0],
        l = s[1] - o[1],
        u = c * c + l * l,
        d = u ? ((t - o[0]) * c + (n - o[1]) * l) / u : 0;
      d = d < 0 ? 0 : d > 1 ? 1 : d;
      let f = Math.hypot(t - (o[0] + c * d), n - (o[1] + l * d)) - e;
      f < r && (r = f);
    }
  }
  return r;
}
function U(e, n, r, i) {
  let a = new t(
    new o(e, n),
    O(`plaster`, {
      color: r,
      roughness: 1,
      repeat: Math.max(2, Math.round(e / 4)),
    }),
  );
  return (
    (a.rotation.x = -Math.PI / 2),
    (a.position.y = i),
    (a.receiveShadow = !0),
    a
  );
}
function W(e, n, r, i = 48) {
  let a = new t(new d(e, i), r);
  return (
    (a.rotation.x = -Math.PI / 2),
    (a.position.y = n),
    (a.receiveShadow = !0),
    a
  );
}
function G(e, n, r, i, a = 96) {
  let o = new t(new c(e, n, a), i);
  return (
    (o.rotation.x = -Math.PI / 2),
    (o.position.y = r),
    (o.receiveShadow = !0),
    o
  );
}
var K = null;
function q() {
  if (K) return K;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 3.84, 64, 64, 64);
  return (
    n.addColorStop(0, `rgba(20,16,12,0.90)`),
    n.addColorStop(0.45, `rgba(22,18,14,0.58)`),
    n.addColorStop(0.78, `rgba(24,20,16,0.20)`),
    n.addColorStop(1, `rgba(24,20,16,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 128, 128),
    (K = new _(e)),
    (K.colorSpace = s),
    (K.needsUpdate = !0),
    K
  );
}
function J(e = 0.9) {
  let n = [],
    i = [],
    o = new r({
      map: q(),
      transparent: !0,
      opacity: e,
      depthWrite: !1,
      side: 2,
      fog: !0,
    });
  return {
    add: (e, t, r, a, o = 0.035, s = 0) => {
      let c = Math.cos(s),
        l = Math.sin(s),
        u = [
          [-r, -a],
          [r, -a],
          [r, a],
          [-r, a],
        ].map(([n, r]) => [e + n * c + r * l, o, t - n * l + r * c]),
        d = [
          [0, 1],
          [1, 1],
          [1, 0],
          [0, 0],
        ];
      for (let e of [0, 1, 2, 0, 2, 3])
        (n.push(u[e][0], u[e][1], u[e][2]), i.push(d[e][0], d[e][1]));
    },
    build: (e = `ao-batch`) => {
      if (!n.length) return null;
      let r = new u();
      (r.setAttribute(`position`, new a(n, 3)),
        r.setAttribute(`uv`, new a(i, 2)),
        r.computeVertexNormals());
      let s = new t(r, o);
      return ((s.name = e), (s.renderOrder = 2), (s.userData.isAO = !0), s);
    },
    count: () => n.length / 18,
  };
}
var Y = null;
function ee() {
  return ((Y = J(0.9)), Y);
}
function X(e, t, n, r, i = 0.075, a = 0) {
  Y && Y.add(e, t, n, r, i, a);
}
function te(e) {
  let t = Y;
  if (((Y = null), !t)) return 0;
  let n = t.build();
  return (n && e.add(n), t.count());
}
function ne(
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
  let u = s || O(`stone`, { color: 10130308, roughness: 0.96, repeat: 3 }),
    d = c || O(`stone`, { color: 13222318, roughness: 0.9, repeat: 3 }),
    f = l || u,
    p = Math.min(0.42, r * 0.16),
    m = 0.06;
  (e.add(j(t + m * 2, p, n + m * 2, u, i, a + p / 2, o)),
    e.add(j(t + 0.05, 0.1, n + 0.05, d, i, a + Math.min(1.9, r * 0.58), o)));
  let h = Math.max(2, Math.round(t / 3.6));
  for (let s = 0; s <= h; s++) {
    let c = i - t / 2 + (t * s) / h;
    for (let t of [-1, 1])
      e.add(j(0.16, r, 0.05, f, c, a + r / 2, o + t * (n / 2 + 0.05)));
  }
  let g = Math.max(1, Math.round(n / 3.6));
  for (let s = 0; s <= g; s++) {
    let c = o - n / 2 + (n * s) / g;
    for (let n of [-1, 1])
      e.add(j(0.05, r, 0.16, f, i + n * (t / 2 + 0.05), a + r / 2, c));
  }
}
function re(e, t, n = 0) {
  let r = [];
  for (let i = 0; i < e; i++) {
    let a = n + (i / e) * Math.PI * 2;
    r.push([Math.cos(a) * t, Math.sin(a) * t]);
  }
  return r;
}
function ie(e, t, n = 13.5) {
  let r = new p();
  (r.position.set(e, 0, t),
    r.add(j(2.3, 0.24, 2.3, A.stoneLight, 0, 0.12, 0)),
    r.add(j(1.85, 0.16, 1.85, A.stoneDark, 0, 0.32, 0)),
    r.add(j(1.35, 0.46, 1.35, A.stoneLight, 0, 0.63, 0)),
    r.add(j(1.02, 0.28, 1.02, A.stoneDark, 0, 1, 0)),
    r.add(F(0.3, 0.36, 0.34, A.metal, 0, 1.31, 0, 10)),
    r.add(F(0.19, 0.3, n - 1.4, A.metal, 0, 1.4 + (n - 1.4) / 2, 0, 8)));
  for (let [e, t] of [
    [n - 1.3, 1.6],
    [n - 3.2, 1.35],
  ])
    for (let n of [-1, 1]) {
      let i = n * (t + 0.45);
      (r.add(j(t, 0.1, 0.1, A.metal, n * (t / 2 + 0.1), e, 0)),
        r.add(F(0.08, 0.08, 0.2, A.metal, i, e + 0.14, 0, 6)),
        r.add(j(0.86, 0.1, 0.64, A.metal, i, e + 0.26, 0)),
        r.add(j(0.62, 0.3, 0.48, A.lantern, i, e + 0.02, 0)),
        r.add(j(0.74, 0.07, 0.56, A.metal, i, e - 0.15, 0)),
        r.add(j(0.14, 0.12, 0.14, A.gold, i, e + 0.34, 0)));
    }
  return (r.add(ae(n)), r);
}
function ae(e) {
  return k(0.2, A.gold, 0, e + 0.12, 0, 8);
}
function oe(e, t, n = 0) {
  let r = new p();
  (r.position.set(e, 0, t),
    (r.rotation.y = n),
    r.add(j(2.4, 0.14, 0.62, A.woodDark, 0, 0.46, 0)));
  for (let e of [-1, 1])
    r.add(j(0.16, 0.44, 0.56, A.stoneDark, e * 0.92, 0.22, 0));
  return (r.add(j(2.4, 0.46, 0.1, A.woodDark, 0, 0.74, -0.26)), r);
}
function se(e, t) {
  let n = new p();
  return (
    n.position.set(e, 0, t),
    n.add(F(0.28, 0.24, 0.85, A.stoneDark, 0, 0.43, 0, 10)),
    n.add(F(0.3, 0.3, 0.08, A.metal, 0, 0.9, 0, 10)),
    n
  );
}
function ce(e, n, r = 0) {
  let i = new p();
  (i.position.set(e, 0, n), (i.rotation.y = r));
  let a = O(`plaster`, { color: 15193523, roughness: 0.95, repeat: 2 });
  (i.add(j(1, 0.14, 1, A.stoneDark, 0, 0.07, 0)),
    i.add(F(0.07, 0.1, 2.5, A.metal, 0, 1.32, 0, 8)));
  let o = new t(new l(2.15, 0.72, 8, 1, !1), a);
  ((o.position.y = 2.42),
    (o.castShadow = !0),
    i.add(o),
    i.add(F(0.045, 0.045, 0.2, A.gold, 0, 2.86, 0, 6)),
    i.add(F(0.06, 0.08, 0.78, A.metal, 0, 0.39, 1.6, 6)),
    i.add(F(0.78, 0.78, 0.08, A.white, 0, 0.8, 1.6, 14)));
  for (let e of [-1, 1])
    i.add(F(0.26, 0.26, 0.4, A.woodDark, e * 1.06, 0.2, 1.6, 8));
  return i;
}
function le(e, t, n = 0, r = `小卖亭`) {
  let i = new p();
  (i.position.set(e, 0, t), (i.rotation.y = n));
  let a = O(`plaster`, { color: 15261126, roughness: 0.92, repeat: 3 }),
    o = O(`wood`, { color: 7031347, roughness: 0.9, repeat: 2 });
  (i.add(j(3.9, 0.18, 3.1, A.stoneLight, 0, 0.09, 0)),
    i.add(j(3.2, 2.5, 2.4, a, 0, 1.42, 0)),
    i.add(j(3.26, 0.46, 2.46, o, 0, 2.6, 0)),
    i.add(j(2.7, 1.35, 0.08, A.glassCool, 0, 1.78, 1.22)));
  for (let e of [-1, 1])
    i.add(j(0.1, 1.35, 0.1, A.metal, e * 1.35, 1.78, 1.22));
  i.add(j(2.95, 0.12, 0.52, A.white, 0, 1.12, 1.34));
  let s = O(`stone`, { color: 13484974, roughness: 0.9, repeat: 2 });
  i.add(j(4.1, 0.16, 3.3, s, 0, 3, 0));
  for (let e of [-1, 1])
    (i.add(j(4.1, 0.26, 0.16, s, 0, 3.2, e * 1.57)),
      i.add(j(0.16, 0.26, 3.14, s, e * 1.97, 3.2, 0)));
  i.add(j(3.7, 0.12, 2.95, a, 0, 3.14, 0));
  let c = D({ text: r, w: 2.2, h: 0.5, bg: 3351578, fg: 14464095 });
  return (c.position.set(0, 2.62, 1.25), i.add(c), i);
}
function ue(e, t, n = 16) {
  let r = new p();
  return (
    r.position.set(e, 0, t),
    r.add(j(1.2, 0.45, 1.2, A.stoneLight, 0, 0.22, 0)),
    r.add(F(0.07, 0.12, n, A.metal, 0, n / 2, 0, 8)),
    r.add(j(0.05, 0.3, 0.05, A.gold, 0, n + 0.15, 0)),
    r.add(
      j(
        2.6,
        1.7,
        0.03,
        O(`plaster`, { color: 11875628, roughness: 0.9, repeat: 2 }),
        1.36,
        n - 1.15,
        0,
      ),
    ),
    r
  );
}
function de(e, t, n, r) {
  let i = new p();
  (i.position.set(e, 0, t),
    (i.rotation.y = n),
    i.add(j(9.6, 0.22, 6.6, A.stoneLight, 0, 0.11, 0)),
    i.add(j(8.6, 3, 5.6, A.glassCool, 0, 1.7, 0)));
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      i.add(j(0.16, 3.3, 0.16, A.metal, e * 4.3, 1.65, t * 2.8));
  (i.add(j(9.4, 0.28, 6.4, A.metal, 0, 3.32, 0)),
    i.add(j(10.6, 0.12, 7.2, A.white, 0, 3.58, 0)));
  let a = D({ text: r, w: 3.8, h: 0.72, bg: 1186338, fg: 15331317 });
  return (a.position.set(0, 2.5, 3.06), i.add(a), i);
}
function fe(e, n, r, i, a) {
  let o = new p();
  o.position.set(e, 0, n);
  let s = r / 2,
    c = O(`stone`, { color: 12433061, roughness: 0.95, repeat: 3 }),
    l = O(`plaster`, { color: 6048308, roughness: 1, repeat: 8 }),
    u = O(`stone`, { color: 9341052, roughness: 0.98, repeat: 2 });
  (o.add(j(r + 1.2, 0.18, r + 1.2, u, 0, 0.09, 0)),
    o.add(j(r, 0.78, 0.9, c, 0, 0.39, -s + 0.45)),
    o.add(j(r, 0.78, 0.9, c, 0, 0.39, s - 0.45)),
    o.add(j(0.9, 0.78, r - 1.8, c, -s + 0.45, 0.39, 0)),
    o.add(j(0.9, 0.78, r - 1.8, c, s - 0.45, 0.39, 0)),
    o.add(j(r - 1.8, 0.62, r - 1.8, l, 0, 0.38, 0)),
    X(e, n, s + 2.2, s + 2.2, 0.075));
  let d = O(`stone`, { color: 13617076, roughness: 0.85, repeat: 3 });
  for (let e of [-1, 1])
    (o.add(j(r + 0.34, 0.16, 1.15, d, 0, 0.86, e * (s - 0.45))),
      o.add(j(1.15, 0.16, r - 1.8, d, e * (s - 0.45), 0.86, 0)));
  let f = O(`plaster`, { color: 5271612, roughness: 1, repeat: 4 }),
    m = s - 1.35;
  (o.add(j(r - 2.5, 0.46, 0.62, f, 0, 0.945, -m)),
    o.add(j(r - 2.5, 0.46, 0.62, f, 0, 0.945, m)),
    o.add(j(0.62, 0.46, r - 2.5, f, -m, 0.945, 0)),
    o.add(j(0.62, 0.46, r - 2.5, f, m, 0.945, 0)));
  let h = M(i),
    g = O(`plaster`, { color: 5205307, roughness: 1, repeat: 2 }),
    _ = O(`plaster`, { color: 6586441, roughness: 1, repeat: 2 });
  for (let e = 0; e < 7; e++) {
    let n = (e / 7) * Math.PI * 2 + h() * 0.6,
      r = (s - 2.6) * (0.3 + h() * 0.62),
      i = Math.cos(n) * r,
      c = Math.sin(n) * r,
      l = 1 + h() * 0.9,
      u = 5 + Math.floor(h() * 3);
    for (let e = 0; e < u; e++) {
      let n = l * (0.5 + h() * 0.62),
        r = new t(z, e === 0 ? _ : g);
      (r.scale.set(n, n * (0.72 + h() * 0.3), n),
        r.position.set(
          i + (h() - 0.5) * l * 1.6,
          0.7 + n * 0.58,
          c + (h() - 0.5) * l * 1.6,
        ),
        (r.receiveShadow = !0),
        o.add(r));
    }
    if (e % 2 == 0 || e % 3 == 0) {
      let n = a[(e / 2) % a.length];
      for (let e = 0; e < 4; e++) {
        let e = l * (0.2 + h() * 0.14),
          r = new t(z, n);
        (r.scale.set(e, e * 0.9, e),
          r.position.set(
            i + (h() - 0.5) * l * 1.1,
            0.72 + l * 0.8 + h() * 0.22,
            c + (h() - 0.5) * l * 1.1,
          ),
          o.add(r));
      }
    }
  }
  for (let e = 0; e < 14; e++) {
    let n = (e / 14) * Math.PI * 2 + h() * 0.2,
      r = s - 2.1 - h() * 0.8,
      i = Math.cos(n) * r,
      c = Math.sin(n) * r,
      l = a[e % a.length];
    for (let e = 0; e < 3; e++) {
      let e = 0.42 + h() * 0.26,
        n = new t(z, l);
      (n.scale.set(e, e * 0.82, e),
        n.position.set(
          i + (h() - 0.5) * 1.1,
          1.08 + h() * 0.22,
          c + (h() - 0.5) * 1.1,
        ),
        o.add(n));
    }
  }
  return (
    [
      [-s * 0.45, -s * 0.4],
      [s * 0.45, -s * 0.35],
      [0, s * 0.42],
    ].forEach((e, t) => {
      let n = E({ x: e[0], z: e[1], h: 8.5 + t * 1.2, s: 1.05, seed: i + t });
      ((n.position.y = 0.69), o.add(n));
    }),
    o
  );
}
function pe(e, t, n) {
  let r = 0;
  for (let n = 0; n < t.length; n += 3) {
    let i = t[n] * 3,
      a = t[n + 1] * 3,
      o = t[n + 2] * 3,
      s = e[a] - e[i],
      c = e[a + 1] - e[i + 1],
      l = e[o] - e[i],
      u = s * (e[o + 1] - e[i + 1]) - c * l;
    if (Math.abs(u) > 1e-9) {
      r = u;
      break;
    }
  }
  if (r < 0)
    for (let e = 0; e < t.length; e += 3) {
      let n = t[e + 1];
      ((t[e + 1] = t[e + 2]), (t[e + 2] = n));
    }
  let i = new u();
  return (
    i.setAttribute(`position`, new a(e, 3)),
    i.setIndex(t),
    i.rotateX(-Math.PI / 2),
    i.translate(0, n, 0),
    i.computeVertexNormals(),
    i
  );
}
function Z(e, n, r, i, a, o, s, c) {
  let l = Math.max(8, Math.round((Math.abs(o - a) * r) / 2.2)),
    u = [],
    d = [];
  for (let t = 0; t <= l; t++) {
    let s = a + (o - a) * (t / l),
      c = Math.cos(s),
      d = Math.sin(s);
    (u.push(e + c * (r - i / 2), -(n + d * (r - i / 2)), 0),
      u.push(e + c * (r + i / 2), -(n + d * (r + i / 2)), 0));
  }
  for (let e = 0; e < l; e++) {
    let t = e * 2;
    d.push(t, t + 2, t + 1, t + 1, t + 2, t + 3);
  }
  let f = pe(u, d, s),
    p = new t(f, c);
  return ((p.receiveShadow = !0), p);
}
function me(e, n, r, i) {
  let a = e.length,
    o = [],
    s = [];
  for (let t = 0; t < a; t++)
    o.push(e[t][0], -e[t][1], 0, n[t][0], -n[t][1], 0);
  for (let e = 0; e < a - 1; e++) {
    let t = e * 2,
      n = t + 1,
      r = t + 2,
      i = t + 3;
    s.push(t, n, r, n, i, r);
  }
  let c = pe(o, s, r),
    l = new t(c, i);
  return ((l.receiveShadow = !0), l);
}
function he(e, n, r, i) {
  let a = new p(),
    o = [],
    s = [],
    c = [];
  for (let t = 0; t <= 144; t++) {
    let n = t / 144,
      r = Math.PI / 2 + Math.PI * n,
      i = Math.PI / 2 - Math.PI * n,
      a = Math.sin(r) * e;
    (o.push([Math.cos(r) * e, a]), s.push([Math.cos(i) * e, a]));
    let l;
    ((l =
      a >= 0
        ? Math.cos(Math.PI / 2 + (Math.PI * (e - a)) / e) * (e / 2)
        : Math.cos(Math.PI / 2 - (Math.PI * -a) / e) * (e / 2)),
      c.push([l, a]));
  }
  (a.add(me(o, c, n, r)), a.add(me(s, c, n, i)));
  let l = O(`stone`, { color: 14271625, roughness: 0.68, repeat: 3 });
  (a.add(Z(0, -e / 2, e / 2, 1.1, -Math.PI / 2, Math.PI / 2, n + 0.012, l)),
    a.add(Z(0, e / 2, e / 2, 1.1, Math.PI / 2, Math.PI * 1.5, n + 0.012, l)));
  let u = O(`stone`, { color: 15985885, roughness: 0.58, repeat: 2 });
  (a.add(Z(0, -e / 2, e / 2, 0.15, -Math.PI / 2, Math.PI / 2, n + 0.016, u)),
    a.add(Z(0, e / 2, e / 2, 0.15, Math.PI / 2, Math.PI * 1.5, n + 0.016, u)));
  let d = e / 7,
    f = (e, r) => {
      let i = new p();
      ((i.position.z = e), i.add(F(d, d * 1.015, 0.16, r, 0, n + 0.08, 0, 64)));
      let a = new t(new v(d * 0.9, 40, 18), r);
      return (
        a.scale.set(1, 0.34, 1),
        (a.position.y = n + 0.16),
        (a.receiveShadow = !0),
        i.add(a),
        i.add(G(d + 0.06, d + 0.3, n + 0.161, l, 72)),
        i
      );
    };
  return (a.add(f(e / 2, r)), a.add(f(-e / 2, i)), a);
}
function ge(e, n = 1) {
  let r = new p(),
    i = O(`stone`, {
      color: 13214300,
      roughness: 0.62,
      metalness: 0.06,
      repeat: 2,
    }),
    a = O(`stone`, { color: 2369066, roughness: 0.62, repeat: 4 });
  (r.add(W(6.6 * n, e, a, 96)),
    r.add(G(6.24 * n, 6.6 * n, e + 0.008, i, 96)),
    r.add(G(5.78 * n, 6.22 * n, e + 0.008, i)),
    r.add(G(3.52 * n, 4 * n, e + 0.008, i)),
    r.add(G(1.92 * n, 2.26 * n, e + 0.008, i)),
    r.add(W(2.1 * n, e + 0.012, i, 40)));
  for (let a = 0; a < 12; a++) {
    let o = (a / 12) * Math.PI * 2,
      s = new t(new y(1.15 * n, 0.06, 0.34 * n), i);
    (s.position.set(Math.cos(o) * 2.86 * n, e + 0.012, Math.sin(o) * 2.86 * n),
      (s.rotation.y = -o),
      r.add(s));
  }
  for (let t = 0; t < 4; t++) {
    let a = (t / 4) * Math.PI * 2 + Math.PI / 8,
      o = new p();
    (o.position.set(Math.cos(a) * 4.55 * n, e + 0.014, Math.sin(a) * 4.55 * n),
      (o.rotation.y = -a),
      o.add(j(2.1 * n, 0.07, 0.4 * n, i, 0, 0, 0)),
      o.add(j(0.42 * n, 0.07, 0.36 * n, i, 1.15 * n, 0, 0.03 * n)),
      o.add(j(0.46 * n, 0.07, 0.28 * n, i, 1.33 * n, 0, 0.22 * n)));
    for (let e of [-1, 1]) {
      let t = j(1 * n, 0.06, 0.32 * n, i, -0.14 * n, 0, e * 0.46 * n);
      ((t.rotation.y = e * 0.5), o.add(t));
    }
    (o.add(j(0.82 * n, 0.06, 0.22 * n, i, -1.3 * n, 0, 0)), r.add(o));
  }
  return r;
}
function _e(e, t) {
  return e >= 0
    ? Math.cos(Math.PI / 2 + (Math.PI * (t - e)) / t) * (t / 2)
    : Math.cos(Math.PI / 2 - (Math.PI * -e) / t) * (t / 2);
}
function ve(e, t) {
  let n = e / 7,
    r = t + 3.2,
    i = null;
  for (let a = 0; a < 360; a += 1.5)
    for (let o = e * 0.42; o <= e * 0.84; o += 1) {
      let s = (a * Math.PI) / 180,
        c = Math.cos(s) * o,
        l = Math.sin(s) * o,
        u = c - _e(l, e);
      if (u < r || o + t + 2.6 > e - 1.5) continue;
      let d = Math.hypot(c, l - e / 2),
        f = Math.hypot(c, l + e / 2);
      if (d < n + r || f < n + r || Math.hypot(c, l) < r) continue;
      let p = Math.min(d - n, f - n, u, e - o - t) - 2;
      (!i || p > i.score) &&
        (i = { x: c, z: l, score: p, dUp: d, dDn: f, sLine: u });
    }
  return i;
}
function ye(e, t, n, r = 1) {
  let i = new p();
  i.position.set(e, n, t);
  let a = O(`stone`, { color: 13616818, roughness: 0.92, repeat: 3 }),
    o = O(`stone`, { color: 7106678, roughness: 0.9, repeat: 2 }),
    s = 6.6 * r;
  (i.add(F(s + 1.55, s + 1.55, 0.18, a, 0, 0.09, 0, 72)),
    i.add(F(s + 0.75, s + 0.92, 0.18, a, 0, 0.27, 0, 72)),
    i.add(F(s + 0.12, s + 0.34, 0.26, o, 0, 0.49, 0, 72)),
    i.add(G(s + 0.02, s + 0.2, 0.615, a, 80)),
    i.add(ge(0.63, r)));
  for (let [e, t] of re(4, s + 2, Math.PI / 4))
    (i.add(F(0.26, 0.32, 0.5, a, e, 0.25, t, 8)),
      i.add(F(0.1, 0.1, 0.12, o, e, 0.56, t, 8)));
  return (
    X(e, t, s + 1.5, s + 1.5, n + 0.022),
    (i.userData.type = `sunBirdStand`),
    (i.userData.radius = s),
    (i.userData.platformH = 0.63),
    i
  );
}
function be(e, n, r) {
  let i = new p(),
    a = O(`stone`, { color: 11117204, roughness: 0.9, repeat: 6 }),
    o = O(`water`, {
      color: 5078934,
      roughness: 0.25,
      metalness: 0.15,
      transparent: !0,
      opacity: 0.72,
      repeat: 4,
    }),
    s = (e + n) / 2;
  i.add(G(e + 0.6, n - 0.6, r + 0.06, o, 128));
  let c = new t(new g(e + 0.35, 0.38, 6, 96), a);
  ((c.rotation.x = Math.PI / 2),
    (c.position.y = r + 0.3),
    (c.receiveShadow = !0),
    i.add(c));
  let l = new t(new g(n - 0.35, 0.42, 6, 96), a);
  ((l.rotation.x = Math.PI / 2),
    (l.position.y = r + 0.34),
    (l.receiveShadow = !0),
    i.add(l));
  for (let [e, t] of re(48, s))
    (i.add(F(0.06, 0.12, 0.66, A.metal, e, r + 0.36, t, 6)),
      i.add(F(0.13, 0.13, 0.08, A.metal, e, r + 0.72, t, 6)));
  return i;
}
function Q(e, t, n, r, i = 3.6, a = 1) {
  let o = new p();
  (o.position.set(t, 0, n),
    (o.rotation.y = r),
    o.add(j(1.1, 0.16, 0.4, A.stoneDark, 0, 0.08, 0)),
    o.add(j(0.14, 1.45, 0.2, A.metal, 0, 0.72, 0)));
  let s = D({ text: e, w: i, h: a, bg: 2498843, fg: 14201962 });
  return (s.position.set(0, 1.42, 0.11), o.add(s), o);
}
function xe() {
  let e = new p(),
    t = O(`wood`, { color: 8014386, roughness: 0.9, repeat: 2 }),
    n = O(`stone`, { color: 11117204, roughness: 0.95, repeat: 3 });
  e.add(j(15.6, 0.5, 6.6, n, 0, 0.25, 0));
  for (let r of [-5, -1.7, 1.7, 5])
    (e.add(F(0.24, 0.28, 5.4, t, r, 3.2, 0, 10)),
      e.add(F(0.3, 0.3, 0.2, n, r, 0.6, 0, 10)));
  for (let n of [-1.9, 1.9]) e.add(j(10.6, 0.4, 0.34, t, 0, 5.5, n));
  for (let n of [-3.35, 0, 3.35]) e.add(j(2.5, 0.26, 0.3, t, n, 5, 1.95));
  e.add(j(11.6, 0.3, 4.6, t, 0, 5.86, 0));
  let r = w({
    w: 12.6,
    d: 7.4,
    h: 2.6,
    overhang: 1.15,
    color: 5527644,
    rows: 7,
    cols: 11,
    curve: 0.3,
  });
  ((r.position.y = 6), e.add(r));
  let i = D({
    text: `大熊猫繁育研究基地`,
    w: 6.2,
    h: 1.4,
    bg: 3351578,
    fg: 14464095,
  });
  return (i.position.set(0, 4.62, 1.96), e.add(i), e);
}
function Se(e) {
  let t = new p(),
    n = O(`wood`, { color: 8014386, roughness: 0.9, repeat: 2 }),
    r = O(`plaster`, { color: 14932935, roughness: 0.95, repeat: 3 }),
    i = O(`stone`, { color: 11248790, roughness: 0.95, repeat: 3 });
  (t.add(j(8.6, 0.45, 5.4, i, 0, 0.23, 0)),
    t.add(j(7.4, 3.2, 4.2, r, 0, 1.85, 0)),
    ne(t, { w: 7.4, d: 4.2, h: 3, x: 0, y: 0.45, z: 0, pilM: n, bandM: i }));
  for (let e of [-1.6, 0, 1.6]) t.add(F(0.16, 0.2, 3.4, n, 3.2, 1.85, e, 8));
  for (let e of [-1.1, 1.1])
    t.add(
      j(
        0.1,
        1,
        1.3,
        O(`wood`, { color: 2825493, roughness: 0.95, repeat: 1 }),
        3.72,
        1.7,
        e,
      ),
    );
  let a = w({
    w: 9.2,
    d: 6.2,
    h: 2.1,
    overhang: 1,
    color: 5527644,
    rows: 6,
    cols: 10,
    curve: 0.28,
  });
  ((a.position.y = 3.45), t.add(a));
  let o = D({
    text: e < 0 ? `售 票` : `检 票 入 口`,
    w: 2.6,
    h: 0.7,
    bg: 3351578,
    fg: 14464095,
  });
  return (
    o.position.set(3.8, 2.8, 0),
    (o.rotation.y = Math.PI / 2),
    t.add(o),
    t
  );
}
function Ce({
  x: e,
  z: n,
  size: r = 34,
  ry: i = 0,
  seed: a = 1,
  pool: s = !0,
  open: c = !1,
  avoid: l = [],
}) {
  let u = new p();
  (u.position.set(e, 0, n), (u.rotation.y = i));
  let f = r / 2,
    m = M(a * 977 + 13),
    h = O(`stone`, { color: 9275516, roughness: 0.98, repeat: 4 }),
    g = O(`wood`, { color: 7031860, roughness: 0.95, repeat: 2 }),
    _ = O(`stone`, { color: 11117204, roughness: 0.95, repeat: 3 });
  u.add(U(r, r, 7308103, 0.05));
  let v = [
    O(`plaster`, { color: 6584895, roughness: 1, repeat: 3 }),
    O(`plaster`, { color: 8163401, roughness: 1, repeat: 3 }),
    O(`plaster`, { color: 6979394, roughness: 1, repeat: 3 }),
  ];
  for (let e = 0; e < 4; e++) {
    let n = r * (0.3 + m() * 0.3),
      i = r * (0.24 + m() * 0.26),
      s = (m() - 0.5) * (r - n - 2.4),
      c = (m() - 0.5) * (r - i - 2.4),
      l = new t(new o(n, i), v[(e + a) % 3]);
    ((l.rotation.x = -Math.PI / 2),
      l.position.set(s, 0.0575 + e * 0.0012, c),
      u.add(l));
  }
  let y = O(`stone`, { color: 11773324, roughness: 1, repeat: 3 }),
    b = new t(new o(r * 0.88, 4.6), y);
  ((b.rotation.x = -Math.PI / 2), b.position.set(0, 0.03, f + 4.6), u.add(b));
  for (let e of [-1, 1]) {
    let n = new t(new o(2.6, 5.4), y);
    ((n.rotation.x = -Math.PI / 2),
      n.position.set(e * (r * 0.31 + 1.7), 0.031, f + 2.6),
      u.add(n));
  }
  let x = [],
    S = [
      { ax: 0, az: -f, lx: r, lz: 0.32, h: 1.5 },
      { ax: -f, az: 0, lx: 0.32, lz: r, h: 1.5 },
      { ax: f, az: 0, lx: 0.32, lz: r, h: 1.5 },
      { ax: 0, az: f, lx: r, lz: 0.32, h: 1.1 },
    ],
    C = [];
  for (let e of S) {
    u.add(j(e.lx || 0.32, 0.52, e.lz || 0.32, _, e.ax, 0.26, e.az));
    let t = Math.max(e.lx, e.lz),
      n = Math.max(2, Math.round(t / 2.2));
    for (let r = 0; r <= n; r++) {
      let i = r / n - 0.5,
        a = e.lx > e.lz ? i * t : e.ax,
        o = e.lx > e.lz ? e.az : i * t;
      (u.add(j(0.18, e.h, 0.18, g, a, e.h / 2, o)),
        u.add(j(0.28, 0.14, 0.28, g, a, e.h + 0.07, o)));
    }
    for (let n of [e.h * 0.42, e.h * 0.72, e.h * 0.97])
      u.add(
        j(
          e.lx > e.lz ? t : 0.13,
          0.13,
          e.lx > e.lz ? 0.13 : t,
          g,
          e.ax,
          n,
          e.az,
        ),
      );
    C.push({
      len: +t.toFixed(1),
      posts: n + 1,
      spacing: +(t / n).toFixed(2),
      h: e.h,
    });
  }
  let T = [-f * 0.52, -f * 0.5];
  for (let e = 0; e < 14; e++) {
    let e = 0.9 + m() * 1.6,
      n = e * (0.8 + m() * 0.5),
      r = e * (0.6 + m() * 0.5),
      i = e * (0.8 + m() * 0.5),
      a = 0.934 * Math.hypot(n, r, i),
      o = new t(B, h);
    (o.scale.set(n, r, i),
      o.position.set(T[0] + (m() - 0.5) * 9, a * 0.9, T[1] + (m() - 0.5) * 7.5),
      o.rotation.set(m() * 3, m() * 3, m() * 3),
      u.add(o));
  }
  for (let e = 0; e < 12; e++) {
    let e = 0.4 + m() * 0.8,
      n = new t(B, h);
    (n.scale.setScalar(e),
      n.position.set(
        T[0] + (m() - 0.5) * 8,
        1.55 + e * 0.8 + m() * 0.5,
        T[1] + (m() - 0.5) * 6,
      ),
      n.rotation.set(m() * 3, m() * 3, m() * 3),
      u.add(n));
  }
  x.push({ x: T[0], z: T[1], r: 5.2 });
  let D = [f * 0.34, -f * 0.06];
  for (let e of [-1, 1])
    for (let t of [-1, 1])
      u.add(F(0.15, 0.17, 2.9, g, D[0] + e * 2.6, 1.45, D[1] + t * 1.9, 8));
  for (let [e, t] of [
    [2.75, 5.6],
    [1.7, 5.6],
    [0.95, 5],
  ]) {
    let n = F(0.13, 0.13, t, g, D[0], e, D[1] - 1.9, 8);
    ((n.rotation.z = Math.PI / 2), u.add(n));
  }
  (u.add(j(3, 0.14, 2.4, g, D[0] - 1.4, 2.2, D[1] + 1.9)),
    u.add(j(2.6, 0.14, 2.1, g, D[0] + 2, 1.9, D[1] + 1.9)));
  let k = j(1.3, 0.12, 4, g, D[0] - 2.9, 1, D[1] + 0.6);
  if (
    ((k.rotation.x = 0.36), u.add(k), x.push({ x: D[0], z: D[1], r: 3.4 }), s)
  ) {
    let e = [2, f * 0.26],
      n = new t(
        new d(1, 40),
        O(`water`, {
          color: 4157300,
          roughness: 0.2,
          metalness: 0.18,
          transparent: !0,
          opacity: 0.78,
        }),
      );
    ((n.rotation.x = -Math.PI / 2),
      n.scale.set(6.2, 4.6, 1),
      n.position.set(e[0], 0.2, e[1]),
      u.add(n));
    for (let n = 0; n < 26; n++) {
      let r = (n / 26) * Math.PI * 2,
        i = 0.42 + m() * 0.5,
        a = new t(B, h);
      (a.scale.setScalar(i),
        a.position.set(
          e[0] + Math.cos(r) * 6.3,
          i * 1,
          e[1] + Math.sin(r) * 4.7,
        ),
        a.rotation.set(m() * 3, m() * 3, m() * 3),
        u.add(a));
    }
    x.push({ x: e[0], z: e[1], r: 6.9 });
  }
  if (!c) {
    let e = new p();
    (e.position.set(0, 0, -f - 4.4),
      (e.userData.isShed = !0),
      e.add(j(11, 0.4, 6.6, _, 0, 0.2, 0)),
      e.add(
        j(
          9.8,
          3.4,
          5.4,
          O(`plaster`, { color: 14603970, roughness: 0.95, repeat: 3 }),
          0,
          2,
          0,
        ),
      ));
    for (let t of [-3.6, -1.2, 1.2, 3.6])
      e.add(j(0.34, 3.2, 0.34, g, t, 2, 2.75));
    e.add(
      j(
        3,
        2.3,
        0.2,
        O(`wood`, { color: 2825493, roughness: 0.95, repeat: 1 }),
        0,
        1.35,
        2.7,
      ),
    );
    let t = w({
      w: 11.6,
      d: 7,
      h: 2.2,
      overhang: 1,
      color: 5527644,
      rows: 6,
      cols: 10,
      curve: 0.26,
    });
    ((t.position.y = 3.7), e.add(t), u.add(e));
  }
  let N = j(r * 0.62, 0.28, 3.6, _, 0, 0.14, f + 2.4);
  ((N.userData.isDeck = !0), u.add(N));
  for (let e of [-1, 1])
    u.add(j(0.12, 1, 0.12, A.metal, e * r * 0.3, 0.62, f + 4.1));
  u.add(j(r * 0.6, 0.08, 0.08, A.metal, 0, 1.05, f + 4.1));
  let P = (e, t, n) => l.some((r) => Math.hypot(e - r[0], t - r[1]) < n),
    I = 0;
  for (let e = 0; e < 48 && I < (c ? 1 : 4); e++) {
    let e = m() * 6.28,
      t = 4 + m() * (f - 7),
      n = Math.cos(e) * t,
      r = Math.sin(e) * t;
    (s && ((n - 2) / 7.8) ** 2 + ((r - f * 0.26) / 6.2) ** 2 < 1) ||
      Math.hypot(n - T[0], r - T[1]) < 7.5 ||
      Math.hypot(n - D[0], r - D[1]) < 4.5 ||
      P(n, r, 6.2) ||
      (u.add(E({ x: n, z: r, h: 9 + m() * 3, s: 1, seed: a + 100 + I })),
      x.push({ x: n, z: r, r: 2.6 }),
      I++);
  }
  let L = O(`plaster`, { color: 6257212, roughness: 1, repeat: 2 }),
    R = O(`plaster`, { color: 7441222, roughness: 1, repeat: 2 });
  for (let e = 0; e < (c ? 14 : 22); e++) {
    let n = m() * 6.2831853,
      i = 2.5 + m() * (f - 4),
      a = Math.cos(n) * i,
      o = Math.sin(n) * i;
    if (
      (Math.abs(a) < r * 0.31 + 1 && o > f - 1.5) ||
      (s && ((a - 2) / 8) ** 2 + ((o - f * 0.26) / 6.4) ** 2 < 1)
    )
      continue;
    let c = new t(z, e % 2 ? L : R),
      l = 0.35 + m() * 0.3;
    (c.scale.set(l * 1.4, l * 0.75, l * 1.4),
      c.position.set(a, l * 0.55 + 0.05, o),
      u.add(c));
  }
  let V = { x0: -r * 0.31 - 0.4, x1: r * 0.31 + 0.4, z0: f - 0.4, z1: f + 4.2 },
    H = { x0: -7.6, x1: 7.6, z0: -f - 9.4, z1: -f - 0.4 },
    W = (e, t, n, r) =>
      t > e.x0 - r && t < e.x1 + r && n > e.z0 - r && n < e.z1 + r,
    G = 0;
  for (let e = 0; e < 26; e++) {
    let t = (e / 26) * Math.PI * 2;
    if (Math.sin(t) > 0.8) continue;
    let n = f + 2.6 + (e % 3) * 1.8,
      r = Math.cos(t) * n,
      i = Math.sin(t) * n;
    if (W(V, r, i, 2.7) || W(H, r, i, 2.5)) continue;
    let o = we({ x: r, z: i, s: 0.58 + (e % 4) * 0.06, seed: a * 31 + e });
    ((o.userData.isBamboo = !0),
      (o.userData.at = [+r.toFixed(2), +i.toFixed(2)]),
      u.add(o),
      G++);
  }
  let K = 1.15,
    q = Math.max(3, f - 2.2),
    J = (e, t, n) => {
      let r = 1 / 0;
      for (let n of x) r = Math.min(r, Math.hypot(e - n.x, t - n.z) - n.r - K);
      for (let i of n) r = Math.min(r, Math.hypot(e - i[0], t - i[1]) - K * 2);
      return r;
    },
    Y = [];
  for (let e of l) {
    let t = null;
    for (let n = 0; n <= 7.01 && !t; n += 0.4) {
      let r = n < 0.01 ? 1 : Math.max(10, Math.round(n * 16));
      for (let i = 0; i < r && !t; i++) {
        let a = (i / r) * Math.PI * 2 + n * 0.7,
          o = e[0] + Math.cos(a) * n,
          s = e[1] + Math.sin(a) * n;
        Math.abs(o) > q || Math.abs(s) > q || J(o, s, Y) < 0.8 || (t = [o, s]);
      }
    }
    let n = (e) => Math.max(-q, Math.min(q, e));
    Y.push(t || [n(e[0]), n(e[1])]);
  }
  return (
    (u.userData.spots = Y.map((e) => [+e[0].toFixed(2), +e[1].toFixed(2)])),
    (u.userData.obstacles = x.map((e) => ({
      x: +e.x.toFixed(2),
      z: +e.z.toFixed(2),
      r: e.r,
    }))),
    (u.userData.fence = C),
    (u.userData.pandaHalfW = K),
    (u.userData.trees = I),
    (u.userData.bamboo = G),
    (u.userData.groundY = 0.05),
    (u.userData.groundTopY = 0.062),
    (u.userData.half = f),
    u
  );
}
function we({ x: e = 0, z: n = 0, s: r = 1, seed: i = 1 } = {}) {
  let a = new p();
  a.position.set(e, 0, n);
  let o = M(i),
    s = O(`plaster`, { color: 9280083, roughness: 0.92, repeat: 2 }),
    c = O(`plaster`, { color: 7310403, roughness: 1, repeat: 2 }),
    l = O(`plaster`, { color: 8494158, roughness: 1, repeat: 2 }),
    u = r * (o() < 0.42 ? 1 : o() < 0.66 ? 1.28 : 1.6),
    d = 6 + Math.floor(o() * 3);
  for (let e = 0; e < d; e++) {
    let e = o() * 1.35,
      n = o() * Math.PI * 2,
      r = Math.cos(n) * e,
      i = Math.sin(n) * e,
      d = (6 + o() * 5) * u,
      f = (o() - 0.5) * 0.16,
      p = (o() - 0.5) * 0.16,
      m = F(0.055 * u, 0.075 * u, d, s, 0, 0, 0, 5);
    (m.position.set(r, d / 2, i), m.rotation.set(p, 0, -f), a.add(m));
    let h = 2 + +(o() > 0.45);
    for (let e = 0; e < h; e++) {
      let n = (0.5 + o() * 0.45) * u,
        s = new t(z, o() > 0.5 ? c : l);
      (s.position.set(
        r + Math.sin(f * 2) * d * 0.5 + (o() - 0.5) * 0.7,
        d * (0.74 + e * 0.1),
        i + Math.sin(p * 2) * d * 0.5 + (o() - 0.5) * 0.7,
      ),
        s.scale.set(n * 1.15, n * 0.6, n * 1.15),
        (s.castShadow = !0),
        a.add(s));
    }
  }
  return a;
}
function Te() {
  let e = new p(),
    n = O(`plaster`, { color: 6058048, roughness: 1, repeat: 6 }).clone();
  n.side = 2;
  let r = [
      new h(154, 0.02),
      new h(159, 0.42),
      new h(166, 0.95),
      new h(171, 0.66),
      new h(176, -0.02),
    ],
    a = new t(new i(r, 96), n);
  ((a.receiveShadow = !0), e.add(a));
  let o = O(`plaster`, { color: 5466170, roughness: 1, repeat: 8 }).clone();
  o.side = 2;
  let s = new t(new b(168.5, 169.2, 2.1, 96, 1, !0), o);
  ((s.position.y = 1), (s.castShadow = !0), (s.receiveShadow = !0), e.add(s));
  let c = O(`plaster`, { color: 5993024, roughness: 1, repeat: 2 }),
    l = O(`plaster`, { color: 5005622, roughness: 1, repeat: 2 }),
    u = M(6604);
  for (let n = 0; n < 110; n++) {
    let r = (n / 110) * Math.PI * 2 + (u() - 0.5) * 0.03,
      i = 167.4 + u() * 2.2,
      a = 1 + u() * 0.9,
      o = new t(z, n % 2 ? c : l);
    (o.scale.set(a * 1.25, a * 0.85, a * 1.25),
      o.position.set(Math.cos(r) * i, 1.9 + u() * 0.55, Math.sin(r) * i),
      (o.castShadow = !0),
      e.add(o));
  }
  return e;
}
function Ee() {
  let e = new p(),
    n = M(24601),
    r = O(`plaster`, { color: 7034422, roughness: 1, repeat: 1 }),
    i = [
      O(`plaster`, { color: 5203511, roughness: 1, repeat: 2 }),
      O(`plaster`, { color: 5993280, roughness: 1, repeat: 2 }),
      O(`plaster`, { color: 6716487, roughness: 1, repeat: 2 }),
    ],
    a = [
      { r0: 190, r1: 236, n: 74, h0: 6, dh: 4.5, cheap: !1 },
      { r0: 226, r1: 262, n: 140, h0: 9, dh: 5, cheap: !1 },
      { r0: 258, r1: 320, n: 180, h0: 11, dh: 7, cheap: !1 },
      { r0: 316, r1: 462, n: 220, h0: 14, dh: 10, cheap: !0 },
      { r0: 456, r1: 760, n: 420, h0: 18, dh: 14, cheap: !0 },
    ],
    o = {
      placed: 0,
      skipped: 0,
      pockets: 0,
      gaps: 0,
      innerRadii: [],
      minR: 1 / 0,
      maxR: 0,
    };
  for (let s of a)
    for (let c = 0; c < s.n; c++) {
      let l = (c / s.n) * Math.PI * 2 + (n() - 0.5) * 0.07,
        u = s.r0 + n() * (s.r1 - s.r0),
        d = n();
      if ((d < 0.2 && ((u -= 12 + n() * 22), o.pockets++), d > 0.97)) {
        o.gaps++;
        continue;
      }
      if (u < 176) {
        o.skipped++;
        continue;
      }
      let f = s.h0 + n() * s.dh,
        p = f * (0.26 + n() * 0.1),
        m = Math.cos(l) * u,
        h = Math.sin(l) * u;
      (o.placed++,
        u < o.minR && (o.minR = u),
        u > o.maxR && (o.maxR = u),
        s === a[0] && o.innerRadii.push(+u.toFixed(1)));
      let g = new t(z, i[(c + Math.floor(u)) % 3]);
      s.cheap
        ? (g.scale.set(p * 1.1, f * 0.5, p * 1.1),
          g.position.set(m, -0.06 + f * 0.48, h),
          e.add(g))
        : (e.add(F(p * 0.09, p * 0.14, f * 0.62, r, m, -0.06 + f * 0.31, h, 5)),
          g.scale.set(p, f * 0.42, p),
          g.position.set(m, -0.06 + f * 0.66, h),
          e.add(g));
    }
  return ((e.userData.forest = o), e);
}
var $ = null;
function De() {
  if ($) return $;
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`);
  ((t.fillStyle = `#ffffff`), t.fillRect(0, 0, 128, 128));
  for (let e = 0; e < 3; e++) {
    ((t.fillStyle = `rgba(120,110,96,0.22)`),
      t.fillRect(0, e * 42 + 38, 128, 3));
    for (let n = 0; n < 3; n++) {
      let r = 4 + n * 42,
        i = e * 42 + 9;
      ((t.fillStyle = `rgba(64,74,84,0.88)`),
        t.fillRect(r, i, 28, 24),
        (t.fillStyle = `rgba(196,208,220,0.55)`),
        t.fillRect(r + 2, i + 2, 11, 9),
        (t.fillStyle = `rgba(255,252,244,0.9)`),
        t.fillRect(r - 1, i + 24, 30, 3));
    }
  }
  return (
    ($ = new _(e)),
    ($.wrapS = n),
    ($.wrapT = n),
    $.repeat.set(0.18, 0.18),
    ($.needsUpdate = !0),
    $
  );
}
function Oe(e) {
  let t = [];
  e.traverse((e) => {
    e && e.isMesh && /buildings:detail/i.test(e.name || ``) && t.push(e);
  });
  for (let e of t) e.parent && e.parent.remove(e);
  return t.length;
}
function ke(e) {
  let t = 0;
  return (
    e.traverse((e) => {
      if (!e || !e.isMesh || !/^buildings:body/i.test(e.name || ``)) return;
      let n = Array.isArray(e.material) ? e.material : [e.material];
      for (let e of n)
        e &&
          !e.__winTex &&
          ((e.map = De()), (e.__winTex = !0), (e.needsUpdate = !0));
      t++;
    }),
    t
  );
}
function Ae(e, t = 1.4) {
  if (!e || e.length < 4) return null;
  let n = 1 / 0,
    r = -1 / 0,
    i = 1 / 0,
    a = -1 / 0,
    o = 0;
  for (let t = 0; t < e.length; t++) {
    let [s, c] = e[t];
    ((n = Math.min(n, s)),
      (r = Math.max(r, s)),
      (i = Math.min(i, c)),
      (a = Math.max(a, c)));
    let [l, u] = e[(t + 1) % e.length];
    o += s * u - l * c;
  }
  o = Math.abs(o) / 2;
  let s = r - n,
    c = a - i;
  if (s < 5 || c < 5 || o / (s * c) < 0.86) return null;
  for (let [o, s] of e)
    if (Math.min(o - n, r - o, s - i, a - s) > t) return null;
  return { cx: (n + r) / 2, cz: (i + a) / 2, w: s, d: c };
}
function je(e, t, { aoY: n = 0.02, aoOp: r = 0.5 } = {}) {
  let i = O(`stone`, { color: 14208954, roughness: 0.9, repeat: 3 }),
    a = O(`stone`, { color: 12827301, roughness: 0.95, repeat: 3 }),
    o = 0,
    s = 0;
  for (let r of e) {
    let c = r.height || 8,
      l = Ae(r.poly);
    if (Number.isFinite(r.cx) && Number.isFinite(r.cz)) {
      let e = 1 / 0,
        t = -1 / 0,
        i = 1 / 0,
        a = -1 / 0;
      for (let [n, o] of r.poly || [])
        ((e = Math.min(e, n)),
          (t = Math.max(t, n)),
          (i = Math.min(i, o)),
          (a = Math.max(a, o)));
      let o = Math.min(56, t - e),
        c = Math.min(56, a - i);
      o > 3 && c > 3 && (X(r.cx, r.cz, o * 0.5 + 5, c * 0.5 + 5, n), s++);
    }
    if (!l) continue;
    let u = {
        bldg: e.indexOf(r),
        cx: +l.cx.toFixed(2),
        cz: +l.cz.toFixed(2),
        w: +l.w.toFixed(2),
        d: +l.d.toFixed(2),
        h: c,
      },
      d = j(l.w + 0.7, 0.42, l.d + 0.7, i, l.cx, c - 0.21, l.cz);
    ((d.userData.trim = { ...u, kind: `cornice` }), t.add(d));
    let f = 0.34,
      p = 0.62,
      m = c + p / 2,
      h = [
        j(l.w, p, f, a, l.cx, m, l.cz - l.d / 2 + f / 2),
        j(l.w, p, f, a, l.cx, m, l.cz + l.d / 2 - f / 2),
        j(f, p, l.d - f * 2, a, l.cx - l.w / 2 + f / 2, m, l.cz),
        j(f, p, l.d - f * 2, a, l.cx + l.w / 2 - f / 2, m, l.cz),
      ];
    for (let e of h) ((e.userData.trim = { ...u, kind: `parapet` }), t.add(e));
    o++;
  }
  return { trims: o, ao: s };
}
function Me(e) {
  let t = new p();
  ((t.name = `chengdu-tianfu-square`), ee());
  let n = V(e, L),
    r = O(`stone`, { color: 5132887, roughness: 0.8, repeat: 8 }),
    i = O(`stone`, { color: 14998987, roughness: 0.9, repeat: 8 }),
    a = O(`stone`, { color: 9407880, roughness: 0.92, repeat: 6 }),
    o = O(`stone`, { color: 11972768, roughness: 0.95, repeat: 4 });
  (t.add(T({ w: 340, d: 340, cell: 3.4, color: 11972513, y: 0 })),
    t.add(C(n, { radiusMeters: 168, y: 0.02 }).group),
    t.add(T({ w: 190, d: 190, cell: 1.5, color: 11051668, y: 0.06 })));
  let s = 0.1;
  for (let e of [-1, 1])
    (t.add(j(190, 0.1, 2.6, o, 0, s, e * 93.7)),
      t.add(j(2.6, 0.1, 190, o, e * 93.7, s, 0)));
  let c = O(`stone`, { color: 7301727, roughness: 0.95, repeat: 1 });
  for (let e = 0; e < 12; e++) {
    let n = (e / 12) * Math.PI * 2,
      r = j(
        0.16,
        0.02,
        11.400000000000006,
        c,
        Math.cos(n) * 85.7,
        0.078,
        Math.sin(n) * 85.7,
      );
    ((r.rotation.y = Math.PI / 2 - n), t.add(r));
  }
  let l = 0.22;
  (t.add(he(75, l, r, i)),
    t.add(G(75, 78.2, l, a, 160)),
    t.add(G(78.2, 79.4, 0.224, o, 160)));
  for (let e of [-1, 1]) t.add(j(22, 0.02, 11.6, i, 0, 0.15, e * 88.9));
  let u = 0.79,
    d = ve(75, 6.6 * u),
    f = ye(d.x, d.z, l, u);
  (t.add(f),
    t.add(W(3.4, 0.224, a, 64)),
    t.add(G(3.4, 3.7, 0.228, o, 72)),
    t.add(be(80.6, 83.4, 0.2)));
  let m = [
      O(`plaster`, { color: 13197871, roughness: 0.9, repeat: 3 }),
      O(`plaster`, { color: 14198858, roughness: 0.9, repeat: 3 }),
      O(`plaster`, { color: 12076335, roughness: 0.9, repeat: 3 }),
      O(`plaster`, { color: 15720640, roughness: 0.9, repeat: 3 }),
    ],
    h = 11;
  for (let e of [-1, 1])
    for (let n of [-1, 1]) t.add(fe(e * 72, n * 72, 26, h++, m));
  for (let e of [-1, 1])
    for (let n = 0; n < 6; n++) {
      let r = -75 + n * 30;
      (t.add(ie(e * 88, r, 13.5)), X(e * 88, r, 1.75, 1.75, 0.075));
    }
  let g = [];
  for (let e of [-60, -20, 20, 60]) g.push([88.5, e, -Math.PI / 2]);
  for (let e of [-60, -20, 20, 60]) g.push([-88.5, e, Math.PI / 2]);
  for (let e of [-20, 20]) g.push([e, 88.5, Math.PI]);
  for (let e of [-20, 20]) g.push([e, -88.5, 0]);
  let _ = [
      [84, -30],
      [84, 30],
      [-84, -30],
      [-84, 30],
      [30, 84],
      [-30, 84],
    ],
    v = [
      [86, 86, (-3 * Math.PI) / 4],
      [-86, -86, Math.PI / 4],
    ],
    y = [
      [85.2, -45],
      [85.2, 45],
      [-85.2, -45],
      [-85.2, 45],
      [-45, 85.2],
      [45, 85.2],
      [-20, 85.2],
      [20, 85.2],
    ],
    b = [
      ...g.map((e) => [e[0], e[1]]),
      ..._,
      ...v.map((e) => [e[0], e[1]]),
      ...y,
    ],
    w = M(77003),
    D = 0;
  for (let e = 0; e < 96 && D < 40; e++) {
    let n = (e / 96) * Math.PI * 2 + 0.05,
      r = 85 + w() * 7,
      i = Math.cos(n) * r,
      a = Math.sin(n) * r;
    (Math.abs(i) > 56 && Math.abs(a) > 56) ||
      (Math.abs(Math.abs(i) - 88) < 4 && a > -82 && a < 82) ||
      b.some((e) => Math.hypot(i - e[0], a - e[1]) < 4.2) ||
      (w() < 0.5
        ? t.add(E({ x: i, z: a, h: 9.5 + w() * 3.5, s: 1, seed: 300 + e }))
        : t.add(I({ x: i, z: a, s: 1 + w() * 0.2, seed: 400 + e })),
      D++);
  }
  for (let [e, n, r] of g) (t.add(oe(e, n, r)), X(e, n, 1.4, 1.4, 0.075));
  for (let [e, n] of _)
    (t.add(ce(e, n, Math.atan2(-e, -n))), X(e, n, 1.9, 1.9, 0.075));
  (t.add(le(v[0][0], v[0][1], v[0][2], `小卖亭`)),
    t.add(le(v[1][0], v[1][1], v[1][2], `饮品 · 咖啡`)));
  for (let e of v) X(e[0], e[1], 2.9, 2.9, 0.075);
  for (let [e, n] of y) (t.add(se(e, n)), X(e, n, 0.62, 0.62, 0.075));
  (t.add(Q(`天府广场`, 0, 88, 0, 4.2, 1.2)),
    t.add(Q(`天府广场 · 太阳神鸟`, 0, -86, Math.PI, 4.2, 1)));
  for (let e of [-6, 0, 6]) (t.add(ue(e, -90, 16)), X(e, -90, 1.1, 1.1, 0.075));
  (t.add(de(52, -84, 0.22, `地铁 天府广场站`)),
    t.add(de(-52, 84, Math.PI - 0.22, `地铁 天府广场站`)),
    X(52, -84, 5.6, 4.2, 0.075),
    X(-52, 84, 5.6, 4.2, 0.075));
  for (let e of [-1, 1])
    for (let n = 0; n < 16; n++) {
      let r = -87 + n * 11.6;
      (t.add(F(0.22, 0.26, 0.75, o, r, 0.4, e * 91.6, 8)),
        t.add(F(0.22, 0.26, 0.75, o, e * 91.6, 0.4, r, 8)));
    }
  let k = x(n, { radiusMeters: 168 }),
    A = (e) => {
      let t = Number.isFinite(e.cx) ? e.cx : 0,
        n = Number.isFinite(e.cz) ? e.cz : 0;
      if (!Number.isFinite(e.cx) || !Number.isFinite(e.cz)) {
        let r = 0,
          i = 0;
        for (let t of e.poly) ((r += t[0]), (i += t[1]));
        ((t = r / Math.max(1, e.poly.length)),
          (n = i / Math.max(1, e.poly.length)),
          (e.cx = t),
          (e.cz = n));
      }
      return Math.abs(t) < 96 && Math.abs(n) < 96;
    },
    N = [],
    P = [];
  for (let e of k.buildings) {
    if (A(e)) continue;
    let t = 1 / 0;
    for (let n of e.poly) t = Math.min(t, Math.hypot(n[0], n[1]));
    if (t < 98) {
      let n = Math.hypot(e.cx, e.cz) || 1,
        r = e.cx / n,
        i = e.cz / n,
        a = 98 - t;
      ((e.poly = e.poly.map(([e, t]) => [e + r * a, t + i * a])),
        (e.cx += r * a),
        (e.cz += i * a));
    }
    let n = Math.hypot(e.cx, e.cz);
    n < 99 ||
      (n <= 138
        ? ((e.height = Math.max(
            7,
            Math.min(Number.isFinite(e.height) ? e.height : 20, 20),
          )),
          N.push(e))
        : ((e.height = Math.max(
            7,
            Math.min(Number.isFinite(e.height) ? e.height : 20, 26),
          )),
          P.push(e)));
  }
  let R = S(N, { style: `modern`, detail: `near`, heightScale: 1 }),
    z = S(P, { style: `modern`, detail: `far`, heightScale: 1 }),
    B = Oe(R) + Oe(z),
    H = ke(R),
    U = je(N, R, { aoY: 0.02, aoOp: 0.34 }),
    K = je(P, z, { aoY: 0.02, aoOp: 0.34 });
  (t.add(R), t.add(z));
  let q = {
      near: N.length,
      far: P.length,
      detailKilled: B,
      winMeshes: H,
      trims: U.trims + K.trims,
      ao: U.ao + K.ao,
    },
    J = [];
  return (
    (t.userData = {
      name: `天府广场`,
      plaza: `190×190m 花岗岩铺装（0.9m 板）`,
      taiji: `太极云图 直径 150m`,
      sunBird: `太阳神鸟镶板 直径 ${(13.2 * u).toFixed(1)}m（独立三层台座）`,
      emblem: {
        x: +d.x.toFixed(2),
        z: +d.z.toFixed(2),
        r: +(6.6 * u).toFixed(2),
        platformH: 0.63,
        sLineClear: +d.sLine.toFixed(2),
        eyeClear: +Math.min(d.dUp, d.dDn).toFixed(2),
        baseY: l,
      },
      fountain: `喷泉环 48 喷头`,
      lamps: 12,
      benches: g.length,
      umbrellas: _.length,
      kiosks: v.length,
      benchSpots: g.map(([e, t]) => [e, t]),
      umbrellaSpots: _,
      kioskSpots: v.map(([e, t]) => [e, t]),
      binSpots: y,
      planters: 4,
      planterCenters: [
        [72, 72],
        [-72, 72],
        [72, -72],
        [-72, -72],
      ],
      taijiOuterRing: 79.4,
      aoBatch: te(t),
      buildings: N.length + P.length,
      buildingStats: q,
      trees: D + 12,
      people: 0,
      peopleGroups: J.length,
      peopleGroupSize: `无（要求 5：不要人物）`,
      peopleColors: [],
      groups: J,
    }),
    t
  );
}
var Ne = 3.2;
function Pe(e) {
  let t = new p();
  ((t.name = `chengdu-panda-base`), ee());
  let n = V(e, R);
  t.add(U(340, 340, 6254656, 0));
  let r = C(n, { radiusMeters: 170, y: 0.02 });
  t.add(r.group);
  let i = (e, t) => H(r.roads, e, t),
    a = Te();
  ((a.userData.edgeBelt = { rHedge: 168.5, hHedge: 2.1, hBermMax: 0.95 }),
    t.add(a),
    t.add(Ee()));
  let o = t.children[t.children.length - 1].userData.forest,
    s = O(`stone`, { color: 12432288, roughness: 0.95, repeat: 2 });
  for (let e of [
    [46, 104, 10, 88],
    [90, 46.5, 90, 63],
    [93, -7, 60, 15],
    [-95, 26.5, -82, 46],
  ])
    t.add(P(e[0], e[1], e[2], e[3], 4.2, 0.05, s));
  let c = new p();
  (c.position.set(47, 0, 108),
    (c.rotation.y = -0.42),
    c.add(xe()),
    c.add(Se(-1).translateX(-13.2).translateZ(-1.2)),
    c.add(Se(1).translateX(13.2).translateZ(-1.2)),
    t.add(c),
    X(47, 108, 10.5, 8, 0.075));
  let l = new p();
  (l.position.set(66, 0, 118),
    (l.rotation.y = -0.9),
    l.add(
      j(
        6.4,
        0.8,
        5.2,
        O(`stone`, { color: 12893612, roughness: 0.9, repeat: 3 }),
        0,
        0.4,
        0,
      ),
    ));
  let u = N({ x: 0, z: 0, s: 2.2 });
  ((u.position.y = 0.8),
    (u.rotation.y = 0.5),
    l.add(u),
    (l.userData.statue = {
      s: 2.2,
      height: +(2.71 * 2.2).toFixed(2),
      baseY: 0.8,
    }));
  let d = D({
    text: `成都大熊猫繁育研究基地`,
    w: 3.4,
    h: 0.8,
    bg: 3811870,
    fg: 14467194,
  });
  (d.position.set(0, 0.62, 2.68),
    l.add(d),
    t.add(l),
    X(66, 118, 4.4, 3.8, 0.075),
    t.add(
      fe(70, 99, 12, 71, [
        O(`plaster`, { color: 13197871, roughness: 0.9, repeat: 3 }),
        O(`plaster`, { color: 14198858, roughness: 0.9, repeat: 3 }),
        O(`plaster`, { color: 12076335, roughness: 0.9, repeat: 3 }),
        O(`plaster`, { color: 15720640, roughness: 0.9, repeat: 3 }),
      ]),
    ));
  let f = [
      { x: -6, z: 76, size: 34, ry: 0.95, seed: 11, pool: !0 },
      { x: 90, z: 28, size: 32, ry: 0, seed: 23, pool: !0 },
      { x: 100, z: -25, size: 34, ry: -0.35, seed: 37, pool: !0 },
      { x: -95, z: 8, size: 32, ry: 0, seed: 41, pool: !1 },
      { x: 22, z: 42, size: 26, ry: 0.35, seed: 53, pool: !1, open: !0 },
    ],
    h = [
      { yard: 0, lx: -6.2, lz: 1.2, s: 1.05, ry: 1.1 },
      { yard: 0, lx: 4.6, lz: -4.2, s: 0.98, ry: 2.6 },
      { yard: 1, lx: -5, lz: 1, s: 1.12, ry: 0.3 },
      { yard: 1, lx: 9.4, lz: 3.6, s: 0.96, ry: -1.5 },
      { yard: 2, lx: 2.2, lz: -3.4, s: 1.02, ry: 2 },
      { yard: 2, lx: -6, lz: 5.8, s: 1.14, ry: 0.8 },
      { yard: 3, lx: 1.6, lz: 3.2, s: 0.99, ry: -0.5 },
      { yard: 3, lx: -4.4, lz: -5, s: 1.08, ry: 1.6 },
      { yard: 4, lx: -3.4, lz: 1.6, s: 1.16, ry: 0.9 },
      { yard: 4, lx: 6.4, lz: 4.2, s: 1.1, ry: 2.4 },
    ];
  for (let e of h)
    (f[e.yard].avoid || (f[e.yard].avoid = [])).push([e.lx, e.lz]);
  let g = [];
  for (let e of f) {
    let n = Ce(e);
    (g.push(n),
      t.add(n),
      X(e.x, e.z, e.size / 2 + 2.2, e.size / 2 + 2.2, 0.075));
  }
  let _ = [
      { rx: 0, rz: 0, sy: 1 },
      { rx: -0.13, rz: 0.07, sy: 0.94 },
      { rx: 0.1, rz: -0.05, sy: 1.06 },
    ],
    v = f.map((e) => e.size / 2),
    y = f.map(() => 0),
    b = [];
  for (let e = 0; e < h.length; e++) {
    let n = h[e],
      r = f[n.yard],
      i = g[n.yard],
      a = i.userData.spots[y[n.yard]++] || [n.lx, n.lz],
      o = Math.cos(r.ry),
      s = Math.sin(r.ry),
      c = r.x + a[0] * o + a[1] * s,
      l = r.z - a[0] * s + a[1] * o,
      u = N({ x: c, z: l, s: n.s });
    u.rotation.y = n.ry;
    let d = _[e % 3];
    ((u.rotation.x = d.rx),
      (u.rotation.z = d.rz),
      u.scale.set(1, d.sy, 1),
      u.updateWorldMatrix(!0, !0));
    let p = new m().setFromObject(u),
      x = p.max.y - p.min.y;
    if (x > Ne) {
      let e = Ne / x;
      (u.scale.multiplyScalar(e), u.updateWorldMatrix(!0, !0));
    }
    let S = Math.abs(a[0]) < v[n.yard] && Math.abs(a[1]) < v[n.yard],
      C = S ? i.userData.groundTopY || 0.062 : 0.02;
    u.updateWorldMatrix(!0, !0);
    let w = new m().setFromObject(u);
    u.position.y = C - w.min.y;
    let T = new m().setFromObject(u);
    ((u.userData.panda = {
      yard: n.yard,
      lx: +a[0].toFixed(2),
      lz: +a[1].toFixed(2),
      worldXZ: [+c.toFixed(2), +l.toFixed(2)],
      s: +(n.s * u.scale.x).toFixed(3),
      height: +(T.max.y - T.min.y).toFixed(3),
      groundY: C,
      footY: +T.min.y.toFixed(4),
      pose: e % 3,
      inYard: S,
    }),
      b.push(u.userData.panda),
      t.add(u));
  }
  let x = M(5187),
    S = f.map((e) => ({ x: e.x, z: e.z, r: e.size / 2 + 8 })),
    w = (e, t) => {
      for (let n of S)
        if (Math.abs(e - n.x) < n.r && Math.abs(t - n.z) < n.r) return !0;
      return !1;
    },
    T = 0,
    k = 0;
  for (; T < 62 && k < 1400;) {
    k++;
    let e = (x() - 0.5) * 300,
      n = (x() - 0.5) * 300;
    Math.hypot(e, n) > 150 ||
      w(e, n) ||
      i(e, n) < 2.6 ||
      (t.add(we({ x: e, z: n, s: 0.8 + x() * 0.25, seed: 6100 + T })), T++);
  }
  let A = 0;
  for (k = 0; A < 40 && k < 1400;) {
    k++;
    let e = (x() - 0.5) * 300,
      n = (x() - 0.5) * 300;
    Math.hypot(e, n) > 148 ||
      w(e, n) ||
      i(e, n) < 3 ||
      (t.add(
        E({ x: e, z: n, h: 9 + x() * 4, s: 1 + x() * 0.15, seed: 900 + A }),
      ),
      A++);
  }
  let F = M(7741);
  for (let e = 0; e < 96; e++) {
    let n = (e / 96) * Math.PI * 2 + (F() - 0.5) * 0.05,
      r = 134 + F() * 14;
    t.add(
      we({
        x: Math.cos(n) * r,
        z: Math.sin(n) * r,
        s: 0.72 + F() * 0.3,
        seed: 4400 + e * 7,
      }),
    );
  }
  for (let e = 0; e < 34; e++) {
    let n = (e / 34) * Math.PI * 2 + 0.11,
      r = 132 + F() * 14;
    t.add(
      E({
        x: Math.cos(n) * r,
        z: Math.sin(n) * r,
        h: 10.5 + F() * 4.5,
        s: 1.05 + F() * 0.2,
        seed: 5200 + e,
      }),
    );
  }
  let I = M(3319);
  for (let [e, n, r, i] of [[178, 72, 12, 5.5]])
    for (let a = 0; a < n; a++) {
      let o = (a / n) * Math.PI * 2 + (I() - 0.5) * 0.09,
        s = e + I() * 46;
      t.add(
        E({
          x: Math.cos(o) * s,
          z: Math.sin(o) * s,
          h: r + I() * i,
          s: 1.2 + I() * 0.45,
          seed: 8200 + a * 3,
        }),
      );
    }
  let L = [
    [`大熊猫繁育研究基地`, 39, 88, 0.42, 4.6, 1.15],
    [`售票处 · 检票入口`, 36, 105, 0.42, 3.2, 0.9],
    [`大熊猫一号活动场`, 14, 84, 1, 3.2, 0.85],
    [`大熊猫二号活动场`, 84, 46, 0, 3.2, 0.85],
    [`大熊猫三号活动场`, 96, -14, -0.4, 3.2, 0.85],
    [`大熊猫四号活动场`, -92, 20, 0.2, 3.2, 0.85],
    [`竹林步道`, 56, 30, 1.3, 3, 0.8],
    [`熊猫厨房 · 科普展廊`, 12, 60, 2.2, 3.2, 0.85],
    [`游客服务中心`, 56, 94, 0.6, 3.2, 0.85],
    [`出口 · 纪念品商店`, 76, 96, -1.2, 3, 0.8],
  ];
  for (let [e, n, r, i, a, o] of L) t.add(Q(e, n, r, i, a, o));
  for (let e = 0; e < 16; e++) {
    let n = (e / 16) * Math.PI * 2,
      r = Math.cos(n) * 118 + 6,
      a = Math.sin(n) * 116 + 20;
    i(r, a) > 2.2 && t.add(oe(r, a, -n));
  }
  for (let e = 0; e < 14; e++) {
    let n = (e / 14) * Math.PI * 2 + 0.2,
      r = Math.cos(n) * 104 + 12,
      a = Math.sin(n) * 102 + 14;
    i(r, a) > 2 && t.add(se(r, a));
  }
  let z = g.reduce((e, t) => e + (t.userData.trees || 0), 0),
    B = g.reduce((e, t) => e + (t.userData.bamboo || 0), 0);
  return (
    (t.userData = {
      name: `成都大熊猫繁育研究基地`,
      gate: `木构灰瓦门楼 15.6×6.6m，匾额`,
      yards: f.length,
      yardSize: `30–34m 见方`,
      pandas: h.length + 1,
      pandaS: b.map((e) => e.s),
      pandaMaxS: +Math.max(...b.map((e) => e.s)).toFixed(3),
      pandaHeightCap: Ne,
      pandaHeights: b.map((e) => e.height),
      pandaRecs: b,
      pandaHalfW: g[0].userData.pandaHalfW,
      statue: l.userData.statue,
      yardsInfo: f.map((e, t) => ({
        x: e.x,
        z: e.z,
        size: e.size,
        ry: e.ry,
        open: !!e.open,
        pool: !!e.pool,
        fence: g[t].userData.fence,
        obstacles: g[t].userData.obstacles,
        spots: g[t].userData.spots,
      })),
      gateTicketSpacing: {
        gateRoofHalfX: 7.45,
        hallX: 13.2,
        hallRoofHalfX: 4.6,
        gap: +(8.6 - 7.45).toFixed(2),
      },
      forest: o,
      bamboo: T + B,
      trees: A + z,
      signboards: L.length,
      aoBatch: te(t),
      people: 0,
    }),
    t
  );
}
var Fe = { buildTianfu: Me, buildPanda: Pe };
export { Pe as buildPanda, Me as buildTianfu, Fe as default };

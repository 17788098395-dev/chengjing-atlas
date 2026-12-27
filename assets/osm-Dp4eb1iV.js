import {
  $ as e,
  D as t,
  I as n,
  J as r,
  L as i,
  O as a,
  d as o,
  et as s,
  f as c,
  i as l,
  k as u,
  p as d,
  u as f,
  z as p,
} from "./three-vendor-DY0bgGWj.js";
var m = 110540,
  h = 111320;
function g(e) {
  let t = 2166136261,
    n = String(e);
  for (let e = 0; e < n.length; e++)
    ((t ^= n.charCodeAt(e)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
var _ = (e) => typeof e == `number` && Number.isFinite(e);
function v(e, t, n, r) {
  let i = e - n,
    a = t - r;
  return i * i + a * a;
}
function y(e) {
  if (!Array.isArray(e) || e.length < 3) return 0;
  let t = 0,
    n = e.length;
  for (let r = 0; r < n; r++) {
    let i = e[r],
      a = e[(r + 1) % n];
    i && a && (t += i[0] * a[1] - a[0] * i[1]);
  }
  return Math.abs(t) * 0.5;
}
function b(e) {
  if (!Array.isArray(e) || e.length === 0) return [0, 0];
  if (e.length < 3) {
    let t = 0,
      n = 0;
    for (let r of e) ((t += r[0]), (n += r[1]));
    return [t / e.length, n / e.length];
  }
  let t = 0,
    n = 0,
    r = 0,
    i = e.length;
  for (let a = 0; a < i; a++) {
    let o = e[a],
      s = e[(a + 1) % i],
      c = o[0] * s[1] - s[0] * o[1];
    ((t += c), (n += (o[0] + s[0]) * c), (r += (o[1] + s[1]) * c));
  }
  if (Math.abs(t) < 1e-9) {
    let t = 0,
      n = 0;
    for (let r of e) ((t += r[0]), (n += r[1]));
    return [t / i, n / i];
  }
  return ((t *= 0.5), [n / (6 * t), r / (6 * t)]);
}
function x(e) {
  let t = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    i = -1 / 0;
  for (let a of e)
    (a[0] < t && (t = a[0]),
      a[0] > n && (n = a[0]),
      a[1] < r && (r = a[1]),
      a[1] > i && (i = a[1]));
  return { minX: t, maxX: n, minZ: r, maxZ: i };
}
function S(e, t, n) {
  return e * e + t * t <= n * n + 1e-9;
}
function C(e, t, n, r) {
  let i = e > 0 ? e : t < 0 ? t : 0,
    a = n > 0 ? n : r < 0 ? r : 0;
  return i * i + a * a;
}
function w(e, t) {
  let n = e.slice(),
    r = t.length;
  for (let e = 0; e < r; e++) {
    let i = t[e],
      a = t[(e + 1) % r],
      o = n;
    if (((n = []), o.length === 0)) break;
    let s = (e) =>
      (a[0] - i[0]) * (e[1] - i[1]) - (a[1] - i[1]) * (e[0] - i[0]) >= -1e-9;
    for (let e = 0; e < o.length; e++) {
      let t = o[e],
        r = o[(e + o.length - 1) % o.length],
        c = s(t),
        l = s(r);
      c ? (l || n.push(T(r, t, i, a)), n.push(t)) : l && n.push(T(r, t, i, a));
    }
  }
  return E(n);
}
function T(e, t, n, r) {
  let i = [t[0] - e[0], t[1] - e[1]],
    a = [r[0] - n[0], r[1] - n[1]],
    o = i[0] * a[1] - i[1] * a[0];
  if (Math.abs(o) < 1e-12) return [t[0], t[1]];
  let s = ((n[0] - e[0]) * a[1] - (n[1] - e[1]) * a[0]) / o;
  return [e[0] + s * i[0], e[1] + s * i[1]];
}
function E(e) {
  let t = [];
  for (let n of e)
    _(n[0]) &&
      _(n[1]) &&
      (t.length === 0 ||
        v(t[t.length - 1][0], t[t.length - 1][1], n[0], n[1]) > 1e-10) &&
      t.push(n);
  return (
    t.length > 1 &&
      v(t[0][0], t[0][1], t[t.length - 1][0], t[t.length - 1][1]) <= 1e-10 &&
      t.pop(),
    t
  );
}
function D(e, t, n = 48) {
  if (e.length < 3) return [];
  let r = [];
  for (let e = 0; e < n; e++) {
    let i = (2 * Math.PI * e) / n;
    r.push([Math.cos(i) * t, Math.sin(i) * t]);
  }
  let i = w(e, r);
  return i.length >= 3 ? i : [];
}
function O(e, t) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r],
      a = S(i[0], i[1], t);
    if (r === 0) {
      a && n.push(i);
      continue;
    }
    let o = e[r - 1],
      s = S(o[0], o[1], t);
    if (s && a) n.push(i);
    else if (s && !a) {
      let e = A(o, i, t);
      e && n.push(e);
    } else if (!s && a) {
      let e = k(o, i, t);
      (e && n.push(e), n.push(i));
    }
  }
  return E(n);
}
function k(e, t, n) {
  let r = [t[0] - e[0], t[1] - e[1]],
    i = r[0] * r[0] + r[1] * r[1],
    a = 2 * (e[0] * r[0] + e[1] * r[1]),
    o = e[0] * e[0] + e[1] * e[1] - n * n,
    s = a * a - 4 * i * o;
  if (s < 0 || i < 1e-12) return null;
  let c = Math.sqrt(s),
    l = (-a + c) / (2 * i);
  return (
    (l < -1e-6 || l > 1 + 1e-6) && (l = (-a - c) / (2 * i)),
    l < -1e-6 || l > 1 + 1e-6 ? null : [e[0] + r[0] * l, e[1] + r[1] * l]
  );
}
function A(e, t, n) {
  let r = [t[0] - e[0], t[1] - e[1]],
    i = r[0] * r[0] + r[1] * r[1],
    a = 2 * (e[0] * r[0] + e[1] * r[1]),
    o = e[0] * e[0] + e[1] * e[1] - n * n,
    s = a * a - 4 * i * o;
  if (s < 0 || i < 1e-12) return null;
  let c = Math.sqrt(s),
    l = (-a - c) / (2 * i);
  return (
    (l < -1e-6 || l > 1 + 1e-6) && (l = (-a + c) / (2 * i)),
    l < -1e-6 || l > 1 + 1e-6 ? null : [e[0] + r[0] * l, e[1] + r[1] * l]
  );
}
var j = {
  primary: 26,
  secondary: 16,
  residential: 9,
  service: 5,
  pedestrian: 8,
  footway: 4,
  other: 6,
};
function M(e) {
  let t = (e && e.highway) || ``;
  return t === `motorway` ||
    t === `trunk` ||
    t === `motorway_link` ||
    t === `trunk_link` ||
    t === `primary` ||
    t === `primary_link`
    ? `primary`
    : t === `secondary` ||
        t === `secondary_link` ||
        t === `tertiary` ||
        t === `tertiary_link`
      ? `secondary`
      : t === `residential` ||
          t === `living_street` ||
          t === `unclassified` ||
          t === `road`
        ? `residential`
        : t === `service` || t === `driveway` || t === `parking_aisle`
          ? `service`
          : t === `pedestrian` || t === `square`
            ? `pedestrian`
            : t === `footway` ||
                t === `path` ||
                t === `cycleway` ||
                t === `steps` ||
                t === `corridor` ||
                t === `sidewalk` ||
                t === `bridleway`
              ? `footway`
              : `other`;
}
var N = { commercial: 18, residential: 9, temple: 10, landmark: 20, other: 8 },
  P = { tag: 0, levels: 0, guess: 0 },
  F = new Set([
    `commercial`,
    `retail`,
    `office`,
    `hotel`,
    `supermarket`,
    `kiosk`,
    `shop`,
    `warehouse`,
    `industrial`,
    `mixed`,
  ]),
  I = new Set([
    `residential`,
    `apartments`,
    `house`,
    `detached`,
    `terrace`,
    `dormitory`,
    `bungalow`,
    `cabin`,
    `hut`,
    `yes`,
    `roof`,
    `garage`,
    `garages`,
    `shed`,
  ]),
  L = new Set([
    `cafe`,
    `restaurant`,
    `fast_food`,
    `bar`,
    `pub`,
    `bank`,
    `pharmacy`,
    `marketplace`,
    `fuel`,
    `cinema`,
    `theatre`,
    `shop`,
  ]);
function ee(e) {
  let t = e || {},
    n = (t.building || ``).toLowerCase(),
    r = t.name || t[`name:zh`] || t[`name:en`] || ``;
  return n === `bell_tower` ||
    n === `tower` ||
    n === `cathedral` ||
    n === `church` ||
    n === `pagoda` ||
    t.historic === `building` ||
    t.tourism === `attraction` ||
    t.man_made === `tower` ||
    t.heritage ||
    /钟楼|鼓楼|大雁塔|小雁塔|塔$/.test(r)
    ? `landmark`
    : t.religion ||
        t.amenity === `place_of_worship` ||
        n === `temple` ||
        n === `monastery` ||
        n === `shrine` ||
        n === `religious`
      ? `temple`
      : t.shop ||
          F.has(n) ||
          (t.amenity && L.has(t.amenity)) ||
          t.office ||
          t.tourism === `hotel`
        ? `commercial`
        : I.has(n) || n === ``
          ? `residential`
          : `other`;
}
function R(e, t, n) {
  let r = e || {},
    i = NaN,
    a = `guess`;
  if (r[`building:levels`] != null) {
    let e = parseFloat(String(r[`building:levels`]).replace(/[^\d.\-]/g, ``));
    Number.isFinite(e) && e > 0 && ((i = e * 3.2), (a = `levels`));
  }
  if (!Number.isFinite(i) && r.height != null && r.height !== ``) {
    let e = parseFloat(String(r.height).replace(/[^\d.\-]/g, ``));
    Number.isFinite(e) && e > 0 && ((i = e), (a = `tag`));
  }
  return (
    Number.isFinite(i) || (i = N[t] ?? N.other),
    n > 1200 && (i *= 1.25),
    { height: i, heightSource: a }
  );
}
function z(e, t) {
  let n = e || {};
  if (n[`building:levels`] != null) {
    let e = parseInt(String(n[`building:levels`]), 10);
    if (Number.isFinite(e) && e > 0) return e;
  }
  return Math.max(1, Math.round(t / 3.2));
}
function B(e, t = {}) {
  let n = t.radiusMeters ?? 170,
    r = t.center || (e && e.center) || [0, 0],
    i = r[0],
    a = r[1],
    o = Math.cos((i * Math.PI) / 180),
    s = (e, t) => [(t - a) * h * o, -(e - i) * m],
    c = [],
    l = [],
    u = [],
    d = { tag: 0, levels: 0, guess: 0 },
    f = e && Array.isArray(e.elements) ? e.elements : [];
  for (let e of f) {
    if (
      !e ||
      e.type !== `way` ||
      !Array.isArray(e.geometry) ||
      e.geometry.length < 2
    )
      continue;
    let t = e.tags || {},
      r = [];
    for (let t of e.geometry) {
      if (t == null || !_(t.lat) || !_(t.lon)) continue;
      let [e, n] = s(t.lat, t.lon);
      _(e) && _(n) && r.push([e, n]);
    }
    if (!(r.length < 2)) {
      if (t.building && t.building !== `no`) {
        let i = E(r);
        if (i.length < 3) continue;
        let a = x(i),
          o = b(i),
          s = S(o[0], o[1], n),
          c = C(a.minX, a.maxX, a.minZ, a.maxZ) <= n * n;
        if (!s && !c) continue;
        let u = D(i, n);
        if (u.length < 3) continue;
        let f = y(u);
        if (f < 1) continue;
        let p = ee(t),
          { height: m, heightSource: h } = R(t, p, f);
        d[h] += 1;
        let g = z(t, m),
          _ = t.name || t[`name:zh`] || t[`name:en`] || ``;
        l.push({
          id: e.id,
          poly: u,
          height: m,
          heightSource: h,
          levels: g,
          kind: p,
          name: _,
          area: f,
          cx: o[0],
          cz: o[1],
        });
      } else if (
        t.natural === `water` ||
        t.waterway ||
        t.landuse === `reservoir` ||
        t.water
      ) {
        let i = E(r);
        if (i.length < 3) continue;
        let a = x(i),
          o = b(i),
          s = S(o[0], o[1], n),
          c = C(a.minX, a.maxX, a.minZ, a.maxZ) <= n * n;
        if (!s && !c) continue;
        let l = D(i, n);
        if (l.length < 3 || y(l) < 4) continue;
        u.push({
          id: e.id,
          poly: l,
          kind: t.water || t.waterway || t.natural || `water`,
        });
      } else if (t.highway) {
        let i = M(t),
          a = i in j ? j[i] : j.other;
        if (t.width != null) {
          let e = parseFloat(String(t.width));
          Number.isFinite(e) && e > 0 && (a = e);
        }
        let o = O(E(r), n);
        if (o.length < 2) continue;
        c.push({
          id: e.id,
          kind: i,
          width: Number.isFinite(a) ? a : j.other,
          pts: o,
        });
      }
    }
  }
  let p = 1 / 0,
    g = -1 / 0,
    v = 1 / 0,
    w = -1 / 0,
    T = (e) => {
      (e[0] < p && (p = e[0]),
        e[0] > g && (g = e[0]),
        e[1] < v && (v = e[1]),
        e[1] > w && (w = e[1]));
    };
  for (let e of c) e.pts.forEach(T);
  for (let e of l) e.poly.forEach(T);
  for (let e of u) e.poly.forEach(T);
  let k = Number.isFinite(p) ? Math.round(Math.max(g - p, w - v)) : 0;
  for (let e of Object.keys(d)) P[e] += d[e];
  return (
    typeof window < `u` &&
      (window.__chengjingOsmHeightSources = () => ({
        last: { ...d },
        total: { ...P },
      })),
    {
      roads: c,
      buildings: l,
      waters: u,
      stats: {
        roadCount: c.length,
        buildingCount: l.length,
        waterCount: u.length,
        extentMeters: k,
        heightSources: { ...d },
      },
    }
  );
}
function V(e) {
  let t = e;
  if (
    (t.index && (t = t.toNonIndexed()),
    t.groups && t.groups.length && t.clearGroups(),
    t.attributes.normal || t.computeVertexNormals(),
    !t.attributes.uv)
  ) {
    let e = t.attributes.position.count;
    t.setAttribute(`uv`, new o(new Float32Array(e * 2), 2));
  }
  return t;
}
function H(e) {
  let t = e.filter(
    (e) =>
      e &&
      e.attributes &&
      e.attributes.position &&
      e.attributes.position.count > 0,
  );
  return t.length === 0 ? null : t.length === 1 ? t[0] : l(t, !1) || t[0];
}
var U = 8748141,
  W = 13218959;
function G(e, t, n, r) {
  if (!e || e.length < 2) return null;
  let i = Math.max(0.2, t * 0.5),
    s = [],
    l = [],
    u = e.length,
    d = [],
    f = [];
  for (let t = 0; t < u; t++) {
    let n = e[Math.max(0, t - 1)],
      r = e[Math.min(u - 1, t + 1)],
      i = r[0] - n[0],
      a = r[1] - n[1],
      o = Math.hypot(i, a) || 1;
    ((i /= o), (a /= o), f.push([i, a]), d.push([-a, i]));
  }
  let p = [0];
  for (let t = 1; t < u; t++)
    p[t] = p[t - 1] + Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
  for (let t = 0; t < u; t++) {
    let a = e[t],
      o = d[t],
      c = r > 0 ? p[t] / r : p[t],
      u = a[0] + o[0] * i,
      f = a[1] + o[1] * i,
      m = a[0] - o[0] * i,
      h = a[1] - o[1] * i;
    (s.push(u, n, f), l.push(0, c), s.push(m, n, h), l.push(1, c));
  }
  let m = [];
  for (let e = 0; e < u - 1; e++) {
    let t = e * 2,
      n = t + 1,
      r = t + 2,
      i = t + 3;
    m.push(t, n, r, n, i, r);
  }
  let h = new c();
  (h.setAttribute(`position`, new a(s, 3)), h.setAttribute(`uv`, new a(l, 2)));
  let g = new Float32Array(s.length);
  for (let e = 1; e < g.length; e += 3) g[e] = 1;
  (h.setAttribute(`normal`, new o(g, 3)), h.setIndex(m));
  let _ = h.toNonIndexed();
  return (_.clearGroups(), _);
}
function K() {
  if (typeof document > `u` || !document.createElement) return null;
  try {
    let e = document.createElement(`canvas`);
    ((e.width = 64), (e.height = 64));
    let t = e.getContext(`2d`);
    ((t.fillStyle = `#ffffff`),
      t.fillRect(0, 0, 64, 64),
      (t.fillStyle = `rgba(120,104,84,0.46)`),
      t.fillRect(0, 0, 64, 6));
    for (let e = 0; e < 2; e++)
      for (let n = 0; n < 3; n++) {
        let r = 5 + n * 19,
          i = 10 + e * 26;
        ((t.fillStyle = `rgba(74,68,58,0.72)`),
          t.fillRect(r, i, 14, 16),
          (t.fillStyle = `rgba(196,214,226,0.62)`),
          t.fillRect(r + 1.5, i + 1.5, 11, 8),
          (t.fillStyle = `rgba(250,244,228,0.50)`),
          t.fillRect(r + 1.5, i + 11, 11, 2.5));
      }
    let n = new d(e);
    return (
      (n.wrapS = n.wrapT = r),
      n.repeat.set(0.16, 0.16),
      (n.anisotropy = 4),
      (n.needsUpdate = !0),
      n
    );
  } catch {
    return null;
  }
}
function q() {
  if (typeof document > `u` || !document.createElement) return null;
  try {
    let e = document.createElement(`canvas`);
    ((e.width = 8), (e.height = 64));
    let t = e.getContext(`2d`);
    (t.clearRect(0, 0, 8, 64),
      (t.fillStyle = `#d9cdb6`),
      t.fillRect(0, 4, 8, 34));
    let n = new d(e);
    return (
      (n.wrapS = r),
      (n.wrapT = r),
      (n.anisotropy = 4),
      (n.needsUpdate = !0),
      n
    );
  } catch {
    return null;
  }
}
function J(t, r = {}) {
  let a = r.radiusMeters ?? 170,
    o = r.y ?? 0,
    c = B(t, { radiusMeters: a }),
    l = new u();
  l.name = `osmBase`;
  let d = new p({ color: U, roughness: 0.95, metalness: 0.02 }),
    f = new p({ color: W, roughness: 0.9, metalness: 0.02 }),
    m = [],
    h = [],
    g = [],
    _ = r.centerline ? q() : null;
  c.roads.forEach((e, t) => {
    let n = o + 0.02 + (t % 2) * 0.01,
      r = e.kind === `footway` || e.kind === `pedestrian`,
      i = G(e.pts, e.width, n, 0);
    if (i && (r ? h.push(i) : m.push(i), !r && e.kind !== `other` && _)) {
      let t = G(
        e.pts,
        Math.min(1.3, Math.max(0.6, e.width * 0.06)),
        n + 0.012,
        7,
      );
      t && g.push(t);
    }
  });
  let v = H(m);
  if (v) {
    let e = new n(v, d);
    ((e.name = `roads:asphalt`), (e.receiveShadow = !0), l.add(e));
  }
  let y = H(h);
  if (y) {
    let e = new n(y, f);
    ((e.name = `roads:stone`), (e.receiveShadow = !0), l.add(e));
  }
  if (_) {
    let e = H(g);
    if (e) {
      let t = new i({
          map: _,
          transparent: !0,
          depthWrite: !1,
          opacity: 0.45,
          color: 16777215,
        }),
        r = new n(e, t);
      ((r.name = `roads:dash`), l.add(r));
    }
  }
  let b = [],
    x = new p({
      color: 4165514,
      roughness: 0.4,
      metalness: 0.05,
      transparent: !0,
      opacity: 0.85,
      side: 2,
    });
  for (let t of c.waters) {
    if (t.poly.length < 3) continue;
    let n = new e();
    (t.poly.forEach((e, t) => {
      let r = e[0],
        i = -e[1];
      t === 0 ? n.moveTo(r, i) : n.lineTo(r, i);
    }),
      n.closePath());
    let r = new s(n);
    (r.rotateX(-Math.PI / 2),
      r.translate(0, o + 0.05, 0),
      (r = V(r)),
      b.push(r));
  }
  let S = H(b);
  if (S) {
    let e = new n(S, x);
    ((e.name = `waters`), (e.receiveShadow = !0), l.add(e));
  }
  return { group: l, buildings: c.buildings, roads: c.roads, stats: c.stats };
}
var Y = [14470320, 15127472, 13617851],
  X = {
    ancient: { roofColor: 10244928, slope: 0.42, flatShading: !0 },
    modern: { roofColor: 10194300, slope: 0.18, flatShading: !0 },
    hui: { roofColor: 10326146, slope: 0.36, flatShading: !0 },
    imperial: { roofColor: 10129800, slope: 0.34, flatShading: !0 },
  };
function Z(e) {
  return X[e] || X.ancient;
}
function Q(t) {
  let n = t.map((e) => [e[0], -e[1]]),
    r = n.length,
    i = 0;
  for (let e = 0; e < r; e++) {
    let t = n[e],
      a = n[(e + 1) % r];
    i += t[0] * a[1] - a[0] * t[1];
  }
  i < 0 && n.reverse();
  let a = new e();
  return (
    n.forEach((e, t) => {
      t === 0 ? a.moveTo(e[0], e[1]) : a.lineTo(e[0], e[1]);
    }),
    a.closePath(),
    a
  );
}
function $(e, t, n, r, i) {
  (e.push(n[0], n[1], n[2], r[0], r[1], r[2], i[0], i[1], i[2]),
    t.push(0, 0, 0, 0, 0, 0));
}
function te(e, t, n) {
  let r = 0.4,
    i = e.minX - r,
    o = e.maxX + r,
    s = e.minZ - r,
    l = e.maxZ + r,
    u = o - i,
    d = l - s,
    f = [],
    p = [],
    m = (e, t, n, r) => {
      ($(f, p, e, t, n), $(f, p, e, n, r));
    },
    h = [i, t, s],
    g = [o, t, s],
    _ = [o, t, l],
    v = [i, t, l];
  if (u >= d) {
    let e = (s + l) / 2,
      r = [i, t + n, e],
      a = [o, t + n, e];
    (m(h, g, a, r), m(r, a, _, v), $(f, p, h, r, v), $(f, p, g, _, a));
  } else {
    let e = (i + o) / 2,
      r = [e, t + n, s],
      a = [e, t + n, l];
    (m(h, r, a, g), m(v, _, a, r), $(f, p, h, v, r), $(f, p, g, a, _));
  }
  let y = new c();
  return (
    y.setAttribute(`position`, new a(f, 3)),
    y.setAttribute(`uv`, new a(p, 2)),
    y.computeVertexNormals(),
    y
  );
}
function ne(e, r = {}) {
  let i = r.style || `ancient`,
    a = r.detail === `near` ? `near` : `far`,
    o = Number.isFinite(r.heightScale) ? r.heightScale : 1,
    s = r.clip && Number.isFinite(r.clip.r) && r.clip.r > 0 ? r.clip : null,
    c = (s && Number(s.x)) || 0,
    l = (s && Number(s.z)) || 0,
    d = Z(i),
    m = new u();
  m.name = `osmBuildings`;
  let h = Y.map((e) => new p({ color: e, roughness: 0.86, metalness: 0.02 })),
    _ = K();
  _ &&
    h.forEach((e) => {
      ((e.map = _), (e.needsUpdate = !0));
    });
  let v = new p({
      color: d.roofColor,
      emissive: d.roofColor,
      emissiveIntensity: 0.1,
      roughness: 0.7,
      metalness: 0.03,
      flatShading: !!d.flatShading,
      side: 2,
    }),
    y = new p({ color: 10126439, roughness: 0.8, metalness: 0.03 }),
    b = [[], [], []],
    S = [],
    C = [];
  (Array.isArray(e) ? e : []).forEach((e, n) => {
    if (!e || !Array.isArray(e.poly) || e.poly.length < 3) return;
    let r = Math.max(1, (Number.isFinite(e.height) ? e.height : 8) * o),
      i = e.poly,
      u = !1;
    if (s) {
      let e = i.some(([e, t]) => Math.hypot(e - c, t - l) > s.r + 1e-6),
        t = D(
          i.map(([e, t]) => [e - c, t - l]),
          s.r,
          64,
        );
      if (t.length < 3) return;
      ((i = t.map(([e, t]) => [e + c, t + l])), (u = e));
    }
    let p = x(i);
    if (!Number.isFinite(p.minX)) return;
    let m = Q(i),
      h;
    try {
      h = new t(m, { depth: r, bevelEnabled: !1, steps: 1, curveSegments: 1 });
    } catch {
      return;
    }
    (h.rotateX(-Math.PI / 2), (h = V(h)));
    let _ = g(
        `${e.id ?? ``}:${n}:${Math.round((p.minX + p.maxX) / 2)}:${Math.round((p.minZ + p.maxZ) / 2)}`,
      ),
      v = _ % 3;
    if ((b[v].push(h), a === `near` && !u)) {
      let e = p.maxX - p.minX,
        t = p.maxZ - p.minZ,
        n = Math.min(12, Math.max(0.5, Math.min(e, t) * d.slope));
      S.push(te(p, r, n));
      let i = e + 0.7,
        a = t + 0.7,
        o = 0.35,
        s = new f(i, o, a);
      (s.translate((p.minX + p.maxX) / 2, r - o * 0.5, (p.minZ + p.maxZ) / 2),
        C.push(V(s)));
      let c = 2 + (_ % 3),
        l = e >= t,
        u = l ? e : t;
      for (let t = 1; t <= c; t++) {
        let n = t / (c + 1);
        if (l) {
          let t = p.minX + e * n;
          for (let e of [p.minZ - 0.05, p.maxZ + 0.05]) {
            let n = new f(0.16, r * 0.9, 0.3);
            (n.translate(t, (r * 0.9) / 2, e), C.push(V(n)));
          }
        } else {
          let e = p.minZ + u * n;
          for (let t of [p.minX - 0.05, p.maxX + 0.05]) {
            let n = new f(0.3, r * 0.9, 0.16);
            (n.translate(t, (r * 0.9) / 2, e), C.push(V(n)));
          }
        }
      }
    }
  });
  let w = 0;
  if (
    (b.forEach((e, t) => {
      let r = H(e);
      if (r) {
        let e = new n(r, h[t]);
        ((e.name = `buildings:body${t}`),
          (e.castShadow = !0),
          (e.receiveShadow = !0),
          m.add(e),
          w++);
      }
    }),
    a === `near`)
  ) {
    let e = H(S);
    if (e) {
      let t = new n(e, v);
      ((t.name = `buildings:roofs`),
        (t.castShadow = !0),
        (t.receiveShadow = !0),
        m.add(t),
        w++);
    }
    let t = H(C);
    if (t) {
      let e = new n(t, y);
      ((e.name = `buildings:detail`),
        (e.castShadow = !0),
        (e.receiveShadow = !0),
        m.add(e),
        w++);
    }
  }
  return ((m.userData.drawCalls = w), m);
}
export { B as i, ne as n, b as r, J as t };

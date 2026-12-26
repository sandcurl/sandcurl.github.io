// Copied from art/goblin.mjs in sandcurl/goblin: the model and its PlayStation-style renderer.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const TEX = new Float32Array(4096);
{
  let s = 7;
  for (let i = 0; i < 4096; i++) {
    s = (s * 16807) % 2147483647;
    TEX[i] = 0.8 + 0.32 * (s / 2147483647);
  }
}
const V = {
  t0: [0, 1.02, -0.3],
  t1: [0, 0.98, 0.3],
  f: [0, 0.74, 0.66],
  g: [0, 0.46, 0.82],
  br: [0, 0.27, 0.8],
  nb: [0, 0.06, 1.1],
  nt: [0, -0.3, 1.56],
  nu: [0, -0.4, 1.3],
  ns: [0, -0.33, 0.94],
  ul: [0, -0.45, 0.92],
  ml: [0, -0.54, 0.66],
  ll: [0, -0.76, 0.88],
  lc: [0, -0.9, 0.78],
  ch: [0, -1.16, 1.04],
  cu: [0, -1.27, 0.8],
  nk: [0, -0.95, 0.1],
  bk: [0, 0.2, -0.9],
  bl: [0, -0.6, -0.6],
  a1: [0.42, 0.9, 0.25],
  a2: [0.68, 0.68, 0.3],
  a3: [0.4, 0.7, 0.62],
  b1: [0.15, 0.36, 0.94],
  b2: [0.5, 0.5, 0.94],
  b3: [0.86, 0.64, 0.52],
  u1: [0.16, 0.24, 0.78],
  u2: [0.46, 0.34, 0.7],
  u3: [0.74, 0.4, 0.48],
  e0: [0.19, 0.13, 0.77],
  e1: [0.46, 0.05, 0.7],
  e3: [0.74, 0.25, 0.5],
  n1: [0.13, 0.08, 0.92],
  n2: [0.17, -0.2, 1.24],
  n3: [0.3, -0.32, 1.0],
  k1: [0.5, -0.1, 0.82],
  k2: [0.86, -0.0, 0.54],
  k3: [0.66, -0.36, 0.52],
  m1: [0.3, -0.44, 0.86],
  m2: [0.66, -0.27, 0.62],
  l1: [0.3, -0.72, 0.82],
  l2: [0.54, -0.56, 0.64],
  j1: [0.62, -0.72, 0.36],
  j2: [0.32, -1.02, 0.8],
  j3: [0.22, -1.24, 0.72],
  s1: [0.86, 0.3, 0],
  s2: [0.6, 0.2, -0.65],
  s3: [0.64, -0.45, -0.2],
};
const T =
  `t0 a1 t1 s,t1 a1 a3 s,t1 a3 f s,a1 a2 a3 s,f a3 g s,g a3 b1 s,a3 b2 b1 s,a3 b3 b2 s,a3 a2 b3 s,g b1 br b,br b1 u1 b,b1 b2 u1 b,b2 u2 u1 b,b2 b3 u2 b,b3 u3 u2 b,u1 u2 e0 y,u2 e1 e0 y,u2 u3 e1 y,u3 e3 e1 y,br u1 n1 s,br n1 nb s,u1 e0 n1 b,nb n1 n2 s,nb n2 nt n,n2 n3 nt n,n1 n3 n2 n,nt n3 nu b,nu n3 ns b,n1 e0 k1 s,n1 k1 n3 s,e0 e1 k1 s,e1 k2 k1 s,e1 e3 k2 s,u3 k2 e3 b,b3 k2 u3 b,b3 s1 k2 s,k1 k2 k3 s,k1 k3 m2 s,k1 m2 m1 s,k1 m1 n3 s,n3 m1 ul b,ns n3 ul b,k2 s3 k3 s,k2 s1 s3 s,k3 s3 j1 s,k3 j1 m2 b,ul m1 ml k,m1 m2 ml k,ml m2 l2 k,ml l2 l1 k,ml l1 ll k,ll l1 lc s,l1 j2 lc s,l1 l2 j2 s,l2 j1 j2 s,m2 j1 l2 s,lc j2 ch s,ch j2 j3 s,ch j3 cu b,j2 j1 j3 s,j3 nk cu b,j3 j1 nk b,j1 s3 nk b,a1 t0 s2 s,a1 s2 s1 s,a2 a1 s1 s,a2 s1 b3 s,s1 s2 s3 s,t0 bk s2 s,s2 bk bl s,s2 bl s3 s,s3 bl nk b`
    .split(",")
    .map((x) => x.split(" "));
const mir = (p) => [-p[0], p[1], p[2]];
function both(out, pts, m, o = [0, 0, 0], v) {
  out.push({ p: pts, m, o, v }, { p: pts.map(mir), m, o, v });
}
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const ao = ([x, y, z]) =>
  cl(0.55 + 0.62 * (z - 0.1), 0.42, 1.15) * (y > 0.6 ? cl(1 - (y - 0.6) * 1.1, 0.5, 1) : 1);
function head() {
  const o = [];
  for (const [a, b, c, m] of T) {
    const p = [V[a], V[b], V[c]];
    both(o, p, m, [0, -0.1, 0], p.map(ao));
  }
  const horn = (b, m, t, w) => {
    const q = (c, k) =>
        [
          [-k, 0],
          [0, k],
          [k, 0],
          [0, -k],
        ].map(([x, z]) => [c[0] + x, c[1], c[2] + z]),
      B = q(b, w),
      K = q(m, w * 0.75);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      both(o, [B[i], B[j], K[i]], "w", b, [0.6, 0.6, 1]);
      both(o, [B[j], K[j], K[i]], "w", m, [0.6, 1, 1]);
      both(o, [K[i], K[j], t], "w", m, [1, 1, 1.15]);
    }
  };
  horn([0.44, -0.66, 0.72], [0.5, -0.38, 0.86], [0.45, -0.1, 0.92], 0.085);
  horn([0.16, -0.74, 0.84], [0.17, -0.62, 0.88], [0.16, -0.54, 0.89], 0.05);
  horn([0.24, -0.44, 0.84], [0.24, -0.52, 0.86], [0.23, -0.64, 0.86], 0.05);
  both(
    o,
    [
      [0.4, 0.33, 0.79],
      [0.49, 0.35, 0.78],
      [0.45, 0.07, 0.77],
    ],
    "k",
  );
  return o;
}
function hood() {
  const o = [],
    D = [0, 0, -0.4],
    C = [0, -0.1, -0.2],
    F = [
      [0, 1.5, 0.55],
      [0.42, 1.32, 0.66],
      [0.82, 0.95, 0.72],
      [1.04, 0.4, 0.68],
      [1.0, -0.25, 0.64],
      [0.88, -0.85, 0.74],
      [0.55, -1.4, 0.9],
    ],
    M = [
      [0, 1.9, 0.05],
      [0.62, 1.6, 0.02],
      [1.02, 1.05, 0.14],
      [1.3, 0.42, 0.02],
      [1.2, -0.35, 0.12],
      [1.26, -1.05, 0.05],
      [1.12, -1.7, 0.36],
    ],
    B = [
      [0, 2.2, -1.05],
      [0.55, 1.5, -0.85],
      [1.05, 0.95, -0.8],
      [1.2, 0.2, -0.8],
      [1.2, -0.5, -0.8],
      [1.35, -1.2, -0.7],
      [1.62, -1.8, -0.4],
    ],
    H = F.map(([x, y, z]) => [x * 0.87, y * 0.91, z + 0.01]),
    I = F.map(([x, y, z]) => [x * 0.84, y * 0.88, z - 0.5]);
  const sh = [1, 0.72, 1.1, 0.75, 1.1, 0.72, 1.05];
  const strip = (P, Q, m, a, b) => {
    for (let i = 0; i < 6; i++) {
      both(o, [P[i], P[i + 1], Q[i]], m, C, [a(i), a(i + 1), b(i)]);
      both(o, [P[i + 1], Q[i + 1], Q[i]], m, C, [a(i + 1), b(i + 1), b(i)]);
    }
  };
  strip(
    F,
    M,
    "c",
    (i) => 1.12,
    (i) => sh[i],
  );
  strip(
    M,
    B,
    "c",
    (i) => sh[i],
    () => 0.55,
  );
  strip(
    F,
    H,
    "e",
    () => 1.1,
    () => 0.8,
  );
  strip(
    H,
    I,
    "q",
    () => 0.8,
    () => 0.12,
  );
  for (let i = 0; i < 6; i++) both(o, [I[i], I[i + 1], D], "k");
  const N = [0, -1.64, 1.0],
    U = [
      [0, -2.5, 1.36],
      [0.7, -2.42, 1.22],
      [1.42, -2.3, 0.86],
      [2.05, -2.3, 0.15],
      [2.1, -2.4, -0.5],
    ],
    L = U.map(([x, y, z]) => [x * 1.12, -3.5, z * 1.08]),
    O = [0, -2.4, -0.5];
  both(o, [I[6], N, D], "k");
  both(o, [F[6], H[6], N], "e");
  both(o, [H[6], I[6], N], "q", C, [0.6, 0.15, 0.4]);
  [
    [N, F[6], U[0], 1, 1, 0.8],
    [F[6], U[1], U[0], 1, 1.15, 0.8],
    [F[6], M[6], U[1], 1, 0.7, 1.15],
    [M[6], U[2], U[1], 0.7, 0.8, 1.15],
    [M[6], B[6], U[2], 0.7, 0.7, 0.8],
    [B[6], U[3], U[2], 0.7, 1.1, 0.8],
    [B[6], U[4], U[3], 0.7, 0.6, 1.1],
  ].forEach(([a, b, c, ...v]) => both(o, [a, b, c], "c", O, v));
  for (let i = 0; i < 4; i++) {
    const v = [0.8, 1.15, 0.8, 1.1, 0.6];
    both(o, [U[i], U[i + 1], L[i]], "c", O, [v[i], v[i + 1], v[i] * 0.8]);
    both(o, [U[i + 1], L[i + 1], L[i]], "c", O, [v[i + 1], v[i + 1] * 0.8, v[i] * 0.8]);
  }
  return o;
}
function renderer(w, h, bg) {
  const im = { data: new Uint8ClampedArray(w * h * 4) },
    hit = new Uint8Array(w * h),
    zb = new Float32Array(w * h),
    col = new Float32Array(w * h * 3);
  return {
    front() {
      zb.fill(-1e9);
    },
    fade(a, b) {
      for (let y = a; y < h; y++)
        for (let X = 0; X < w; X++)
          if ((y - a) / (b - a) > (BAY[(y & 3) * 4 + (X & 3)] + 0.5) / 16) hit[y * w + X] = 0;
    },
    clear() {
      zb.fill(-1e9);
      hit.fill(0);
      for (let y = 0; y < h; y++)
        for (let X = 0; X < w; X++) {
          const d = Math.hypot((X - w / 2) / (w * 0.55), (y - h * 0.42) / (h * 0.62)),
            k = Math.max(0, 1 - d),
            i = (y * w + X) * 3;
          for (let j = 0; j < 3; j++) col[i + j] = bg[0][j] + (bg[1][j] - bg[0][j]) * k * k;
        }
    },
    draw(mesh, mat, { ry = 0, rx = 0, s = 1, x: ox = 0, y: oy = 0, sz = 1 }) {
      const cy = Math.cos(ry),
        sy = Math.sin(ry),
        cx = Math.cos(rx),
        sx = Math.sin(rx);
      const rot = ([a, b, c]) => {
        c *= sz;
        const X = a * cy + c * sy,
          Z = -a * sy + c * cy;
        return [X, b * cx - Z * sx, b * sx + Z * cx];
      };
      for (const t of mesh) {
        const P = t.p.map(rot),
          O = rot(t.o),
          [a, b, c] = P,
          u = b.map((v, i) => v - a[i]),
          v = c.map((q, i) => q - a[i]);
        let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const l = Math.hypot(...n) || 1;
        n = n.map((q) => q / l);
        if (n.reduce((q, k, i) => q + k * ((a[i] + b[i] + c[i]) / 3 - O[i]), 0) < 0)
          n = n.map((q) => -q);
        const K = mat.key || [-0.5, 0.62, 0.6],
          key = Math.max(0, K[0] * n[0] + K[1] * n[1] + K[2] * n[2]),
          rim = Math.max(0, 0.92 * n[0] - 0.1 * n[1] - 0.1 * n[2]),
          M = mat[t.m],
          glow = M.glow;
        const C = [0, 1, 2].map((i) =>
          glow ? M.c[i] : M.c[i] * (0.24 + 1.0 * key) + mat.rim[i] * rim * 0.55,
        );
        const S = P.map(([X, Y, Z]) => {
          const f = 7 / (7 - Z);
          return [Math.round(w / 2 + ox + X * s * f), Math.round(h / 2 + oy - Y * s * f), Z];
        });
        const [A, B, D] = S,
          ar = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]);
        if (!ar) continue;
        const x0 = Math.max(0, Math.min(A[0], B[0], D[0])),
          x1 = Math.min(w - 1, Math.max(A[0], B[0], D[0])),
          y0 = Math.max(0, Math.min(A[1], B[1], D[1])),
          y1 = Math.min(h - 1, Math.max(A[1], B[1], D[1]));
        const uv = (t.rest ?? t.p).map((q) => [(q[0] + q[2] * 0.6 + 8) * 13, (q[1] + q[2] * 0.3 + 8) * 13]);
        for (let y = y0; y <= y1; y++)
          for (let X = x0; X <= x1; X++) {
            const w1 = ((X - A[0]) * (D[1] - A[1]) - (y - A[1]) * (D[0] - A[0])) / ar,
              w2 = ((B[0] - A[0]) * (y - A[1]) - (B[1] - A[1]) * (X - A[0])) / ar,
              w0 = 1 - w1 - w2;
            if (w0 < -1e-9 || w1 < -1e-9 || w2 < -1e-9) continue;
            const z = w0 * A[2] + w1 * B[2] + w2 * D[2],
              i = y * w + X;
            if (z <= zb[i]) continue;
            zb[i] = z;
            hit[i] = 1;
            const U = w0 * uv[0][0] + w1 * uv[1][0] + w2 * uv[2][0],
              W = w0 * uv[0][1] + w1 * uv[1][1] + w2 * uv[2][1];
            let g = glow ? 1 : TEX[(W & 63) * 64 + (U & 63)];
            if (t.v && !glow) g *= w0 * t.v[0] + w1 * t.v[1] + w2 * t.v[2];
            if (t.m == "T") {
              const Y = w0 * t.p[0][1] + w1 * t.p[1][1] + w2 * t.p[2][1];
              g *= 0.62 + 0.5 * (Y + 0.7);
            }
            for (let j = 0; j < 3; j++) col[i * 3 + j] = C[j] * g;
          }
      }
    },
    flush(cutout = false) {
      for (let y = 0; y < h; y++)
        for (let X = 0; X < w; X++) {
          const i = y * w + X,
            d = (BAY[(y & 3) * 4 + (X & 3)] / 16 - 0.47) * 11;
          for (let j = 0; j < 3; j++)
            im.data[i * 4 + j] =
              Math.max(0, Math.min(31, Math.round((col[i * 3 + j] + d) / 8.23))) * 8.23;
          im.data[i * 4 + 3] = 255;
          if (cutout && !hit[i]) im.data.fill(0, i * 4, i * 4 + 4);
        }
      return im.data;
    },
  };
}
const M = (o, rim) => {
  const r = { rim: hex(rim) };
  for (const k in o) r[k] = { c: hex(o[k]), glow: "yGHk".includes(k) };
  return r;
};

const HEAD = head(),
  HD = hood();
const E = {
    a: [0.98, 0.56, 0.14],
    b: [0.98, -0.1, 0.14],
    c: [1.62, 0.92, 0.06],
    t: [2.8, 1.12, -0.4],
    d: [2.05, 0.46, -0.1],
    n: [1.72, 0.3, 0.02],
    l: [1.42, -0.14, 0.08],
    i: [1.24, 0.3, -0.1],
    j: [1.85, 0.68, -0.16],
  },
  EARS = [];
for (const f of `a c i s 1 1.15 .5,c j i n 1.1 .7 .45,c t j s 1.15 1.1 .7,t d j n 1.1 1 .7,d n j n 1 .9 .7,n i j n .9 .45 .7,n l i s 1 1.05 .5,l b i s 1.05 .7 .45,a i b b .6 .3 .6`.split(
  ",",
)) {
  const [a, b, c, m, ...v] = f.split(" ");
  both(EARS, [E[a], E[b], E[c]], m, [1.5, 0.3, -2], v.map(Number));
}
const BG = ["#08070d", "#2b2447"].map(hex);
const SKIN = M(
  {
    s: "#9cab54",
    b: "#5c6a34",
    n: "#b9805a",
    y: "#ffd02e",
    k: "#0b080d",
    w: "#efe2c0",
    c: "#8c6a48",
    e: "#b8925f",
    q: "#35241f",
    T: "#e6d2a4",
    S: "#5b3f6e",
  },
  "#6a48b4",
);
SKIN.key = [-0.42, 0.5, 0.76];
export { BG as BACKDROP, EARS, HD as HOOD, HEAD, renderer, SKIN, T as FACE_TRIANGLES };

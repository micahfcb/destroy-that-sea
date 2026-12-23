/* The fast inner part of sculpt.py: distances to forms, noise. Built on first use. */
#include <math.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define MAX(a, b) ((a) > (b) ? (a) : (b))
typedef struct { float x, y, z; } V;
static inline V sub(V a, V b) { return (V){a.x - b.x, a.y - b.y, a.z - b.z}; }
static inline V add(V a, V b) { return (V){a.x + b.x, a.y + b.y, a.z + b.z}; }
static inline V mul(V a, float k) { return (V){a.x * k, a.y * k, a.z * k}; }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline float len(V a) { return sqrtf(dot(a, a)); }
static inline V unit(V a) { return mul(a, 1.f / MAX(len(a), 1e-12f)); }
static inline V cross(V a, V b) { return (V){a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static inline float cl(float x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
static inline float step2(float a, float b, float x) { float t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }

/* how: 0 add, 1 cut, 2 open a group, 3 close it (join), 4 keep only what is inside too */
typedef struct { int how, kind, mat, mirror, n, off, end, pad; float k, p[23]; } Op;

static float tube(const Op *o, const float *pts, V p, float *way) {
  /* rows: x y z radius */
  int n = o->n; float best = 1e9f, bt = 0; int bi = 0;
  for (int i = 0; i < n - 1; i++) {
    const float *a = pts + i * 4, *b = a + 4; V A = {a[0], a[1], a[2]}, d = {b[0] - a[0], b[1] - a[1], b[2] - a[2]}, q = sub(p, A);
    float t = cl(dot(q, d) / MAX(dot(d, d), 1e-12f)); V c = sub(q, mul(d, t)); float l = dot(c, c);
    if (l < best) { best = l; bi = i; bt = t; }
  }
  const float *a = pts + bi * 4, *b = a + 4; float r = a[3] + (b[3] - a[3]) * bt, t = (bi + bt) / (n - 1); *way = t;
  float flat = o->p[0], ridges = o->p[4], depth = o->p[5], twist = o->p[6];
  if (flat == 1.f && ridges == 0.f) return sqrtf(best) - r;
  /* A smooth direction, so that the ribbon does not break at its joints. */
  const float *z = bi ? a - 4 : a, *y = bi < n - 2 ? b + 4 : b;
  V w0 = unit((V){b[0] - z[0], b[1] - z[1], b[2] - z[2]}), w1 = unit((V){y[0] - a[0], y[1] - a[1], y[2] - a[2]}), w = unit(add(mul(w0, 1 - bt), mul(w1, bt)));
  V c = {a[0] + (b[0] - a[0]) * bt, a[1] + (b[1] - a[1]) * bt, a[2] + (b[2] - a[2]) * bt}, q = sub(p, c), up = {o->p[1], o->p[2], o->p[3]};
  V u = unit(sub(up, mul(w, dot(w, up)))), s = cross(w, u);
  float x = dot(q, s), v = dot(q, u) / flat, e = dot(q, w), l = sqrtf(best); r = MAX(r, 1e-4f);
  float m = sqrtf(x * x + v * v + e * e), g = sqrtf(x * x + v * v / (flat * flat) + e * e) / MAX(m, 1e-9f), d = (m - r) / MAX(g, 1.f);
  d = MAX(d, l - r * 1.0f);
  if (ridges > 0 && l < r * 3) { float ang = atan2f(v, x) + twist * t; d += depth * r * ((fabsf(sinf(ang * ridges * .5f)) - .6f) + .34f * (fabsf(sinf(ang * ridges * 1.5f + 1.3f)) - .6f)) * step2(0, .12f, t); }
  return d;
}
static float form(const Op *o, const float *pool, V p, float *way) {
  if (o->mirror) p.x = -p.x;
  const float *a = o->p; V c = {a[0], a[1], a[2]};
  switch (o->kind) {
    case 0: { /* ellipsoid: middle, radii, turn */
      V q = sub(p, c); if (a[15] != 0) q = (V){q.x * a[6] + q.y * a[7] + q.z * a[8], q.x * a[9] + q.y * a[10] + q.z * a[11], q.x * a[12] + q.y * a[13] + q.z * a[14]};
      if (a[3] == a[4] && a[4] == a[5]) return len(q) - a[3];
      V u = {q.x / a[3], q.y / a[4], q.z / a[5]}, w = {u.x / a[3], u.y / a[4], u.z / a[5]}; float k0 = len(u), k1 = len(w);
      return k0 < 1e-3f ? -MIN(a[3], MIN(a[4], a[5])) : k0 * (k0 - 1) / k1; }
    case 1: { /* cone with round ends: a, b, ra, rb */
      V b = {a[3], a[4], a[5]}, d = sub(b, c), q = sub(p, c); float L = len(d); V w = mul(d, 1 / L); float y = dot(q, w), x = len(sub(q, mul(w, y))), s = (a[6] - a[7]) / L, h = sqrtf(MAX(1 - s * s, 1e-6f));
      float t = cl((y * h + x * s) / (L * h)); return hypotf(x, y - t * L) - (a[6] + (a[7] - a[6]) * t); }
    case 2: return tube(o, pool + o->off, p, way);
    case 3: { /* ring: middle, axis, radius, thickness, flatness */
      V q = sub(p, c), w = {a[3], a[4], a[5]}; float h = dot(q, w), x = len(sub(q, mul(w, h))) - a[6]; return hypotf(x, h / a[8]) * MIN(1.f, a[8]) - a[7] * MIN(1.f, a[8]); }
    case 4: { /* box: middle, half, edge, turn */
      V q = sub(p, c); if (a[16] != 0) q = (V){q.x * a[7] + q.y * a[8] + q.z * a[9], q.x * a[10] + q.y * a[11] + q.z * a[12], q.x * a[13] + q.y * a[14] + q.z * a[15]};
      V h = {fabsf(q.x) - a[3] + a[6], fabsf(q.y) - a[4] + a[6], fabsf(q.z) - a[5] + a[6]}, m = {MAX(h.x, 0), MAX(h.y, 0), MAX(h.z, 0)}; return len(m) + MIN(MAX(h.x, MAX(h.y, h.z)), 0) - a[6]; }
    case 5: { /* plane: middle, way out, bend across u, wave around y */
      V q = sub(p, c), n = {a[3], a[4], a[5]}, u = {a[6], a[7], a[8]}; float x = dot(q, u); float d = dot(q, n) + a[9] * x * x;
      if (a[10] != 0) d += a[10] * sinf(atan2f(q.x, q.z) * a[11] + a[12]); return d; }
  }
  return 1e3f;
}
static void join(int how, float k, float nd, int nm, float nw, int no, float *d, int *m, float *w, int *op) {
  if (how == 1) { nd = -nd; float h = k > 0 ? MAX(k - fabsf(*d - nd), 0) / k : 0; int win = nd > *d; *d = MAX(*d, nd) + h * h * k * .25f; if (win && nm >= 0) { *m = nm; *op = no; *w = nw; } }
  else if (how == 4) { int win = nd > *d; *d = MAX(*d, nd); if (win && nm >= 0) *m = nm; }
  else { float h = k > 0 ? MAX(k - fabsf(*d - nd), 0) / k : 0; int win = nd < *d; *d = MIN(*d, nd) - h * h * k * .25f; if (win && nm >= 0) { *m = nm; *op = no; *w = nw; } }
}
/* A ball around each line, x y z radius. Whatever is farther from a place than the form so far need not be measured. */
static float *wrap(const Op *o, int no, const float *pool) {
  float *B = malloc(no * 4 * sizeof(float));
  for (int i = 0; i < no; i++) {
    float *b = B + i * 4; b[3] = -1; if (o[i].kind != 2 || o[i].how != 0) continue;
    const float *q = pool + o[i].off; V lo = {1e9f, 1e9f, 1e9f}, hi = {-1e9f, -1e9f, -1e9f}; float r = 0, far = 0;
    for (int k = 0; k < o[i].n; k++, q += 4) { lo.x = MIN(lo.x, q[0]); lo.y = MIN(lo.y, q[1]); lo.z = MIN(lo.z, q[2]); hi.x = MAX(hi.x, q[0]); hi.y = MAX(hi.y, q[1]); hi.z = MAX(hi.z, q[2]); r = MAX(r, q[3]); }
    V c = mul(add(lo, hi), .5f); q = pool + o[i].off;
    for (int k = 0; k < o[i].n; k++, q += 4) far = MAX(far, len(sub((V){q[0], q[1], q[2]}, c)));
    b[0] = o[i].mirror ? -c.x : c.x; b[1] = c.y; b[2] = c.z; b[3] = far + r * (1 + o[i].p[5]) + 1e-5f;
  }
  return B;
}
static inline int beyond(const float *b, V p, float d) { return b[3] >= 0 && len(sub(p, (V){b[0], b[1], b[2]})) - b[3] > d; }
/* Which strokes matter within R of c. Returns how many. */
static int pick(const Op *o, const float *B, int from, int to, const float *pool, V c, float R, int *list, float *mid) {
  float d = 1e3f; int n = 0; float w;
  for (int i = from; i < to; i++) {
    if (o[i].how == 2) {
      int end = o[i].end, at = n; float in; list[n++] = i; int k = pick(o, B, i + 1, end, pool, c, R, list + n, &in);
      if (k && in - R < d + R + o[end].k) { n += k; list[n++] = end; } else n = at;
      float h = o[end].k > 0 ? MAX(o[end].k - fabsf(d - in), 0) / o[end].k : 0; d = MIN(d, in) - h * h * o[end].k * .25f; i = end; continue;
    }
    if (beyond(B + i * 4, c, d + 2 * R + o[i].k)) continue;
    float f = form(o + i, pool, c, &w), k = o[i].k;
    if (o[i].how == 1) { if (-f + R > d - R - k) list[n++] = i; float h = k > 0 ? MAX(k - fabsf(d + f), 0) / k : 0; d = MAX(d, -f) + h * h * k * .25f; }
    else if (o[i].how == 4) { list[n++] = i; d = MAX(d, f); }
    else { if (f - R < d + R + k) list[n++] = i; float h = k > 0 ? MAX(k - fabsf(d - f), 0) / k : 0; d = MIN(d, f) - h * h * k * .25f; }
  }
  *mid = d; return n;
}
void field(const Op *o, int no, const float *pool, const float *P, int n, int run, float *D, int *M, float *W, int *O) {
  int list[4096]; float *B = wrap(o, no, pool);
  for (int s = 0; s < n; s += run) {
    int e = MIN(s + run, n); V lo = {1e9f, 1e9f, 1e9f}, hi = {-1e9f, -1e9f, -1e9f};
    for (int i = s; i < e; i++) { const float *p = P + i * 3; lo.x = MIN(lo.x, p[0]); lo.y = MIN(lo.y, p[1]); lo.z = MIN(lo.z, p[2]); hi.x = MAX(hi.x, p[0]); hi.y = MAX(hi.y, p[1]); hi.z = MAX(hi.z, p[2]); }
    V c = mul(add(lo, hi), .5f); float R = len(sub(hi, lo)) * .5f * 1.3f + 1e-4f, mid; int k = pick(o, B, 0, no, pool, c, R, list, &mid);
    for (int i = s; i < e; i++) {
      V p = {P[i * 3], P[i * 3 + 1], P[i * 3 + 2]}; float d[8], w[8]; int m[8], q[8], top = 0; d[0] = 1e3f; w[0] = 0; m[0] = 0; q[0] = -1;
      for (int j = 0; j < k; j++) {
        const Op *a = o + list[j];
        if (a->how == 2) { top++; d[top] = 1e3f; w[top] = 0; m[top] = 0; q[top] = -1; continue; }
        if (a->how == 3) { top--; join(0, a->k, d[top + 1], m[top + 1], w[top + 1], q[top + 1], d + top, m + top, w + top, q + top); continue; }
        if (beyond(B + list[j] * 4, p, d[top] + a->k)) continue;
        float way = 0, f = form(a, pool, p, &way); join(a->how, a->k, f, a->mat, way, list[j], d + top, m + top, w + top, q + top);
      }
      D[i] = d[0]; if (M) { M[i] = m[0]; W[i] = w[0]; O[i] = q[0]; }
    }
  }
  free(B);
}
static inline float rnd(int x, int y, int z, int s) { uint32_t h = (uint32_t)x * 374761393u + (uint32_t)y * 668265263u + (uint32_t)z * 2147483647u + (uint32_t)s * 974711u; h = (h ^ h >> 13) * 1274126177u; h = (h ^ h >> 16) * 2246822519u; return ((h ^ h >> 13) & 0xffffff) / 16777215.f; }
void noise(const float *P, int n, float size, int seed, float *D) {
  for (int i = 0; i < n; i++) {
    float x = P[i * 3] / size, y = P[i * 3 + 1] / size, z = P[i * 3 + 2] / size; int a = floorf(x), b = floorf(y), c = floorf(z); x -= a; y -= b; z -= c;
    float u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10), w = z * z * z * (z * (z * 6 - 15) + 10), o = 0;
    for (int k = 0; k < 8; k++) o += (k & 1 ? u : 1 - u) * (k & 2 ? v : 1 - v) * (k & 4 ? w : 1 - w) * rnd(a + (k & 1), b + (k >> 1 & 1), c + (k >> 2), seed);
    D[i] = o * 2 - 1;
  }
}
void cells(const float *P, int n, float size, int seed, float *A, float *B, float *T) {
  for (int i = 0; i < n; i++) {
    float x = P[i * 3] / size, y = P[i * 3 + 1] / size, z = P[i * 3 + 2] / size; int a = floorf(x), b = floorf(y), c = floorf(z); float d1 = 1e9f, d2 = 1e9f, tag = 0;
    for (int p = -1; p < 2; p++) for (int q = -1; q < 2; q++) for (int r = -1; r < 2; r++) {
      int X = a + p, Y = b + q, Z = c + r; V o = {X + rnd(X, Y, Z, seed) - x, Y + rnd(X, Y, Z, seed + 7) - y, Z + rnd(X, Y, Z, seed + 13) - z}; float l = dot(o, o);
      if (l < d1) { d2 = d1; d1 = l; tag = rnd(X, Y, Z, seed + 29); } else if (l < d2) d2 = l;
    }
    A[i] = sqrtf(d1); B[i] = sqrtf(d2); T[i] = tag;
  }
}
/* Which triangle covers each pixel of a picture, and where in it. uv in pixels. */
void raster(const float *uv, const int *tri, int nt, int size, int *T, float *B) {
  for (int i = 0; i < size * size; i++) T[i] = -1;
  for (int t = 0; t < nt; t++) {
    const float *a = uv + tri[t * 3] * 2, *b = uv + tri[t * 3 + 1] * 2, *c = uv + tri[t * 3 + 2] * 2;
    float area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (fabsf(area) < 1e-9f) continue;
    int x0 = MAX(0, (int)floorf(MIN(a[0], MIN(b[0], c[0])) - 1)), x1 = MIN(size - 1, (int)ceilf(MAX(a[0], MAX(b[0], c[0])) + 1));
    int y0 = MAX(0, (int)floorf(MIN(a[1], MIN(b[1], c[1])) - 1)), y1 = MIN(size - 1, (int)ceilf(MAX(a[1], MAX(b[1], c[1])) + 1));
    for (int y = y0; y <= y1; y++) for (int x = x0; x <= x1; x++) {
      float px = x + .5f, py = y + .5f, v = ((px - a[0]) * (c[1] - a[1]) - (py - a[1]) * (c[0] - a[0])) / area, w = ((b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0])) / area, u = 1 - v - w;
      /* Pixels just outside belong to the nearest edge, so that no seam stays empty. */
      float out = -MIN(u, MIN(v, w)), slack = .75f * sqrtf(MAX(MAX(hypotf(b[0] - a[0], b[1] - a[1]), hypotf(c[0] - a[0], c[1] - a[1])), 1)) / sqrtf(fabsf(area)) ; if (out > MIN(slack, .6f)) continue;
      int i = y * size + x; float old = T[i] < 0 ? 1e9f : -MIN(B[i * 3], MIN(B[i * 3 + 1], B[i * 3 + 2])); if (T[i] >= 0 && old <= MAX(out, 0)) continue;
      T[i] = t; B[i * 3] = u; B[i * 3 + 1] = v; B[i * 3 + 2] = w;
    }
  }
}

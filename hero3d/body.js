// One person, built from maths: a smooth body, a skeleton with reach (hands and feet go where they are told) and a coat of small diamonds.
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const BONES = 15; // hips chest head | L arm, forearm, hand | R arm, forearm, hand | L thigh, shin, foot | R thigh, shin, foot
const J = { hips: V(0, .95, 0), chest: V(0, 1.1, 0), neck: V(0, 1.47, -.01) };
const limb = s => ({ sh: V(.18 * s, 1.41, 0), el: V(.35 * s, 1.165, 0), wr: V(.487 * s, .94, .035), hip: V(.092 * s, .92, 0), kn: V(.12 * s, .5, .025), an: V(.135 * s, .095, -.015) });
const L = limb(1), R = limb(-1);
export const LIMBS = [L, R];
const palm = q => q.wr.clone().add(q.wr.clone().sub(q.el).normalize().multiplyScalar(.075));

/* ---------- shape ---------- */
const parts = [];
const add = (bone, a, b, ra, rb, k = .035, sz = 1, mat = 0) => parts.push({ bone, ax: a.x, ay: a.y, az: a.z, bx: b.x - a.x, by: b.y - a.y, bz: b.z - a.z, ra, rb, k, sz, mat, len: a.distanceTo(b) });
add(0, V(-.05, .95, 0), V(.05, .95, 0), .118, .118, .05, .86, 1);
add(0, V(0, 1.0, 0), V(0, 1.06, 0), .152, .156, .05, .8);
add(0, V(-.03, .985, 0), V(.03, .985, 0), .146, .146, .012, .84);                // hem of the hoodie
add(1, V(0, 1.1, 0), V(0, 1.31, 0), .158, .172, .05, .78);
add(1, V(-.125, 1.395, -.005), V(.125, 1.395, -.005), .086, .086, .06);
add(1, V(-.045, 1.475, -.075), V(.055, 1.482, -.085), .068, .068, .04);          // hood
add(1, V(-.05, 1.2, .1), V(.05, 1.2, .1), .03, .03, .06);
add(2, V(0, 1.45, 0), V(0, 1.55, .005), .054, .05, .03, 1, 2);
add(2, V(0, 1.665, -.008), V(0, 1.625, .012), .108, .092, .03, 1.04, 2);          // head
add(2, V(0, 1.575, .052), V(0, 1.568, .06), .05, .043, .04, 1, 2);                // jaw
add(2, V(0, 1.64, .11), V(0, 1.612, .124), .008, .013, .02, 1, 2);                // nose
add(2, V(-.035, 1.735, -.02), V(.035, 1.735, -.02), .083, .083, .012, 1.1, 3);    // hair
add(2, V(-.045, 1.775, .055), V(.05, 1.79, .06), .04, .047, .03, 1, 3);
add(2, V(0, 1.66, -.07), V(0, 1.6, -.062), .075, .055, .02, 1, 3);
[[L, 3, 9, 1], [R, 6, 12, -1]].forEach(([q, a, l, s]) => {
  add(1, V(.13 * s, 1.4, 0), q.sh, .083, .083, .05);
  add(a, q.sh, q.el, .083, .069, .035);
  add(a + 1, q.el, q.wr, .069, .054, .03);
  add(a + 1, q.wr.clone().lerp(q.el, .1), q.wr.clone().lerp(q.el, .02), .055, .055, .012);
  const p = palm(q), d = q.wr.clone().sub(q.el).normalize();
  add(a + 2, q.wr, p, .034, .048, .02, 1, 2);
  add(a + 2, p, p.clone().add(d.clone().multiplyScalar(.024)), .048, .043, .02, 1, 2);
  add(a + 2, p.clone().add(V(-.012 * s, .02, .03)), p.clone().add(V(-.02 * s, -.02, .045)), .017, .014, .015, 1, 2);
  add(l, q.hip, q.kn, .108, .083, .045, 1, 1);
  add(l + 1, q.kn, q.an.clone().add(V(0, .035, 0)), .083, .066, .03, 1, 1);
  add(l + 1, q.an.clone().add(V(0, .06, 0)), q.an.clone().add(V(0, .035, 0)), .073, .073, .015, 1, 1);
  add(l + 2, q.an.clone().add(V(0, -.03, -.03)), q.an.clone().add(V(.012 * s, -.036, .13)), .06, .055, .02, 1, 4);
  add(l + 2, q.an.clone().add(V(0, -.06, -.04)), q.an.clone().add(V(.014 * s, -.056, .15)), .038, .043, .012, 1, 4);
});
function dist(p, x, y, z) { // distance to a cone with round ends
  z /= p.sz; const px = x - p.ax, py = y - p.ay, pz = z - p.az / p.sz, l2 = p.len * p.len || 1e-6, h = Math.min(1, Math.max(0, (px * p.bx + py * p.by + pz * p.bz) / l2));
  return Math.hypot(px - p.bx * h, py - p.by * h, pz - p.bz * h) - (p.ra + (p.rb - p.ra) * h);
}
function field(x, y, z) {
  let d = 9; for (const p of parts) { const e = dist(p, x, y, z); if (e > d + p.k) continue; if (d > e + p.k) { d = e; continue; } const h = .5 + .5 * (d - e) / p.k; d = d + (e - d) * h - p.k * h * (1 - h); } return d;
}
const near = new Float32Array(BONES);
function who(x, y, z) { // the two bones that move this point, and what it is made of
  near.fill(9); let m = 0, md = 9; for (const p of parts) { const e = dist(p, x, y, z); if (e < near[p.bone]) near[p.bone] = e; if (e < md) { md = e; m = p.mat; } }
  let a = 0, b = -1; for (let i = 1; i < BONES; i++) if (near[i] < near[a]) a = i; for (let i = 0; i < BONES; i++) if (i !== a && (b < 0 || near[i] < near[b])) b = i;
  const wa = Math.exp(-Math.max(-.01, near[a]) / .02), wb = Math.exp(-Math.max(-.01, near[b]) / .02); return [a, b, wa / (wa + wb), m];
}
const s = .0145, x0 = -.62, y0 = -.02, z0 = -.21, nx = 86, ny = 130, nz = 30, n = nx * ny, F = new Float32Array(nx * ny * nz); let filled = 0;
const slice = k => { for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[i + nx * j + n * k] = field(x0 + i * s, y0 + j * s, z0 + k * s); };
// the slow part, one slice at a time, so a page around the film keeps moving
export async function prepare() { while (filled < nz) { slice(filled++); await new Promise(r => setTimeout(r, 12)); } }
export function makeBody() {
  while (filled < nz) slice(filled++);
  const pos = [], idx = [], at = new Int32Array(F.length).fill(-1);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0, g = []; for (let c = 0; c < 8; c++) { const f = F[i + (c & 1) + nx * (j + (c >> 1 & 1)) + n * (k + (c >> 2))]; g.push(f); if (f < 0) mask |= 1 << c; }
    if (!mask || mask === 255) continue; let X = 0, Y = 0, Z = 0, m = 0;
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) { const b = a | bit; if (b === a || (g[a] < 0) === (g[b] < 0)) continue; const t = g[a] / (g[a] - g[b]); X += (a & 1) + (bit === 1 ? t : 0); Y += (a >> 1 & 1) + (bit === 2 ? t : 0); Z += (a >> 2) + (bit === 4 ? t : 0); m++; }
    at[i + nx * j + n * k] = pos.length / 3; pos.push(x0 + (i + X / m) * s, y0 + (j + Y / m) * s, z0 + (k + Z / m) * s);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = i + nx * j + n * k, f = F[q] < 0;
    if (f !== F[q + 1] < 0) quad(at[q - nx - n], at[q - n], at[q - nx], at[q], !f); if (f !== F[q + nx] < 0) quad(at[q - 1 - n], at[q - n], at[q - 1], at[q], f); if (f !== F[q + n] < 0) quad(at[q - 1 - nx], at[q - nx], at[q - 1], at[q], !f); }
  const c = pos.length / 3, nor = new Float32Array(c * 3), skin = new Float32Array(c * 4), e = .006;
  for (let i = 0; i < c; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; let a = field(x + e, y, z) - field(x - e, y, z), b = field(x, y + e, z) - field(x, y - e, z), d = field(x, y, z + e) - field(x, y, z - e); const l = Math.hypot(a, b, d) || 1; nor.set([a / l, b / l, d / l], i * 3); skin.set(who(x, y, z), i * 4); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('skin', new THREE.BufferAttribute(skin, 4)); geo.setIndex(idx);
  // diamonds: spread evenly over the clothes and hair, none on the face and hands
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tri = idx.length / 3, sum = new Float32Array(tri), A = V(), B = V(), C = V(), get = (o, i) => o.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); let area = 0;
  for (let i = 0; i < tri; i++) { get(A, idx[i * 3]); get(B, idx[i * 3 + 1]); get(C, idx[i * 3 + 2]); area += B.sub(A).cross(C.sub(A)).length() / 2; sum[i] = area; }
  const P = [], N = [], S = [], K = [], cell = new Map(), G = .021, key = (a, b, d) => a + b * 200 + d * 40000;
  for (let tr = 0; tr < 42000 && P.length < 5200 * 3; tr++) { const r = rnd() * area; let lo = 0, hi = tri - 1; while (lo < hi) { const m = lo + hi >> 1; sum[m] < r ? lo = m + 1 : hi = m; }
    let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const [i0, i1, i2] = [idx[lo * 3], idx[lo * 3 + 1], idx[lo * 3 + 2]], w = 1 - u - v, m = skin[i0 * 4 + 3]; if (m === 2) continue;
    const x = pos[i0 * 3] * w + pos[i1 * 3] * u + pos[i2 * 3] * v, y = pos[i0 * 3 + 1] * w + pos[i1 * 3 + 1] * u + pos[i2 * 3 + 1] * v, z = pos[i0 * 3 + 2] * w + pos[i1 * 3 + 2] * u + pos[i2 * 3 + 2] * v;
    const gx = Math.floor((x + 1) / G), gy = Math.floor((y + 1) / G), gz = Math.floor((z + 1) / G), need = m === 3 ? .0135 : .019; let ok = true;
    for (let a = -1; ok && a < 2; a++) for (let b = -1; ok && b < 2; b++) for (let d = -1; ok && d < 2; d++) for (const o of cell.get(key(gx + a, gy + b, gz + d)) || []) if (Math.hypot(P[o] - x, P[o + 1] - y, P[o + 2] - z) < need) { ok = false; break; }
    if (!ok) continue; const kk = key(gx, gy, gz); cell.has(kk) ? cell.get(kk).push(P.length) : cell.set(kk, [P.length]);
    P.push(x, y, z); N.push(nor[i0 * 3], nor[i0 * 3 + 1], nor[i0 * 3 + 2]); S.push(skin[i0 * 4], skin[i0 * 4 + 1], skin[i0 * 4 + 2], m); K.push(rnd(), rnd(), rnd(), rnd()); }
  const sh = new THREE.InstancedBufferGeometry(); // a low four-sided pyramid, five corners
  sh.setAttribute('position', new THREE.Float32BufferAttribute([0, 1.25, 0, .72, 0, 0, 0, -1.25, 0, -.72, 0, 0, 0, 0, .32], 3)); sh.setIndex([1, 0, 4, 2, 1, 4, 3, 2, 4, 0, 3, 4]);
  sh.setAttribute('iPos', new THREE.InstancedBufferAttribute(new Float32Array(P), 3)); sh.setAttribute('iNor', new THREE.InstancedBufferAttribute(new Float32Array(N), 3)); sh.setAttribute('skin', new THREE.InstancedBufferAttribute(new Float32Array(S), 4)); sh.setAttribute('rnd', new THREE.InstancedBufferAttribute(new Float32Array(K), 4)); sh.instanceCount = P.length / 3;
  return { body: geo, shards: sh };
}

/* ---------- skeleton: tell it where hands and feet go ---------- */
const M = () => new THREE.Matrix4(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), t5 = V(), e1 = new THREE.Euler(), mA = M(), mB = M(), mC = M();
const about = (out, parent, j, r) => out.copy(parent).multiply(mA.makeTranslation(j.x, j.y, j.z)).multiply(mB.makeRotationFromEuler(e1.set(r[0], r[1], r[2], 'YXZ'))).multiply(mA.makeTranslation(-j.x, -j.y, -j.z));
const basis = (m, d, s) => m.makeBasis(d, s, t5.crossVectors(d, s));
function aim(out, from0, to0, pole0, from1, to1, pole1) { // turn and move a bone from its rest place to a new place
  const d0 = t1.subVectors(to0, from0).normalize(), s0 = t2.copy(pole0).addScaledVector(d0, -pole0.dot(d0)).normalize(); basis(mA, d0, s0); mA.transpose();
  const d1 = t3.subVectors(to1, from1).normalize(), s1 = t4.copy(pole1).addScaledVector(d1, -pole1.dot(d1)).normalize(); basis(mB, d1, s1);
  out.multiplyMatrices(mB, mA); const p = t1.copy(from0).applyMatrix4(out); out.setPosition(from1.x - p.x, from1.y - p.y, from1.z - p.z); return out;
}
const a = V(), b = V(), c = V(), dir = V(), pole = V(), pole0 = V();
function reach(m1, m2, from0, mid0, end0, from1, target, bend, bend0) {
  const l1 = from0.distanceTo(mid0), l2 = mid0.distanceTo(end0); dir.subVectors(target, from1); const D = Math.min(l1 + l2 - .002, Math.max(.12, dir.length())); dir.normalize();
  pole.copy(bend).addScaledVector(dir, -bend.dot(dir)).normalize(); const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), y = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  b.copy(from1).addScaledVector(dir, x).addScaledVector(pole, y); c.copy(from1).addScaledVector(dir, D); aim(m1, from0, mid0, bend0, from1, b, pole); aim(m2, mid0, end0, bend0, b, c, pole); return c;
}
export function solve(p, world, out) {
  const [h, ch, hd, ...rest] = out; h.makeTranslation(J.hips.x + p.hips[0], J.hips.y + p.hips[1], J.hips.z + p.hips[2]).multiply(mB.makeRotationFromEuler(e1.set(p.hipsR[0], p.hipsR[1], p.hipsR[2], 'YXZ'))).multiply(mA.makeTranslation(-J.hips.x, -J.hips.y, -J.hips.z));
  about(ch, h, J.chest, p.chestR); about(hd, ch, J.neck, p.headR);
  [[L, 3, 9, 1, p.lh, p.lp, p.lf, p.lfR], [R, 6, 12, -1, p.rh, p.rp, p.rf, p.rfR]].forEach(([q, i, l, s, hand, pl, foot, fr]) => {
    reach(out[i], out[i + 1], q.sh, q.el, palm(q), a.copy(q.sh).applyMatrix4(ch), V(...hand), V(...pl), pole0.set(s * .4, -.2, -1)); out[i + 2].copy(out[i + 1]);
    const f = V(...foot); reach(out[l], out[l + 1], q.hip, q.kn, q.an, a.copy(q.hip).applyMatrix4(h), f, V(Math.sin(fr[1] + (p.kn ? p.kn[s > 0 ? 0 : 1] : 0)), 0, Math.cos(fr[1] + (p.kn ? p.kn[s > 0 ? 0 : 1] : 0))), pole0.set(0, 0, 1));
    out[l + 2].makeTranslation(c.x, c.y, c.z).multiply(mB.makeRotationFromEuler(e1.set(fr[0], fr[1], fr[2], 'YXZ'))).multiply(mA.makeTranslation(-q.an.x, -q.an.y, -q.an.z)); });
  out.forEach(m => m.premultiply(world));
}

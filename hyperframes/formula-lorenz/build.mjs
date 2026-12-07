// Formula series #1 — the butterfly effect (Lorenz attractor). Two points start 0.00003 apart on the same orbit;
// for seconds they are one line, then chaos pulls them to different wings and they never come back together.
// dx/dt = σ(y−x), dy/dt = x(ρ−z) − y, dz/dt = xy − βz  (σ=10, ρ=28, β=8/3), δ(t) ≈ δ₀·e^{λt}, λ ≈ 0.9
import { writeProject } from "../formula-common/common.mjs";
const DUR = 15;
writeProject(new URL(".", import.meta.url).pathname, { title: "Lorenz", DUR, script: `
const ME = [108, 199, 255], YOU = [255, 122, 156];
const f = (p) => [10 * (p[1] - p[0]), p[0] * (28 - p[2]) - p[1], p[0] * p[1] - 8 / 3 * p[2]];
const rk = (p, h) => { const a = f(p), b = f(p.map((v, i) => v + h / 2 * a[i])), c = f(p.map((v, i) => v + h / 2 * b[i])), d = f(p.map((v, i) => v + h * c[i])); return p.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
const DT = 0.002, SPEED = 1.85, T0 = 0.6; // attractor time units per video second, after a short still start
let p = [1, 1, 20]; for (let i = 0; i < 10000; i++) p = rk(p, DT);
const NST = Math.ceil((DUR - T0) * SPEED / DT) + 2;
const A = [p], B = [[p[0] + 3e-5, p[1], p[2]]];
for (let i = 1; i < NST; i++) { A.push(rk(A[i - 1], DT)); B.push(rk(B[i - 1], DT)); }
const dist = (i) => Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1], A[i][2] - B[i][2]);
let SPLIT = 0; for (let i = 0; i < NST; i++) if (dist(i) > 0.6) { SPLIT = i; break; }
const tSplit = T0 + SPLIT * DT / SPEED;
function proj(q, yaw, pitch) { const x = q[0], y = q[1], z = q[2] - 25;
  const X = x * Math.cos(yaw) - y * Math.sin(yaw), D = x * Math.sin(yaw) + y * Math.cos(yaw);
  const Y = z * Math.cos(pitch) - D * Math.sin(pitch), Z = z * Math.sin(pitch) + D * Math.cos(pitch);
  const s = 17.5 * 140 / (140 + Z); return [540 + X * s, 930 - Y * s]; }
const col = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")";
function trail(P, i0, i1, yaw, pitch, step) { ctx.beginPath(); for (let i = i0; i <= i1; i += step) { const q = proj(P[i], yaw, pitch); i === i0 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
function draw(ctx, t) {
  const n = Math.max(1, Math.min(NST - 1, Math.floor(Math.max(0, t - T0) * SPEED / DT)));
  const yaw = 0.35 + t * 0.075, pitch = 0.18 + 0.1 * Math.sin(t * 0.3);
  const fade = sm(0, 0.8, t);
  ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  // faint memory of the whole path so far
  for (const [P, c] of [[A, ME], [B, YOU]]) { ctx.strokeStyle = col(c, 0.13 * fade); ctx.lineWidth = 1.4; trail(P, 0, n, yaw, pitch, 3); }
  // bright comet tails (last ~0.7 time units), drawn in fading pieces
  const TL = Math.floor(0.7 / DT), PIECES = 14;
  for (const [P, c] of [[A, ME], [B, YOU]]) for (let k = 0; k < PIECES; k++) {
    const i0 = Math.max(0, n - TL + Math.floor(k * TL / PIECES)), i1 = Math.max(0, n - TL + Math.floor((k + 1) * TL / PIECES)); if (i1 <= i0) continue;
    const u = (k + 1) / PIECES; ctx.strokeStyle = col(c, 0.85 * u * u * fade); ctx.lineWidth = 1.5 + 3.5 * u; trail(P, i0, i1, yaw, pitch, 2); }
  // the split: the gap between them, drawn as a thin dashed thread once it opens
  const d = dist(n), open = sm(0.6, 4, d);
  const qa = proj(A[n], yaw, pitch), qb = proj(B[n], yaw, pitch);
  if (open > 0) { ctx.globalCompositeOperation = "source-over"; ctx.setLineDash([4, 9]); ctx.strokeStyle = "rgba(240,226,204," + (0.35 * open).toFixed(3) + ")"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(qa[0], qa[1]); ctx.lineTo(qb[0], qb[1]); ctx.stroke(); ctx.setLineDash([]); ctx.globalCompositeOperation = "lighter"; }
  // a ring that expands from the moment they part
  const ps = t - tSplit; if (ps > 0 && ps < 1.6) { const u = ps / 1.6; ctx.strokeStyle = "rgba(255,240,225," + (0.5 * (1 - u)).toFixed(3) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc((qa[0] + qb[0]) / 2, (qa[1] + qb[1]) / 2, 12 + 120 * u, 0, 6.2832); ctx.stroke(); }
  // the two heads
  for (const [q, c] of [[qa, ME], [qb, YOU]]) { const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 34); g.addColorStop(0, col(c, 0.55 * fade)); g.addColorStop(1, col(c, 0)); ctx.fillStyle = g; ctx.fillRect(q[0] - 34, q[1] - 34, 68, 68);
    ctx.fillStyle = col([255, 255, 255], 0.9 * fade); ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 6.2832); ctx.fill(); }
  // distance meter under the attractor: a slim bar on a log scale (1e-5 … 50)
  ctx.globalCompositeOperation = "source-over"; const bx = 240, bw = 600, by = 1420;
  ctx.fillStyle = "rgba(240,226,204,0.12)"; ctx.fillRect(bx, by, bw, 2);
  const lv = Math.min(1, Math.max(0, (Math.log10(Math.max(d, 1e-5)) + 5) / (Math.log10(50) + 5)));
  const gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, col(ME, 0.9)); gb.addColorStop(1, col(YOU, 0.9));
  ctx.fillStyle = gb; ctx.globalAlpha = fade; ctx.fillRect(bx, by - 1, bw * lv, 4); ctx.beginPath(); ctx.arc(bx + bw * lv, by + 1, 5, 0, 6.2832); ctx.fillStyle = "#fff"; ctx.fill(); ctx.globalAlpha = 1;
}
` });

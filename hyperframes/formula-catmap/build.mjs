// Formula series #2 — Arnold's cat map. A heart (blue half "me", pink half "you") on a 199×199 grid is stretched and
// folded by (x, y) → (2x + y, x + y) mod N, drawn literally as two shears (x += y, then y += x, wrapping at the edges).
// It dissolves into noise — and for N = 199 the map has period 11: on the 11th fold every cell is back exactly where it began.
import { writeProject } from "../formula-common/common.mjs";
const DUR = 15;
writeProject(new URL(".", import.meta.url).pathname, { title: "Cat map", DUR, script: `
const N = 199, PER = 11, SX = 160, SY = 470, S = 760, CELL = S / N;
// the picture: a heart, split blue | pink, with a thin bright rim
const inH = (i, j) => { const x = (i - N / 2) / (N * 0.36), y = -(j - N * 0.47) / (N * 0.36); return Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y <= 0; };
const cells = [];
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (inH(i, j)) {
  let rim = false; for (let dj = -2; dj <= 2 && !rim; dj++) for (let di = -2; di <= 2; di++) if (!inH(i + di, j + dj)) { rim = true; break; }
  cells.push({ i, j, c: i < N / 2 ? 0 : 1, rim }); }
// step timing: still, then 11 folds; the middle ones faster, the last one slow (the return)
const T = []; { let t = 1.6; const d = [0.95, 0.85, 0.75, 0.7, 0.65, 0.65, 0.65, 0.7, 0.8, 0.95, 1.5];
  for (let k = 0; k < PER; k++) { T.push([t, t + d[k]]); t += d[k] + (k === PER - 2 ? 0.45 : 0.12); } }
const TEND = T[PER - 1][1];
const ease = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const mod = (a) => ((a % N) + N) % N;
const COL = [[108, 199, 255], [255, 122, 156]];
function draw(ctx, t) {
  // which fold, and how far into its two shears
  let k = 0, u = 0; for (let s = 0; s < PER; s++) { if (t >= T[s][0]) { k = s; u = Math.min(1, (t - T[s][0]) / (T[s][1] - T[s][0])); } }
  if (t < T[0][0]) { k = 0; u = 0; }
  const ph1 = ease(Math.min(1, u * 2)), ph2 = ease(Math.max(0, u * 2 - 1));
  // the frame
  const show = sm(0.1, 1.0, t), home = sm(TEND - 0.3, TEND + 0.4, t), glow = home * (1 - sm(TEND + 1.6, DUR, t) * 0.4);
  ctx.strokeStyle = "rgba(240,226,204," + (0.22 * show).toFixed(3) + ")"; ctx.lineWidth = 1.2; ctx.strokeRect(SX - 6, SY - 6, S + 12, S + 12);
  // corner ticks
  ctx.strokeStyle = "rgba(240,226,204," + (0.6 * show).toFixed(3) + ")"; ctx.lineWidth = 2;
  for (const [cx, cy, dx, dy] of [[SX - 6, SY - 6, 1, 1], [SX + S + 6, SY - 6, -1, 1], [SX - 6, SY + S + 6, 1, -1], [SX + S + 6, SY + S + 6, -1, -1]]) { ctx.beginPath(); ctx.moveTo(cx + 26 * dx, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + 26 * dy); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, S, S); ctx.clip();
  ctx.globalCompositeOperation = "lighter";
  // cells: apply the completed folds exactly (integer arithmetic), then the current two shears as a continuous motion
  const done = t >= T[0][0] ? k : 0, pal = [0, 1].map((c) => "rgba(" + COL[c].join(",") + ",");
  const a0 = (0.62 + 0.38 * glow) * show;
  const buckets = [[], [], [], []];
  for (const q of cells) { let x = q.i, y = q.j; for (let s = 0; s < done; s++) { const nx = mod(2 * x + y), ny = mod(x + y); x = nx; y = ny; }
    let fx = x + ph1 * y; fx = ((fx % N) + N) % N; let fy = y + ph2 * fx; fy = ((fy % N) + N) % N;
    if (t >= T[PER - 1][1]) { fx = q.i; fy = q.j; }
    buckets[q.c * 2 + (q.rim ? 1 : 0)].push(fx, fy); }
  for (let b = 0; b < 4; b++) { const c = b >> 1, rim = b & 1; ctx.fillStyle = pal[c] + (rim ? Math.min(1, a0 * 1.4) : a0 * 0.55).toFixed(3) + ")";
    const L = buckets[b]; for (let m = 0; m < L.length; m += 2) ctx.fillRect(SX + L[m] * CELL, SY + L[m + 1] * CELL, CELL + 0.25, CELL + 0.25); }
  // the heart's return: a soft bloom behind it
  if (home > 0) { const g = ctx.createRadialGradient(SX + S / 2, SY + S * 0.47, 0, SX + S / 2, SY + S * 0.47, S * 0.5); g.addColorStop(0, "rgba(255,190,210," + (0.22 * glow).toFixed(3) + ")"); g.addColorStop(1, "rgba(255,190,210,0)"); ctx.fillStyle = g; ctx.fillRect(SX, SY, S, S); }
  ctx.restore();
  // fold counter: 11 small dots under the frame, one lights per fold
  ctx.globalCompositeOperation = "source-over";
  for (let s = 0; s < PER; s++) { const x = 540 + (s - (PER - 1) / 2) * 34, y = SY + S + 70; const on = t >= T[s][1] ? 1 : t >= T[s][0] ? u : 0;
    ctx.fillStyle = "rgba(240,226,204," + (0.16 + 0.0 * on).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(x, y, 4, 0, 6.2832); ctx.fill();
    if (on > 0) { const last = s === PER - 1; ctx.fillStyle = last ? "rgba(255,150,180," + on.toFixed(3) + ")" : "rgba(240,226,204," + (0.85 * on).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(x, y, last ? 6 : 4, 0, 6.2832); ctx.fill(); } }
}
` });

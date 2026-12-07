// Formula series #3 — the iterated prisoner's dilemma on a grid (spatial game, Nowak–May style).
// Every dot plays 10 rounds with each of its 8 neighbours, then copies the best-scoring neighbour.
// cream = always trusts, red = always betrays, blue = tit-for-tat (trusts first, then answers in kind).
// Payoffs per round T=5 > R=3 > P=1 > S=0. Betrayers eat the trusting first; tit-for-tat nearly dies out, then wins everything.
// At the end one betrayer appears inside the blue — and is turned in a single generation.
import { writeProject } from "../formula-common/common.mjs";
const DUR = 15;
writeProject(new URL(".", import.meta.url).pathname, { title: "Dilemma", DUR, script: `
const N = 14, CELL = 64, OX = 540 - N * CELL / 2 + CELL / 2, OY = 470 + CELL / 2;
const PAY = [[30, 0, 30], [50, 10, 14], [30, 9, 30]];
const COL = [[240, 226, 204], [255, 74, 90], [108, 199, 255]];
let s = 12345; const r2 = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const NB = [...Array(N * N)].map((_, i) => { const x = i % N, y = (i / N) | 0, o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) o.push(((y + dy + N) % N) * N + (x + dx + N) % N); return o; });
const G = [[...Array(N * N)].map(() => { const r = r2(); return r < 0.12 ? 1 : r < 0.2 ? 2 : 0; })], SRC = [null];
function step(g) { const sc = g.map((v, i) => NB[i].reduce((a, j) => a + PAY[v][g[j]], 0));
  const src = g.map((v, i) => { let b = i, bs = sc[i]; for (const j of NB[i]) if (sc[j] > bs) { bs = sc[j]; b = j; } return b; }); return [src.map((b) => g[b]), src]; }
for (let k = 0; k < 8; k++) { const [g, src] = step(G[k]); G.push(g); SRC.push(src); }
// the lone betrayer, then its fate
{ const g = G[G.length - 1].slice(); g[6 * N + 7] = 1; G.push(g); SRC.push(null); const [g2, src] = step(g); G.push(g2); SRC.push(src); }
// generation start times: still, then a slow-fast-slow rhythm; the intruder late
const TS = [0, 1.7, 2.7, 3.6, 4.5, 5.4, 6.3, 7.2, 8.1, 11.2, 12.6];
const TR = 0.55; // seconds a change takes
const col = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")";
const mix = (a, b, u) => a.map((v, i) => Math.round(v + (b[i] - v) * u));
function draw(ctx, t) {
  let k = 0; for (let g = 0; g < TS.length; g++) if (t >= TS[g]) k = g;
  const u = k > 0 ? sm(0, TR, t - TS[k]) : 1, show = sm(0.1, 0.9, t);
  const cur = G[k], prev = k > 0 ? G[k - 1] : G[0];
  ctx.globalCompositeOperation = "lighter";
  // conquest threads: a thin line from the neighbour that won the cell over
  if (k > 0 && SRC[k] && u < 1) for (let i = 0; i < N * N; i++) if (cur[i] !== prev[i]) { const j = SRC[k][i];
    const [x1, y1] = [OX + (j % N) * CELL, OY + ((j / N) | 0) * CELL], [x2, y2] = [OX + (i % N) * CELL, OY + ((i / N) | 0) * CELL];
    if (Math.abs(x1 - x2) > CELL * 1.5 || Math.abs(y1 - y2) > CELL * 1.5) continue;
    const a = Math.sin(u * Math.PI) * 0.55; ctx.strokeStyle = col(COL[cur[i]], a); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, Math.min(1, u * 1.6)), lerp(y1, y2, Math.min(1, u * 1.6))); ctx.stroke(); }
  for (let i = 0; i < N * N; i++) { const x = OX + (i % N) * CELL, y = OY + ((i / N) | 0) * CELL;
    const changed = cur[i] !== prev[i] && k > 0, uu = changed ? u : 1, c = changed ? mix(COL[prev[i]], COL[cur[i]], uu) : COL[cur[i]];
    const pop = changed ? Math.sin(uu * Math.PI) * 0.35 : 0, intruder = (k === 9 || k === 10) && i === 6 * N + 7;
    const breathe = 0.04 * Math.sin(t * 1.3 + i * 0.7);
    const r = (14 + breathe * 14) * (1 + pop) * show;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, col(c, 0.2 + (intruder && k === 9 ? 0.3 : 0))); g.addColorStop(1, col(c, 0)); ctx.fillStyle = g; ctx.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
    ctx.fillStyle = col(c, cur[i] === 0 && !changed ? 0.55 : 0.85); ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 6.2832); ctx.fill();
    if (intruder && k === 9) { const pu = (t - TS[9]) % 1.0; ctx.strokeStyle = col(COL[1], 0.6 * (1 - pu)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 14 + 40 * pu, 0, 6.2832); ctx.stroke(); } }
  // population bar under the grid: cream | red | blue, sliding as the world changes
  ctx.globalCompositeOperation = "source-over";
  const cnt = (g) => [0, 1, 2].map((v) => g.filter((x) => x === v).length);
  const c0 = cnt(prev), c1 = cnt(cur), fr = c0.map((v, i) => lerp(v, c1[i], u) / (N * N));
  const bx = 240, bw = 600, by = OY + N * CELL + 40; let x = bx;
  ctx.globalAlpha = show; for (let v = 0; v < 3; v++) { const w = bw * fr[v]; if (w > 0.5) { ctx.fillStyle = col(COL[v], 0.85); ctx.fillRect(x, by, Math.max(0, w - 2), 4); } x += w; } ctx.globalAlpha = 1;
}
` });

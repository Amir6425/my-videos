// Shared shell for the «formula» series: pure-black galaxy, a few tiny twinkling stars, one full-frame canvas.
// The page script must define draw(ctx, t) — it is called on every seek, after the background and before the vignette.
import fs from "node:fs";
import path from "node:path";
export const W = 1080, H = 1920;
export function writeProject(dir, { title, DUR, script }) {
  const html = `<!doctype html><html><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>${title}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
#root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
#c { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<canvas id="c" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1"></canvas>
</div>
<script>
const W = ${W}, H = ${H}, DUR = ${DUR};
const DPR = Math.max(1, window.devicePixelRatio || 1);
const cv = document.getElementById("c"); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
const ctx = cv.getContext("2d");
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
// --- background, painted once: black, a very faint galactic band, a few soft nebula glows
const bg = document.createElement("canvas"); bg.width = cv.width; bg.height = cv.height;
{ const g = bg.getContext("2d"); g.scale(DPR, DPR); g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  const blob = (x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(" + c + "," + a + ")"); gr.addColorStop(1, "rgba(" + c + ",0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  for (let k = 0; k <= 10; k++) { const u = k / 10; blob(lerp(-80, 1160, u), lerp(1500, 420, u) + Math.sin(u * 6) * 60, 260 + 90 * Math.sin(u * 9), k % 2 ? "70,60,140" : "40,70,130", 0.045); }
  blob(260, 1350, 380, "120,50,120", 0.04); blob(860, 520, 300, "50,80,160", 0.04);
  // the band's dust: very faint specks, static
  for (let k = 0; k < 900; k++) { const u = rnd(), x = lerp(-80, 1160, u) + (rnd() - 0.5) * 380, y = lerp(1500, 420, u) + (rnd() - 0.5) * 380; g.fillStyle = "rgba(200,205,255," + (0.03 + rnd() * 0.06) + ")"; g.fillRect(x, y, 1, 1); }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.7)"); g.fillStyle = v; g.fillRect(0, 0, W, H); }
// --- tiny twinkling stars: few, small, each with its own slow rhythm
const STARS = [...Array(64)].map(() => ({ x: rnd() * W, y: rnd() * H, r: 0.45 + rnd() * rnd() * 1.3, a: 0.35 + rnd() * 0.55, w: 0.6 + rnd() * 2.2, p: rnd() * 6.28, warm: rnd() < 0.25 }));
function stars(t) { for (const s of STARS) { const tw = 0.5 + 0.5 * Math.sin(t * s.w + s.p), a = s.a * (0.25 + 0.75 * tw * tw);
  ctx.fillStyle = (s.warm ? "rgba(255,226,200," : "rgba(225,232,255,") + a.toFixed(3) + ")"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
  if (s.r > 1.2 && tw > 0.85) { ctx.strokeStyle = "rgba(225,232,255," + (a * 0.35 * (tw - 0.85) / 0.15).toFixed(3) + ")"; ctx.lineWidth = 0.6; const L = s.r * 5; ctx.beginPath(); ctx.moveTo(s.x - L, s.y); ctx.lineTo(s.x + L, s.y); ctx.moveTo(s.x, s.y - L); ctx.lineTo(s.x, s.y + L); ctx.stroke(); } } }
${script}
function frame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.drawImage(bg, 0, 0);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); stars(t); ctx.save(); draw(ctx, t); ctx.restore(); }
window.__timelines = window.__timelines || {};
const st = { t: 0 }; const tl = gsap.timeline({ paused: true });
tl.to(st, { t: DUR, duration: DUR, ease: "none", onUpdate: () => frame(st.t) }, 0);
window.__timelines["main"] = tl; frame(0);
</script></body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
  const name = path.basename(dir);
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name, private: true, type: "module" }, null, 2));
  fs.copyFileSync(new URL("../song12-orbits/hyperframes.json", import.meta.url), path.join(dir, "hyperframes.json"));
}

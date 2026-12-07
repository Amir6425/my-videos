// «نشد», take 2 — two orbits in tilted planes. Seen from above both rings fall on the same ellipse and the two
// bodies keep landing on each other; when the camera turns, the rings come apart: they were never on the same orbit.
// (take 1: two skew curves. Seen from the front they cross again and again (every crossing glows, as if they touched);
// when the camera turns, it shows they were never in the same plane: r₁(t) = (t, a·sin t, +h), r₂(t) = (t, −a·sin t, −h),
// so |r₁ − r₂| = √(4a²sin²t + 4h²) ≥ 2h > 0 — they never meet.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 15.75;
const ME = "#6cc7ff", YOU = "#ff7a9c";
const CARDS = [
  [["نشد که از دلم"], 1.25, 3.05],
  [["جدا کنم تورو"], 3.15, 4.85],
  [["نشد، نشد گلم"], 4.95, 8.2],
  [["برو، برو، برو"], 8.35, 11.6],
];
const FA = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const stars = [...Array(60)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#e8d2c4" opacity="${0.1 + (i % 4) * 0.05}"/>`).join("");
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Skew</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0610; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.ly { position: absolute; left: 150px; right: 160px; top: 380px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 52px; line-height: 1.4; opacity: 0; }
.fx { font-family: "Times New Roman", serif; font-style: italic; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="1">
<svg class="L" viewBox="0 0 ${W} ${H}"><defs>
  <filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="gl2" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160b22"/><stop offset="0.55" stop-color="#0d0815"/><stop offset="1" stop-color="#060408"/></linearGradient>
  <radialGradient id="neb"><stop offset="0" stop-color="#5a2a5e" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="neb2"><stop offset="0" stop-color="#7a3a2a" stop-opacity="0.18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="kiss"><stop offset="0" stop-color="#fff2e0" stop-opacity="0.9"/><stop offset="1" stop-color="#ff9a7a" stop-opacity="0"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="540" cy="980" r="620" fill="url(#neb)"/><circle cx="880" cy="560" r="320" fill="url(#neb2)"/>${stars}
  <g id="planes"></g><g id="curves"></g><g id="kisses"></g>
  <circle id="hMe" r="11" fill="#e6f6ff" stroke="${ME}" stroke-width="4" filter="url(#gl2)"/><circle id="hYou" r="11" fill="#ffe2ea" stroke="${YOU}" stroke-width="4" filter="url(#gl2)"/>
  <text id="tMe" font-family="IRANSans" font-weight="900" font-size="40" fill="${ME}">من</text><text id="tYou" font-family="IRANSans" font-weight="900" font-size="40" fill="${YOU}">تو</text>
  <text id="dist" x="540" y="1268" class="fx" font-size="34" fill="#c9b8a4" text-anchor="middle" direction="ltr">d = 0.00 R</text>
  <text x="540" y="1330" class="fx" font-size="40" fill="#f0e2cc" text-anchor="middle" direction="ltr">r₂ = Rₓ(i) · r₁</text>
  <text id="fm" x="540" y="1388" class="fx" font-size="40" fill="#f0e2cc" text-anchor="middle" direction="ltr">d = 2R · |sin θ| · sin(i/2) &gt; 0</text>
  <text x="540" y="1430" font-family="IRANSans" font-weight="900" font-size="26" fill="#b08a76" text-anchor="middle">مدارهای مایل · هیچ‌وقت توی یک مدار نیستیم</text>
  <text x="540" y="1490" font-family="IRANSans" font-weight="900" font-size="24" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${CARDS.map(([ls], i) => { const c = i % 2 ? YOU : ME;
  return `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}55"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:4px">${FA("0" + (i + 1))} / ۰۴</span>${ls.join("<br>")}</div>`; }).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const CARDS = ${JSON.stringify(CARDS)};
const FA = (n) => String(n).replace(/\\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
// two rings of radius R about one centre, tilted ±i/2 about the x axis (the line where the planes cross)
const R0 = 300, CX = 540, CY = 900, F = 1800, W1 = 1.25;
const cam = { phi: 0, yaw: 0, inc: 0.95 };
const ring = (sgn, th) => { const a = sgn * cam.inc / 2; return [R0 * Math.cos(th), R0 * Math.sin(th) * Math.cos(a), R0 * Math.sin(th) * Math.sin(a)]; };
// the pink one chases the blue one; from above they land on each other exactly when they are farthest apart in depth
const thB = (t) => W1 * t, thP = (t) => W1 * t + 0.5 * Math.cos(W1 * t) * Math.min(1, t / 0.6);
function proj([x, y, z]) { // view from above (looking down z); pitch about x, then yaw about the screen's vertical
  const Y = y * Math.cos(cam.phi) - z * Math.sin(cam.phi), Z = y * Math.sin(cam.phi) + z * Math.cos(cam.phi);
  const X2 = x * Math.cos(cam.yaw) + Z * Math.sin(cam.yaw), Z2 = -x * Math.sin(cam.yaw) + Z * Math.cos(cam.yaw);
  const s = F / (F + Z2 * Math.min(1, cam.phi / 0.9)); return [CX + X2 * s, CY - Y * s, Z2]; } // flat (orthographic) from above, depth only once turned
const $ = (id) => document.getElementById(id); const st = { t: 0 };
const P = (p) => p[0].toFixed(1) + "," + p[1].toFixed(1);
function draw() { const t = Math.max(0.02, st.t), reveal = Math.min(1, cam.phi / 0.9);
  // the planes (discs), visible once the camera turns
  let pl = ""; for (const [sg, c] of [[1, "${ME}"], [-1, "${YOU}"]]) { let d = ""; for (let k = 0; k <= 72; k++) d += (k ? "L" : "M") + P(proj(ring(sg, k / 72 * 2 * Math.PI).map((v) => v * 1.18)));
    pl += '<path d="' + d + 'Z" fill="' + c + '" fill-opacity="' + (0.07 * reveal) + '" stroke="' + c + '" stroke-opacity="' + (0.3 * reveal) + '" stroke-width="1.5" stroke-dasharray="6 10"/>'; }
  const nl = [proj([-R0 * 1.3, 0, 0]), proj([R0 * 1.3, 0, 0])]; pl += '<path d="M' + P(nl[0]) + "L" + P(nl[1]) + '" stroke="#e8d2c4" stroke-opacity="' + (0.35 * reveal) + '" stroke-width="2" stroke-dasharray="4 8"/>';
  $("planes").innerHTML = pl;
  // the rings (faint) and a bright comet tail behind each body
  const ringPath = (sg) => { let d = ""; for (let k = 0; k <= 120; k++) d += (k ? "L" : "M") + P(proj(ring(sg, k / 120 * 2 * Math.PI))); return d + "Z"; };
  const tail = (sg, fth) => { let d = ""; for (let k = 0; k <= 40; k++) { const tt = t - 1.3 + k / 40 * 1.3; d += (k ? "L" : "M") + P(proj(ring(sg, fth(Math.max(0, tt))))); } return d; };
  const pB = proj(ring(1, thB(t))), pP = proj(ring(-1, thP(t)));
  const LB = '<path d="' + ringPath(1) + '" fill="none" stroke="${ME}" stroke-opacity="0.35" stroke-width="3"/><path d="' + tail(1, thB) + '" fill="none" stroke="${ME}" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>';
  const LP = '<path d="' + ringPath(-1) + '" fill="none" stroke="${YOU}" stroke-opacity="0.35" stroke-width="3"/><path d="' + tail(-1, thP) + '" fill="none" stroke="${YOU}" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>';
  // the dashed gap between them (their true distance), and a glow when they seem to touch
  const gap = Math.hypot(pB[0] - pP[0], pB[1] - pP[1]); let link = '<path d="M' + P(pB) + "L" + P(pP) + '" stroke="#f4e6dc" stroke-opacity="' + (0.6 * reveal) + '" stroke-width="2" stroke-dasharray="5 7"/>';
  const touch = Math.max(0, 1 - gap / 40) * (1 - reveal); if (touch > 0) link += '<circle cx="' + pB[0].toFixed(1) + '" cy="' + pB[1].toFixed(1) + '" r="' + (30 + 40 * touch) + '" fill="url(#kiss)" opacity="' + touch + '"/>';
  $("curves").innerHTML = (pB[2] > pP[2] ? LB + LP : LP + LB) + link; $("kisses").innerHTML = "";
  $("hMe").setAttribute("cx", pB[0]); $("hMe").setAttribute("cy", pB[1]); $("hYou").setAttribute("cx", pP[0]); $("hYou").setAttribute("cy", pP[1]);
  const up = pB[1] < pP[1]; $("tMe").setAttribute("x", pB[0] + 22); $("tMe").setAttribute("y", pB[1] + (up ? -14 : 42)); $("tYou").setAttribute("x", pP[0] + 22); $("tYou").setAttribute("y", pP[1] + (up ? 42 : -14));
  const b = ring(1, thB(t)), q = ring(-1, thP(t)); $("dist").textContent = "d = " + (Math.hypot(b[0] - q[0], b[1] - q[1], b[2] - q[2]) / R0).toFixed(2) + " R";
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
// the turn, at «جدا کنم تورو»: from straight above to the side — two rings, two planes
tl.to(cam, { phi: 1.15, yaw: 0.45, duration: 1.8, ease: "power2.inOut", onUpdate: draw }, 3.15);
tl.to(cam, { yaw: -0.35, phi: 1.0, duration: 5.5, ease: "sine.inOut", onUpdate: draw }, 5.2);
// «برو، برو، برو»: the planes tilt further apart
tl.to(cam, { inc: 1.6, yaw: 0.3, phi: 1.2, duration: 5.0, ease: "sine.inOut", onUpdate: draw }, 10.7);
tl.to("#fm", { attr: { fill: "${YOU}" }, duration: 0.5 }, 4.2);
CARDS.forEach(([, a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.3 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.2 }, b - 0.2); });
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

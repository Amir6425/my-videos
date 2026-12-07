// «نشد» — two skew curves. Seen from the front they cross again and again (every crossing glows, as if they touched);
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
  <text id="dist" x="540" y="1268" class="fx" font-size="34" fill="#c9b8a4" text-anchor="middle" direction="ltr">d = 0.0 h</text>
  <text x="540" y="1330" class="fx" font-size="36" fill="#f0e2cc" text-anchor="middle" direction="ltr">r₁(t) = (t, a sin t, +h)   r₂(t) = (t, −a sin t, −h)</text>
  <text id="fm" x="540" y="1388" class="fx" font-size="44" fill="#f0e2cc" text-anchor="middle" direction="ltr">|r₁ − r₂| ≥ 2h &gt; 0</text>
  <text x="540" y="1430" font-family="IRANSans" font-weight="900" font-size="26" fill="#b08a76" text-anchor="middle">خم‌های متنافر · هیچ‌وقت به هم نمی‌رسند</text>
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
// world: x along the curves (px), y up/down, z depth. a = 120, h = 70; speed 150 px/s; one crossing about every second
const V = 150, A = 120, HH = 70, K = Math.PI / 150, CY = 930, HEADX = 720, F = 1400;
const amp = (x) => A * (0.85 + 0.15 * Math.sin(x / 400));
const P1 = (x) => [x, amp(x) * Math.sin(K * x), HH], P2 = (x) => [x, -amp(x) * Math.sin(K * x), -HH];
const cam = { phi: 0, yaw: 0, zoom: 1 };
function proj([x, y, z], xc) { // turn the world about the x axis (phi) then about the vertical axis (yaw), perspective
  let X = x - xc, Y = y * Math.cos(cam.phi) - z * Math.sin(cam.phi), Z = y * Math.sin(cam.phi) + z * Math.cos(cam.phi);
  const X2 = X * Math.cos(cam.yaw) + Z * Math.sin(cam.yaw), Z2 = -X * Math.sin(cam.yaw) + Z * Math.cos(cam.yaw);
  const s = F / (F + Z2) * cam.zoom; return [HEADX + X2 * s, CY - Y * s, Z2]; }
const $ = (id) => document.getElementById(id); const st = { t: 0 };
const pathOf = (fn, x0, x1, xc) => { let d = ""; for (let x = x0; x <= x1; x += 4) { const p = proj(fn(x), xc); d += (d ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); } return d; };
function draw() { const t = Math.max(0.02, st.t), xh = 40 + t * V, xc = xh, x0 = Math.max(0, xh - 900);
  // the two planes (z = ±h), shown once the camera turns
  const pa = Math.max(0, Math.min(1, (cam.phi - 0.15) / 0.6)); let pl = "";
  if (pa > 0) for (const [z, c] of [[HH, "${ME}"], [-HH, "${YOU}"]]) { const q = [[x0, -170, z], [xh + 60, -170, z], [xh + 60, 170, z], [x0, 170, z]].map((p) => proj(p, xc));
    pl += '<path d="M' + q.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + 'Z" fill="' + c + '" fill-opacity="' + (0.06 * pa) + '" stroke="' + c + '" stroke-opacity="' + (0.35 * pa) + '" stroke-width="1.5" stroke-dasharray="6 10"/>'; }
  $("planes").innerHTML = pl;
  const d1 = pathOf(P1, x0, xh, xc), d2 = pathOf(P2, x0, xh, xc), z1 = proj(P1(xh), xc)[2], z2 = proj(P2(xh), xc)[2];
  const L1 = '<path d="' + d1 + '" fill="none" stroke="${ME}" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>', L2 = '<path d="' + d2 + '" fill="none" stroke="${YOU}" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>';
  $("curves").innerHTML = z1 > z2 ? L1 + L2 : L2 + L1;
  // every crossing in the front view glows, as if they touched
  let ks = ""; const n0 = Math.ceil(x0 * K / Math.PI), n1 = Math.floor(xh * K / Math.PI);
  for (let n = Math.max(1, n0); n <= n1; n++) { const xx = n * Math.PI / K, age = (xh - xx) / V, a = Math.max(0, 1 - age / 0.9) * (1 - pa);
    if (a <= 0.01) continue; const p = proj([xx, 0, 0], xc); ks += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (26 + 50 * (1 - a)) + '" fill="url(#kiss)" opacity="' + a + '"/>'; }
  $("kisses").innerHTML = ks;
  const h1 = proj(P1(xh), xc), h2 = proj(P2(xh), xc);
  $("hMe").setAttribute("cx", h1[0]); $("hMe").setAttribute("cy", h1[1]); $("hYou").setAttribute("cx", h2[0]); $("hYou").setAttribute("cy", h2[1]);
  const up = h1[1] < h2[1]; $("tMe").setAttribute("x", h1[0] + 22); $("tMe").setAttribute("y", h1[1] + (up ? -12 : 40)); $("tYou").setAttribute("x", h2[0] + 22); $("tYou").setAttribute("y", h2[1] + (up ? 40 : -12));
  // the true distance (in units of h): it never gets to zero
  const dd = Math.hypot(2 * amp(xh) * Math.sin(K * xh), 2 * HH) / HH; $("dist").textContent = "d = " + dd.toFixed(1) + " h";
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
// the turn: from the flat front view to above and to the side — they were never in the same plane
tl.to(cam, { phi: 0.9, yaw: 0.34, zoom: 0.95, duration: 1.8, ease: "power2.inOut", onUpdate: draw }, 3.15);
// then the camera keeps drifting round them, slowly, so the two planes stay readable
tl.to(cam, { yaw: -0.3, phi: 0.75, duration: 5.5, ease: "sine.inOut", onUpdate: draw }, 5.2); tl.to(cam, { yaw: 0.25, phi: 0.95, duration: 5.0, ease: "sine.inOut", onUpdate: draw }, 10.7);
tl.to("#fm", { attr: { fill: "${YOU}" }, duration: 0.5 }, 4.2);
CARDS.forEach(([, a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.3 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.2 }, b - 0.2); });
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

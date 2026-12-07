// «نشد», take 3 — one half-circle. «من» (blue) and «تو» (pink) slide along it like a pendulum:
// they swing back to each other again and again, almost touch at the top, then fall apart to the two ends.
// On «برو، برو، برو» the returns get shorter, and they end apart.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 15.75;
const ME = "#6cc7ff", YOU = "#ff7a9c";
const CARDS = [
  [["نشد که از دلم"], 1.25, 3.05],
  [["جدا کنم تورو"], 3.15, 4.85],
  [["نشد، نشد گلم"], 4.95, 8.2],
  [["برو، برو، برو"], 8.35, 11.6],
];
// separation over time: 1 = at the two ends, 0 = touching at the top (they never quite reach 0)
const KEYS = [[0, 1], [1.95, 0.03], [3.15, 0.05], [4.55, 1], [5.75, 0.03], [7.0, 0.95], [8.05, 0.03], [8.35, 0.05], [9.15, 0.9], [9.75, 0.16], [10.35, 0.92], [10.85, 0.3], [11.6, 1], [DUR, 1]];
const FA = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const stars = [...Array(60)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#e8d2c4" opacity="${0.1 + (i % 4) * 0.05}"/>`).join("");
const CX = 540, CY = 1180, R = 350;
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Arc</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0610; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.ly { position: absolute; left: 150px; right: 160px; top: 400px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 52px; line-height: 1.4; opacity: 0; }</style></head><body>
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
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="540" cy="1000" r="620" fill="url(#neb)"/><circle cx="880" cy="560" r="320" fill="url(#neb2)"/>${stars}
  <path d="M${CX - R},${CY} A${R},${R} 0 0 1 ${CX + R},${CY}" fill="none" stroke="#e8d2c4" stroke-opacity="0.16" stroke-width="3"/>
  <path d="M${CX - R - 40},${CY} L${CX + R + 40},${CY}" stroke="#e8d2c4" stroke-opacity="0.14" stroke-width="2" stroke-dasharray="4 10"/>
  <circle cx="${CX - R}" cy="${CY}" r="5" fill="${YOU}" opacity="0.5"/><circle cx="${CX + R}" cy="${CY}" r="5" fill="${ME}" opacity="0.5"/>
  <circle cx="${CX}" cy="${CY - R}" r="4" fill="#e8d2c4" opacity="0.35"/>
  <g id="tails"></g><g id="glow"></g>
  <circle id="hMe" r="12" fill="#e6f6ff" stroke="${ME}" stroke-width="4" filter="url(#gl2)"/><circle id="hYou" r="12" fill="#ffe2ea" stroke="${YOU}" stroke-width="4" filter="url(#gl2)"/>
  <text id="tMe" font-family="IRANSans" font-weight="900" font-size="40" fill="${ME}" text-anchor="middle">من</text><text id="tYou" font-family="IRANSans" font-weight="900" font-size="40" fill="${YOU}" text-anchor="middle">تو</text>
  <text x="540" y="1440" font-family="IRANSans" font-weight="900" font-size="24" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${CARDS.map(([ls], i) => { const c = i % 2 ? YOU : ME;
  return `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}55"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:4px">${FA("0" + (i + 1))} / ۰۴</span>${ls.join("<br>")}</div>`; }).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const KEYS = ${JSON.stringify(KEYS)};
const CX = ${CX}, CY = ${CY}, R = ${R}, HALF = Math.PI / 2 - 0.05;
const ease = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
function sep(t) { if (t <= KEYS[0][0]) return KEYS[0][1]; for (let k = 1; k < KEYS.length; k++) if (t <= KEYS[k][0]) { const [a, va] = KEYS[k - 1], [b, vb] = KEYS[k]; return va + (vb - va) * ease((t - a) / (b - a)); } return KEYS[KEYS.length - 1][1]; }
// «من» on the right half, «تو» on the left; angle measured from the right end, up over the top
const pos = (side, s) => { const th = Math.PI / 2 - side * (0.035 + s * HALF); return [CX + R * Math.cos(th), CY - R * Math.sin(th)]; };
const $ = (id) => document.getElementById(id); const st = { t: 0 };
const P = (p) => p[0].toFixed(1) + "," + p[1].toFixed(1);
function draw() { const t = st.t, s = sep(t);
  let tails = "";
  for (const [side, c] of [[1, "${ME}"], [-1, "${YOU}"]]) for (let k = 0; k < 10; k++) { const t0 = t - 0.5 + k * 0.05, t1 = t0 + 0.05; if (t1 <= 0) continue;
    let d = ""; for (let m = 0; m <= 4; m++) d += (m ? "L" : "M") + P(pos(side, sep(Math.max(0, t0 + m * 0.0125))));
    const u = (k + 1) / 10; tails += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-opacity="' + (0.9 * u * u).toFixed(3) + '" stroke-width="' + (2 + 5 * u).toFixed(1) + '" stroke-linecap="round" filter="url(#gl)"/>'; }
  $("tails").innerHTML = tails;
  const a = pos(1, s), b = pos(-1, s), near = Math.max(0, 1 - s / 0.18);
  $("glow").innerHTML = near > 0 ? '<circle cx="${CX}" cy="' + ((a[1] + b[1]) / 2).toFixed(1) + '" r="' + (30 + 50 * near).toFixed(1) + '" fill="url(#kiss)" opacity="' + near.toFixed(3) + '"/>' : "";
  $("hMe").setAttribute("cx", a[0]); $("hMe").setAttribute("cy", a[1]); $("hYou").setAttribute("cx", b[0]); $("hYou").setAttribute("cy", b[1]);
  // labels sit just outside the arc, along the radius
  for (const [id, p] of [["tMe", a], ["tYou", b]]) { const dx = p[0] - CX, dy = p[1] - CY, L = Math.hypot(dx, dy); $(id).setAttribute("x", (CX + dx / L * (R + 58)).toFixed(1)); $(id).setAttribute("y", (CY + dy / L * (R + 58) + 14).toFixed(1)); }
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
CARDS_PLACEHOLDER
window.__timelines["main"] = tl; draw();
</script></body></html>`.replace("CARDS_PLACEHOLDER", `const CARDS = ${JSON.stringify(CARDS)};
CARDS.forEach(([, a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.3 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.2 }, b - 0.2); });`);
fs.writeFileSync("index.html", html); console.log("ok");

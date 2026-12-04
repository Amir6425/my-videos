// «بمون» — the two-body problem as a love song: two bodies held in orbit by each other's pull. Memories pile up as loops;
// then one reaches escape velocity and leaves, dragging the other a little way after it; the one left behind falls in.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 22.44, FPS = 60, CX = 540, CY = 840;
const CY_ = "#ffc96b", PK = "#ff7a9c", RD = "#ff5a3c"; // me: warm gold · you: rose · the end: ember
const LINES = [
  ["پای این همه خاطره", "با دل خون", 0.3, 4.5, CY_, "خاطره"],
  ["اگه میشه بمون", "", 4.6, 6.9, CY_, "بمون"],
  ["بری جونمو می‌بری", "پشت سرت", 7.0, 11.1, PK, "سرعت فرار"],
  ["نرو", "جونِ دوتامون", 11.2, 13.7, PK, "نرو"],
  ["از خیال تو دل کندن", "", 13.8, 16.9, RD, ""],
  ["از تصورشم", "می‌میرم من", 17.0, 22.4, RD, "تنها"],
];
// trajectories, one sample per frame, around the centre of mass (deterministic)
const N = Math.round(DUR * FPS), P = [], Q = [];
for (let f = 0; f <= N; f++) {
  const t = f / FPS; let p, q;
  if (t < 7.0) { // a precessing ellipse: the loops of "so many memories"; settles into a near circle for «بمون»
    const k = Math.min(1, Math.max(0, (t - 3.6) / 2.4)), e = 0.55 * (1 - k) + 0.04 * k, th = t * 2.25, r = 270 * (1 - e * e) / (1 + e * Math.cos(0.82 * th));
    p = [Math.cos(th) * r, Math.sin(th) * r]; q = [-p[0] * 0.9, -p[1] * 0.9];
  } else if (t < 13.8) { // escape: the pink one spirals out and away; the cyan one is pulled along behind it
    const u = t - 7.0, th = 7.0 * 2.25 + u * (2.25 - 0.22 * u), r = 270 * Math.exp(0.42 * u * u * 0.18);
    const r0 = 270 * 0.96; p = [Math.cos(th) * Math.min(r, 4000), Math.sin(th) * Math.min(r, 4000)];
    const pull = Math.min(1, u / 3.5), qr = r0 * 0.9 * (1 - 0.35 * pull);
    q = [-Math.cos(th) * qr + p[0] * 0.18 * pull, -Math.sin(th) * qr + p[1] * 0.18 * pull];
  } else { // alone: the cyan one loses its orbit and falls inward
    const u = t - 13.8, th0 = 7.0 * 2.25 + 6.8 * (2.25 - 0.22 * 6.8); const prev = Q[Q.length - 1];
    const ang = Math.atan2(prev[1], prev[0]) + 0.05 * (1 + u * 0.35), rr = Math.max(0, Math.hypot(prev[0], prev[1]) * (u < 5.6 ? 0.9935 : 0.9));
    p = [9999, 9999]; q = [Math.cos(ang) * rr, Math.sin(ang) * rr];
  }
  P.push(p.map((v) => +v.toFixed(1))); Q.push(q.map((v) => +v.toFixed(1)));
}
const stars = [...Array(70)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#e8d2c4" opacity="${0.12 + (i % 4) * 0.06}"/>`).join("");
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Bemoon</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0610; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.ly { position: absolute; left: 80px; right: 90px; top: 200px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 50px; line-height: 1.5; opacity: 0; }
.fx { font-family: "Times New Roman", serif; font-style: italic; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="1">
<svg class="L" viewBox="0 0 ${W} ${H}"><defs>
  <filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="gl2" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160b22"/><stop offset="0.55" stop-color="#0d0815"/><stop offset="1" stop-color="#060408"/></linearGradient>
  <radialGradient id="neb"><stop offset="0" stop-color="#5a2a5e" stop-opacity="0.35"/><stop offset="0.6" stop-color="#2a1236" stop-opacity="0.15"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="neb2"><stop offset="0" stop-color="#7a3a2a" stop-opacity="0.18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="${CX}" cy="${CY}" r="620" fill="url(#neb)"/><circle cx="880" cy="380" r="300" fill="url(#neb2)"/>${stars}
  <g opacity="0.5">${[90, 180, 270, 360, 450].map((r) => `<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="#3a2440" stroke-width="1.5" stroke-dasharray="${r % 180 ? "3 9" : "none"}"/>`).join("")}${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M ${CX + Math.cos(a) * 60},${CY + Math.sin(a) * 60} L ${CX + Math.cos(a) * 470},${CY + Math.sin(a) * 470}" stroke="#2a1a30" stroke-width="1"/>`; }).join("")}</g>
  <path d="M ${CX - 470},${CY} L ${CX + 470},${CY} M ${CX},${CY - 470} L ${CX},${CY + 470}" stroke="#4a2e50" stroke-width="1.5"/>
  <text x="${CX + 440}" y="${CY - 14}" font-family="IRANSans" font-weight="900" font-size="26" fill="#7a5a80" text-anchor="end">x</text><text x="${CX + 14}" y="${CY - 440}" font-family="IRANSans" font-weight="900" font-size="26" fill="#7a5a80">y</text>
  <g id="cm"><circle cx="${CX}" cy="${CY}" r="7" fill="none" stroke="#b08a9a" stroke-width="2"/><path d="M ${CX - 12},${CY} L ${CX + 12},${CY} M ${CX},${CY - 12} L ${CX},${CY + 12}" stroke="#b08a9a" stroke-width="2"/>
    <text x="${CX + 18}" y="${CY + 40}" font-family="IRANSans" font-weight="900" font-size="24" fill="#8a6a86">مرکز جرم</text></g>
  <clipPath id="ch"><rect x="0" y="0" width="${W}" height="1360"/></clipPath><g clip-path="url(#ch)"><g transform="translate(${CX},${CY})">
    <path id="trQ" d="" fill="none" stroke="${CY_}" stroke-width="3" filter="url(#gl)" opacity="0.9"/>
    <path id="trP" d="" fill="none" stroke="${PK}" stroke-width="3" filter="url(#gl)" opacity="0.9"/>
    <line id="bond" x1="0" y1="0" x2="0" y2="0" stroke="#d8e6ff" stroke-width="2" stroke-dasharray="6 10" opacity="0.35"/>
    <g id="sp">${[...Array(28)].map((_, i) => `<circle class="pt" cx="0" cy="0" r="${2 + (i % 3)}" fill="${i % 2 ? PK : CY_}" opacity="0"/>`).join("")}</g>
    <circle id="dP" r="13" fill="#ffd0e6" stroke="${PK}" stroke-width="5" filter="url(#gl2)"/>
    <circle id="dQ" r="13" fill="#d0fff8" stroke="${CY_}" stroke-width="5" filter="url(#gl2)"/>
    <text id="lab" x="0" y="0" font-family="IRANSans" font-weight="900" font-size="38" fill="${CY_}" text-anchor="middle" direction="rtl" opacity="0"></text>
    <text id="nmQ" font-family="IRANSans" font-weight="900" font-size="28" fill="${CY_}" text-anchor="middle">من</text><text id="nmP" font-family="IRANSans" font-weight="900" font-size="28" fill="${PK}" text-anchor="middle">تو</text>
    <circle id="flash" r="10" fill="#ffd9a8" opacity="0" filter="url(#gl2)"/>
  </g></g>
  <g transform="translate(${CX},1440)"><path d="M -400,-50 L 400,-50" stroke="#ffc96b" stroke-width="1.5" opacity="0.35"/><circle cx="0" cy="-50" r="4" fill="#ffc96b" opacity="0.7"/>
    <text x="400" y="-10" font-family="IRANSans" font-weight="900" font-size="26" fill="#c99a6a" text-anchor="end">مسئله‌ی دوجسمی · گرانش</text>
    <text id="f1" x="-400" y="62" class="fx" font-size="50" fill="#f0e2cc" text-anchor="start">F = G m₁m₂ / r²</text>
    <text id="f2" x="-400" y="128" class="fx" font-size="42" fill="#8a7464" text-anchor="start">v<tspan font-size="30" dy="10">esc</tspan><tspan dy="-10"> = √(2GM / r)</tspan></text></g>
  <text x="${CX}" y="1790" font-family="IRANSans" font-weight="900" font-size="30" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${LINES.map(([a, b, , , c], i) => `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}66"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:6px">${"۰" + "۱۲۳۴۵۶"[i]} / ۰۶</span>${a}${b ? `<br><span style="font-size:44px;color:#f4e6dc">${b}</span>` : ""}</div>`).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const P = ${JSON.stringify(P)}, Q = ${JSON.stringify(Q)}, FPS = ${FPS}, LINES = ${JSON.stringify(LINES)};
const $ = (id) => document.getElementById(id);
const dP = $("dP"), dQ = $("dQ"), trP = $("trP"), trQ = $("trQ"), bond = $("bond"), lab = $("lab"), nmP = $("nmP"), nmQ = $("nmQ");
const path = (A, a, b) => { let d = ""; for (let i = Math.max(0, a); i <= b; i++) { const p = A[i]; if (Math.abs(p[0]) > 2000) break; d += (d ? "L" : "M") + p[0] + "," + p[1]; } return d; };
const st = { t: 0 };
function draw() {
  const f = Math.min(P.length - 1, Math.round(st.t * FPS)), t = st.t, p = P[f], q = Q[f];
  dP.setAttribute("cx", p[0]); dP.setAttribute("cy", p[1]); dQ.setAttribute("cx", q[0]); dQ.setAttribute("cy", q[1]);
  nmP.setAttribute("x", p[0]); nmP.setAttribute("y", p[1] - 30); nmQ.setAttribute("x", q[0]); nmQ.setAttribute("y", q[1] - 30);
  const keep = t < 7 ? f : Math.round(7 * FPS);
  trP.setAttribute("d", path(P, t < 7 ? 0 : 0, f)); trQ.setAttribute("d", path(Q, 0, f));
  bond.setAttribute("x1", q[0]); bond.setAttribute("y1", q[1]); bond.setAttribute("x2", Math.abs(p[0]) > 2000 ? q[0] : p[0]); bond.setAttribute("y2", Math.abs(p[1]) > 2000 ? q[1] : p[1]);
  bond.setAttribute("opacity", t < 7 ? 0.35 : Math.max(0, 0.35 - (t - 7) * 0.12));
  const red = t > 13.8 ? Math.min(1, (t - 13.8) / 3) : 0;
  trQ.setAttribute("stroke", red ? "rgb(" + 255 + "," + Math.round(201 - (201 - 90) * red) + "," + Math.round(107 - (107 - 60) * red) + ")" : "${CY_}");
  dQ.setAttribute("stroke", trQ.getAttribute("stroke"));
  trP.setAttribute("opacity", t < 13.8 ? 0.9 : Math.max(0.12, 0.9 - (t - 13.8) * 0.25));
  trQ.setAttribute("opacity", t < 19.6 ? 0.9 : Math.max(0.08, 0.9 - (t - 19.6) * 0.45));
  dQ.setAttribute("opacity", t < 19.4 ? 1 : 0); nmQ.setAttribute("opacity", t < 19.4 ? 1 : 0); nmQ.setAttribute("fill", trQ.getAttribute("stroke"));
  // the label sits beside the moving pair
  let li = -1; LINES.forEach((L, i) => { if (t >= L[2] && t < L[3]) li = i; });
  if (li >= 0 && LINES[li][5]) { const L = LINES[li], anchor = li === 2 || li === 3 ? p : q, ok = Math.abs(anchor[0]) < 600 && Math.abs(anchor[1]) < 600;
    lab.textContent = L[5]; lab.setAttribute("fill", L[4]); lab.setAttribute("x", ok ? (anchor[0] > 150 ? anchor[0] - 110 : anchor[0] + 70) : 0); lab.setAttribute("y", ok ? anchor[1] + 60 : -380);
    lab.setAttribute("opacity", Math.min(1, (t - L[2]) * 3, (L[3] - t) * 3)); } else lab.setAttribute("opacity", 0);
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
LINES.forEach(([, , a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.3 }, b - 0.3); });
// escape velocity: the second formula lights up as the pink one breaks free
tl.to("#f1", { attr: { fill: "#6e6650" }, duration: 0.4 }, 7.2); tl.to("#f2", { attr: { fill: "${PK}" }, duration: 0.4 }, 7.2); tl.to("#f2", { attr: { fill: "${RD}" }, duration: 0.6 }, 13.8);
// sparks where the bond snaps
(function () { const f = Math.round(9.4 * FPS), p = P[f], q = Q[f], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
  document.querySelectorAll(".pt").forEach((c, i) => { const a = i * 2.4, r = 60 + (i * 37) % 140;
    tl.fromTo(c, { attr: { cx: mx, cy: my }, opacity: 0.95 }, { attr: { cx: mx + Math.cos(a) * r, cy: my + Math.sin(a) * r }, opacity: 0, duration: 1.4, ease: "power2.out" }, 9.4 + (i % 5) * 0.03); }); })();
// collapse into the centre: a flash, then everything dims
tl.fromTo("#flash", { attr: { r: 10 }, opacity: 0 }, { attr: { r: 110 }, opacity: 0.55, duration: 0.25, ease: "power2.out" }, 19.4); tl.to("#flash", { opacity: 0, attr: { r: 260 }, duration: 1.2 }, 19.65);
tl.to("#cm", { opacity: 0.15, duration: 1.5 }, 19.6);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok", N);

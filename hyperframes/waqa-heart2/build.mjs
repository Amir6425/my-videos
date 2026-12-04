// «بمون» — the parametric heart x = 16 sin³t, y = 13 cos t − 5 cos 2t − 2 cos 3t − cos 4t; it is traced, beats, then
// halfway through the song it lets go: it comes apart at the bottom, the halves straighten into two lines that drift apart, then flatten.
// (was: y = x^(2/3) …): as k grows the line trembles into a heart;
// halfway through the song it lets go — the amplitude falls, the two halves drift apart, and it ends as a flat line.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 22.44, CX = 540, CY = 840, SC = 17;
const CY_ = "#4fe3d6", PK = "#ff5fa8", RD = "#ff4a5a";
const LINES = [
  ["پای این همه خاطره", "با دل خون", 0.3, 4.5, CY_],
  ["اگه میشه بمون", "", 4.6, 6.9, PK],
  ["بری جونمو می‌بری", "پشت سرت", 7.0, 11.1, PK],
  ["نرو", "جونِ دوتامون", 11.2, 13.7, PK],
  ["از خیال دل کندن", "", 13.8, 16.9, RD],
  ["از تصورشم", "می‌میرم من", 17.0, 22.4, RD],
];
const stars = [...Array(70)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#9fb4d8" opacity="${0.12 + (i % 4) * 0.06}"/>`).join("");
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Heart Curve</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #060a14; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.ly { position: absolute; left: 60px; right: 60px; top: 230px; text-align: center; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 66px; line-height: 1.45; opacity: 0; }
.fx { font-family: "Times New Roman", serif; font-style: italic; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="1">
<svg class="L" viewBox="0 0 ${W} ${H}"><defs>
  <filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="gl2" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="#060a14"/>${stars}
  <g opacity="0.22">${[...Array(13)].map((_, i) => `<path d="M ${CX - 480 + i * 80},${CY - 520} L ${CX - 480 + i * 80},${CY + 440} M ${CX - 480},${CY - 520 + i * 80} L ${CX + 480},${CY - 520 + i * 80}" stroke="#1e3050" stroke-width="1"/>`).join("")}</g>
  <path d="M ${CX - 480},${CY} L ${CX + 480},${CY} M ${CX},${CY - 520} L ${CX},${CY + 440}" stroke="#2a4266" stroke-width="2"/>
  <text x="${CX + 460}" y="${CY - 14}" class="fx" font-size="30" fill="#4a6690" text-anchor="end">x</text><text x="${CX + 14}" y="${CY - 500}" class="fx" font-size="30" fill="#4a6690">y</text>
  <path id="ghost" d="" fill="${PK}" fill-opacity="0.08" stroke="${PK}" stroke-width="5" opacity="0" filter="url(#gl)"/>
  <path id="hL" d="" fill="none" stroke="${CY_}" stroke-width="6" filter="url(#gl)"/><path id="hR" d="" fill="none" stroke="${CY_}" stroke-width="6" filter="url(#gl)"/>
  <circle id="dot" r="11" fill="#fff" stroke="${CY_}" stroke-width="4" filter="url(#gl2)"/>
  <text id="kv" x="${CX + 300}" y="${CY - 430}" class="fx" font-size="40" fill="${CY_}" text-anchor="middle">t = 0.00</text>
  <text id="lab" x="${CX}" y="${CY + 380}" font-family="IRANSans" font-weight="900" font-size="36" fill="${PK}" text-anchor="middle" opacity="0">ولش کرد</text>
  <g transform="translate(${CX},1470)"><rect x="-470" y="-70" width="940" height="210" rx="18" fill="#0b1222" stroke="#1e3050" stroke-width="2"/>
    <text x="0" y="-24" font-family="IRANSans" font-weight="900" font-size="30" fill="#c8b07a" text-anchor="middle">منحنی قلب پارامتری</text>
    <text x="0" y="40" class="fx" font-size="42" fill="#e8dcc0" text-anchor="middle">x(t) = 16 sin³(<tspan id="kk">t</tspan>)</text>
    <text x="0" y="100" class="fx" font-size="38" fill="#e8dcc0" text-anchor="middle">y(t) = 13cos t − 5cos 2t − 2cos 3t − cos 4t</text></g>
  <g transform="translate(${CX},1790)" opacity="0.6"><path d="M -22,24 L 0,-26 L 22,24 M -12,4 L 12,4" stroke="#d0d8e8" stroke-width="3" fill="none"/><circle cx="0" cy="-38" r="3" fill="#d0d8e8"/></g>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${LINES.map(([a, b, , , c], i) => `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}88">${a}${b ? `<br><span style="font-size:58px">${b}</span>` : ""}</div>`).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const $ = (id) => document.getElementById(id), CX = ${CX}, CY = ${CY}, SC = ${SC}, R3 = Math.sqrt(3);
const S = { draw: 0, beat: 0, m: 0, sep: 0, flat: 0, gone: 0 }, LINES = ${JSON.stringify(LINES)};
const lerp = (a, b, u) => a + (b - a) * u, col = (u, c1, c2) => "rgb(" + [0, 1, 2].map((j) => Math.round(lerp(c1[j], c2[j], u))).join(",") + ")";
const CYAN = [79, 227, 214], PINK = [255, 95, 168], RED = [255, 74, 90];
const HX = (t) => 16 * Math.pow(Math.sin(t), 3), HY = (t) => 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
// a point of one half (side +1: t from 0 at the top notch to π at the bottom tip; side −1 mirrored), morphed toward a straight line
function pt(side, u) {
  const t = u * Math.PI, sc = SC * (1 + 0.05 * S.beat);
  let x = side * HX(t), y = HY(t);
  const lx = side * 9, ly = lerp(5, -17, u);              // the straight line each half becomes
  x = lerp(x, lx, S.m); y = lerp(y, ly, S.m);
  const fx = side * lerp(2, 15, u), fy = -14;             // and finally a flat line lying down
  x = lerp(x, fx, S.flat); y = lerp(y, fy, S.flat);
  return [CX + x * sc + side * S.sep, CY - 60 - y * sc];
}
function half(side) { let d = ""; const n = 300, lim = Math.min(1, S.draw); for (let i = 0; i <= n; i++) { const u = i / n * lim; const p = pt(side, u); d += (d ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); } return d; }
function draw(t) {
  $("hL").setAttribute("d", half(-1)); $("hR").setAttribute("d", half(1));
  const c = t < 4.6 ? col(1, CYAN, CYAN) : t < 13.8 ? col(Math.min(1, (t - 4.6) / 1.2), CYAN, PINK) : col(Math.min(1, (t - 13.8) / 2.5), PINK, RED);
  ["hL", "hR"].forEach((id) => $(id).setAttribute("stroke", c)); $("dot").setAttribute("stroke", c); $("kv").setAttribute("fill", c);
  const tip = pt(1, Math.min(1, S.draw)); $("dot").setAttribute("cx", tip[0]); $("dot").setAttribute("cy", tip[1]);
  $("kv").textContent = "t = " + (Math.min(1, S.draw) * 2 * Math.PI).toFixed(2);
}
const st = { t: 0 };
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate() { draw(st.t); } }, 0);
// 1 · traced from the top notch around both sides to the tip (t: 0 → 2π)
tl.fromTo(S, { draw: 0 }, { draw: 1, duration: 4.0, ease: "power1.inOut" }, 0.3);
// 2 · «اگه میشه بمون» — a whole heart, beating with the song
[0, 1, 2, 3].forEach((i) => { tl.to(S, { beat: 1, duration: 0.12, ease: "power2.out" }, 4.7 + i * 0.58); tl.to(S, { beat: 0, duration: 0.4, ease: "power2.in" }, 4.82 + i * 0.58); });
// 3 · «بری جونمو…» — it lets go: the halves come apart at the tip and straighten
tl.to(S, { sep: 60, duration: 1.2, ease: "power2.out" }, 7.2); tl.to(S, { m: 1, duration: 3.2, ease: "power1.inOut" }, 7.6);
tl.fromTo("#lab", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 7.4); tl.to("#lab", { opacity: 0, duration: 0.4 }, 10.6);
// 4 · «نرو» — two straight lines drifting apart
tl.to(S, { sep: 250, duration: 2.5, ease: "power1.inOut" }, 11.2);
// 5–6 · they lie down into one flat line, and fade
tl.to(S, { flat: 1, sep: 0, duration: 3.4, ease: "power1.inOut" }, 13.8);
tl.to(["#hL", "#hR", "#dot"], { opacity: 0.25, duration: 2.4 }, 19.8);
LINES.forEach(([, , a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.3 }, b - 0.3); });
tl.to("#kk", { attr: { fill: "${PK}" }, duration: 0.3 }, 4.4);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

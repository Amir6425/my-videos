// «بمون» — the heart curve y = x^(2/3) + 0.9·sin(kx)·√(3 − x²): as k grows the line trembles into a heart;
// halfway through the song it lets go — the amplitude falls, the two halves drift apart, and it ends as a flat line.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 22.44, CX = 540, CY = 860, SC = 150;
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
  <filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="gl2" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="#060a14"/>${stars}
  <g opacity="0.22">${[...Array(13)].map((_, i) => `<path d="M ${CX - 480 + i * 80},${CY - 520} L ${CX - 480 + i * 80},${CY + 440} M ${CX - 480},${CY - 520 + i * 80} L ${CX + 480},${CY - 520 + i * 80}" stroke="#1e3050" stroke-width="1"/>`).join("")}</g>
  <path d="M ${CX - 480},${CY} L ${CX + 480},${CY} M ${CX},${CY - 520} L ${CX},${CY + 440}" stroke="#2a4266" stroke-width="2"/>
  <text x="${CX + 460}" y="${CY - 14}" class="fx" font-size="30" fill="#4a6690" text-anchor="end">x</text><text x="${CX + 14}" y="${CY - 500}" class="fx" font-size="30" fill="#4a6690">y</text>
  <path id="ghost" d="${(() => { const pts = (sgn) => [...Array(201)].map((_, i) => { const x = -Math.sqrt(3) + i / 100 * Math.sqrt(3); return [CX + x * SC, CY + 60 - (Math.pow(Math.abs(x), 2 / 3) + sgn * 0.9 * Math.sqrt(Math.max(0, 3 - x * x))) * SC]; }); const a = pts(1), b = pts(-1).reverse(); return "M" + a.concat(b).map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + "Z"; })()}" fill="${PK}" fill-opacity="0.08" stroke="${PK}" stroke-width="5" opacity="0" filter="url(#gl)"/>
  <path id="hL" d="" fill="none" stroke="${CY_}" stroke-width="2.6" filter="url(#gl)"/><path id="hR" d="" fill="none" stroke="${CY_}" stroke-width="2.6" filter="url(#gl)"/>
  <circle id="dot" r="11" fill="#fff" stroke="${CY_}" stroke-width="4" filter="url(#gl2)"/>
  <text id="kv" x="${CX + 300}" y="${CY - 430}" class="fx" font-size="40" fill="${CY_}" text-anchor="middle">k = 0.0</text>
  <text id="lab" x="${CX}" y="${CY + 380}" font-family="IRANSans" font-weight="900" font-size="36" fill="${PK}" text-anchor="middle" opacity="0">ولش کرد</text>
  <g transform="translate(${CX},1470)"><rect x="-440" y="-70" width="880" height="200" rx="18" fill="#0b1222" stroke="#1e3050" stroke-width="2"/>
    <text x="0" y="-24" font-family="IRANSans" font-weight="900" font-size="30" fill="#c8b07a" text-anchor="middle">منحنی قلب</text>
    <text id="fm" x="0" y="54" class="fx" font-size="46" fill="#e8dcc0" text-anchor="middle">y = x<tspan font-size="28" dy="-18">2/3</tspan><tspan dy="18"> + 0.9 · sin(</tspan><tspan id="kk">k</tspan>x) · √(3 − x²)</text></g>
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
const S = { k: 0, A: 0.9, sep: 0, beat: 0, flat: 0, draw: 0 }, LINES = ${JSON.stringify(LINES)};
const lerp = (a, b, u) => a + (b - a) * u, col = (u, c1, c2) => "rgb(" + [0, 1, 2].map((j) => Math.round(lerp(c1[j], c2[j], u))).join(",") + ")";
const CYAN = [79, 227, 214], PINK = [255, 95, 168], RED = [255, 74, 90];
function half(sign) {
  let d = ""; const n = 1700, sc = SC * (1 + 0.035 * S.beat);
  for (let i = 0; i <= n; i++) { const u = i / n; if (u > S.draw) break; const x = sign * u * R3;
    let y = Math.pow(Math.abs(x), 2 / 3) * (1 - S.flat) + S.A * Math.sin(S.k * x) * Math.sqrt(Math.max(0, 3 - x * x));
    const px = CX + x * sc + sign * S.sep, py = CY + 60 - y * sc; d += (d ? "L" : "M") + px.toFixed(1) + "," + py.toFixed(1); }
  return d;
}
function draw(t) {
  $("hL").setAttribute("d", half(-1)); $("hR").setAttribute("d", half(1));
  const c = t < 4.6 ? col(Math.min(1, t / 4.6), CYAN, CYAN) : t < 13.8 ? col(Math.min(1, (t - 4.6) / 1.2), CYAN, PINK) : col(Math.min(1, (t - 13.8) / 2.5), PINK, RED);
  ["hL", "hR"].forEach((id) => $(id).setAttribute("stroke", c)); $("dot").setAttribute("stroke", c); $("kv").setAttribute("fill", c);
  $("kv").textContent = "k = " + S.k.toFixed(1);
  // the bright dot rides the tip of the right half while it is being drawn, then sits where the halves meet at the bottom
  const u = Math.min(1, S.draw), x = u * R3, sc = SC * (1 + 0.035 * S.beat);
  const y = Math.pow(Math.abs(x), 2 / 3) * (1 - S.flat) + S.A * Math.sin(S.k * x) * Math.sqrt(Math.max(0, 3 - x * x));
  $("dot").setAttribute("cx", CX + x * sc + S.sep); $("dot").setAttribute("cy", CY + 60 - y * sc);
}
const st = { t: 0 };
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate() { draw(st.t); } }, 0);
// 1 · the line draws itself and trembles into a heart (k: 0 → 13)
tl.fromTo(S, { draw: 0 }, { draw: 1, duration: 1.4, ease: "power1.inOut" }, 0.1);
tl.fromTo(S, { k: 0 }, { k: 80, duration: 4.3, ease: "power2.in" }, 0.3);
// 2 · «اگه میشه بمون» — a whole heart, beating with the song
[0, 1, 2, 3].forEach((i) => { tl.to(S, { beat: 1, duration: 0.12, ease: "power2.out" }, 4.7 + i * 0.58); tl.to(S, { beat: 0, duration: 0.4, ease: "power2.in" }, 4.82 + i * 0.58); });
tl.fromTo("#ghost", { opacity: 0 }, { opacity: 0.8, duration: 0.5 }, 4.6); tl.to("#ghost", { opacity: 0, duration: 0.8 }, 7.1);
// 3 · «بری جونمو…» — it lets go: the halves drift apart and the trembling dies away
tl.to(S, { sep: 140, duration: 3.6, ease: "power2.inOut" }, 7.2); tl.to(S, { A: 0.45, k: 22, duration: 3.6, ease: "power1.inOut" }, 7.2);
tl.fromTo("#lab", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 7.4); tl.to("#lab", { opacity: 0, duration: 0.4 }, 10.6);
// 4 · «نرو» — further apart, almost still
tl.to(S, { sep: 330, A: 0.18, k: 8, duration: 2.5, ease: "power1.inOut" }, 11.2);
// 5–6 · the shape is gone: it flattens to a straight line, a flatline, and fades
tl.to(S, { flat: 1, A: 0.04, k: 2, duration: 3.0, ease: "power1.inOut" }, 13.8);
tl.to(S, { sep: 0, A: 0, duration: 2.6, ease: "power2.inOut" }, 17.0);
tl.to(["#hL", "#hR", "#dot"], { opacity: 0.25, duration: 2.4 }, 19.8);
LINES.forEach(([, , a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.3 }, b - 0.3); });
tl.to("#kk", { attr: { fill: "${PK}" }, duration: 0.3 }, 4.4);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

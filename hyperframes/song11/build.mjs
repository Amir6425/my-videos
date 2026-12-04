// The iterated prisoner's dilemma as a song about being played: 8 rounds, one per sung phrase. In the first verse I keep
// cooperating and he keeps defecting (my score stalls, his climbs); in the second I answer like with like, and in the
// last round I stand up from the table. Payoffs T=5 > R=3 > P=1 > S=0.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 18.86;
const ME = "#ffc96b", HE = "#ff7a9c", EM = "#ff5a3c";
const CARDS = [
  [["میدونستم", "منو آخر", "بگا میده"], 0.2, 2.75],
  [["آخه یزید", "با من چرا دیگه؟"], 2.85, 4.5],
  [["من خرو باش", "فک کردم", "آدم حسابیه"], 4.6, 6.9],
  [["من که بیدارم", "ولی تو راحت", "بخوابی بِچ"], 7.0, 9.3],
  [["هرگهی می‌خوری بخور", "هر کاری که دلت می‌خواد"], 9.4, 11.65],
  [["عادت کردی بحث بکنیم", "هی بزنی زرِ زیاد"], 11.7, 13.9],
  [["همونا که مسخره می‌کردی", "چقد بهت میاد"], 14.0, 16.5],
  [["می‌خواد بده بره حال", "نمی‌کنم بره بیاد"], 16.6, 18.8],
];
// moves: C = cooperate, D = defect; [me, him]
const MOVES = [["C", "C"], ["C", "D"], ["C", "D"], ["C", "D"], ["D", "D"], ["D", "D"], ["D", "D"], ["X", "D"]];
const PAY = { CC: [3, 3], CD: [0, 5], DC: [5, 0], DD: [1, 1] };
let a = 0, b = 0; const SC = MOVES.map(([m, h]) => { if (m !== "X") { const p = PAY[m + h]; a += p[0]; b += p[1]; } return [a, b]; });
const FA = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
// matrix
const MX = 540, MY = 760, CW = 330, CH = 220;
const cellXY = (m, h) => [h === "C" ? MX : MX - CW, m === "C" ? MY - CH : MY]; // him: columns (C right, D left) · me: rows (C top, D bottom)
const cell = (m, h) => { const [x, y] = cellXY(m, h), p = PAY[m + h];
  return `<g id="c${m}${h}"><rect class="cell" x="${x + 6}" y="${y + 6}" width="${CW - 12}" height="${CH - 12}" rx="16" fill="#140c1c" stroke="#3a2440" stroke-width="2"/>
    <text x="${x + CW / 2 + 50}" y="${y + CH / 2 + 22}" font-family="IRANSans" font-weight="900" font-size="66" fill="${ME}" text-anchor="middle">${FA(p[0])}</text>
    <text x="${x + CW / 2}" y="${y + CH / 2 + 22}" font-family="IRANSans" font-weight="900" font-size="44" fill="#6a5070" text-anchor="middle">،</text>
    <text x="${x + CW / 2 - 50}" y="${y + CH / 2 + 22}" font-family="IRANSans" font-weight="900" font-size="66" fill="${HE}" text-anchor="middle">${FA(p[1])}</text></g>`; };
// score chart
const GX0 = 150, GX1 = 900, GY0 = 1370, GY1 = 1100, YMAX = 24;
const gx = (i) => GX0 + (i + 1) * (GX1 - GX0) / 8, gy = (v) => GY0 - v / YMAX * (GY0 - GY1);
const seg = (who, i) => { const v0 = i ? SC[i - 1][who] : 0, v1 = SC[i][who], x0 = i ? gx(i - 1) : GX0;
  return `<path id="g${who}${i}" d="M ${x0},${gy(v0)} L ${gx(i)},${gy(v1)}" stroke="${who ? HE : ME}" stroke-width="5" stroke-linecap="round" filter="url(#gl)" stroke-dasharray="400" stroke-dashoffset="400"/>
    <circle id="p${who}${i}" cx="${gx(i)}" cy="${gy(v1)}" r="9" fill="${who ? HE : ME}" filter="url(#gl)" opacity="0"/>`; };
const stars = [...Array(60)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#e8d2c4" opacity="${0.1 + (i % 4) * 0.05}"/>`).join("");
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Dilemma</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0610; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.ly { position: absolute; left: 80px; right: 90px; top: 150px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 46px; line-height: 1.45; opacity: 0; }
.fx { font-family: "Times New Roman", serif; font-style: italic; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="1">
<svg class="L" viewBox="0 0 ${W} ${H}"><defs>
  <filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160b22"/><stop offset="0.55" stop-color="#0d0815"/><stop offset="1" stop-color="#060408"/></linearGradient>
  <radialGradient id="neb"><stop offset="0" stop-color="#5a2a5e" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="neb2"><stop offset="0" stop-color="#7a3a2a" stop-opacity="0.18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="${MX}" cy="${MY}" r="560" fill="url(#neb)"/><circle cx="200" cy="1250" r="320" fill="url(#neb2)"/>${stars}
  <!-- matrix headers -->
  <text x="${MX}" y="${MY - CH - 70}" font-family="IRANSans" font-weight="900" font-size="30" fill="${HE}" text-anchor="middle">او</text>
  <text x="${MX + CW / 2}" y="${MY - CH - 22}" font-family="IRANSans" font-weight="900" font-size="28" fill="#a07a90" text-anchor="middle">همکاری</text><text x="${MX - CW / 2}" y="${MY - CH - 22}" font-family="IRANSans" font-weight="900" font-size="28" fill="#a07a90" text-anchor="middle">خیانت</text>
  <text x="${MX + CW + 40}" y="${MY - CH / 2 + 10}" font-family="IRANSans" font-weight="900" font-size="28" fill="#c9a06a" text-anchor="start">همکاری</text><text x="${MX + CW + 40}" y="${MY + CH / 2 + 10}" font-family="IRANSans" font-weight="900" font-size="28" fill="#c9a06a" text-anchor="start">خیانت</text>
  <text x="${MX + CW + 40}" y="${MY - CH - 70}" font-family="IRANSans" font-weight="900" font-size="30" fill="${ME}" text-anchor="start">من</text>
  <!-- the matrix itself: columns = him (C on the right for RTL reading), rows = me -->
  
  ${["C", "D"].map((m) => ["C", "D"].map((h) => cell(m, h)).join("")).join("")}
  <text id="rnd" x="${MX}" y="${MY + CH + 70}" font-family="IRANSans" font-weight="900" font-size="30" fill="#c99a6a" text-anchor="middle">دور ۱ از ۸</text>
  <g id="over" opacity="0"><path d="M ${MX - CW - 20},${MY - CH - 20} L ${MX + CW + 20},${MY + CH + 20} M ${MX + CW + 20},${MY - CH - 20} L ${MX - CW - 20},${MY + CH + 20}" stroke="${EM}" stroke-width="10" stroke-linecap="round" filter="url(#gl)"/>
    <rect x="${MX - 190}" y="${MY - 44}" width="380" height="88" rx="44" fill="#0a0610" stroke="${EM}" stroke-width="3"/><text x="${MX}" y="${MY + 14}" font-family="IRANSans" font-weight="900" font-size="40" fill="${EM}" text-anchor="middle">از بازی بیرون</text></g>
  <!-- score chart -->
  <path d="M ${GX0},${GY1 - 20} L ${GX0},${GY0} L ${GX1 + 20},${GY0}" stroke="#4a2e50" stroke-width="2" fill="none"/>
  ${[...Array(8)].map((_, i) => `<path d="M ${gx(i)},${GY0} L ${gx(i)},${GY0 + 10}" stroke="#4a2e50" stroke-width="2"/>`).join("")}
  <text x="${GX1 + 20}" y="${GY0 + 44}" font-family="IRANSans" font-weight="900" font-size="24" fill="#7a5a80" text-anchor="end">دورها</text><text x="${GX0 + 12}" y="${GY1 - 26}" font-family="IRANSans" font-weight="900" font-size="24" fill="#7a5a80">امتیاز</text>
  ${[...Array(8)].map((_, i) => seg(0, i) + seg(1, i)).join("")}
  <text id="sMe" x="${GX1 + 26}" y="${gy(0) + 8}" font-family="IRANSans" font-weight="900" font-size="30" fill="${ME}" opacity="0">۰</text><text id="sHe" x="${GX1 + 26}" y="${gy(0) - 30}" font-family="IRANSans" font-weight="900" font-size="30" fill="${HE}" opacity="0">۰</text>
  <!-- formula -->
  <g transform="translate(${MX},1520)"><path d="M -400,-40 L 400,-40" stroke="${ME}" stroke-width="1.5" opacity="0.35"/><circle cx="0" cy="-40" r="4" fill="${ME}" opacity="0.7"/>
    <text x="400" y="2" font-family="IRANSans" font-weight="900" font-size="26" fill="#c99a6a" text-anchor="end">معمای زندانی · بازی تکراری</text>
    <text x="-400" y="70" class="fx" font-size="50" fill="#f0e2cc" text-anchor="start">T &gt; R &gt; P &gt; S</text>
    <text id="f2" x="-400" y="134" class="fx" font-size="42" fill="#8a7464" text-anchor="start">2R &gt; T + S</text></g>
  <text x="${MX}" y="1790" font-family="IRANSans" font-weight="900" font-size="30" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${CARDS.map(([ls], i) => { const c = i < 4 ? (i ? HE : ME) : EM;
  return `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}55"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:4px">${FA("0" + (i + 1))} / ۰۸</span>${ls.map((l, k) => k ? `<span style="color:#f4e6dc">${l}</span>` : l).join("<br>")}</div>`; }).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const CARDS = ${JSON.stringify(CARDS)}, MOVES = ${JSON.stringify(MOVES)}, SC = ${JSON.stringify(SC)};
const FA = (n) => String(n).replace(/\\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
CARDS.forEach(([, a, b], i) => {
  tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.25 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.18 }, b - 0.18);
  const [m, h] = MOVES[i], t = a + 0.25;
  tl.set("#rnd", { textContent: "دور " + FA(i + 1) + " از ۸" }, a);
  if (m !== "X") {
    const c = "#c" + m + h + " .cell";
    tl.to(c, { attr: { fill: m === "C" && h === "D" ? "#3a1428" : m === "D" ? "#3a1a10" : "#2a2410", stroke: h === "D" ? "${HE}" : "${ME}" }, duration: 0.15 }, t);
    tl.fromTo("#c" + m + h, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 }, t);
    tl.to(c, { attr: { fill: "#140c1c", stroke: "#3a2440" }, duration: 0.25 }, b - 0.25);
  }
  [0, 1].forEach((w) => { if (w === 0 && m === "X") return; tl.to("#g" + w + i, { strokeDashoffset: 0, duration: 0.6, ease: "power1.out" }, t + 0.15); tl.to("#p" + w + i, { opacity: 1, duration: 0.15 }, t + 0.7); });
  tl.set("#sMe", { opacity: 1, textContent: FA(SC[i][0]) }, t + 0.7); tl.set("#sHe", { opacity: 1, textContent: FA(SC[i][1]) }, t + 0.7);
});
tl.to("#f2", { attr: { fill: "${EM}" }, duration: 0.3 }, 9.4);
tl.fromTo("#over", { opacity: 0, scale: 0.9, transformOrigin: "${MX}px ${MY}px" }, { opacity: 1, scale: 1, transformOrigin: "${MX}px ${MY}px", duration: 0.35, ease: "back.out(2)" }, 17.6);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok", JSON.stringify(SC));

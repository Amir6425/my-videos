// Song 11, third take — drawn literally as a braid diagram: three strands on three lanes, every crossing is a generator
// σ₁ (lanes 1–2) or σ₂ (lanes 2–3), the strand going down passes over; the word grows at the bottom as it is played.
// (second take: — the user's own idea: me and you braid together; at «من خرو باش…» a third line (him) appears and
// you leave me; all three run on side by side; at «هرگهی می‌خوری بخور» you and he twist round each other, I watch, then I go.
// The real maths behind it: braid theory (Artin's braid group) — strands crossing, generators σ₁, σ₂, σ₁σ₂σ₁ = σ₂σ₁σ₂.
import fs from "node:fs";
const W = 1080, H = 1920, DUR = 18.86;
const ME = "#6cc7ff", YOU = "#ffc96b", HIM = "#ff4a5a";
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
const FA = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const AX = 140, AY = 1400;
const stars = [...Array(60)].map((_, i) => `<circle cx="${(i * 389) % W}" cy="${(i * 211) % H}" r="${(i % 3) * 0.6 + 0.6}" fill="#e8d2c4" opacity="${0.1 + (i % 4) * 0.05}"/>`).join("");
const html = `<!doctype html><html lang="fa"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Braid</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #0a0610; } #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
.L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.hd { position: absolute; left: 60px; right: 60px; top: 300px; text-align: center; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 44px; color: #f4e6dc; line-height: 1.5; }
.hd b { color: #ffc96b; font-weight: 900; }
.ly { position: absolute; left: 150px; right: 160px; top: 420px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 38px; line-height: 1.45; opacity: 0; }
.fx { font-family: "Times New Roman", serif; font-style: italic; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="1">
<svg class="L" viewBox="0 0 ${W} ${H}"><defs>
  <filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="gl2" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="12" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160b22"/><stop offset="0.55" stop-color="#0d0815"/><stop offset="1" stop-color="#060408"/></linearGradient>
  <radialGradient id="neb"><stop offset="0" stop-color="#5a2a5e" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="neb2"><stop offset="0" stop-color="#7a3a2a" stop-opacity="0.18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient>
  <marker id="arT" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0,0 L 10,5 L 0,10 Z" fill="#e8d2c4"/></marker>
  <marker id="arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0,0 L 10,5 L 0,10 Z" fill="${ME}"/></marker></defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="560" cy="1080" r="600" fill="url(#neb)"/><circle cx="900" cy="560" r="320" fill="url(#neb2)"/>${stars}
  <path d="M 120,1230 L 960,1230" stroke="#e8d2c4" stroke-width="3" opacity="0.6" marker-end="url(#arT)"/>
  <text x="960" y="1268" font-family="IRANSans" font-weight="900" font-size="22" fill="#8a6a86" text-anchor="end">زمان</text>
  ${[1, 2, 3].map((l) => `<text x="100" y="${880 + (l - 1) * 110 + 10}" class="fx" font-size="30" fill="#5a4a66" text-anchor="end">${l}</text>`).join("")}
  <g id="strands"></g>
  <circle id="hMe" r="11" fill="#e8f6ff" stroke="${ME}" stroke-width="4" filter="url(#gl2)"/><circle id="hYou" r="11" fill="#fff4dc" stroke="${YOU}" stroke-width="4" filter="url(#gl2)"/><circle id="hHim" r="11" fill="#ffe0e0" stroke="${HIM}" stroke-width="4" filter="url(#gl2)" opacity="0"/>
  <text id="tMe" font-family="IRANSans" font-weight="900" font-size="40" fill="${ME}">من</text><text id="tYou" font-family="IRANSans" font-weight="900" font-size="40" fill="${YOU}">تو</text><text id="tHim" font-family="IRANSans" font-weight="900" font-size="40" fill="${HIM}" opacity="0">اون</text>
  <text id="word" x="540" y="1312" class="fx" font-size="38" fill="#c9b8a4" text-anchor="middle" direction="ltr">β =</text>
  <text id="fb" x="540" y="1370" class="fx" font-size="44" fill="#f0e2cc" text-anchor="middle" direction="ltr">σ₁σ₂σ₁ = σ₂σ₁σ₂</text>
  <text x="540" y="1410" font-family="IRANSans" font-weight="900" font-size="26" fill="#b08a76" text-anchor="middle">رابطه‌ی گروه بافت آرتین</text>
  <rect x="150" y="1438" width="780" height="70" rx="35" fill="#140c1c" stroke="#ffc96b" stroke-width="2.5" opacity="0.95"/>
  <text x="540" y="1484" font-family="IRANSans" font-weight="900" font-size="29" fill="#f4e6dc" text-anchor="middle" direction="rtl">دانلود ریمیکس با کد <tspan fill="#ffc96b">1190</tspan> از چنل تِل <tspan fill="#c9a88a" font-size="25">(لینک چنل در بایو پیج)</tspan></text>
  <text x="540" y="1552" font-family="IRANSans" font-weight="900" font-size="24" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2"><div class="hd" id="hd">وقتی میگه: <b>«بهم ثابت کن چیکار کردم!»</b></div>${CARDS.map(([ls], i) => { const c = i < 2 ? ME : i < 4 ? YOU : HIM;
  return `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}55"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:4px">${FA("0" + (i + 1))} / ۰۸</span>${ls.map((l, k) => k ? `<span style="color:#f4e6dc">${l}</span>` : l).join("<br>")}</div>`; }).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const CARDS = ${JSON.stringify(CARDS)}, AX = ${AX}, AY = ${AY};
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const LY = (l) => 880 + (l - 1) * 110, VX = 120, HEADX = 760, BG = "#0d0815";
const WX = (s) => 170 + s * VX;
// the braid word: when and where each crossing happens
const EV = [];
for (let k = 0; k < 8; k++) EV.push([0.5 + k * 0.8, 0.5 + k * 0.8 + 0.7, 1]);        // σ₁ σ₁ … — me and you twist
for (let s = 9.5; s < 18.6; s += 0.45) EV.push([s, s + 0.42, 2]);                  // σ₂ σ₂ … — you and him
// lane of each strand over time: strands 0 = me, 1 = you, 2 = him
const lanesAt = (s) => { const L = [1, 2, 3]; for (const [a, , i] of EV) if (a <= s) { const p = L.indexOf(i), q = L.indexOf(i + 1); /* finished crossings already swapped below */ } return L; };
function laneState(s) { const L = [1, 2, 3]; let cur = null;
  for (const e of EV) { if (s >= e[1]) { const p = L.indexOf(e[2]), q = L.indexOf(e[2] + 1); L[p] = e[2] + 1; L[q] = e[2]; } else if (s >= e[0]) { cur = e; break; } else break; }
  return { L, cur }; }
function Y(k, s) { const { L, cur } = laneState(s); let y = LY(L[k]);
  if (cur && (L[k] === cur[2] || L[k] === cur[2] + 1)) { const u = (1 - Math.cos(Math.PI * (s - cur[0]) / (cur[1] - cur[0]))) / 2, to = L[k] === cur[2] ? cur[2] + 1 : cur[2]; y = LY(L[k]) + (LY(to) - LY(L[k])) * u; }
  if (k === 0 && s > 13.4) y -= Math.pow(s - 13.4, 2.2) * 95;                       // me: up and out through the top
  if (k === 2) y = 1230 + (y - 1230) * (1 - Math.pow(1 - sm(7.0, 8.0, s), 2));      // him: rises off the time axis at 7 s
  return y; }
const s0 = (k) => (k === 2 ? 7.0 : 0);
const COL = ["${ME}", "${YOU}", "${HIM}"];
const $ = (id) => document.getElementById(id); const st = { t: 0 };
function seg(k, a, b, off) { let d = ""; for (let s = a; s <= b + 1e-6; s += 1 / 200) { const y = Y(k, s); if (y < -200) break; d += (d ? "L" : "M") + (WX(s) - off).toFixed(1) + "," + y.toFixed(1); } return d; }
function draw() { const t = Math.max(0.02, st.t), off = Math.max(0, WX(t) - HEADX); let g = "";
  const vis0 = Math.max(0, (off - 40 - 170) / VX);
  // strands first, then every crossing's over-strand on top with a dark gap round it
  for (let k = 0; k < 3; k++) if (t > s0(k)) g += '<path d="' + seg(k, Math.max(s0(k), vis0), t, off) + '" fill="none" stroke="' + COL[k] + '" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>';
  for (const e of EV) { if (e[0] > t || e[1] < vis0) continue; const b = Math.min(e[1], t);
    const { L } = laneState(e[0] - 1e-4); const over = L.indexOf(e[2]);                 // the strand going down from lane i passes over
    if (over < 0 || t < s0(over)) continue; const d = seg(over, e[0], b, off);
    g += '<path d="' + d + '" fill="none" stroke="' + BG + '" stroke-width="24" stroke-linecap="butt"/><path d="' + d + '" fill="none" stroke="' + COL[over] + '" stroke-width="7" stroke-linecap="round" filter="url(#gl)"/>'; }
  $("strands").innerHTML = g;
  const put = (h, l, k) => { const y = Y(k, t); $(h).setAttribute("cx", WX(t) - off); $(h).setAttribute("cy", y); $(l).setAttribute("x", WX(t) - off + 24); $(l).setAttribute("y", y + 14); };
  put("hMe", "tMe", 0); put("hYou", "tYou", 1); put("hHim", "tHim", 2);
  const on = t > 7.05 ? 1 : 0; $("hHim").setAttribute("opacity", on); $("tHim").setAttribute("opacity", on);
  // the word, last few generators
  const done = EV.filter((e) => e[0] <= t).map((e) => (e[2] === 1 ? "σ₁" : "σ₂"));
  $("word").textContent = "β = " + (done.length > 9 ? "… " : "") + done.slice(-9).join(" ");
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
tl.fromTo("#hd", { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
CARDS.forEach(([, a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.25 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.18 }, b - 0.18); });
tl.to("#fb", { attr: { fill: "${HIM}" }, duration: 0.4 }, 9.4);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

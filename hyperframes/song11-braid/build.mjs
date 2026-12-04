// Song 11, second take — the user's own idea: me and you braid together; at «من خرو باش…» a third line (him) appears and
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
.ly { position: absolute; left: 80px; right: 90px; top: 150px; text-align: right; padding-right: 26px; border-right: 4px solid currentColor; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 46px; line-height: 1.45; opacity: 0; }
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
  <marker id="arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0,0 L 10,5 L 0,10 Z" fill="${ME}"/></marker></defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/><circle cx="560" cy="1080" r="600" fill="url(#neb)"/><circle cx="900" cy="560" r="320" fill="url(#neb2)"/>${stars}
  <g opacity="0.45">${[...Array(9)].map((_, i) => `<path d="M ${AX},${AY - 90 * (i + 1)} L ${980},${AY - 90 * (i + 1)}" stroke="#2a1a30" stroke-width="1" stroke-dasharray="3 9"/>`).join("")}</g>
  <path d="M ${AX},${AY - 880} L ${AX},${AY} L 990,${AY}" stroke="#e8d2c4" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
  <text x="980" y="${AY + 46}" font-family="IRANSans" font-weight="900" font-size="26" fill="#8a6a86" text-anchor="end">زمان</text>
  <g opacity="0.5"><path id="lHim" d="" fill="none" stroke="${HIM}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path id="lYou" d="" fill="none" stroke="${YOU}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path id="lMe" d="" fill="none" stroke="${ME}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path id="fHim" d="" fill="none" stroke="${HIM}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>
  <path id="fYou" d="" fill="none" stroke="${YOU}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>
  <path id="fMe" d="" fill="none" stroke="${ME}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>
  <circle id="hMe" r="11" fill="#e8f6ff" stroke="${ME}" stroke-width="4" filter="url(#gl2)"/><circle id="hYou" r="11" fill="#fff4dc" stroke="${YOU}" stroke-width="4" filter="url(#gl2)"/><circle id="hHim" r="11" fill="#ffe0e0" stroke="${HIM}" stroke-width="4" filter="url(#gl2)" opacity="0"/>
  <text id="tMe" font-family="IRANSans" font-weight="900" font-size="40" fill="${ME}">من</text><text id="tYou" font-family="IRANSans" font-weight="900" font-size="40" fill="${YOU}">تو</text><text id="tHim" font-family="IRANSans" font-weight="900" font-size="40" fill="${HIM}" opacity="0">اون</text>
  <g transform="translate(540,1540)"><path d="M -400,-40 L 400,-40" stroke="${YOU}" stroke-width="1.5" opacity="0.35"/><circle cx="0" cy="-40" r="4" fill="${YOU}" opacity="0.7"/>
    <text x="400" y="2" font-family="IRANSans" font-weight="900" font-size="26" fill="#c99a6a" text-anchor="end">نظریه‌ی بافت · گروه بافتِ آرتین</text>
    <text id="fb" x="-400" y="70" class="fx" font-size="52" fill="#f0e2cc" text-anchor="start">σ₁σ₂σ₁ = σ₂σ₁σ₂</text></g>
  <text x="540" y="1790" font-family="IRANSans" font-weight="900" font-size="30" fill="#e8d2c4" opacity="0.5" text-anchor="middle" letter-spacing="3">NotHappy</text>
  <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg></div>
<div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${CARDS.map(([ls], i) => { const c = i < 2 ? ME : i < 4 ? YOU : HIM;
  return `<div class="ly" id="ly${i}" style="color:${c};text-shadow:0 0 22px ${c}55"><span style="display:block;font-size:22px;letter-spacing:4px;opacity:0.6;margin-bottom:4px">${FA("0" + (i + 1))} / ۰۸</span>${ls.map((l, k) => k ? `<span style="color:#f4e6dc">${l}</span>` : l).join("<br>")}</div>`; }).join("")}</div>
<audio id="song" class="clip" src="assets/audio/song.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const CARDS = ${JSON.stringify(CARDS)}, AX = ${AX}, AY = ${AY};
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const X = (t) => AX + 20 + t * 44;
// a smooth rising trend shared by everyone (no corners anywhere)
const M = (t) => AY - 70 - 360 * (t / (t + 6));
const W1 = 2.05, W2 = 2.4;                                         // turn rates of the two braids
const A1 = (t) => 52 * sm(0, 1.4, t) * (1 - sm(6.6, 8.0, t));     // me & you
const B2 = (t) => 44 * sm(9.4, 10.6, t);                           // you & him
const yMe = (t) => { const tt = Math.min(t, 9.6);
  let y = M(tt) + A1(t) * Math.sin(W1 * t) - 95 * sm(6.9, 8.6, t) - 14 * sm(9.4, 12, t);
  y -= 520 * Math.pow(sm(13.2, 18.2, t), 1.6);                       // I lift away, slowly at first
  return y; };
const youSolo = (t) => M(t) - A1(t) * Math.sin(W1 * t) + 55 * sm(6.9, 8.6, t);
const himSolo = (t) => youSolo(t) + 85;
const pairC = (t) => (youSolo(t) + himSolo(t)) / 2;
const yYou = (t) => { const k = sm(9.4, 10.6, t); return (1 - k) * youSolo(t) + k * (pairC(t) + B2(t) * Math.sin(W2 * (t - 9.4) + Math.PI / 2)); };
const yHim = (t) => { const k = sm(9.4, 10.6, t), base = (1 - k) * himSolo(t) + k * (pairC(t) - B2(t) * Math.sin(W2 * (t - 9.4) + Math.PI / 2));
  const u = sm(7.0, 8.7, t); return AY - 6 + (base - AY + 6) * (1 - Math.pow(1 - u, 2)); };  // rises softly off the axis
// depth: in a braid one strand passes in front, then behind; the front one is drawn bright on top
const front = { me: (t) => t > 8.2 || Math.cos(W1 * t) > 0, you: (t) => (t < 8.2 ? Math.cos(W1 * t) <= 0 : t < 9.6 || Math.cos(W2 * (t - 9.4) + Math.PI / 2) > 0), him: (t) => t < 9.6 || Math.cos(W2 * (t - 9.4) + Math.PI / 2) <= 0 };
function path(fy, t0, t1, keep) { let d = "", pen = false; for (let t = t0; t <= t1 + 1e-6; t += 1 / 90) { const y = fy(t); if (y < -120) break; const on = !keep || keep(t);
  if (on) { d += (pen ? "L" : "M") + X(t).toFixed(1) + "," + y.toFixed(1); pen = true; } else pen = false; } return d; }
const $ = (id) => document.getElementById(id); const st = { t: 0 };
function draw() { const t = Math.max(0.02, st.t), h0 = 7.0;
  $("lMe").setAttribute("d", path(yMe, 0, t)); $("lYou").setAttribute("d", path(yYou, 0, t)); $("lHim").setAttribute("d", t > h0 ? path(yHim, h0, t) : "");
  $("fMe").setAttribute("d", path(yMe, 0, t, front.me)); $("fYou").setAttribute("d", path(yYou, 0, t, front.you)); $("fHim").setAttribute("d", t > h0 ? path(yHim, h0, t, front.him) : "");
  const put = (h, l, y, dy) => { $(h).setAttribute("cx", X(t)); $(h).setAttribute("cy", y); $(l).setAttribute("x", X(t) + 24); $(l).setAttribute("y", y + 14 + dy); };
  const yu = yYou(t), hi = yHim(t), sep = t > 9.4 ? (yu < hi ? [-26, 26] : [26, -26]) : [0, 0];
  put("hMe", "tMe", yMe(t), 0); put("hYou", "tYou", yu, sep[0]); put("hHim", "tHim", hi, sep[1]);
  const on = t > h0 + 0.05 ? 1 : 0; $("hHim").setAttribute("opacity", on); $("tHim").setAttribute("opacity", on);
}
tl.to(st, { t: ${DUR}, duration: ${DUR}, ease: "none", onUpdate: draw }, 0);
CARDS.forEach(([, a, b], i) => { tl.fromTo("#ly" + i, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.25 }, a); tl.to("#ly" + i, { opacity: 0, duration: 0.18 }, b - 0.18); });
tl.to(["#lMe", "#fMe", "#hMe", "#tMe"], { opacity: 0, duration: 1.6, ease: "power1.in" }, 16.9);
tl.to("#fb", { attr: { fill: "${HIM}" }, duration: 0.4 }, 9.4);
window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

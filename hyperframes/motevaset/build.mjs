// «من همیشه آدم متوسطی بودم» — in the «رفرنس متن» style: black background, thin white line art, a short title at the top,
// calm moves. No narration yet: each line holds long enough to be read aloud later.
import fs from "node:fs";
const W = 1920, H = 1080, LW = 3, WH = "#f4f4f4", RED = "#e8423a", GREEN = "#3ec46a";
const LINES = [
  ["من همیشه آدم متوسطی بودم.", 0, 6],
  ["نه انقد خوب که به چشم بیام", 6, 11.5],
  ["نه انقد بد که کسی رو عذاب بدم", 11.5, 17],
  ["همیشه اون گوشه موشه‌ها بودم", 17, 22.5],
  ["تشویق می‌کردم، تشویق نمی‌شدم", 22.5, 31],
];
const DUR = 31;
const st = (c = WH, w = LW) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
// a line-art person; (0,0) = feet on the ground, ~250 tall at s=1
function man(id, { c = WH, arms = "down", mood = "", glow = false, fill = "#000" } = {}) {
  const A = {
    down: `<path d="M -46,-176 L -60,-96 M 46,-176 L 60,-96" ${st(c)} fill="none"/>`,
    up: `<path d="M -46,-176 L -76,-262 M 46,-176 L 76,-262" ${st(c)} fill="none"/>`,
    clap: `<g id="${id}-cl"><path d="M -46,-176 L -16,-140 M 46,-176 L 16,-140" ${st(c)} fill="none"/></g>`,
    point: `<path d="M -46,-176 L -60,-96 M 46,-176 L 120,-200" ${st(c)} fill="none"/>`,
    hips: `<path d="M -46,-176 L -74,-130 L -46,-100 M 46,-176 L 74,-130 L 46,-100" ${st(c)} fill="none"/>`,
  }[arms];
  const face = { sad: `<path d="M -10,-218 C -4,-224 4,-224 10,-218" ${st(c, 2.5)} fill="none"/>`, angry: `<path d="M -16,-246 L -4,-240 M 16,-246 L 4,-240" ${st(c, 2.5)}/><path d="M -10,-220 C -4,-226 4,-226 10,-220" ${st(c, 2.5)} fill="none"/>`, happy: `<path d="M -10,-226 C -4,-218 4,-218 10,-226" ${st(c, 2.5)} fill="none"/>`, shades: `<path d="M -20,-240 L 20,-240 M -20,-240 L -16,-230 L -4,-230 L -2,-240 M 2,-240 L 4,-230 L 16,-230 L 20,-240" ${st(c, 2.5)} fill="${c}"/>` }[mood] || "";
  return `<g id="${id}"${glow ? ' filter="url(#glow)"' : ""}>
    <path d="M -20,-80 L -24,0 M 20,-80 L 24,0" ${st(c)} fill="none"/>
    <path d="M -34,-190 C -42,-190 -48,-184 -48,-176 L -48,-80 L 48,-80 L 48,-176 C 48,-184 42,-190 34,-190 Z" fill="${fill}" ${st(c)}/>
    ${A}<circle cx="0" cy="-232" r="30" fill="${fill}" ${st(c)}/>${face}</g>`;
}
const at = (x, y, s, inner, extra = "") => `<g transform="translate(${x},${y}) scale(${s})" ${extra}>${inner}</g>`;
const bubble = (id, x, y, txt, c = WH) => `<g id="${id}" transform="translate(${x},${y})" filter="url(#glow)"><rect x="-44" y="-30" width="88" height="60" rx="30" fill="#000" ${st(c)}/><text x="0" y="12" font-family="IRANSans" font-weight="900" font-size="34" fill="${c}" text-anchor="middle">${txt}</text></g>`;
const label = (x, y, t, size = 30) => `<text x="${x}" y="${y}" font-family="IRANSans" font-weight="900" font-size="${size}" fill="#bdbdbd" text-anchor="middle" direction="rtl">${t}</text>`;
const ground = (y = 900, x0 = 120, x1 = 1800) => `<path d="M ${x0},${y} L ${x1},${y}" ${st("#8a8a8a", 2)}/>`;
const scenes = [], js = [];
const S = (id, t0, t1, svg) => scenes.push({ id, t0, t1, svg });

// 1 · I was always an average person — success on the left, fun on the right, me in the middle; a dot slides and settles between
const trophy = `<g><path d="M -26,-60 L 26,-60 L 22,-24 C 18,-8 -18,-8 -22,-24 Z" fill="#000" ${st()}/><path d="M -26,-52 C -46,-52 -46,-28 -22,-28 M 26,-52 C 46,-52 46,-28 22,-28 M 0,-8 L 0,8 M -16,10 L 16,10" ${st()} fill="none"/></g>`;
const chart = `<g><path d="M 0,0 L 0,-130 M 0,0 L 170,0" ${st("#8a8a8a", 2)} fill="none"/><path id="s1-up" d="M 10,-20 L 60,-50 L 100,-40 L 160,-120" ${st()} fill="none"/><path d="M 142,-120 L 160,-120 L 160,-102" ${st()} fill="none"/></g>`;
const lounger = `<g><path d="M -150,0 L -110,-60 L 120,-60 L 150,0 M -110,-60 L -150,-150" ${st()} fill="none"/><path d="M 200,-120 L 200,0 M 160,-120 L 240,-120 L 228,-150 L 172,-150 Z" ${st()} fill="none"/></g>`;
const palm = `<g><path d="M 0,0 C -10,-120 0,-260 30,-380" ${st()} fill="none"/>${[[-120, -330], [-60, -440], [100, -440], [160, -330]].map(([x, y]) => `<path d="M 30,-380 C ${(30 + x) / 2},${-420} ${x},${y - 30} ${x},${y}" ${st()} fill="none"/>`).join("")}</g>`;
const note = (x, y) => `<g transform="translate(${x},${y})"><path d="M 0,0 L 0,-50 L 30,-60 L 30,-10" ${st()} fill="none"/><ellipse cx="-8" cy="2" rx="10" ry="7" fill="#f4f4f4"/><ellipse cx="22" cy="-8" rx="10" ry="7" fill="#f4f4f4"/></g>`;
const sun = `<g><circle r="34" fill="#000" ${st()}/>${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M ${Math.cos(a) * 48},${Math.sin(a) * 48} L ${Math.cos(a) * 66},${Math.sin(a) * 66}" ${st()}/>`; }).join("")}</g>`;
S("s1", 0, 6, `${ground()}
  <g id="s1-L"><rect x="430" y="820" width="180" height="80" fill="#000" ${st()}/>${at(520, 820, 0.95, man("m1a", { arms: "up", mood: "happy" }))}<g transform="translate(592,568)">${trophy}</g><g transform="translate(220,880)">${chart}</g>${label(520, 960, "موفق")}</g>
  <g id="s1-R"><g transform="translate(1600,900)">${palm}</g>${at(1400, 900, 0.95, man("m1b", { arms: "up", mood: "shades" }))}<g id="s1-notes">${note(1300, 560)}${note(1500, 520)}${note(1260, 690)}</g><g transform="translate(1700,250)">${sun}</g>${label(1420, 960, "خوشگذران")}</g>
  <g id="s1-M">${at(960, 900, 1.0, man("m1c", { c: RED }), 'filter="url(#glowR)"')}</g>
  <path d="M 520,1010 L 1420,1010" ${st("#8a8a8a", 2)}/>${[520, 740, 960, 1180, 1420].map((x) => `<path d="M ${x},998 L ${x},1022" ${st("#8a8a8a", 2)}/>`).join("")}
  <circle id="s1-dot" cx="520" cy="1010" r="14" fill="${WH}" filter="url(#glow)"/>`);
js.push(`tl.fromTo("#s1-L", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8 }, 0.5); tl.fromTo("#s1-R", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8 }, 1.0);
  tl.fromTo("#s1-M", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, 1.8);
  tl.fromTo("#s1-up", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.0 }, 0.8);
  tl.to("#s1-notes", { y: -16, duration: 0.5, yoyo: true, repeat: 9, ease: "sine.inOut" }, 1.0); tl.to("#s1-dot", { attr: { cx: 1420 }, duration: 1.2, ease: "sine.inOut" }, 2.4); tl.to("#s1-dot", { attr: { cx: 960 }, duration: 1.3, ease: "sine.inOut" }, 3.6);`);

// 2 · not good enough to be noticed — a glowing person under a spotlight, everyone gathers round; me, far off and dim
const crowd2 = [[620, 880, -1], [700, 830, -1], [780, 900, -1], [1140, 900, 1], [1220, 830, 1], [1300, 880, 1], [560, 800, -1], [1360, 800, 1]];
S("s2", 6, 11.5, `${ground()}<path id="s2-spot" d="M 900,140 L 1020,140 L 1150,900 L 770,900 Z" fill="${WH}" opacity="0.08"/>
  ${at(960, 900, 1.05, man("m2s", { arms: "up", mood: "happy" }), 'filter="url(#glow)"')}
  ${[...Array(10)].map((_, i) => { const a = (-90 + (i - 4.5) * 22) * Math.PI / 180; return `<path class="s2-ray" d="M ${960 + Math.cos(a) * 190},${640 + Math.sin(a) * 190} L ${960 + Math.cos(a) * 240},${640 + Math.sin(a) * 240}" ${st()}/>`; }).join("")}
  ${crowd2.map(([x, y, d], i) => `<g class="s2-c" data-d="${d}">${at(x, y, 0.8, man("m2c" + i, { arms: i % 3 ? "down" : "up", mood: "happy" }))}</g>`).join("")}
  <g id="s2-me" opacity="0.9">${at(1720, 900, 0.7, man("m2me", { c: RED, mood: "sad" }), 'filter="url(#glowR)"')}</g>`);
js.push(`tl.fromTo("#s2-spot", { opacity: 0 }, { opacity: 0.08, duration: 0.6 }, 6.3);
  tl.fromTo(".s2-c", { x: (i, el) => (el.dataset.d === "-1" ? -260 : 260), opacity: 0 }, { x: 0, opacity: 1, duration: 1.0, stagger: 0.12, ease: "power2.out" }, 6.6);
  tl.fromTo(".s2-ray", { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.04 }, 7.4); tl.to(".s2-ray", { opacity: 0.3, duration: 0.5, yoyo: true, repeat: 5 }, 7.9);
  tl.fromTo("#s2-me", { opacity: 0 }, { opacity: 0.9, duration: 0.8 }, 8.6);`);

// 3 · not bad enough to hurt anyone — a bully shouting at someone small, crossed out; me, harmless, off to the side
S("s3", 11.5, 17, `${ground()}
  <g id="s3-bad">${at(640, 900, 1.05, man("m3b", { arms: "point", mood: "angry" }))}${[0, 1, 2].map((i) => `<path d="M ${790 + i * 6},${640 + i * 40} l 40,-14 l -12,24 l 44,-14" ${st()} fill="none"/>`).join("")}
    ${at(1000, 900, 0.72, man("m3v", { mood: "sad" }))}<path d="M 1032,700 c -6,10 -6,16 0,20 c 6,-4 6,-10 0,-20 Z" fill="${WH}"/></g>
  <g id="s3-x"><path d="M 480,420 L 1140,960 M 1140,420 L 480,960" stroke="${RED}" stroke-width="12" stroke-linecap="round"/></g>
  <g id="s3-me">${at(1500, 900, 0.95, man("m3me", { c: RED, arms: "hips" }), 'filter="url(#glowR)"')}</g>`);
js.push(`tl.fromTo("#s3-bad", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 11.8);
  tl.fromTo("#s3-x path", { strokeDasharray: 860, strokeDashoffset: 860 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.2 }, 13.6);
  tl.to("#s3-bad", { opacity: 0.35, duration: 0.6 }, 14.2); tl.fromTo("#s3-me", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, 14.6);`);

// 4 · always somewhere in the corner — a big crowd, one red figure in the corner; the camera drifts to it
const cols = 13, rows = 5, gx = 128, gy = 150;
S("s4", 17, 22.5, `<g id="s4-cam">${[...Array(rows)].map((_, r) => [...Array(cols)].map((_, c) => { const me = r === rows - 1 && c === cols - 1; const x = 200 + c * gx + (r % 2) * 40, y = 400 + r * gy;
    return at(x, y, 0.5, man(`m4_${r}_${c}`, { c: me ? RED : "#cfcfcf", arms: me ? "down" : "up" }), me ? 'filter="url(#glowR)"' : ""); }).join("")).join("")}</g>`);
js.push(`tl.fromTo("#s4-cam", { scale: 1, transformOrigin: "1810px 1000px" }, { scale: 1.9, transformOrigin: "1810px 1000px", duration: 4.6, ease: "power1.inOut" }, 17.6);`);

// 5 · I clapped, I was never clapped for — two stages side by side: me clapping in the audience (green tick), me on stage alone (red cross)
const stage = (x0, down = false) => `<rect x="${x0 + 60}" y="560" width="620" height="40" fill="#000" ${st()}/><rect x="${x0 + 420}" y="300" width="240" height="160" fill="#000" ${st()}/>${down ? `<path d="M ${x0 + 450},330 L ${x0 + 510},380 L ${x0 + 550},360 L ${x0 + 620},430" ${st()} fill="none"/><path d="M ${x0 + 600},430 L ${x0 + 620},430 L ${x0 + 620},410" ${st()} fill="none"/>` : `<path d="M ${x0 + 450},420 L ${x0 + 500},380 L ${x0 + 540},400 L ${x0 + 620},330" ${st()} fill="none"/>`}`;
const seats = (x0, red, clap) => [0, 1, 2, 3].map((i) => { const isMe = red === i; return `<g class="${clap ? "s5-aud" : "s5-aud2"}">${at(x0 + 130 + i * 160, 960, 0.62, man(`m5${clap ? "a" : "b"}${i}`, { c: isMe ? RED : WH, arms: clap ? "clap" : "down", mood: clap ? "happy" : "" }), isMe ? 'filter="url(#glowR)"' : "")}</g>`; }).join("");
S("s5", 22.5, 31, `<path d="M 960,140 L 960,1030" ${st("#6a6a6a", 2)}/>
  <g id="s5-L">${stage(60)}${at(330, 560, 0.75, man("m5pL", { arms: "up", mood: "happy" }))}${seats(60, 2, true)}
    ${[0, 1, 2, 3].map((i) => `<g class="s5-cm"><path d="M ${200 + i * 160},740 l -14,-14 M ${226 + i * 160},740 l 14,-14 M ${213 + i * 160},734 l 0,-18" ${st()}/></g>`).join("")}
    <g id="s5-tick" transform="translate(500,210)"><circle r="56" fill="#000" stroke="${GREEN}" stroke-width="6"/><path d="M -26,0 L -6,22 L 28,-20" stroke="${GREEN}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  <g id="s5-R">${stage(1020, true)}${at(1290, 560, 0.75, man("m5pR", { c: RED, mood: "sad" }), 'filter="url(#glowR)"')}${seats(1020, -1, false)}
    <g id="s5-x" transform="translate(1460,210)"><circle r="56" fill="#000" stroke="${RED}" stroke-width="6"/><path d="M -22,-22 L 22,22 M 22,-22 L -22,22" stroke="${RED}" stroke-width="10" stroke-linecap="round"/></g></g>`);
js.push(`tl.fromTo("#s5-L", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 22.8);
  tl.fromTo("#s5-tick", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, 23.8);
  ${[...Array(10)].map((_, k) => `tl.to(".s5-aud [id$='-cl']", { scaleX: ${k % 2 ? 1 : 0.7}, transformOrigin: "50% 100%", duration: 0.15 }, ${(23.9 + k * 0.3).toFixed(2)});`).join(" ")}
  tl.fromTo(".s5-cm", { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 9 }, 23.9);
  tl.fromTo("#s5-R", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 26.3);
  tl.fromTo("#s5-x", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, 27.2);
  tl.to("#m5pR", { y: 6, duration: 1.2, ease: "sine.inOut" }, 27.4);`);

// every shot fades in and out softly; a slow push-in
for (const s of scenes) { js.push(`tl.fromTo("#${s.id}", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${s.t0}); tl.to("#${s.id}", { opacity: 0, duration: 0.4 }, ${(s.t1 - 0.4).toFixed(2)});`);
  if (s.id !== "s4") js.push(`tl.fromTo("#${s.id}-z", { scale: 1 }, { scale: 1.04, transformOrigin: "960px 600px", duration: ${s.t1 - s.t0}, ease: "none" }, ${s.t0});`); }
// the titles, top centre, one per line
const titles = LINES.map(([t], i) => `<div class="t" id="t${i}">${t}</div>`).join("");
LINES.forEach(([, a, b], i) => js.push(`tl.fromTo("#t${i}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${a + 0.2}); tl.to("#t${i}", { opacity: 0, duration: 0.4 }, ${b - 0.45});`));

const html = `<!doctype html>
<html lang="fa" data-resolution="landscape"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Motevaset</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
#root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; } .L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
.t { position: absolute; left: 0; right: 0; top: 62px; text-align: center; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 50px; color: #f4f4f4; opacity: 0; text-shadow: 0 0 18px rgba(255,255,255,0.25); }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
${scenes.map((s) => `  <div class="clip L" data-start="${s.t0}" data-duration="${s.t1 - s.t0}" data-track-index="1"><svg class="L" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="glowR" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g id="${s.id}"><g id="${s.id}-z">${s.svg}</g></g></svg></div>`).join("\n")}
  <div class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2"><div style="position:absolute;left:0;top:0;width:${W}px;height:190px;background:linear-gradient(#000 55%, rgba(0,0,0,0))"></div>${titles}</div>
</div>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  ${js.join("\n  ")}
  window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html);
console.log("ok", DUR);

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
  ["اما بیشتر از اون‌چیزی که اون بیرون جریان داشت، توی ذهنم داشتم زندگی می‌کردم.", 31, 38.5],
  ["اون توو همه‌چی خوب بود.", 38.5, 43.5],
  ["آدم مهمی بودم.", 43.5, 48.5],
  ["مدیر یه شرکت بزرگ", 48.5, 54],
  ["رئیس یه باند مهم", 54, 59.5],
  ["اونجا یا خیلی خوب بودم یا خیلی بد", 59.5, 65.5],
  ["دیگه معمولی نبودم", 65.5, 73, true],
];
const DUR = 73;
const NS = 0.3, STARTS = [0.08, 3.12, 6.08, 9.3, 12.5, 15.52, 21.1, 23.0, 24.68, 26.72, 28.6, 32.07];
const NB = STARTS.map((t, i) => (i ? +(NS + t - 0.15).toFixed(2) : 0)), NDUR = +(NS + 33.76 + 2.4).toFixed(2);
const MAP = [...LINES.map(([, a], i) => [a, NB[i]]), [26.2, +(NS + 14.08 - 0.1).toFixed(2)], [DUR, NDUR]].sort((x, y) => x[0] - y[0]);
const remap = (t) => { for (let i = 1; i < MAP.length; i++) if (t <= MAP[i][0]) { const [a, A] = MAP[i - 1], [b, B] = MAP[i]; return +(A + (t - a) / (b - a) * (B - A)).toFixed(3); } return NDUR; };
const st = (c = WH, w = LW) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
// a line-art person; (0,0) = feet on the ground, ~250 tall at s=1
function man(id, { c = WH, arms = "down", mood = "", glow = false, fill = "#000", tie = false, hat = "" } = {}) {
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
    ${tie ? `<path d="M -22,-190 L 0,-150 L 22,-190 M -6,-160 L 6,-160 L 10,-110 L 0,-96 L -10,-110 Z" ${st(c, 2.5)} fill="${fill}"/>` : ""}
    ${A}<circle cx="0" cy="-232" r="30" fill="${fill}" ${st(c)}/>${face}
    ${hat === "fedora" ? `<path d="M -52,-252 L 52,-252 M -30,-252 L -26,-286 C -10,-280 10,-280 26,-286 L 30,-252" ${st(c)} fill="${fill}"/><path d="M -28,-264 L 28,-264" ${st(c, 5)}/>` : ""}</g>`;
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


// ── part 2: the world in my head ───────────────────────────────────────────────────────────────────
const cloudPath = (cx, cy, rx, ry, n = 12) => { let d = ""; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI, am = (a0 + a1) / 2;
  const p0 = [cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry], p1 = [cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry], pc = [cx + Math.cos(am) * rx * 1.22, cy + Math.sin(am) * ry * 1.22];
  d += (i ? "" : `M ${p0[0].toFixed(1)},${p0[1].toFixed(1)} `) + `Q ${pc[0].toFixed(1)},${pc[1].toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} `; } return d + "Z"; };
const dream = `<rect x="40" y="170" width="1840" height="880" rx="60" fill="none" stroke="#9a9a9a" stroke-width="3" stroke-dasharray="16 14"/>${[[160, 260], [1760, 300], [260, 960], [1700, 940], [980, 220]].map(([x, y]) => `<path d="M ${x},${y - 16} L ${x + 5},${y - 5} L ${x + 16},${y} L ${x + 5},${y + 5} L ${x},${y + 16} L ${x - 5},${y + 5} L ${x - 16},${y} L ${x - 5},${y - 5} Z" fill="${WH}" class="spk"/>`).join("")}`;
const tower = (x, y, w, h) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#000" ${st()}/>${[...Array(Math.floor(h / 70))].map((_, r) => [...Array(Math.floor(w / 50))].map((_, c) => `<rect x="${-w / 2 + 16 + c * 50}" y="${-h + 20 + r * 70}" width="26" height="36" fill="none" ${st("#8a8a8a", 2)}/>`).join("")).join("")}</g>`;
const gun = (s = 1) => `<g transform="scale(${s})"><path d="M 0,0 L 90,0 L 90,22 L 34,22 L 30,56 L 8,56 L 12,22 L 0,22 Z" fill="#000" ${st()}/><path d="M 30,22 C 30,36 46,36 46,22" ${st()} fill="none"/></g>`;
const car = `<g><path d="M -260,0 L -260,-60 L -180,-70 L -110,-130 L 120,-130 L 190,-70 L 260,-60 L 260,0 Z" fill="#000" ${st()}/><path d="M -96,-118 L 110,-118 L 160,-72 L -150,-72 Z" fill="none" ${st("#8a8a8a", 2)}/><path d="M 10,-118 L 10,-72" ${st("#8a8a8a", 2)}/>
  ${[-160, 160].map((x) => `<circle cx="${x}" cy="0" r="40" fill="#000" ${st()}/><circle cx="${x}" cy="0" r="14" fill="none" ${st()}/>`).join("")}</g>`;
const bag = (x, y) => `<g transform="translate(${x},${y})"><path d="M -40,0 C -60,-30 -50,-80 -18,-96 L -26,-112 L 26,-112 L 18,-96 C 50,-80 60,-30 40,0 Z" fill="#000" ${st()}/><text x="0" y="-26" font-family="IRANSans" font-weight="900" font-size="44" fill="${WH}" text-anchor="middle">$</text></g>`;
const ceo = (pre) => `${tower(1500, 900, 300, 640)}<rect x="1360" y="220" width="280" height="44" fill="#000" ${st()}/><text x="1500" y="252" font-family="IRANSans" font-weight="900" font-size="30" fill="${WH}" text-anchor="middle">BIG CORP</text>
  <rect x="640" y="720" width="640" height="40" fill="#000" ${st()}/><path d="M 690,760 L 690,900 M 1230,760 L 1230,900" ${st()}/>
  ${at(960, 760, 1.0, man(pre + "ceo", { c: RED, tie: true, arms: "hips", mood: "happy" }), 'filter="url(#glowR)"')}
  <g transform="translate(700,700)"><rect x="0" y="-70" width="90" height="70" fill="#000" ${st()}/><path d="M 10,-14 L 34,-34 L 54,-24 L 80,-58" ${st()} fill="none"/></g>
  ${[[360, 0.7], [470, 0.7]].map(([x, s]) => at(x, 900, s, man(pre + "emp" + x, { tie: true, mood: "happy" }))).join("")}`;
const boss = (pre) => `<g transform="translate(1440,900)">${car}</g>${bag(330, 900)}${bag(420, 900)}
  ${at(820, 900, 1.0, man(pre + "boss", { c: RED, hat: "fedora", mood: "shades", arms: "hips" }), 'filter="url(#glowR)"')}
  ${[[560, -1], [1040, 1]].map(([x, d]) => `<g transform="translate(${x},900) scale(${0.85 * d},0.85)">${man(pre + "hm" + x, { hat: "fedora", mood: "shades", arms: "point" })}<g transform="translate(112,-222)">${gun(1)}</g></g>`).join("")}`;

// 6 · but more than what was going on out there, I was living in my head — he sits alone, a thought cloud grows; people pass by
S("s6", 31, 38.5, `${ground()}<rect x="760" y="820" width="400" height="30" fill="#000" ${st()}/><path d="M 790,850 L 790,900 M 1130,850 L 1130,900" ${st()}/>
  ${at(960, 900, 1.0, man("m6", { c: RED }), 'filter="url(#glowR)"')}
  ${[0, 1, 2].map((i) => `<circle class="s6-d" cx="${1010 + i * 40}" cy="${600 - i * 50}" r="${10 + i * 6}" fill="none" ${st()}/>`).join("")}
  <path id="s6-cloud" d="${cloudPath(1300, 330, 240, 130)}" fill="#000" ${st()} filter="url(#glow)"/>
  <g id="s6-in" opacity="0">${at(1300, 420, 0.45, man("m6in", { c: RED, arms: "up", mood: "happy" }), 'filter="url(#glowR)"')}${[[1200, 280], [1400, 260], [1420, 380]].map(([x, y]) => `<path d="M ${x},${y - 12} L ${x + 4},${y - 4} L ${x + 12},${y} L ${x + 4},${y + 4} L ${x},${y + 12} L ${x - 4},${y + 4} L ${x - 12},${y} L ${x - 4},${y - 4} Z" fill="${WH}"/>`).join("")}</g>
  <g id="s6-pass">${[0, 1, 2].map((i) => at(200 + i * 150, 900, 0.7, man("m6p" + i, { c: "#8a8a8a" }))).join("")}</g>`);
js.push(`tl.fromTo(".s6-d", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.3 }, 32.2);
  tl.fromTo("#s6-cloud", { scale: 0, transformOrigin: "1300px 330px" }, { scale: 1, transformOrigin: "1300px 330px", duration: 0.8, ease: "back.out(1.6)" }, 33.2);
  tl.to("#s6-in", { opacity: 1, duration: 0.6 }, 34.0);
  tl.fromTo("#s6-pass", { x: -300 }, { x: 1900, duration: 7.5, ease: "none" }, 31);`);

// 7 · in there, he was good at everything — we fly into the cloud: a dashed dream frame, sparkles, a glowing red figure
S("s7", 38.5, 43.5, `${dream}<circle cx="960" cy="560" r="230" fill="${RED}" opacity="0.06"/>${at(960, 880, 1.25, man("m7", { c: RED, arms: "up", mood: "happy" }), 'filter="url(#glowR)"')}
  ${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path class="s7-r" d="M ${960 + Math.cos(a) * 300},${590 + Math.sin(a) * 300} L ${960 + Math.cos(a) * 360},${590 + Math.sin(a) * 360}" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`; }).join("")}
  ${[["★", 650, 480], ["★", 1270, 460], ["★", 700, 760], ["★", 1220, 770]].map(([t, x, y]) => `<text class="s7-s" x="${x}" y="${y}" font-size="64" fill="${WH}" text-anchor="middle">${t}</text>`).join("")}`);
js.push(`tl.fromTo("#s7-z", { scale: 0.2, opacity: 0, transformOrigin: "960px 540px" }, { scale: 1, opacity: 1, transformOrigin: "960px 540px", duration: 0.8, ease: "power3.out" }, 38.5);
  tl.fromTo(".s7-r", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.05 }, 39.4); tl.fromTo(".s7-s", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.15, ease: "back.out(2)" }, 39.8);
  tl.to(".spk", { opacity: 0.2, duration: 0.4, yoyo: true, repeat: 7, stagger: 0.1 }, 38.8);`);

// 8 · I was someone important — on a stage under a spotlight, reporters' microphones reaching up, cameras flashing
const mic = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M 0,0 L 0,-140" ${st()}/><rect x="-16" y="-190" width="32" height="54" rx="16" fill="#000" ${st()}/></g>`;
S("s8", 43.5, 48.5, `${dream}<path d="M 900,170 L 1020,170 L 1160,800 L 760,800 Z" fill="${WH}" opacity="0.07"/><rect x="700" y="800" width="520" height="40" fill="#000" ${st()}/>
  ${at(960, 800, 1.0, man("m8", { c: RED, tie: true, arms: "up", mood: "happy" }), 'filter="url(#glowR)"')}
  ${[[620, 1000, 30], [760, 1010, 14], [1160, 1010, -14], [1300, 1000, -30]].map(([x, y, r]) => `<g class="s8-m">${mic(x, y, r)}</g>`).join("")}
  ${[[300, 980], [460, 1000], [1460, 1000], [1620, 980]].map(([x, y], i) => `<g class="s8-f">${at(x, y, 0.8, man("m8f" + i, { arms: "up", mood: "happy" }))}</g>`).join("")}
  ${[[420, 520], [1500, 500], [560, 420], [1380, 430]].map(([x, y]) => `<g class="s8-fl" transform="translate(${x},${y})"><path d="M 0,-40 L 10,-10 L 40,0 L 10,10 L 0,40 L -10,10 L -40,0 L -10,-10 Z" fill="${WH}" filter="url(#glow)"/></g>`).join("")}`);
js.push(`tl.fromTo(".s8-m", { y: 200 }, { y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 44.0); tl.fromTo(".s8-f", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1 }, 44.4);
  tl.fromTo(".s8-fl", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.12, yoyo: true, repeat: 1, stagger: 0.35 }, 45.0);`);

// 9 · the head of a big company — a tall tower with his company's name, a big desk, the chart going up, staff in ties
S("s9", 48.5, 54, `${dream}${ground(900, 120, 1800)}${ceo("a")}`);
js.push(`tl.fromTo("#s9-z", { opacity: 1 }, { opacity: 1, duration: 0.01 }, 48.5);`);

// 10 · the boss of a big gang — fedora and shades, two armed men, a black car, money bags
S("s10", 54, 59.5, `${dream}${ground(900, 120, 1800)}${boss("b")}`);

// 11 · there I was either very good or very bad — the boardroom on one side, the gang on the other
S("s11", 59.5, 65.5, `${dream}<path d="M 960,200 L 960,1020" ${st("#6a6a6a", 2)}/>
  <g transform="translate(0,90) scale(0.5) translate(20,300)">${ground(900, 300, 1800)}${ceo("c")}</g>
  <g transform="translate(960,90) scale(0.5) translate(-260,300)">${ground(900, 400, 1800)}${boss("d")}</g>
  <g id="s11-gl"><text x="480" y="300" font-family="IRANSans" font-weight="900" font-size="54" fill="${GREEN}" text-anchor="middle">خیلی خوب</text></g>
  <g id="s11-bl"><text x="1440" y="300" font-family="IRANSans" font-weight="900" font-size="54" fill="${RED}" text-anchor="middle">خیلی بد</text></g>`);
js.push(`tl.fromTo("#s11-gl", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 60.6); tl.fromTo("#s11-bl", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 62.0);`);

// 12 · I wasn't ordinary anymore — back to the scale from the start: the dot flies off the middle, «معمولی» is struck out
S("s12", 65.5, 73, `<path d="M 420,840 L 1500,840" ${st("#8a8a8a", 2)}/>${[420, 690, 960, 1230, 1500].map((x) => `<path d="M ${x},826 L ${x},854" ${st("#8a8a8a", 2)}/>`).join("")}
  ${label(420, 900, "خیلی خوب")}${label(1500, 900, "خیلی بد")}<g id="s12-ord">${label(960, 790, "معمولی", 40)}<path id="s12-strike" d="M 880,778 L 1040,778" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g>
  <circle id="s12-dot" cx="960" cy="840" r="16" fill="${RED}" filter="url(#glowR)"/>
  ${at(960, 1045, 0.5, man("m12", { c: RED, mood: "sad" }), 'filter="url(#glowR)"')}`);
js.push(`tl.fromTo("#s12-strike", { strokeDasharray: 170, strokeDashoffset: 170 }, { strokeDashoffset: 0, duration: 0.5 }, 68.0);
  tl.to("#s12-dot", { attr: { cx: 420 }, duration: 0.7, ease: "power2.inOut" }, 68.8); tl.to("#s12-dot", { attr: { cx: 1500 }, duration: 1.0, ease: "power2.inOut" }, 69.6);
  tl.to("#s12-ord", { opacity: 0.5, duration: 0.6 }, 70.8);`);

// every shot fades in and out softly; a slow push-in
for (const s of scenes) { js.push(`tl.fromTo("#${s.id}", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${s.t0}); tl.to("#${s.id}", { opacity: 0, duration: 0.4 }, ${(s.t1 - 0.4).toFixed(2)});`);
  if (!["s4", "s7"].includes(s.id)) js.push(`tl.fromTo("#${s.id}-z", { scale: 1 }, { scale: 1.04, transformOrigin: "960px 600px", duration: ${s.t1 - s.t0}, ease: "none" }, ${s.t0});`); }
// the titles, top centre, one per line
const titles = LINES.map(([t, , , big], i) => `<div class="t${big ? " big" : ""}" id="t${i}">${t}</div>`).join("");
LINES.forEach(([, a, b, big], i) => js.push(`tl.fromTo("#t${i}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${a + 0.2}); tl.to("#t${i}", { opacity: 0, duration: 0.4 }, ${b - 0.45});`));

const html = `<!doctype html>
<html lang="fa" data-resolution="landscape"><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Motevaset</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; }
#root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #000; } .L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }

.big { top: 470px !important; font-size: 96px !important; left: 0 !important; right: 0 !important; text-shadow: 0 0 30px rgba(255,255,255,0.35) !important; }
.t { position: absolute; left: 220px; right: 220px; top: 50px; line-height: 1.5; text-align: center; direction: rtl; font-family: "IRANSans"; font-weight: 900; font-size: 50px; color: #f4f4f4; opacity: 0; text-shadow: 0 0 18px rgba(255,255,255,0.25); }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${NDUR}" data-width="${W}" data-height="${H}">
${scenes.map((s) => `  <div class="clip L" data-start="${remap(s.t0)}" data-duration="${(remap(s.t1) - remap(s.t0)).toFixed(3)}" data-track-index="1"><svg class="L" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="glowR" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g id="${s.id}"><g id="${s.id}-z">${s.svg}</g></g></svg></div>`).join("\n")}
  <audio id="nar" class="clip" src="assets/audio/narr.mp3" data-start="${NS}" data-duration="33.68" data-track-index="3" data-volume="1"></audio>
  <div class="clip L" data-start="0" data-duration="${NDUR}" data-track-index="2"><div style="position:absolute;left:0;top:0;width:${W}px;height:190px;background:linear-gradient(#000 55%, rgba(0,0,0,0))"></div>${titles}</div>
</div>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  ${js.join("\n  ")}
  const outer = gsap.timeline({ paused: true }), MAP = ${JSON.stringify(MAP)};
  for (let i = 1; i < MAP.length; i++) outer.add(tl.tweenFromTo(MAP[i - 1][0], MAP[i][0], { duration: MAP[i][1] - MAP[i - 1][1], ease: "none", immediateRender: false }), MAP[i - 1][1]);
  window.__timelines["main"] = outer;
</script></body></html>`;
fs.writeFileSync("index.html", html);
console.log("ok", DUR);

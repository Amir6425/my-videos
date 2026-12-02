// The Osama short, first 20 s, in the reference's style (flat cartoon, thick outline, pastel rooms, a new picture every 1–4 s).
// No narration yet: the shots keep the reference's timing so a voice can be laid over them later.
import fs from "node:fs";
import { osama, head, body } from "../characters/osama.mjs";
import { courier, soldier, giraffe, desk, fly, phone, router, tumbleweed, K } from "../characters/cast.mjs";
const O = `stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
const NS = 0.15, SP = 1.1, T = (t) => +(NS + t / SP).toFixed(2);
const WORDS = JSON.parse(fs.readFileSync(new URL("./words.json", import.meta.url), "utf8")).map(([w, a, b]) => [w, T(a), T(b)]);
const DUR = +(T(22.24) + 0.6).toFixed(2);
const CUT = [0, T(4.2), T(8.1), T(12.1), T(13.55), T(14.6), T(17.1), T(19.4), T(20.12), DUR];
const cues = []; // sound effects, written to cues.json for make_sfx.py
// rooms
const blot = (n, seed, col, y0 = 0, y1 = 1920) => [...Array(n)].map((_, i) => `<ellipse cx="${(i * 389 + seed * 97) % 1080}" cy="${y0 + ((i * 211 + seed * 53) % (y1 - y0))}" rx="${60 + ((i * 37) % 70)}" ry="${14 + (i % 3) * 6}" fill="${col}"/>`).join("");
const creamWall = (seed = 1) => `<rect width="1080" height="1920" fill="#ebe3cf"/>${[180, 520, 860].map((x) => `<path d="M ${x},0 L ${x},1920" stroke="#d9cfb8" stroke-width="5"/>`).join("")}${blot(14, seed, "#ddd3bc")}`;
const greenWall = (seed = 2) => `<rect width="1080" height="1920" fill="#b9cdb4"/>${blot(10, seed, "#adc2a8")}`;
const floor = (y = 1640, col = "#c9a476") => `<rect y="${y}" width="1080" height="${1920 - y}" fill="${col}"/><path d="M 0,${y} L 1080,${y}" ${O}/>${[0, 1, 2].map((i) => `<path d="M 0,${y + 70 + i * 70} L 1080,${y + 70 + i * 70}" stroke="#b48d60" stroke-width="4"/>`).join("")}`;
const shadow = (x, y, rx = 200) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="26" fill="#000" opacity="0.12"/>`;
const vig = `<radialGradient id="vig" cx="50%" cy="48%" r="72%"><stop offset="0.65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2a1a" stop-opacity="0.35"/></radialGradient>`;
const deskFront = (w = 820) => `<g><rect x="${-w / 2}" y="0" width="${w}" height="44" rx="6" fill="#8a5a34" ${O}/><rect x="${-w / 2 + 24}" y="44" width="${w - 48}" height="400" fill="#7a4e2c" ${O}/>
  <rect x="${-w / 2 + 60}" y="80" width="${w / 2 - 90}" height="130" rx="8" fill="#86583a" ${O}/><rect x="30" y="80" width="${w / 2 - 90}" height="130" rx="8" fill="#86583a" ${O}/>
  <circle cx="${-w / 4 + 15}" cy="145" r="10" fill="${K}"/><circle cx="${w / 4 - 15}" cy="145" r="10" fill="${K}"/></g>`;
const clipAbove = (id, y) => `<clipPath id="${id}"><rect x="-2000" y="-2000" width="5000" height="${2000 + y}"/></clipPath>`;
const scenes = [];
const S = (id, t0, t1, svg) => scenes.push({ id, t0, t1, svg });
const js = [];

// 1 · You're Osama bin Laden, the most wanted man on earth — the WANTED poster slaps onto the wall
const W1 = WORDS;
const poster = `<g><path d="M -170,-230 L 172,-226 L 168,236 L -166,232 Z" fill="#000" opacity="0.18" transform="translate(10,12)"/>
  <path d="M -170,-230 L 172,-226 L 168,236 L -166,232 Z" fill="#efe1bd" ${O}/><path d="M -150,-210 L 150,-206 L 148,214 L -146,212 Z" fill="none" stroke="#c9b48a" stroke-width="4"/>
  <text x="0" y="-140" font-family="Anton" font-size="84" fill="#a8231c" text-anchor="middle" textLength="270" lengthAdjust="spacingAndGlyphs">WANTED</text>
  <rect x="-100" y="-118" width="200" height="200" fill="#e2d3ad" ${O}/><clipPath id="pc"><rect x="-96" y="-114" width="192" height="192"/></clipPath>
  <g clip-path="url(#pc)"><g transform="translate(0,4) scale(0.4)">${head("p1")}</g></g>
  <text x="0" y="122" font-family="Anton" font-size="34" fill="${K}" text-anchor="middle" textLength="200" lengthAdjust="spacingAndGlyphs">DEAD OR ALIVE</text>
  <text x="0" y="186" font-family="Anton" font-size="48" fill="#a8231c" text-anchor="middle" textLength="270" lengthAdjust="spacingAndGlyphs">$25,000,000</text>
  <circle cx="0" cy="-214" r="12" fill="#d6312a" ${O}/></g>`;
S("s1", CUT[0], CUT[1], `${creamWall(1)}${floor()}${shadow(540, 1600)}
  <g transform="translate(800,470) rotate(4)"><g id="s1-post">${poster}</g></g>
  <g transform="translate(470,690) scale(0.86)"><g id="s1-ob">${osama("o1")}</g></g>`);
js.push(`tl.fromTo("#s1-post", { scale: 2.2, opacity: 0, rotation: -14, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, rotation: 0, transformOrigin: "50% 50%", duration: 0.28, ease: "power3.in" }, ${T(1.62)});
  tl.to("#s1-post", { scale: 1.04, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, ${T(1.62) + 0.28});
  tl.fromTo("#s1-ob", { y: 0 }, { y: -6, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0);
  tl.set("#o1-lids", { opacity: 1 }, ${T(0.9)}); tl.set("#o1-lids", { opacity: 0 }, ${T(0.9) + 0.14});`);
cues.push(["slap", T(1.62) + 0.26]);

// 2 · …and your biggest enemy isn't an army — it's boredom: he slumps onto his folded arms, a fly circles
const arms = `<g><path d="M -250,40 C -150,10 -30,6 40,20" stroke="${K}" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M -250,40 C -150,10 -30,6 40,20" stroke="#f3f1ea" stroke-width="48" stroke-linecap="round" fill="none"/>
  <path d="M 250,40 C 150,10 30,6 -40,20" stroke="${K}" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M 250,40 C 150,10 30,6 -40,20" stroke="#f3f1ea" stroke-width="48" stroke-linecap="round" fill="none"/></g>`;
S("s2", CUT[1], CUT[2], `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s2-c", 1310)}<g clip-path="url(#s2-c)"><g transform="translate(540,830) scale(0.86)"><g id="s2-ob">${osama("o2")}</g></g></g>
  ${floor(1700)}<g transform="translate(540,1300)">${deskFront(820)}</g><g transform="translate(250,1300) scale(1.1)">${soldier}</g>
  <g transform="translate(540,1262)"><g id="s2-arms" opacity="0">${arms}</g></g>
  <g id="s2-fly" transform="translate(700,560)">${fly}</g>`);
js.push(`${[...Array(8)].map((_, k) => `tl.to("#s2-fly", { x: ${k % 2 ? -260 : 40}, y: ${(k % 3) * 60 - 40}, duration: 0.45, ease: "sine.inOut" }, ${(CUT[1] + k * 0.45).toFixed(2)});`).join(" ")}
  tl.set("#o2-lids", { opacity: 1 }, ${T(6.0)});
  tl.to("#s2-ob", { y: 420, duration: 0.42, ease: "power2.in" }, ${T(6.72)}); tl.to("#s2-arms", { opacity: 1, duration: 0.12 }, ${T(6.72) + 0.25});
  tl.to("#s2-ob", { y: 400, duration: 0.1, yoyo: true, repeat: 1 }, ${T(6.72) + 0.42});`);
cues.push(["thud", T(6.72) + 0.4]);

// 3 · You live in a million-dollar house in Abbottabad, Pakistan — price tag, then a map pin with the town's name
const house = `<g><rect x="-260" y="-520" width="520" height="520" fill="#f2efe6" ${O}/><path d="M -280,-520 L 280,-520" stroke="${K}" stroke-width="16"/>
  ${[0, 1, 2].map((r) => [-170, -60, 50, 160].map((x) => `<rect x="${x - 40}" y="${-470 + r * 160}" width="80" height="80" fill="#4e72a8" ${O}/>`).join("")).join("")}</g>`;
const wall = (y, h) => `<rect y="${y}" width="1080" height="${h}" fill="#e2d6b8" ${O}/>${blot(8, 7, "#d3c6a4", y + 20, y + h - 10)}<path d="M 0,${y - 18} ${[...Array(28)].map((_, i) => `L ${i * 40 + 20},${y - (i % 2 ? 40 : 8)}`).join(" ")} L 1080,${y - 18}" stroke="${K}" stroke-width="4" fill="none"/>`;
const tag = `<g><path d="M 0,-150 L 0,-46" stroke="${K}" stroke-width="5"/><path d="M -200,-46 L 150,-46 L 210,24 L 150,94 L -200,94 Z" fill="#f6c63a" ${O}/><circle cx="160" cy="24" r="13" fill="#fff" ${O}/>
  <text x="-28" y="50" font-family="Anton" font-size="66" fill="${K}" text-anchor="middle" textLength="290" lengthAdjust="spacingAndGlyphs">$1,000,000</text></g>`;
const pin = `<g><path d="M 0,0 C -60,-80 -70,-120 -70,-150 C -70,-190 -38,-222 0,-222 C 38,-222 70,-190 70,-150 C 70,-120 60,-80 0,0 Z" fill="#d6312a" ${O}/><circle cx="0" cy="-150" r="26" fill="#fff" ${O}/>
  <rect x="-210" y="-330" width="420" height="88" rx="44" fill="#fff" ${O}/><text x="0" y="-270" font-family="IRANSans" font-weight="900" font-size="46" fill="${K}" text-anchor="middle" direction="rtl">ابیت‌آباد، پاکستان</text></g>`;
S("s3", CUT[2], CUT[3], `<rect width="1080" height="1920" fill="#cfe3e8"/><path d="M 0,700 C 200,600 420,640 600,560 C 780,480 920,540 1080,500 L 1080,1920 L 0,1920 Z" fill="#9cc08f" ${O}/>
  ${[[180, 640], [300, 610], [880, 540]].map(([x, y]) => `<path d="M ${x},${y} l -18,40 l 36,0 Z" fill="#5f8f5a" stroke="${K}" stroke-width="4"/>`).join("")}
  <g transform="translate(560,1230)">${house}</g>${wall(1180, 360)}<rect x="80" y="1300" width="150" height="240" fill="#3d5a73" ${O}/>
  <rect y="1540" width="1080" height="380" fill="#cdb48a"/><path d="M 0,1540 L 1080,1540" ${O}/>
  <g transform="translate(820,700)"><g id="s3-tag">${tag}</g></g><g transform="translate(330,690)"><g id="s3-pin">${pin}</g></g>`);
js.push(`tl.fromTo("#s3-tag", { scale: 0, rotation: 30, transformOrigin: "0px -150px" }, { scale: 1, rotation: 0, transformOrigin: "0px -150px", duration: 0.45, ease: "back.out(2)" }, ${T(8.72)});
  tl.to("#s3-tag", { rotation: -5, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: "0px -150px" }, ${T(8.72) + 0.45});
  tl.fromTo("#s3-pin", { y: -500, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "bounce.out" }, ${T(9.92)});`);
cues.push(["pop", T(8.72)], ["pop", T(9.92) + 0.2]);

// 4 · walls five metres high — a giraffe for scale, the camera tilts up its neck
S("s4", CUT[3], CUT[4], `<g id="s4-cam"><rect width="1080" height="3200" fill="#cfe3e8"/><rect y="600" width="1080" height="2600" fill="#e2d6b8" ${O}/>${blot(16, 9, "#d3c6a4", 640, 3100)}
  <path d="M 0,582 ${[...Array(28)].map((_, i) => `L ${i * 40 + 20},${600 - (i % 2 ? 40 : 8)}`).join(" ")} L 1080,582" stroke="${K}" stroke-width="5" fill="none"/>
  <rect y="3000" width="1080" height="200" fill="#cdb48a"/><g transform="translate(330,3020) scale(1.85)">${giraffe()}</g></g>`);
js.push(`tl.fromTo("#s4-cam", { y: -1280 }, { y: 0, duration: ${(CUT[4] - CUT[3] - 0.05).toFixed(2)}, ease: "power2.inOut" }, ${CUT[3]});`);
cues.push(["whoosh", CUT[3]]);

// 5 · barbed wire — close on the top of the wall
const coil = (x) => `<g transform="translate(${x},0)"><ellipse cx="0" cy="0" rx="70" ry="54" fill="none" stroke="${K}" stroke-width="7"/>${[-50, -10, 30].map((d) => `<path d="M ${d},-50 l 10,-14 M ${d - 6},-58 l 22,8 M ${d + 6},48 l 10,14 M ${d},56 l 22,-6" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g>`;
S("s5", CUT[4], CUT[5], `<rect width="1080" height="1920" fill="#cfe3e8"/><path d="M 0,700 C 300,640 700,680 1080,620 L 1080,1920 L 0,1920 Z" fill="#9cc08f"/>
  <g id="s5-cam"><rect x="-200" y="980" width="1700" height="940" fill="#e2d6b8" ${O}/>${blot(8, 4, "#d3c6a4", 1040, 1900)}<rect x="-200" y="940" width="1700" height="60" fill="#cfc2a2" ${O}/>
  <g transform="translate(0,880)">${[-160, -20, 120, 260, 400, 540, 680, 820, 960, 1100, 1240].map(coil).join("")}</g>
  ${[-100, 260, 620, 980, 1340].map((x) => `<rect x="${x}" y="780" width="16" height="170" fill="#6a6a6a" ${O}/>`).join("")}</g>`);
js.push(`tl.fromTo("#s5-cam", { x: 0 }, { x: -260, duration: ${(CUT[5] - CUT[4]).toFixed(2)}, ease: "none" }, ${CUT[4]});`);

// 6 · windows nobody can see through — the courier squints at the frosted glass
S("s6", CUT[5], CUT[6], `${creamWall(5)}${floor(1700)}<g transform="translate(700,640)"><rect x="-170" y="-260" width="340" height="520" fill="#8a5a34" ${O}/><rect x="-140" y="-230" width="280" height="460" fill="#dfe6ea" ${O}/>
  <path d="M 0,-230 L 0,230" ${O}/>${[[-70, -120], [70, -40], [-60, 80], [60, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="70" fill="#c3ccd2"/>`).join("")}</g>
  ${shadow(330, 1690, 170)}<g transform="translate(330,930) scale(0.95)">${courier("c6")}</g>`);
js.push(`tl.to("#c6-arm", { rotation: 8, transformOrigin: "136px 206px", duration: 0.18, yoyo: true, repeat: 9, ease: "sine.inOut" }, ${CUT[5] + 0.1});`);

// 7 · no internet, no phone line — a red X over the router, then the phone's cord snipped
S("s7", CUT[6], CUT[7], `<g id="s7-cam"><rect x="-100" y="0" width="2500" height="1920" fill="#b9cdb4"/>${blot(10, 6, "#adc2a8")}<g transform="translate(1080,0)">${blot(10, 11, "#adc2a8")}</g><rect x="-100" y="1240" width="2400" height="30" fill="#8a5a34" ${O}/>
  <g transform="translate(400,1240)">${router()}</g><g id="s7-x"><path d="M 300,1030 L 500,1230 M 500,1030 L 300,1230" stroke="#d6312a" stroke-width="26" stroke-linecap="round"/></g>
  <g transform="translate(1440,1240)">${phone()}</g><path d="M 1560,1200 C 1640,1210 1660,1260 1700,1262" stroke="${K}" stroke-width="7" fill="none"/>
  <path d="M 1760,1262 C 1800,1262 1840,1250 2300,1250" stroke="${K}" stroke-width="7" fill="none"/><path id="s7-cut" d="M 1712,1240 l 36,40 M 1748,1240 l -36,40" stroke="#d6312a" stroke-width="8" stroke-linecap="round"/></g>`);
js.push(`tl.fromTo("#s7-x path", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, ${T(17.28)});
  tl.to("#s7-cam", { x: -1060, duration: 0.45, ease: "power2.inOut" }, ${T(17.9)});
  tl.fromTo("#s7-cut", { opacity: 0, scale: 0.3, transformOrigin: "1730px 1260px" }, { opacity: 1, scale: 1, transformOrigin: "1730px 1260px", duration: 0.2, ease: "back.out(3)" }, ${T(18.68)});`);
cues.push(["pop", T(17.28)], ["whoosh", T(17.9)], ["snip", T(18.68)]);

// 8 · …nothing. An empty room, Osama on a stool, a tumbleweed rolls by
S("s8", CUT[7], CUT[8], `${greenWall(8)}${floor(1500, "#a77b52")}<rect x="760" y="560" width="160" height="220" fill="#dfe6ea" ${O}/>
  <g transform="translate(760,1500)"><rect x="-70" y="-180" width="140" height="22" fill="#8a5a34" ${O}/><path d="M -50,-158 L -60,0 M 50,-158 L 60,0" ${O}/></g>
  ${clipAbove("s8-c", 1328)}<g clip-path="url(#s8-c)"><g transform="translate(760,1040) scale(0.36)">${osama("o8")}</g></g><g transform="translate(0,1430)"><g id="s8-tw">${tumbleweed("s8-twi")}</g></g>`);
js.push(`tl.fromTo("#s8-tw", { x: -120 }, { x: 1250, duration: ${(CUT[8] - CUT[7]).toFixed(2)}, ease: "none" }, ${CUT[7]}); tl.fromTo("#s8-twi", { rotation: 0 }, { rotation: 400, svgOrigin: "0 0", duration: ${(CUT[8] - CUT[7]).toFixed(2)}, ease: "none" }, ${CUT[7]});`);
cues.push(["wind", CUT[7]]);

// 9 · Want to send a message? Write it down — his arm moves the pen across the paper
const SH = [678, 1062];
S("s9", CUT[8], CUT[9], `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s9-c", 1310)}<g clip-path="url(#s9-c)"><g transform="translate(540,830) scale(0.86)"><g transform="translate(0,170)">${body("o9").replace(/<path d="M 160,100 C 196,200[\s\S]*?<circle cx="188" cy="440"[^>]*>/, "")}</g><g transform="rotate(6) translate(0,24)">${head("o9")}</g></g></g>
  ${floor(1700)}<g transform="translate(540,1300)">${deskFront(820)}</g>
  <g transform="translate(560,1262) rotate(-4)"><rect x="-230" y="-70" width="460" height="120" fill="#fbf8ef" ${O}/>
    <path id="s9-ink" d="M -200,-30 c 20,-18 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 M -200,14 c 20,-18 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0" stroke="#2c4fa0" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <path id="s9-arm" d="M ${SH[0]},${SH[1]} Q 760,1180 600,1240" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path id="s9-arm2" d="M ${SH[0]},${SH[1]} Q 760,1180 600,1240" stroke="#f3f1ea" stroke-width="20" fill="none" stroke-linecap="round"/>
  <g id="s9-pen" transform="translate(600,1240)"><path d="M -6,4 L 14,-110 L 30,-106 L 10,8 Z" fill="#2c4fa0" ${O}/><circle cx="0" cy="12" r="22" fill="#c8925f" stroke="${K}" stroke-width="6"/></g>`);
js.push(`(function () { const o = { x: 0, y: 0 }; const a = document.getElementById("s9-arm"), b = document.getElementById("s9-arm2"), p = document.getElementById("s9-pen");
    const put = () => { const hx = 380 + o.x, hy = 1232 + o.y, d = "M ${SH[0]},${SH[1]} Q " + (hx + 300) + "," + (hy - 40) + " " + hx + "," + hy; a.setAttribute("d", d); b.setAttribute("d", d); p.setAttribute("transform", "translate(" + hx + "," + hy + ")"); };
    const pts = [[0, 0], [60, 8], [120, -6], [180, 8], [240, -6], [300, 8], [360, -6], [0, 44], [60, 52], [120, 38], [180, 52], [240, 40]];
    tl.set(o, { x: 0, y: 0, onUpdate: put, onComplete: put }, ${CUT[8]});
    pts.forEach(([x, y], k) => tl.to(o, { x, y, duration: 0.11, ease: "none", onUpdate: put }, ${(T(21.0)).toFixed(2)} + k * 0.11)); })();
  tl.fromTo("#s9-ink", { strokeDasharray: 1300, strokeDashoffset: 1300 }, { strokeDashoffset: 0, duration: 1.32, ease: "none" }, ${T(21.0)});`);
cues.push(["scribble", T(21.0)]);
for (const c of CUT.slice(1, -1)) cues.push(["swish", c - 0.06]);

// captions: 2–3 words a page, the word being spoken turns yellow (reference style)
const pages = []; let cur = [];
WORDS.forEach((w, i) => { const len = cur.reduce((n, j) => n + WORDS[j][0].length, 0); if (cur.length && len + w[0].length > 17) { pages.push(cur); cur = []; } cur.push(i); const end = /[.،؛…!؟]$/.test(w[0]); if (cur.length >= 3 || end || i === WORDS.length - 1) { pages.push(cur); cur = []; } });
const capHTML = pages.map((pg, k) => `<div class="cap" id="cp${k}">${pg.map((i) => `<span class="w" id="w${i}">${WORDS[i][0]}</span>`).join(" ")}</div>`).join("");
pages.forEach((pg, k) => { const a = WORDS[pg[0]][1], b = k + 1 < pages.length ? WORDS[pages[k + 1][0]][1] : DUR;
  js.push(`tl.set("#cp${k}", { opacity: 1 }, ${a}); tl.set("#cp${k}", { opacity: 0 }, ${b});` + pg.map((i, j) => `tl.set("#w${i}", { color: "#ffd23a", scale: 1.08 }, ${WORDS[i][1]}); tl.set("#w${i}", { color: "#ffffff", scale: 1 }, ${j + 1 < pg.length ? WORDS[pg[j + 1]][1] : b});`).join(" ")); });

// every shot: a slow push-in, like the reference
for (const s of scenes) if (!["s4", "s5", "s7"].includes(s.id)) js.push(`tl.fromTo("#${s.id}-z", { scale: 1.0 }, { scale: 1.07, transformOrigin: "540px 900px", duration: ${(s.t1 - s.t0).toFixed(2)}, ease: "none" }, ${s.t0});`);

const html = `<!doctype html>
<html lang="en" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" /><title>Osama Short</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "Anton"; src: url('assets/fonts/Anton.ttf') format('truetype'); }
@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
.cap { position: absolute; left: 70px; right: 70px; top: 1480px; text-align: center; direction: rtl; opacity: 0; font-family: "IRANSans"; font-weight: 900; font-size: 82px; line-height: 1.3; color: #fff;
  -webkit-text-stroke: 10px #1b1715; paint-order: stroke fill; text-shadow: 0 6px 0 rgba(0,0,0,0.35); }
.cap .w { display: inline-block; margin: 0 6px; }
* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; } .L { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${scenes.map((s) => `  <div id="${s.id}" class="clip L" data-start="${s.t0}" data-duration="${(s.t1 - s.t0).toFixed(2)}" data-track-index="1"><svg class="L" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" overflow="hidden"><defs>${vig}</defs><g id="${s.id}-z">${s.svg}</g><rect width="1080" height="1920" fill="url(#vig)"/></svg></div>`).join("\n")}
  <div id="caps" class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${capHTML}</div>
  <audio id="nar" class="clip" src="assets/audio/narr.mp3" data-start="${NS}" data-duration="20.19" data-track-index="4" data-volume="1"></audio>
  <audio id="mus" class="clip" src="assets/audio/music.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="0.22"></audio>
  <audio id="sfx" class="clip" src="assets/audio/sfx.mp3" data-start="0" data-duration="${DUR}" data-track-index="5" data-volume="0.5"></audio>
</div>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  ${js.join("\n  ").replace(/tl\.to\("#s2-fly", \{ motionPath: undefined \}, 3\.6\);/, "")}
  window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html);
fs.writeFileSync("cues.json", JSON.stringify({ dur: DUR, cues }));
console.log("ok", scenes.length, "shots");

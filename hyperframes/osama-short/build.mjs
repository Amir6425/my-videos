// The Osama short, first 20 s, in the reference's style (flat cartoon, thick outline, pastel rooms, a new picture every 1–4 s).
// No narration yet: the shots keep the reference's timing so a voice can be laid over them later.
import fs from "node:fs";
import { osama, head, body } from "../characters/osama.mjs";
import { courier, soldier, giraffe, desk, fly, phone, router, tumbleweed, agent, wifi, K } from "../characters/cast.mjs";
const O = `stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
const NS = 0.15, SP = 1.1, T = (t) => +(NS + t / SP).toFixed(2);
const WORDS = JSON.parse(fs.readFileSync(new URL("./words.json", import.meta.url), "utf8")).map(([w, a, b]) => [w, T(a), T(b)]);
const Bt = (t) => T(20.06 + t), G = { grey: true }, BK = { angry: false };
const DUR = +(Bt(52.4) + 0.8).toFixed(2);
const CUT = [0, T(4.2), T(8.1), T(12.1), T(13.55), T(14.6), T(17.1), T(19.4), T(20.12), Bt(2.56), Bt(4.16), Bt(5.6), Bt(8.56), Bt(10.88), Bt(12.12), Bt(17.52), Bt(19.547), Bt(21.16), Bt(23.12), Bt(25.08), Bt(28.93), Bt(31.8), Bt(33.96), Bt(36.28), Bt(39.67), Bt(42.44), Bt(46.31), Bt(47.4), Bt(48.2), Bt(49.0), Bt(50.04), DUR];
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
  <g clip-path="url(#pc)"><g transform="translate(0,4) scale(0.4)">${head("p1", G)}</g></g>
  <text x="0" y="122" font-family="Anton" font-size="34" fill="${K}" text-anchor="middle" textLength="200" lengthAdjust="spacingAndGlyphs">DEAD OR ALIVE</text>
  <text x="0" y="186" font-family="Anton" font-size="48" fill="#a8231c" text-anchor="middle" textLength="270" lengthAdjust="spacingAndGlyphs">$25,000,000</text>
  <circle cx="0" cy="-214" r="12" fill="#d6312a" ${O}/></g>`;
S("s1", CUT[0], CUT[1], `${creamWall(1)}${floor()}${shadow(540, 1600)}
  <g transform="translate(800,470) rotate(4)"><g id="s1-post">${poster}</g></g>
  <g transform="translate(470,690) scale(0.86)"><g id="s1-ob">${osama("o1", G)}</g></g>`);
js.push(`tl.fromTo("#s1-post", { scale: 2.2, opacity: 0, rotation: -14, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, rotation: 0, transformOrigin: "50% 50%", duration: 0.28, ease: "power3.in" }, ${T(1.62)});
  tl.to("#s1-post", { scale: 1.04, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, ${T(1.62) + 0.28});
  tl.fromTo("#s1-ob", { y: 0 }, { y: -6, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0);
  tl.set("#o1-lids", { opacity: 1 }, ${T(0.9)}); tl.set("#o1-lids", { opacity: 0 }, ${T(0.9) + 0.14});`);
cues.push(["slap", T(1.62) + 0.26]);

// 2 · …and your biggest enemy isn't an army — it's boredom: he slumps onto his folded arms, a fly circles
const arms = `<g><path d="M -250,40 C -150,10 -30,6 40,20" stroke="${K}" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M -250,40 C -150,10 -30,6 40,20" stroke="#f3f1ea" stroke-width="48" stroke-linecap="round" fill="none"/>
  <path d="M 250,40 C 150,10 30,6 -40,20" stroke="${K}" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M 250,40 C 150,10 30,6 -40,20" stroke="#f3f1ea" stroke-width="48" stroke-linecap="round" fill="none"/></g>`;
S("s2", CUT[1], CUT[2], `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s2-c", 1310)}<g clip-path="url(#s2-c)"><g transform="translate(540,830) scale(0.86)"><g id="s2-ob">${osama("o2", G)}</g></g></g>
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
  ${clipAbove("s8-c", 1328)}<g clip-path="url(#s8-c)"><g transform="translate(760,1040) scale(0.36)">${osama("o8", G)}</g></g><g transform="translate(0,1430)"><g id="s8-tw">${tumbleweed("s8-twi")}</g></g>`);
js.push(`tl.fromTo("#s8-tw", { x: -120 }, { x: 1250, duration: ${(CUT[8] - CUT[7]).toFixed(2)}, ease: "none" }, ${CUT[7]}); tl.fromTo("#s8-twi", { rotation: 0 }, { rotation: 400, svgOrigin: "0 0", duration: ${(CUT[8] - CUT[7]).toFixed(2)}, ease: "none" }, ${CUT[7]});`);
cues.push(["wind", CUT[7]]);

// 9 · Want to send a message? Write it down — his arm moves the pen across the paper
const SH = [678, 1062];
S("s9", CUT[8], CUT[9], `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s9-c", 1310)}<g clip-path="url(#s9-c)"><g transform="translate(540,830) scale(0.86)"><g transform="translate(0,170)">${body("o9").replace(/<path d="M 160,100 C 196,200[\s\S]*?<circle cx="188" cy="440"[^>]*>/, "")}</g><g transform="rotate(6) translate(0,24)">${head("o9", G)}</g></g></g>
  ${floor(1700)}<g transform="translate(540,1300)">${deskFront(820)}</g>
  <g transform="translate(560,1262) rotate(-4)"><rect x="-230" y="-70" width="460" height="120" fill="#fbf8ef" ${O}/>
    <path id="s9-ink" d="M -200,-30 c 20,-18 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0 M -200,14 c 20,-18 40,18 60,0 s 40,18 60,0 s 40,18 60,0 s 40,18 60,0" stroke="#2c4fa0" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <path id="s9-arm" d="M ${SH[0]},${SH[1]} Q 760,1180 600,1240" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path id="s9-arm2" d="M ${SH[0]},${SH[1]} Q 760,1180 600,1240" stroke="#f3f1ea" stroke-width="20" fill="none" stroke-linecap="round"/>
  <g id="s9-pen" transform="translate(600,1240)"><path d="M -6,4 L 14,-110 L 30,-106 L 10,8 Z" fill="#2c4fa0" ${O}/><circle cx="0" cy="12" r="22" fill="#c8925f" stroke="${K}" stroke-width="6"/></g>`);
js.push(`(function () { const o = { x: 0, y: 0 }; const a = document.getElementById("s9-arm"), b = document.getElementById("s9-arm2"), p = document.getElementById("s9-pen");
    const put = () => { const hx = 380 + o.x, hy = 1232 + o.y, d = "M ${SH[0]},${SH[1]} Q " + (hx + 300) + "," + (hy - 40) + " " + hx + "," + hy; a.setAttribute("d", d); b.setAttribute("d", d); p.setAttribute("transform", "translate(" + hx + "," + hy + ")"); };
    const pts = [[0, 0], [60, 8], [120, -6], [180, 8], [240, -6], [300, 8], [360, -6], [0, 44], [60, 52], [120, 38], [180, 52], [240, 40]];
    tl.set(o, { x: 0, y: 0, onUpdate: put, onComplete: put }, ${CUT[8]});
    pts.forEach(([x, y], k) => tl.to(o, { x, y, duration: 0.11, ease: "none", onUpdate: put }, ${Bt(1.6).toFixed(2)} + k * 0.11)); })();
  tl.fromTo("#s9-ink", { strokeDasharray: 1300, strokeDashoffset: 1300 }, { strokeDashoffset: 0, duration: 1.32, ease: "none" }, ${Bt(1.6)});`);
cues.push(["scribble", Bt(1.6)]);
for (const c of CUT.slice(1, -1)) cues.push(["swish", c - 0.06]);

// ── part 2 ─────────────────────────────────────────────────────────────────────────────────────────
const sc = (n) => [CUT[n - 1], CUT[n]];
const darkRoom = (top = "#2c3550", bot = "#1c2236") => `<defs><linearGradient id="dr${top.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#dr${top.slice(1)})"/>`;
const BLK = {}; // black beard (after the dye)
// 10 · …hand it to a courier — the paper goes from Osama's hand to the courier's; the courier hurries off
S("s10", ...sc(10), `${creamWall(4)}${floor()}${shadow(260, 1620, 160)}${shadow(760, 1600)}
  <g transform="translate(760,690) scale(0.86)">${osama("o10", G)}</g>
  <g id="s10-cu"><g transform="translate(250,930) scale(0.95)">${courier("c10")}</g></g>
  <g id="s10-pp"><rect x="-40" y="-28" width="80" height="56" fill="#fbf8ef" stroke="${K}" stroke-width="5" transform="rotate(-8)"/></g>`);
js.push(`tl.set("#c10-arm", { rotation: 100, transformOrigin: "136px 206px" }, ${CUT[9]});
  tl.fromTo("#s10-pp", { x: 600, y: 1210 }, { x: 600, y: 1210, duration: 0.01 }, ${CUT[9]});
  tl.to("#s10-pp", { x: 610, y: 1160, rotation: 10, duration: 0.35, ease: "power2.out" }, ${Bt(2.9)});
  tl.to(["#s10-cu", "#s10-pp"], { x: "-=700", duration: 0.5, ease: "power2.in" }, ${Bt(3.6)});`);
cues.push(["swish", Bt(3.6)]);

// 11 · …and wait — the calendar flips from 1 to 29
S("s11", ...sc(11), `${creamWall(6)}${floor()}${shadow(740, 1600)}
  <g transform="translate(330,560)"><rect x="-150" y="-170" width="300" height="340" rx="14" fill="#fbf8ef" ${O}/><rect x="-150" y="-170" width="300" height="80" rx="14" fill="#d6312a" ${O}/>
    <circle cx="-80" cy="-176" r="12" fill="${K}"/><circle cx="80" cy="-176" r="12" fill="${K}"/>
    <text id="s11-d" x="0" y="110" font-family="Anton" font-size="190" fill="${K}" text-anchor="middle">1</text></g>
  <g transform="translate(740,690) scale(0.86)">${osama("o11", G)}</g>`);
js.push(`(function () { const el = document.getElementById("s11-d"); const o = { d: 1 };
    tl.fromTo(o, { d: 1 }, { d: 29, duration: ${(CUT[11] - CUT[10] - 0.3).toFixed(2)}, ease: "power1.in", onUpdate() { el.textContent = Math.round(o.d); } }, ${CUT[10] + 0.15}); })();
  tl.set("#o11-lids", { opacity: 1 }, ${CUT[10] + 0.6}); tl.set("#o11-lids", { opacity: 0 }, ${CUT[10] + 0.75});`);

// 12 · Taking the trash out? Not you — the garbage truck rolls past every house but yours
const bin = `<g><rect x="-34" y="-90" width="68" height="90" rx="6" fill="#3f8a4a" ${O}/><rect x="-40" y="-104" width="80" height="18" rx="6" fill="#2f6e3a" ${O}/></g>`;
const truck = `<g><rect x="-330" y="-230" width="420" height="200" rx="10" fill="#3f8a4a" ${O}/>${[-260, -170, -80, 10].map((x) => `<path d="M ${x},-210 L ${x},-50" stroke="#2f6e3a" stroke-width="8"/>`).join("")}
  <path d="M 90,-30 L 90,-180 L 200,-180 L 250,-110 L 250,-30 Z" fill="#f6c63a" ${O}/><path d="M 110,-165 L 190,-165 L 228,-112 L 110,-112 Z" fill="#9fd4f0" ${O}/>
  ${[-240, -60, 180].map((x) => `<g transform="translate(${x},-20)"><circle r="44" fill="#222" ${O}/><circle r="16" fill="#aaa"/></g>`).join("")}</g>`;
const townHouse = (x, col) => `<g transform="translate(${x},1290)"><rect x="-130" y="-420" width="260" height="420" fill="${col}" ${O}/>${[[-70, -340], [30, -340], [-70, -200], [30, -200]].map(([a, b]) => `<rect x="${a}" y="${b}" width="60" height="80" fill="#4e72a8" ${O}/>`).join("")}<rect x="-30" y="-110" width="60" height="110" fill="#6a4a30" ${O}/></g>`;
S("s12", ...sc(12), `<rect width="1080" height="1920" fill="#cfe3e8"/>${townHouse(130, "#e8d8b8")}${townHouse(410, "#d9c7a4")}
  <rect x="560" y="900" width="560" height="390" fill="#e2d6b8" ${O}/><path d="M 560,882 ${[...Array(14)].map((_, i) => `L ${580 + i * 40},${900 - (i % 2 ? 40 : 8)}`).join(" ")} L 1100,882" stroke="${K}" stroke-width="4" fill="none"/><rect x="760" y="1100" width="140" height="190" fill="#3d5a73" ${O}/>
  <g transform="translate(240,1300)">${bin}</g><g transform="translate(520,1300)">${bin}</g>
  <rect y="1290" width="1080" height="80" fill="#cdbfa0" ${O}/><rect y="1370" width="1080" height="550" fill="#8a8a8e"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${i * 240 + 40}" y="1600" width="140" height="16" fill="#eee"/>`).join("")}
  <g transform="translate(-500,1560)"><g id="s12-tr">${truck}</g></g>`);
js.push(`tl.to("#s12-tr", { x: 2100, duration: ${(CUT[12] - CUT[11]).toFixed(2)}, ease: "none" }, ${CUT[11]});
  tl.to("#s12-tr", { y: -6, duration: 0.18, yoyo: true, repeat: ${Math.floor((CUT[12] - CUT[11]) / 0.18)}, ease: "sine.inOut" }, ${CUT[11]});`);
cues.push(["truck", CUT[11]]);

// 13 · You burn your garbage in the yard — a fire in a barrel, smoke climbing over the wall
const fireG = (id) => `<g id="${id}">${[[-50, 1], [0, 1.25], [50, 0.95]].map(([x, s], i) => `<g transform="translate(${x},0)"><path class="${id}-f" d="M -40,0 C -46,-60 -10,-90 0,-${150 * s} C 10,-90 46,-60 40,0 Z" fill="${i === 1 ? "#f6a43a" : "#f37a2a"}" ${O}/><path d="M -18,0 C -20,-30 -6,-50 0,-${70 * s} C 6,-50 20,-30 18,0 Z" fill="#f9d64a"/></g>`).join("")}</g>`;
S("s13", ...sc(13), `<rect width="1080" height="1920" fill="#cfe3e8"/>${wall(820, 900)}<rect y="1640" width="1080" height="280" fill="#cdb48a"/><path d="M 0,1640 L 1080,1640" ${O}/>
  ${[0, 1, 2, 3, 4].map((i) => `<circle class="s13-sm" cx="740" cy="1360" r="${60 + i * 10}" fill="#e8e8ea" opacity="0"/>`).join("")}
  ${shadow(330, 1650, 170)}<g transform="translate(330,740) scale(0.86)">${osama("o13", G)}</g><path d="M 500,1130 L 680,1420" stroke="#6a4a30" stroke-width="14" stroke-linecap="round"/>
  <g transform="translate(740,1650)"><rect x="-110" y="-200" width="220" height="200" fill="#6e6e74" ${O}/><path d="M -110,-140 L 110,-140 M -110,-70 L 110,-70" stroke="${K}" stroke-width="5"/><g transform="translate(0,-196)">${fireG("s13-fire")}</g></g>`);
js.push(`tl.to(".s13-fire-f", { scaleY: 0.82, transformOrigin: "50% 100%", duration: 0.14, yoyo: true, repeat: ${Math.ceil((CUT[13] - CUT[12]) / 0.14)}, ease: "sine.inOut", stagger: 0.05 }, ${CUT[12]});
  ${[0, 1, 2, 3, 4].map((i) => `tl.fromTo(".s13-sm:nth-of-type(${i + 1})", { opacity: 0.9, y: 0, x: 0, scale: 0.6 }, { opacity: 0, y: -900, x: ${40 + i * 20}, scale: 1.6, duration: 1.6, ease: "none", repeat: 1 }, ${(CUT[12] + i * 0.32).toFixed(2)});`).join(" ")}`);
cues.push(["fire", CUT[12]]);

// 14 · Want to watch a movie? — a dark room, an old TV full of static
const tv = (id, screen = "") => `<g><rect x="-230" y="-190" width="460" height="360" rx="30" fill="#5a4a3e" ${O}/><rect x="-190" y="-150" width="300" height="270" rx="24" fill="#20262c" ${O}/>
  <clipPath id="${id}-cl"><rect x="-186" y="-146" width="292" height="262" rx="22"/></clipPath><g clip-path="url(#${id}-cl)"><g transform="translate(-40,-15)">${screen}</g></g>
  <circle cx="160" cy="-80" r="22" fill="#3a2e26" ${O}/><circle cx="160" cy="0" r="22" fill="#3a2e26" ${O}/><path d="M -60,-190 L -140,-330 M 20,-190 L 110,-340" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
  <rect x="-200" y="170" width="400" height="160" fill="#5a4030" ${O}/></g>`;
const staticLines = (id) => `<g id="${id}">${[...Array(30)].map((_, i) => `<rect x="${-140 + ((i * 53) % 200)}" y="${-130 + i * 18}" width="${30 + ((i * 37) % 90)}" height="6" fill="#cfd6dc" opacity="0.8"/>`).join("")}</g>`;
S("s14", ...sc(14), `${darkRoom()}<rect y="1500" width="1080" height="420" fill="#3a2a22"/><g transform="translate(540,1000) scale(1.5)">${tv("s14tv", staticLines("s14-st"))}</g>`);
js.push(`tl.fromTo("#s14-st", { y: 0 }, { y: 60, duration: 0.12, repeat: ${Math.ceil((CUT[14] - CUT[13]) / 0.12)}, ease: "none" }, ${CUT[13]});`);

// 15 · You sit on the floor under a blanket, flipping channels… to watch yourself on the news
const news = `<g><rect x="-150" y="-140" width="300" height="290" fill="#1e3a6a"/><g transform="translate(0,-20) scale(0.32)">${head("tvh", G)}</g><rect x="-150" y="70" width="300" height="70" fill="#c4302a"/>
  <text x="0" y="118" font-family="IRANSans" font-weight="900" font-size="38" fill="#fff" text-anchor="middle" direction="rtl">خبر فوری</text></g>`;
const chan = (c, i) => `<rect class="s15-ch" x="-150" y="-140" width="300" height="290" fill="${c}" opacity="${i ? 0 : 1}"/>`;
const blanketOsama = (p) => `<g><path d="M -330,520 C -340,200 -200,80 0,80 C 200,80 340,200 330,520 Z" fill="#8a5a34" ${O}/><path d="M -200,200 C -150,300 -150,420 -170,520 M 120,180 C 160,300 170,420 150,520" stroke="#6e4426" stroke-width="10" fill="none"/>
  <g transform="translate(-10,-90) scale(0.9)">${head(p, { grey: true, beanie: true })}</g>
  <g transform="translate(-170,300) rotate(-20)"><rect x="-26" y="-60" width="52" height="120" rx="12" fill="#2a2a2e" ${O}/><circle cx="0" cy="-30" r="8" fill="#d6312a"/><circle cx="0" cy="0" r="6" fill="#aaa"/></g><circle cx="-150" cy="340" r="26" fill="#c8925f" ${O}/></g>`;
S("s15", ...sc(15), `${darkRoom("#25304a", "#151a28")}<ellipse cx="540" cy="1640" rx="520" ry="150" fill="#7a2a2a" ${O}/><ellipse cx="540" cy="1640" rx="380" ry="100" fill="#c9a23a"/><ellipse cx="540" cy="1640" rx="260" ry="62" fill="#7a2a2a"/>
  <g transform="translate(260,860)">${tv("s15tv", `${["#3a6ad0", "#d0a03a", "#3ab07a", "#b03a8a"].map(chan).join("")}<g id="s15-news" opacity="0">${news}</g>`)}</g>
  <g transform="translate(640,1090) scale(0.95)">${blanketOsama("o15")}</g>
  <rect width="1080" height="1920" fill="#4a6aff" opacity="0.06"/>`);
js.push(`${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `tl.set(".s15-ch", { opacity: 0 }, ${(CUT[14] + 0.5 + k * 0.4).toFixed(2)}); tl.set(".s15-ch:nth-of-type(${(k % 4) + 1})", { opacity: 1 }, ${(CUT[14] + 0.5 + k * 0.4).toFixed(2)});`).join(" ")}
  tl.set(".s15-ch", { opacity: 0 }, ${Bt(15.8)}); tl.set("#s15-news", { opacity: 1 }, ${Bt(15.8)});
  tl.fromTo("#s15-z", { scale: 1 }, { scale: 1.12, transformOrigin: "450px 1000px", duration: ${(CUT[15] - CUT[14]).toFixed(2)}, ease: "none" }, ${CUT[14]});`);
for (let k = 0; k < 7; k++) cues.push(["click", +(CUT[14] + 0.5 + k * 0.4).toFixed(2)]);

// 16 · Before you record a video message — a camcorder on a tripod, REC blinking
S("s16", ...sc(16), `${greenWall(9)}<g transform="translate(540,1000)"><path d="M 0,40 L -220,640 M 0,40 L 220,640 M 0,40 L 0,660" stroke="${K}" stroke-width="22" stroke-linecap="round"/>
  <rect x="-260" y="-120" width="420" height="200" rx="24" fill="#2a2a2e" ${O}/><path d="M 160,-80 L 300,-120 L 300,90 L 160,50 Z" fill="#3a3a40" ${O}/><ellipse cx="300" cy="-15" rx="28" ry="104" fill="#5a8ad6" ${O}/>
  <g id="s16-rec"><circle cx="-200" cy="-60" r="18" fill="#e23a32"/><text x="-170" y="-42" font-family="Anton" font-size="56" fill="#fff">REC</text></g></g>`);
js.push(`tl.to("#s16-rec", { opacity: 0.15, duration: 0.25, yoyo: true, repeat: 7, ease: "steps(1)" }, ${CUT[15]});`);

// 17 · …you dye your grey beard — at the mirror, brush in hand; the beard turns black
S("s17", ...sc(17), `<rect width="1080" height="1920" fill="#cbbfdc"/>${blot(10, 5, "#beb1d2")}<rect y="1660" width="1080" height="260" fill="#8a6a4a"/><path d="M 0,1660 L 1080,1660" ${O}/>
  <g transform="translate(820,700)"><rect x="-200" y="-300" width="400" height="600" rx="40" fill="#c9a23a" ${O}/><rect x="-170" y="-270" width="340" height="540" rx="28" fill="#cfe6f2" ${O}/>
    <clipPath id="s17-mc"><rect x="-170" y="-270" width="340" height="540" rx="28"/></clipPath><g clip-path="url(#s17-mc)" opacity="0.75"><g transform="translate(-20,40) scale(0.62)"><g id="s17-rg">${head("o17r", G)}</g><g id="s17-rb" opacity="0">${head("o17s", {})}</g></g></g>
    <path d="M -120,-200 L -40,-260" stroke="#fff" stroke-width="10" opacity="0.7" stroke-linecap="round"/></g>
  <g transform="translate(360,700) scale(0.86)"><g transform="translate(0,170)">${body("o17")}</g><g id="s17-g">${head("o17", G)}</g><g id="s17-b" opacity="0">${head("o17b", {})}</g>
    <g id="s17-br" transform="translate(150,170)"><rect x="-10" y="0" width="20" height="150" rx="8" fill="#8a5a34" ${O}/><rect x="-26" y="-50" width="52" height="56" rx="10" fill="#1a1412" ${O}/><circle cx="0" cy="170" r="24" fill="#c8925f" ${O}/></g></g>`);
js.push(`tl.to("#s17-br", { x: -100, y: 40, duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut" }, ${Bt(19.76)});
  tl.to(["#s17-g", "#s17-rg"], { opacity: 0, duration: 0.6 }, ${Bt(20.6)}); tl.to(["#s17-b", "#s17-rb"], { opacity: 1, duration: 0.6 }, ${Bt(20.6)});`);
cues.push(["brush", Bt(19.76)]);

// 18 · …so you look scary — black beard, angry brows, a quick push in
S("s18", ...sc(18), `<rect width="1080" height="1920" fill="#b9cdb4"/>${blot(10, 12, "#adc2a8")}<rect width="1080" height="1920" fill="#7a1a1a" opacity="0.12"/>
  <g transform="translate(540,1000) scale(0.95)"><g transform="translate(0,170)">${body("o18")}</g><g id="s18-h">${head("o18", { angry: true })}</g></g>`);
js.push(`tl.fromTo("#s18-z", { scale: 1 }, { scale: 1.35, transformOrigin: "540px 900px", duration: 0.35, ease: "power3.out" }, ${Bt(21.44)});`);
cues.push(["sting", Bt(21.44)]);

// 19 · And the hard drives in your house? — a computer, folders on the screen
const folder = (x, y) => `<g transform="translate(${x},${y})"><path d="M -60,-40 L -20,-40 L -10,-28 L 60,-28 L 60,40 L -60,40 Z" fill="#e8d9a8" ${O}/></g>`;
S("s19", ...sc(19), `${greenWall(14)}<rect y="1420" width="1080" height="500" fill="#8a5a34"/><path d="M 0,1420 L 1080,1420" ${O}/>
  <g transform="translate(540,960)"><rect x="-340" y="-260" width="680" height="480" rx="30" fill="#e8e4da" ${O}/><rect x="-300" y="-220" width="600" height="400" rx="12" fill="#2f6ad0" ${O}/>
    <rect x="-280" y="-200" width="560" height="360" fill="#f4f2ec"/>${[-170, 0, 170].map((x) => folder(x, -90)).join("")}${[-170, 0].map((x) => folder(x, 60)).join("")}
    <path d="M -60,220 L 60,220 L 90,330 L -90,330 Z" fill="#d6d0c4" ${O}/><circle cx="270" cy="200" r="8" fill="#4ac06a"/></g>`);
js.push(`tl.fromTo("#s19-z", { scale: 1 }, { scale: 1.25, transformOrigin: "540px 900px", duration: ${(CUT[19] - CUT[18]).toFixed(2)}, ease: "power1.in" }, ${CUT[18]});`);

// 20 · Cartoons, crochet tutorials… the movie Titanic — three thumbnails pop up in the browser
const card = (id, inner, x) => `<g transform="translate(${x},980)"><g id="${id}"><rect x="-150" y="-170" width="300" height="340" rx="24" fill="#fff" ${O}/>${inner}</g></g>`;
const cat = `<g><rect x="-130" y="-150" width="260" height="230" rx="18" fill="#7ac0f0"/><path d="M -80,-70 L -100,-140 L -40,-100 Z M 80,-70 L 100,-140 L 40,-100 Z" fill="#f39a3a" ${O}/><circle cx="0" cy="-30" r="90" fill="#f39a3a" ${O}/>
  <circle cx="-34" cy="-46" r="12" fill="${K}"/><circle cx="34" cy="-46" r="12" fill="${K}"/><path d="M -24,0 C -10,14 10,14 24,0" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M -10,-18 L 10,-18 L 0,-6 Z" fill="#d6312a"/>
  <text x="0" y="140" font-family="IRANSans" font-weight="900" font-size="40" fill="${K}" text-anchor="middle">کارتون</text></g>`;
const yarn = `<g><rect x="-130" y="-150" width="260" height="230" rx="18" fill="#f6d6e2"/><circle cx="-20" cy="-30" r="80" fill="#d6427a" ${O}/>${[-50, -20, 10].map((d) => `<path d="M ${d - 50},-90 C ${d},-40 ${d},10 ${d + 30},40" stroke="#b02a5e" stroke-width="7" fill="none"/>`).join("")}
  <path d="M 60,60 L 110,-120" stroke="#f0c040" stroke-width="16" stroke-linecap="round"/><path d="M 110,-120 C 120,-140 100,-150 96,-134" stroke="#f0c040" stroke-width="12" fill="none" stroke-linecap="round"/>
  <text x="0" y="140" font-family="IRANSans" font-weight="900" font-size="40" fill="${K}" text-anchor="middle">قلاب‌بافی</text></g>`;
const titanic = `<g><rect x="-130" y="-150" width="260" height="230" rx="18" fill="#bfe0f2"/><rect x="-130" y="-10" width="260" height="90" rx="0" fill="#2f5ea8"/><path d="M -130,80 L 130,80" stroke="#2f5ea8" stroke-width="2"/>
  <path d="M 60,-10 L 90,-80 L 120,-10 Z" fill="#fff" ${O}/>
  <path d="M -120,-30 L 70,-30 L 50,10 L -110,10 Z" fill="#1b1715"/><rect x="-110" y="-56" width="160" height="26" fill="#f4f2ec" ${O}/>
  ${[-90, -55, -20, 15].map((x) => `<rect x="${x}" y="-104" width="22" height="48" fill="#f2a43a" ${O}/><rect x="${x}" y="-104" width="22" height="12" fill="${K}"/>`).join("")}
  <text x="0" y="140" font-family="Anton" font-size="44" fill="${K}" text-anchor="middle">TITANIC</text></g>`;
S("s20", ...sc(20), `<rect width="1080" height="1920" fill="#2f6ad0"/><rect x="40" y="420" width="1000" height="1100" rx="30" fill="#f4f2ec" ${O}/><rect x="40" y="420" width="1000" height="110" rx="30" fill="#dfe6ee" ${O}/>
  <circle cx="110" cy="475" r="16" fill="#ff5f57"/><circle cx="160" cy="475" r="16" fill="#febc2e"/><circle cx="210" cy="475" r="16" fill="#28c840"/><rect x="280" y="452" width="700" height="46" rx="23" fill="#fff" ${O}/>
  ${card("s20-a", cat, 220)}${card("s20-b", yarn, 540)}${card("s20-c", titanic, 860)}`);
js.push(`${[["a", 25.08], ["b", 25.96], ["c", 27.56]].map(([k, t]) => `tl.fromTo("#s20-${k}", { scale: 0, rotation: -12, transformOrigin: "50% 50%" }, { scale: 1, rotation: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2.2)" }, ${Bt(t)});`).join(" ")}`);
cues.push(["pop", Bt(25.08)], ["pop", Bt(25.96)], ["pop", Bt(27.56)]);

// a top-down town map, the compound in the middle
const MAPC = [540, 900];
const town = (seed) => `<rect width="1080" height="1920" fill="#d9cfb6"/>${[...Array(24)].map((_, i) => `<circle cx="${(i * 233 + seed * 41) % 1080}" cy="${(i * 397 + seed * 97) % 1920}" r="${18 + (i % 3) * 8}" fill="#8fb26e" ${O.replace("8", "4")}/>`).join("")}
  ${[300, 1250, 1650].map((y) => `<rect x="0" y="${y}" width="1080" height="70" fill="#a8a8ac"/>`).join("")}${[180, 880].map((x) => `<rect x="${x}" y="0" width="70" height="1920" fill="#a8a8ac"/>`).join("")}
  ${[[80, 120], [400, 140], [700, 120], [980, 160], [80, 520], [380, 1450], [700, 1460], [980, 1440], [80, 1100], [990, 760], [80, 1800], [480, 1810], [990, 1820]].map(([x, y]) => `<g class="hs" transform="translate(${x},${y})"><rect x="-56" y="-56" width="112" height="112" fill="#c9bfa6" ${O.replace("8", "5")}/><rect x="-26" y="-26" width="52" height="52" fill="#b5ab92" stroke="${K}" stroke-width="4"/></g>`).join("")}
  <g transform="translate(${MAPC[0]},${MAPC[1]})"><path d="M -230,-210 L 220,-240 L 250,220 L -240,240 Z" fill="#e8dfc4" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><rect x="-90" y="-90" width="180" height="180" fill="#f4f2ec" ${O}/><rect x="-45" y="-45" width="90" height="90" fill="#d9d5ca" stroke="${K}" stroke-width="5"/></g>`;
const housesXY = [[80, 120], [400, 140], [700, 120], [980, 160], [80, 520], [380, 1450], [700, 1460], [980, 1440], [80, 1100], [990, 760], [80, 1800], [480, 1810], [990, 1820]];
const car = `<g><rect x="-30" y="-50" width="60" height="100" rx="14" fill="#3d6fc4" ${O.replace("8", "5")}/><rect x="-22" y="-30" width="44" height="26" rx="6" fill="#9fd4f0"/></g>`;
// 21 · But spies followed the courier home — the red dashed line from the courier's car to the compound
const route = "M 215,1900 L 215,1285 L 540,1285 L 540,1140";
S("s21", ...sc(21), `${town(1)}<path id="s21-r" d="${route}" stroke="#d6312a" stroke-width="14" stroke-dasharray="30 22" fill="none" stroke-linecap="round"/><g transform="translate(215,1900)"><g id="s21-car">${car}</g></g>`);
js.push(`tl.fromTo("#s21-r", { strokeDashoffset: 0, clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.01 }, ${CUT[20]});
  tl.fromTo("#s21-car", { x: 0, y: 0 }, { y: -615, duration: 1.0, ease: "power1.inOut" }, ${CUT[20]}); tl.to("#s21-car", { rotation: 90, duration: 0.15 }, ${CUT[20] + 1.0}); tl.to("#s21-car", { x: 325, duration: 0.7, ease: "power1.inOut" }, ${CUT[20] + 1.15});
  tl.to("#s21-car", { rotation: 0, duration: 0.15 }, ${CUT[20] + 1.85}); tl.to("#s21-car", { y: -760, duration: 0.4 }, ${CUT[20] + 2.0});
  tl.fromTo("#s21-r", { strokeDasharray: "30 22", opacity: 0 }, { opacity: 1, duration: 0.3 }, ${CUT[20]});
  tl.fromTo("#s21-z", { scale: 1 }, { scale: 1.15, transformOrigin: "540px 1100px", duration: ${(CUT[21] - CUT[20]).toFixed(2)}, ease: "none" }, ${CUT[20]});`);
// 22 · They saw the walls, the smoke… — a red circle round the compound, smoke from the yard
S("s22", ...sc(22), `<g transform="translate(540,900) scale(1.6) translate(-540,-900)">${town(1)}<path d="${route}" stroke="#d6312a" stroke-width="14" stroke-dasharray="30 22" fill="none"/>
  <ellipse id="s22-c" cx="540" cy="900" rx="320" ry="310" fill="none" stroke="#d6312a" stroke-width="16"/>${[0, 1, 2].map((i) => `<circle class="s22-sm" cx="${610 + i * 30}" cy="${860 - i * 60}" r="${40 + i * 14}" fill="#f2f2f4" opacity="0"/>`).join("")}</g>`);
js.push(`tl.fromTo("#s22-c", { strokeDasharray: 2100, strokeDashoffset: 2100 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }, ${Bt(31.8)});
  tl.fromTo(".s22-sm", { opacity: 0, y: 0 }, { opacity: 0.95, y: -80, duration: 0.8, stagger: 0.15, ease: "power1.out" }, ${Bt(33.08)});`);
cues.push(["marker", Bt(31.8)]);
// 23 · …and one thing that made no sense — two agents at the board, a question mark
S("s23", ...sc(23), `${darkRoom("#3a4a70", "#222c48")}<g transform="translate(540,520)"><rect x="-400" y="-260" width="800" height="520" fill="#b88a5a" ${O}/>
  <g transform="scale(0.36) translate(-540,-900)">${town(2)}<ellipse cx="540" cy="900" rx="320" ry="310" fill="none" stroke="#d6312a" stroke-width="22"/></g>
  <rect x="200" y="-220" width="170" height="210" fill="#e8e4f4" transform="rotate(4)" ${O}/>${[0, 1, 2, 3].map((i) => `<path d="M 220,${-180 + i * 40} c 20,-12 40,12 60,0 s 40,12 60,0" stroke="#2c4fa0" stroke-width="5" fill="none"/>`).join("")}<circle cx="280" cy="-226" r="12" fill="#d6312a"/></g>
  <g transform="translate(250,1020) scale(0.9)">${agent("a1", "#e3b48c", "#c4302a")}</g><g transform="translate(800,1020) scale(0.9)">${agent("a2", "#8a5a3a", "#2f5ea8")}</g>
  <g transform="translate(540,880)"><text id="s23-q" x="0" y="0" font-family="Anton" font-size="260" fill="#d6312a" text-anchor="middle" stroke="${K}" stroke-width="8" paint-order="stroke">?</text></g>`);
js.push(`tl.fromTo("#s23-q", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2.5)" }, ${Bt(35.28)});
  tl.set("#a1-arm", { rotation: -62, transformOrigin: "140px 206px" }, ${CUT[22]}); tl.set("#a2-arm", { rotation: -150, transformOrigin: "140px 206px" }, ${CUT[22]});
  tl.to("#a1-arm", { rotation: -50, transformOrigin: "140px 206px", duration: 0.25, yoyo: true, repeat: 3 }, ${CUT[22] + 0.2});`);
cues.push(["pop", Bt(35.28)]);
// 24 · a million-dollar mansion… with no internet — wifi signs pop over every house but one
S("s24", ...sc(24), `${town(3)}${housesXY.map(([x, y], i) => `<g transform="translate(${x},${y - 80})"><g class="s24-w">${wifi("#2f8a46", 0.9)}</g></g>`).join("")}
  <g transform="translate(540,900)"><text id="s24-q" x="0" y="80" font-family="Anton" font-size="300" fill="#d6312a" text-anchor="middle" stroke="${K}" stroke-width="10" paint-order="stroke">?</text></g>`);
js.push(`tl.fromTo(".s24-w", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)", stagger: 0.12 }, ${CUT[23] + 0.1});
  tl.fromTo("#s24-q", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2.5)" }, ${Bt(38.32)});
  tl.fromTo("#s24-z", { scale: 1.1 }, { scale: 1.0, transformOrigin: "540px 900px", duration: ${(CUT[24] - CUT[23]).toFixed(2)}, ease: "none" }, ${CUT[23]});`);
cues.push(["pop", Bt(38.32)]);
// 25 · You hid from the internet so nobody could find you — a crossed-out wifi sign
S("s25", ...sc(25), `${creamWall(8)}${floor()}${shadow(540, 1600)}<g transform="translate(540,690) scale(0.86)">${osama("o25", {})}</g>
  <g transform="translate(860,380)"><g id="s25-w">${wifi("#2f8a46", 1.6)}<path d="M -110,-90 L 110,110" stroke="#d6312a" stroke-width="22" stroke-linecap="round"/></g></g>`);
js.push(`tl.fromTo("#s25-w", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2.2)" }, ${Bt(39.92)});`);
cues.push(["pop", Bt(39.92)]);
// 26 · turns out that's exactly what made them look — a giant magnifying glass, an eye, over the compound
S("s26", ...sc(26), `<rect width="1080" height="1920" fill="#cfe3e8"/><path d="M 0,700 C 200,600 420,640 600,560 C 780,480 920,540 1080,500 L 1080,1920 L 0,1920 Z" fill="#9cc08f" ${O}/>
  <g transform="translate(560,1230)">${house}</g>${wall(1180, 360)}<rect x="80" y="1300" width="150" height="240" fill="#3d5a73" ${O}/><rect y="1540" width="1080" height="380" fill="#cdb48a"/><path d="M 0,1540 L 1080,1540" ${O}/>
  <g transform="translate(560,900)"><g id="s26-mg" opacity="0"><path d="M 150,150 L 360,380" stroke="${K}" stroke-width="64" stroke-linecap="round"/><path d="M 150,150 L 360,380" stroke="#5a4030" stroke-width="40" stroke-linecap="round"/>
    <circle r="230" fill="#e8f4fa" fill-opacity="0.55" stroke="${K}" stroke-width="30"/><circle r="214" fill="none" stroke="#8a8a90" stroke-width="10"/>
    <g id="s26-eye"><path d="M -140,0 C -80,-90 80,-90 140,0 C 80,90 -80,90 -140,0 Z" fill="#fff" ${O}/><circle r="56" fill="#3a8a5a" ${O}/><circle r="26" fill="${K}"/><circle cx="-14" cy="-16" r="10" fill="#fff"/></g></g></g>`);
js.push(`tl.fromTo("#s26-mg", { x: 900, y: 600, opacity: 1 }, { x: 0, y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, ${Bt(43.48)});
  tl.fromTo("#s26-eye", { scaleY: 1 }, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.08, yoyo: true, repeat: 1 }, ${Bt(44.6)});`);
cues.push(["whoosh", Bt(43.48)]);
// 27–31 · The walls, the smoke, the blanket, the beard… all just because — a quick recap, then Osama, alone
S("s27", ...sc(27), `<g transform="translate(0,-60)"><rect width="1080" height="3200" fill="#cfe3e8"/><rect y="600" width="1080" height="2600" fill="#e2d6b8" ${O}/><rect y="3000" width="1080" height="200" fill="#cdb48a"/><g transform="translate(330,3020) scale(1.85)">${giraffe()}</g></g>`);
S("s28", ...sc(28), `<rect width="1080" height="1920" fill="#cfe3e8"/>${wall(820, 900)}<rect y="1640" width="1080" height="280" fill="#cdb48a"/>${[0, 1, 2, 3].map((i) => `<circle cx="${540 + i * 20}" cy="${1100 - i * 160}" r="${80 + i * 20}" fill="#e8e8ea" opacity="0.9"/>`).join("")}
  <g transform="translate(540,1650) scale(1.3)"><rect x="-110" y="-200" width="220" height="200" fill="#6e6e74" ${O}/><g transform="translate(0,-196)">${fireG("s28-fire")}</g></g>`);
S("s29", ...sc(29), `${darkRoom("#25304a", "#151a28")}<g transform="translate(540,1000) scale(1.3)">${blanketOsama("o29")}</g>`);
S("s30", ...sc(30), `<rect width="1080" height="1920" fill="#cbbfdc"/><g transform="translate(540,620) scale(2.1)">${head("o30", {})}</g>`);
S("s31", ...sc(31), `${creamWall(1)}${floor()}${shadow(540, 1600)}<g transform="translate(540,690) scale(0.86)">${osama("o31", {})}</g>`);
js.push(`tl.to(".s28-fire-f", { scaleY: 0.82, transformOrigin: "50% 100%", duration: 0.14, yoyo: true, repeat: 7, ease: "sine.inOut", stagger: 0.05 }, ${CUT[27]});
  tl.set("#o31-lids", { opacity: 1 }, ${Bt(51.0)}); tl.set("#o31-lids", { opacity: 0 }, ${Bt(51.0) + 0.15});`);

// captions: 2–3 words a page, the word being spoken turns yellow (reference style)
const pages = []; let cur = [];
WORDS.forEach((w, i) => { const len = cur.reduce((n, j) => n + WORDS[j][0].length, 0); if (cur.length && len + w[0].length > 17) { pages.push(cur); cur = []; } cur.push(i); const end = /[.،؛…!؟]$/.test(w[0]); if (cur.length >= 3 || end || i === WORDS.length - 1) { pages.push(cur); cur = []; } });
const capHTML = pages.map((pg, k) => `<div class="cap" id="cp${k}">${pg.map((i) => `<span class="w" id="w${i}">${WORDS[i][0]}</span>`).join(" ")}</div>`).join("");
pages.forEach((pg, k) => { const a = WORDS[pg[0]][1], b = k + 1 < pages.length ? WORDS[pages[k + 1][0]][1] : DUR;
  js.push(`tl.set("#cp${k}", { opacity: 1 }, ${a}); tl.set("#cp${k}", { opacity: 0 }, ${b});` + pg.map((i, j) => `tl.set("#w${i}", { color: "#ffd23a", scale: 1.08 }, ${WORDS[i][1]}); tl.set("#w${i}", { color: "#ffffff", scale: 1 }, ${j + 1 < pg.length ? WORDS[pg[j + 1]][1] : b});`).join(" ")); });

// every shot: a slow push-in, like the reference
for (const s of scenes) if (!["s4", "s5", "s7", "s15", "s18", "s19", "s21", "s24"].includes(s.id)) js.push(`tl.fromTo("#${s.id}-z", { scale: 1.0 }, { scale: 1.07, transformOrigin: "540px 900px", duration: ${(s.t1 - s.t0).toFixed(2)}, ease: "none" }, ${s.t0});`);

const html = `<!doctype html>
<html lang="en" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" /><title>Osama Short</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "Anton"; src: url('assets/fonts/Anton.ttf') format('truetype'); }
@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
.cap { position: absolute; left: 70px; right: 70px; top: 1480px; text-align: center; direction: rtl; opacity: 0; font-family: "IRANSans"; font-weight: 900; font-size: 66px; line-height: 1.3; color: #fff;
  -webkit-text-stroke: 8px #1b1715; paint-order: stroke fill; text-shadow: 0 6px 0 rgba(0,0,0,0.35); }
.cap .w { display: inline-block; margin: 0 6px; }
* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; } .L { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${scenes.map((s) => `  <div id="${s.id}" class="clip L" data-start="${s.t0}" data-duration="${(s.t1 - s.t0).toFixed(2)}" data-track-index="1"><svg class="L" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" overflow="hidden"><defs>${vig}</defs><g id="${s.id}-z">${s.svg}</g><rect width="1080" height="1920" fill="url(#vig)"/></svg></div>`).join("\n")}
  <div id="caps" class="clip L" data-start="0" data-duration="${DUR}" data-track-index="2">${capHTML}</div>
  <audio id="nar" class="clip" src="assets/audio/narr.mp3" data-start="${NS}" data-duration="65.86" data-track-index="4" data-volume="1"></audio>
  <audio id="mus" class="clip" src="assets/audio/music.mp3" data-start="0" data-duration="${DUR}" data-track-index="3" data-volume="0.12"></audio>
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

// The Osama short, first 20 s, in the reference's style (flat cartoon, thick outline, pastel rooms, a new picture every 1–4 s).
// No narration yet: the shots keep the reference's timing so a voice can be laid over them later.
import fs from "node:fs";
import { osama, head, body } from "../characters/osama.mjs";
import { courier, soldier, giraffe, desk, fly, phone, router, tumbleweed, K } from "../characters/cast.mjs";
const O = `stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
const DUR = 20;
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

// 1 · 0.0–3.6  You're Osama bin Laden, the most wanted man on earth — the WANTED poster pops up
S("s1", 0, 3.6, `${creamWall(1)}${floor()}${shadow(540, 1600)}
  <g transform="translate(790,420) rotate(5)"><g id="s1-post"><rect x="-150" y="-190" width="300" height="380" fill="#f4ead2" ${O}/>
    <text x="0" y="-122" font-family="Anton" font-size="72" fill="#b3261e" text-anchor="middle" letter-spacing="3">WANTED</text>
    <g transform="translate(0,40) scale(0.36)">${head("p1")}</g><rect x="-110" y="150" width="220" height="10" fill="#b3261e" opacity="0.7"/></g></g>
  <g transform="translate(540,690) scale(0.86)"><g id="s1-ob">${osama("o1")}</g></g>`);
js.push(`tl.fromTo("#s1-post", { scale: 0, rotation: -20, transformOrigin: "50% 50%" }, { scale: 1, rotation: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2.2)" }, 2.0);
  tl.fromTo("#s1-ob", { y: 0 }, { y: -6, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0);
  tl.set("#o1-lids", { opacity: 1 }, 1.4); tl.set("#o1-lids", { opacity: 0 }, 1.55);`);

// 2 · 3.6–7.6  …and your biggest enemy isn't an army — it's boredom: head drops onto the desk, a fly circles
S("s2", 3.6, 7.6, `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s2-c", 1310)}<g clip-path="url(#s2-c)"><g transform="translate(540,830) scale(0.86)"><g id="s2-ob"><g transform="translate(0,170)">${body("o2")}</g><g id="s2-head">${head("o2")}</g></g></g></g>
  ${floor(1700)}<g transform="translate(540,1300)">${deskFront(820)}</g><g transform="translate(240,1300) scale(1.1)">${soldier}</g>
  <g id="s2-fly" transform="translate(700,560)">${fly}</g>`);
js.push(`tl.to("#s2-fly", { motionPath: undefined }, 3.6);
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `tl.to("#s2-fly", { x: ${k % 2 ? -260 : 40}, y: ${(k % 3) * 60 - 40}, duration: 0.5, ease: "sine.inOut" }, ${(3.6 + k * 0.5).toFixed(2)});`).join(" ")}
  tl.set("#o2-lids", { opacity: 1 }, 5.9);
  tl.to("#s2-head", { rotation: 14, y: 330, x: 10, transformOrigin: "50% 100%", duration: 0.45, ease: "power2.in" }, 6.2);
  tl.to("#s2-head", { y: 318, duration: 0.12, yoyo: true, repeat: 1 }, 6.65);`);

// 3 · 7.6–10.8  You live in a million-dollar house in Abbottabad, Pakistan — price tag pops
const house = `<g><rect x="-260" y="-520" width="520" height="520" fill="#f2efe6" ${O}/><path d="M -280,-520 L 280,-520" stroke="${K}" stroke-width="16"/>
  ${[0, 1, 2].map((r) => [-170, -60, 50, 160].map((x) => `<rect x="${x - 40}" y="${-470 + r * 160}" width="80" height="80" fill="#4e72a8" ${O}/>`).join("")).join("")}
  <path d="M 230,-520 L 260,-680" stroke="${K}" stroke-width="7"/></g>`;
const wall = (y, h) => `<rect y="${y}" width="1080" height="${h}" fill="#e2d6b8" ${O}/>${blot(8, 7, "#d3c6a4", y + 20, y + h - 10)}<path d="M 0,${y - 18} ${[...Array(28)].map((_, i) => `L ${i * 40 + 20},${y - (i % 2 ? 40 : 8)}`).join(" ")} L 1080,${y - 18}" stroke="${K}" stroke-width="4" fill="none"/>`;
S("s3", 7.6, 10.8, `<rect width="1080" height="1920" fill="#cfe3e8"/><path d="M 0,700 C 200,600 420,640 600,560 C 780,480 920,540 1080,500 L 1080,1920 L 0,1920 Z" fill="#9cc08f" ${O}/>
  ${[[180, 640], [300, 610], [880, 540]].map(([x, y]) => `<path d="M ${x},${y} l -18,40 l 36,0 Z" fill="#5f8f5a" stroke="${K}" stroke-width="4"/>`).join("")}
  <g transform="translate(560,1230)">${house}</g>${wall(1180, 360)}<rect x="80" y="1300" width="150" height="240" fill="#3d5a73" ${O}/>
  <rect y="1540" width="1080" height="380" fill="#cdb48a"/><path d="M 0,1540 L 1080,1540" ${O}/>
  <g transform="translate(830,600)"><g id="s3-tag"><path d="M -10,-120 L -10,-20" stroke="${K}" stroke-width="5"/><path d="M -140,-20 L 100,-20 L 150,30 L 100,80 L -140,80 Z" fill="#f6c63a" ${O}/><circle cx="110" cy="30" r="12" fill="#fff" ${O}/>
    <text x="-20" y="50" font-family="Anton" font-size="64" fill="${K}" text-anchor="middle">$1,000,000</text></g></g>`);
js.push(`tl.fromTo("#s3-tag", { scale: 0, rotation: 30, transformOrigin: "-10px -120px" }, { scale: 1, rotation: 0, transformOrigin: "-10px -120px", duration: 0.5, ease: "back.out(2)" }, 8.2);
  tl.to("#s3-tag", { rotation: -6, duration: 0.6, yoyo: true, repeat: 2, ease: "sine.inOut", transformOrigin: "-10px -120px" }, 8.7);`);

// 4 · 10.8–12.2  18-foot walls — a giraffe for scale, the camera tilts up its neck
S("s4", 10.8, 12.2, `<g id="s4-cam"><rect width="1080" height="3200" fill="#cfe3e8"/><rect y="600" width="1080" height="2600" fill="#e2d6b8" ${O}/>${blot(16, 9, "#d3c6a4", 640, 3100)}
  <path d="M 0,582 ${[...Array(28)].map((_, i) => `L ${i * 40 + 20},${600 - (i % 2 ? 40 : 8)}`).join(" ")} L 1080,582" stroke="${K}" stroke-width="5" fill="none"/>
  <rect y="3000" width="1080" height="200" fill="#cdb48a"/><g transform="translate(330,3020) scale(1.85)">${giraffe()}</g></g>`);
js.push(`tl.fromTo("#s4-cam", { y: -1280 }, { y: 0, duration: 1.3, ease: "power2.inOut" }, 10.85);`);

// 5 · 12.2–14.2  barbed wire — close on the top of the wall
const coil = (x) => `<g transform="translate(${x},0)"><ellipse cx="0" cy="0" rx="70" ry="54" fill="none" stroke="${K}" stroke-width="7"/>${[-50, -10, 30].map((d) => `<path d="M ${d},-50 l 10,-14 M ${d - 6},-58 l 22,8 M ${d + 6},48 l 10,14 M ${d},56 l 22,-6" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join("")}</g>`;
S("s5", 12.2, 14.2, `<rect width="1080" height="1920" fill="#cfe3e8"/><path d="M 0,700 C 300,640 700,680 1080,620 L 1080,1920 L 0,1920 Z" fill="#9cc08f"/>
  <g id="s5-cam"><rect x="-200" y="980" width="1700" height="940" fill="#e2d6b8" ${O}/>${blot(8, 4, "#d3c6a4", 1040, 1900)}<rect x="-200" y="940" width="1700" height="60" fill="#cfc2a2" ${O}/>
  <g transform="translate(0,880)">${[-160, -20, 120, 260, 400, 540, 680, 820, 960, 1100, 1240].map(coil).join("")}</g>
  ${[-100, 260, 620, 980, 1340].map((x) => `<rect x="${x}" y="780" width="16" height="170" fill="#6a6a6a" ${O}/>`).join("")}</g>`);
js.push(`tl.fromTo("#s5-cam", { x: 0 }, { x: -320, duration: 2.0, ease: "none" }, 12.2);`);

// 6 · 14.2–15.9  windows nobody can see through — the courier squints at the frosted glass
S("s6", 14.2, 15.9, `${creamWall(5)}${floor(1700)}<g transform="translate(700,640)"><rect x="-170" y="-260" width="340" height="520" fill="#8a5a34" ${O}/><rect x="-140" y="-230" width="280" height="460" fill="#dfe6ea" ${O}/>
  <path d="M 0,-230 L 0,230" ${O}/>${[[-70, -120], [70, -40], [-60, 80], [60, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="50" ry="70" fill="#c3ccd2"/>`).join("")}</g>
  ${shadow(330, 1690, 170)}<g transform="translate(330,930) scale(0.95)">${courier("c6")}</g>`);
js.push(`tl.to("#c6-arm", { rotation: 8, transformOrigin: "136px 206px", duration: 0.18, yoyo: true, repeat: 7, ease: "sine.inOut" }, 14.3);`);

// 7 · 15.9–17.4  no internet, no phone line — a red X over the router, the phone's cord snipped
S("s7", 15.9, 17.4, `<g id="s7-cam"><rect x="-100" y="0" width="2500" height="1920" fill="#b9cdb4"/>${blot(10, 6, "#adc2a8")}<g transform="translate(1080,0)">${blot(10, 11, "#adc2a8")}</g><rect x="-100" y="1240" width="2400" height="30" fill="#8a5a34" ${O}/>
  <g transform="translate(400,1240)">${router()}</g><g id="s7-x"><path d="M 300,1030 L 500,1230 M 500,1030 L 300,1230" stroke="#d6312a" stroke-width="26" stroke-linecap="round"/></g>
  <g transform="translate(1440,1240)">${phone()}</g><path d="M 1560,1200 C 1640,1210 1660,1260 1700,1262" stroke="${K}" stroke-width="7" fill="none"/>
  <path d="M 1760,1262 C 1800,1262 1840,1250 2300,1250" stroke="${K}" stroke-width="7" fill="none"/><path id="s7-cut" d="M 1712,1240 l 36,40 M 1748,1240 l -36,40" stroke="#d6312a" stroke-width="8" stroke-linecap="round"/></g>`);
js.push(`tl.fromTo("#s7-x path", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" }, 16.1);
  tl.to("#s7-cam", { x: -1060, duration: 0.5, ease: "power2.inOut" }, 16.75);
  tl.fromTo("#s7-cut", { opacity: 0, scale: 0.3, transformOrigin: "1730px 1260px" }, { opacity: 1, scale: 1, transformOrigin: "1730px 1260px", duration: 0.2, ease: "back.out(3)" }, 17.05);`);

// 8 · 17.4–18.4  …nothing. An empty room, Osama on a stool, a tumbleweed rolls by
S("s8", 17.4, 18.4, `${greenWall(8)}${floor(1500, "#a77b52")}<rect x="760" y="560" width="160" height="220" fill="#dfe6ea" ${O}/>
  <g transform="translate(760,1500)"><rect x="-70" y="-180" width="140" height="22" fill="#8a5a34" ${O}/><path d="M -50,-158 L -60,0 M 50,-158 L 60,0" ${O}/></g>
  ${clipAbove("s8-c", 1328)}<g clip-path="url(#s8-c)"><g transform="translate(760,1040) scale(0.36)">${osama("o8")}</g></g><g transform="translate(0,1430)"><g id="s8-tw">${tumbleweed("s8-twi")}</g></g>`);
js.push(`tl.fromTo("#s8-tw", { x: -120 }, { x: 1250, duration: 1.0, ease: "none" }, 17.4); tl.fromTo("#s8-twi", { rotation: 0 }, { rotation: 540, svgOrigin: "0 0", duration: 1.0, ease: "none" }, 17.4);
  tl.fromTo("#s8-tw", { y: 0 }, { y: -40, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.out" }, 17.4);`);

// 9 · 18.4–20.0  Want to send a message? Write it down — the hand writes on the paper
S("s9", 18.4, 20, `${greenWall(3)}<rect x="300" y="380" width="480" height="1000" rx="30" fill="#8a5a34" ${O}/>
  ${clipAbove("s9-c", 1310)}<g clip-path="url(#s9-c)"><g transform="translate(540,830) scale(0.86)"><g transform="translate(0,170)">${body("o9")}</g><g transform="rotate(8) translate(0,30)">${head("o9")}</g></g></g>
  ${floor(1700)}<g transform="translate(540,1300)">${deskFront(820)}</g>
  <g transform="translate(640,1250) rotate(-6)"><rect x="-190" y="-80" width="380" height="140" fill="#fbf8ef" ${O}/>
    <path id="s9-ink" d="M -160,-40 c 20,-20 40,20 60,0 s 40,20 60,0 s 40,20 60,0 s 40,20 60,0 s 40,20 60,0 M -160,10 c 20,-20 40,20 60,0 s 40,20 60,0 s 40,20 60,0 s 40,20 60,0" stroke="#2c4fa0" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g id="s9-pen"><path d="M 0,0 L 18,-110 L 34,-106 L 16,4 Z" fill="#2c4fa0" ${O}/><circle cx="-2" cy="18" r="22" fill="#c8925f" stroke="${K}" stroke-width="6"/></g></g>`);
js.push(`tl.fromTo("#s9-ink", { strokeDasharray: 1100, strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: 1.3, ease: "none" }, 18.6);
  ${[...Array(13)].map((_, k) => `tl.to("#s9-pen", { x: ${-160 + (k % 6) * 60 + (k >= 6 ? 0 : 0)}, y: ${k < 6 ? -40 : 10}, rotation: ${k % 2 ? 4 : -4}, duration: 0.1 }, ${(18.6 + k * 0.1).toFixed(2)});`).join(" ")}`);

// every shot: a slow push-in, like the reference
for (const s of scenes) if (!["s4", "s5", "s7"].includes(s.id)) js.push(`tl.fromTo("#${s.id}-z", { scale: 1.0 }, { scale: 1.07, transformOrigin: "540px 900px", duration: ${(s.t1 - s.t0).toFixed(2)}, ease: "none" }, ${s.t0});`);

const html = `<!doctype html>
<html lang="en" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" /><title>Osama Short</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>@font-face { font-family: "Anton"; src: url('assets/fonts/Anton.ttf') format('truetype'); }
* { margin: 0; padding: 0; box-sizing: border-box; } html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; } .L { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
${scenes.map((s) => `  <div id="${s.id}" class="clip L" data-start="${s.t0}" data-duration="${(s.t1 - s.t0).toFixed(2)}" data-track-index="1"><svg class="L" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" overflow="hidden"><defs>${vig}</defs><g id="${s.id}-z">${s.svg}</g><rect width="1080" height="1920" fill="url(#vig)"/></svg></div>`).join("\n")}
</div>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  ${js.join("\n  ").replace(/tl\.to\("#s2-fly", \{ motionPath: undefined \}, 3\.6\);/, "")}
  window.__timelines["main"] = tl;
</script></body></html>`;
fs.writeFileSync("index.html", html);
console.log("ok", scenes.length, "shots");

// Instagram cover for the Osama short: the character big in front of his compound, a crossed-out wifi sign, a big title.
import fs from "node:fs";
import { osama } from "../characters/osama.mjs";
import { wifi, K } from "../characters/cast.mjs";
const O = `stroke="${K}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"`;
const house = `<g><rect x="-260" y="-520" width="520" height="520" fill="#f2efe6" ${O}/><path d="M -280,-520 L 280,-520" stroke="${K}" stroke-width="16"/>
  ${[0, 1, 2].map((r) => [-170, -60, 50, 160].map((x) => `<rect x="${x - 40}" y="${-470 + r * 160}" width="80" height="80" fill="#4e72a8" ${O}/>`).join("")).join("")}</g>`;
const wire = (y) => `<path d="M 0,${y - 18} ${[...Array(28)].map((_, i) => `L ${i * 40 + 20},${y - (i % 2 ? 40 : 8)}`).join(" ")} L 1080,${y - 18}" stroke="${K}" stroke-width="5" fill="none"/>`;
const title = (y, txt, size, fill) => `<text x="540" y="${y}" font-family="IRANSans" font-weight="900" font-size="${size}" fill="${fill}" text-anchor="middle" direction="rtl" stroke="${K}" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${txt}</text>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs><style>@font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf'); font-weight: 900; } @font-face { font-family: "Anton"; src: url('assets/fonts/Anton.ttf'); }</style>
  <radialGradient id="sun" cx="540" cy="760" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#cfe3e8"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1a0a" stop-opacity="0.45"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#sun)"/>
${[...Array(14)].map((_, i) => `<path d="M 540,760 L ${540 + Math.cos(i * 0.449) * 1400},${760 + Math.sin(i * 0.449) * 1400} L ${540 + Math.cos(i * 0.449 + 0.2) * 1400},${760 + Math.sin(i * 0.449 + 0.2) * 1400} Z" fill="#fff" opacity="0.18"/>`).join("")}
<path d="M 0,900 C 200,820 420,850 600,780 C 780,710 920,760 1080,720 L 1080,1920 L 0,1920 Z" fill="#9cc08f" ${O}/>
<g transform="translate(760,1230) scale(0.8)">${house}</g>
<rect y="1150" width="1080" height="420" fill="#e2d6b8" ${O}/>${wire(1150)}
<rect y="1560" width="1080" height="360" fill="#cdb48a"/><path d="M 0,1560 L 1080,1560" ${O}/>
<g transform="translate(850,720) scale(0.85)"><circle r="120" fill="#fff" ${O}/>${wifi("#2f8a46", 1.3)}<path d="M -96,-96 L 96,96" stroke="#d6312a" stroke-width="26" stroke-linecap="round"/></g>
<ellipse cx="450" cy="1625" rx="220" ry="28" fill="#000" opacity="0.18"/>
<g transform="translate(450,930) scale(0.72)">${osama("cv", { angry: true })}</g>
<rect width="1080" height="1920" fill="url(#vig)"/>
${title(360, "FBI چجوری", 100, "#ffd23a")}
${title(490, "بن‌لادن رو پیدا کرد؟", 92, "#ffffff")}
</svg>`;
fs.writeFileSync("cover.html", `<!doctype html><html><body style="margin:0;background:#000">${svg}</body></html>`);

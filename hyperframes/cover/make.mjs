// Instagram cover for «سه پسر در جنگل»: the three boys in the moonlit forest, the old man watching from the trees.
import fs from "node:fs";
import * as C from "../forest-cabin/build/chars.mjs";
import { pine } from "../forest-cabin/build/scenes.mjs";
import { arashFull } from "../forest-cabin-6/build/scenes.mjs";
import { OLD_M, FELT } from "../forest-cabin-5/build/scenes.mjs";
const T = (x, y, s) => `translate(${x},${y}) scale(${s})`;
const mehran = C.friendFull("cm", "b").replace(/#2f63b8/g, "#3e6e3a").replace(/#234c8e/g, "#2c522a");
const sina = C.friendFull("cs", "w").replace(/#eceef2/g, "#e0aa1e").replace(/#c6cbd4/g, "#b8860e");
let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const row = (y, n, sc, col, hi, op = 1) => [...Array(n)].map((_, i) => `<g transform="${T(-60 + i * (1200 / n) + r() * 50, y + r() * 50, sc + r() * 0.2)}" opacity="${op}">${pine(col, hi)}</g>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs>
  <style>@font-face { font-family: "IRANSans"; src: url('IRANSans-Black.ttf'); font-weight: 900; }</style>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070f"/><stop offset="0.45" stop-color="#18213e"/><stop offset="1" stop-color="#0a1220"/></linearGradient>
  <radialGradient id="moonG" cx="540" cy="720" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e6ecff" stop-opacity="0.55"/><stop offset="1" stop-color="#e6ecff" stop-opacity="0"/></radialGradient>
  <radialGradient id="win" cx="0" cy="0" r="160" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb54a" stop-opacity="0.8"/><stop offset="1" stop-color="#ffb54a" stop-opacity="0"/></radialGradient>
  <radialGradient id="eye" r="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
  <radialGradient id="rim" cx="540" cy="1250" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9fb4ff" stop-opacity="0.25"/><stop offset="1" stop-color="#9fb4ff" stop-opacity="0"/></radialGradient>
  <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8cc0" stop-opacity="0"/><stop offset="1" stop-color="#7f8cc0" stop-opacity="0.45"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset="1" stop-color="#e0a03a"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="70%"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.8"/></radialGradient>
  <filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="0.9"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<rect width="1080" height="1920" fill="url(#sky)"/>
${[...Array(70)].map((_, i) => `<circle cx="${(i * 263) % 1080}" cy="${(i * 151) % 900}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.25 + (i % 4) * 0.15}"/>`).join("")}
<circle cx="540" cy="720" r="560" fill="url(#moonG)"/><circle cx="540" cy="720" r="190" fill="#eef1ff"/><circle cx="480" cy="680" r="34" fill="#d6dbef"/><circle cx="600" cy="780" r="22" fill="#d6dbef"/><circle cx="590" cy="660" r="14" fill="#d6dbef"/>
<g filter="url(#soft)">${row(1250, 14, 0.26, "#121e30", "#1a2a44", 0.95)}</g>
<rect y="1000" width="1080" height="320" fill="url(#fog)" opacity="0.6"/><rect y="1300" width="1080" height="620" fill="#070b0c"/>
<g transform="translate(985,1330) scale(0.42)"><path d="M -200,0 L -200,-220 L 0,-360 L 200,-220 L 200,0 Z" fill="#1a120c"/><path d="M -230,-210 L 0,-380 L 230,-210" stroke="#0e0906" stroke-width="30" fill="none"/>
  <rect x="40" y="-170" width="90" height="80" fill="#ffb54a"/><path d="M 85,-170 L 85,-90 M 40,-130 L 130,-130" stroke="#1a120c" stroke-width="8"/><circle cx="85" cy="-130" r="160" fill="url(#win)"/></g>
${row(1340, 9, 0.36, "#08110f", "#0e1e1a")}
<g opacity="0.92"><g transform="${T(120, 1130, 0.3)}" style="filter: brightness(0.3) saturate(0.4)">${OLD_M("co", { headExtra: FELT })}</g></g>
<g transform="${T(-10, 1760, 0.85)}">${pine("#040807", "#08110e")}</g><g transform="${T(1090, 1780, 0.9)}">${pine("#040807", "#08110e")}</g>
<ellipse cx="540" cy="1555" rx="520" ry="60" fill="#000" opacity="0.6"/>
<circle cx="540" cy="1250" r="520" fill="url(#rim)"/>
<g transform="${T(290, 900, 0.43)}">${mehran}</g>
<g transform="${T(790, 900, 0.43)}">${sina}</g>
<g transform="${T(540, 870, 0.46)}">${arashFull("ca")}</g>
<rect y="1350" width="1080" height="570" fill="url(#fog)" opacity="0.8"/>
<rect width="1080" height="1920" fill="url(#vig)"/>
<g filter="url(#sh)" font-family="IRANSans" font-weight="900" text-anchor="middle">
  <text x="540" y="400" font-size="150" fill="url(#gold)">سه پسر</text>
  <text x="540" y="560" font-size="130" fill="#ffffff">در جنگل</text>
</g>
<path d="M 330,610 L 750,610" stroke="#e0a03a" stroke-width="5" opacity="0.8"/>
</svg>`;
fs.writeFileSync("cover.svg", svg);
fs.writeFileSync("cover.html", `<!doctype html><html><body style="margin:0;background:#000">${svg}</body></html>`);

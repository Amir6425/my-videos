// Instagram cover for the London murders video: three ghostly brides behind one groom, a foggy graveyard at night.
import fs from "node:fs";
import { friend } from "../forest-cabin/build/chars.mjs";
import { CAST, STACHE } from "../london/build/kit.mjs";
const bride = (b, i) => `<g id="b${i}"><g transform="translate(${b.x},1340) scale(0.74)">
  <ellipse cx="0" cy="8" rx="190" ry="26" fill="#000" opacity="0.45"/>
  <path d="M -60,-560 C -150,-420 -230,-150 -250,0 L 250,0 C 230,-150 150,-420 60,-560 Z" fill="#eef0f6"/>
  <path d="M 60,-560 C 150,-420 230,-150 250,0 L 120,0 C 130,-180 100,-400 40,-560 Z" fill="#c9cfdc"/>
  ${[0, 1, 2, 3].map((k) => `<path d="M ${-200 + k * 120},-6 C ${-170 + k * 120},-30 ${-150 + k * 120},-30 ${-120 + k * 120},-6" stroke="#c9cfdc" stroke-width="5" fill="none"/>`).join("")}
  <path d="M -70,-780 C -80,-700 -70,-620 -60,-560 L 60,-560 C 70,-620 80,-700 70,-780 C 40,-800 -40,-800 -70,-780 Z" fill="#f4f5fa"/>
  <path d="M -70,-780 C -110,-760 -120,-660 -110,-590 L -80,-590 C -84,-660 -80,-730 -60,-770 Z M 70,-780 C 110,-760 120,-660 110,-590 L 80,-590 C 84,-660 80,-730 60,-770 Z" fill="#e2e6ef"/>
  <rect x="-22" y="-830" width="44" height="56" fill="${b.skin}"/>
  <ellipse cx="0" cy="-905" rx="70" ry="86" fill="${b.skin}"/>
  <path d="M -74,-910 C -84,-1000 -20,-1020 0,-1016 C 30,-1020 86,-1000 74,-910 C 60,-960 20,-980 -10,-970 C -40,-980 -64,-950 -74,-910 Z" fill="${b.hair}"/>
  <circle cx="0" cy="-1020" r="38" fill="${b.hair}"/>
  <path d="M -30,-912 C -22,-904 -12,-904 -6,-912 M 6,-912 C 12,-904 22,-904 30,-912" stroke="#3a2a28" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M -12,-860 C -4,-856 4,-856 12,-860" stroke="#9a3a44" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g id="v${i}"><path d="M -40,-1040 C -120,-1000 -170,-700 -200,-300 L 200,-300 C 170,-700 120,-1000 40,-1040 Z" fill="#ffffff" opacity="0.26"/>
    <path d="M -46,-1040 C -10,-1062 10,-1062 46,-1040" stroke="#ffffff" stroke-width="10" fill="none" opacity="0.8"/></g>
  <g transform="translate(0,-575)"><path d="M -10,0 L -24,90 M 10,0 L 24,90 M 0,0 L 0,95" stroke="#2f5a2a" stroke-width="7"/>
    ${[[-30, -6], [0, -22], [30, -6], [-16, 14], [16, 14], [0, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${b.rose}"/><circle cx="${x - 4}" cy="${y - 4}" r="8" fill="#000" opacity="0.18"/>`).join("")}</g>
  <path d="M -66,-600 C -40,-560 40,-560 66,-600" stroke="${b.skin}" stroke-width="22" fill="none" stroke-linecap="round"/>
</g></g>`;
const G = CAST.george;
const smirk = `<path d="M 22,100 C 30,99 35,95 38,89" fill="none" stroke="#6e2c2a" stroke-width="4" stroke-linecap="round"/>`;
const rose = `<g transform="translate(-62,300)"><path d="M 0,10 L -6,60" stroke="#2f5a2a" stroke-width="6"/><circle r="22" fill="#a0101c"/><circle cx="-6" cy="-5" r="10" fill="#6a0a12"/><path d="M -10,6 C 0,14 10,8 14,0" stroke="#6a0a12" stroke-width="4" fill="none"/></g>`;
const topHat = `<path d="M -160,-136 C -160,-170 160,-170 160,-136 C 160,-116 -160,-116 -160,-136 Z" fill="#0e0e10"/><path d="M -100,-150 L -92,-380 L 92,-380 L 100,-150 Z" fill="#141418"/><rect x="-100" y="-196" width="200" height="26" fill="#4a0c12"/>`;
const menace = `<defs><linearGradient id="hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient><linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <clipPath id="hc"><ellipse cx="0" cy="18" rx="112" ry="140"/></clipPath><g clip-path="url(#hc)"><rect x="-132" y="-130" width="264" height="300" fill="url(#hs)"/><rect x="-132" y="-130" width="264" height="125" fill="url(#bs)"/></g>
  <path d="M -78,-22 L -14,-8 M 78,-22 L 14,-8" stroke="#16100c" stroke-width="12" stroke-linecap="round"/>`;
const groom = friend("gr", G.c, { kind: G.kind, mouth: "tense", headExtra: STACHE("#16100c", true) + smirk + menace + topHat, torsoExtra: G.torso + rose, arms: [[10, -55], [-10, 55]] });
const brides = [
  { x: 190, hair: "#3a2416", skin: "#e8d6cc", rose: "#b0182a" },
  { x: 540, hair: "#1a1210", skin: "#efdcd2", rose: "#8a1020" },
  { x: 890, hair: "#7a4a24", skin: "#e4d0c4", rose: "#c0203a" },
];
const crosses = [[70, 1260, 0.5], [1010, 1270, 0.55], [330, 1150, 0.3], [760, 1140, 0.3]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M -18,-300 L 18,-300 L 18,-220 L 90,-220 L 90,-184 L 18,-184 L 18,0 L -18,0 L -18,-184 L -90,-184 L -90,-220 L -18,-220 Z" fill="#11151c"/></g>`).join("");
const trees = [[40, 1300, 1.4], [1050, 1290, 1.3]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M -14,0 L -10,-500 L -60,-640 M -10,-420 L 70,-560 M 0,-500 L 30,-700 M -10,-300 L -90,-380" stroke="#07090d" stroke-width="22" fill="none" stroke-linecap="round"/></g>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
<defs>
  <style>@font-face { font-family: "IRANSans"; src: url('IRANSans-Black.ttf'); font-weight: 900; }</style>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030409"/><stop offset="0.55" stop-color="#151c2e"/><stop offset="1" stop-color="#07090e"/></linearGradient>
  <radialGradient id="moonG"><stop offset="0" stop-color="#dfe6ff" stop-opacity="0.5"/><stop offset="1" stop-color="#dfe6ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampG" cx="150" cy="1000" r="480" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb860" stop-opacity="0.38"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient>
  <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a96b4" stop-opacity="0"/><stop offset="0.5" stop-color="#8a96b4" stop-opacity="0.38"/><stop offset="1" stop-color="#8a96b4" stop-opacity="0"/></linearGradient>
  <linearGradient id="ghost" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="ghostM"><rect width="1080" height="1920" fill="url(#ghost)"/></mask>
  <linearGradient id="shadeR" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stop-color="#05070c" stop-opacity="0"/><stop offset="1" stop-color="#05070c" stop-opacity="0.65"/></linearGradient>
  <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset="1" stop-color="#a80e1a"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="70%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.88"/></radialGradient>
  <filter id="sh"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity="0.95"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>
<rect width="1080" height="1920" fill="url(#sky)"/>
${[...Array(50)].map((_, i) => `<circle cx="${(i * 149) % 1080}" cy="${(i * 53) % 700}" r="${1 + (i % 2)}" fill="#cfd8ef" opacity="${0.2 + (i % 3) * 0.12}"/>`).join("")}
<circle cx="880" cy="190" r="260" fill="url(#moonG)"/><circle cx="880" cy="190" r="85" fill="#e8edff"/><circle cx="852" cy="172" r="14" fill="#cdd4ec"/><circle cx="905" cy="212" r="10" fill="#cdd4ec"/>
${trees}${crosses}
<rect y="1160" width="1080" height="120" fill="url(#fog)"/>
<path d="M 0,1300 C 300,1270 780,1280 1080,1295 L 1080,1920 L 0,1920 Z" fill="#0b0d11"/>
<g mask="url(#ghostM)" filter="url(#soft)" opacity="0.72" style="filter: saturate(0.5) brightness(0.95)">${brides.map((b, i) => bride(b, i).replace(`translate(${b.x},1340) scale(0.74)`, `translate(${b.x},${i === 1 ? 1290 : 1390}) scale(${i === 1 ? 0.5 : 0.6})`)).join("")}</g>
<rect y="1240" width="1080" height="260" fill="url(#fog)"/>
<g transform="translate(150,1040)"><rect x="-8" y="0" width="16" height="560" fill="#0a0b0e"/><path d="M -34,-70 L 34,-70 L 26,0 L -26,0 Z" fill="#ffd890" opacity="0.85"/><path d="M -42,-70 L 42,-70 L 0,-108 Z M -26,0 L 26,0 L 18,14 L -18,14 Z" fill="#0a0b0e"/></g>
<rect width="1080" height="1920" fill="url(#lampG)"/>
<g transform="translate(560,1200) scale(0.92)">${groom}</g>
<rect y="1500" width="1080" height="420" fill="#05070c" opacity="0.55"/>
<rect width="1080" height="1920" fill="url(#shadeR)"/>
<rect width="1080" height="1920" fill="url(#vig)"/>
<g filter="url(#sh)" font-family="IRANSans" font-weight="900" text-anchor="middle">
  <text x="540" y="400" font-size="128" fill="#f4ead5">سه عروس</text>
  <text x="540" y="545" font-size="120" fill="url(#red)">یک داماد</text>
  <text x="540" y="625" font-size="40" fill="#cfc6b4" letter-spacing="2">پرونده‌ی واقعی · لندن ۱۹۱۵</text>
</g>
</svg>`;
fs.writeFileSync("cover.html", `<!doctype html><html><body style="margin:0;background:#000">${svg}</body></html>`);

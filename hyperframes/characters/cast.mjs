// The rest of the cast and props for the Osama short, in the same style: thick dark outline, flat colours.
export const K = "#1b1715", SW = 8;
const O = `stroke="${K}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"`;
// the courier: round face, neat black hair, moustache, blue kameez over white trousers; one hand scratches his head
export function courier(p = "cu") {
  const SK = "#d39a68", SH = "#b8814f", BL = "#3d6fc4", BLD = "#2f5aa6";
  return `<g id="${p}">
    <path d="M -50,560 L -48,760 M 50,560 L 48,760" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
    <path d="M -76,760 L -36,760 C -30,760 -28,772 -36,776 L -80,776 Z M 76,760 L 36,760 C 30,760 28,772 36,776 L 80,776 Z" fill="#5a3a24" stroke="${K}" stroke-width="5"/>
    <path d="M -92,380 L -100,600 C -40,612 40,612 100,600 L 92,380 Z" fill="#eeece4" ${O}/>
    <path d="M -100,170 C -140,190 -150,280 -150,420 L -146,480 C -60,500 60,500 146,480 L 150,420 C 150,280 140,190 100,170 C 50,150 -50,150 -100,170 Z" fill="${BL}" ${O}/>
    <path d="M 0,170 L 0,300" stroke="${BLD}" stroke-width="6"/>${[200, 240, 280].map((y) => `<circle cx="0" cy="${y}" r="5" fill="${BLD}"/>`).join("")}
    <path d="M -140,210 C -170,300 -170,380 -150,440" stroke="${K}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M -140,210 C -170,300 -170,380 -150,440" stroke="${BL}" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="-150" cy="456" r="20" fill="${SK}" stroke="${K}" stroke-width="6"/>
    <g id="${p}-arm"><path d="M 136,206 C 190,150 196,40 140,-30" stroke="${K}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M 136,206 C 190,150 196,40 140,-30" stroke="${BL}" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="134" cy="-40" r="20" fill="${SK}" stroke="${K}" stroke-width="6"/></g>
    <g id="${p}-head">
      <circle cx="0" cy="40" r="122" fill="${SK}" ${O}/>
      <path d="M 70,-30 C 110,10 112,90 80,140 C 104,80 100,10 70,-30 Z" fill="${SH}" opacity="0.6"/>
      <path d="M -118,20 C -130,-70 -60,-96 0,-96 C 70,-96 128,-66 118,14 C 96,-20 60,-36 20,-30 C -20,-44 -80,-30 -118,20 Z" fill="#1a1412" ${O}/>
      <path d="M -60,0 C -46,-10 -30,-10 -18,-2 M 18,-2 C 30,-10 46,-10 60,0" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="-38" cy="30" rx="9" ry="12" fill="${K}"/><ellipse cx="38" cy="30" rx="9" ry="12" fill="${K}"/>
      <path d="M 0,40 C 4,60 8,76 2,84" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M -40,104 C -26,92 -10,94 0,100 C 10,94 26,92 40,104 C 30,112 12,110 0,106 C -12,110 -30,112 -40,104 Z" fill="#1a1412"/>
      <path d="M -14,128 C -4,124 6,124 14,128" stroke="#7a2e26" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g></g>`;
}
// a little tin soldier for the desk
export const soldier = `<g><rect x="-26" y="-40" width="52" height="16" rx="5" fill="#2e4a2a" ${O}/><rect x="-22" y="-120" width="44" height="70" rx="10" fill="#3b5e34" ${O}/>
  <circle cx="0" cy="-150" r="26" fill="#f0c9a0" ${O}/><rect x="-24" y="-200" width="48" height="36" rx="8" fill="#2e4a2a" ${O}/><path d="M 30,-180 L 30,-50" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>`;
// a giraffe, 0,0 at the hooves; about 1500 tall
export function giraffe() {
  const Y = "#f2b63a", B = "#b8642a";
  const spots = [[-40, -620], [30, -560], [-10, -480], [50, -700], [-30, -760], [20, -880], [-12, -1000], [10, -1120], [-60, -560], [60, -600]];
  return `<g>
    ${[-70, -30, 40, 80].map((x) => `<path d="M ${x},-480 L ${x},0" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M ${x},-480 L ${x},-10" stroke="${Y}" stroke-width="16"/>`).join("")}
    <ellipse cx="0" cy="-560" rx="150" ry="110" fill="${Y}" ${O}/>
    <path d="M -40,-620 C -60,-900 -40,-1150 -10,-1300 L 50,-1300 C 40,-1150 50,-900 60,-640 Z" fill="${Y}" ${O}/>
    ${spots.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${16 + (Math.abs(x) % 9)}" ry="${12 + (Math.abs(y) % 7)}" fill="${B}"/>`).join("")}
    <g transform="translate(20,-1330)"><ellipse cx="0" cy="0" rx="62" ry="44" fill="${Y}" ${O}/><ellipse cx="62" cy="14" rx="36" ry="26" fill="${Y}" ${O}/>
      <path d="M -24,-40 L -28,-86 M 14,-42 L 16,-88" stroke="${K}" stroke-width="10" stroke-linecap="round"/><circle cx="-28" cy="-90" r="10" fill="${B}" ${O}/><circle cx="16" cy="-92" r="10" fill="${B}" ${O}/>
      <circle cx="10" cy="-6" r="9" fill="${K}"/><circle cx="72" cy="10" r="4" fill="${K}"/><path d="M -60,-10 L -88,-24 L -62,-28 Z" fill="${Y}" ${O}/></g>
  </g>`;
}
export const desk = (w = 760) => `<g><rect x="${-w / 2}" y="0" width="${w}" height="44" rx="6" fill="#8a5a34" ${O}/><rect x="${-w / 2 + 30}" y="44" width="${w - 60}" height="70" fill="#7a4e2c" ${O}/>
  <path d="M ${-w / 2 + 50},114 L ${-w / 2 + 50},360 M ${w / 2 - 50},114 L ${w / 2 - 50},360" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M ${-w / 2 + 50},114 L ${-w / 2 + 50},350 M ${w / 2 - 50},114 L ${w / 2 - 50},350" stroke="#7a4e2c" stroke-width="20"/></g>`;
export const fly = `<g><ellipse cx="-8" cy="-10" rx="10" ry="7" fill="#fff" opacity="0.8" stroke="${K}" stroke-width="2"/><ellipse cx="8" cy="-10" rx="10" ry="7" fill="#fff" opacity="0.8" stroke="${K}" stroke-width="2"/><circle r="8" fill="${K}"/></g>`;
export function phone() {
  return `<g><path d="M -110,0 L 110,0 L 96,-70 C 90,-96 -90,-96 -96,-70 Z" fill="#d23a32" ${O}/><path d="M -130,-110 C -130,-150 130,-150 130,-110 L 110,-90 L -110,-90 Z" fill="#d23a32" ${O}/>
    <circle cx="0" cy="-40" r="30" fill="#f4e9e0" ${O}/><circle cx="0" cy="-40" r="10" fill="#d23a32"/></g>`;
}
export function router() {
  return `<g><rect x="-120" y="-50" width="240" height="60" rx="12" fill="#f4f2ec" ${O}/><path d="M -80,-50 L -100,-150 M 80,-50 L 100,-150" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
    ${[-60, -30, 0].map((x) => `<circle cx="${x}" cy="-20" r="6" fill="#4ac06a"/>`).join("")}</g>`;
}
export function tumbleweed(id) {
  return `<g id="${id}"><circle r="70" fill="none" stroke="#a8844e" stroke-width="7"/>${[...Array(9)].map((_, i) => { const a = i * 40 * Math.PI / 180; return `<path d="M ${Math.cos(a) * -66},${Math.sin(a) * -66} C ${Math.cos(a + 1) * 30},${Math.sin(a + 1) * 30} ${Math.cos(a + 2) * 40},${Math.sin(a + 2) * 40} ${Math.cos(a) * 66},${Math.sin(a) * 66}" stroke="#8a6a3a" stroke-width="5" fill="none"/>`; }).join("")}</g>`;
}
// an agent: round head, neat black hair, sunglasses, black suit and tie
export function agent(p = "ag", skin = "#e3b48c", tie = "#c4302a") {
  const SU = "#22252c";
  return `<g id="${p}">
    <path d="M -50,560 L -48,760 M 50,560 L 48,760" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
    <path d="M -80,760 L -36,760 C -30,760 -28,772 -36,778 L -84,778 Z M 80,760 L 36,760 C 30,760 28,772 36,778 L 84,778 Z" fill="${K}"/>
    <path d="M -110,170 C -150,190 -160,300 -160,440 L -150,600 C -60,616 60,616 150,600 L 160,440 C 160,300 150,190 110,170 C 50,150 -50,150 -110,170 Z" fill="${SU}" ${O}/>
    <path d="M -46,160 L 0,300 L 46,160 Z" fill="#f4f2ec" ${O}/><path d="M -10,180 L 10,180 L 16,300 L 0,326 L -16,300 Z" fill="${tie}" ${O}/>
    <path d="M -150,210 C -180,300 -180,380 -160,440" stroke="${K}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M -150,210 C -180,300 -180,380 -160,440" stroke="${SU}" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="-160" cy="456" r="20" fill="${skin}" stroke="${K}" stroke-width="6"/>
    <g id="${p}-arm"><path d="M 140,206 C 200,220 280,200 330,170" stroke="${K}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M 140,206 C 200,220 280,200 330,170" stroke="${SU}" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="344" cy="164" r="20" fill="${skin}" stroke="${K}" stroke-width="6"/></g>
    <g id="${p}-head"><circle cx="0" cy="40" r="122" fill="${skin}" ${O}/>
      <path d="M -120,16 C -128,-76 -50,-96 0,-96 C 70,-96 130,-70 120,10 C 90,-26 40,-34 0,-30 C -40,-34 -96,-24 -120,16 Z" fill="#141010" ${O}/>
      <path d="M -82,16 L -10,16 L -18,50 C -24,60 -66,60 -74,50 Z M 10,16 L 82,16 L 74,50 C 66,60 24,60 18,50 Z" fill="#101010" ${O}/><path d="M -10,22 L 10,22" stroke="${K}" stroke-width="6"/>
      <path d="M -20,112 C -6,108 8,108 20,112" stroke="#6e2c2a" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
}
export const wifi = (col = "#3a8a4a", r = 1) => `<g transform="scale(${r})"><path d="M -60,-20 C -26,-54 26,-54 60,-20 M -40,0 C -18,-22 18,-22 40,0 M -20,20 C -8,10 8,10 20,20" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="0" cy="38" r="9" fill="${col}"/></g>`;

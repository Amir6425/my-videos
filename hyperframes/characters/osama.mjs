// Character: Osama bin Laden, drawn in the reference short's flat cartoon style (thick dark outline, flat colours),
// with his real look: big white wrapped turban with a tail on the shoulder, long narrow face, dark brows,
// long dark beard with grey at the chin, white tunic.
import fs from "node:fs";
const K = "#1b1715", SW = 8;
const SKIN = "#c8925f", SKINSH = "#ad7a4c", WHITE = "#f3f1ea", WHITESH = "#d9d5ca", BEARD = "#2b2420", GREY = "#8c847c";
export function head(p = "ob", o = {}) {
  const BEARD = o.grey ? "#a49d94" : "#2b2420", STREAK = o.grey ? "#d6d0c6" : "#bdb5ab", MOUST = o.grey ? "#8e877e" : "#2b2420";
  const h = `<g id="${p}-head">
    <path d="M -108,-60 C -116,60 -90,176 0,188 C 90,176 116,60 108,-60 C 100,-130 -100,-130 -108,-60 Z" fill="${SKIN}" stroke="${K}" stroke-width="${SW}"/>
    <path d="M 70,-80 C 110,-40 112,60 92,120 C 110,60 108,-30 70,-80 Z" fill="${SKINSH}" opacity="0.6"/>
    <path d="M -76,-34 C -60,-50 -30,-50 -14,-38" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M 14,-38 C 30,-50 60,-50 76,-34" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M -72,-6 C -60,-20 -30,-20 -18,-6 C -30,4 -60,4 -72,-6 Z" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="-42" cy="-8" r="10" fill="#2a1a10"/><circle cx="-39" cy="-11" r="3" fill="#fff"/>
    <path d="M 18,-6 C 30,-20 60,-20 72,-6 C 60,4 30,4 18,-6 Z" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="46" cy="-8" r="10" fill="#2a1a10"/><circle cx="49" cy="-11" r="3" fill="#fff"/>
    <g id="${p}-lids" opacity="0"><path d="M -76,-8 C -60,-24 -30,-24 -14,-8 C -30,8 -60,8 -76,-8 Z M 14,-8 C 30,-24 60,-24 76,-8 C 60,8 30,8 14,-8 Z" fill="${SKIN}"/><path d="M -72,-4 C -58,4 -32,4 -18,-4 M 18,-4 C 32,4 58,4 72,-4" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <path d="M -70,10 C -56,16 -36,16 -22,10 M 22,10 C 36,16 56,16 70,10" stroke="${SKINSH}" stroke-width="4" fill="none"/>
    <path d="M 2,-26 C 4,10 6,40 14,58 C 4,66 -10,66 -18,60" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- beard: from the sideburns down past the chin, dark, grey streaks in the middle -->
    <path d="M -110,-4 C -112,70 -104,120 -96,160 C -88,230 -50,290 0,296 C 50,290 88,230 96,160 C 104,120 112,70 110,-4 C 100,56 88,90 66,104 C 40,88 -40,88 -66,104 C -88,90 -100,56 -110,-4 Z" fill="${BEARD}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <defs><radialGradient id="${p}-gb" cx="0.5" cy="0.45" r="0.5"><stop offset="0" stop-color="${o.grey ? "#e2ddd4" : "#9a928a"}" stop-opacity="0.85"/><stop offset="1" stop-color="${o.grey ? "#e2ddd4" : "#9a928a"}" stop-opacity="0"/></radialGradient></defs><ellipse cx="0" cy="205" rx="62" ry="86" fill="url(#${p}-gb)"/>${[[-22, 168, -16, 250], [-4, 172, -2, 272], [14, 166, 10, 256], [-34, 150, -30, 214], [30, 150, 26, 214]].map(([a, b, c, d]) => `<path d="M ${a},${b} C ${a + 3},${(b + d) / 2} ${c - 3},${(b + d) / 2} ${c},${d}" stroke="${STREAK}" stroke-width="3.5" opacity="0.8" fill="none" stroke-linecap="round"/>`).join("")}
    <path d="M -50,82 C -30,70 -10,72 0,78 C 10,72 30,70 50,82 C 36,92 14,90 0,86 C -14,90 -36,92 -50,82 Z" fill="${BEARD}"/>
    <path d="M -26,106 C -10,120 10,120 26,106" stroke="#7a2e26" stroke-width="7" fill="none" stroke-linecap="round"/>
    <!-- turban: a round wrapped dome with a rolled band across the forehead (no points at the sides) -->
    <path d="M -150,-80 C -172,-196 -100,-276 0,-278 C 100,-276 172,-196 150,-80 Z" fill="${WHITE}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M -146,-150 C -70,-214 70,-224 150,-160" stroke="${WHITESH}" stroke-width="8" fill="none"/>
    <path d="M -120,-210 C -50,-250 60,-256 124,-214" stroke="${WHITESH}" stroke-width="7" fill="none"/>
    <path d="M -70,-120 C -30,-180 50,-226 110,-236" stroke="${WHITESH}" stroke-width="7" fill="none"/>
    <path d="M -158,-74 C -172,-118 -146,-140 -104,-134 C -40,-148 40,-148 104,-134 C 146,-140 172,-118 158,-74 C 150,-44 122,-40 102,-54 C 40,-72 -40,-72 -102,-54 C -122,-40 -150,-44 -158,-74 Z" fill="${WHITE}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M -130,-100 C -60,-118 60,-118 130,-100" stroke="${WHITESH}" stroke-width="7" fill="none" stroke-linecap="round"/>
  </g>`;
  let out = h;
  if (o.angry) out = out.replace(/<path d="M -76,-34 C -60,-50 -30,-50 -14,-38"/, '<path d="M -78,-48 C -60,-44 -34,-34 -14,-24"').replace(/<path d="M 14,-38 C 30,-50 60,-50 76,-34"/, '<path d="M 14,-24 C 34,-34 60,-44 78,-48"');
  if (o.beanie) out = out.replace(/<!-- turban:[\s\S]*$/, `<path d="M -128,-40 C -140,-200 140,-200 128,-40 Z" fill="#2c3038" stroke="${K}" stroke-width="${SW}"/>${[-80, -40, 0, 40, 80].map((x) => `<path d="M ${x},-150 L ${x * 1.1},-50" stroke="#20232a" stroke-width="6"/>`).join("")}<rect x="-140" y="-70" width="280" height="54" rx="22" fill="#363b45" stroke="${K}" stroke-width="${SW}"/></g>`);
  return out;
}
export function body(p = "ob") {
  return `<g id="${p}-body">
    <path d="M -60,600 L -58,770 M 60,600 L 58,770" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
    <path d="M -86,770 L -40,770 C -34,770 -32,782 -40,786 L -90,786 Z M 86,770 L 40,770 C 34,770 32,782 40,786 L 90,786 Z" fill="#6a4a30" stroke="${K}" stroke-width="5"/>
    <path d="M -110,40 C -150,60 -170,140 -176,300 L -190,620 C -100,640 100,640 190,620 L 176,300 C 170,140 150,60 110,40 C 60,20 -60,20 -110,40 Z" fill="${WHITE}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M 120,120 C 140,260 150,440 160,610" stroke="${WHITESH}" stroke-width="10" fill="none"/>
    <path d="M -40,34 L 0,140 L 40,34" stroke="${WHITESH}" stroke-width="6" fill="none"/><path d="M 0,140 L 0,300" stroke="${WHITESH}" stroke-width="5"/>
    <!-- turban tail over the right shoulder -->
    <path d="M 128,-60 C 160,-10 160,80 140,220 C 132,260 106,262 102,220 C 114,100 114,10 104,-40 Z" fill="${WHITE}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M 108,-10 C 118,60 118,140 110,210" stroke="${WHITESH}" stroke-width="6" fill="none"/>
    <!-- arms: thin, sleeves of the tunic -->
    <path d="M -150,90 C -190,200 -196,330 -184,420" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M -150,90 C -190,200 -196,330 -184,420" stroke="${WHITE}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M 160,100 C 196,200 200,330 188,420" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M 160,100 C 196,200 200,330 188,420" stroke="${WHITE}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="-184" cy="440" r="22" fill="${SKIN}" stroke="${K}" stroke-width="6"/><circle cx="188" cy="440" r="22" fill="${SKIN}" stroke="${K}" stroke-width="6"/>
  </g>`;
}
export const osama = (p = "ob", o = {}) => `<g>${body(p).replace(`<g id="${p}-body">`, `<g id="${p}-body" transform="translate(0,170)">`)}<g transform="translate(0,0)">${head(p, o)}</g></g>`;

if (import.meta.url === `file://${process.argv[1]}`) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" width="1600" height="1200">
  <rect width="1600" height="1200" fill="#e9e3d4"/>${[...Array(9)].map((_, i) => `<ellipse cx="${(i * 233) % 1600}" cy="${80 + (i * 137) % 1000}" rx="${70 + (i % 3) * 30}" ry="18" fill="#ddd5c2"/>`).join("")}
  <g transform="translate(400,330) scale(0.82)">${osama("a")}</g>
  <g transform="translate(1110,560) scale(1.75)">${head("b")}</g>
  <image href="ref.jpg" x="1380" y="900" width="200" height="242" preserveAspectRatio="xMidYMid slice"/>
  </svg>`;
  fs.writeFileSync("osama.html", `<!doctype html><html><body style="margin:0">${svg}</body></html>`);
}

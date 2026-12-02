// The hook: three brides side by side in a foggy graveyard; on «به قتل رسیدند» they dissolve into three graves.
import fs from "node:fs";
const DUR = 5.2, NS = 0.2; // the timeline is authored on the original 5.2 s clock…
const OUT = 4.0; // …and played back remapped onto the faster 4 s narration (see MAP)
const MAP = [[0, 0], [0.26, 0.11], [1.35, 1.09], [1.68, 1.27], [3.12, 2.55], [3.53, 2.90], [4.6, 3.68], [5.2, 4.0]];
const W = [["سه", 0.26], ["عروس…", 0.6], ["در", 1.68], ["شب", 1.88], ["عروسی‌شان…", 2.15], ["به", 3.53], ["قتل", 3.70], ["رسیدند!", 3.98]];
const PAGES = [[0, 2, 0.26, 1.6], [2, 5, 1.68, 3.45], [5, 8, 3.53, DUR]];
const brides = [
  { x: 230, hair: "#3a2416", skin: "#e8d6cc", rose: "#b0182a", year: "۱۹۱۲" },
  { x: 540, hair: "#1a1210", skin: "#efdcd2", rose: "#8a1020", year: "۱۹۱۳" },
  { x: 850, hair: "#7a4a24", skin: "#e4d0c4", rose: "#c0203a", year: "۱۹۱۴" },
];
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
const grave = (b, i) => `<g id="g${i}"><g transform="translate(${b.x},1340) scale(0.9)">
  <ellipse cx="0" cy="14" rx="200" ry="40" fill="#1a1612"/><path d="M -190,10 C -150,-40 150,-40 190,10 Z" fill="#2a221a"/>
  <path d="M -130,-10 L -130,-420 C -130,-520 130,-520 130,-420 L 130,-10 Z" fill="#6c707c"/><path d="M 60,-10 L 60,-500 C 100,-480 130,-460 130,-420 L 130,-10 Z" fill="#555964"/>
  <path d="M -130,-10 L -130,-420 C -130,-520 130,-520 130,-420 L 130,-10" stroke="#3e414a" stroke-width="6" fill="none"/>
  <path d="M -10,-430 L 10,-430 L 10,-370 L 46,-370 L 46,-350 L 10,-350 L 10,-280 L -10,-280 L -10,-350 L -46,-350 L -46,-370 L -10,-370 Z" fill="#3e414a"/>
  <text x="0" y="-170" font-family="IRANSans" font-weight="900" font-size="58" fill="#33363e" text-anchor="middle">${b.year}</text>
  <path d="M -100,-90 L 100,-90" stroke="#3e414a" stroke-width="5"/>
  <g transform="translate(-40,-2) rotate(-70)">${[[-16, -6], [0, -18], [16, -6], [0, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${b.rose}"/>`).join("")}<path d="M 0,8 L 0,80" stroke="#2f5a2a" stroke-width="6"/></g>
  <path d="M 30,-6 C 70,-30 120,-24 150,-4" stroke="#ffffff" stroke-width="16" fill="none" opacity="0.5"/>
</g></g>`;
const dust = brides.map((b, i) => [...Array(14)].map((_, k) => `<circle class="d${i}" cx="${b.x - 150 + ((k * 73) % 300)}" cy="${640 + ((k * 151) % 640)}" r="${3 + (k % 4)}" fill="#e8ecff" opacity="0"/>`).join("")).join("");
const crosses = [[90, 1290, 0.5], [990, 1300, 0.55], [160, 1120, 0.32], [930, 1110, 0.3], [420, 1100, 0.25], [660, 1105, 0.26]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M -18,-300 L 18,-300 L 18,-220 L 90,-220 L 90,-184 L 18,-184 L 18,0 L -18,0 L -18,-184 L -90,-184 L -90,-220 L -18,-220 Z" fill="#141820"/></g>`).join("");
const trees = [[60, 1250, 1.2], [1030, 1240, 1.1]].map(([x, y, s]) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M -14,0 L -10,-500 L -60,-640 M -10,-420 L 70,-560 M 0,-500 L 30,-700 M -10,-300 L -90,-380" stroke="#0a0c12" stroke-width="22" fill="none" stroke-linecap="round"/></g>`).join("");
const cap = PAGES.map(([a, b], p) => `<div class="cap-page" id="cp${p}">${W.slice(a, b).map(([w], k) => `<span class="cap-w" id="cw${a + k}">${w}</span>`).join(" ")}</div>`).join("");
const capJs = PAGES.map(([a, b, t0, t1], p) => `tl.set("#cp${p}", { opacity: 1 }, ${t0}); tl.set("#cp${p}", { opacity: 0 }, ${t1});` +
  W.slice(a, b).map(([, s], k) => { const e = a + k + 1 < b ? W[a + k + 1][1] : t1; return `tl.set("#cw${a + k}", { color: "#FFD873", scale: 1.1 }, ${s}); tl.set("#cw${a + k}", { color: "#ffffff", scale: 1 }, ${e});`; }).join(" ")).join("\n");
const html = `<!doctype html>
<html lang="fa" data-resolution="portrait"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" /><title>Three Brides Hook</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
  @font-face { font-family: "IRANSans"; src: url('assets/fonts/IRANSans-Black.ttf') format('truetype'); font-weight: 900; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1080px; height: 1920px; overflow: hidden; background: #000; }
  #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #05070d; }
  .L { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
  .cap-page { position: absolute; left: 90px; right: 90px; top: 1430px; text-align: center; direction: rtl; opacity: 0;
    font-family: "IRANSans", sans-serif; font-weight: 900; font-size: 60px; line-height: 1.5; color: #fff;
    text-shadow: 0 4px 14px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.9); }
  .cap-w { display: inline-block; margin: 0 8px; }
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${OUT}" data-width="1080" data-height="1920">
  <div id="scene" class="clip L" data-start="0" data-duration="${OUT}" data-track-index="1">
  <svg id="world" class="L" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060b"/><stop offset="0.6" stop-color="#1a2236"/><stop offset="1" stop-color="#0c0f16"/></linearGradient>
      <radialGradient id="moonG"><stop offset="0" stop-color="#dfe6ff" stop-opacity="0.45"/><stop offset="1" stop-color="#dfe6ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="spot" cx="540" cy="1000" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#b8c6ff" stop-opacity="0.22"/><stop offset="1" stop-color="#b8c6ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a96b4" stop-opacity="0"/><stop offset="0.5" stop-color="#8a96b4" stop-opacity="0.35"/><stop offset="1" stop-color="#8a96b4" stop-opacity="0"/></linearGradient>
      <radialGradient id="vig" cx="50%" cy="48%" r="70%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.85"/></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#sky)"/>
    ${[...Array(36)].map((_, i) => `<circle cx="${(i * 149) % 1080}" cy="${(i * 53) % 520}" r="${1 + (i % 2)}" fill="#cfd8ef" opacity="0.35"/>`).join("")}
    <circle cx="800" cy="300" r="300" fill="url(#moonG)"/><circle cx="800" cy="300" r="100" fill="#e8edff"/><circle cx="765" cy="280" r="18" fill="#cdd4ec"/><circle cx="835" cy="332" r="12" fill="#cdd4ec"/>
    <g id="cam">
      ${trees}${crosses}
      <rect y="1150" width="1080" height="80" fill="url(#fog)"/>
      <path d="M 0,1260 C 300,1230 780,1240 1080,1255 L 1080,1920 L 0,1920 Z" fill="#0d1014"/>
      <rect width="1080" height="1920" fill="url(#spot)"/>
      ${brides.map(grave).join("")}
      ${brides.map(bride).join("")}
      ${dust}
      <g id="fogA" opacity="0.8"><rect x="-300" y="1260" width="1700" height="260" fill="url(#fog)"/></g>
    </g>
    <rect width="1080" height="1920" fill="url(#vig)"/>
    <rect id="flash" width="1080" height="1920" fill="#e8eeff" opacity="0"/>
  </svg>
  </div>
  <div id="caps" class="clip L" data-start="0" data-duration="${OUT}" data-track-index="2">${cap}</div>
  <audio id="nar" class="clip" src="assets/audio/narr-fast.mp3" data-start="0.05" data-duration="3.92" data-track-index="4" data-volume="1"></audio>
  <audio id="fx" class="clip" src="assets/audio/fx.mp3" data-start="0" data-duration="${OUT}" data-track-index="3" data-volume="0.35"></audio>
</div>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  tl.fromTo("#world", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0);
  tl.fromTo("#cam", { scale: 1.0, transformOrigin: "540px 1000px" }, { scale: 1.12, transformOrigin: "540px 1000px", duration: ${DUR}, ease: "none" }, 0);
  tl.fromTo("#fogA", { x: -120 }, { x: 120, duration: ${DUR}, ease: "none" }, 0);
  ${brides.map((_, i) => `tl.set("#g${i}", { opacity: 0 }, 0);
  tl.fromTo("#b${i}", { opacity: 0, y: 30, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "power2.out" }, ${(0.22 + i * 0.14).toFixed(2)});
  tl.fromTo("#v${i}", { skewX: 0 }, { skewX: ${i % 2 ? 5 : -5}, svgOrigin: "${brides[i].x} 570", duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 2 }, 0.4);
  tl.to("#b${i}", { opacity: 0.55, duration: 1.3, ease: "sine.inOut" }, ${(1.75 + i * 0.12).toFixed(2)});
  tl.to("#b${i}", { opacity: 0, y: -60, filter: "blur(16px)", duration: 0.75, ease: "power1.in" }, ${(3.55 + i * 0.12).toFixed(2)});
  tl.fromTo(".d${i}", { opacity: 0, y: 0 }, { opacity: 0.9, y: -220, duration: 0.9, ease: "power1.out", stagger: 0.02 }, ${(3.6 + i * 0.12).toFixed(2)});
  tl.to(".d${i}", { opacity: 0, duration: 0.4 }, ${(4.4 + i * 0.12).toFixed(2)});
  tl.fromTo("#g${i}", { opacity: 0, filter: "blur(12px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" }, ${(3.85 + i * 0.12).toFixed(2)});`).join("\n  ")}
  tl.fromTo("#flash", { opacity: 0 }, { opacity: 0.85, duration: 0.05 }, 3.46); tl.to("#flash", { opacity: 0, duration: 0.12 }, 3.51);
  tl.to("#flash", { opacity: 0.4, duration: 0.04 }, 3.66); tl.to("#flash", { opacity: 0, duration: 0.3 }, 3.70);
  ${capJs}
  const outer = gsap.timeline({ paused: true });
  const MAP = ${JSON.stringify(MAP)};
  for (let i = 1; i < MAP.length; i++) outer.add(tl.tweenFromTo(MAP[i - 1][0], MAP[i][0], { duration: MAP[i][1] - MAP[i - 1][1], ease: "none", immediateRender: false }), MAP[i - 1][1]);
  window.__timelines["main"] = outer;
</script>
</body></html>`;
fs.writeFileSync("index.html", html);

// A 30-second staging test in the style of reference 5 (2:10–2:40): a living room with three caricatures, fade, then the
// bearded man with a rifle and the skinny young man walking through a night forest while talking. No voices.
import fs from "node:fs";
const W = 1920, H = 1080, DUR = 30, OL = "#2a1a12";
const o = (w = 4) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const SK = "#eab48c", SKS = "#cf9670";
// ── the bearded man: bald, huge black beard, red bulb nose, white robe over a big belly, sandals ──
function bearded(p, { rifle = false } = {}) {
  return `<g id="${p}"><g id="${p}-bob">
    <g id="${p}-legL"><path d="M -60,-60 L -64,-8" stroke="${SKS}" stroke-width="26" stroke-linecap="round"/><ellipse cx="-74" cy="0" rx="46" ry="14" fill="#7a4a2a" ${o()}/></g>
    <g id="${p}-legR"><path d="M 60,-60 L 64,-8" stroke="${SKS}" stroke-width="26" stroke-linecap="round"/><ellipse cx="74" cy="0" rx="46" ry="14" fill="#7a4a2a" ${o()}/></g>
    <path d="M -150,-50 C -200,-220 -180,-430 -70,-480 L 70,-480 C 180,-430 200,-220 150,-50 C 60,-30 -60,-30 -150,-50 Z" fill="#f6f6f2" ${o()}/>
    <path d="M 120,-430 C 190,-330 200,-180 150,-50 C 120,-44 100,-40 80,-38 C 130,-160 140,-300 120,-430 Z" fill="#d9d9d2"/>
    <path d="M -40,-470 L -30,-380" ${o(3)}/>
    ${rifle ? `<g transform="translate(-30,-250) rotate(16)"><rect x="-330" y="-10" width="300" height="20" rx="6" fill="#3a3a40" ${o(3)}/><rect x="-200" y="-36" width="120" height="22" rx="10" fill="#2a2a30" ${o(3)}/>
      <path d="M -40,-18 L 150,-26 C 200,-28 220,10 200,40 L 150,40 L 120,14 L -40,18 Z" fill="#a8622e" ${o(3)}/><path d="M 20,-6 L 120,-10" stroke="#7a4420" stroke-width="5"/></g>
      <circle cx="-120" cy="-230" r="26" fill="${SK}" ${o(3)}/><circle cx="70" cy="-200" r="28" fill="${SK}" ${o(3)}/>` : `<path d="M -150,-380 C -190,-300 -190,-220 -170,-170" stroke="${OL}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M -150,-380 C -190,-300 -190,-220 -170,-170" stroke="#f6f6f2" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="-168" cy="-156" r="24" fill="${SK}" ${o(3)}/>
      <path d="M 150,-380 C 190,-300 190,-220 170,-170" stroke="${OL}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M 150,-380 C 190,-300 190,-220 170,-170" stroke="#e8e8e2" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="168" cy="-156" r="24" fill="${SK}" ${o(3)}/>`}
    <g id="${p}-head" transform="translate(0,-575)">
      <ellipse cx="-98" cy="10" rx="20" ry="28" fill="${SK}" ${o(3)}/><ellipse cx="98" cy="10" rx="20" ry="28" fill="${SK}" ${o(3)}/>
      <ellipse cx="0" cy="0" rx="100" ry="112" fill="${SK}" ${o()}/><path d="M -60,-90 C -20,-108 30,-108 64,-88" stroke="#f6d0b0" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M -96,10 C -100,90 -60,150 0,156 C 60,150 100,90 96,10 C 80,40 60,56 40,58 C 20,40 -20,40 -40,58 C -60,56 -80,40 -96,10 Z" fill="#141010" ${o(3)}/>
      <path d="M -66,-34 C -50,-48 -26,-48 -12,-38 M 12,-38 C 26,-48 50,-48 66,-34" stroke="#141010" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="-36" cy="-14" rx="14" ry="12" fill="#fff" ${o(2)}/><ellipse cx="34" cy="-14" rx="14" ry="12" fill="#fff" ${o(2)}/><circle cx="-32" cy="-12" r="6" fill="#141010"/><circle cx="30" cy="-12" r="6" fill="#141010"/>
      <path d="M -50,-24 C -40,-30 -28,-30 -20,-26 M 20,-26 C 28,-30 40,-30 50,-24" stroke="${SKS}" stroke-width="4" fill="none"/>
      <ellipse cx="-6" cy="22" rx="30" ry="24" fill="#e8584a" ${o(3)}/><ellipse cx="-14" cy="14" rx="8" ry="6" fill="#ff9a8a"/>
      <g transform="translate(0,72)"><g id="${p}-mouth"><ellipse cx="0" cy="0" rx="26" ry="12" fill="#5a1a1a" ${o(3)}/><path d="M -20,-6 L 20,-6" stroke="#fff" stroke-width="5"/></g></g>
    </g></g></g>`;
}
// ── the skinny young man: brown quiff, long pointy nose, sleepy eyes, stubble, skinny pink trousers ──
function skinny(p, { top = "" } = {}) {
  const leg = (s, id) => `<g id="${id}"><path d="M ${s * 18},-330 C ${s * 26},-220 ${s * 24},-120 ${s * 20},-24 L ${s * 20 - s * 2},-24" stroke="${OL}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M ${s * 18},-330 C ${s * 26},-220 ${s * 24},-120 ${s * 20},-24" stroke="#f048a8" stroke-width="32" fill="none" stroke-linecap="round"/>
    <path d="M ${s * 20 - 34},-20 L ${s * 20 + 30},-20 C ${s * 20 + 44},-12 ${s * 20 + 44},2 ${s * 20 + 30},4 L ${s * 20 - 36},4 Z" fill="#f4f4f4" ${o(3)}/></g>`;
  return `<g id="${p}"><g id="${p}-bob">${leg(-1, `${p}-legL`)}${leg(1, `${p}-legR`)}
    <path d="M -46,-360 L 46,-360 L 48,-320 L -48,-320 Z" fill="#f048a8" ${o(3)}/>
    <path d="M -44,-520 C -60,-500 -62,-420 -50,-360 L 50,-360 C 62,-420 60,-500 44,-520 Z" fill="${top || SK}" ${o()}/>
    ${top ? `<path d="M -30,-520 L -20,-480 C -6,-470 6,-470 20,-480 L 30,-520" fill="${SK}" ${o(3)}/>` : `<path d="M -20,-470 C -10,-462 10,-462 20,-470 M -6,-420 C 0,-416 4,-416 8,-420" stroke="${SKS}" stroke-width="4" fill="none"/>`}
    <path d="M -44,-510 C -74,-460 -80,-400 -70,-330" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M -44,-510 C -74,-460 -80,-400 -70,-330" stroke="${SK}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M 44,-510 C 74,-460 80,-400 70,-330" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M 44,-510 C 74,-460 80,-400 70,-330" stroke="${SKS}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M -12,-560 L -12,-515 L 12,-515 L 12,-560 Z" fill="${SK}" ${o(3)}/>
    <g id="${p}-head" transform="translate(0,-630)">
      <ellipse cx="0" cy="0" rx="58" ry="76" fill="${SK}" ${o()}/><ellipse cx="54" cy="4" rx="12" ry="18" fill="${SK}" ${o(3)}/>
      <path d="M -60,-30 C -66,-90 -20,-120 20,-110 C 30,-140 70,-130 66,-96 C 80,-80 70,-40 60,-30 C 50,-60 20,-74 -10,-66 C -30,-60 -50,-48 -60,-30 Z" fill="#9a5a2a" ${o(3)}/>
      <path d="M -30,-80 L -20,-108 M 0,-86 L 14,-118 M 30,-84 L 46,-110" stroke="#6a3a1a" stroke-width="4"/>
      <path d="M -40,-24 C -32,-30 -20,-30 -12,-24 M 4,-24 C 12,-30 24,-30 32,-24" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="-26" cy="-10" rx="11" ry="8" fill="#fff" ${o(2)}/><ellipse cx="18" cy="-10" rx="11" ry="8" fill="#fff" ${o(2)}/><circle cx="-26" cy="-8" r="5" fill="${OL}"/><circle cx="18" cy="-8" r="5" fill="${OL}"/>
      <path d="M -38,-14 L -14,-14 M 6,-14 L 30,-14" stroke="${SK}" stroke-width="7"/><path d="M -38,-14 L -14,-14 M 6,-14 L 30,-14" stroke="${OL}" stroke-width="3"/>
      <path d="M -6,-4 C -30,14 -66,30 -80,36 C -60,40 -24,34 -2,24 Z" fill="${SK}" ${o(3)}/>
      ${[...Array(14)].map((_, i) => `<circle cx="${-34 + (i % 7) * 11}" cy="${40 + Math.floor(i / 7) * 12}" r="1.8" fill="#8a6a50"/>`).join("")}
      <g transform="translate(-10,46)"><g id="${p}-mouth"><path d="M -18,0 C -8,6 8,6 18,0 C 10,10 -10,10 -18,0 Z" fill="#7a2a2a" ${o(3)}/></g></g>
    </g></g></g>`;
}
// ── the blonde woman: blonde bob, big red lips, purple eyeshadow, black crop top, ripped jeans, heels ──
function blonde(p) {
  return `<g id="${p}"><g id="${p}-bob">
    ${[-1, 1].map((s) => `<path d="M ${s * 26},-330 C ${s * 34},-220 ${s * 30},-110 ${s * 22},-30" stroke="${OL}" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M ${s * 26},-330 C ${s * 34},-220 ${s * 30},-110 ${s * 22},-30" stroke="#a6c4dc" stroke-width="42" fill="none" stroke-linecap="round"/>
      <path d="M ${s * 30 - 12},-200 l 20,0 M ${s * 28 - 10},-120 l 16,4" stroke="#f0d8c0" stroke-width="6"/><path d="M ${s * 22 - 20},-24 L ${s * 22 + 26},-6 L ${s * 22 + 28},6 L ${s * 22 - 18},4 Z M ${s * 22 - 14},2 L ${s * 22 - 16},14" fill="#fff" ${o(3)}/>`).join("")}
    <path d="M -56,-350 L 56,-350 L 62,-320 L -62,-320 Z" fill="#a6c4dc" ${o(3)}/><path d="M -50,-420 C -56,-400 -56,-370 -54,-350 L 54,-350 C 56,-370 56,-400 50,-420 Z" fill="${SK}" ${o(3)}/>
    <path d="M -54,-520 C -74,-500 -70,-440 -54,-420 L 54,-420 C 70,-440 74,-500 54,-520 Z" fill="#2a2a2e" ${o()}/>
    <path d="M -52,-510 C -80,-460 -84,-400 -74,-340 M 52,-510 C 80,-460 84,-400 74,-340" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M -52,-510 C -80,-460 -84,-400 -74,-340 M 52,-510 C 80,-460 84,-400 74,-340" stroke="${SK}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M -12,-560 L -12,-515 L 12,-515 L 12,-560 Z" fill="${SK}" ${o(3)}/>
    <g id="${p}-head" transform="translate(0,-630)">
      <path d="M -74,10 C -86,-80 -40,-104 0,-104 C 40,-104 86,-80 74,10 C 76,40 60,50 50,40 L -50,40 C -60,50 -76,40 -74,10 Z" fill="#f2d25a" ${o(3)}/>
      <ellipse cx="0" cy="4" rx="56" ry="68" fill="${SK}" ${o()}/>
      <path d="M -60,-30 C -40,-80 30,-90 62,-40 C 40,-56 0,-60 -20,-50 C -36,-44 -50,-38 -60,-30 Z" fill="#f2d25a" ${o(3)}/>
      <path d="M -40,-12 C -30,-26 -14,-26 -6,-12 Z M 8,-12 C 16,-26 32,-26 42,-12 Z" fill="#b06ad0"/>
      <ellipse cx="-22" cy="-6" rx="10" ry="8" fill="#fff" ${o(2)}/><ellipse cx="24" cy="-6" rx="10" ry="8" fill="#fff" ${o(2)}/><circle cx="-22" cy="-4" r="5" fill="${OL}"/><circle cx="24" cy="-4" r="5" fill="${OL}"/>
      <path d="M -40,-14 L -46,-20 M -36,-16 L -40,-24 M 40,-14 L 46,-20 M 36,-16 L 40,-24" stroke="${OL}" stroke-width="3"/>
      <path d="M 0,0 C -4,12 -4,20 4,22" stroke="${SKS}" stroke-width="4" fill="none"/>
      <g transform="translate(0,40)"><g id="${p}-mouth"><path d="M -26,0 C -16,-12 -4,-8 0,-4 C 4,-8 16,-12 26,0 C 16,16 -16,16 -26,0 Z" fill="#e0282a" ${o(3)}/></g></g>
    </g></g></g>`;
}
const walk = (p, t0, t1, step = 0.4, amp = 16) => { const n = Math.floor((t1 - t0) / step); return [...Array(n)].map((_, k) => { const a = k % 2 ? 1 : -1, t = (t0 + k * step).toFixed(2);
  return `tl.to("#${p}-legL", { rotation: ${amp * a}, svgOrigin: "-20 -330", duration: ${step}, ease: "sine.inOut" }, ${t}); tl.to("#${p}-legR", { rotation: ${-amp * a}, svgOrigin: "20 -330", duration: ${step}, ease: "sine.inOut" }, ${t});
  tl.to("#${p}-bob", { y: -10, duration: ${step / 2}, ease: "sine.out" }, ${t}); tl.to("#${p}-bob", { y: 0, duration: ${step / 2}, ease: "sine.in" }, ${(t0 + k * step + step / 2).toFixed(2)});`; }).join("\n"); };
const talk = (p, t0, t1) => { const n = Math.floor((t1 - t0) / 0.14); return [...Array(n)].map((_, k) => `tl.to("#${p}-mouth", { scaleY: ${[1.8, 0.6, 1.4, 0.8, 2.0, 0.5][k % 6]}, transformOrigin: "50% 30%", duration: 0.12 }, ${(t0 + k * 0.14).toFixed(2)});`).join(" ") + ` tl.to("#${p}-mouth", { scaleY: 1, duration: 0.1 }, ${t1});`; };
const sway = (p, t0, t1) => `tl.to("#${p}-bob", { rotation: 1.5, svgOrigin: "0 0", duration: 0.9, yoyo: true, repeat: ${Math.floor((t1 - t0) / 0.9)}, ease: "sine.inOut" }, ${t0});`;
const js = [];
// ── 1 · the living room ───────────────────────────────────────────────────────────────────────────
const room = `<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b89a86"/><stop offset="1" stop-color="#d8bba4"/></linearGradient>
  <linearGradient id="rug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a82424"/><stop offset="1" stop-color="#c83232"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#wall)"/><rect width="${W}" height="40" fill="#8a6a56"/><path d="M 120,0 L 120,780" stroke="#9a7a66" stroke-width="10"/><rect x="0" y="0" width="120" height="${H}" fill="#a4866f"/>
  <rect y="760" width="${W}" height="320" fill="#5a2a1a"/><path d="M 60,1080 L 300,800 L 1700,800 L 1900,1080 Z" fill="url(#rug)" ${o()}/>
  <g transform="translate(1640,90) rotate(-8)"><rect x="-80" y="-60" width="160" height="200" fill="#8a5a3a" ${o()}/><rect x="-62" y="-42" width="124" height="164" fill="#c86a6a" ${o(3)}/></g>
  <g transform="translate(960,760)"><path d="M -360,-60 L -360,-250 C -360,-300 360,-300 360,-250 L 360,-60 Z" fill="#8a5426" ${o()}/>${[-240, -80, 80, 240].map((x) => `<circle cx="${x}" cy="-200" r="7" fill="#6a3a16"/><circle cx="${x}" cy="-130" r="7" fill="#6a3a16"/>`).join("")}
    <path d="M -420,0 L -420,-170 C -420,-200 -360,-210 -350,-180 L -350,-60 L 350,-60 L 350,-180 C 360,-210 420,-200 420,-170 L 420,0 Z" fill="#9a6230" ${o()}/><path d="M -350,-60 L 350,-60 L 350,0 L -350,0 Z" fill="#a86c36" ${o()}/>
    <path d="M -400,0 L -400,30 M 400,0 L 400,30" stroke="${OL}" stroke-width="16"/></g>`;
const s1 = `<g id="s1">${room}<ellipse cx="420" cy="985" rx="110" ry="18" fill="#000" opacity="0.18"/><ellipse cx="1180" cy="985" rx="100" ry="18" fill="#000" opacity="0.18"/><ellipse cx="1440" cy="985" rx="170" ry="22" fill="#000" opacity="0.18"/>
  <g transform="translate(420,980) scale(1.18)">${skinny("b1")}</g><g transform="translate(1180,980) scale(1.18)">${blonde("w1")}</g><g transform="translate(1440,985) scale(1.08)">${bearded("a1")}</g></g>`;
js.push(talk("a1", 0.4, 2.6), talk("b1", 3.0, 4.6), talk("a1", 4.9, 6.6), sway("b1", 0, 7.5), sway("w1", 0.3, 7.5));
js.push(`tl.to("#a1-head", { rotation: -6, duration: 0.3, yoyo: true, repeat: 3, svgOrigin: "0 -480" }, 5.0); tl.to("#b1-head", { rotation: 5, duration: 0.4, yoyo: true, repeat: 1, svgOrigin: "0 -560" }, 3.0);`);
// ── 2 · the night forest: they walk, the forest slides past behind them ──────────────────────────
const tree = (x, s, c1, c2) => `<g transform="translate(${x},860) scale(${s})"><path d="M -40,0 C -30,-200 -50,-400 -20,-620 L 30,-620 C 50,-400 40,-200 50,0 Z" fill="${c1}" ${o(3)}/><path d="M 10,-620 C 20,-400 30,-200 40,0 L 50,0 C 40,-200 50,-400 30,-620 Z" fill="${c2}"/></g>`;
const bush = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${[[-90, 0, 80], [-20, -50, 100], [70, -10, 85], [130, 20, 60]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}" ${o(3)}/>`).join("")}${[[-40, -60], [30, -90], [90, -30]].map(([a, b]) => `<path d="M ${a},${b} c 10,-10 20,-10 30,0" stroke="#7ab0a8" stroke-width="4" fill="none" opacity="0.6"/>`).join("")}</g>`;
const strip = (w, layer) => { let s = ""; for (let x = -200; x < w; x += layer.gap) s += layer.draw(x); return s; };
const far = { gap: 300, draw: (x) => tree(x + ((x * 7) % 120), 0.9, "#24366a", "#1c2a54") + bush(x + 140, 760, 0.9, "#2a5a6a") };
const mid = { gap: 520, draw: (x) => tree(x + 200, 1.3, "#2e4a86", "#22386a") + bush(x, 840, 1.1, "#2f7070") };
const s2 = `<g id="s2"><defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16244a"/><stop offset="1" stop-color="#2a3e6e"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky2)"/><g id="s2-far">${strip(6000, far)}</g><g id="s2-mid">${strip(7000, mid)}</g>
  <rect y="860" width="${W}" height="220" fill="#3c5480"/><path d="M 0,880 C 400,860 1200,900 1920,870" stroke="#4a6494" stroke-width="20" fill="none"/>
  <g id="s2-stones">${[...Array(30)].map((_, i) => `<ellipse cx="${i * 230 + 60}" cy="${900 + (i % 3) * 40}" rx="${14 + (i % 4) * 6}" ry="7" fill="#5a72a0"/>`).join("")}</g>
  <ellipse cx="760" cy="975" rx="170" ry="20" fill="#000" opacity="0.25"/><ellipse cx="1180" cy="975" rx="100" ry="16" fill="#000" opacity="0.25"/>
  <g transform="translate(760,1000) scale(1.25)">${bearded("a2", { rifle: true })}</g><g transform="translate(1200,1000) scale(1.32)">${skinny("b2", { top: "#3aa8e0" })}</g>
  <g id="s2-grass">${[...Array(90)].map((_, i) => `<path d="M ${4400 + i * 22},1080 l ${-8 + (i % 3) * 8},-${60 + (i * 37) % 70}" stroke="${i % 2 ? "#4a8a3a" : "#3a7a2e"}" stroke-width="7" stroke-linecap="round"/>`).join("")}<rect x="4380" y="1040" width="2200" height="40" fill="#3a7a2e"/></g>
  <rect id="s2-fade" width="${W}" height="${H}" fill="#000"/></g>`;
js.push(walk("a2", 8, 30, 0.42, 10), walk("b2", 8, 30, 0.36, 18));
js.push(`tl.fromTo("#s2-far", { x: 0 }, { x: -1100, duration: 22, ease: "none" }, 8); tl.fromTo("#s2-mid", { x: 0 }, { x: -2400, duration: 22, ease: "none" }, 8);
  tl.fromTo("#s2-stones", { x: 0 }, { x: -3200, duration: 22, ease: "none" }, 8); tl.fromTo("#s2-grass", { x: 0 }, { x: -4400, duration: 22, ease: "none" }, 8);
  tl.fromTo("#s2-fade", { opacity: 1 }, { opacity: 0, duration: 0.6 }, 7.6);`);
js.push(talk("a2", 9.0, 12.6), talk("b2", 13.0, 15.8), talk("a2", 16.2, 19.6), talk("b2", 20.0, 22.8), talk("a2", 23.2, 25.0), talk("b2", 25.3, 26.4), talk("a2", 26.8, 29.6));
js.push(`tl.to("#a2-head", { rotation: 6, svgOrigin: "0 -480", duration: 0.4, yoyo: true, repeat: 1 }, 14.0); tl.to("#b2-head", { rotation: -8, svgOrigin: "0 -560", duration: 0.5, yoyo: true, repeat: 1 }, 17.0);
  tl.to("#a2-head", { rotation: 10, svgOrigin: "0 -480", duration: 0.3, yoyo: true, repeat: 3 }, 27.0);`);
const html = `<!doctype html><html><head><meta charset="UTF-8" /><meta name="viewport" content="width=${W}, height=${H}" /><title>Cartoon Test</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>* { margin: 0; padding: 0; } html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #000; } .L { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; }
#root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
  <div class="clip L" data-start="0" data-duration="7.6" data-track-index="1"><svg class="L" viewBox="0 0 ${W} ${H}">${s1}<rect id="s1-fade" width="${W}" height="${H}" fill="#000" opacity="0"/></svg></div>
  <div class="clip L" data-start="7.6" data-duration="${DUR - 7.6}" data-track-index="1"><svg class="L" viewBox="0 0 ${W} ${H}">${s2}</svg></div>
</div>
<script>window.__timelines = window.__timelines || {}; const tl = gsap.timeline({ paused: true });
  ${js.join("\n  ")}
  tl.to("#s1-fade", { opacity: 1, duration: 0.8 }, 6.8);
  window.__timelines["main"] = tl;</script></body></html>`;
fs.writeFileSync("index.html", html); console.log("ok");

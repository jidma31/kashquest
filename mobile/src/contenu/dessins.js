// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.

/* eslint-disable */

let MGN = 0, CHN = 0, cupN = 0;

export const ACCS = {
  party:`<path d="M34 34 L58 5 L84 34 Z" fill="#c76bff" stroke="#1b1f5e" stroke-width="3.2" stroke-linejoin="round"/><circle cx="58" cy="5" r="6" fill="#ffc233" stroke="#1b1f5e" stroke-width="2.6"/><circle cx="52" cy="22" r="3.2" fill="#ffd23d"/><circle cx="66" cy="14" r="3.2" fill="#ff5c8a"/><circle cx="60" cy="28" r="3" fill="#19c7ff"/>`,
  hearts:`<path d="M20 20 c-7 -8 -18 3 -8 12 l8 7 8 -7 c10 -9 -1 -20 -8 -12z" fill="#ff3b6b" stroke="#1b1f5e" stroke-width="2.6" stroke-linejoin="round"/><path d="M96 10 c-5 -6 -13 2 -6 8 l6 5 6 -5 c7 -6 -1 -14 -6 -8z" fill="#ff7aa8" stroke="#1b1f5e" stroke-width="2.4" stroke-linejoin="round"/><path d="M66 4 c-4 -5 -11 2 -5 7 l5 4 5 -4 c6 -5 -1 -12 -5 -7z" fill="#ff3b6b" stroke="#1b1f5e" stroke-width="2.2" stroke-linejoin="round"/>`,
  grad:`<path d="M60 12 L102 27 L60 42 L18 27 Z" fill="#1b1f5e" stroke="#1b1f5e" stroke-width="3" stroke-linejoin="round"/><path d="M38 36 L38 50 Q60 60 82 50 L82 36 L60 44 Z" fill="#2c3aa8" stroke="#1b1f5e" stroke-width="3" stroke-linejoin="round"/><path d="M98 28 L98 48" stroke="#ffc233" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="50" r="4" fill="#ffc233" stroke="#1b1f5e" stroke-width="2"/>`,
  witch:`<ellipse cx="60" cy="27" rx="32" ry="7" fill="#3a1860" stroke="#1b1f5e" stroke-width="3.2"/><path d="M40 26 Q44 12 64 1 Q66 14 80 26 Z" fill="#5b2a86" stroke="#1b1f5e" stroke-width="3.2" stroke-linejoin="round"/><rect x="48" y="17" width="24" height="6" fill="#ff9f1c" stroke="#1b1f5e" stroke-width="2.2" transform="rotate(-6 60 20)"/>`,
  santa:`<path d="M30 32 Q32 8 62 8 Q86 8 98 30 L90 34 Q60 22 30 32 Z" fill="#d6283f" stroke="#1b1f5e" stroke-width="3.2" stroke-linejoin="round"/><path d="M24 34 Q60 22 96 34 L93 43 Q60 31 27 43 Z" fill="#fff" stroke="#1b1f5e" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="30" r="7" fill="#fff" stroke="#1b1f5e" stroke-width="3"/>`,
  flowers:(function(){ let h = ""; const cols = ["#ff7eb9", "#ffd23d", "#fff", "#7ad66b", "#ff7eb9", "#ffd23d", "#fff"]; for (let i = 0; i < 7; i++){ const a = (-160 + i * 20) * Math.PI / 180, x = (60 + 46 * Math.cos(a)).toFixed(1), y = (63 + 46 * Math.sin(a)).toFixed(1); h += '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + cols[i] + '" stroke="#1b1f5e" stroke-width="2.4"/><circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#ff9f1c"/>'; } return h; })(),
  shades:`<rect x="28" y="46" width="30" height="20" rx="9" fill="#1b1f5e"/><rect x="62" y="46" width="30" height="20" rx="9" fill="#1b1f5e"/><rect x="56" y="52" width="8" height="4" rx="2" fill="#1b1f5e"/><path d="M33 52 L42 52 M67 52 L76 52" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>`,
  cap:`<path d="M24 36 Q60 -4 96 36 Q60 26 24 36 Z" fill="#ff5c7a" stroke="#1b1f5e" stroke-width="3.4" stroke-linejoin="round"/><path d="M58 33 Q92 25 110 41 Q84 43 58 39 Z" fill="#e0334f" stroke="#1b1f5e" stroke-width="3.4" stroke-linejoin="round"/><circle cx="60" cy="9" r="4" fill="#fff" stroke="#1b1f5e" stroke-width="2.6"/>`,
  crown:`<path d="M32 30 L35 6 L48 19 L60 0 L72 19 L85 6 L88 30 Z" fill="#ffc233" stroke="#1b1f5e" stroke-width="3.4" stroke-linejoin="round"/><rect x="32" y="26" width="56" height="8" rx="3" fill="#f29a00" stroke="#1b1f5e" stroke-width="3"/><circle cx="60" cy="14" r="3.4" fill="#ff5c7a"/><circle cx="46" cy="22" r="2.6" fill="#3b82f6"/><circle cx="74" cy="22" r="2.6" fill="#3b82f6"/>`,
  halo:`<ellipse cx="60" cy="7" rx="27" ry="7.5" fill="none" stroke="#fff3b0" stroke-width="9" opacity=".6"/><ellipse cx="60" cy="7" rx="27" ry="7.5" fill="none" stroke="#ffc233" stroke-width="5"/>`,
  bow:`<path d="M60 100 L41 90 Q37 99 41 110 Z M60 100 L79 90 Q83 99 79 110 Z" fill="#6d4ae0" stroke="#1b1f5e" stroke-width="3.2" stroke-linejoin="round"/><circle cx="60" cy="100" r="5.5" fill="#8f73f2" stroke="#1b1f5e" stroke-width="3"/>`
};

export const ACC_BACK = {
  cape:`<path d="M22 62 Q-2 100 8 118 L112 118 Q122 100 98 62 Z" fill="#ff3b6b" stroke="#1b1f5e" stroke-width="3.4" stroke-linejoin="round"/><path d="M14 112 Q60 122 106 112" stroke="#ffc233" stroke-width="4" fill="none" stroke-linecap="round"/>`
};

export function kashyRole(R, N, g, K){
  const hand = (x, y) => `<g><circle cx="${x}" cy="${y}" r="8.2" fill="url(#${g("r")})" stroke="${N}" stroke-width="2.2"/><circle cx="${x - 2.3}" cy="${y - 2.5}" r="2.6" fill="#fff" opacity=".55"/></g>`;
  if (R === "gamer") return { hideArms:true, front:`
    <path d="M17 74 Q20 90 35 87" stroke="${N}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M17 74 Q20 90 35 87" stroke="${K.hp}" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="33" y="83.5" width="8" height="6" rx="3" fill="${N}"/>
    <path d="M37 95 H83 Q95 95 96 106 Q97 114 89 114 Q85 114 82 110 L78 106 H42 L38 110 Q35 114 31 114 Q23 114 24 106 Q25 95 37 95 Z" fill="#2a2f4f" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M40 97.5 H80" stroke="#ffffff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>
    <path d="M39 101.5 h3 v-3 h3 v3 h3 v3 h-3 v3 h-3 v-3 h-3 z" fill="#e9ecff"/>
    <circle cx="76" cy="99.5" r="2.2" fill="#ff5c7a"/><circle cx="80.5" cy="103" r="2.2" fill="#2fd47a"/><circle cx="76" cy="106.5" r="2.2" fill="#4cc3ff"/><circle cx="71.5" cy="103" r="2.2" fill="#ffd23d"/>
    <circle cx="60" cy="101" r="1.6" fill="#7dffb3"/>
    ${hand(29, 103)}${hand(91, 103)}` };
  if (R === "trader") return { hideArmR:true, front:`
    <path d="M47 90 L58.5 93.5 L52 101 Z" fill="#fff" stroke="${N}" stroke-width="2" stroke-linejoin="round"/><path d="M73 90 L61.5 93.5 L68 101 Z" fill="#fff" stroke="${N}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M56.5 93 H63.5 L62.5 98 H57.5 Z" fill="#C9A227" stroke="${N}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M57.5 98 L54.5 109 L60 114 L65.5 109 L62.5 98 Z" fill="#C9A227" stroke="${N}" stroke-width="1.8" stroke-linejoin="round"/><path d="M56 104 L63.5 100.5 M55.5 109 L64.5 104.5" stroke="${N}" stroke-width="1.4" opacity=".55"/>
    <g transform="rotate(-10 102 86)"><rect x="88" y="72" width="30" height="24" rx="3.5" fill="#0C1B3A" stroke="${N}" stroke-width="2.2"/><rect x="91" y="75" width="24" height="18" rx="1.5" fill="#13275A"/>
    <path d="M93 89 L98 85 L102 87 L107 80 L112 77" stroke="#2fd47a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M108.5 77 H112 V80.5" stroke="#2fd47a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    ${hand(100, 98)}` };
  if (R === "explorer") return { hideArmL:true, front:`
    <ellipse cx="60" cy="25" rx="41" ry="8.5" fill="#b8874a" stroke="${N}" stroke-width="2.4"/>
    <path d="M35 25 Q35 3 60 3 Q85 3 85 25 Q60 30 35 25 Z" fill="#d6a865" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M36 19 Q60 24 84 19 L84.6 23.5 Q60 28.5 35.4 23.5 Z" fill="#6b3f1d"/><path d="M45 8 Q52 5 58 6" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g><rect x="5" y="80" width="18" height="3.4" rx="1.4" fill="#8a5a2b" stroke="${N}" stroke-width="1.6"/><rect x="5" y="104" width="18" height="3.4" rx="1.4" fill="#8a5a2b" stroke="${N}" stroke-width="1.6"/>
    <path d="M7.5 83.4 H20.5 L15.5 93.5 L20.5 104 H7.5 L12.5 93.5 Z" fill="#dff4ff" fill-opacity=".85" stroke="${N}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 86 H18 L14 91 Z M9.5 104 Q14 98.5 18.5 104 Z" fill="#f2c14e"/><path d="M14 92 V101" stroke="#f2c14e" stroke-width="1"/></g>
    ${hand(25, 99)}` };
  if (R === "student") return { hideArmL:true, front:`
    <circle cx="45" cy="57" r="13.5" fill="#ffffff1f" stroke="${N}" stroke-width="2.4"/><circle cx="76" cy="57" r="12.5" fill="#ffffff1f" stroke="${N}" stroke-width="2.4"/><path d="M58.4 55.5 Q61 52.5 63.6 55.5" stroke="${N}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M37 50 L40 47" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    <g transform="rotate(-8 17 96)"><path d="M3 86 Q10 83 17 86 Q24 83 31 86 V106 Q24 103 17 106 Q10 103 3 106 Z" fill="#fff" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 86 V106" stroke="${N}" stroke-width="1.8"/>
    <path d="M6 91 H14 M6 95 H14 M20 91 H28 M20 95 H28 M20 99 H26" stroke="${K.hp}" stroke-width="1.4" stroke-linecap="round"/><path d="M2 106.5 Q10 104 17 107 Q24 104 32 106.5" stroke="#4c6ef5" stroke-width="3" fill="none"/></g>
    ${hand(17, 104)}` };
  if (R === "champion") return { hideArmR:true, front:`
    <path d="M45 87 L56 103" stroke="${N}" stroke-width="6.4" stroke-linecap="round"/><path d="M45 87 L56 103" stroke="#d6283f" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M75 87 L64 103" stroke="${N}" stroke-width="6.4" stroke-linecap="round"/><path d="M75 87 L64 103" stroke="#4c6ef5" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="60" cy="106" r="8" fill="url(#${g("f")})" stroke="${N}" stroke-width="2.2"/><path d="M60 101.2 l1.5 3 3.3.4 -2.4 2.3 .6 3.3 -3 -1.6 -3 1.6 .6 -3.3 -2.4 -2.3 3.3 -.4z" fill="#fff" opacity=".85"/>
    <g transform="translate(-7 4)"><path d="M93 26 H115 V34 Q115 45 104 46 Q93 45 93 34 Z" fill="#F2C94C" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/><path d="M93 29 Q86 29 87 35 Q88 40 94 40 M115 29 Q122 29 121 35 Q120 40 114 40" stroke="${N}" stroke-width="2" fill="none"/>
    <rect x="101" y="46" width="6" height="6" fill="#C9A227" stroke="${N}" stroke-width="1.8"/><rect x="97" y="51.5" width="14" height="5" rx="1.5" fill="#8a6b12" stroke="${N}" stroke-width="1.8"/><path d="M97 30 Q98 38 103 41" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    ${hand(97, 61)}` };
  if (R === "reporter") return { hideArmR:true, front:`
    <path d="M29 31 Q31 6 60 5 Q89 6 91 31 Q60 25 29 31 Z" fill="#56647f" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M38 12 Q60 20 82 12 M33 21 Q60 28 87 21" stroke="#ffffff" stroke-opacity=".18" stroke-width="2" fill="none"/><path d="M60 5 V27" stroke="${N}" stroke-opacity=".35" stroke-width="1.6"/>
    <circle cx="60" cy="6" r="3" fill="#3d4863" stroke="${N}" stroke-width="1.8"/>
    <path d="M36 29 Q60 22 84 29 Q82 37 60 38 Q38 37 36 29 Z" fill="#3d4863" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>
    <g transform="rotate(8 82 20)"><rect x="71.5" y="14" width="20" height="10" rx="1.5" fill="#fff" stroke="${N}" stroke-width="1.6"/><text x="81.5" y="21.4" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="5.2" text-anchor="middle" fill="#d6283f">PRESS</text></g>
    <path d="M103 98 L106 80" stroke="${N}" stroke-width="5.6" stroke-linecap="round"/><path d="M103 98 L106 80" stroke="#2a2f4f" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="100.5" y="77" width="11" height="5" rx="1.5" fill="#d6283f" stroke="${N}" stroke-width="1.6" transform="rotate(10 106 79.5)"/>
    <circle cx="107" cy="71" r="7" fill="#5b6478" stroke="${N}" stroke-width="2.2"/><path d="M102.5 68.5 Q107 66 111.5 68.5 M101.5 72 H112.5 M102.5 75 Q107 77.5 111.5 75" stroke="#c9cfdd" stroke-width="1.1" fill="none"/>
    ${hand(102, 99)}` };
  if (R === "detective") return { hideArmL:true, front:`
    <path d="M30 30 Q31 5 60 4 Q89 5 90 30 Q60 24 30 30 Z" fill="#9a7447" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M42 8 L46 28 M54 5 L55 26 M66 5 L65 26 M78 8 L74 28 M32 18 Q60 13 88 18" stroke="#5e4022" stroke-opacity=".55" stroke-width="1.6" fill="none"/>
    <path d="M33 28 Q60 22 87 28 L84 35 Q60 30 36 35 Z" fill="#7a5a33" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M58 5 Q60 1 62 5" stroke="${N}" stroke-width="2" fill="none"/>
    <path d="M27 89 L35 102" stroke="${N}" stroke-width="6" stroke-linecap="round"/><path d="M27 89 L35 102" stroke="#7a4a22" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="20" cy="79" r="12" fill="#dff4ff" fill-opacity=".55" stroke="${N}" stroke-width="2.6"/><circle cx="20" cy="79" r="9.5" fill="none" stroke="#C9A227" stroke-width="1.8"/><path d="M14 74 Q17 70 22 70" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${hand(34, 101)}` };
  if (R === "professor") return { hideArmR:true, front:`
    <path d="M38 28 L38 39 Q60 47 82 39 L82 28 L60 35 Z" fill="#13275A" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M60 9 L103 23 L60 37 L17 23 Z" fill="#0C1B3A" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/><path d="M60 13 L92 23" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.6"/>
    <circle cx="60" cy="23" r="2.4" fill="#C9A227"/><path d="M60 23 Q80 26 90 30 L90 44" stroke="#C9A227" stroke-width="2" fill="none"/><path d="M87.5 43 h5 l1 7 h-7 z" fill="#C9A227" stroke="${N}" stroke-width="1.4"/>
    <path d="M33 59 Q45 71 57 59 M64 59 Q76 70 88 59" stroke="${N}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M57 59.5 Q60.5 57 64 59.5" stroke="${N}" stroke-width="2" fill="none"/>
    <path d="M101 98 L117 64" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M101 98 L117 64" stroke="#a8743f" stroke-width="3" stroke-linecap="round"/><path d="M115 68 L117 64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    ${hand(101, 98)}` };
  return null;
}

export function kashyDraw(mood, px, A, K, N, R){
  N = N || "#1b1f5e";
  const id = "kq" + (++MGN), m = mood || "happy", V = K.hp, V2 = K.hp2;
  const g = s => `${id}${s}`;
  const defs = `<defs>
    <radialGradient id="${g("f")}" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="${K.c[0]}"/><stop offset=".5" stop-color="${K.c[1]}"/><stop offset="1" stop-color="${K.c[2]}"/></radialGradient>
    <linearGradient id="${g("r")}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${K.c[1]}"/><stop offset="1" stop-color="${K.sh}"/></linearGradient>
    <linearGradient id="${g("b")}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="${K.sh}" stop-opacity="0"/><stop offset="1" stop-color="${K.sh}" stop-opacity=".75"/></linearGradient>
    <radialGradient id="${g("s")}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${g("e")}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3e6f3"/></radialGradient>
    <radialGradient id="${g("i")}" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="${V2}"/><stop offset="1" stop-color="${V}"/></radialGradient>
    <linearGradient id="${g("h")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${V2}"/><stop offset="1" stop-color="${V}"/></linearGradient>
    <radialGradient id="${g("c")}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".55"/><stop offset="1" stop-color="#ff6b6b" stop-opacity="0"/></radialGradient>
    <linearGradient id="${g("m")}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1030"/><stop offset="1" stop-color="#7a1f3d"/></linearGradient>
    <radialGradient id="${g("t")}" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9db0"/><stop offset=".6" stop-color="#f2627f"/><stop offset="1" stop-color="#c93a5a"/></radialGradient>
    <clipPath id="${g("mc")}"><path d="M40.5 72.5 Q60 102 79.5 72.5 Q60 79 40.5 72.5 Z"/></clipPath>
    <clipPath id="${g("mc2")}"><path d="M39.5 70.5 Q60 106 80.5 70.5 Q60 78 39.5 70.5 Z"/></clipPath>
  </defs>`;
  // yeux
  const eye = (cx, cy, rx, ry, dx, dy, lid) => `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g("e")})" stroke="${N}" stroke-width="1.6"/>
    <circle cx="${cx + dx}" cy="${cy + dy}" r="${rx * .62}" fill="url(#${g("i")})"/><circle cx="${cx + dx}" cy="${cy + dy}" r="${rx * .34}" fill="${N}"/>
    <circle cx="${cx + dx + rx * .24}" cy="${cy + dy - rx * .26}" r="${rx * .2}" fill="#fff"/><circle cx="${cx + dx - rx * .22}" cy="${cy + dy + rx * .24}" r="${rx * .09}" fill="#fff" opacity=".85"/>
    ${lid ? `<path d="M${cx - rx - .5} ${cy - ry * .25} Q${cx} ${cy - ry * 1.15} ${cx + rx + .5} ${cy - ry * .25} L${cx + rx + .5} ${cy - ry - 2} L${cx - rx - .5} ${cy - ry - 2} Z" fill="${K.c[1]}" stroke="${N}" stroke-width="1.6"/>` : ""}</g>`;
  const brow = (x1, y1, x2, y2, bend) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend; return `<path d="M${x1} ${y1} Q${mx} ${my - 2.4} ${x2} ${y2} Q${mx} ${my + 1.6} ${x1} ${y1} Z" fill="${N}" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>`; };
  const smile = `<path d="M40.5 72.5 Q60 102 79.5 72.5 Q60 79 40.5 72.5 Z" fill="url(#${g("m")})"/><g clip-path="url(#${g("mc")})"><ellipse cx="60" cy="89" rx="13.5" ry="9" fill="url(#${g("t")})"/><path d="M60 82.5 Q60.9 85.5 60 88.5" stroke="#b8304f" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="54.5" cy="83.2" rx="3.4" ry="1.5" fill="#fff" opacity=".5" transform="rotate(-14 54.5 83.2)"/></g>
    <path d="M44.5 74.6 Q60 80 75.5 74.6 L74.6 78 Q60 83 45.4 78 Z" fill="#fff"/><path d="M40.5 72.5 Q60 102 79.5 72.5 Q60 79 40.5 72.5 Z" fill="none" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>`;
  let eyes, brows, mouth, extra = "", armL = [11, 82], armR = [109, 82];
  if (m === "think"){
    eyes = eye(45, 57, 9.5, 11, 2.6, -3.2) + eye(76, 56, 8, 9.5, 2.2, -3);
    brows = brow(36, 43, 53, 43, 0) + brow(67, 41, 87, 40, 6);
    mouth = `<path d="M47 80 Q54 73.5 61 79 Q68 84.5 75 76" stroke="${N}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
    extra = `<g><circle cx="99" cy="20" r="13" fill="#fff" stroke="${N}" stroke-width="2.4"/><text x="99" y="27" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="18" text-anchor="middle" fill="${V}">?</text><circle cx="88" cy="37" r="3.2" fill="#fff" stroke="${N}" stroke-width="2"/></g>`;
    armR = [99, 50];
  } else if (m === "worried"){
    eyes = eye(45, 58, 10, 12, 0, 1.5) + eye(75, 58, 10, 12, 0, 1.5);
    brows = brow(34, 46, 53, 40, -2) + brow(86, 46, 67, 40, -2);
    mouth = `<path d="M47 83 Q51.5 76 56 81 Q60.5 86 65 81 Q69.5 76 74 83" stroke="${N}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    extra = `<path d="M99 33 Q106 45 99 51 Q92 45 99 33 Z" fill="#7cc7ff" stroke="${N}" stroke-width="1.6"/><path d="M20 36 Q25 44 20 48 Q15 44 20 36 Z" fill="#7cc7ff" stroke="${N}" stroke-width="1.6"/>`;
  } else if (m === "celebrate"){
    eyes = `<path d="M35 59 Q45 47 55 59" stroke="${N}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M65 59 Q75 47 85 59" stroke="${N}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    brows = brow(35, 44, 54, 42, 4) + brow(66, 42, 85, 44, 4);
    mouth = `<path d="M39.5 70.5 Q60 106 80.5 70.5 Q60 78 39.5 70.5 Z" fill="url(#${g("m")})"/><g clip-path="url(#${g("mc2")})"><ellipse cx="60" cy="91" rx="15.5" ry="10" fill="url(#${g("t")})"/><path d="M60 83.5 Q60.9 86.5 60 89.5" stroke="#b8304f" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="54.5" cy="84.2" rx="3.4" ry="1.5" fill="#fff" opacity=".5" transform="rotate(-14 54.5 84.2)"/></g><path d="M43.5 72.6 Q60 79 76.5 72.6 L75.6 76.5 Q60 82.5 44.4 76.5 Z" fill="#fff"/><path d="M39.5 70.5 Q60 106 80.5 70.5 Q60 78 39.5 70.5 Z" fill="none" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>`;
    extra = `<g stroke="${N}" stroke-width="1.6"><rect x="6" y="14" width="6" height="11" rx="2" fill="#ff5c7a" transform="rotate(25 9 19)"/><rect x="108" y="8" width="6" height="11" rx="2" fill="#4cc3ff" transform="rotate(-20 111 13)"/><circle cx="24" cy="8" r="3.4" fill="#ffd23d"/><circle cx="105" cy="31" r="3.4" fill="#2fd47a"/></g>`;
    armL = [12, 42]; armR = [108, 42];
  } else {
    eyes = eye(45, 57, 10, 12, 1.6, 1.4) + eye(76, 57, 9, 11, 1.4, 1.2);
    brows = brow(36, 43, 53, 41, 3) + brow(68, 40, 85, 41, 4.5);
    mouth = smile;
  }
  const arm = a => `<g><circle cx="${a[0]}" cy="${a[1]}" r="8.6" fill="url(#${g("r")})" stroke="${N}" stroke-width="2.2"/><circle cx="${a[0] - 2.4}" cy="${a[1] - 2.6}" r="2.8" fill="#fff" opacity=".55"/></g>`;
  const shoe = x => `<g><path d="M${x - 14} 111 Q${x - 14} 101 ${x} 101 Q${x + 13} 101 ${x + 14} 108 L${x + 14} 112 Q${x} 115 ${x - 14} 112 Z" fill="#fff" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M${x - 14} 110.5 Q${x} 113.5 ${x + 14} 110.5" stroke="${V}" stroke-width="3" fill="none"/><path d="M${x - 6} 104.5 L${x + 4} 104" stroke="${V2}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  // pièce : tranche, face, bordure en relief, éclat
  const coin = `<ellipse cx="62.5" cy="66.5" rx="45" ry="45" fill="url(#${g("r")})" stroke="${N}" stroke-width="2.6"/>
    <g>${Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2; if (Math.cos(a - .8) < .15) return ""; const x1 = 62.5 + 44 * Math.cos(a), y1 = 66.5 + 44 * Math.sin(a), x2 = 62.5 + 39.5 * Math.cos(a), y2 = 66.5 + 39.5 * Math.sin(a); return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${N}" stroke-opacity=".28" stroke-width="1.4"/>`; }).join("")}</g>
    <circle cx="60" cy="63" r="44" fill="url(#${g("f")})" stroke="${N}" stroke-width="2.6"/>
    <circle cx="60" cy="63" r="38.5" fill="none" stroke="url(#${g("b")})" stroke-width="3.2"/>
    <circle cx="60" cy="63" r="36.6" fill="none" stroke="${K.sh}" stroke-opacity=".22" stroke-width="1"/>
    <ellipse cx="42" cy="34" rx="15" ry="8" transform="rotate(-32 42 34)" fill="url(#${g("s")})" opacity=".85"/>`;
  const shine = `<path d="M98 30 l1.6 4.4 4.4 1.6 -4.4 1.6 -1.6 4.4 -1.6 -4.4 -4.4 -1.6 4.4 -1.6z" fill="#fff"/>`;
  const phones = `<path d="M18 60 A42 42 0 0 1 102 60" stroke="${N}" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M18 60 A42 42 0 0 1 102 60" stroke="url(#${g("h")})" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M27 38 A38 38 0 0 1 50 22.5" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g><rect x="8" y="49" width="16" height="30" rx="8" fill="url(#${g("h")})" stroke="${N}" stroke-width="2.4"/><rect x="12" y="54" width="5" height="19" rx="2.5" fill="#fff" opacity=".35"/>
    <rect x="96" y="49" width="16" height="30" rx="8" fill="url(#${g("h")})" stroke="${N}" stroke-width="2.4"/><rect x="99.5" y="54" width="5" height="19" rx="2.5" fill="#fff" opacity=".35"/><circle cx="108" cy="73" r="1.6" fill="#7dffb3"/></g>`;
  const cheeks = `<ellipse cx="32.5" cy="73" rx="7.5" ry="5" fill="url(#${g("c")})"/><ellipse cx="87.5" cy="73" rx="7.5" ry="5" fill="url(#${g("c")})"/>`;
  const RO = R ? kashyRole(R, N, g, K) : null;
  return `<svg class="mascot" style="width:${px || 96}px" viewBox="0 0 120 120" role="img" aria-label="Kashy, la mascotte">${defs}
  <ellipse cx="61" cy="116" rx="34" ry="3.8" fill="${N}" opacity=".16"/>
  ${(typeof ACC_BACK !== "undefined" && ACC_BACK[A]) || ""}
  ${RO && (RO.hideArms || RO.hideArmL) ? "" : arm(armL)}${RO && (RO.hideArms || RO.hideArmR) ? "" : arm(armR)}
  ${coin}${shoe(44)}${shoe(76)}${phones}${shine}
  ${cheeks}${eyes}${brows}${mouth}${RO ? "" : extra}${RO ? RO.front : ""}${(typeof ACCS !== "undefined" && ACCS[A]) || ""}
  </svg>`;
}

export function chestArt(state, px, anim){
  const id = "cq" + (++CHN), u = k => `url(#${id}${k})`;
  const W = 200, H = 172, F = 92, B = 78, X0 = 30, X1 = 140, DX = 30;
  const P = (x, t) => [x + 15 - 15 * Math.cos(t), 85 + 7 * Math.cos(t) - 28 * Math.sin(t)];
  const TT = 1.816, f = n => n.toFixed(1);
  const arc = (x, a, b, n) => { let s = ""; for (let i = 0; i <= n; i++){ const t = a + (b - a) * i / n, p = P(x, t); s += (i ? " L" : "") + f(p[0]) + " " + f(p[1]); } return s; };
  const band = (xa, xb) => `M${arc(xa, 0, TT, 10)} L${arc(xb, TT, 0, 10)}Z`;
  const rivetsLid = x => [0.25, 0.8, 1.4].map(t => { const p = P(x, t); return rivet(p[0], p[1], 2.3); }).join("");
  const rivet = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${u("rv")}"/><circle cx="${f(x - r * .3)}" cy="${f(y - r * .35)}" r="${(r * .35).toFixed(2)}" fill="#fff7d6" opacity=".9"/>`;
  const grain = (x0, x1, y0, y1, n, seed) => { let s = ""; for (let i = 0; i < n; i++){ const y = y0 + (y1 - y0) * (i + .5) / n, w = ((seed * 7 + i * 13) % 5) - 2; s += `<path d="M${x0} ${f(y)} C${f(x0 + (x1 - x0) * .3)} ${f(y + w)} ${f(x0 + (x1 - x0) * .6)} ${f(y - w)} ${x1} ${f(y + w * .5)}"/>`; } return s; };
  const defs = `<defs>
    <linearGradient id="${id}wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4733A"/><stop offset=".55" stop-color="#8E5526"/><stop offset="1" stop-color="#5E3517"/></linearGradient>
    <linearGradient id="${id}ws" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6B3E1B"/><stop offset="1" stop-color="#4A2A10"/></linearGradient>
    <linearGradient id="${id}wl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6E401C"/><stop offset=".45" stop-color="#A9693A"/><stop offset=".8" stop-color="#C98A4E"/><stop offset="1" stop-color="#B3743F"/></linearGradient>
    <linearGradient id="${id}wc" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#52300F"/><stop offset="1" stop-color="#7A4A22"/></linearGradient>
    <linearGradient id="${id}mf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A6417"/><stop offset=".35" stop-color="#F3D884"/><stop offset=".6" stop-color="#D4A53A"/><stop offset="1" stop-color="#7A5512"/></linearGradient>
    <linearGradient id="${id}mh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E3A1"/><stop offset=".5" stop-color="#C9A227"/><stop offset="1" stop-color="#7A5512"/></linearGradient>
    <linearGradient id="${id}ms" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A7420"/><stop offset="1" stop-color="#5E420E"/></linearGradient>
    <radialGradient id="${id}rv" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF4C4"/><stop offset=".5" stop-color="#D9AE44"/><stop offset="1" stop-color="#6E4D0F"/></radialGradient>
    <linearGradient id="${id}pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".45" stop-color="#E2B84A"/><stop offset="1" stop-color="#8A6417"/></linearGradient>
    <radialGradient id="${id}gm" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#B8F3FF"/><stop offset=".5" stop-color="#2D7BE0"/><stop offset="1" stop-color="#14286B"/></radialGradient>
    <radialGradient id="${id}sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0C1B3A" stop-opacity=".45"/><stop offset="1" stop-color="#0C1B3A" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}gl" cx=".5" cy=".9" r=".75"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD54A" stop-opacity=".55"/><stop offset="1" stop-color="#FFB703" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}cn" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".55" stop-color="#F2C230"/><stop offset="1" stop-color="#A9780C"/></radialGradient>
    <linearGradient id="${id}in" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2A1606"/><stop offset="1" stop-color="#5A3414"/></linearGradient>
    <filter id="${id}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>`;
  /* Corps : face avant, côté droit, ferrures */
  const sideTop = (y) => `${X1} ${y} L${X1 + DX} ${y - 14}`;
  const body = `<g class="cbody">
    <path d="M${X1} ${F} L${X1 + DX} ${B} L${X1 + DX} ${B + 58} L${X1} ${F + 58}Z" fill="${u("ws")}"/>
    <g stroke="#2E1A08" stroke-width="1.1" opacity=".55"><path d="M${sideTop(F + 19)}"/><path d="M${sideTop(F + 38)}"/></g>
    <path d="M${X1 + DX - 6} ${B + 2.8} L${X1 + DX} ${B} L${X1 + DX} ${B + 58} L${X1 + DX - 6} ${B + 60.8}Z" fill="${u("ms")}"/>
    <rect x="${X0}" y="${F}" width="${X1 - X0}" height="58" fill="${u("wf")}"/>
    <g stroke="#3A2109" stroke-width="1.3" opacity=".7"><path d="M${X0} ${F + 19}H${X1}"/><path d="M${X0} ${F + 38}H${X1}"/></g>
    <g stroke="#E0A060" stroke-width=".7" opacity=".28" fill="none">${grain(X0, X1, F + 2, F + 18, 3, 1)}${grain(X0, X1, F + 21, F + 37, 3, 2)}${grain(X0, X1, F + 40, F + 56, 3, 3)}</g>
    <g stroke="#2A1606" stroke-width=".6" opacity=".22" fill="none">${grain(X0, X1, F + 4, F + 16, 2, 4)}${grain(X0, X1, F + 24, F + 35, 2, 5)}${grain(X0, X1, F + 43, F + 54, 2, 6)}</g>
    <rect x="${X0}" y="${F}" width="${X1 - X0}" height="4" fill="#2A1606" opacity=".35"/>
    <rect x="${X0}" y="${F + 52}" width="${X1 - X0}" height="6" fill="${u("mh")}"/>
    <path d="M${X1} ${F + 52} L${X1 + DX} ${B + 52} L${X1 + DX} ${B + 58} L${X1} ${F + 58}Z" fill="${u("ms")}"/>
    <rect x="${X0}" y="${F}" width="12" height="58" fill="${u("mf")}"/><rect x="${X1 - 12}" y="${F}" width="12" height="58" fill="${u("mf")}"/>
    ${[F + 8, F + 29, F + 48].map(y => rivet(X0 + 6, y, 2.3) + rivet(X1 - 6, y, 2.3)).join("")}
    <path d="M${X0} ${F + 58} H${X1} L${X1 + DX} ${B + 58}" stroke="#1E1105" stroke-width="1.4" fill="none" opacity=".6"/>
  </g>`;
  /* Serrure : plaque dorée, saphir, trou de serrure ; cadenas si fermé à clé */
  const cx = (X0 + X1) / 2;
  const plate = `<g class="clock"><path d="M${cx - 13} ${F - 6} H${cx + 13} V${F + 14} Q${cx + 13} ${F + 26} ${cx} ${F + 30} Q${cx - 13} ${F + 26} ${cx - 13} ${F + 14}Z" fill="${u("pl")}" stroke="#6E4D0F" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${F + 2}" r="4.2" fill="${u("gm")}" stroke="#6E4D0F" stroke-width=".9"/><circle cx="${cx - 1.4}" cy="${F + .6}" r="1.2" fill="#fff" opacity=".85"/>
    <path d="M${cx} ${F + 11} a3 3 0 1 1 -.01 0Z M${cx - 1.4} ${F + 15} h2.8 l1 7 h-4.8z" fill="#2A1A05"/>
    ${rivet(cx - 9, F - 2, 1.6)}${rivet(cx + 9, F - 2, 1.6)}</g>`;
  const padlock = `<g class="cpad"><path d="M${cx - 6} ${F + 30} v-5 a6 6 0 0 1 12 0 v5" fill="none" stroke="#9AA6C2" stroke-width="3.2"/><path d="M${cx - 6} ${F + 30} v-5 a6 6 0 0 1 12 0 v5" fill="none" stroke="#E6ECF8" stroke-width="1.2" opacity=".7"/>
    <rect x="${cx - 10}" y="${F + 29}" width="20" height="16" rx="3.5" fill="#6B7894"/><rect x="${cx - 10}" y="${F + 29}" width="20" height="6" rx="3" fill="#C4CDE0" opacity=".6"/><circle cx="${cx}" cy="${F + 37}" r="2.2" fill="#1E2740"/></g>`;
  /* Couvercle fermé : surface bombée, planches, ferrures, flasque droite */
  const lidSurf = `M${X0} ${F} L${X1} ${F} L${arc(X1, 0, TT, 12)} L${arc(X0, TT, 0, 12)}Z`;
  const cap = `M${arc(X1, 0, Math.PI, 16)}Z`;
  const seams = [0.62, 1.22].map(t => { const a = P(X0, t), b = P(X1, t); return `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}"/>`; }).join("");
  const lid = `<g class="clid">
    <path d="${cap}" fill="${u("wc")}"/>
    <path d="M${arc(X1, 0, Math.PI, 16)}" fill="none" stroke="#B88A1A" stroke-width="3.2"/>
    <path d="M${arc(X1, 0, Math.PI, 16)}" fill="none" stroke="#F6D98A" stroke-width="1" opacity=".7"/>
    <path d="${lidSurf}" fill="${u("wl")}"/>
    <g stroke="#3A2109" stroke-width="1.2" opacity=".6">${seams}</g>
    <path d="${band(X0, X0 + 12)}" fill="${u("mf")}"/><path d="${band(X1 - 12, X1)}" fill="${u("mf")}"/>
    <path d="${band(cx - 6, cx + 6)}" fill="${u("mf")}" opacity=".95"/>
    ${rivetsLid(X0 + 6)}${rivetsLid(X1 - 6)}
    <path d="M${arc(X0, 0, TT, 12)}" fill="none" stroke="#2A1606" stroke-width="1" opacity=".5"/>
    <path d="M${X0} ${F} H${X1}" stroke="#F6D98A" stroke-width="1.4" opacity=".5"/>
    <path d="M${f(P(X0 + 14, 1.3)[0])} ${f(P(X0 + 14, 1.3)[1])} L${f(P(X1 - 14, 1.3)[0])} ${f(P(X1 - 14, 1.3)[1])}" stroke="#FFE2B0" stroke-width="3" opacity=".22" stroke-linecap="round"/>
  </g>`;
  /* Couvercle ouvert : on voit l'intérieur sombre, rebord doré en haut */
  const HL = X0 + DX, HR = X1 + DX, TY = B - 40;
  const openLid = `<g class="clidopen">
    <path d="M${HR} ${B} C${HR + 13} ${B - 9} ${HR + 15} ${TY + 9} ${HR + 6} ${TY}Z" fill="${u("wc")}"/>
    <path d="M${HR} ${B} C${HR + 13} ${B - 9} ${HR + 15} ${TY + 9} ${HR + 6} ${TY}" fill="none" stroke="#B88A1A" stroke-width="2.6"/>
    <path d="M${HL} ${B} L${HR} ${B} L${HR + 6} ${TY} L${HL + 6} ${TY}Z" fill="${u("in")}"/>
    <path d="M${HL} ${B} L${HR} ${B} L${HR + 2} ${B - 14} L${HL + 2} ${B - 14}Z" fill="#FFC94A" opacity=".18"/>
    <g stroke="#120802" stroke-width="1.2" opacity=".7"><path d="M${HL + 2} ${B - 13} H${HR + 2}"/><path d="M${HL + 4} ${B - 27} H${HR + 4}"/></g>
    <path d="M${HL} ${B} L${HL + 6} ${TY} L${HL + 13} ${TY} L${HL + 9} ${B}Z" fill="${u("ms")}"/><path d="M${HR - 9} ${B} L${HR - 4} ${TY} L${HR + 6} ${TY} L${HR} ${B}Z" fill="${u("ms")}"/>
    <path d="M${HL + 6} ${TY} L${HR + 6} ${TY} L${HR + 5} ${TY + 6} L${HL + 5.5} ${TY + 6}Z" fill="${u("mh")}"/>
    ${rivet(HL + 9, TY + 3, 1.8)}${rivet(HR + 1, TY + 3, 1.8)}${rivet((HL + HR) / 2 + 6, TY + 3, 1.8)}
  </g>`;
  /* Trésor : intérieur, pièces, gemmes, lueur */
  const coin = (x, y, r, k) => `<ellipse cx="${f(x)}" cy="${f(y + 1.2)}" rx="${r}" ry="${(r * .55).toFixed(1)}" fill="#8A6010"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${r}" ry="${(r * .55).toFixed(1)}" fill="${u("cn")}"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${(r * .6).toFixed(1)}" ry="${(r * .32).toFixed(1)}" fill="none" stroke="#B88A1A" stroke-width=".7" opacity="${k ? .8 : .5}"/>`;
  const heap = [[52,86,7],[66,82,7],[80,80,7.5],[95,79,7],[110,80,7],[124,82,7],[138,80,6.5],[150,78,6],[60,76,6.5],[74,72,7],[88,70,7],[102,70,7],[116,72,6.5],[130,72,6],[144,71,5.5],[82,62,6.5],[96,61,6.5],[110,63,6],[70,64,6],[124,64,5.5],[90,53,6],[104,54,5.5]];
  const treasure = `<g class="ctreasure">
    <path d="M${X0} ${F} L${X1} ${F} L${X1 + DX} ${B} L${X0 + DX} ${B}Z" fill="#1E0F04"/>
    <ellipse cx="104" cy="66" rx="54" ry="30" fill="${u("gl")}" class="cglow"/>
    <path d="M${X0 + 6} ${F} Q52 64 100 50 Q150 60 ${X1 + DX - 4} ${B + 2} L${X1} ${F}Z" fill="#E0A928"/>
    ${heap.map((c, i) => coin(c[0], c[1], c[2], i % 3 === 0)).join("")}
    <path d="M118 58 l6 -7 l6 7 l-6 9z" fill="${u("gm")}" stroke="#14286B" stroke-width=".8"/><path d="M118 58 h12" stroke="#B8F3FF" stroke-width=".7" opacity=".8"/>
    <path d="M70 70 l5 -6 l5 6 l-5 8z" fill="#E0407A" stroke="#7A1238" stroke-width=".8"/><path d="M71.5 68 l3.5 -4" stroke="#FFC2D9" stroke-width=".8"/>
    <path d="M${X0} ${F} H${X1}" stroke="#F6D98A" stroke-width="2"/>
  </g>`;
  const glowSeam = `<g class="cseam"><path d="M${X0 + 4} ${F} H${X1} L${X1 + DX - 4} ${B + 2}" stroke="#FFE680" stroke-width="5" fill="none" filter="url(#${id}bl)" opacity=".95"/><path d="M${X0 + 6} ${F} H${X1} L${X1 + DX - 6} ${B + 3}" stroke="#FFF8D6" stroke-width="1.4" fill="none"/></g>`;
  const sparks = [[22, 60, 1], [176, 40, .8], [160, 104, .7], [40, 30, .6], [100, 20, .9]].map((s, i) => `<path class="cspark cs${i}" d="M${s[0]} ${s[1] - 7 * s[2]} L${s[0] + 1.6 * s[2]} ${s[1] - 1.6 * s[2]} L${s[0] + 7 * s[2]} ${s[1]} L${s[0] + 1.6 * s[2]} ${s[1] + 1.6 * s[2]} L${s[0]} ${s[1] + 7 * s[2]} L${s[0] - 1.6 * s[2]} ${s[1] + 1.6 * s[2]} L${s[0] - 7 * s[2]} ${s[1]} L${s[0] - 1.6 * s[2]} ${s[1] - 1.6 * s[2]}Z" fill="#FFE8A0"/>`).join("");
  const shadow = `<ellipse cx="104" cy="${F + 60}" rx="86" ry="10" fill="${u("sh")}"/>`;
  let inner;
  if (anim) inner = `<g class="cqd"><g class="cqsh">${shadow}</g><g class="cqs">${openLid}${treasure}${body}${plate}${lid}${glowSeam}</g></g>${sparks}`;
  else if (state === "open") inner = `${shadow}${openLid}${treasure}${body}${plate}${sparks}`;
  else inner = `${shadow}<g class="cqw">${body}${lid}${state === "ready" ? glowSeam : ""}${plate}${state === "locked" ? padlock : ""}</g>${state === "ready" ? sparks : ""}`;
  return `<svg class="cq cq-${anim ? "anim" : state}" viewBox="0 0 ${W} ${H}" width="${px}" height="${Math.round(px * H / W)}" aria-hidden="true">${defs}${inner}</svg>`;
}

export const LG = [
  { id:"bronze", n:"Bronze", col:["#f2b27a", "#cd7f32", "#8a4f1c"] },
  { id:"argent", n:"Argent", col:["#f4f7fc", "#b9c2d3", "#7d879c"] },
  { id:"or", n:"Or", col:["#fff1a8", "#ffc233", "#c98a00"] },
  { id:"rubis", n:"Rubis", col:["#ff8aa0", "#e0143c", "#8f0a26"] },
  { id:"emeraude", n:"Émeraude", col:["#8df2c8", "#12b886", "#0a6b4f"] },
  { id:"diamant", n:"Diamant Cristal", col:["#e9fdff", "#7fe7ff", "#7d8bff"] }
];

export function rivalSVG(kind, mood, px){
  const A = kind === "audacieux", N = "#1b1f5e", g = "rg" + (++cupN), fc = A ? ["#ffb08a", "#ff6a3d"] : ["#a6defc", "#4aa3e8"], acc = A ? "#e0143c" : "#ffc233";
  const lose = mood === "lose", smug = mood === "smug";
  const BR = { flat:["M29 26Q36 21 44 26", "M56 26Q64 21 71 26"], smug:["M29 24Q36 19 44 24", "M56 24Q64 19 71 24"], sad:["M29 33L44 27", "M71 33L56 27"] };
  const brow = k => `<path d="${BR[k][0]}" stroke="${N}" stroke-width="4.4" stroke-linecap="round"/><path d="${BR[k][1]}" stroke="${N}" stroke-width="4.4" stroke-linecap="round"/>`;
  const eyeS = (cx, sm) => `<ellipse cx="${cx}" cy="44" rx="8" ry="9" fill="#fff" stroke="${N}" stroke-width="2.4"/><circle cx="${cx + 1}" cy="44" r="3.6" fill="${N}"/><circle cx="${cx + 2.2}" cy="42.4" r="1.2" fill="#fff"/>`;
  const eyeX = cx => `<path d="M${cx - 6} 38L${cx + 6} 50M${cx + 6} 38L${cx - 6} 50" stroke="${N}" stroke-width="3.2" stroke-linecap="round"/>`;
  const rings = A ? "" : `<circle cx="37" cy="44" r="12" fill="none" stroke="${N}" stroke-width="2.4"/><circle cx="63" cy="44" r="12" fill="none" stroke="${N}" stroke-width="2.4"/><path d="M49 43H51" stroke="${N}" stroke-width="2.4"/>`;
  const mSad = `<path d="M38 65Q50 53 62 65" stroke="${N}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, mSmug = `<path d="M33 54Q50 76 67 54Z" fill="#7a1230" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M40 62Q50 70 60 62Q50 58 40 62Z" fill="#ff7aa2"/><path d="M38 54H62" stroke="#fff" stroke-width="4"/>`, mFlat = `<path d="M36 56Q50 70 64 56" stroke="${N}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const face = lose ? `<g class="pre">${eyeS(37, true)}${eyeS(63, true)}${rings}${brow("smug")}${mSmug}</g><g class="post">${eyeX(37)}${eyeX(63)}${brow("sad")}${mSad}</g>`
    : `${eyeS(37, smug)}${eyeS(63, smug)}${rings}${brow(smug ? "smug" : "flat")}${smug ? mSmug : mFlat}`;
  const star = (x, y, r) => { let q = ""; for (let n = 0; n < 10; n++){ const a = -Math.PI / 2 + n * Math.PI / 5, rr = n % 2 ? r * .45 : r; q += (x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1) + " "; } return `<polygon points="${q}" fill="#ffd54a" stroke="${N}" stroke-width="1.4" stroke-linejoin="round"/>`; };
  return `<svg viewBox="-6 -22 112 130" width="${px}" height="${px * 130 / 112}" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${fc[0]}"/><stop offset="1" stop-color="${fc[1]}"/></linearGradient></defs>
  <g class="flag"><path d="M92 100V50" stroke="${N}" stroke-width="3" stroke-linecap="round"/><path class="fl" d="M92 50L108 56L92 64Z" fill="#fff" stroke="${N}" stroke-width="2" stroke-linejoin="round"/></g>
  <path d="M16 102Q16 74 50 72Q84 74 84 102Z" fill="#2a2f9e" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M41 72L50 85L59 72Z" fill="#fff" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/><path d="M50 80L45 86L48 102H52L55 86Z" fill="${acc}" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="18" y="12" width="64" height="60" rx="20" fill="url(#${g})" stroke="${N}" stroke-width="3.4"/>
  ${A ? `<rect x="17" y="17" width="66" height="9" rx="3" fill="${acc}" stroke="${N}" stroke-width="2.4"/><path d="M82 19L95 12L91 24L82 25Z" fill="${acc}" stroke="${N}" stroke-width="2.2" stroke-linejoin="round"/>` : `<path d="M18 30Q16 9 50 9Q84 9 82 30Q70 19 50 19Q32 19 18 30Z" fill="${N}"/>`}
  <path class="spikes" d="M24 14L18 -2L33 9L38 -8L46 8L52 -10L58 8L66 -8L71 9L84 -2L78 14Z" fill="${N}" stroke="${N}" stroke-width="2" stroke-linejoin="round"/>
  ${face}
  <path class="tear t1" d="M30 52Q26 60 30 63Q34 60 30 52Z" fill="#7fd6ff" stroke="${N}" stroke-width="1.4"/><path class="tear t2" d="M70 52Q66 60 70 63Q74 60 70 52Z" fill="#7fd6ff" stroke="${N}" stroke-width="1.4"/>
  <rect class="soot" x="18" y="12" width="64" height="60" rx="20" fill="#2b2420"/>
  <g class="smoke"><circle cx="34" cy="4" r="5" fill="#9aa0b8"/><circle cx="52" cy="-2" r="6.5" fill="#9aa0b8"/><circle cx="68" cy="4" r="5" fill="#9aa0b8"/></g>
  <g class="stars"><g class="sr">${star(28, 4, 7)}${star(50, -2, 6)}${star(72, 4, 7)}</g></g>
  <path class="cloud" d="M20 -2Q10 -2 10 -9Q10 -16 19 -16Q22 -24 33 -22Q40 -30 51 -24Q62 -30 69 -21Q80 -22 83 -14Q92 -13 91 -6Q90 -2 80 -2Z" fill="#59607c" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/>
  <polygon class="bolt" points="58,-4 38,28 50,28 38,62 68,22 55,22 68,-4" fill="#ffe14d" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
}

const ROMN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"];

export const V5_SUB = { gagner:"Premiers euros, salaire et job d'été.", conso:"Pub, abonnements et bons comparatifs.", impots:"À quoi servent les impôts, TVA et impôt sur le revenu.", assur:"Pourquoi s'assurer, et ce qui te protège déjà.", entre:"Chiffre d'affaires, créer et financer un projet.", logement:"Louer ou acheter, crédit et coûts cachés.", avenir:"Retraite, études et projets à financer.", eco:"Croissance, chômage, dette et échanges mondiaux.", budget:"Besoins, budget, carte et arnaques.", bases:"Action, obligation, ETF : les mots de la Bourse.", prix:"Pourquoi les prix bougent, et ce que le temps change.", protege:"Livret, inflation, diversification et frais.",
  action:"Ta première crise, ton premier portefeuille.", reflexes:"Enveloppes, impôts, devises et crédit.", marches:"Banques centrales, obligations, krachs et PER.", pro:"Allocation, biais, ESG et cryptos." };

export function wShield(c, n, px, lk){
  const t = ROMN[n - 1] || String(n), fs = t.length > 3 ? 9 : t.length > 2 ? 10.5 : t.length > 1 ? 12.5 : 14;
  return `<svg class="wsh" width="${px}" height="${Math.round(px * 1.15)}" viewBox="0 0 40 46" aria-hidden="true"><defs><linearGradient id="wsg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E7A6"/><stop offset=".5" stop-color="#C9A227"/><stop offset="1" stop-color="#8A6B12"/></linearGradient></defs><path d="M20 1.5l17 5.2v14.6c0 11.6-7.3 18.8-17 23.4C10.3 40.1 3 32.9 3 21.3V6.7z" fill="url(#wsg${n})"/><path d="M20 4.6l14 4.3v12.4c0 9.6-6 15.6-14 19.6-8-4-14-10-14-19.6V8.9z" fill="${lk ? "#8E97B3" : c}"/><path d="M20 7.4l11.2 3.4v10.5c0 7.9-4.9 12.9-11.2 16.3" fill="#ffffff22"/><text x="20" y="${27 - (14 - fs) / 3}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="${fs}" fill="#fff">${lk ? "" : t}</text>${lk ? '<rect x="14.5" y="19" width="11" height="8.5" rx="1.8" fill="#fff"/><path d="M16.8 19v-2.4a3.2 3.2 0 0 1 6.4 0V19" fill="none" stroke="#fff" stroke-width="1.8"/>' : ""}</svg>`;
}

export function cupSVG(i, px, dim){
  const c = LG[i].col, id = ++cupN, N = "#1b1f5e", g = "cg" + id, m = "cm" + id, k = "ck" + id, au = "ca" + id, dia = i === 5;
  const rom = ["I", "II", "III", "IV", "V", "VI"][i], f1 = n => n.toFixed(1);
  const GOLD = ["#fff3b0", "#ffc233", "#b87a00"];
  const star = (cx, cy, R, r, fill, st) => { let pts = ""; for (let n = 0; n < 10; n++){ const a = -Math.PI / 2 + n * Math.PI / 5, rr = n % 2 ? r : R; pts += f1(cx + rr * Math.cos(a)) + "," + f1(cy + rr * Math.sin(a)) + " "; } return `<polygon points="${pts}" fill="${fill}" stroke="${st || N}" stroke-width="2" stroke-linejoin="round"/>`; };
  const leaf = (x, y, rot, fill) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="6.6" ry="2.7" transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})" fill="${fill}" stroke="${N}" stroke-width="1.5"/>`;
  const laurel = fill => { let o = ""; for (let n = 0; n < 7; n++){ const th = (106 + n * 11) * Math.PI / 180, tan = th * 180 / Math.PI + 90;
    o += leaf(60 + 52 * Math.cos(th), 62 + 52 * Math.sin(th), tan - 32, fill) + leaf(60 + 44 * Math.cos(th), 62 + 44 * Math.sin(th), tan + 32, fill); }
    return `<g>${o}</g><g transform="translate(120 0) scale(-1 1)">${o}</g>`; };
  const gem = (cx, cy, w, h, fill, line) => `<polygon points="${f1(cx - w / 2)},${f1(cy - h * .15)} ${f1(cx - w * .3)},${f1(cy - h / 2)} ${f1(cx + w * .3)},${f1(cy - h / 2)} ${f1(cx + w / 2)},${f1(cy - h * .15)} ${f1(cx)},${f1(cy + h / 2)}" fill="${fill}" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${f1(cx - w / 2)} ${f1(cy - h * .15)}H${f1(cx + w / 2)}M${f1(cx - w * .3)} ${f1(cy - h / 2)}L${f1(cx - w * .12)} ${f1(cy - h * .15)}L${f1(cx)} ${f1(cy + h / 2)}L${f1(cx + w * .12)} ${f1(cy - h * .15)}L${f1(cx + w * .3)} ${f1(cy - h / 2)}" stroke="${line}" stroke-width="1.3" fill="none" stroke-linejoin="round"/>`;
  const wing = n4 => { const F = ["M33 44Q14 38 7 14Q26 18 35 34Z", "M33 51Q9 49 2 29Q22 29 34 42Z", "M33 58Q9 60 2 44Q20 42 34 51Z", "M34 64Q14 70 7 58Q20 54 35 58Z"].slice(0, n4 ? 4 : 3);
    const w = F.map(d => `<path d="${d}" fill="url(#${g})" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/>`).join("");
    return `<g>${w}</g><g transform="translate(120 0) scale(-1 1)">${w}</g>`; };
  const sp = (x, y, sz, cls, col) => `<path class="sp ${cls}" d="M${x} ${y - sz}l${sz * .28} ${sz * .72} ${sz * .72} ${sz * .28} -${sz * .72} ${sz * .28} -${sz * .28} ${sz * .72} -${sz * .28} -${sz * .72} -${sz * .72} -${sz * .28} ${sz * .72} -${sz * .28}z" fill="${col}"/>`;
  const bowl = "M30 24H90V50Q90 80 60 85Q30 80 30 50Z";
  const gr = dia
    ? `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4feff"/><stop offset=".35" stop-color="#7fe7ff"/><stop offset=".7" stop-color="#8c7bff"/><stop offset="1" stop-color="#ff9be8"/></linearGradient>`
    : `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
  const defs = `<defs>${gr}<linearGradient id="${m}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff" stop-opacity=".55"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient><clipPath id="${k}"><path d="${bowl}"/><rect x="53" y="80" width="14" height="14"/></clipPath><radialGradient id="${au}"><stop offset="0" stop-color="${c[1]}" stop-opacity=".55"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient></defs>`;
  const handle = d => `<path d="${d}" fill="none" stroke="${N}" stroke-width="10.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c[1]}" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round" transform="translate(-1 -1)"/>`;
  const handles = (i <= 2) ? handle("M30 30H20Q10 30 10 40Q10 58 33 64") + handle("M90 30H100Q110 30 110 40Q110 58 87 64") : "";
  const shards = dia ? `<polygon points="30,30 11,36 15,56 33,64" fill="url(#${g})" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 36L24 46L33 64M30 30L24 46" stroke="#fff" stroke-opacity=".6" stroke-width="1.3" fill="none"/><polygon points="90,30 109,36 105,56 87,64" fill="url(#${g})" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/><path d="M109 36L96 46L87 64M90 30L96 46" stroke="#fff" stroke-opacity=".6" stroke-width="1.3" fill="none"/>` : "";
  const back = (i >= 2 ? `<circle class="aura" cx="60" cy="56" r="56" fill="url(#${au})"/>` : "") + (i >= 1 && i <= 4 ? laurel(i === 4 ? "#2de39f" : c[1]) : "") + (i === 3 ? wing(false) : i === 4 ? wing(true) : "");
  const crown = i >= 2 && !dia ? `<path d="M43 20L45 6L53 13L60 2L67 13L75 6L77 20Z" fill="${GOLD[1]}" stroke="${N}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="60" cy="9" r="2.6" fill="${i === 3 ? "#ff3b5c" : i === 4 ? "#2de39f" : "#fff"}" stroke="${N}" stroke-width="1.4"/><path d="M47 16H73" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>` : i === 1 ? star(60, 10, 8, 3.6, c[0]) : "";
  const crystal = dia ? `<polygon points="30,24 36,8 43,24" fill="#e9fdff" stroke="#4a6cff" stroke-width="2" stroke-linejoin="round"/><polygon points="43,24 52,4 60,24" fill="#bff3ff" stroke="#4a6cff" stroke-width="2" stroke-linejoin="round"/><polygon points="60,24 68,2 77,24" fill="#e9fdff" stroke="#4a6cff" stroke-width="2" stroke-linejoin="round"/><polygon points="77,24 84,6 90,24" fill="#d9c9ff" stroke="#4a6cff" stroke-width="2" stroke-linejoin="round"/>` : "";
  const emblem = i === 0 ? star(60, 49, 14, 6, c[0], c[2]) : i === 1 ? star(60, 50, 14, 6, "#fff", c[2]) + star(42, 62, 5, 2.4, "#fff", c[2]) + star(78, 62, 5, 2.4, "#fff", c[2])
    : i === 2 ? star(60, 49, 16, 7, "#fff7c8", c[2]) : i === 3 ? gem(60, 50, 26, 30, "#ff3b5c", "#ffd0d9")
    : i === 4 ? `<polygon points="50,36 70,36 76,44 76,56 70,64 50,64 44,56 44,44" fill="#2de39f" stroke="${N}" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 36L54 44H66L70 36M44 44H76M44 56H76M54 44V56M66 44V56M50 64L54 56M70 64L66 56" stroke="#d8fff0" stroke-width="1.2" fill="none"/>`
    : gem(60, 50, 28, 32, "#e9fdff", "#8fd3ff");
  const facets = dia ? `<path d="M30 24L60 85L90 24M30 50H90M45 24L60 85M75 24L60 85M30 24L45 50L30 50M90 24L75 50" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" fill="none"/>` : "";
  const plinth = `<rect x="44" y="93" width="32" height="8" rx="2.5" fill="${c[1]}" stroke="${N}" stroke-width="3"/><rect x="29" y="100" width="62" height="14" rx="4.5" fill="${dia ? "url(#" + g + ")" : c[2]}" stroke="${N}" stroke-width="3.2"/><rect x="45" y="103.5" width="30" height="7.5" rx="2" fill="${N}"/><text x="60" y="110" text-anchor="middle" font-size="7" font-weight="800" fill="${c[0]}" font-family="KQ,system-ui,sans-serif">${rom}</text>`;
  const stem = `<rect x="53" y="80" width="14" height="15" fill="url(#${g})" stroke="${N}" stroke-width="3"/><ellipse cx="60" cy="89" rx="11.5" ry="3.6" fill="${c[0]}" stroke="${N}" stroke-width="2.4"/>`;
  const up = (i === 4 ? sp(10, 18, 7, "", "#8df2c8") + sp(110, 24, 6, "s2", "#8df2c8") : "") + (dia ? sp(10, 16, 8, "", "#fff") + sp(110, 22, 7, "s2", "#fff") + sp(104, 82, 6, "s3", "#e9fdff") + sp(16, 78, 5, "s3", "#ffd9fb") : i === 2 ? sp(12, 22, 6, "", "#fff") + sp(108, 18, 5, "s2", "#fff") : "");
  return `<svg class="cup t${i} ${dia ? "dia" : ""} ${dim ? "dim" : ""}" viewBox="0 0 120 120" width="${px}" height="${px}" aria-hidden="true">${defs}${back}${handles}${shards}${plinth}${stem}${crown}${crystal}
  <path d="${bowl}" fill="url(#${g})"/><path d="${bowl}" fill="url(#${m})"/>${facets}
  <path d="M37 31V50Q38 66 50 75" stroke="#fff" stroke-opacity=".65" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g clip-path="url(#${k})"><polygon class="shn" points="14,10 30,10 18,100 2,100" fill="#fff" opacity=".6"/></g>
  <path d="${bowl}" fill="none" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="25" y="16" width="70" height="10" rx="5" fill="${dia ? "#e9fdff" : c[0]}" stroke="${N}" stroke-width="3.4"/><path d="M33 20.5H62" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>
  ${emblem}${up}</svg>`;
}
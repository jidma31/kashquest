// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.

/* eslint-disable */

import T from "./traductions.json";

const G = { lang: "fr" };

const I18N_K = T.cles, I18N_T = { en: T.en, es: T.es };

const LNG = [["fr","Français","fr-FR","ltr",","," ","🇫🇷"],["en","English","en-US","ltr",".",",","🇬🇧"],["es","Español","es-ES","ltr",",",".","🇪🇸"]];

const lngI = () => LNG.find(l => l[0] === G.lang) || LNG[0];

const NUMRE = /\d{1,3}(?:[   ]\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?/g;

const lngNum = s => { const i = lngI(); if (i[0] === "fr") return s; return s.replace(/[   ]/g, "\u0001").replace(",", "\u0002").replace(/\u0001/g, i[5]).replace(/\u0002/g, i[4]); };

const lngEsc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const lngUn = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const lngSgn = k => { const sg = {}; let mask = ""; const sk = k.replace(/([+\-−])?§(\d+)/g, (x, g, d) => { sg[d] = g || ""; mask += g ? "1" : "0"; return "§" + d; }); return [sk + "|" + mask, sg]; };

const LNG_LET = /[A-Za-zÀ-ÿ]/;

let LNG_SA = null;

function lngKey(h){ const nums = []; const k = String(h).replace(/\s+/g, " ").trim().replace(NUMRE, m => { nums.push(m); return "§" + nums.length; }); return [k, nums]; }

function lngLook(k){ if (typeof I18N_K === "undefined") return null; const i = I18N_K[k]; if (i === undefined) return null; const a = I18N_T[G.lang]; return a && a[i] ? a[i] : null; }

function lngComp(k, nums){
  const U = [], S = [], re = /(?:\s*<br>\s*)+|(?<=(?:[.!?…]|:<\/b>)(?:<\/b>)?)\s+(?=\S)| : | · /g; let m, last = 0;
  while ((m = re.exec(k))){ U.push(k.slice(last, m.index)); S.push(m[0]); last = m.index + m[0].length; }
  U.push(k.slice(last));
  const n = U.length; if (n < 2) return null;
  const best = new Array(n + 1).fill(null); best[0] = [];
  for (let i = 0; i < n; i++){
    if (!best[i]) continue;
    for (let j = n; j > i; j--){
      if (best[j] && best[j].length <= best[i].length + 1) continue;
      let seg = U[i]; for (let t = i + 1; t < j; t++) seg += S[t - 1] + U[t];
      const ids = []; const loc = seg.replace(/§(\d+)/g, (x, d) => { ids.push(+d); return "§" + ids.length; });
      const ln = ids.map(d => nums[d - 1]);
      let out = null;
      if (!LNG_LET.test(seg.replace(/<[^>]*>/g, ""))) out = lngFill(loc, ln);
      else out = lngGet1(loc, ln);
      if (out !== null) best[j] = best[i].concat([[i, out]]);
    }
  }
  const p = best[n]; if (!p || p.length < 2) return null;
  return p.map((x, q) => (q ? (S[x[0] - 1] === " : " ? ": " : S[x[0] - 1]) : "") + x[1]).join("");
}

function lngGet1(k, nums){
  const t = lngLook(k); if (t) return lngFill(t, nums);
  if (!/[+\-−]§\d/.test(k) || typeof I18N_K === "undefined") return null;
  if (!LNG_SA){ LNG_SA = {}; for (const d in I18N_K) if (/[+\-−]§\d/.test(d)){ const x = lngSgn(d)[0]; if (!(x in LNG_SA)) LNG_SA[x] = d; } }
  const [x, sg] = lngSgn(k), d = LNG_SA[x]; if (!d) return null;
  const u = lngLook(d); if (!u) return null;
  return u.replace(/[+\-−](§\d+)/g, "$1").replace(/§(\d+)/g, (m, n) => nums[n - 1] != null ? (sg[n] || "") + lngNum(nums[n - 1]) : m);
}

function lngGet(k, nums){ const t = lngGet1(k, nums); return t !== null ? t : lngComp(k, nums); }

function trTxt(s){ if (!G.lang || G.lang === "fr") return s; const [k, nums] = lngKey(lngEsc(s)); const t = lngGet(k, nums); return t !== null ? lngUn(t) : s; }

const lngFill = (t, nums) => t.replace(/§(\d+)/g, (m, n) => nums[n - 1] != null ? lngNum(nums[n - 1]) : m);

export function trSite(texte, langue) { G.lang = langue; return trTxt(texte); }

// Pour un texte avec des balises (<b>, <i>), comme innerHTML sur le site.

export function trHtml(html, langue) { G.lang = langue; const [k, nums] = lngKey(html.replace(/&/g, "&amp;")); const t = lngGet(k, nums); return t === null ? null : t.replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); }
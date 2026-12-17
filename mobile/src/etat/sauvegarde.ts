// Code de sauvegarde « KQ1.… », le même que sur le site (bkEncode, bkParse, bkClean).
// Il permet de reprendre dans l'appli une progression faite sur kashquest.fr, et l'inverse.
import type { Joueur, Langue } from "./joueur";

export type Site = Record<string, unknown>;

// Base64 et UTF-8 écrits à la main : pas besoin de btoa ou atob du téléphone.
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const versOctets = (t: string) => encodeURIComponent(t).replace(/%([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const depuisOctets = (b: string) => decodeURIComponent(b.split("").map(c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join(""));
function enBase64(b: string) {
  let s = "";
  for (let i = 0; i < b.length; i += 3) {
    const n = (b.charCodeAt(i) << 16) | ((b.charCodeAt(i + 1) || 0) << 8) | (b.charCodeAt(i + 2) || 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : "") + (i + 2 < b.length ? B64[n & 63] : "");
  }
  return s;
}
function deBase64(s: string) {
  let b = "";
  for (let i = 0; i < s.length; i += 4) {
    const v = [0, 1, 2, 3].map(k => (i + k < s.length ? B64.indexOf(s[i + k]) : -1));
    const n = (v[0] << 18) | (v[1] << 12) | (Math.max(v[2], 0) << 6) | Math.max(v[3], 0);
    b += String.fromCharCode((n >> 16) & 255);
    if (v[2] >= 0) b += String.fromCharCode((n >> 8) & 255);
    if (v[3] >= 0) b += String.fromCharCode(n & 255);
  }
  return b;
}
const somme = (t: string) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(16); };

// Nettoyage du contenu importé (bkClean) : pas de balises, tailles limitées.
function nettoyer(v: unknown, prof: number): unknown {
  if (prof > 7) return undefined;
  if (typeof v === "number") return isFinite(v) ? v : 0;
  if (typeof v === "boolean" || v === null) return v;
  if (typeof v === "string") return v.replace(/[<>]/g, "").slice(0, 200);
  if (Array.isArray(v)) return v.slice(0, 5000).map(x => nettoyer(x, prof + 1));
  if (typeof v === "object") {
    const o: Record<string, unknown> = {}; let n = 0;
    for (const k of Object.keys(v as object)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype" || ++n > 5000) continue;
      const c = nettoyer((v as Record<string, unknown>)[k], prof + 1);
      if (c !== undefined) o[k.replace(/[<>]/g, "").slice(0, 80)] = c;
    }
    return o;
  }
  return undefined;
}

// Les champs que l'appli connaît, avec leur nom sur le site.
const CONNUS = ["xp", "done", "start", "startSet", "lang", "openAll", "xpTot", "days", "streak", "jk", "q", "daily", "badges", "rw", "acc", "skin", "flags", "acts", "reads", "dt", "remH", "remN", "prof", "lg", "circles", "blk", "nseas", "sids", "sfx"];

// Appli → site : le code à coller sur kashquest.fr (Moi, Réglages, Sauvegarde).
export function ecrireCode(j: Joueur) {
  const G = {
    ...j.site,
    xp: j.xp, xpTot: j.xpTot, done: j.fait, start: j.depart ?? 0, startSet: j.depart !== null, lang: j.langue, openAll: j.toutOuvert,
    days: j.days, streak: j.streak, jk: j.jk, q: j.q ?? undefined, daily: j.daily ?? undefined, badges: j.badges, rw: j.rw,
    acc: j.acc, skin: j.skin, flags: j.flags, acts: j.acts, reads: j.reads, dt: j.dt ?? undefined, remH: j.remH, remN: j.remN,
    prof: j.prof ?? undefined, lg: j.lg, circles: j.circles, blk: j.blk, nseas: j.nseas, sids: j.sids, sfx: j.sfx,
  };
  const b = enBase64(versOctets(JSON.stringify(G))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return "KQ1." + b + "." + somme(b);
}

// Site → appli : renvoie le nouveau joueur, ou null si le code est faux.
export function lireCode(texte: string, actuel: Joueur, vide: Joueur): Joueur | null {
  try {
    const t = String(texte || "").trim().replace(/\s+/g, "");
    const m = t.match(/KQ1\.[A-Za-z0-9_-]+\.[0-9a-f]+/);
    if (!m) return null;
    const [, corps, controle] = m[0].split(".");
    if (controle !== somme(corps) || corps.length > 400000) return null;
    const o = nettoyer(JSON.parse(depuisOctets(deBase64(corps.replace(/-/g, "+").replace(/_/g, "/")))), 0) as Record<string, any>;
    if (!o || typeof o !== "object" || Array.isArray(o) || typeof o.xp !== "number" || o.xp < 0 || o.xp > 1e7 || !o.done || typeof o.done !== "object") return null;
    const site: Site = {};
    for (const k of Object.keys(o)) if (!CONNUS.includes(k)) site[k] = o[k];
    const langue: Langue = o.lang === "en" || o.lang === "es" ? o.lang : "fr";
    return {
      ...vide,
      xp: o.xp, xpTot: typeof o.xpTot === "number" ? o.xpTot : o.xp, fait: o.done,
      depart: o.startSet ? Math.max(0, Math.min(3, +o.start || 0)) : actuel.depart,
      langue, toutOuvert: !!o.openAll,
      days: o.days && typeof o.days === "object" ? o.days : {},
      streak: o.streak && typeof o.streak === "object" ? { last: String(o.streak.last || ""), n: +o.streak.n || 0, best: +o.streak.best || 0 } : vide.streak,
      jk: typeof o.jk === "number" ? o.jk : 1, q: o.q || null, daily: o.daily || null,
      badges: o.badges || {}, rw: o.rw || {}, acc: typeof o.acc === "string" ? o.acc : "", skin: typeof o.skin === "string" ? o.skin : "or",
      flags: o.flags || {}, acts: +o.acts || 0, reads: +o.reads || 0, site,
      // Ligue et chat : le même avatar (identifiant et jeton) que sur le site, donc la même place au classement.
      prof: o.prof && typeof o.prof === "object" && /^[0-9a-f]{24}$/.test(o.prof.id || "") ? {
        id: o.prof.id, tok: /^[0-9a-f]{32}$/.test(o.prof.tok || "") ? o.prof.tok : "", name: String(o.prof.name || "").slice(0, 16),
        col: /^#[0-9a-f]{6}$/i.test(o.prof.col || "") ? o.prof.col : "#ff6f91", online: !!o.prof.online, ask: false, consent: o.prof.consent } : actuel.prof,
      lg: o.lg && typeof o.lg === "object" && isFinite(+o.lg.cyc) ? { tier: Math.max(0, Math.min(5, +o.lg.tier || 0)), cyc: +o.lg.cyc, cx: Math.max(0, +o.lg.cx || 0),
        hist: Array.isArray(o.lg.hist) ? o.lg.hist.slice(0, 8) : [], last: null } : actuel.lg,
      circles: Array.isArray(o.circles) ? o.circles.filter((c: any) => c && /^[A-HJ-NP-Z2-9]{10}$/.test(c.code)).slice(0, 5).map((c: any) => ({ code: c.code, name: String(c.name || "Cercle d'amis").slice(0, 40) })) : actuel.circles,
      blk: Array.isArray(o.blk) ? o.blk.filter((x: any) => /^[0-9a-f]{24}$/.test(x)).slice(-200) : actuel.blk,
      sfx: o.sfx !== false,
      nseas: Math.max(0, Math.min(999, +o.nseas || 0)), sids: Array.isArray(o.sids) ? o.sids.map(String).slice(-20) : [],
      remH: [12, 17, 18, 19, 20].includes(+o.remH) ? +o.remH : 18, remN: !!o.remN,
      dt: o.dt && typeof o.dt === "object" ? { d: String(o.dt.d || ""), t: +o.dt.t || 0, s: +o.dt.s || 0 } : null,
    };
  } catch {
    return null;
  }
}

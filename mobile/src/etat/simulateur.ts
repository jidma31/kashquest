// Le simulateur de portefeuille, recopié du site (newSeason, stepWeek, order, botStep, coachCard, rivalLine, viewPortEnd).
// 10 000 € virtuels, 26 semaines, des prix fictifs tirés au hasard, et deux rivaux IA.
import MARCHE from "@/contenu/marche.json";

export type Titre = { id: string; type: string; name: string; sub: string; p0: number; mu: number; vol: number; tags: string[] };
export type Evenement = { t: string; e: Record<string, number>; why: string };
export type CleRival = "equilibre" | "audacieux";
type Bot = { key: CleRival; cash: number; pos: Record<string, number>; hist: number[]; log: { w: number; t: string }[] };
export type Nouvelle = { w: number; t: string; why: string; c: number };
// La saison est un objet simple, sauvegardé tel quel. « r » est l'état du tirage au hasard,
// pour que la suite des prix reprenne exactement là où elle s'était arrêtée.
export type Saison = {
  sid: string; w: number; cash: number; pos: Record<string, number>; px: Record<string, number>; chg: Record<string, number>;
  hist: number[]; bench: number[]; r: number; fees: number; evs: ({ w: number; t: string } | null)[]; amt: number | "max";
  last: Evenement | null; maxShare: number; news: Record<string, Nouvelle[]>; bots: Record<CleRival, Bot>;
};

export const TITRES = MARCHE.titres as Titre[];
const EVENEMENTS = MARCHE.evenements as unknown as Evenement[];
export const RIVAUX = MARCHE.rivaux as unknown as Record<CleRival, { name: string; desc: string; t: Record<string, number>; rebal: boolean; start: string }>;
const REPLIQUES = MARCHE.repliques as unknown as Record<CleRival, { start: string[]; win: string[]; lose: string[]; even: string[]; rebal: string; calm: string; endwin: string; endlose: string }>;
export const ETOURDI = MARCHE.etourdi as string[];
const QUESTIONS = MARCHE.questions as string[];
export const SAISON = MARCHE.saison, FRAIS = MARCHE.frais, DEPART = MARCHE.depart;
const P0 = Object.fromEntries(TITRES.map(x => [x.id, x.p0]));

// mulberry32, comme le site, mais avec son état gardé dans la saison.
function hasard(S: Saison) {
  let a = (S.r = (S.r + 0x6d2b79f5) | 0), t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function gauss(S: Saison) { let u = 0, v = 0; while (u === 0) u = hasard(S); while (v === 0) v = hasard(S); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

const valeurBot = (S: Saison, b: Bot) => b.cash + TITRES.reduce((s, x) => s + (b.pos[x.id] || 0) * S.px[x.id], 0);
function repartir(S: Saison, b: Bot, cible: Record<string, number>, msg: string) {
  const v = valeurBot(S, b);
  for (const x of TITRES) {
    const veut = (cible[x.id] || 0) * v, a = (b.pos[x.id] || 0) * S.px[x.id];
    if (a > veut) { b.pos[x.id] = veut / S.px[x.id]; b.cash += (a - veut) * (1 - FRAIS); if (b.pos[x.id] < 1e-9) delete b.pos[x.id]; }
  }
  for (const x of TITRES) {
    const veut = (cible[x.id] || 0) * v, a = (b.pos[x.id] || 0) * S.px[x.id];
    if (veut > a) { const bv = Math.min(veut - a, b.cash / (1 + FRAIS)); if (bv > 0.01) { b.pos[x.id] = (b.pos[x.id] || 0) + bv / S.px[x.id]; b.cash -= bv * (1 + FRAIS); } }
  }
  b.log.push({ w: S.w, t: msg });
}
function nouveauBot(S: Saison, key: CleRival): Bot {
  const b: Bot = { key, cash: DEPART, pos: {}, hist: [DEPART], log: [] };
  repartir(S, b, RIVAUX[key].t, RIVAUX[key].start);
  return b;
}
function semaineBot(S: Saison, b: Bot) {
  const c = RIVAUX[b.key];
  if (S.w % 4 === 0) {
    if (c.rebal) {
      const v = valeurBot(S, b); let dmax = 0;
      for (const x of TITRES) dmax = Math.max(dmax, Math.abs(((b.pos[x.id] || 0) * S.px[x.id]) / v - (c.t[x.id] || 0)));
      if (dmax > 0.02) repartir(S, b, c.t, "Semaine " + S.w + " : il rééquilibre, car sa répartition s'est éloignée de plus de 2 points de sa cible.");
      else b.log.push({ w: S.w, t: "Semaine " + S.w + " : il ne touche à rien, sa répartition reste proche de sa cible." });
    } else b.log.push({ w: S.w, t: "Semaine " + S.w + " : il garde ses positions, même quand ça baisse." });
  }
  b.hist.push(valeurBot(S, b));
}

export function nouvelleSaison(): Saison {
  const S = {
    sid: Date.now().toString(36), w: 0, cash: DEPART, pos: {}, px: { ...P0 }, chg: Object.fromEntries(TITRES.map(x => [x.id, 0])),
    hist: [DEPART], bench: [DEPART], r: Date.now() % 2147483647, fees: 0, evs: [], amt: 1000, last: null, maxShare: 0,
    news: Object.fromEntries(TITRES.map(x => [x.id, []])), bots: {} as Saison["bots"],
  } as Saison;
  S.bots = { equilibre: nouveauBot(S, "equilibre"), audacieux: nouveauBot(S, "audacieux") };
  return S;
}
// Copie profonde avant chaque changement : l'état React ne doit jamais être modifié en place.
export const copie = (S: Saison): Saison => JSON.parse(JSON.stringify(S));

export const valeur = (S: Saison) => S.cash + TITRES.reduce((s, x) => s + (S.pos[x.id] || 0) * S.px[x.id], 0);
export const valeurRival = (S: Saison, k: CleRival) => valeurBot(S, S.bots[k]);

// Une semaine de marché (stepWeek). Modifie S.
export function avancer(S: Saison) {
  if (S.w >= SAISON) return;
  const ev = hasard(S) < 0.35 ? EVENEMENTS[Math.floor(hasard(S) * EVENEMENTS.length)] : null;
  for (const x of TITRES) {
    let r = x.mu + x.vol * gauss(S);
    if (ev) for (const t of x.tags) if (ev.e[t]) r += ev.e[t];
    const np = Math.max(1, S.px[x.id] * (1 + r));
    S.chg[x.id] = np / S.px[x.id] - 1; S.px[x.id] = np;
  }
  S.w++; S.last = ev; S.evs.push(ev ? { w: S.w, t: ev.t } : null);
  for (const x of TITRES) {
    const touche = ev && x.tags.some(t => ev.e[t]), c = S.chg[x.id];
    if (touche && ev) S.news[x.id].push({ w: S.w, t: ev.t, why: ev.why, c });
    else if (Math.abs(c) > 0.03) S.news[x.id].push({ w: S.w, t: "Mouvement sans nouvelle précise.", why: "Les prix bougent parfois sans raison claire : c'est du bruit de marché, pas forcément un signal.", c });
  }
  semaineBot(S, S.bots.equilibre); semaineBot(S, S.bots.audacieux);
  S.hist.push(valeur(S));
  S.bench.push((DEPART * S.px.monde) / P0.monde);
  if (valeur(S) - S.cash > 0) S.maxShare = Math.max(S.maxShare, Math.max(...TITRES.map(x => (S.pos[x.id] || 0) * S.px[x.id])) / valeur(S));
}

// Ce que coûte ou rapporte un ordre (ordQuote), avant de confirmer.
export function devis(S: Saison, id: string, achat: boolean) {
  const px = S.px[id];
  if (achat) { const cap = S.cash / (1 + FRAIS), A = S.amt === "max" ? cap : Math.min(S.amt, cap); return { ok: A >= 1, A, fee: A * FRAIS, total: A * (1 + FRAIS), units: A / px }; }
  const u = S.pos[id] || 0, sellU = S.amt === "max" ? u : Math.min(u, S.amt / px), brut = sellU * px;
  return { ok: sellU > 0, A: brut, fee: brut * FRAIS, total: brut * (1 - FRAIS), units: sellU };
}
// L'ordre lui-même (order). Modifie S.
export function ordre(S: Saison, id: string, achat: boolean) {
  const px = S.px[id];
  if (achat) {
    const cap = S.cash / (1 + FRAIS), A = S.amt === "max" ? cap : Math.min(S.amt, cap);
    if (A < 1) return;
    S.pos[id] = (S.pos[id] || 0) + A / px; S.cash -= A * (1 + FRAIS); S.fees += A * FRAIS;
  } else {
    const u = S.pos[id] || 0; if (u <= 0) return;
    const sellU = S.amt === "max" ? u : Math.min(u, S.amt / px), brut = sellU * px;
    S.pos[id] = u - sellU; if (S.pos[id] < 1e-9) delete S.pos[id];
    S.cash += brut * (1 - FRAIS); S.fees += brut * FRAIS;
  }
}

export const pct = (n: number) => (n >= 0 ? "+" : "") + (n * 100).toFixed(1).replace(".", ",") + "\u00a0%";
export const eur = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/[\s\u202f]/g, "\u00a0") + "\u00a0€";
const pire = (a: number[]) => { let pk = a[0], m = 0; for (const v of a) { pk = Math.max(pk, v); m = Math.max(m, 1 - v / pk); } return m; };

// Kashy, le coach (coachCard). Il explique, il ne recommande jamais un produit.
export function coach(S: Saison, k: CleRival) {
  if (S.w === 0) return { humeur: "happy", lignes: [] as [string, string][], intro: "Bienvenue ! Répartis ton argent, puis avance d'une semaine. Je t'explique ce qui se passe, sans jamais te dire quoi acheter.", question: "" };
  const v = valeur(S), wk = S.hist[S.w] / S.hist[S.w - 1] - 1, rb = S.bots[k], rwk = rb.hist[S.w] / rb.hist[S.w - 1] - 1;
  const nPos = TITRES.filter(x => (S.pos[x.id] || 0) > 0).length;
  const maxNow = Math.max(0, ...TITRES.map(x => (S.pos[x.id] || 0) * S.px[x.id])) / v, liquide = S.cash / v;
  let moi = nPos === 0 ? "tu n'as encore rien acheté : ton argent ne risque rien, mais il ne travaille pas non plus."
    : maxNow > 0.4 ? "plus de 40 % de ton portefeuille est dans un seul titre : une mauvaise nouvelle sur ce titre te toucherait fort."
    : nPos >= 3 ? "ta répartition est assez diversifiée : une mauvaise nouvelle ne touche qu'une partie de ton portefeuille."
    : "tu as peu de titres : demande-toi ce que changerait une répartition plus large.";
  if (liquide > 0.5 && nPos > 0) moi += " Plus de la moitié reste en liquidités.";
  const passe = S.last ? S.last.t + " " + S.last.why : "semaine calme, sans nouvelle marquante. Les prix bougent quand même un peu : c'est normal.";
  const humeur = nPos === 0 || maxNow > 0.4 ? "think" : wk < -0.02 ? "worried" : "happy";
  return {
    humeur, intro: "",
    lignes: [["Ce qui s'est passé :", passe], ["Ton portefeuille :", moi], ["Cette semaine :", `toi ${pct(wk)}, ${RIVAUX[k].name} ${pct(rwk)}.`]] as [string, string][],
    question: QUESTIONS[S.w % QUESTIONS.length],
  };
}

// Le rival parle (rivalLine) : le texte et les fichiers audio à jouer.
export function paroleRival(S: Saison, k: CleRival): { texte: string; clips: string[]; humeur: "neutral" | "smug" | "lose" } {
  const R = REPLIQUES[k], rb = S.bots[k], ck = "rv_" + k[0] + "_";
  if (S.w === 0) return { texte: R.start[0], clips: [ck + "start"], humeur: "neutral" };
  const wk = S.hist[S.w] / S.hist[S.w - 1] - 1, rwk = rb.hist[S.w] / rb.hist[S.w - 1] - 1, d = rwk - wk;
  const cat = d > 0.0005 ? "win" : d < -0.0005 ? "lose" : "even", arr = R[cat], ix = S.w % arr.length;
  const base = arr[ix].replace("{r}", pct(rwk)).replace("{w}", pct(wk));
  const clips = [ck + cat + (cat === "even" ? "" : ix)];
  const lg = rb.log[rb.log.length - 1], rebal = !!(lg && /rééquilibre/.test(lg.t) && R.rebal), calm = !rebal && S.w % 4 === 2;
  if (rebal) clips.push(ck + "rebal"); else if (calm) clips.push(ck + "calm");
  // Le rival perd la semaine : il se prend un éclair et dit une réplique d'étourdi (rvAfterStep + rivalSay).
  let texte = base + (rebal ? R.rebal : calm ? R.calm : "");
  const humeur = rwk < wk - 0.0005 ? "lose" : rwk > wk + 0.0005 ? "smug" : "neutral";
  if (humeur === "lose" && S.w < SAISON) { const fi = S.w % ETOURDI.length; texte += " " + ETOURDI[fi]; clips.push("rv_faint" + fi); }
  return { texte, clips, humeur };
}

// Le bilan de fin de saison (viewPortEnd).
export function bilanSaison(S: Saison) {
  const v = valeur(S), bv = S.bench[S.bench.length - 1];
  const tenus = TITRES.filter(x => (S.pos[x.id] || 0) > 0), liquide = S.cash / v;
  const maxNow = Math.max(0, ...TITRES.map(x => (S.pos[x.id] || 0) * S.px[x.id])) / v;
  let titre: string, texte: string;
  if (liquide > 0.5) { titre = "Profil : le prudent"; texte = "Tu es resté en grande partie en liquidités. Cela protège des baisses, mais ton argent ne travaille pas : sur le long terme, les liquidités perdent aussi du pouvoir d'achat avec l'inflation."; }
  else if (tenus.length <= 1 && maxNow > 0.5) { titre = "Profil : le concentré"; texte = "Presque tout ton argent est dans un seul titre. Les gains peuvent être spectaculaires, mais les pertes aussi. C'est le risque que la diversification cherche à réduire."; }
  else if (tenus.length >= 3 && maxNow < 0.5) { titre = "Profil : le diversifié"; texte = "Tu as réparti ton argent sur plusieurs titres. Ton résultat dépend moins d'une seule entreprise, ce qui rend le parcours plus régulier."; }
  else { titre = "Profil : l'équilibriste"; texte = "Tu as mélangé quelques titres sans pousser la diversification ou la concentration à l'extrême."; }
  const rE = valeurRival(S, "equilibre"), rA = valeurRival(S, "audacieux");
  const R = REPLIQUES.equilibre, gagne = v > rE;
  return {
    v, bv, rE, rA, titre, texte, gagne, pireMoi: pire(S.hist), pireEtf: pire(S.bench),
    rival: { texte: (gagne ? R.endwin : R.endlose).replace("{d}", eur(Math.abs(v - rE))), clips: ["rv_e_" + (gagne ? "endwin" : "endlose")], humeur: (gagne ? "lose" : "smug") as "lose" | "smug" },
  };
}

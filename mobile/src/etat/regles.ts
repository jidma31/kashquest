// Les règles du jeu, recopiées du site (index.html) : série, quêtes du jour,
// défi du jour, coffre, badges, récompenses et succès.
// Toutes ces fonctions travaillent sur une copie du joueur (j) et la modifient.
import { LECONS } from "@/contenu";
import { qOf } from "@/contenu/questions-site";
import type { Joueur } from "./joueur";

// ---- Dates (comme dstr et dayNum sur le site) ----
export const dstr = (decalage = 0) => {
  const t = new Date();
  t.setDate(t.getDate() + decalage);
  return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
};
export const dayNum = () => { const t = new Date(); return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5); };

// Tirage au hasard, mais toujours le même pour une même graine (rngS sur le site).
export function rngS(graine: number) {
  let a = graine >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const compte = (j: Joueur, prefixe: string) => Object.keys(j.fait).filter(k => k.startsWith(prefixe)).length;
export const leconsFaites = (j: Joueur) => LECONS.filter(l => j.fait["quiz:" + l.k]).length;
// Pass Saison gratuit : 10 leçons réussies (ou le Mode démo) ouvrent les missions bonus.
export const PASS_N = 10;
export const passOuvert = (j: Joueur) => j.toutOuvert || leconsFaites(j) >= PASS_N;

// ---- Compteurs du jour (qday) ----
export type Jour = { d: string; acts: number; reads: number; xp: number; les: number; claimed: number; pxp?: number };
export function qday(j: Joueur): Jour {
  const d = dstr(0);
  if (!j.q || j.q.d !== d) j.q = { d, acts: 0, reads: 0, xp: 0, les: 0, claimed: 0 };
  return j.q;
}

// ---- Série (touchDay et streakNow) ----
export const PALIERS_FLAMME = [3, 7, 10, 25, 50, 100, 200, 365];
export function serieDuJour(j: Joueur) {
  const s = j.streak;
  return s && (s.last === dstr(0) || s.last === dstr(-1)) ? s.n : 0;
}
export function toucherJour(j: Joueur, msg: string[]) {
  const d = dstr(0);
  if (j.days[d]) return;
  j.days = { ...j.days, [d]: 1 };
  if (j.streak.last === d) return;
  const s = { ...j.streak };
  s.n = s.last === dstr(-1) ? s.n + 1 : 1;
  s.last = d;
  s.best = Math.max(s.best || 0, s.n);
  j.streak = s;
  if (s.n % 7 === 0 && (j.jk || 0) < 2) { j.jk = (j.jk || 0) + 1; msg.push("+1 joker : ta série est protégée"); }
  if (s.n > 1) msg.push("Série : §1 jours|" + s.n);
}

// ---- Défi du jour ----
export type Question = { q: string; o: string[]; g: number; why: string };
// Le palier est figé pour la journée (G.dt sur le site), sinon la question changerait après un gain d'XP.
export function figerPalier(j: Joueur, niveauN: number) {
  const d = dstr(0);
  if (!j.dt || j.dt.d !== d) j.dt = { d, t: Math.min(6, Math.floor(niveauN / 10)), s: niveauN < 10 ? niveauN - 1 : niveauN % 10 };
}
// Le palier du jour : questions de base au palier 0, puis questions de calcul (qOf sur le site).
const palier = (j: Joueur, niveauN: number) => j.dt && j.dt.d === dstr(0) ? j.dt : { t: Math.min(6, Math.floor(niveauN / 10)), s: niveauN < 10 ? niveauN - 1 : niveauN % 10 };
export function defiDuJour(j: Joueur, niveauN: number): Question {
  const z = palier(j, niveauN);
  return qOf(z.t, Math.max(0, z.s), dayNum(), 0);
}
// Entraînement rapide : 3 questions de plus par jour, 4 XP chacune (trSet sur le site).
export function entrainement(j: Joueur, niveauN: number): Question[] {
  const z = palier(j, niveauN), n = dayNum();
  return [1, 2, 3].map(i => qOf(z.t, Math.max(0, z.s), n + i * 7, i));
}
export const reponsesEntrainement = (j: Joueur): (number | null)[] => (j.entr && j.entr.d === dstr(0) ? j.entr.a : [null, null, null]);
export const defiFait = (j: Joueur) => !!(j.daily && j.daily.d === dstr(0));

// ---- Quêtes du jour ----
// La quête « 6 décisions » compte les décisions prises dans les missions.
export const JEUX_A_DECISIONS = true;
type Quete = { id: string; t: string; need: number; get: (j: Joueur, q: Jour) => number; unite?: string; ok?: (j: Joueur) => boolean };
const QPOOL: Quete[] = [
  { id: "les1", t: "Réussis une nouvelle leçon", need: 1, get: (_, q) => q.les || 0, ok: j => leconsFaites(j) < LECONS.length },
  { id: "acts6", t: "Prends 6 décisions de jeu", need: 6, get: (_, q) => q.acts, ok: () => JEUX_A_DECISIONS },
  { id: "reads3", t: "Lis 3 fiches, articles ou leçons", need: 3, get: (_, q) => q.reads },
  { id: "xp40", t: "Gagne 40 XP", need: 40, get: (_, q) => q.xp || 0, unite: "XP" },
];
export type QueteEtat = Quete & { v: number; done: boolean };
export function quetes(j: Joueur): QueteEtat[] {
  const q = j.q && j.q.d === dstr(0) ? j.q : { d: "", acts: 0, reads: 0, xp: 0, les: 0, claimed: 0 };
  const n = dayNum(), P = QPOOL.filter(x => !x.ok || x.ok(j)), m = P.length, i = n % m, k = (i + 1 + (Math.floor(n / m) % (m - 1))) % m;
  const liste: Quete[] = [{ id: "daily", t: "Réponds au défi du jour", need: 1, get: jj => (defiFait(jj) ? 1 : 0) }, P[i], P[k]];
  return liste.map(x => { const v = Math.min(x.need, x.get(j, q)); return { ...x, v, done: v >= x.need }; });
}
export const coffreOuvert = (j: Joueur) => !!(j.q && j.q.d === dstr(0) && j.q.claimed);

// ---- Badges ----
type Regle = { id: string; n: string; d: string; t: (j: Joueur) => boolean };
export const BADGES: Regle[] = [
  { id: "first", n: "Premier voyage", d: "Terminer une mission", t: j => compte(j, "sc:") >= 1 },
  { id: "all", n: "Voyageur du temps", d: "Terminer les 7 missions", t: j => compte(j, "sc:") >= 7 },
  { id: "patient", n: "Patient", d: "Traverser une crise sans vendre", t: j => !!j.flags.patient },
  { id: "divers", n: "Diversifié", d: "Finir une saison bien diversifié", t: j => !!j.flags.diversifie },
  { id: "quiz", n: "Cerveau en Bourse", d: "Réussir 5 questions de quiz", t: j => compte(j, "quiz:") >= 5 },
  { id: "reader", n: "Lecteur", d: "Lire 4 articles du journal", t: j => compte(j, "art:") >= 4 },
  { id: "rival", n: "Plus fort que l'IA", d: "Battre le Rival Équilibre sur une saison", t: j => !!j.flags.rivalwin },
  { id: "reporter", n: "Reporter", d: "Lire les actus de 5 titres", t: j => compte(j, "news:") >= 5 },
  { id: "explo", n: "Explorateur", d: "Ouvrir 5 fiches", t: j => compte(j, "fiche:") >= 5 },
  { id: "guide", n: "Guide des marchés", d: "Ouvrir 8 repères du Guide", t: j => compte(j, "guide:") >= 8 },
  { id: "streak3", n: "Régulier", d: "3 jours de suite", t: j => j.streak.best >= 3 },
  { id: "streak7", n: "Marathonien", d: "7 jours de suite", t: j => j.streak.best >= 7 },
];

// ---- Récompenses : les accessoires de Kashy ----
const xpTotal = (j: Joueur) => j.xpTot || j.xp;
export const RECOMPENSES = [
  { id: "cap", n: "Casquette", d: "Atteins 40 XP", prog: (j: Joueur): [number, number, string] => [Math.min(xpTotal(j), 40), 40, "XP"] },
  { id: "bow", n: "Nœud papillon", d: "Termine 1 mission", prog: (j: Joueur): [number, number, string] => [Math.min(compte(j, "sc:"), 1), 1, "mission"] },
  { id: "crown", n: "Couronne", d: "Réussis 10 leçons", prog: (j: Joueur): [number, number, string] => [Math.min(leconsFaites(j), 10), 10, "leçons"] },
  { id: "cape", n: "Cape de héros", d: "Termine 4 missions", prog: (j: Joueur): [number, number, string] => [Math.min(compte(j, "sc:"), 4), 4, "missions"] },
  { id: "halo", n: "Halo doré", d: "Atteins 500 XP", prog: (j: Joueur): [number, number, string] => [Math.min(xpTotal(j), 500), 500, "XP"] },
];

// ---- Succès à 3 paliers ----
export const SUCCES = [
  { n: "Chasseur d'XP", d: "XP gagnés", tiers: [50, 200, 500], get: (j: Joueur) => xpTotal(j) },
  { n: "Explorateur", d: "Mondes explorés", tiers: [2, 6, 12], get: (j: Joueur) => compte(j, "unit:") },
  { n: "Voyageur du temps", d: "Missions terminées", tiers: [1, 4, 7], get: (j: Joueur) => compte(j, "sc:") },
  { n: "Bon élève", d: "Leçons réussies", tiers: [5, 20, 50], get: (j: Joueur) => compte(j, "quiz:") },
  { n: "Flamme tenace", d: "Meilleure série (jours)", tiers: [3, 7, 30], get: (j: Joueur) => j.streak.best },
  { n: "Quizzeur du jour", d: "Défis du jour réussis", tiers: [3, 10, 30], get: (j: Joueur) => compte(j, "daily:") },
  { n: "Décideur", d: "Décisions prises en jeu", tiers: [25, 100, 300], get: (j: Joueur) => j.acts || 0 },
  { n: "Curieux", d: "Fiches, articles et leçons lus", tiers: [5, 20, 50], get: (j: Joueur) => j.reads || 0 },
];

// Après chaque gain : nouveaux badges et nouvelles récompenses (checkBadges, checkRewards).
export function verifier(j: Joueur, msg: string[]) {
  for (const b of BADGES) if (!j.badges[b.id] && b.t(j)) { j.badges = { ...j.badges, [b.id]: 1 }; msg.push("Nouveau badge : §1|" + b.n); }
  for (const r of RECOMPENSES) { const [v, max] = r.prog(j); if (!j.rw[r.id] && v >= max) { j.rw = { ...j.rw, [r.id]: 1 }; msg.push("Récompense débloquée : §1|" + r.n); } }
}

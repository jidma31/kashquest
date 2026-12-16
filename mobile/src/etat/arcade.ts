// L'arcade : Kashy Run et Kashy Jet. Les jeux sont ceux du site (arcade/*.html), ouverts dans une WebView.
// L'appli leur donne ce qu'ils lisent d'habitude dans localStorage, puis récupère les tickets et les XP.
import { LECONS, SITE } from "@/contenu";
import type { Joueur } from "./joueur";
import { dstr, leconsFaites } from "./regles";

// Mêmes seuils que le site (ARC_N) : Kashy Run 3 leçons, sa Bourse 8, Crypto-land 14, Kashy Jet 20.
export const ARC_N = { run: 3, bourse: 8, crypto: 14, jet: 20 };
export type Jeu = "kashy-run" | "kashy-jet";
export const seuil = (jeu: Jeu) => (jeu === "kashy-jet" ? ARC_N.jet : ARC_N.run);
export const jeuOuvert = (j: Joueur, jeu: Jeu) => j.toutOuvert || leconsFaites(j) >= seuil(jeu);
export const toutFini = (j: Joueur) => LECONS.every(l => j.fait["quiz:" + l.k]);
export const partiesDuJour = (j: Joueur) => (j.arc.day.d === dstr(0) ? j.arc.day.n : 0);

// Le petit texte sous les cartes (arcMeta sur le site).
export function infoTickets(j: Joueur): [string, ...(string | number)[]] {
  if (j.toutOuvert) return ["Mode démo : parties illimitées"];
  if (toutFini(j)) return ["Toutes les leçons faites : 5 parties par jour"];
  return j.arc.tix ? ["Parties disponibles : §1", j.arc.tix] : ["Termine une leçon pour gagner une partie"];
}

export const adresseJeu = (jeu: Jeu, langue: string) => `${SITE}/arcade/${jeu}.html?lang=${langue}`;

// Ce qu'on écrit dans le localStorage de la WebView avant que le jeu démarre.
// Ça reste dans la WebView de l'appli : le site et le navigateur du téléphone ne sont pas touchés.
export function donneesPourLeJeu(j: Joueur): Record<string, string | null> {
  const done: Record<string, 1> = {};
  for (const k of Object.keys(j.fait)) if (k.startsWith("quiz:")) done[k] = 1;
  return {
    kq_v1: JSON.stringify({ done, openAll: j.toutOuvert, lang: j.langue }),
    kq_arc_tix: String(j.arc.tix),
    kq_arc_day: JSON.stringify(j.arc.day),
    kq_arc_all: toutFini(j) ? "1" : null,
    kq_arcade_best: String(j.arc.best || 0),
    kq_jet_best: String(j.arc.jet || 0),
  };
}

// Script lancé dans la page du jeu : il pose les données, puis renvoie l'état à l'appli toutes les 1,5 s.
export function scriptAvant(donnees: Record<string, string | null>) {
  return `(function(){
  try { var d = ${JSON.stringify(donnees)}; for (var k in d) { if (d[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, d[k]); } } catch (e) {}
  function envoyer(){
    try {
      var o = { tix: localStorage.getItem('kq_arc_tix'), day: localStorage.getItem('kq_arc_day'), xp: localStorage.getItem('kq_arcade_xp'),
                best: localStorage.getItem('kq_arcade_best'), jet: localStorage.getItem('kq_jet_best') };
      if (o.xp) localStorage.removeItem('kq_arcade_xp');
      window.ReactNativeWebView.postMessage(JSON.stringify(o));
    } catch (e) {}
  }
  setInterval(envoyer, 1500);
  document.addEventListener('visibilitychange', envoyer);
  window.addEventListener('pagehide', envoyer);
})(); true;`;
}

// Le message renvoyé par le jeu, nettoyé.
export function lireMessage(txt: string) {
  try {
    const o = JSON.parse(txt);
    const nb = (v: unknown) => (v === null || v === undefined || v === "" ? undefined : isFinite(+v!) ? +v! : undefined);
    let day: { d: string; n: number } | undefined;
    try { const x = JSON.parse(o.day || "null"); if (x && typeof x.d === "string") day = { d: x.d, n: +x.n || 0 }; } catch {}
    return { tix: nb(o.tix), day, xp: nb(o.xp), best: nb(o.best), jet: nb(o.jet) };
  } catch {
    return null;
  }
}

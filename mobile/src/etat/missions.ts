// Les missions « voyage dans le temps », recopiées du site (newGame, act, viewEnd, kGame).
// On investit 1 000 € virtuels au début d'une crise, puis on décide à chaque étape.
import MISSIONS from "@/contenu/missions.json";

export type Etape = { d: string; p: number; news: string };
export type Mission = { id: string; premium?: boolean; title: string; theme: string; asset: string; intro: string; terms: string[]; steps: Etape[] };
export type Geste = { i: number; p: number; dd: number; type: "sell" | "buy" };
export type Partie = { id: string; i: number; units: number; cash: number; log: Geste[]; la?: string };
export type Action = "hold" | "sellhalf" | "sellall" | "buy";

export const LISTE = MISSIONS as Mission[];
export const START = 1000;
export const mission = (id: string) => LISTE.find(m => m.id === id);

export const nouvellePartie = (m: Mission): Partie => ({ id: m.id, i: 0, units: START / m.steps[0].p, cash: 0, log: [] });
export const valeur = (m: Mission, s: Partie, i: number) => s.units * m.steps[i].p + s.cash;
export const finie = (m: Mission, s: Partie) => s.i >= m.steps.length - 1;

// Une décision (act sur le site). Renvoie la nouvelle partie.
export function agir(m: Mission, s: Partie, a: Action): Partie {
  const st = m.steps[s.i];
  const pic = Math.max(...m.steps.slice(0, s.i + 1).map(x => x.p));
  const dd = 1 - st.p / pic;
  const n: Partie = { ...s, log: [...s.log] };
  if (a === "sellhalf" && n.units > 0) { n.cash += n.units * 0.5 * st.p; n.units *= 0.5; n.log.push({ i: n.i, p: st.p, dd, type: "sell" }); }
  else if (a === "sellall" && n.units > 0) { n.cash += n.units * st.p; n.units = 0; n.log.push({ i: n.i, p: st.p, dd, type: "sell" }); }
  else if (a === "buy" && n.cash > 0) { n.units += n.cash / st.p; n.cash = 0; n.log.push({ i: n.i, p: st.p, dd, type: "buy" }); }
  n.la = a; n.i++;
  return n;
}

// Le profil de fin de partie (viewEnd).
export function bilan(m: Mission, s: Partie) {
  const der = m.steps.length - 1, p0 = m.steps[0].p, pL = m.steps[der].p;
  const final = valeur(m, s, der), sansRien = (START * pL) / p0, ecart = final - sansRien;
  const ventes = s.log.filter(l => l.type === "sell");
  const panique = ventes.some(v => v.dd >= 0.15);
  const bonMoment = ventes.some(v => v.dd < 0.15 && Math.min(...m.steps.slice(v.i + 1).map(x => x.p)) < v.p * 0.9);
  let titre: string, texte: string;
  if (ventes.length === 0) {
    titre = "Profil : l'investisseur patient";
    texte = "Tu n'as pas touché à ton placement malgré la tension. Sur un horizon long, c'est souvent ce qui paie, à condition de ne pas avoir besoin de l'argent et d'avoir un actif diversifié. Attention : cette règle ne protège pas d'un actif unique qui s'effondre.";
  } else if (panique && final < sansRien) {
    titre = "Profil : le vendeur de panique";
    texte = "Tu as vendu pendant la baisse, quand tout le monde avait peur. Tu as transformé une perte temporaire en perte réelle et raté le rebond éventuel. C'est le piège le plus courant, même chez les professionnels.";
  } else if (panique) {
    titre = "Profil : le rebondisseur";
    texte = "Tu as vendu dans la tempête, mais tu as su racheter plus bas : bien joué. C'est très difficile à répéter, car personne ne sait où est le point bas avant d'y être passé.";
  } else if (bonMoment && final >= sansRien) {
    titre = "Profil : le stratège (ou le chanceux ?)";
    texte = "Tu as vendu avant la chute et tu as fait mieux qu'un placement laissé tranquille. Réussir une fois ne prouve pas que tu saurais recommencer : il faut aussi trouver le bon moment pour racheter, et c'est là que la plupart échouent.";
  } else {
    titre = "Profil : le prudent qui ajuste";
    texte = "Tu as modifié ton placement en cours de route. Compare ton résultat à celui d'un investisseur qui n'a rien fait : chaque décision a un coût ou un bénéfice.";
  }
  return { final, sansRien, ecart, titre, texte, patient: ventes.length === 0 };
}

// Ce que dit Kashy à chaque étape (kGame). Il pose des questions, il ne dit jamais quoi faire.
export function paroleKashy(m: Mission, s: Partie): { humeur: "happy" | "think" | "worried"; texte: string } {
  const i = s.i, st = m.steps[i], avant = i > 0 ? m.steps[i - 1].p : st.p, move = st.p / avant - 1;
  const pic = Math.max(...m.steps.slice(0, i + 1).map(x => x.p)), dd = 1 - st.p / pic, investi = s.units > 0;
  const nb = (n: number) => Math.round(Math.abs(n) * 100);
  if (i === 0) return { humeur: "happy", texte: "C'est parti ! Tu viens d'investir 1 000 € virtuels dans " + m.asset + ". Lis bien l'actualité avant de décider. Je te poserai des questions, mais je ne te dirai jamais quoi faire." };
  let r = "";
  if (s.la === "sellall") r = dd >= 0.15 ? "Tu as tout vendu après une baisse de " + nb(dd) + " % depuis le plus haut. C'est le réflexe le plus humain, mais le prix peut encore bouger : on verra. " : "Tu as tout vendu. Note pourquoi : prudence, peur, ou plan ? ";
  else if (s.la === "sellhalf") r = "Tu as vendu la moitié : une façon de sécuriser sans tout lâcher. ";
  else if (s.la === "buy") r = "Tu as réinvesti. Es-tu sûr de toi, ou est-ce que la remontée t'a rassuré ? ";
  if (move <= -0.08) return { humeur: "worried", texte: r + "Ça baisse de " + nb(move) + " % sur cette étape. " + (investi ? "Respire : la nouvelle change-t-elle vraiment la valeur à long terme, ou est-ce surtout la peur ?" : "Tu es en liquidités : cette baisse ne touche pas ton argent. Mais saurais-tu quand revenir, et pourquoi ?") };
  if (move >= 0.08) return { humeur: "think", texte: r + "Ça monte de " + nb(move) + " % ! Attention à l'euphorie : une bonne étape ne dit rien de la suite." };
  if (!investi) return { humeur: "think", texte: r + "Tu es en liquidités. Ton argent est à l'abri, mais il ne profite pas d'une hausse éventuelle. Qu'est-ce qui te ferait revenir ?" };
  return { humeur: "happy", texte: r + "Étape plutôt calme. Parfois, ne rien faire est aussi une décision. Qu'as-tu retenu de la dernière nouvelle ?" };
}

export const euros = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/[\s\u202f]/g, "\u00a0") + "\u00a0€";
export const pourcent = (n: number) => (n >= 0 ? "+" : "") + (n * 100).toFixed(1).replace(".", ",") + "\u00a0%";

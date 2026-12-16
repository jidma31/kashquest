// Traductions : la même table que le site (I18N), indexée par les phrases françaises.
// Une phrase absente de la table reste en français.
import { trHtml, trSite } from "@/contenu/traduction-site";
import type { Langue } from "./joueur";
import { PHRASES_APPLI } from "./phrases-appli";


// Même méthode que trTxt sur le site (copiée dans contenu/traduction-site.js) :
// nombres remplacés par §1, §2…, et phrase découpée en morceaux si elle n'est pas dans la table.
export function traduire(phrase: string, langue: Langue, ...nombres: (string | number)[]) {
  let s = phrase;
  nombres.forEach((n, i) => { s = s.replace("§" + (i + 1), String(n)); });
  if (langue === "fr") return s;
  const a = PHRASES_APPLI[phrase];
  if (a) {
    let r = a[langue === "en" ? 0 : 1];
    nombres.forEach((n, i) => { r = r.replace("§" + (i + 1), String(n)); });
    return r;
  }
  const cle = langue + "|" + s;
  let r = memoire.get(cle);
  if (r === undefined) { r = trSite(s, langue); memoire.set(cle, r); }
  return r;
}
// Les traductions déjà calculées, pour ne pas refaire le découpage à chaque affichage.
const memoire = new Map<string, string>();

// Un texte que le site affiche avec des balises (<b>, <br>) : on le traduit en entier,
// puis on enlève les balises (<br> devient un retour à la ligne).
export function traduireHtml(html: string, langue: Langue) {
  const r = langue === "fr" ? html : trHtml(html, langue) ?? html;
  return r.replace(/\s*<br>\s*/g, "\n").replace(/<[^>]+>/g, "");
}

// Une phrase précédée d'un titre en gras sur le site (« <b>Les risques.</b> … ») :
// on traduit le tout, puis on sépare le titre et le texte.
export function traduireAvecTitre(titre: string, texte: string, langue: Langue): [string, string] {
  if (langue === "fr") return [titre, texte];
  const r = trHtml(`<b>${titre}</b> ${texte}`, langue) ?? "";
  const m = r.match(/^<b>([\s\S]*?)<\/b>\s*([\s\S]*)$/);
  return m ? [m[1], m[2]] : [traduire(titre, langue), traduire(texte, langue)];
}

// Espace insécable avant : ; ? ! » % € et après «, comme nbFix sur le site.
export const typo = (s: string) => s.replace(/ ([:;?!»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

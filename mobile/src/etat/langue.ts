// Traductions : la même table que le site (I18N), indexée par les phrases françaises.
// Une phrase absente de la table reste en français.
import table from "@/contenu/traductions.json";
import type { Langue } from "./joueur";
import { PHRASES_APPLI } from "./phrases-appli";

const T = table as { cles: Record<string, number>; en: string[]; es: string[] };

const chercher = (phrase: string, langue: "en" | "es") => {
  const a = PHRASES_APPLI[phrase];
  const i = T.cles[phrase];
  return a ? a[langue === "en" ? 0 : 1] : i === undefined ? undefined : T[langue][i];
};

export function traduire(phrase: string, langue: Langue, ...nombres: (string | number)[]) {
  let s = phrase;
  if (langue !== "fr") {
    let t = chercher(phrase, langue);
    // Comme lngTx sur le site : « Gagne 40 XP » est rangé sous « Gagne §1 XP ».
    if (!t && !nombres.length && /\d/.test(phrase)) {
      const vus: string[] = [];
      const modele = phrase.replace(/\d+(?:[.,]\d+)?/g, x => { vus.push(x); return "§" + vus.length; });
      const u = chercher(modele, langue);
      if (u) t = vus.reduce((acc, x, i) => acc.replace("§" + (i + 1), x), u);
    }
    if (t) s = t;
  }
  // Les nombres sont notés §1, §2… dans la table, comme sur le site.
  nombres.forEach((n, i) => { s = s.replace("§" + (i + 1), String(n)); });
  return s;
}

// Espace insécable avant : ; ? ! » % € et après «, comme nbFix sur le site.
export const typo = (s: string) => s.replace(/ ([:;?!»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

// Traductions : la même table que le site (I18N), indexée par les phrases françaises.
// Une phrase absente de la table reste en français.
import table from "@/contenu/traductions.json";
import type { Langue } from "./joueur";
import { PHRASES_APPLI } from "./phrases-appli";

const T = table as { cles: Record<string, number>; en: string[]; es: string[] };

export function traduire(phrase: string, langue: Langue, ...nombres: (string | number)[]) {
  let s = phrase;
  if (langue !== "fr") {
    const a = PHRASES_APPLI[phrase];
    const i = T.cles[phrase];
    const t = a ? a[langue === "en" ? 0 : 1] : i === undefined ? undefined : T[langue][i];
    if (t) s = t;
  }
  // Les nombres sont notés §1, §2… dans la table, comme sur le site.
  nombres.forEach((n, i) => { s = s.replace("§" + (i + 1), String(n)); });
  return s;
}

// Espace insécable avant : ; ? ! » % € et après «, comme nbFix sur le site.
export const typo = (s: string) => s.replace(/ ([:;?!»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

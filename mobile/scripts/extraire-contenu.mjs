// Copie le contenu du site (index.html) dans des fichiers JSON pour l'appli.
// Le site reste la seule source : on modifie une leçon dans index.html,
// puis on relance `npm run contenu` dans le dossier mobile/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ici = dirname(fileURLToPath(import.meta.url));
const site = readFileSync(join(ici, "..", "..", "index.html"), "utf8");
const sortie = join(ici, "..", "src", "contenu");
mkdirSync(sortie, { recursive: true });

// Trouve « const NOM = [...] » ou « const NOM = {...} » et renvoie le texte du tableau ou de l'objet.
function texteDe(nom) {
  const debut = site.search(new RegExp("\\bconst " + nom + "\\s*=\\s*"));
  if (debut < 0) throw new Error("Introuvable : " + nom);
  let i = site.indexOf("=", debut) + 1;
  while (/\s/.test(site[i])) i++;
  const ouvre = site[i];
  if (ouvre !== "[" && ouvre !== "{") throw new Error(nom + " n'est ni un tableau ni un objet");
  // On compte les crochets en sautant les chaînes de caractères.
  let profondeur = 0, chaine = null;
  for (let j = i; j < site.length; j++) {
    const c = site[j];
    if (chaine) {
      if (c === "\\") { j++; continue; }
      if (c === chaine) chaine = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { chaine = c; continue; }
    if (c === "[" || c === "{") profondeur++;
    if (c === "]" || c === "}") { profondeur--; if (profondeur === 0) return site.slice(i, j + 1); }
  }
  throw new Error("Fin introuvable : " + nom);
}
const lire = nom => vm.runInNewContext("(" + texteDe(nom) + ")");

const lecons = lire("LESSONS").map((l, k) => ({ k, ...l }));
const mondes = lire("PUNITS");
const cycles = lire("PLEVELS");
const descriptions = lire("LDESC");
const videos = lire("VIDEOS");
const videoDeLecon = lire("LVID");
const rangs = lire("TIERS");
const categories = lire("CATS");

// Traductions : le site range les phrases françaises dans I18N_K et leurs traductions dans I18N_T.
const bloc = site.match(/<script id="i18n">([\s\S]*?)<\/script>/);
const ctx = {};
vm.runInNewContext(bloc[1], ctx);
const traductions = { cles: ctx.I18N_K, en: ctx.I18N_T.en, es: ctx.I18N_T.es };

const ecrire = (nom, data) => writeFileSync(join(sortie, nom + ".json"), JSON.stringify(data));
ecrire("lecons", lecons);
ecrire("mondes", mondes);
ecrire("cycles", cycles);
ecrire("descriptions", descriptions);
ecrire("videos", { liste: videos, parLecon: videoDeLecon });
ecrire("rangs", rangs);
ecrire("categories", categories);
ecrire("traductions", traductions);

console.log(`OK : ${lecons.length} leçons, ${mondes.length} mondes, ${Object.keys(videoDeLecon).length} vidéos, ${Object.keys(traductions.cles).length} phrases traduites.`);

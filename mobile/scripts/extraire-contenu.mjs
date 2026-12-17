// Copie le contenu du site (index.html) dans des fichiers JSON pour l'appli.
// Le site reste la seule source : on modifie une leçon dans index.html,
// puis on relance `npm run contenu` dans le dossier mobile/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
import * as acorn from "acorn";

const ici = dirname(fileURLToPath(import.meta.url));
const site = readFileSync(join(ici, "..", "..", "index.html"), "utf8");
const sortie = join(ici, "..", "src", "contenu");
mkdirSync(sortie, { recursive: true });

// On lit le code JavaScript du site avec acorn (un analyseur de JavaScript),
// puis on range chaque « const NOM = … » et chaque « function nom() {…} » par son nom.
const scripts = [...site.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const consts = {}, fonctions = {};
for (const code of scripts) {
  let ast;
  try { ast = acorn.parse(code, { ecmaVersion: "latest", sourceType: "script" }); } catch { continue; }
  for (const n of ast.body) {
    if (n.type === "FunctionDeclaration") fonctions[n.id.name] = code.slice(n.start, n.end);
    if (n.type === "VariableDeclaration")
      for (const d of n.declarations) if (d.id.type === "Identifier" && d.init) consts[d.id.name] = code.slice(d.init.start, d.init.end);
  }
}
function texteDe(nom) { if (!(nom in consts)) throw new Error("Introuvable : " + nom); return consts[nom]; }
const lire = nom => vm.runInNewContext("(" + texteDe(nom) + ")");
function fonctionDe(nom) { if (!(nom in fonctions)) throw new Error("Fonction introuvable : " + nom); return fonctions[nom]; }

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
// Le site traduit les badges en bloc (« <b>★ Nom</b>Description ») : on sépare le nom et la description.
const badgeBloc = /^<b>[☆★] (.+?)<\/b>(.+)$/;
for (const [fr, i] of Object.entries({ ...traductions.cles })) {
  const m = fr.match(badgeBloc), e = (traductions.en[i] || "").match(badgeBloc), s = (traductions.es[i] || "").match(badgeBloc);
  if (!m || !e || !s) continue;
  for (const k of [1, 2]) if (!(m[k] in traductions.cles)) {
    traductions.cles[m[k]] = traductions.en.length;
    traductions.en.push(e[k]); traductions.es.push(s[k]);
  }
}

const skins = lire("SKINS").map(({ lock, ...k }) => k);
const defis = lire("DAILY");
const dico = lire("LEX");
const articles = lire("ARTICLES");
const missions = lire("SCENARIOS");
const fiches = lire("INSTR").map(({ sym, p0, mu, vol, ...x }) => x);
const categoriesDico = lire("CATS");

// Les dessins de Kashy et du coffre : on recopie le code du site tel quel.
const dessins = [
  "// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.",
  "/* eslint-disable */",
  "let MGN = 0, CHN = 0, cupN = 0;",
  "export const ACCS = " + texteDe("ACCS") + ";",
  "export const ACC_BACK = " + texteDe("ACC_BACK") + ";",
  "export " + fonctionDe("kashyRole"),
  "export " + fonctionDe("kashyDraw"),
  "export " + fonctionDe("chestArt"),
  "export const LG = " + texteDe("LG") + ";",
  "export " + fonctionDe("rivalSVG"),
  "const ROMN = " + texteDe("ROMN") + ";",
  "export const V5_SUB = " + texteDe("V5_SUB") + ";",
  "export " + fonctionDe("wShield"),
  "export " + fonctionDe("cupSVG"),
].join("\n\n");
writeFileSync(join(sortie, "dessins.js"), dessins);

// La traduction du site (trTxt) : elle découpe une phrase en morceaux et remplace les nombres par §1, §2…
// On recopie ses fonctions telles quelles, avec la table de traductions.
const traducteur = [
  "// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.",
  "/* eslint-disable */",
  'import T from "./traductions.json";',
  "const G = { lang: \"fr\" };",
  "const I18N_K = T.cles, I18N_T = { en: T.en, es: T.es };",
  ...["LNG", "lngI", "NUMRE", "lngNum", "lngEsc", "lngUn", "lngSgn"].map(n => `const ${n} = ${texteDe(n)};`),
  "const LNG_LET = /[A-Za-zÀ-ÿ]/;",
  "let LNG_SA = null;",
  ...["lngKey", "lngLook", "lngComp", "lngGet1", "lngGet", "trTxt"].map(fonctionDe),
  "const lngFill = " + texteDe("lngFill") + ";",
  "export function trSite(texte, langue) { G.lang = langue; return trTxt(texte); }",
  "// Pour un texte avec des balises (<b>, <i>), comme innerHTML sur le site.",
  "export function trHtml(html, langue) { G.lang = langue; const [k, nums] = lngKey(html.replace(/&/g, \"&amp;\")); const t = lngGet(k, nums); return t === null ? null : t.replace(/&nbsp;/g, \"\\u00a0\").replace(/&quot;/g, '\"').replace(/&#39;/g, \"'\").replace(/&lt;/g, \"<\").replace(/&gt;/g, \">\").replace(/&amp;/g, \"&\"); }",
].join("\n\n");
writeFileSync(join(sortie, "traduction-site.js"), traducteur);

// La ligue et le chat : les mêmes règles que le site, recopiées telles quelles.
// Les listes de mots du filtre doivent rester identiques à celles de Supabase (kq_txt_bad).
const ligue = [
  "// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.",
  "/* eslint-disable */",
  ...["KQ_ONLINE", "LG_SIZE", "LG_SOLO", "AV_ANIMALS", "AV_ADJ", "AV_COLS", "BAD_SUB", "BAD_TOK", "BAD_TOK_PSEUDO", "_nrm", "CHAT_APPS", "DISTRESS", "distressed", "CHAT_Q", "CODE_AL", "fmtCode", "normCode", "codeOK"]
    .map(n => `export const ${n} = ${texteDe(n)};`),
  ...["lgZones", "lgSolo", "pseudoOK", "msgOK"].map(n => "export " + fonctionDe(n)),
].join("\n\n");
writeFileSync(join(sortie, "ligue-site.js"), ligue);

// Les questions du défi du jour et de l'entraînement (qOf) : questions de base (DAILY) au palier 0,
// puis questions de calcul fabriquées au hasard (TPL) pour les paliers suivants.
const questions = [
  "// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.",
  "/* eslint-disable */",
  ...["DAILY", "fN", "pc", "eu", "TPL"].map(n => `const ${n} = ${texteDe(n)};`),
  ...["rngS", "pickP", "mk3"].map(fonctionDe),
  "export " + fonctionDe("qOf"),
].join("\n\n");
writeFileSync(join(sortie, "questions-site.js"), questions);



const ecrire = (nom, data) => writeFileSync(join(sortie, nom + ".json"), JSON.stringify(data));
ecrire("lecons", lecons);
ecrire("mondes", mondes);
ecrire("cycles", cycles);
ecrire("descriptions", descriptions);
ecrire("videos", { liste: videos, parLecon: videoDeLecon });
ecrire("rangs", rangs);
ecrire("categories", categories);
ecrire("traductions", traductions);
ecrire("skins", skins);
ecrire("defis", defis);
ecrire("dico", dico);
ecrire("articles", articles);
ecrire("missions", missions);
ecrire("fiches", fiches);
ecrire("categories-dico", categoriesDico);
// Le simulateur : les titres avec leurs paramètres de prix, les événements, les rivaux et leurs répliques.
ecrire("marche", {
  titres: lire("INSTR").map(({ id, type, name, sub, p0, mu, vol, tags }) => ({ id, type, name, sub, p0, mu, vol, tags })),
  evenements: lire("EVENTS"),
  rivaux: lire("BOTS"),
  repliques: lire("RV_LINES"),
  etourdi: lire("RV_FAINT"),
  questions: lire("COACH_Q"),
  saison: lire("SEASON"), frais: lire("FEE"), depart: lire("CASH0"),
});

console.log(`OK : ${lecons.length} leçons, ${missions.length} missions, ${dico.length} mots, ${articles.length} fiches, ${mondes.length} mondes, ${Object.keys(videoDeLecon).length} vidéos, ${Object.keys(traductions.cles).length} phrases traduites.`);

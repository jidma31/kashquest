// Le contenu vient du site : ne pas modifier les .json à la main.
// Pour les mettre à jour : `npm run contenu` dans le dossier mobile/.
import leconsJson from "./lecons.json";
import mondesJson from "./mondes.json";
import cyclesJson from "./cycles.json";
import descriptionsJson from "./descriptions.json";
import videosJson from "./videos.json";
import rangsJson from "./rangs.json";

export type Lecon = { k: number; t: string; body: string; q: string; o: string[]; g: number; why: string; calc?: boolean };
export type Noeud = [string, number | string];
export type Monde = { id: string; lv: number; t: string; c: string; c2: string; nodes: Noeud[] };
export type Cycle = { n: string; who: string; d: string };
export type Video = { id: string; t: string; xp: number };

export const LECONS = leconsJson as Lecon[];
export const MONDES = mondesJson as Monde[];
export const CYCLES = cyclesJson as Cycle[];
export const DESCRIPTIONS = descriptionsJson as string[];
export const VIDEOS = videosJson.liste as Video[];
export const VIDEO_DE_LECON = videosJson.parLecon as Record<string, string>;
export const RANGS = rangsJson as [string, string][];

export const SITE = "https://www.kashquest.fr";

// Les leçons d'un monde, dans l'ordre du parcours (les missions et le simulateur viendront plus tard).
export const leconsDuMonde = (m: Monde) => m.nodes.filter(n => n[0] === "l").map(n => n[1] as number);

// Numéro d'une leçon dans le parcours (1, 2, 3…), comme sur le site.
export const NUMERO: Record<number, number> = {};
{
  let n = 0;
  MONDES.forEach(m => leconsDuMonde(m).forEach(k => { NUMERO[k] = ++n; }));
}

export const mondeDeLecon = (k: number) => MONDES.find(m => leconsDuMonde(m).includes(k));

// Adresse de la vidéo d'une leçon. Les fichiers restent sur le site : l'appli les lit en direct.
export function videoDeLecon(k: number, langue: string): { url: string; info?: Video } | null {
  const id = VIDEO_DE_LECON[String(k)];
  if (!id) return null;
  const nom = langue === "fr" ? id : `${id}_${langue}`;
  return { url: `${SITE}/videos/${nom}.mp4`, info: VIDEOS.find(v => v.id === id) };
}

// Niveaux d'XP : même formule que le site (lvT et lvl dans index.html).
const NIV_MAX = 70;
export const xpDuNiveau = (n: number) => (n <= 1 ? 0 : Math.round(10 * (n - 1) + 1.5 * (n - 1) * (n - 1)));
export function niveau(xp: number) {
  let n = 1;
  while (n < NIV_MAX && xp >= xpDuNiveau(n + 1)) n++;
  const r = Math.min(6, Math.floor(n / 10));
  return { n, rang: RANGS[r][0], couleur: RANGS[r][1], debut: xpDuNiveau(n), suivant: n < NIV_MAX ? xpDuNiveau(n + 1) : null };
}

// L'état du joueur : l'équivalent de G sur le site.
// Il est gardé dans le téléphone (AsyncStorage) et rechargé au lancement.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { LECONS, MONDES, leconsDuMonde, mondeDeLecon, niveau } from "@/contenu";

export type Langue = "fr" | "en" | "es";
export type Joueur = {
  xp: number;
  fait: Record<string, 1>;      // clés comme sur le site : "quiz:14", "vid:budget"
  depart: number | null;        // cycle de départ choisi selon la classe (0 à 3), null = pas encore choisi
  langue: Langue;
  toutOuvert: boolean;          // Mode démo : tous les cycles ouverts
  jours: string[];              // jours où le joueur a joué (pour la série)
};

const VIDE: Joueur = { xp: 0, fait: {}, depart: null, langue: "fr", toutOuvert: false, jours: [] };
const CLE = "kq_app_v1";

const aujourdhui = () => new Date().toISOString().slice(0, 10);

type Actions = {
  j: Joueur;
  pret: boolean;
  gagner: (cle: string, xp: number) => { niveauAvant: number; niveauApres: number } | null;
  changer: (modif: Partial<Joueur>) => void;
  remettreAZero: () => void;
};
const Ctx = createContext<Actions | null>(null);

export function JoueurProvider({ children }: { children: ReactNode }) {
  const [j, setJ] = useState<Joueur>(VIDE);
  const [pret, setPret] = useState(false);
  const ref = useRef(j);
  ref.current = j;

  useEffect(() => {
    AsyncStorage.getItem(CLE)
      .then(txt => { if (txt) setJ({ ...VIDE, ...JSON.parse(txt) }); })
      .finally(() => setPret(true));
  }, []);

  const enregistrer = (n: Joueur) => { setJ(n); ref.current = n; AsyncStorage.setItem(CLE, JSON.stringify(n)); };

  // Même règle que award() sur le site : une récompense ne se gagne qu'une fois.
  const gagner = (cle: string, xp: number) => {
    const a = ref.current;
    if (a.fait[cle]) return null;
    const d = aujourdhui();
    const n: Joueur = { ...a, xp: a.xp + xp, fait: { ...a.fait, [cle]: 1 }, jours: a.jours.includes(d) ? a.jours : [...a.jours, d].slice(-60) };
    enregistrer(n);
    return { niveauAvant: niveau(a.xp).n, niveauApres: niveau(n.xp).n };
  };

  return (
    <Ctx.Provider value={{ j, pret, gagner, changer: m => enregistrer({ ...ref.current, ...m }), remettreAZero: () => enregistrer(VIDE) }}>
      {children}
    </Ctx.Provider>
  );
}

export function useJoueur() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useJoueur doit être dans JoueurProvider");
  return c;
}

// ---- Règles du parcours (comme lvOpen, lvDone et lessonLocked sur le site) ----
export const leconFaite = (j: Joueur, k: number) => !!j.fait["quiz:" + k];
export const leconsReussies = (j: Joueur) => LECONS.filter(l => leconFaite(j, l.k)).length;

// Un cycle est fini quand toutes ses leçons sont réussies.
// (Sur le site, il faut aussi les missions : elles arriveront dans l'appli plus tard.)
const cycleFini = (j: Joueur, c: number) => MONDES.filter(m => m.lv === c).every(m => leconsDuMonde(m).every(k => leconFaite(j, k)));

export function cycleOuvert(j: Joueur) {
  if (j.toutOuvert) return 3;
  let c = Math.min(3, j.depart ?? 0);
  while (c < 3 && cycleFini(j, c)) c++;
  return c;
}
export const leconVerrouillee = (j: Joueur, k: number) => (mondeDeLecon(k)?.lv ?? 0) > cycleOuvert(j);

// La prochaine leçon à faire : on commence par le cycle choisi pour la classe,
// puis les cycles suivants déjà ouverts, et enfin les cycles d'avant.
export function prochaineLecon(j: Joueur) {
  const ouvert = cycleOuvert(j), depart = Math.min(j.depart ?? 0, ouvert);
  const ordre = [...Array(ouvert - depart + 1).keys()].map(i => depart + i).concat([...Array(depart).keys()]);
  for (const c of ordre)
    for (const m of MONDES.filter(x => x.lv === c))
      for (const k of leconsDuMonde(m)) if (!leconFaite(j, k)) return k;
  return null;
}

// Série : nombre de jours d'affilée jusqu'à aujourd'hui (ou hier).
export function serie(j: Joueur) {
  const s = new Set(j.jours);
  const d = new Date();
  if (!s.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (s.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

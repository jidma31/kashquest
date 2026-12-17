// L'état du joueur : l'équivalent de G sur le site.
// Il est gardé dans le téléphone (AsyncStorage) et rechargé au lancement.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import { LECONS, MONDES, leconsDuMonde, mondeDeLecon, niveau } from "@/contenu";
import { coffreOuvert, defiDuJour, defiFait, dstr, entrainement, figerPalier, qday, reponsesEntrainement, quetes, serieDuJour, toucherJour, verifier, type Jour } from "./regles";
import { lireCode, type Site } from "./sauvegarde";
import { programmerRappels } from "./rappels";
import { activerSons, bruit } from "@/ui/sons";
import { SAISON, avancer, bilanSaison, copie, nouvelleSaison as saisonNeuve, ordre, type Saison } from "./simulateur";
import { cycleActuel, enLigne, envoyerXp, finirCycle, lireLigue, nouvelleLigue, profilComplet, type Cercle, type Ligue, type Profil } from "./ligue";
import { agir, bilan, finie, mission, nouvellePartie, type Action, type Partie } from "./missions";

export type Langue = "fr" | "en" | "es";
export type Joueur = {
  xp: number;
  fait: Record<string, 1>;      // clés comme sur le site : "quiz:14", "vid:budget"
  depart: number | null;        // cycle de départ choisi selon la classe (0 à 3), null = pas encore choisi
  langue: Langue;
  toutOuvert: boolean;          // Mode démo : tous les cycles ouverts
  // La suite reprend les champs de G sur le site, avec les mêmes noms,
  // pour pouvoir passer d'une progression à l'autre avec le code KQ1.
  xpTot: number;                // XP gagnés au total
  days: Record<string, 1>;      // jours où le joueur a joué
  streak: { last: string; n: number; best: number };
  jk: number;                   // jokers de série
  q: Jour | null;               // compteurs du jour (quêtes)
  daily: { d: string; pick: number; ok: boolean } | null;
  badges: Record<string, 1>;
  rw: Record<string, 1>;        // accessoires débloqués
  acc: string;                  // accessoire porté par Kashy
  skin: string;                 // couleur de Kashy
  flags: Record<string, 1>;
  acts: number;                 // décisions prises en jeu
  reads: number;                // fiches, articles et leçons lus
  dt: { d: string; t: number; s: number } | null; // palier du jour pour le défi
  partie: Partie | null;        // mission en cours (S sur le site)
  // Arcade : sur le site, ces valeurs sont dans localStorage (kq_arc_tix, kq_arc_day, kq_arcade_best, kq_jet_best).
  arc: { tix: number; day: { d: string; n: number }; best: number; jet: number };
  remH: number;                 // heure du rappel quotidien (G.remH)
  remN: boolean;                // rappel activé (G.remN)
  prof: Profil | null;          // avatar de ligue (G.prof) : pseudo, couleur, identifiant
  lg: Ligue;                    // ligue en cours (G.lg)
  circles: Cercle[];            // cercles de chat (G.circles)
  blk: string[];                // joueurs bloqués (G.blk)
  sim: Saison | null;           // saison du simulateur en cours (P sur le site)
  nseas: number;                // saisons terminées (G.nseas)
  sids: string[];               // identifiants des saisons déjà comptées (G.sids)
  voix: boolean;                // la voix du rival est activée
  sfx: boolean;                 // sons et vibrations (G.sfx sur le site)
  bk?: number; bkXp?: number; bkLater?: number; // dernière sauvegarde du code, et « Plus tard » (G.bk, G.bkXp, G.bkLater)
  entr: { d: string; a: (number | null)[] } | null; // réponses de l'entraînement rapide du jour (G.tr)
  site: Site;                   // champs du site que l'appli ne gère pas encore, gardés tels quels
};

const VIDE: Joueur = {
  xp: 0, fait: {}, depart: null, langue: "fr", toutOuvert: false,
  xpTot: 0, days: {}, streak: { last: "", n: 0, best: 0 }, jk: 1, q: null, daily: null,
  badges: {}, rw: {}, acc: "", skin: "or", flags: {}, acts: 0, reads: 0, dt: null, partie: null, arc: { tix: 1, day: { d: "", n: 0 }, best: 0, jet: 0 }, remH: 18, remN: false, prof: null, lg: nouvelleLigue(), circles: [], blk: [], sim: null, nseas: 0, sids: [], voix: true, sfx: true, entr: null, site: {},
};
const CLE = "kq_app_v1";

// La version 1 gardait les jours dans un tableau « jours » : on la convertit.
function migrer(o: any): Joueur {
  const j: Joueur = { ...VIDE, ...o };
  if (!j.lg) j.lg = nouvelleLigue();
  if (Array.isArray(o?.jours)) {
    const jours: string[] = [...o.jours].sort();
    j.days = Object.fromEntries(jours.map(d => [d, 1 as const]));
    let n = 0, best = 0, avant = "";
    for (const d of jours) {
      const hier = new Date(d + "T12:00:00"); hier.setDate(hier.getDate() - 1);
      n = avant === hier.toISOString().slice(0, 10) ? n + 1 : 1; best = Math.max(best, n); avant = d;
    }
    j.streak = { last: avant, n, best };
    j.xpTot = j.xpTot || j.xp;
    delete (j as any).jours;
  }
  return j;
}

export type Gain = { niveauAvant: number; niveauApres: number } | null;
type Actions = {
  j: Joueur;
  pret: boolean;
  messages: { id: number; texte: string }[];
  gagner: (cle: string, xp: number) => Gain;
  changer: (modif: Partial<Joueur>) => void;
  remettreAZero: () => void;
  repondreDefi: (choix: number) => void;
  repondreEntrainement: (i: number, choix: number) => void;
  ouvrirCoffre: () => boolean;
  compter: (quoi: "acts" | "reads") => void;
  importer: (code: string) => boolean;
  commencerMission: (id: string) => void;
  decider: (a: Action) => void;
  quitterMission: () => void;
  ouvrirCoffreMonde: (id: string) => boolean;
  retourArcade: (o: { tix?: number; day?: { d: string; n: number }; xp?: number; best?: number; jet?: number }) => void;
  synchroLigue: () => Promise<void>;
  commencerSaison: () => void;
  avancerSemaine: () => void;
  passerOrdre: (id: string, achat: boolean) => void;
  changerMontant: (m: number | "max") => void;
  profil: () => Profil;
  annoncer: (liste: string[]) => void;
};
const Ctx = createContext<Actions | null>(null);

export function JoueurProvider({ children }: { children: ReactNode }) {
  const [j, setJ] = useState<Joueur>(VIDE);
  const [pret, setPret] = useState(false);
  const ref = useRef(j);
  ref.current = j;

  useEffect(() => {
    AsyncStorage.getItem(CLE)
      .then(txt => { if (txt) { const n = migrer(JSON.parse(txt)); setJ(n); ref.current = n; } })
      .finally(() => setPret(true));
  }, []);

  // Rappels : on reprogramme quand le réglage change, quand un jour est joué, et quand l'appli revient au premier plan.
  const nbJours = Object.keys(j.days).length;
  useEffect(() => { if (pret) programmerRappels(ref.current); }, [pret, j.remN, j.remH, j.langue, nbJours]);
  useEffect(() => { if (pret) synchroLigue(); }, [pret]);
  useEffect(() => { activerSons(j.sfx !== false); }, [j.sfx]);
  useEffect(() => {
    const abo = AppState.addEventListener("change", e => { if (e === "active") { programmerRappels(ref.current); synchroLigue(); } });
    return () => abo.remove();
  }, []);

  const [messages, setMessages] = useState<{ id: number; texte: string }[]>([]);
  const numero = useRef(0);

  const enregistrer = (n: Joueur) => {
    // Nouveau niveau : le son « niveau », comme lvlCheck sur le site.
    if (niveau(n.xp).n > niveau(ref.current.xp).n) bruit("level");
    setJ(n); ref.current = n; AsyncStorage.setItem(CLE, JSON.stringify(n));
  };

  // Messages en haut de l'écran : 3 au plus à la fois, chacun reste 3,5 s.
  const annoncer = (liste: string[]) => {
    if (!liste.length) return;
    // Badge, accessoire ou palier de série : le son « récompense ».
    if (liste.some(m => /^(Nouveau badge|Récompense débloquée|Promotion)/.test(m))) bruit("reward");
    const neufs = liste.map(texte => ({ id: ++numero.current, texte }));
    // 3 messages au plus ; « +1 partie d'arcade » laisse sa place en premier, comme sur le site.
    setMessages(m => {
      const tous = [...m, ...neufs];
      while (tous.length > 3) { const i = tous.findIndex(x => x.texte === "+1 partie d'arcade"); tous.splice(i >= 0 ? i : 0, 1); }
      return tous;
    });
    for (const x of neufs) setTimeout(() => setMessages(m => m.filter(y => y.id !== x.id)), 3500);
  };

  // ---- Ligue (lgSync, lgAdd sur le site) ----
  const occupe = useRef(false), minuteur = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Chaque XP gagné compte aussi pour la ligue. En ligne, on envoie le total 4 s plus tard.
  const ajouterLigue = (n: Joueur, xp: number) => {
    const L = { ...n.lg };
    if (L.cyc < cycleActuel()) return; // le cycle sera clos par synchroLigue
    L.cx += xp; n.lg = L;
    if (enLigne(n.prof) && !minuteur.current) {
      minuteur.current = setTimeout(() => { minuteur.current = null; const a = ref.current; if (enLigne(a.prof)) envoyerXp(a.prof!, a.lg).catch(() => {}); }, 4000);
    }
  };
  // Fin de cycle : on calcule le rang (en ligne) ou on applique la règle solo (hors ligne).
  const synchroLigue = async () => {
    const a = ref.current, cur = cycleActuel();
    if (a.lg.cyc >= cur || occupe.current) return;
    occupe.current = true;
    const L: Ligue = { ...a.lg, hist: [...a.lg.hist] }, msg: string[] = [];
    try {
      if (enLigne(a.prof)) {
        let rang = 1, nb = 1;
        try {
          await envoyerXp(a.prof!, L);
          const autres = (await lireLigue(L.tier, L.cyc, 200)).filter(r => r.id !== a.prof!.id);
          rang = 1 + autres.filter(r => (r.xp | 0) > L.cx).length; nb = autres.length + 1;
        } catch {}
        finirCycle(L, rang, nb, msg);
      }
      let g = 0;
      while (L.cyc < cur && g++ < 24) finirCycle(L, 1, 1, g === 1 && !msg.length ? msg : []);
    } finally {
      occupe.current = false;
      enregistrer({ ...ref.current, lg: L }); annoncer(msg);
    }
  };

  // Même règle que award() sur le site : une récompense ne se gagne qu'une fois.
  const gagnerDans = (n: Joueur, cle: string, xp: number, msg: string[]) => {
    if (n.fait[cle]) return false;
    figerPalier(n, niveau(n.xp).n);
    toucherJour(n, msg);
    const q = { ...qday(n) };
    n.q = q;
    n.fait = { ...n.fait, [cle]: 1 };
    n.xp += xp; n.xpTot = (n.xpTot || 0) + xp; q.xp += xp;
    ajouterLigue(n, xp);
    if (cle.startsWith("quiz:")) q.les += 1;
    // Comme award() sur le site : une leçon, un défi ou un coffre = 1 partie d'arcade.
    if (/^(quiz|daily|chest):/.test(cle)) { n.arc = { ...n.arc, tix: n.arc.tix + 1 }; msg.push("+1 partie d'arcade"); }
    verifier(n, msg);
    return true;
  };

  const gagner = (cle: string, xp: number): Gain => {
    const a = ref.current, n: Joueur = { ...a }, msg: string[] = [];
    if (!gagnerDans(n, cle, xp, msg)) return null;
    enregistrer(n); annoncer(msg);
    return { niveauAvant: niveau(a.xp).n, niveauApres: niveau(n.xp).n };
  };

  // Défi du jour : bonne réponse = 10 XP, plus 2 XP par jour de série (au plus +10).
  const repondreDefi = (choix: number) => {
    const a = ref.current;
    if (defiFait(a)) return;
    const n: Joueur = { ...a }, msg: string[] = [], d = dstr(0);
    figerPalier(n, niveau(n.xp).n);
    toucherJour(n, msg);
    const ok = choix === defiDuJour(n, niveau(n.xp).n).g;
    n.daily = { d, pick: choix, ok };
    if (ok) gagnerDans(n, "daily:" + d, 10 + Math.min(n.streak.n - 1, 5) * 2, msg);
    bruit(ok ? "ok" : "ko");
    verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };

  const repondreEntrainement = (i: number, choix: number) => {
    const a = ref.current, d = dstr(0), rep = reponsesEntrainement(a);
    if (rep[i] !== null) return;
    const n: Joueur = { ...a }, msg: string[] = [];
    figerPalier(n, niveau(n.xp).n);
    toucherJour(n, msg);
    n.entr = { d, a: rep.map((x, k) => (k === i ? choix : x)) };
    const ok = choix === entrainement(n, niveau(n.xp).n)[i].g;
    if (ok) gagnerDans(n, "tr:" + d + ":" + i, 4, msg);
    bruit(ok ? "ok" : "ko");
    verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };

  // Coffre du jour : s'ouvre quand les 3 quêtes sont faites, +30 XP.
  const ouvrirCoffre = () => {
    const a = ref.current;
    if (coffreOuvert(a) || !quetes(a).every(x => x.done)) return false;
    const n: Joueur = { ...a }, msg: string[] = [];
    n.q = { ...qday(n), claimed: 1 };
    gagnerDans(n, "chest:" + dstr(0), 30, msg);
    setTimeout(() => bruit("reward"), 900); // quand le couvercle s'ouvre
    enregistrer(n); annoncer(msg.filter(m => !m.startsWith("+")));
    return true;
  };

  const compter = (quoi: "acts" | "reads") => {
    const n: Joueur = { ...ref.current }, msg: string[] = [];
    n.q = { ...qday(n), [quoi]: qday(n)[quoi] + 1 };
    n[quoi] = (n[quoi] || 0) + 1;
    verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };

  // Missions : chaque décision compte pour la quête « 6 décisions » et donne 1 XP (20 au plus par jour, trainXP).
  const commencerMission = (id: string) => {
    const m = mission(id);
    if (!m) return;
    const n: Joueur = { ...ref.current, partie: nouvellePartie(m) }, msg: string[] = [];
    toucherJour(n, msg);
    enregistrer(n); annoncer(msg);
  };
  const decider = (a: Action) => {
    const n: Joueur = { ...ref.current }, msg: string[] = [];
    const m = n.partie && mission(n.partie.id);
    if (!m || !n.partie || finie(m, n.partie)) return;
    toucherJour(n, msg);
    const q = { ...qday(n) };
    n.q = q; q.acts += 1; n.acts = (n.acts || 0) + 1;
    if ((q.pxp ?? 0) < 20) { q.pxp = (q.pxp ?? 0) + 1; n.xp += 1; n.xpTot = (n.xpTot || 0) + 1; ajouterLigue(n, 1); }
    n.partie = agir(m, n.partie, a);
    // Fin de partie : +20 XP la première fois, et le drapeau « patient » si on n'a rien vendu.
    if (finie(m, n.partie)) {
      const b = bilan(m, n.partie);
      if (b.patient) n.flags = { ...n.flags, patient: 1 };
      bruit(b.final >= b.sansRien ? "reward" : "lose");
      gagnerDans(n, "sc:" + m.id, 20, msg);
    }
    verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };
  const quitterMission = () => enregistrer({ ...ref.current, partie: null });

  // Coffre d'un monde : +25 XP quand tout le monde est fini (« Coffre de l'unité » sur le site).
  const ouvrirCoffreMonde = (id: string) => {
    const a = ref.current, m = MONDES.find(x => x.id === id);
    if (!m || !mondeFini(a, m) || a.fait["unit:" + id]) return false;
    const n: Joueur = { ...a }, msg: string[] = [];
    gagnerDans(n, "unit:" + id, 25, msg);
    bruit("reward");
    enregistrer(n); annoncer(msg);
    return true;
  };

  // Retour d'une partie d'arcade (arcadeClaim sur le site) : tickets, records et XP gagnés.
  const retourArcade = (o: { tix?: number; day?: { d: string; n: number }; xp?: number; best?: number; jet?: number }) => {
    const a = ref.current, n: Joueur = { ...a, arc: { ...a.arc } }, msg: string[] = [];
    if (o.tix !== undefined && isFinite(o.tix)) n.arc.tix = Math.max(0, o.tix);
    if (o.day) n.arc.day = o.day;
    if (o.best) n.arc.best = Math.max(n.arc.best, o.best);
    if (o.jet) n.arc.jet = Math.max(n.arc.jet, o.jet);
    if (o.xp && o.xp > 0) {
      const xp = Math.min(200, Math.round(o.xp));
      toucherJour(n, msg);
      n.xp += xp; n.xpTot = (n.xpTot || 0) + xp;
      n.q = { ...qday(n), xp: qday(n).xp + xp };
      ajouterLigue(n, xp);
      msg.push("+§1 XP|" + xp);
      verifier(n, msg);
    }
    enregistrer(n); annoncer(msg);
  };

  // ---- Simulateur ----
  // Une décision (semaine ou ordre) compte comme les missions : quête « 6 décisions » et 1 XP (20 au plus par jour).
  const decision = (n: Joueur, msg: string[]) => {
    toucherJour(n, msg);
    const q = { ...qday(n) };
    n.q = q; q.acts += 1; n.acts = (n.acts || 0) + 1;
    if ((q.pxp ?? 0) < 20) { q.pxp = (q.pxp ?? 0) + 1; n.xp += 1; n.xpTot = (n.xpTot || 0) + 1; ajouterLigue(n, 1); }
  };
  const commencerSaison = () => { const n: Joueur = { ...ref.current, sim: saisonNeuve() }, msg: string[] = []; toucherJour(n, msg); enregistrer(n); annoncer(msg); };
  const changerMontant = (m: number | "max") => { const a = ref.current; if (a.sim) enregistrer({ ...a, sim: { ...a.sim, amt: m } }); };
  const passerOrdre = (id: string, achat: boolean) => {
    const a = ref.current; if (!a.sim) return;
    const n: Joueur = { ...a, sim: copie(a.sim) }, msg: string[] = [];
    ordre(n.sim!, id, achat); decision(n, msg); verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };
  const avancerSemaine = () => {
    const a = ref.current; if (!a.sim || a.sim.w >= SAISON) return;
    const n: Joueur = { ...a, sim: copie(a.sim) }, msg: string[] = [];
    avancer(n.sim!); decision(n, msg);
    // Fin de saison : +30 XP la première fois, la saison compte pour le défi du rival, et les badges.
    if (n.sim!.w >= SAISON) {
      const b = bilanSaison(n.sim!);
      if (!n.sids.includes(n.sim!.sid)) { n.sids = [...n.sids, n.sim!.sid].slice(-20); n.nseas = (n.nseas || 0) + 1; }
      if (b.gagne) n.flags = { ...n.flags, rivalwin: 1 };
      if (b.titre === "Profil : le diversifié") n.flags = { ...n.flags, diversifie: 1 };
      gagnerDans(n, "season", 30, msg);
    }
    verifier(n, msg);
    enregistrer(n); annoncer(msg);
  };

  // L'avatar de ligue, créé la première fois avec un identifiant au hasard.
  const profil = () => {
    const a = ref.current;
    if (a.prof && /^[0-9a-f]{24}$/.test(a.prof.id) && /^[0-9a-f]{32}$/.test(a.prof.tok)) return a.prof;
    const p = profilComplet(a.prof);
    enregistrer({ ...a, prof: p });
    return p;
  };

  const importer = (code: string) => {
    const n = lireCode(code, ref.current, VIDE);
    if (!n) return false;
    enregistrer(n); annoncer(["Progression récupérée !"]);
    return true;
  };

  return (
    <Ctx.Provider value={{ j, pret, messages, gagner, changer: m => enregistrer({ ...ref.current, ...m }), remettreAZero: () => enregistrer(VIDE), repondreDefi, repondreEntrainement, ouvrirCoffre, compter, importer, commencerMission, decider, quitterMission, ouvrirCoffreMonde, retourArcade, synchroLigue, profil, annoncer, commencerSaison, avancerSemaine, passerOrdre, changerMontant }}>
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

// Une étape d'un monde est-elle faite ? (pnode sur le site)
export function etapeFaite(j: Joueur, n: [string, string | number]) {
  if (n[0] === "l") return !!j.fait["quiz:" + n[1]];
  if (n[0] === "v") return !!j.fait["vid:" + n[1]];
  if (n[0] === "m") return !!j.fait["sc:" + n[1]];
  if (n[0] === "s") return !!j.fait.season;                          // une saison du simulateur terminée
  if (n[0] === "r") return !!j.flags.rivalwin || (j.nseas || 0) >= 2; // battre le rival, ou 2 saisons face à lui
  return true;
}
export const mondeFini = (j: Joueur, m: (typeof MONDES)[number]) => m.nodes.every(n => etapeFaite(j, n as [string, string | number]));

// Un cycle est fini quand tous ses mondes sont finis : leçons et missions (lvDone).
const cycleFini = (j: Joueur, c: number) => MONDES.filter(m => m.lv === c).every(m => mondeFini(j, m));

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

// Série : nombre de jours d'affilée jusqu'à aujourd'hui (ou hier), comme streakNow.
export const serie = (j: Joueur) => serieDuJour(j);

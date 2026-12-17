// Le parcours tel que l'accueil le montre (pathModel sur le site) : chaque monde, ses épisodes
// (leçons, vidéos, missions, simulateur, rival) et son coffre, avec l'épisode en cours.
import { DESCRIPTIONS, LECONS, MONDES } from "@/contenu";
import { cycleOuvert, etapeFaite, type Joueur } from "./joueur";
import { mission } from "./missions";

export type Episode = { id: string; type: "l" | "v" | "m" | "s" | "r" | "c"; titre: string; desc: string; fait: boolean; xp: number; minutes: number; k?: number; mission?: string };
export type MondeParcours = { monde: (typeof MONDES)[number]; numero: number; episodes: Episode[]; nd: number; nt: number; verrou: boolean };

const MINUTES = { l: 2, v: 2, m: 5, s: 10, r: 10, c: 1 }; // V5_MIN sur le site

export function parcours(j: Joueur) {
  const ouvert = cycleOuvert(j);
  const mondes: MondeParcours[] = MONDES.map((m, i) => {
    const eps: Episode[] = m.nodes.map(n => {
      const [type, id] = n as [Episode["type"], string | number], fait = etapeFaite(j, n as [string, string | number]);
      if (type === "l" || type === "v") {
        const k = +id, l = LECONS[k];
        return { id: "l" + k, type, titre: l?.t ?? "", desc: DESCRIPTIONS[k] ?? "", fait, xp: 10, minutes: MINUTES[type], k };
      }
      if (type === "m") { const mi = mission(String(id)); return { id: "m" + id, type, titre: mi?.title ?? "", desc: mi?.intro ?? "", fait, xp: 20, minutes: 5, mission: String(id) }; }
      if (type === "s") return { id: "s", type, titre: "Ton premier portefeuille", desc: "Gère des euros virtuels pendant une saison : choisis des ETF et des actions, et vois ce qui se passe.", fait, xp: 30, minutes: 10 };
      return { id: "r", type, titre: "Défier le rival IA", desc: "Affronte le rival IA sur deux saisons et compare vos résultats.", fait, xp: 0, minutes: 10 };
    });
    eps.push({ id: "c", type: "c", titre: "Coffre de l'unité", desc: "Finis tous les épisodes du monde, puis ouvre le coffre pour gagner +25 XP.", fait: !!j.fait["unit:" + m.id], xp: 25, minutes: 1 });
    const nd = eps.filter(e => e.fait && e.type !== "c").length;
    return { monde: m, numero: i + 1, episodes: eps, nd, nt: eps.length - 1, verrou: m.lv > ouvert };
  });
  // L'épisode en cours : le premier pas fait, en partant du cycle de la classe choisie.
  const depart = Math.min(j.depart ?? 0, ouvert);
  const ordre = [...Array(ouvert - depart + 1).keys()].map(i => depart + i).concat([...Array(depart).keys()]);
  let cur: { m: MondeParcours; e: Episode } | null = null;
  for (const c of ordre) {
    for (const w of mondes.filter(x => x.monde.lv === c)) {
      const e = w.episodes.find(x => !x.fait && (x.type !== "c" || w.nd >= w.nt));
      if (e) { cur = { m: w, e }; break; }
    }
    if (cur) break;
  }
  return { mondes, cur, ouvert };
}

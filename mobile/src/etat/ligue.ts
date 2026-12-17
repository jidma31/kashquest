// La Ligue et le chat entre amis, comme sur le site (lgSync, lgApply, lgPush, chatPost…).
// L'appli utilise la même base Supabase et les mêmes fonctions que le site, sans rien y changer.
import { getRandomBytes } from "expo-crypto";
import { KQ_ONLINE, LG_SIZE, LG_SOLO, AV_COLS, AV_ADJ, AV_ANIMALS, lgZones } from "@/contenu/ligue-site";
import { LG } from "@/contenu/dessins";
import { dayNum } from "./regles";

export type Profil = { id: string; tok: string; name: string; col: string; online: boolean; ask: boolean; consent?: string };
export type Resultat = { tier: number; nt: number; rank: number; n: number; xp: number; res: "up" | "down" | "top" | "stay" };
export type Ligue = { tier: number; cyc: number; cx: number; hist: { cyc: number; tier: number; rank: number; n: number; xp: number; res: Resultat["res"] }[]; last: Resultat | null };
export type Cercle = { code: string; name: string };
export type Ligne = { id: string; name: string; col: string; xp: number; me?: boolean; rank?: number };
export type Message = { id: number; pid: string; name: string; col: string; txt: string; at: string; reported?: boolean };

export const LIGUES = LG as { id: string; n: string; col: string[] }[];
export const cycleActuel = () => Math.floor(dayNum() / 4);
export const nouvelleLigue = (): Ligue => ({ tier: 0, cyc: cycleActuel(), cx: 0, hist: [], last: null });

const hex = (n: number) => Array.from(getRandomBytes(n)).map(x => x.toString(16).padStart(2, "0")).join("");
// L'identifiant du joueur (24 caractères) et son jeton secret (32), comme profId() sur le site.
export function profilComplet(p: Partial<Profil> | null | undefined): Profil {
  const q: Profil = { id: "", tok: "", name: "", col: AV_COLS[0], online: false, ask: false, ...(p || {}) };
  if (!/^[0-9a-f]{24}$/.test(q.id)) q.id = hex(12);
  if (!/^[0-9a-f]{32}$/.test(q.tok)) q.tok = hex(16);
  return q;
}
export const pseudoAuHasard = () => AV_ANIMALS[Math.floor(Math.random() * AV_ANIMALS.length)] + " " + AV_ADJ[Math.floor(Math.random() * AV_ADJ.length)];
export const enLigne = (p: Profil | null) => !!(p && p.online && p.name);
export const couleurSure = (c: string) => (/^#[0-9a-f]{6}$/i.test(c) ? c : "#6d4ae0");

// Temps restant avant la fin du cycle de 4 jours.
export function tempsRestant() {
  const n = new Date(), ms = (3 - (dayNum() % 4)) * 864e5 + (+new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - +n);
  const m = Math.floor(ms / 6e4), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${d} j ${h} h` : h > 0 ? `${h} h ${String(m % 60).padStart(2, "0")}` : `${m % 60} min`;
}

// Fin de cycle : montée, descente ou maintien (lgApply). Modifie L.
export function finirCycle(L: Ligue, rank: number, n: number, msg: string[]) {
  const z = lgZones(n);
  let res: Resultat["res"] = "stay", nt = L.tier;
  if (n >= 5) {
    if (rank <= z.up) { if (nt < LIGUES.length - 1) { res = "up"; nt++; } else res = "top"; }
    else if (z.down && rank > n - z.down && nt > 0) { res = "down"; nt--; }
  } else if (nt < LIGUES.length - 1 && L.cx >= LG_SOLO[nt]) { res = "up"; nt++; }
  L.hist = [{ cyc: L.cyc, tier: L.tier, rank, n, xp: L.cx, res }, ...L.hist].slice(0, 8);
  L.last = { tier: L.tier, nt, rank, n, xp: L.cx, res };
  if (res === "up") msg.push("Promotion ! Ligue §1|" + LIGUES[nt].n);
  else if (res === "down") msg.push("Relégation en Ligue §1|" + LIGUES[nt].n);
  L.tier = nt; L.cyc++; L.cx = 0;
}

// Le classement : les autres joueurs + toi, triés par XP (lgStandings).
export function classement(L: Ligue, p: Profil, lignes: Ligne[]): Ligne[] {
  const moi: Ligne = { id: p.id, name: p.name || "Toi", col: p.col, xp: L.cx, me: true };
  return lignes.filter(r => r.id !== p.id).map((r): Ligne => ({ ...r, xp: r.xp | 0, me: false })).concat([moi])
    .sort((a, b) => b.xp - a.xp || (a.me ? 1 : b.me ? -1 : 0)).map((r, k) => ({ ...r, rank: k + 1 }));
}
export { lgZones, LG_SIZE, LG_SOLO, AV_COLS };

// ---- Réseau : mêmes appels que le site ----
const entetes = () => {
  const h: Record<string, string> = { apikey: KQ_ONLINE.key, "Content-Type": "application/json" };
  if (/^eyJ/.test(KQ_ONLINE.key)) h.Authorization = "Bearer " + KQ_ONLINE.key;
  return h;
};
async function rpc(fn: string, corps: object) {
  const r = await fetch(`${KQ_ONLINE.url}/rest/v1/rpc/${fn}`, { method: "POST", headers: entetes(), body: JSON.stringify(corps) });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    throw new Error(String((j && (j as { message?: string }).message) || fn));
  }
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
export const envoyerXp = (p: Profil, L: Ligue) =>
  rpc("kq_lg_push", { p_id: p.id, p_tok: p.tok, p_cyc: L.cyc, p_tier: L.tier, p_name: p.name, p_col: p.col, p_xp: Math.max(0, Math.min(3000, Math.round(L.cx || 0))) });
export async function lireLigue(tier: number, cyc: number, limite = LG_SIZE): Promise<Ligne[]> {
  const r = await fetch(`${KQ_ONLINE.url}/rest/v1/kq_players?select=id,name,col,xp&tier=eq.${tier}&cyc=eq.${cyc}&order=xp.desc&limit=${limite}`, { headers: entetes() });
  if (!r.ok) throw new Error("get");
  return r.json();
}
export const lireMessages = async (code: string): Promise<Message[]> => ((await rpc("kq_chat_get", { p_code: code })) || []).slice().sort((a: Message, b: Message) => a.id - b.id);
export const posterMessage = (code: string, p: Profil, txt: string) => rpc("kq_chat_post2", { p_code: code, p_id: p.id, p_tok: p.tok, p_txt: txt });
export const signalerMessage = (code: string, id: number, p: Profil) =>
  rpc("kq_chat_report2", { p_code: code, p_id: id, p_rid: p.id, p_tok: p.tok }).catch(() => rpc("kq_chat_report", { p_code: code, p_id: id }));
export const effacerMesDonnees = (p: Profil) => rpc("kq_forget", { p_id: p.id, p_tok: p.tok });

// Code d'un cercle : 10 caractères sans lettres ambiguës (newCode).
export function nouveauCode(alphabet: string) {
  return Array.from(getRandomBytes(10)).map(x => alphabet[x % alphabet.length]).join("");
}

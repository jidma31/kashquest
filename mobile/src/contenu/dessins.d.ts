// Types pour dessins.js (le code de dessin recopié du site).
export type Peau = { id: string; n: string; c: string[]; sh: string; arm: string; armL: string; hp: string; hp2: string; how?: string; pass?: boolean };
export function kashyDraw(humeur: string, px: number, accessoire: string, peau: Peau, contour?: string, tenue?: string): string;
export function chestArt(etat: "locked" | "ready" | "open", px: number, anim?: boolean): string;
export const ACCS: Record<string, string>;
export const LG: { id: string; n: string; col: string[] }[];
export function cupSVG(tier: number, px: number, dim?: boolean): string;
export function rivalSVG(kind: "equilibre" | "audacieux", mood: "neutral" | "smug" | "lose", px: number): string;
export const V5_SUB: Record<string, string>;
export function wShield(couleur: string, numero: number, px: number, verrou?: boolean): string;

// Types pour ligue-site.js (règles de la ligue et du chat recopiées du site).
export const KQ_ONLINE: { url: string; key: string };
export const LG_SIZE: number;
export const LG_SOLO: number[];
export const AV_ANIMALS: string[];
export const AV_ADJ: string[];
export const AV_COLS: string[];
export const CHAT_Q: string[];
export const CODE_AL: string;
export function fmtCode(c: string): string;
export function normCode(x: string): string;
export function codeOK(c: string): boolean;
export function distressed(raw: string): boolean;
export function lgZones(n: number): { up: number; down: number };
export function lgSolo(tier: number, cx: number): boolean;
export function pseudoOK(raw: string): { ok: boolean; why?: string };
export function msgOK(raw: string): { ok: boolean; why?: string; t?: string };

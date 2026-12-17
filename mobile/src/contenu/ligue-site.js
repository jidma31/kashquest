// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.

/* eslint-disable */

export const KQ_ONLINE = { url:"https://wugdaruexzcinmfvcsxw.supabase.co", key:"sb_publishable_P3Wd21uWlYZefAdp-rBWuA_CEvqGXOI" };

export const LG_SIZE = 24;

export const LG_SOLO = [60, 80, 100, 130, 160];

export const AV_ANIMALS = ["Lion", "Panda", "Renard", "Tigre", "Koala", "Loup", "Aigle", "Dauphin", "Hibou", "Requin", "Lynx", "Cerf"];

export const AV_ADJ = ["Futé", "Rapide", "Zen", "Cool", "Malin", "Brave", "Agile", "Royal"];

export const AV_COLS = ["#ff6f91", "#6d4ae0", "#19c7ff", "#12b886", "#ffa94d", "#845ef7", "#f06595", "#20c997"];

export const BAD_SUB = ["merde", "putain", "salope", "connard", "connasse", "encule", "niquer", "nique ta", "batard", "pedophile", "pedo", "bougnoul", "negre", "youpin", "nazi", "hitler", "tarlouze", "tapette", "gouine", "branleur", "branler", "couille", "sexe", "porn", "fuck", "shit", "bitch", "asshole", "cunt", "nigg", "faggot", "whore", "slut", "bastard", "penis", "vagina", "pussy", "retard", "daech", "terroriste", "suicide", "ordure", "enfoire", "trouduc", "fiotte", "mongol", "cretin", "debile", "ntm", "fdp"];

export const BAD_TOK = ["con", "cons", "cul", "culs", "bite", "zob", "pute", "putes", "salop", "pd", "tg", "nique", "niques", "chier", "chiasse", "pisse", "sex", "dick", "cock", "ass", "rape", "isis"];

export const BAD_TOK_PSEUDO = ["kk", "nul"];

export const _nrm = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/0/g, "o").replace(/[1!|]/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5|\$/g, "s").replace(/7/g, "t").replace(/@/g, "a").replace(/(.)\1+/g, "$1");

export const CHAT_APPS = ["snap", "snapchat", "insta", "instagram", "whatsapp", "tiktok", "discord", "telegram", "facebook", "skype", "kik", "wechat", "signal", "youtube"];

export const DISTRESS = ["suicid", "veux mourir", "envie de mourir", "me tuer", "me foutre en l air", "envie d en finir", "veux en finir", "mettre fin a mes jours", "me pendre", "plus envie de vivre", "scarifi", "me faire du mal",
  "kill myself", "want to die", "end my life", "self harm", "hurt myself", "cut myself", "quiero morir", "matarme", "no quiero vivir", "quitarme la vida", "hacerme dano"].map(x => _nrm(x).replace(/[^a-z]+/g, " "));

export const distressed = raw => { const n = _nrm(String(raw || "")), s = " " + n.replace(/[^a-z]+/g, " ") + " ", sq = n.replace(/[^a-z]/g, ""); return DISTRESS.some(p => s.includes(p)) || /suicid|scarifi|matarme/.test(sq); };

export const CHAT_Q = ["Salut !", "Qui relève le défi du jour ?", "Bien joué !", "GG", "Revanche ?", "J'ai fini une mission !", "Qui me rattrape à la Ligue ?", "👏", "🔥", "💪"];

export const CODE_AL = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export const fmtCode = c => c.slice(0, 5) + "-" + c.slice(5);

export const normCode = x => String(x || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

export const codeOK = c => /^[A-HJ-NP-Z2-9]{10}$/.test(c);

export function lgZones(n){ return { up: n >= 5 ? Math.min(7, Math.max(1, Math.floor(n * .3))) : 0, down: n >= 10 ? Math.min(5, Math.floor(n * .2)) : 0 }; }

export function lgSolo(tier, cx){ return tier < LG.length - 1 && cx >= LG_SOLO[tier]; }

export function pseudoOK(raw){
  const n = String(raw == null ? "" : raw).trim();
  if (n.length < 3 || n.length > 16) return { ok:false, why:"Ton pseudo doit faire entre 3 et 16 caractères." };
  if (!/^[\p{L}\p{N} _.\-']+$/u.test(n)) return { ok:false, why:"Utilise seulement des lettres, chiffres, espaces, tirets ou points." };
  if ((n.match(/\p{L}/gu) || []).length < 2) return { ok:false, why:"Mets au moins 2 lettres dans ton pseudo." };
  if (/\d{4,}/.test(n.replace(/[ .\-]/g, "")) || /http|www|\.com|\.fr|@/i.test(n)) return { ok:false, why:"Pas de numéro, d'adresse ou de lien dans le pseudo." };
  const low = _nrm(n), sq = low.replace(/[^a-z]/g, ""), toks = low.split(/[^a-z]+/).filter(Boolean);
  const bs = BAD_SUB.map(_nrm).map(w => w.replace(/[^a-z]/g, "")), bt = BAD_TOK.map(_nrm);
  if (bs.some(w => sq.includes(w)) || toks.some(t => bt.includes(t) || BAD_TOK_PSEUDO.includes(t)) || bt.includes(sq) || BAD_TOK_PSEUDO.includes(sq)) return { ok:false, why:"Ce pseudo n'est pas accepté. Choisis-en un autre, sympa pour tout le monde !" };
  return { ok:true };
}

export function msgOK(raw){
  const t = String(raw == null ? "" : raw).trim().replace(/\s+/g, " ");
  if (!t) return { ok:false, why:"" };
  if (t.length > 140) return { ok:false, why:"Message trop long (140 caractères maximum)." };
  if (/[<>]/.test(t)) return { ok:false, why:"Ces caractères ne sont pas autorisés." };
  if (/@|https?:|www\.|\.(com|fr|net|org|io|gg)\b/i.test(t) || /(\d[\s.\-]*){6,}/.test(t)) return { ok:false, why:"Pas de lien, d'adresse, d'e-mail ou de numéro de téléphone dans le chat." };
  const low = _nrm(t), toks = low.split(/[^a-z]+/).filter(Boolean), runs = []; let cur = "";
  toks.forEach(x => { if (x.length === 1) cur += x; else { if (cur.length > 2) runs.push(_nrm(cur)); cur = ""; } }); if (cur.length > 2) runs.push(_nrm(cur));
  const bs = BAD_SUB.map(_nrm).map(w => w.replace(/[^a-z]/g, "")), bt = BAD_TOK.map(_nrm), apps = CHAT_APPS.map(_nrm);
  if (toks.concat(runs).some(x => bs.some(w => x.includes(w)) || bt.includes(x))) return { ok:false, why:"Message refusé : reste sympa et poli avec tes amis !" };
  if (toks.some(x => apps.includes(x))) return { ok:false, why:"Pas d'échange de comptes d'autres applis ici : reste sur Kash Quest." };
  return { ok:true, t:t };
}
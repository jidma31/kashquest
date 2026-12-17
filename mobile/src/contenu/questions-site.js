// Fichier fabriqué par scripts/extraire-contenu.mjs à partir de index.html. Ne pas modifier.

/* eslint-disable */

const DAILY = [
 {q:"Une entreprise « cotée en Bourse », ça veut dire que…", o:["elle ne vend que dans des magasins","ses actions peuvent être achetées et vendues sur un marché","elle appartient à l'État"], g:1, why:"Cotée = ses actions s'échangent sur un marché, tout le monde peut en acheter une part."},
 {q:"Tu mets toutes tes économies sur une seule action. Quel est le gros danger ?", o:["Si cette entreprise va mal, tu perds beaucoup","Tu paies plus d'impôts","Tu ne peux plus la revendre"], g:0, why:"Tout sur une seule entreprise, c'est tout miser sur un seul cheval. C'est pour ça qu'on diversifie."},
 {q:"Un dividende, c'est…", o:["une taxe sur les actionnaires","un type de prêt","une part des bénéfices versée aux actionnaires"], g:2, why:"Certaines entreprises reversent une partie de leurs bénéfices à leurs actionnaires : c'est le dividende."},
 {q:"Le cours d'une action monte surtout quand…", o:["il y a plus d'acheteurs que de vendeurs","l'entreprise change de logo","il y a plus de vendeurs que d'acheteurs"], g:0, why:"Comme aux enchères : si beaucoup de gens veulent acheter, le prix monte."},
 {q:"L'inflation, c'est…", o:["la baisse générale des prix","la hausse générale des prix : avec 10 € tu achètes moins qu'avant","un impôt sur l'épargne"], g:1, why:"Avec l'inflation, ton argent perd du pouvoir d'achat avec le temps."},
 {q:"Un ETF « Monde » contient…", o:["une seule entreprise","uniquement des obligations","des centaines ou des milliers d'entreprises de nombreux pays"], g:2, why:"Un ETF est un panier : en achetant une ligne, tu possèdes un petit bout de beaucoup d'entreprises."},
 {q:"Une action passe de 50 € à 40 €. Elle a baissé de…", o:["10 %","20 %","25 %"], g:1, why:"Elle a perdu 10 € sur 50 €, soit 10 / 50 = 20 %."},
 {q:"Une action passe de 40 € à 50 €. Elle a monté de…", o:["10 %","25 %","50 %"], g:1, why:"Elle a gagné 10 € sur 40 €, soit 10 / 40 = 25 %. Une baisse de 20 % demande donc une hausse de 25 % pour revenir au départ."},
 {q:"Les prix s'effondrent et tout le monde panique. Que fait un investisseur à long terme ?", o:["Il vend tout tout de suite","Il se rappelle son plan et évite de vendre sous le coup de la peur","Il emprunte pour acheter encore plus"], g:1, why:"Les émotions sont l'ennemi numéro 1 : beaucoup de pertes viennent de ventes faites dans la panique."},
 {q:"La volatilité, c'est…", o:["la mesure de la force avec laquelle un prix bouge","le nom d'une grande Bourse","le bénéfice d'une entreprise"], g:0, why:"Plus un prix monte et descend fort, plus il est volatil. Une action est en général plus volatile qu'une obligation."},
 {q:"Pourquoi diversifier ses placements ?", o:["Pour payer moins de frais","Pour être sûr de ne jamais perdre","Pour ne pas dépendre d'une seule entreprise ou d'un seul secteur"], g:2, why:"Diversifier ne supprime pas le risque, mais ça évite qu'un seul accident fasse tout s'effondrer."},
 {q:"Des frais de 1 % par an sur 30 ans, ça…", o:["ne change presque rien","peut réduire fortement ton capital final","est toujours gratuit pour les jeunes"], g:1, why:"Petits frais chaque année, mais cumulés sur 30 ans ils peuvent manger environ un quart du gain final."},
 {q:"Les intérêts composés, c'est quand…", o:["les intérêts déjà gagnés rapportent eux-mêmes des intérêts","la banque double ton argent","tu paies des intérêts sur deux prêts"], g:0, why:"C'est l'effet boule de neige : plus le temps passe, plus ça accélère. Le temps est ton meilleur allié."},
 {q:"Une obligation, c'est…", o:["un prêt que tu fais à une entreprise ou à un État","une part de propriété d'une entreprise","un type d'amende"], g:0, why:"Tu prêtes de l'argent, et on te le rend plus des intérêts à la fin."},
 {q:"Le CAC 40, c'est…", o:["une entreprise de 40 salariés","un indice qui regroupe 40 grandes entreprises françaises cotées","un impôt français"], g:1, why:"Un indice sert de thermomètre : il montre comment se porte un groupe d'entreprises."},
 {q:"Tout le monde parle d'une action qui a doublé cette semaine. Est-ce une bonne raison d'acheter ?", o:["Oui, il faut suivre la foule","Non : un prix qui a déjà monté ne suffit pas, il faut comprendre l'entreprise","Oui, ça va forcément continuer"], g:1, why:"Acheter par peur de rater le coup (le FOMO) est un piège classique. Comprendre avant d'acheter."},
 {q:"Ton argent dort 10 ans sous un matelas pendant que les prix augmentent. Son pouvoir d'achat…", o:["augmente","ne change pas","diminue"], g:2, why:"Le billet est le même, mais il permet d'acheter moins de choses : c'est l'effet de l'inflation."},
 {q:"En général, un placement qui peut rapporter beaucoup…", o:["peut aussi te faire perdre davantage","est sans risque","est toujours garanti par l'État"], g:0, why:"Risque et rendement vont ensemble : pas de gros gain possible sans risque de grosse perte."},
 {q:"Un marché « baissier », c'est…", o:["une période où les prix montent vite","une période où les prix baissent durablement","un marché fermé le week-end"], g:1, why:"Un marché baissier est une longue période de baisse. Ça arrive régulièrement et ça finit par passer."}
];

const fN = x => { x = Math.round(x * 100) / 100; const i = Math.trunc(Math.abs(x)), d = Math.abs(x) - i, sg = x < 0 ? "−" : ""; const si = String(i).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return sg + si + (d > 0.0001 ? "," + String(Math.round(d * 100)).padStart(2, "0").replace(/0$/, "") : ""); };

const pc = x => fN(x) + " %";

const eu = x => fN(x) + " €";

const TPL = {
 1: [
  (r, s) => { const [p0, x] = pickP([[50, 20], [40, 25], [80, 25], [60, 50], [200, 10], [120, 25], [250, 20]], r, s), p1 = p0 * (1 + x / 100), df = p1 - p0;
    return mk3(r, x, [Math.round(df / p1 * 100), df, x + 10], pc, `Une action passe de ${fN(p0)} € à ${fN(p1)} €. De combien a-t-elle monté ?`, `Elle a gagné ${fN(df)} € sur ${fN(p0)} € de départ, soit ${fN(df)} ÷ ${fN(p0)} = ${fN(x)} %.`); },
  (r, s) => { const [d, n] = pickP([[2, 10], [3, 20], [5, 12], [4, 25], [6, 15], [8, 30], [7, 40]], r, s);
    return mk3(r, d * n, [d + n, d * n * 2, d * n + d], eu, `Une action verse ${fN(d)} € de dividende par an. Tu en possèdes ${fN(n)}. Combien reçois-tu par an ?`, `${fN(n)} actions × ${fN(d)} € = ${fN(d * n)} €.`); }
 ],
 2: [
  (r, s) => { const [C, t] = pickP([[1000, 10], [1000, 20], [500, 20], [2000, 10], [2000, 5], [400, 25], [800, 25]], r, s), v1 = C * (1 + t / 100), v2 = v1 * (1 + t / 100);
    return mk3(r, v2, [C * (1 + 2 * t / 100), v1, v2 + C / 10], eu, `Tu places ${fN(C)} € à ${fN(t)} % par an pendant 2 ans, avec intérêts composés. Combien auras-tu ?`, `Après 1 an : ${fN(C)} € × (1 + ${fN(t)} %) = ${fN(v1)} €. Après 2 ans : ${fN(v1)} € × (1 + ${fN(t)} %) = ${fN(v2)} €, car les intérêts de la première année rapportent eux aussi.`); },
  (r, s) => { const [x, y] = pickP([[20, 25], [50, 100], [75, 300], [80, 400]], r, s), v = 100 - x;
    return mk3(r, y, [x, Math.round(x * 1.5), y + 25], pc, `Une action perd ${fN(x)} %. De combien doit-elle remonter pour revenir à son prix de départ ?`, `Avec un prix de départ de 100, une baisse de ${fN(x)} % amène à ${fN(v)}. Pour remonter à 100, il faut gagner ${fN(x)} sur ${fN(v)}, soit ${fN(y)} %.`); }
 ],
 3: [
  (r, s) => { const [p, d] = pickP([[50, 2], [100, 3], [25, 1], [40, 2], [200, 10], [50, 5], [200, 6]], r, s), y = d / p * 100;
    return mk3(r, y, [d, Math.round(p / d), y * 2], pc, `Une action coûte ${fN(p)} € et verse ${fN(d)} € de dividende par an. Quel est son rendement du dividende ?`, `Rendement du dividende = dividende ÷ prix = ${fN(d)} ÷ ${fN(p)} = ${fN(y)} %.`); },
  (r, s) => { const [e, m] = pickP([[2, 10], [5, 10], [4, 15], [10, 20], [5, 25], [8, 15], [3, 20]], r, s), p = e * m;
    return mk3(r, m, [p - e, p + e, Math.round(m / 2)], fN, `Une entreprise gagne ${fN(e)} € de bénéfice par action et l'action vaut ${fN(p)} €. Quel est son PER ?`, `PER = prix ÷ bénéfice par action = ${fN(p)} ÷ ${fN(e)} = ${fN(m)}. Il dit combien d'années de bénéfices tu paies pour l'action.`); }
 ],
 4: [
  (r, s) => { const [w, a, b] = pickP([[50, 10, 2], [60, 10, 5], [70, 8, 3], [80, 10, 4], [60, 12, 4], [75, 8, 4]], r, s), u = 100 - w, x = w * a / 100, z = u * b / 100;
    return mk3(r, x + z, [(a + b) / 2, a, x + z + 1], pc, `Ton portefeuille contient ${fN(w)} % d'actions qui rapportent ${fN(a)} % par an et ${fN(u)} % d'obligations qui rapportent ${fN(b)} % par an. Quel est son rendement ?`, `Actions : ${fN(w)} % de ${fN(a)} % = ${fN(x)} %. Obligations : ${fN(u)} % de ${fN(b)} % = ${fN(z)} %. Total : ${fN(x + z)} %.`); },
  (r, s) => { const [c0, c2, t] = pickP([[1000, 1210, 10], [1000, 1440, 20], [2000, 2420, 10], [500, 720, 20], [1000, 1690, 30]], r, s), g = (c2 - c0) / c0 * 100;
    return mk3(r, t, [g, g / 2, t + 5], pc, `Ton capital passe de ${fN(c0)} € à ${fN(c2)} € en 2 ans. Quel est ton rendement annuel moyen (composé) ?`, `Chaque année, le capital est multiplié par 1 + ${fN(t)} %. Deux fois de suite : ${fN(c0)} € × (1 + ${fN(t)} %)² = ${fN(c2)} €.`); }
 ],
 5: [
  (r, s) => { const x = pickP([10, 20, 30, 40, 50], r, s), rest = 100 - x, fin = rest * (100 + x) / 100, dr = 100 - fin, f = k => `en ${k} de ${fN(dr)} %`;
    const o = mk3(r, 0, [1, 2], () => "", `Un fonds perd ${fN(x)} %, puis gagne ${fN(x)} %. Par rapport à son prix de départ, il est…`, `Après la baisse de ${fN(x)} %, il reste ${fN(rest)} % de la valeur. Puis il gagne ${fN(x)} % sur ce reste : ${fN(rest)} % × (1 + ${fN(x)} %) = ${fN(fin)} % du départ, soit une baisse de ${fN(dr)} %.`);
    const opts = [f("baisse"), "revenu au même niveau", f("hausse")], idx = [0, 1, 2];
    for (let i = 2; i > 0; i--){ const j = Math.floor(r() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return { q:o.q, why:o.why, o:idx.map(i => opts[i]), g:idx.indexOf(0) }; },
  (r, s) => { const t = pickP([6, 8, 9, 12, 4, 3], r, s), y = 72 / t;
    return mk3(r, y, [Math.round(100 / t), Math.round(144 / t), 72 - t], v => fN(v) + " ans", `Avec un rendement de ${fN(t)} % par an, en combien d'années ton capital double-t-il environ (règle de 72) ?`, `Règle de 72 : nombre d'années ≈ 72 ÷ taux = ${fN(72)} ÷ ${fN(t)} = ${fN(y)} ans.`); }
 ],
 6: [
  (r, s) => { const [sg, k, rf] = pickP([[10, 1, 2], [8, 2, 2], [10, 2, 4], [6, 2, 2], [12, 1, 4], [5, 2, 3]], r, s), R = rf + k * sg;
    return mk3(r, k, [R / sg, k + 1, k / 2], fN, `Un portefeuille rapporte ${fN(R)} % par an, avec une volatilité de ${fN(sg)} %. Le taux sans risque est de ${fN(rf)} %. Quel est son ratio de Sharpe ?`, `Sharpe = (rendement − taux sans risque) ÷ volatilité = (${fN(R)} − ${fN(rf)}) ÷ ${fN(sg)} = ${fN(k)}. Plus il est élevé, mieux le risque est payé.`); },
  (r, s) => { const [pv, t, v] = pickP([[1000, 10, 100], [1000, 20, 200], [2000, 10, 200], [500, 20, 100], [1000, 25, 150], [2000, 20, 300]], r, s), cf = pv * (1 + t / 100), I = pv - v;
    return mk3(r, v, [cf - I, pv, v * 2], eu, `Un projet coûte ${fN(I)} € aujourd'hui et rapportera ${fN(cf)} € dans 1 an. Avec un taux d'actualisation de ${fN(t)} %, quelle est la VAN (valeur actuelle nette) ?`, `On ramène l'argent futur à aujourd'hui : ${fN(cf)} € ÷ (1 + ${fN(t)} %) = ${fN(pv)} €. VAN = ${fN(pv)} € − ${fN(I)} € = ${fN(v)} €.`); }
 ]
};

function rngS(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function pickP(arr, rng, sub){ const k = Math.max(2, Math.min(arr.length, Math.ceil(arr.length * (sub % 10 + 3) / 12))); return arr[Math.floor(rng() * k)]; }

function mk3(rng, cor, wr, fmt, q, why){
  const w = []; wr.forEach(x => { if (x !== cor && w.indexOf(x) < 0) w.push(x); });
  let e = 1; while (w.length < 2){ const c = cor + (e % 2 ? e : -e) * Math.max(1, Math.round(Math.abs(cor) * 0.1)); if (c !== cor && w.indexOf(c) < 0) w.push(c); e++; }
  const o = [cor, w[0], w[1]].map(fmt), idx = [0, 1, 2];
  for (let i = 2; i > 0; i--){ const j = Math.floor(rng() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  return { q:q, why:why, o:idx.map(i => o[i]), g:idx.indexOf(0) };
}

export function qOf(t, sub, seed, slot){
  const r = rngS(seed * 2654435761 + slot * 97 + t);
  if (t === 0){
    const k = Math.min(DAILY.length, 8 + sub * 2), q = DAILY[(Math.floor(r() * 1000) + slot * 5) % k], rot = Math.floor(r() * 3);
    return { q:q.q, why:q.why, o:q.o.map((_, i) => q.o[(i + rot) % 3]), g:(q.g - rot + 3) % 3 };
  }
  const L = TPL[t]; return L[(slot + Math.floor(seed / 3)) % L.length](r, sub);
}
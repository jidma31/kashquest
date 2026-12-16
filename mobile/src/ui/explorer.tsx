// Les rubriques d'Apprendre en plus des leçons : Dictionnaire (LEX), Actions & ETF (INSTR), Actus (ARTICLES),
// et le calculateur d'intérêts composés de la leçon 5 (calcHTML sur le site).
import { useMemo, useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import ARTICLES from "@/contenu/articles.json";
import CATS from "@/contenu/categories-dico.json";
import DICO from "@/contenu/dico.json";
import FICHES from "@/contenu/fiches.json";
import { useJoueur } from "@/etat/joueur";
import { traduireAvecTitre, typo } from "@/etat/langue";
import { KashyDessin } from "./dessin";
import { IcOk } from "./icones";
import { C, Carte, F, Petit, Texte, Titre, useT } from "./kit";

type Mot = { id: string; t: string; c: string; d: string };
const MOTS = DICO as Mot[];
const MOT = Object.fromEntries(MOTS.map(m => [m.id, m]));
const simple = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// En-tête de page avec Kashy en tenue, comme .kpage sur le site.
function EnTetePage({ titre, sous, tenue }: { titre: string; sous: string; tenue: string }) {
  return (
    <View style={st.kpage}>
      <View style={{ flex: 1, gap: 6 }}>
        <Titre>{titre}</Titre>
        <Petit style={{ fontFamily: F.corps, fontSize: 14, lineHeight: 20 }}>{sous}</Petit>
      </View>
      <KashyDessin taille={84} tenue={tenue} />
    </View>
  );
}

function Puces<T extends string>({ choix, actuel, changer }: { choix: T[]; actuel: T; changer: (x: T) => void }) {
  const t = useT();
  return (
    <View style={st.puces}>
      {choix.map(c => (
        <Pressable key={c} onPress={() => changer(c)} accessibilityRole="button" accessibilityState={{ selected: actuel === c }} style={[st.puce, actuel === c && st.puceOn]}>
          <Text style={[st.puceTx, actuel === c && { color: C.or2 }]}>{t(c)}</Text>
        </Pressable>
      ))}
    </View>
  );
}

// Les « mots à connaître » sous une fiche ou un article (termList).
function MotsAConnaitre({ ids }: { ids: string[] }) {
  const t = useT();
  const liste = ids.map(id => MOT[id]).filter(Boolean);
  if (!liste.length) return null;
  return (
    <View style={st.encadre}>
      <Text style={st.encadreT}>{t("Mots à connaître")}</Text>
      {liste.map(m => (
        <View key={m.id} style={{ gap: 2 }}>
          <Text style={st.motT}>{t(m.t)}</Text>
          <Text style={st.motD}>{t(m.d)}</Text>
        </View>
      ))}
    </View>
  );
}

// Une carte qui s'ouvre et se ferme, comme .card.les sur le site.
function Depliable({ ouvert, basculer, pastille, titre, sous, lu, children }: { ouvert: boolean; basculer: () => void; pastille: ReactNode; titre: string; sous: string; lu: boolean; children: ReactNode }) {
  return (
    <View style={[st.dep, lu && { borderColor: C.or }]}>
      <Pressable onPress={basculer} accessibilityRole="button" accessibilityState={{ expanded: ouvert }} style={st.depHaut}>
        <View style={[st.pastille, lu && { backgroundColor: C.or }]}>{lu ? <IcOk couleur={C.encre} taille={16} /> : pastille}</View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={st.depT}>{titre}</Text>
          <Text style={st.depS}>{sous}</Text>
        </View>
        <Text style={st.plus}>{ouvert ? "−" : "+"}</Text>
      </Pressable>
      {ouvert ? <View style={st.depCorps}>{children}</View> : null}
    </View>
  );
}

// ---- Dictionnaire ----
export function Dictionnaire() {
  const t = useT();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("Tous");
  const liste = useMemo(() => {
    const r = simple(q.trim());
    return MOTS.filter(m => (cat === "Tous" || m.c === cat) && (!r || simple(t(m.t)).includes(r) || simple(t(m.d)).includes(r)))
      .sort((a, b) => t(a.t).localeCompare(t(b.t), "fr"));
  }, [q, cat, t]);
  return (
    <>
      <EnTetePage titre={t("Lexique de la finance")} sous={t("§1 mots expliqués simplement.", MOTS.length)} tenue="professor" />
      <TextInput value={q} onChangeText={setQ} placeholder={t("Rechercher un mot…")} placeholderTextColor={C.doux} accessibilityLabel={t("Rechercher un mot")} style={st.champ} autoCorrect={false} />
      <Puces choix={CATS as string[]} actuel={cat} changer={setCat} />
      <Carte style={{ gap: 14 }}>
        {liste.length ? liste.map(m => (
          <View key={m.id} style={{ gap: 3 }}>
            <Text style={st.cat}>{t(m.c)}</Text>
            <Text style={st.motT}>{t(m.t)}</Text>
            <Text style={st.motD}>{t(m.d)}</Text>
          </View>
        )) : <Texte style={{ color: C.doux }}>{t("Aucun mot trouvé.")}</Texte>}
      </Carte>
    </>
  );
}

// ---- Actions & ETF ----
type Fiche = { id: string; type: "etf" | "action"; name: string; sub: string; one: string; how: string; risks: string; q: string; terms: string[] };
export function Fiches() {
  const { j, gagner, compter } = useJoueur();
  const t = useT();
  const [filtre, setFiltre] = useState<"Tous" | "ETF" | "Actions">("Tous");
  const [ouvert, setOuvert] = useState<string | null>(null);
  const liste = (FICHES as Fiche[]).filter(x => filtre === "Tous" || (filtre === "ETF" ? x.type === "etf" : x.type === "action"));
  const basculer = (id: string) => {
    if (ouvert === id) return setOuvert(null);
    setOuvert(id); compter("reads"); gagner("fiche:" + id, 5);
  };
  return (
    <>
      <EnTetePage titre={t("Fiches ETF et entreprises")} sous={t("Comprends ce que tu achètes avant de jouer dans le simulateur.")} tenue="trader" />
      <Puces choix={["Tous", "ETF", "Actions"]} actuel={filtre} changer={setFiltre} />
      {liste.map(x => (
        <Depliable key={x.id} ouvert={ouvert === x.id} basculer={() => basculer(x.id)} lu={!!j.fait["fiche:" + x.id]}
          pastille={<Text style={st.pastilleTx}>{x.type === "etf" ? "ETF" : x.name.charAt(0)}</Text>} titre={t(x.name)} sous={t(x.sub)}>
          {([["En une phrase.", x.one], [x.type === "etf" ? "Que contient-il ?" : "Comment elle gagne de l'argent.", x.how], ["Les risques.", x.risks], ["Ta question.", x.q]] as const).map(([titre, texte], i) => {
            // Sur le site, la question est en italique à part : elle se traduit seule.
            const [a, b] = i === 3 ? [t(titre), t(texte)] : traduireAvecTitre(titre, texte, j.langue);
            return <Texte key={titre}><Text style={st.gras}>{typo(a)} </Text><Text style={i === 3 ? { fontStyle: "italic" } : undefined}>{typo(b)}</Text></Texte>;
          })}
          <MotsAConnaitre ids={x.terms} />
        </Depliable>
      ))}
      <Petit>{t("Contenu pédagogique général, sans conseil en investissement. Les descriptions sont volontairement simplifiées.")}</Petit>
    </>
  );
}

// ---- Actus ----
type Article = { t: string; tag: string; terms: string[]; p: string[] };
export function Journal() {
  const { j, gagner, compter } = useJoueur();
  const t = useT();
  const [ouvert, setOuvert] = useState<number | null>(null);
  const basculer = (k: number) => {
    if (ouvert === k) return setOuvert(null);
    setOuvert(k); compter("reads"); gagner("art:" + k, 5);
  };
  return (
    <>
      <EnTetePage titre={t("Le journal de l'ado investisseur")} sous={t("Des articles courts, expliqués simplement avec les mots du dictionnaire.")} tenue="reporter" />
      {(ARTICLES as Article[]).map((a, k) => {
        const lu = !!j.fait["art:" + k];
        return (
          <Depliable key={k} ouvert={ouvert === k} basculer={() => basculer(k)} lu={lu}
            pastille={<Text style={st.pastilleTx}>{k + 1}</Text>} titre={t(a.t)} sous={t(`${a.tag}${lu ? " · lu" : " · +5 XP"}`)}>
            {a.p.map((p, i) => <Texte key={i}>{t(p)}</Texte>)}
            <MotsAConnaitre ids={a.terms} />
          </Depliable>
        );
      })}
      <Petit>{t("Contenu pédagogique général, sans conseil en investissement.")}</Petit>
    </>
  );
}

// ---- Calculateur d'intérêts composés (leçon 5) ----
// Même formule que calcResult sur le site : versements mensuels, taux annuel converti en taux mensuel.
export function calculer(p: number, m: number, r: number, n: number) {
  const g = Math.pow(1 + r / 100, n), i = Math.pow(1 + r / 100, 1 / 12) - 1;
  const fv = p * g + (i > 0 ? (m * (g - 1)) / i : m * 12 * n), verse = p + m * 12 * n;
  return { fv, verse, gain: fv - verse };
}
const euros = (x: number) => Math.round(x).toLocaleString("fr-FR").replace(/\s/g, "\u00a0") + "\u00a0€";

function Reglage({ nom, valeur, unite, min, max, pas, changer }: { nom: string; valeur: number; unite: string; min: number; max: number; pas: number; changer: (v: number) => void }) {
  const t = useT();
  const B = ({ signe, v }: { signe: string; v: number }) => (
    <Pressable onPress={() => changer(Math.max(min, Math.min(max, v)))} disabled={v < min || v > max} accessibilityRole="button"
      accessibilityLabel={`${t(nom)} ${signe === "+" ? "+" : "−"}${pas}`} style={[st.pas, (v < min || v > max) && { opacity: 0.4 }]}>
      <Text style={st.pasTx}>{signe}</Text>
    </Pressable>
  );
  return (
    <View style={st.reglage} accessible={false}>
      <Text style={[st.motD, { flex: 1 }]}>{t(nom)}</Text>
      <B signe="−" v={valeur - pas} />
      <Text style={st.valeur} accessibilityLiveRegion="polite">{valeur} {unite}</Text>
      <B signe="+" v={valeur + pas} />
    </View>
  );
}

export function Calculateur() {
  const t = useT();
  const [c, setC] = useState({ p: 100, m: 20, r: 5, n: 10 });
  const r = calculer(c.p, c.m, c.r, c.n);
  const maj = (k: keyof typeof c) => (v: number) => setC({ ...c, [k]: v });
  return (
    <View style={st.encadre}>
      <Reglage nom="Mise de départ" valeur={c.p} unite="€" min={0} max={2000} pas={50} changer={maj("p")} />
      <Reglage nom="Versement par mois" valeur={c.m} unite="€" min={0} max={300} pas={10} changer={maj("m")} />
      <Reglage nom="Rendement annuel supposé" valeur={c.r} unite="%" min={0} max={10} pas={1} changer={maj("r")} />
      <Reglage nom="Durée" valeur={c.n} unite={t("ans")} min={1} max={40} pas={1} changer={maj("n")} />
      <View style={{ gap: 6, marginTop: 4 }}>
        {[["Total versé", r.verse, C.encre], ["Gains cumulés", r.gain, C.okTexte], ["Valeur finale", r.fv, C.encre]].map(([nom, v, coul]) => (
          <View key={nom as string} style={st.ligne}>
            <Text style={st.motD}>{t(nom as string)}</Text>
            <Text style={[st.motT, { color: coul as string }]}>{euros(v as number)}</Text>
          </View>
        ))}
      </View>
      <Petit>{t("Hypothèse théorique à rendement constant : la réalité fluctue et peut être négative, sans garantie.")}</Petit>
    </View>
  );
}

const st = StyleSheet.create({
  kpage: { flexDirection: "row", alignItems: "center", gap: 10 },
  puces: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  puce: { borderRadius: 999, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 12, paddingVertical: 7, minHeight: 36, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.gras, fontSize: 13, color: C.encre },
  champ: { borderWidth: 1.5, borderColor: C.ligne, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: F.corps, fontSize: 15, color: C.encre, backgroundColor: C.carte, minHeight: 48 },
  cat: { fontFamily: F.noir, fontSize: 11, color: C.orTexte, textTransform: "uppercase", letterSpacing: 0.4 },
  motT: { fontFamily: F.noir, fontSize: 15, color: C.encre },
  motD: { fontFamily: F.corps, fontSize: 14, lineHeight: 20, color: C.doux },
  encadre: { gap: 10, backgroundColor: C.pale, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: C.ligne },
  encadreT: { fontFamily: F.noir, fontSize: 14, color: C.encre },
  dep: { backgroundColor: C.carte, borderRadius: 16, borderWidth: 1.5, borderColor: C.ligne, overflow: "hidden" },
  depHaut: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, minHeight: 64 },
  depCorps: { gap: 10, paddingHorizontal: 14, paddingBottom: 16 },
  depT: { fontFamily: F.noir, fontSize: 15.5, color: C.encre },
  depS: { fontFamily: F.demi, fontSize: 12.5, color: C.doux },
  pastille: { width: 40, height: 40, borderRadius: 12, backgroundColor: C.pale, borderWidth: 1, borderColor: C.ligne, alignItems: "center", justifyContent: "center" },
  pastilleTx: { fontFamily: F.noir, fontSize: 13, color: C.bleu },
  plus: { fontFamily: F.noir, fontSize: 22, color: C.bleu, width: 22, textAlign: "center" },
  gras: { fontFamily: F.noir, color: C.encre },
  reglage: { flexDirection: "row", alignItems: "center", gap: 8 },
  pas: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: C.encre, backgroundColor: C.carte, alignItems: "center", justifyContent: "center" },
  pasTx: { fontFamily: F.noir, fontSize: 20, color: C.encre, lineHeight: 22 },
  valeur: { fontFamily: F.noir, fontSize: 15, color: C.encre, minWidth: 64, textAlign: "center" },
  ligne: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});

// Moi, comme sur le site : deux onglets, Récompenses (le rang) et Réglages.
import { useState } from "react";
import { Alert, Platform, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { CYCLES, LECONS, VIDEO_DE_LECON, niveau } from "@/contenu";
import { leconsReussies, serie, useJoueur, type Langue } from "@/etat/joueur";
import { Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Kashy, Petit, Section, Texte, Titre, useT } from "@/ui/kit";

const LANGUES: [Langue, string, string][] = [["fr", "🇫🇷", "Français"], ["en", "🇬🇧", "English"], ["es", "🇪🇸", "Español"]];

export default function Moi() {
  const { j, changer, remettreAZero } = useJoueur();
  const t = useT();
  const [vue, setVue] = useState<"rang" | "reglages">("rang");
  const nv = niveau(j.xp);
  const part = nv.suivant ? (j.xp - nv.debut) / (nv.suivant - nv.debut) : 1;
  const vues = Object.keys(j.fait).filter(c => c.startsWith("vid:")).length;

  const zero = () => {
    if (Platform.OS === "web") { if (globalThis.confirm?.(t("Tout effacer ?"))) remettreAZero(); return; }
    Alert.alert(t("Tout effacer ?"), t("Ta progression sera perdue."), [{ text: t("Annuler"), style: "cancel" }, { text: t("Effacer"), style: "destructive", onPress: remettreAZero }]);
  };

  const Choix = ({ on, onPress, children }: { on: boolean; onPress: () => void; children: React.ReactNode }) => (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress} style={[st.choix, on && st.choixOn]}>{children}</Pressable>
  );

  return (
    <Ecran>
      <View accessibilityRole="tablist" style={{ flexDirection: "row", gap: 8 }}>
        {([["rang", "Récompenses"], ["reglages", "Réglages"]] as const).map(([k, nom]) => (
          <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: vue === k }} onPress={() => setVue(k)} style={[st.puce, vue === k && st.puceOn]}>
            <Text style={[st.puceTx, vue === k && { color: C.or2 }]}>{t(nom)}</Text>
          </Pressable>
        ))}
      </View>

      {vue === "rang" ? (
        <>
          <CarteNuit style={{ gap: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Kashy humeur="champion" taille={90} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={st.tonRang}>{t("Ton rang")}</Text>
                <Text style={st.rang}>{t("Niveau §1", nv.n)} · {t(nv.rang)}</Text>
                <Barre part={part} couleur={C.or} fond="rgba(255,255,255,0.15)" h={6} />
                {nv.suivant ? <Text style={st.encore}>{t("Encore §1 XP pour le niveau §2", nv.suivant - j.xp, nv.n + 1)}</Text> : null}
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              {[[`${leconsReussies(j)}/${LECONS.length}`, "Leçons"], [`${vues}/${new Set(Object.values(VIDEO_DE_LECON)).size}`, "Vidéos"], [String(j.xp), "XP"], [`${serie(j)} j`, "Série"]].map(([n, l]) => (
                <View key={l} style={st.tuile}><Text style={st.tuileN}>{n}</Text><Text style={st.tuileL}>{t(l)}</Text></View>
              ))}
            </View>
          </CarteNuit>
          <Petit style={{ textAlign: "center" }}>{t("Quêtes, coffres et succès arrivent bientôt dans l'appli.")}</Petit>
        </>
      ) : (
        <>
          <Titre>{t("Réglages")}</Titre>
          <Carte>
            <Section titre={t("Langue")} />
            <View style={st.grille}>
              {LANGUES.map(([code, drapeau, nom]) => (
                <Choix key={code} on={j.langue === code} onPress={() => changer({ langue: code })}>
                  <Text style={st.choixTx}>{drapeau}  {nom}</Text>
                </Choix>
              ))}
            </View>
          </Carte>
          <Carte>
            <Section titre={t("Ma classe")} />
            <View style={st.grille}>
              {CYCLES.map((c, i) => (
                <Choix key={c.n} on={j.depart === i} onPress={() => changer({ depart: i })}>
                  <Text style={st.choixTx}>{t(c.who)}</Text>
                </Choix>
              ))}
            </View>
          </Carte>
          <Carte>
            <Section titre={t("Mode démo")} />
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Texte style={{ flex: 1, color: C.doux, fontSize: 15 }}>{t("Ouvre tous les cycles pour tout essayer.")}</Texte>
              <Switch value={j.toutOuvert} onValueChange={v => changer({ toutOuvert: v })} trackColor={{ true: C.or, false: C.ligne }} thumbColor="#fff" accessibilityLabel={t("Mode démo")} />
            </View>
          </Carte>
          <Bouton type="lien" titre={t("Remettre à zéro")} onPress={zero} />
          <Petit style={{ textAlign: "center" }}>Kash Quest · {t("créé par Kamil")} · kashquest.fr</Petit>
        </>
      )}
    </Ecran>
  );
}

const st = StyleSheet.create({
  puce: { borderRadius: 10, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 14, paddingVertical: 9, minHeight: 40, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.noir, fontSize: 14, color: C.encre },
  tonRang: { fontFamily: F.gras, fontSize: 13, color: C.or2 },
  rang: { fontFamily: F.noir, fontSize: 19, color: "#fff" },
  encore: { fontFamily: F.corps, fontSize: 13, color: C.surNuit },
  tuile: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.06)", borderWidth: 1, borderColor: "rgba(255,255,255,0.12)" },
  tuileN: { fontFamily: F.noir, fontSize: 17, color: "#fff" },
  tuileL: { fontFamily: F.demi, fontSize: 11.5, color: C.surNuit },
  grille: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  choix: { flexGrow: 1, flexBasis: "45%", minHeight: 54, borderRadius: 12, borderWidth: 1.5, borderColor: C.encre, backgroundColor: C.carte, paddingHorizontal: 14, justifyContent: "center", borderBottomWidth: 3 },
  choixOn: { borderColor: C.or, borderWidth: 2.5, borderBottomWidth: 4 },
  choixTx: { fontFamily: F.gras, fontSize: 15.5, color: C.encre },
});

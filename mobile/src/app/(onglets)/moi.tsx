// Moi : profil, langue, classe, Mode démo et remise à zéro.
import { Alert, Platform, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { CYCLES, LECONS, niveau } from "@/contenu";
import { leconsReussies, serie, useJoueur, type Langue } from "@/etat/joueur";
import { Bouton, C, Carte, Ecran, F, Kashy, Petit, Texte, Titre, useT } from "@/ui/kit";

const LANGUES: [Langue, string][] = [["fr", "Français"], ["en", "English"], ["es", "Español"]];

export default function Moi() {
  const { j, changer, remettreAZero } = useJoueur();
  const t = useT();
  const nv = niveau(j.xp);

  const zero = () => {
    const ok = () => remettreAZero();
    if (Platform.OS === "web") { if (globalThis.confirm?.(t("Tout effacer ?"))) ok(); return; }
    Alert.alert(t("Tout effacer ?"), t("Ta progression sera perdue."), [{ text: t("Annuler"), style: "cancel" }, { text: t("Effacer"), style: "destructive", onPress: ok }]);
  };

  return (
    <Ecran>
      <View style={{ alignItems: "center", gap: 4 }}>
        <Kashy humeur="happy" taille={120} />
        <Titre>{t("Niveau §1", nv.n)}</Titre>
        <Text style={{ fontFamily: F.gras, color: nv.couleur, fontSize: 16 }}>{t(nv.rang)}</Text>
      </View>

      <View style={st.stats}>
        <Carte style={st.stat}><Text style={st.statN}>{j.xp}</Text><Petit>XP</Petit></Carte>
        <Carte style={st.stat}><Text style={st.statN}>{leconsReussies(j)}/{LECONS.length}</Text><Petit>{t("leçons")}</Petit></Carte>
        <Carte style={st.stat}><Text style={st.statN}>{serie(j)}</Text><Petit>{t("jours de suite")}</Petit></Carte>
      </View>

      <Carte>
        <Texte style={{ fontFamily: F.gras }}>{t("Langue")}</Texte>
        <View style={st.ligne}>
          {LANGUES.map(([code, nom]) => (
            <Pressable key={code} accessibilityRole="button" accessibilityState={{ selected: j.langue === code }} onPress={() => changer({ langue: code })} style={[st.choix, j.langue === code && st.choixOn]}>
              <Text style={[st.choixTxt, j.langue === code && { color: C.encre }]}>{nom}</Text>
            </Pressable>
          ))}
        </View>
      </Carte>

      <Carte>
        <Texte style={{ fontFamily: F.gras }}>{t("Ma classe")}</Texte>
        {CYCLES.map((c, i) => (
          <Pressable key={c.n} accessibilityRole="button" accessibilityState={{ selected: j.depart === i }} onPress={() => changer({ depart: i })} style={[st.choixLong, j.depart === i && st.choixOn]}>
            <Text style={[st.choixTxt, j.depart === i && { color: C.encre }]}>{t(c.who)}</Text>
          </Pressable>
        ))}
      </Carte>

      <Carte>
        <View style={st.ligneEntre}>
          <View style={{ flex: 1 }}>
            <Texte style={{ fontFamily: F.gras }}>{t("Mode démo")}</Texte>
            <Petit>{t("Ouvre tous les cycles pour tout essayer.")}</Petit>
          </View>
          <Switch value={j.toutOuvert} onValueChange={v => changer({ toutOuvert: v })} trackColor={{ true: C.or }} accessibilityLabel={t("Mode démo")} />
        </View>
      </Carte>

      <Bouton type="simple" titre={t("Remettre à zéro")} onPress={zero} />
      <Petit style={{ textAlign: "center" }}>Kash Quest · {t("créé par Kamil")} · kashquest.fr</Petit>
    </Ecran>
  );
}

const st = StyleSheet.create({
  stats: { flexDirection: "row", gap: 10 },
  stat: { flex: 1, alignItems: "center", padding: 12 },
  statN: { fontFamily: F.noir, color: C.texte, fontSize: 22 },
  ligne: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  ligneEntre: { flexDirection: "row", gap: 12, alignItems: "center" },
  choix: { borderRadius: 999, borderWidth: 1, borderColor: C.bord, paddingHorizontal: 16, paddingVertical: 10, minHeight: 44, justifyContent: "center" },
  choixLong: { borderRadius: 14, borderWidth: 1, borderColor: C.bord, paddingHorizontal: 14, paddingVertical: 12, minHeight: 44 },
  choixOn: { backgroundColor: C.or, borderColor: C.or },
  choixTxt: { fontFamily: F.gras, color: C.texte, fontSize: 14 },
});

// Premier lancement : le joueur choisit sa classe, ce qui ouvre le bon cycle.
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CYCLES } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { C, Ecran, F, Kashy, Petit, Texte, Titre, useT } from "@/ui/kit";

export default function Bienvenue() {
  const { changer } = useJoueur();
  const t = useT();
  const choisir = (c: number) => { changer({ depart: c }); router.replace("/"); };
  return (
    <Ecran>
      <View style={{ alignItems: "center", gap: 6, marginTop: 10 }}>
        <Kashy humeur="happy" taille={150} />
        <Titre style={{ textAlign: "center" }}>{t("Salut, moi c'est Kashy !")}</Titre>
        <Texte style={{ textAlign: "center", color: C.doux }}>{t("Tu es en quelle classe ?")}</Texte>
      </View>
      {CYCLES.map((c, i) => (
        <Pressable key={c.n} accessibilityRole="button" onPress={() => choisir(i)} style={({ pressed }) => [st.choix, pressed && { opacity: 0.7 }]}>
          <Text style={st.qui}>{t(c.who)}</Text>
          <Text style={st.nom}>{t("Cycle §1", i + 1)} · {t(c.n)}</Text>
          <Petit>{t(c.d)}</Petit>
        </Pressable>
      ))}
      <Petit style={{ textAlign: "center" }}>{t("Tout est virtuel. Aucun vrai argent.")}</Petit>
    </Ecran>
  );
}

const st = StyleSheet.create({
  choix: { backgroundColor: C.carte, borderColor: C.bord, borderWidth: 1, borderRadius: 20, padding: 16, gap: 4 },
  qui: { fontFamily: F.gras, color: C.or, fontSize: 13, letterSpacing: 0.5 },
  nom: { fontFamily: F.titre, color: C.texte, fontSize: 22 },
});

// Ma journée : défi du jour, quêtes et coffre (ouvert depuis l'accueil).
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { IcFermer } from "@/ui/icones";
import { DefiDuJour, QuetesDuJour } from "@/ui/jour";
import { C, Ecran, Titre, useT } from "@/ui/kit";

export default function Jour() {
  const t = useT();
  return (
    <Ecran
      dessus
      haut={
        <View style={st.haut}>
          <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={() => router.back()} style={st.fermer}>
            <IcFermer couleur={C.encre} taille={20} />
          </Pressable>
        </View>
      }
    >
      <Titre>{t("Ta journée")}</Titre>
      <DefiDuJour />
      <QuetesDuJour />
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4, width: "100%", maxWidth: 620, alignSelf: "center" },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, alignItems: "center", justifyContent: "center" },
});

// Jouer : la salle de jeux du site. Les jeux arrivent dans les prochaines versions de l'appli.
import * as Linking from "expo-linking";
import { StyleSheet, Text, View } from "react-native";
import { SITE } from "@/contenu";
import { Bouton, C, Carte, CarteNuit, Ecran, F, Kashy, Sous, Titre, useT } from "@/ui/kit";

export default function Jouer() {
  const t = useT();
  const jeux: [string, string, string][] = [
    ["Simulateur", "Gère ton portefeuille", "Actions, ETF, et un rival IA à battre."],
    ["Arcade", "Kashy Run et Kashy Jet", "Modes infinis : bats ton record."],
    ["Missions", "Les grandes crises", "Revis les krachs et fais mieux que l'histoire."],
  ];
  return (
    <Ecran>
      <View style={{ gap: 4 }}>
        <Text style={st.k}>{t("Salle de jeux")}</Text>
        <Titre trait={false} style={{ fontSize: 28, lineHeight: 31 }}>{t("Joue, gagne des XP, bats le marché.")}</Titre>
        <Sous>{t("Tout est virtuel : tu ne risques pas un centime.")}</Sous>
      </View>
      <CarteNuit style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Kashy humeur="happy" taille={90} />
        <Text style={st.bientot}>{t("Les jeux arrivent bientôt dans l'appli. En attendant, ils t'attendent sur le site.")}</Text>
      </CarteNuit>
      {jeux.map(([k, titre, d]) => (
        <Carte key={k} style={{ gap: 4 }}>
          <Text style={st.kc}>{t(k)}</Text>
          <Text style={st.titre}>{t(titre)}</Text>
          <Sous style={{ fontSize: 14 }}>{t(d)}</Sous>
        </Carte>
      ))}
      <Bouton titre={t("Jouer sur kashquest.fr")} onPress={() => Linking.openURL(SITE)} />
    </Ecran>
  );
}

const st = StyleSheet.create({
  k: { fontFamily: F.noir, fontSize: 13, color: C.orTexte },
  kc: { fontFamily: F.noir, fontSize: 12.5, color: C.orTexte },
  titre: { fontFamily: F.titre, fontSize: 21, color: C.encre },
  bientot: { flex: 1, fontFamily: F.gras, fontSize: 14.5, lineHeight: 21, color: "#fff" },
});

// Premier lancement, comme sur le site : la carte de Kashy, puis « Tu es en quelle classe ? ».
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useJoueur } from "@/etat/joueur";
import { C, Carte, CarteNuit, Ecran, F, Kashy, useT } from "@/ui/kit";

// Les 3 boutons du site : 6e-5e ouvre le cycle 1, 4e-3e le cycle 2, le lycée le cycle 3.
const CLASSES: [string, string][] = [["6e · 5e", "11-13 ans"], ["4e · 3e", "13-15 ans"], ["Lycée", "15-18 ans"]];

export default function Bienvenue() {
  const { changer } = useJoueur();
  const t = useT();
  const choisir = (c: number) => { changer({ depart: c }); router.replace("/"); };
  return (
    <Ecran dessus>
      <CarteNuit style={{ alignItems: "center", paddingVertical: 22, gap: 6 }}>
        <Kashy humeur="happy" taille={150} />
        <Text style={st.salut}>{t("Salut, moi c'est Kashy !")}</Text>
        <Text style={st.grand}>{t("Deviens fort avec l'argent, en jouant.")}</Text>
        <Text style={st.desc}>{t("Des vidéos de 2 minutes, des quiz et des jeux. Tout est virtuel, rien à payer.")}</Text>
      </CarteNuit>
      <Carte style={{ gap: 12 }}>
        <View style={{ gap: 2 }}>
          <Text style={st.k}>{t("Une seule question")}</Text>
          <Text style={st.q}>{t("Tu es en quelle classe ?")}</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {CLASSES.map(([c, age], i) => (
            <Pressable key={c} accessibilityRole="button" onPress={() => choisir(i)} style={({ pressed }) => [st.classe, pressed && { transform: [{ translateY: 2 }], borderBottomWidth: 1.5 }]}>
              <Text style={st.classeTx}>{t(c)}</Text>
              <Text style={st.age}>{t(age)}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={st.pied}>{t("Pas de compte, pas d'e-mail. Ta progression reste sur ton téléphone.")}</Text>
      </Carte>
    </Ecran>
  );
}

const st = StyleSheet.create({
  salut: { fontFamily: F.gras, fontSize: 15, color: C.or2, marginTop: 4 },
  grand: { fontFamily: F.titre, fontSize: 28, lineHeight: 31, color: "#fff", textAlign: "center" },
  desc: { fontFamily: F.corps, fontSize: 15, lineHeight: 22, color: C.surNuit, textAlign: "center" },
  k: { fontFamily: F.gras, fontSize: 14, color: C.orTexte },
  q: { fontFamily: F.gras, fontSize: 20, color: C.encre },
  classe: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderBottomWidth: 3.5, borderColor: C.encre, backgroundColor: C.carte, minHeight: 54 },
  classeTx: { fontFamily: F.noir, fontSize: 15, color: C.encre },
  age: { fontFamily: F.corps, fontSize: 12, color: C.doux },
  pied: { fontFamily: F.corps, fontSize: 13.5, lineHeight: 20, color: C.doux, textAlign: "center" },
});

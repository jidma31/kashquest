// Entraînement rapide (trSheet sur le site) : 3 questions de ton palier, 4 XP chacune, une fois par jour.
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { niveau } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { entrainement, reponsesEntrainement } from "@/etat/regles";
import { KashyDessin } from "@/ui/dessin";
import { IcFermer } from "@/ui/icones";
import { C, Carte, Ecran, F, Petit, Texte, Titre, useT } from "@/ui/kit";

export default function Entrainement() {
  const { j, repondreEntrainement } = useJoueur();
  const t = useT();
  const nv = niveau(j.xp), Q = entrainement(j, nv.n), R = reponsesEntrainement(j), faites = R.filter(x => x !== null).length;
  return (
    <Ecran dessus haut={
      <View style={st.haut}>
        <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} style={st.fermer}>
          <IcFermer couleur={C.encre} taille={20} />
        </Pressable>
      </View>
    }>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Titre>{t("Entraînement")}</Titre>
          <Petit style={{ fontFamily: F.corps, fontSize: 14 }}>{t("Palier §1", t(nv.rang))} · {t("§1 / 3 questions", faites)} · {t("4 XP par bonne réponse")}</Petit>
        </View>
        <KashyDessin taille={70} humeur="think" tenue="student" />
      </View>
      {Q.map((q, i) => {
        const a = R[i];
        return (
          <Carte key={i} style={{ gap: 8 }}>
            <Texte style={{ fontFamily: F.gras }}>{t(q.q)}</Texte>
            {q.o.map((o, k) => {
              const bon = a !== null && k === q.g, faux = a !== null && k === a && a !== q.g;
              return (
                <Pressable key={k} disabled={a !== null} onPress={() => repondreEntrainement(i, k)} accessibilityRole="button" accessibilityState={{ disabled: a !== null, selected: a === k }}
                  style={[st.opt, bon && { backgroundColor: C.okFond, borderColor: C.ok }, faux && { backgroundColor: C.koFond, borderColor: C.ko }]}>
                  <Text style={[st.optTx, bon && { color: C.okTexte }, faux && { color: C.koTexte }]}>{t(o)}</Text>
                </Pressable>
              );
            })}
            {a !== null ? <Petit style={{ fontFamily: F.corps, fontSize: 14, lineHeight: 20 }}>{t(q.why)}</Petit> : null}
          </Carte>
        );
      })}
      <Petit>{t("Reviens demain pour 3 nouvelles questions.")}</Petit>
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, alignItems: "center", justifyContent: "center" },
  opt: { borderWidth: 1.5, borderColor: C.ligne, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, backgroundColor: C.carte, minHeight: 48, justifyContent: "center" },
  optTx: { fontFamily: F.demi, fontSize: 15, color: C.encre },
});

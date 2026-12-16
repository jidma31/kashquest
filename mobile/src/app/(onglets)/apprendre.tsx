// Apprendre : les 4 cycles, leurs mondes et leurs leçons.
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CYCLES, LECONS, MONDES, NUMERO, leconsDuMonde, videoDeLecon } from "@/contenu";
import { cycleOuvert, leconFaite, leconVerrouillee, useJoueur } from "@/etat/joueur";
import { C, Ecran, F, Petit, Titre, useT } from "@/ui/kit";
import { IcCadenas, IcFilm, IcOk } from "@/ui/icones";

export default function Apprendre() {
  const { j } = useJoueur();
  const t = useT();
  const ouvert = cycleOuvert(j);

  return (
    <Ecran>
      <Titre>{t("Apprendre la finance")}</Titre>
      {CYCLES.map((cy, c) => (
        <View key={cy.n} style={{ gap: 10 }}>
          <View style={st.cycle}>
            <Text style={st.cycleNom}>{t("Cycle §1", c + 1)} · {t(cy.n)}</Text>
            {c > ouvert ? <IcCadenas couleur={C.doux} /> : null}
          </View>
          {c > ouvert ? <Petit>{t("Réussis les leçons du cycle précédent pour l'ouvrir.")}</Petit> : null}
          {MONDES.filter(m => m.lv === c).map(m => (
            <View key={m.id} style={[st.monde, { borderLeftColor: m.c }]}>
              <Text style={st.mondeNom}>{t(m.t)}</Text>
              {leconsDuMonde(m).map(k => {
                const verrou = leconVerrouillee(j, k);
                const fait = leconFaite(j, k);
                return (
                  <Pressable
                    key={k}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: verrou }}
                    disabled={verrou}
                    onPress={() => router.push({ pathname: "/lecon/[k]", params: { k: String(k) } })}
                    style={({ pressed }) => [st.lecon, pressed && { opacity: 0.7 }, verrou && { opacity: 0.45 }]}
                  >
                    <View style={[st.num, fait && { backgroundColor: C.vert }]}>
                      {fait ? <IcOk couleur={C.encre} taille={16} /> : <Text style={st.numTxt}>{NUMERO[k]}</Text>}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={st.leconTxt}>{t(LECONS[k].t)}</Text>
                      <Petit>+10 XP{videoDeLecon(k, "fr") ? " · " : ""}{videoDeLecon(k, "fr") ? t("vidéo") : ""}</Petit>
                    </View>
                    {verrou ? <IcCadenas couleur={C.doux} /> : videoDeLecon(k, "fr") ? <IcFilm couleur={C.doux} /> : null}
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </Ecran>
  );
}

const st = StyleSheet.create({
  cycle: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  cycleNom: { fontFamily: F.titre, color: C.or, fontSize: 21 },
  monde: { backgroundColor: C.carte, borderRadius: 18, padding: 12, gap: 6, borderLeftWidth: 5 },
  mondeNom: { fontFamily: F.gras, color: C.texte, fontSize: 16, marginBottom: 2 },
  lecon: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 8, minHeight: 48 },
  num: { width: 34, height: 34, borderRadius: 17, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  numTxt: { fontFamily: F.gras, color: C.texte, fontSize: 14 },
  leconTxt: { fontFamily: F.gras, color: C.texte, fontSize: 15, lineHeight: 20 },
});

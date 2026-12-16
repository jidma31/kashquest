// Accueil : niveau, série, et la prochaine leçon à faire.
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { LECONS, NUMERO, mondeDeLecon, niveau, videoDeLecon } from "@/contenu";
import { leconsReussies, prochaineLecon, serie, useJoueur } from "@/etat/joueur";
import { Barre, Bouton, C, Carte, Ecran, F, Kashy, Petit, Texte, Titre, useT } from "@/ui/kit";
import { IcFilm, IcFlamme } from "@/ui/icones";

export default function Accueil() {
  const { j } = useJoueur();
  const t = useT();
  const nv = niveau(j.xp);
  const k = prochaineLecon(j);
  const fait = leconsReussies(j);
  const part = nv.suivant ? (j.xp - nv.debut) / (nv.suivant - nv.debut) : 1;

  return (
    <Ecran>
      <View style={st.haut}>
        <View style={st.pastille}><IcFlamme couleur={C.or} /><Text style={st.pastilleTxt}>{serie(j)}</Text></View>
        <View style={st.pastille}><Text style={st.pastilleTxt}>{j.xp} XP</Text></View>
      </View>

      <View style={st.salut}>
        <Kashy humeur={fait ? "happy" : "celebrate"} taille={110} />
        <View style={{ flex: 1 }}>
          <Titre style={{ fontSize: 26 }}>{t("Niveau §1", nv.n)}</Titre>
          <Text style={[st.rang, { color: nv.couleur }]}>{t(nv.rang)}</Text>
          <Barre part={part} />
          {nv.suivant ? <Petit>{t("§1 XP avant le niveau suivant", nv.suivant - j.xp)}</Petit> : null}
        </View>
      </View>

      {k !== null ? (
        <Carte style={{ borderColor: C.or }}>
          <Petit style={{ color: C.or, fontFamily: F.gras }}>{t("Ta prochaine leçon")}</Petit>
          <Text style={st.lecon}>{t(LECONS[k].t)}</Text>
          <Petit>{t("Leçon §1", NUMERO[k])} · {t(mondeDeLecon(k)?.t ?? "")}</Petit>
          {videoDeLecon(k, j.langue) ? (
            <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}><IcFilm couleur={C.doux} /><Petit>{t("Avec une vidéo")}</Petit></View>
          ) : null}
          <Bouton titre={t("Commencer")} onPress={() => router.push({ pathname: "/lecon/[k]", params: { k: String(k) } })} />
        </Carte>
      ) : (
        <Carte><Texte>{t("Bravo, tu as fini toutes les leçons ouvertes !")}</Texte></Carte>
      )}

      <Carte>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Texte style={{ fontFamily: F.gras }}>{t("Ta progression")}</Texte>
          <Petit>{t("§1 / §2 leçons", fait, LECONS.length)}</Petit>
        </View>
        <Barre part={fait / LECONS.length} couleur={C.vert} />
      </Carte>
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", justifyContent: "flex-end", gap: 8 },
  pastille: { flexDirection: "row", gap: 6, alignItems: "center", backgroundColor: C.carte, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  pastilleTxt: { fontFamily: F.gras, color: C.texte, fontSize: 14 },
  salut: { flexDirection: "row", gap: 14, alignItems: "center" },
  rang: { fontFamily: F.gras, fontSize: 15, marginBottom: 6 },
  lecon: { fontFamily: F.titre, color: C.texte, fontSize: 24, lineHeight: 30 },
});

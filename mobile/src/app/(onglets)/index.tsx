// Accueil, comme v5Home sur le site : « C'est parti ! », la carte de l'épisode en cours, puis la progression.
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { LECONS, MONDES, leconsDuMonde, mondeDeLecon, niveau, videoDeLecon, DESCRIPTIONS } from "@/contenu";
import { leconFaite, leconsReussies, prochaineLecon, useJoueur } from "@/etat/joueur";
import { Badge, Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Kashy, Petit, Sous, Texte, Titre, useT } from "@/ui/kit";
import { IcEtoile, IcHorloge } from "@/ui/icones";
import { ResumeDuJour } from "@/ui/jour";

export default function Accueil() {
  const { j } = useJoueur();
  const t = useT();
  const nv = niveau(j.xp);
  const k = prochaineLecon(j);
  const fait = leconsReussies(j);
  const ouvrir = (n: number) => router.push({ pathname: "/lecon/[k]", params: { k: String(n) } });

  // Où en est-on dans le monde de la prochaine leçon ?
  const monde = k !== null ? mondeDeLecon(k) : undefined;
  const ls = monde ? leconsDuMonde(monde) : [];
  const finies = ls.filter(x => leconFaite(j, x)).length;
  const numMonde = monde ? MONDES.filter(m => m.lv === monde.lv).indexOf(monde) + 1 : 0;
  const ensuite = k !== null ? ls.find(x => x !== k && !leconFaite(j, x)) : undefined;
  const avecVideo = k !== null && !!videoDeLecon(k, j.langue);

  return (
    <Ecran>
      <View style={{ gap: 4 }}>
        <Titre trait={false}>{t("C'est parti !")}</Titre>
        <Sous>
          {t("Niveau §1", nv.n)} · {t(nv.rang)}.{" "}
          {nv.suivant ? t("Encore §1 XP pour le niveau §2.", nv.suivant - j.xp, nv.n + 1) : ""}
        </Sous>
      </View>

      {k !== null && monde ? (
        <CarteNuit style={{ minHeight: 330 }}>
          <Text style={st.k}>
            {t("Cycle §1", monde.lv + 1)} · {t("Monde §1", numMonde)} · {t("Épisode §1 sur §2", ls.indexOf(k) + 1, ls.length)}
          </Text>
          <Text style={st.h2}>{t(LECONS[k].t)}</Text>
          <Text style={st.hd} numberOfLines={3}>{t(DESCRIPTIONS[k] ?? "")}</Text>
          <View style={st.meta}>
            {avecVideo ? <Text style={st.puce}>{t("Vidéo")}</Text> : null}
            <Text style={st.puce}>{t("Quiz")}</Text>
            <View style={st.puceIc}><IcHorloge couleur="#fff" /><Text style={st.puceTx}>{avecVideo ? "2 min" : "1 min"}</Text></View>
            <View style={st.puceIc}><IcEtoile couleur="#fff" /><Text style={st.puceTx}>+{avecVideo ? 25 : 10} XP</Text></View>
          </View>
          <View style={{ width: "55%", gap: 4 }}>
            <Barre part={finies / ls.length} couleur={C.or} fond="rgba(255,255,255,0.13)" h={5} />
            <Text style={st.hp}>{t(monde.t)} · {t("§1 sur §2 terminés", finies, ls.length)}</Text>
          </View>
          <Bouton type="or" titre={t("Continuer") + "  →"} onPress={() => ouvrir(k)} />
          {ensuite !== undefined ? <Text style={st.hn} numberOfLines={2}>{t("Ensuite :")} {t(LECONS[ensuite].t)}</Text> : null}
          <Kashy humeur="eleve" taille={150} style={st.kashy} />
        </CarteNuit>
      ) : (
        <CarteNuit><Text style={st.h2}>{t("Bravo, tu as fini toutes les leçons ouvertes !")}</Text></CarteNuit>
      )}

      <ResumeDuJour ouvrir={() => router.push("/jour")} />

      <Carte style={{ borderColor: C.encre }}>
        <View style={st.ligne}>
          <Texte style={{ fontFamily: F.gras }}>{t("Ta progression")}</Texte>
          <Badge>{t("§1 / §2 leçons", fait, LECONS.length)}</Badge>
        </View>
        <Barre part={fait / LECONS.length} />
        <Petit style={{ fontFamily: F.corps, fontSize: 14, lineHeight: 20 }}>{t("Chaque leçon réussie te rapporte des XP. Fais-en une par jour pour garder ta flamme.")}</Petit>
      </Carte>
    </Ecran>
  );
}

const st = StyleSheet.create({
  k: { fontFamily: F.noir, fontSize: 12.5, letterSpacing: 0.25, color: C.or2 },
  h2: { fontFamily: F.titre, fontSize: 26, lineHeight: 29, letterSpacing: -0.4, color: "#fff" },
  hd: { fontFamily: F.corps, fontSize: 13.6, lineHeight: 19, color: C.surNuit, width: "62%" },
  meta: { flexDirection: "row", flexWrap: "wrap", gap: 6, width: "62%" },
  puce: { fontFamily: F.gras, fontSize: 11.5, color: "#fff", backgroundColor: "rgba(255,255,255,0.08)", borderWidth: 1, borderColor: "rgba(255,255,255,0.13)", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, overflow: "hidden" },
  puceIc: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(255,255,255,0.08)", borderWidth: 1, borderColor: "rgba(255,255,255,0.13)", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2 },
  puceTx: { fontFamily: F.gras, fontSize: 11.5, color: "#fff" },
  hp: { fontFamily: F.corps, fontSize: 12.5, color: C.surNuit },
  hn: { fontFamily: F.corps, fontSize: 12.5, color: C.surNuit, width: "60%" },
  kashy: { position: "absolute", right: -6, bottom: -6 },
  ligne: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});

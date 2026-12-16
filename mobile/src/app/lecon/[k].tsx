// Une leçon : vidéo (s'il y en a une), puis le texte, puis le quiz.
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { DESCRIPTIONS, LECONS, NUMERO, niveau, videoDeLecon } from "@/contenu";
import { leconFaite, useJoueur } from "@/etat/joueur";
import { Barre, Bouton, C, Carte, Ecran, F, Kashy, Petit, Texte, Titre, useT } from "@/ui/kit";
import { IcFermer } from "@/ui/icones";
import { LectureVideo } from "@/ui/LectureVideo";

type Etape = "video" | "texte" | "quiz" | "fin";

export default function Lecon() {
  const k = Number(useLocalSearchParams<{ k: string }>().k);
  const l = LECONS[k];
  const { j, gagner } = useJoueur();
  const t = useT();
  const video = videoDeLecon(k, j.langue);
  const etapes: Etape[] = video ? ["video", "texte", "quiz", "fin"] : ["texte", "quiz", "fin"];
  const [etape, setEtape] = useState<Etape>(etapes[0]);
  const [videoVue, setVideoVue] = useState(!!(video?.info && j.fait["vid:" + video.info.id]));
  const [choix, setChoix] = useState<number | null>(null);
  const [gain, setGain] = useState(0);
  const [niveauMonte, setNiveauMonte] = useState<number | null>(null);
  const dejaFaite = leconFaite(j, k);

  if (!l) return <Ecran><Texte>{t("Leçon introuvable.")}</Texte></Ecran>;

  const suivante = () => setEtape(etapes[etapes.indexOf(etape) + 1]);
  const finVideo = () => {
    setVideoVue(true);
    if (video?.info) { const r = gagner("vid:" + video.info.id, video.info.xp); if (r) setGain(g => g + video.info!.xp); }
  };
  const repondre = (i: number) => {
    if (choix === l.g) return;
    setChoix(i);
    if (i === l.g) {
      const r = gagner("quiz:" + k, 10);
      if (r) { setGain(g => g + 10); if (r.niveauApres > r.niveauAvant) setNiveauMonte(r.niveauApres); }
    }
  };

  return (
    <Ecran>
      <View style={st.haut}>
        <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={() => router.back()} style={st.fermer}>
          <IcFermer couleur={C.texte} />
        </Pressable>
        <View style={{ flex: 1 }}><Barre part={(etapes.indexOf(etape) + 1) / etapes.length} /></View>
      </View>

      <Petit style={{ color: C.or, fontFamily: F.gras }}>{t("Leçon §1", NUMERO[k])}</Petit>
      <Titre>{t(l.t)}</Titre>

      {etape === "video" && video ? (
        <>
          <LectureVideo url={video.url} onFin={finVideo} />
          {videoVue
            ? <Bouton titre={t("Continuer")} onPress={suivante} />
            : <Bouton type="simple" titre={t("Passer la vidéo")} onPress={suivante} />}
        </>
      ) : null}

      {etape === "texte" ? (
        <>
          <Carte style={st.kashy}>
            <Kashy humeur="think" taille={64} />
            <Petit style={{ flex: 1, color: C.texte }}>{t(DESCRIPTIONS[k] ?? "")}</Petit>
          </Carte>
          <Texte style={{ fontSize: 17, lineHeight: 27 }}>{t(l.body)}</Texte>
          <Bouton titre={t("Je passe au quiz")} onPress={suivante} />
        </>
      ) : null}

      {etape === "quiz" ? (
        <>
          <Texte style={{ fontFamily: F.gras, fontSize: 18 }}>{t(l.q)}</Texte>
          {l.o.map((o, i) => {
            const bon = choix !== null && i === l.g && choix === l.g;
            const faux = choix === i && i !== l.g;
            return (
              <Pressable key={i} accessibilityRole="button" onPress={() => repondre(i)} style={[st.option, bon && st.bon, faux && st.faux]}>
                <Text style={[st.optionTxt, (bon || faux) && { color: C.encre }]}>{t(o)}</Text>
              </Pressable>
            );
          })}
          {choix !== null ? (
            <Carte>
              <Text style={[st.verdict, { color: choix === l.g ? C.vert : C.rouge }]}>{choix === l.g ? t("Bonne réponse !") : t("Pas tout à fait.")}</Text>
              <Texte>{t(l.why)}</Texte>
            </Carte>
          ) : null}
          {choix === l.g ? <Bouton titre={t("Continuer")} onPress={suivante} /> : null}
          {choix !== null && choix !== l.g ? <Bouton type="simple" titre={t("Réessayer")} onPress={() => setChoix(null)} /> : null}
        </>
      ) : null}

      {etape === "fin" ? (
        <View style={{ alignItems: "center", gap: 10, marginTop: 10 }}>
          <Kashy humeur="celebrate" taille={150} />
          <Titre style={{ textAlign: "center" }}>{t("Leçon réussie !")}</Titre>
          <Text style={st.gain}>{gain > 0 ? `+${gain} XP` : dejaFaite ? t("Déjà réussie") : ""}</Text>
          {niveauMonte ? <Texte style={{ textAlign: "center" }}>{t("Niveau §1", niveauMonte)} · {t(niveau(j.xp).rang)}</Texte> : null}
          <View style={{ alignSelf: "stretch" }}><Bouton titre={t("Continuer")} onPress={() => router.back()} /></View>
        </View>
      ) : null}
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", alignItems: "center", gap: 12 },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, alignItems: "center", justifyContent: "center" },
  kashy: { flexDirection: "row", alignItems: "center", gap: 10 },
  option: { borderRadius: 16, borderWidth: 1, borderColor: C.bord, backgroundColor: C.carte, padding: 16, minHeight: 52, justifyContent: "center" },
  optionTxt: { fontFamily: F.gras, color: C.texte, fontSize: 15 },
  bon: { backgroundColor: C.vert, borderColor: C.vert },
  faux: { backgroundColor: C.rouge, borderColor: C.rouge },
  verdict: { fontFamily: F.noir, fontSize: 18 },
  gain: { fontFamily: F.noir, color: C.or, fontSize: 28 },
});

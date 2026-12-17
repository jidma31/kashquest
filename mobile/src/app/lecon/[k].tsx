// Une leçon, comme la fiche du site : vidéo (s'il y en a une), texte avec la bulle de Kashy, puis la question.
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { DESCRIPTIONS, LECONS, NUMERO, niveau, videoDeLecon } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { traduireAvecTitre, typo } from "@/etat/langue";
import { bruit } from "@/ui/sons";
import { Barre, Bouton, C, Ecran, F, Kashy, Texte, useT } from "@/ui/kit";
import { IcFermer, IcLecture, IcOk } from "@/ui/icones";
import { Calculateur } from "@/ui/explorer";
import { LectureVideo } from "@/ui/LectureVideo";

type Etape = "video" | "texte" | "quiz";

export default function Lecon() {
  const k = Number(useLocalSearchParams<{ k: string }>().k);
  const l = LECONS[k];
  const { j, gagner, compter } = useJoueur();
  const t = useT();
  const video = videoDeLecon(k, j.langue);
  const etapes: Etape[] = video ? ["video", "texte", "quiz"] : ["texte", "quiz"];
  const [etape, setEtape] = useState<Etape>(etapes[0]);
  const [videoVue, setVideoVue] = useState(!!(video?.info && j.fait["vid:" + video.info.id]));
  const [choix, setChoix] = useState<number | null>(null);
  const [nouveauNiveau, setNouveauNiveau] = useState<number | null>(null);

  // Lire le texte de la leçon compte pour la quête « Lis 3 fiches, articles ou leçons ».
  const lu = useRef(false);
  useEffect(() => { if (etape === "texte" && !lu.current) { lu.current = true; compter("reads"); } }, [etape]);

  if (!l) return <Ecran dessus><Texte>{t("Leçon introuvable.")}</Texte></Ecran>;

  const xpMax = 10 + (video?.info?.xp ?? 0);
  const avancement = etape === "quiz" ? (choix === l.g ? 1 : 0.75) : (etapes.indexOf(etape) + 1) / (etapes.length + 1);

  const finVideo = () => {
    setVideoVue(true);
    if (video?.info) gagner("vid:" + video.info.id, video.info.xp);
  };
  const repondre = (i: number) => {
    if (choix !== null) return;
    setChoix(i);
    bruit(i === l.g ? "ok" : "ko");
    if (i === l.g) {
      const r = gagner("quiz:" + k, 10);
      if (r && r.niveauApres > r.niveauAvant) setNouveauNiveau(r.niveauApres);
    }
  };

  // Le bouton du bas change selon l'étape, comme .sh-foot sur le site.
  let pied: { titre: string; action: () => void } | null = null;
  if (etape === "video") pied = videoVue ? { titre: t("Lire la leçon"), action: () => setEtape("texte") } : null;
  if (etape === "texte") pied = { titre: t("Passer à la question"), action: () => setEtape("quiz") };
  if (etape === "quiz" && choix !== null) pied = choix === l.g ? { titre: t("Continuer"), action: () => router.back() } : { titre: t("Réessayer"), action: () => setChoix(null) };

  return (
    <Ecran
      dessus
      haut={
        <View style={st.haut}>
          <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={() => router.back()} style={st.fermer}>
            <IcFermer couleur={C.encre} taille={20} />
          </Pressable>
          <View style={{ flex: 1 }}><Barre part={avancement} h={10} /></View>
          <Text style={st.xp}>+{xpMax} XP</Text>
        </View>
      }
      pied={
        pied || etape === "video" ? (
          <View style={st.pied}>
            {pied ? <Bouton titre={pied.titre} onPress={pied.action} /> : null}
            {etape === "video" && !videoVue ? <Bouton type="lien" titre={t("Passer la vidéo")} onPress={() => setEtape("texte")} /> : null}
          </View>
        ) : undefined
      }
    >
      {etape !== "quiz" ? (
        <View style={{ gap: 2 }}>
          <Text style={st.tag}>{t("Leçon §1", NUMERO[k])}</Text>
          <Text style={st.h1}>{t(l.t)}</Text>
        </View>
      ) : null}

      {etape === "video" && video ? (
        <>
          <LectureVideo url={video.url} onFin={finVideo} />
          <View style={st.kk}>
            <Kashy humeur="eleve" taille={70} style={{ alignSelf: "flex-end" }} />
            <View style={st.bulle}>
              <Text style={st.qui}>KASHY</Text>
              <Text style={st.bulleTx}>
                {videoVue
                  ? t("Bien joué ! Passe maintenant à la leçon, puis à la question.")
                  : t("Regarde la vidéo jusqu'au bout pour gagner +§1 XP.", video.info?.xp ?? 15)}
              </Text>
            </View>
          </View>
          <View style={st.prog}>
            <Text style={st.progTitre}>{t("Au programme")}</Text>
            {([
              [t("Regarder la vidéo"), `+${video.info?.xp ?? 15} XP`, videoVue],
              [t("Lire la leçon"), "", false],
              [t("Répondre à la question"), "+10 XP", false],
            ] as [string, string, boolean][]).map(([nom, xp, fait], i) => (
              <View key={nom} style={st.progLigne}>
                <View style={[st.progNum, fait && st.progFait]}>
                  {fait ? <IcOk couleur="#5B3B00" taille={16} /> : <Text style={st.progNumTx}>{i + 1}</Text>}
                </View>
                <Text style={st.progNom}>{nom}</Text>
                {xp ? <Text style={st.progXp}>{xp}</Text> : null}
              </View>
            ))}
          </View>
        </>
      ) : null}

      {etape === "texte" ? (
        <>
          <View style={st.kk}>
            <Kashy humeur="elevePense" taille={70} style={{ alignSelf: "flex-end" }} />
            <View style={st.bulle}>
              <Text style={st.qui}>KASHY</Text>
              <Text style={st.bulleTx}>{t(DESCRIPTIONS[k] ?? "")}</Text>
            </View>
          </View>
          <Text style={st.corps}>{t(l.body)}</Text>
          {(l as { calc?: boolean }).calc ? <Calculateur /> : null}
          {video ? (
            <Pressable accessibilityRole="button" onPress={() => setEtape("video")} style={st.revoir}>
              <IcLecture couleur={C.bleu} />
              <Text style={st.revoirTx}>{t("Revoir la vidéo")}</Text>
            </Pressable>
          ) : null}
        </>
      ) : null}

      {etape === "quiz" ? (
        <>
          <View style={{ gap: 4 }}>
            <Text style={st.tag}>{t("Question")}</Text>
            <Text style={st.h1}>{t(l.q)}</Text>
          </View>
          {l.o.map((o, i) => {
            const ok = choix !== null && i === l.g && choix === l.g;
            const ko = choix === i && i !== l.g;
            return (
              <Pressable key={i} accessibilityRole="button" disabled={choix !== null} onPress={() => repondre(i)} style={[st.option, ok && st.ok, ko && st.ko]}>
                <Text style={[st.optionTx, ok && { color: C.okTexte }, ko && { color: C.koTexte }]}>{t(o)}</Text>
              </Pressable>
            );
          })}
          {choix !== null ? (
            <View style={{ gap: 4 }}>
              <Text style={[st.verdict, { color: choix === l.g ? C.okTexte : C.koTexte }]}>{choix === l.g ? t("Bonne réponse.") : t("Pas tout à fait.")}</Text>
              <Text style={st.why}>{typo(traduireAvecTitre(choix === l.g ? "Bonne réponse." : "À retenir.", l.why, j.langue)[1])}</Text>
            </View>
          ) : null}
        </>
      ) : null}

      <Modal transparent visible={nouveauNiveau !== null} animationType="fade" onRequestClose={() => setNouveauNiveau(null)}>
        <View style={st.voile}>
          <View style={st.modale}>
            <Kashy humeur="champion" taille={130} style={{ marginTop: -70 }} />
            <Text style={st.niv}>{t("Niveau §1", nouveauNiveau ?? 0)}</Text>
            <Text style={st.nivRang}>{t(niveau(j.xp).rang)}</Text>
            <Text style={st.nivTx}>{t("Tu progresses vite. Continue comme ça !")}</Text>
            <View style={{ alignSelf: "stretch" }}><Bouton titre={t("Continuer")} onPress={() => setNouveauNiveau(null)} /></View>
          </View>
        </View>
      </Modal>
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", alignItems: "center", gap: 12, width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, alignItems: "center", justifyContent: "center" },
  xp: { fontFamily: F.noir, fontSize: 13.6, color: C.orTexte },
  tag: { fontFamily: F.noir, fontSize: 13, color: C.bleu },
  h1: { fontFamily: F.titre, fontSize: 28, lineHeight: 32, letterSpacing: -0.4, color: C.encre },
  kk: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  bulle: { flex: 1, backgroundColor: C.pale, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, borderRadius: 16, borderBottomLeftRadius: 4, paddingHorizontal: 14, paddingVertical: 10, gap: 2 },
  qui: { fontFamily: F.gras, fontSize: 12.5, letterSpacing: 0.8, color: C.bleu },
  bulleTx: { fontFamily: F.corps, fontSize: 15.2, lineHeight: 22, color: C.encre },
  prog: { backgroundColor: C.carte, borderWidth: 1, borderColor: C.ligne, borderRadius: 18, padding: 14, gap: 10 },
  progTitre: { fontFamily: F.titre, fontSize: 18, color: C.encre },
  progLigne: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 36 },
  progNum: { width: 32, height: 32, borderRadius: 16, backgroundColor: C.bleu, alignItems: "center", justifyContent: "center" },
  progFait: { backgroundColor: "#F5AE12", borderWidth: 2, borderColor: "#FFD45E" },
  progNumTx: { fontFamily: F.noir, fontSize: 13, color: "#fff" },
  progNom: { flex: 1, fontFamily: F.gras, fontSize: 15.5, color: C.encre },
  progXp: { fontFamily: F.noir, fontSize: 13, color: C.orTexte },
  corps: { fontFamily: F.corps, fontSize: 17, lineHeight: 27, color: C.encre },
  revoir: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 44 },
  revoirTx: { fontFamily: F.noir, fontSize: 15, color: C.bleu, textDecorationLine: "underline" },
  pied: { backgroundColor: C.fond, borderTopWidth: 2, borderTopColor: C.ligne, paddingHorizontal: Platform.OS === "web" ? "max(18px, calc(50% - 302px))" as any : 18, paddingTop: 14, paddingBottom: 12, gap: 2 },
  option: { backgroundColor: C.carte, borderWidth: 2, borderColor: C.ligne, borderBottomWidth: 5, borderRadius: 16, padding: 16, minHeight: 56, justifyContent: "center" },
  ok: { backgroundColor: C.okFond, borderColor: C.ok },
  ko: { backgroundColor: C.koFond, borderColor: C.ko },
  optionTx: { fontFamily: F.gras, fontSize: 16.6, color: C.encre },
  verdict: { fontFamily: F.titre, fontSize: 20 },
  why: { fontFamily: F.corps, fontSize: 15.5, lineHeight: 23, color: C.doux },
  voile: { flex: 1, backgroundColor: "rgba(12,27,58,0.55)", alignItems: "center", justifyContent: "center", padding: 24 },
  modale: { width: "100%", maxWidth: 360, backgroundColor: C.carte, borderRadius: 24, borderWidth: 1, borderColor: C.encre, padding: 22, alignItems: "center", gap: 4, marginTop: 60 },
  niv: { fontFamily: F.noir, fontSize: 50, lineHeight: 56, color: C.encre },
  nivRang: { fontFamily: F.titre, fontSize: 22, color: C.encre },
  nivTx: { fontFamily: F.corps, fontSize: 16, color: C.doux, marginBottom: 12 },
});

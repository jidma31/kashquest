// Accueil, comme v5Home sur le site : flamme, épisode en cours, ta journée, ton parcours,
// envie de jouer, YouTube, ta team, puis l'avertissement de simulation.
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import { CYCLES, videoDeLecon } from "@/contenu";
import { V5_SUB, cupSVG, wShield } from "@/contenu/dessins";
import { niveau } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { LIGUES } from "@/etat/ligue";
import { parcours, type Episode } from "@/etat/parcours";
import { coffreOuvert, defiFait, dstr, leconsFaites, quetes, serieDuJour } from "@/etat/regles";
import { Coffre, KashyDessin } from "@/ui/dessin";
import { IcCadenas, IcEtoile, IcFlamme, IcHorloge, IcOk } from "@/ui/icones";
import { Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Petit, Sous, Titre, useT } from "@/ui/kit";

const YT_URL = "https://www.youtube.com/@KashQuest_fr";
const SVG = ({ xml, l, h }: { xml: string; l: number; h: number }) => {
  const x = useMemo(() => xml.replace(/<svg[^>]*?(viewBox="[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" $1>'), [xml]);
  return <View importantForAccessibility="no-hide-descendants" accessible={false}><SvgXml xml={x} width={l} height={h} /></View>;
};

// Ouvrir un épisode : leçon, mission, simulateur, ou le monde (pour son coffre).
function aller(e: Episode) {
  if (e.k !== undefined) router.push({ pathname: "/lecon/[k]", params: { k: String(e.k) } });
  else if (e.mission) router.push({ pathname: "/mission/[id]", params: { id: e.mission } });
  else if (e.type === "s" || e.type === "r") router.push("/simulateur");
  else router.push("/apprendre");
}

// Une ligne de « Ta journée » (v5day).
function Jour({ ok, icone, titre, sous, onPress }: { ok: boolean; icone: React.ReactNode; titre: string; sous: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${titre}. ${sous}`} style={({ pressed }) => [st.jour, ok && st.jourOk, pressed && { opacity: 0.85 }]}>
      <View style={[st.coche, ok && { backgroundColor: C.or, borderColor: C.orFonce }]}>{ok ? <IcOk couleur={C.encre} taille={13} /> : null}</View>
      <View style={st.jourIc}>{icone}</View>
      <View style={{ flex: 1, gap: 1 }}><Text style={st.jourT}>{titre}</Text><Text style={st.jourS}>{sous}</Text></View>
      <Text style={st.fleche}>›</Text>
    </Pressable>
  );
}

export default function Accueil() {
  const { j } = useJoueur();
  const t = useT();
  const nv = niveau(j.xp), n = serieDuJour(j), joueAujourdhui = !!j.days[dstr(0)] && n > 0;
  const { mondes, cur, ouvert } = parcours(j);
  const qs = quetes(j), qFaites = qs.filter(x => x.done).length, defi = defiFait(j);
  const faitsJour = [joueAujourdhui, defi, qFaites >= qs.length].filter(Boolean).length;
  const L = j.lg, curLv = cur ? cur.m.monde.lv : 3;

  // Le héros : l'épisode en cours (comme sur le site, ce peut être une leçon, une mission, le simulateur ou un coffre).
  let heros: React.ReactNode;
  if (cur) {
    const { m, e } = cur, i = m.episodes.indexOf(e), ensuite = m.episodes.slice(i + 1).find(x => !x.fait && x.type !== "c");
    const avecVideo = e.k !== undefined && !!videoDeLecon(e.k, j.langue);
    const etiquettes = e.type === "c" ? ["Coffre"] : e.type === "m" ? ["Mission"] : e.type === "s" ? ["Simulateur"] : e.type === "r" ? ["Rival IA"] : avecVideo ? ["Vidéo", "Quiz"] : ["Leçon", "Quiz"];
    const position = e.type === "c" ? t("Tous les épisodes sont faits") : t("Épisode §1 sur §2", i + 1, m.nt);
    heros = (
      <CarteNuit style={{ minHeight: 330 }}>
        <Text style={st.k}>{t("Cycle §1", m.monde.lv + 1)} · {t("Monde §1", m.numero)} · {position}</Text>
        <Text style={st.h2}>{t(e.titre)}</Text>
        <Text style={st.hd} numberOfLines={3}>{t(e.desc)}</Text>
        <View style={st.meta}>
          {etiquettes.map(x => <Text key={x} style={st.puce}>{t(x)}</Text>)}
          <View style={st.puceIc}><IcHorloge couleur="#fff" /><Text style={st.puceTx}>{e.minutes} min</Text></View>
          {e.xp ? <View style={st.puceIc}><IcEtoile couleur="#fff" /><Text style={st.puceTx}>+{e.xp + (avecVideo ? 15 : 0)} XP</Text></View> : null}
        </View>
        <View style={{ width: "55%", gap: 4 }}>
          <Barre part={m.nd / Math.max(1, m.nt)} couleur={C.or} fond="rgba(255,255,255,0.13)" h={5} />
          <Text style={st.hp}>{t(m.monde.t)} · {t("§1 sur §2 terminés", m.nd, m.nt)}</Text>
        </View>
        <Bouton type="or" titre={t(e.type === "c" ? "Ouvrir le coffre" : m.nd ? "Continuer" : "Commencer") + "  →"} onPress={() => aller(e)} />
        {ensuite ? <Text style={st.hn} numberOfLines={2}>{t("Ensuite :")} {t(ensuite.titre)}</Text> : null}
        <View style={st.kashy}>{e.type === "c" ? <Coffre etat="ready" taille={150} /> : <KashyDessin humeur="happy" taille={150} accessoire={j.acc} skin={j.skin} />}</View>
      </CarteNuit>
    );
  } else {
    heros = (
      <CarteNuit style={{ gap: 10 }}>
        <Text style={st.h2}>{t("Parcours terminé !")}</Text>
        <Text style={st.hd}>{t("Rejoue les missions, tente le simulateur ou défie tes potes.")}</Text>
        <Bouton type="or" titre={t("Jouer une mission")} onPress={() => router.push("/jouer")} />
      </CarteNuit>
    );
  }

  // « Garde ta flamme ! » si on n'a pas encore joué aujourd'hui.
  const flamme = !j.days[dstr(0)] && n > 0 ? (
    <View style={st.warn}>
      <IcFlamme couleur={C.orFonce} taille={20} />
      <Text style={st.warnTx}>
        <Text style={{ fontFamily: F.noir }}>{t("Garde ta flamme !")} </Text>
        {j.jk ? t(j.jk > 1 ? "§1 jokers te protègent si tu rates un jour." : "1 joker te protège si tu rates un jour.", j.jk) : t("Joue aujourd'hui pour garder ta série.")} {t("Tes niveaux ne baissent jamais.")}
      </Text>
    </View>
  ) : null;

  // Rappel de sauvegarde (bkBanner) : après 3 leçons, puis chaque semaine s'il y a du nouveau.
  const maintenant = Date.now();
  const sauvegarde = leconsFaites(j) >= 3 && !(j.bkLater && maintenant - j.bkLater < 3 * 864e5) && (!j.bk || (maintenant - j.bk > 7 * 864e5 && (j.xpTot || j.xp) > (j.bkXp || 0) + 30));

  let lvPrecedent = -1;
  return (
    <Ecran>
      {flamme}
      <View style={{ gap: 4 }}>
        <Titre trait={false}>{t(Object.keys(j.days).length > 1 ? "Bon retour !" : "C'est parti !")}</Titre>
        <Sous>{t("Niveau §1", nv.n)} · {t(nv.rang)}. {nv.suivant ? t("Encore §1 XP pour le niveau §2.", nv.suivant - j.xp, nv.n + 1) : t("Niveau maximum atteint.")}</Sous>
      </View>

      {heros}

      {sauvegarde ? <BanniereSauvegarde /> : null}

      <View style={st.sec}><Text style={st.secT} accessibilityRole="header">{t("Ta journée")}</Text><Text style={st.secS}>{t("§1 sur 3", faitsJour)}</Text></View>
      <View style={{ gap: 8 }}>
        <Jour ok={joueAujourdhui} icone={<IcFlamme couleur={joueAujourdhui ? C.orFonce : C.doux} taille={22} />} titre={t("Garde ta flamme")}
          sous={joueAujourdhui ? t(n > 1 ? "Série de §1 jours" : "Série de 1 jour", n) : t("Fais un épisode aujourd'hui")} onPress={() => (cur ? aller(cur.e) : router.push("/apprendre"))} />
        <Jour ok={defi} icone={<IcEtoile couleur={C.bleu} taille={22} />} titre={t("Défi du jour")} sous={defi ? t("Fait") : t("Une question, 30 secondes")} onPress={() => router.push("/jour")} />
        <Jour ok={qFaites >= qs.length} icone={<Text style={st.anneau}>{qFaites}/{qs.length}</Text>} titre={t("Quêtes du jour")}
          sous={coffreOuvert(j) ? t("Coffre ouvert") : qFaites >= qs.length ? t("Coffre prêt") : t("Gagne le coffre du jour")} onPress={() => router.push("/jour")} />
        <Pressable onPress={() => router.push("/entrainement")} accessibilityRole="button" style={({ pressed }) => [st.train, pressed && { opacity: 0.85 }]}>
          <IcEtoile couleur={C.or2} taille={18} /><Text style={st.trainT}>{t("Entraînement rapide")}</Text><Text style={st.trainS}>{t(nv.rang)}</Text>
        </Pressable>
      </View>

      <View style={st.sec}><Text style={st.secT} accessibilityRole="header">{t("Ton parcours")}</Text><Text style={st.secS}>{t("Un monde après l'autre.")}</Text></View>
      {mondes.filter(w => w.monde.lv <= Math.max(curLv, ouvert)).map(w => {
        const enTete = w.monde.lv !== lvPrecedent ? (lvPrecedent = w.monde.lv, (
          <View style={st.cycle}>
            <Text style={st.cycleK}>{t("Cycle §1", w.monde.lv + 1)} · {t(CYCLES[w.monde.lv]?.who ?? "")}</Text>
            <Text style={st.cycleT}>{t(CYCLES[w.monde.lv]?.n ?? "")}</Text>
          </View>
        )) : null;
        const estCur = cur?.m === w, fini = w.nd >= w.nt;
        const statut = w.verrou ? "Verrouillé" : fini ? "Exploré" : estCur ? "À toi de jouer" : w.nd ? "En cours" : "";
        return (
          <View key={w.monde.id} style={{ gap: 8 }}>
            {enTete}
            <Pressable onPress={() => router.push("/apprendre")} accessibilityRole="button" accessibilityLabel={`${t(w.monde.t)}. ${statut ? t(statut) + ". " : ""}${t("§1 sur §2 terminés", w.nd, w.nt)}`}
              style={({ pressed }) => [st.monde, estCur && st.mondeCur, w.verrou && { opacity: 0.6 }, pressed && { opacity: 0.85 }]}>
              <SVG xml={wShield(w.monde.c, w.numero, 40, w.verrou)} l={40} h={46} />
              <View style={{ flex: 1, gap: 2 }}>
                {statut ? <Text style={[st.statut, estCur && { color: C.orTexte }]}>{t(statut)}</Text> : null}
                <Text style={st.mondeT}>{t(w.monde.t)}</Text>
                <Text style={st.mondeS} numberOfLines={1}>{t(V5_SUB[w.monde.id] ?? "")}</Text>
                <Barre part={w.nd / Math.max(1, w.nt)} h={4} couleur={fini ? C.orFonce : C.bleu} />
              </View>
              {w.verrou ? <IcCadenas couleur={C.doux} taille={18} /> : <Text style={st.compte}>{w.nd}/{w.nt}</Text>}
            </Pressable>
          </View>
        );
      })}

      <Pressable onPress={() => router.push("/jouer")} accessibilityRole="button" style={({ pressed }) => [pressed && { opacity: 0.9 }]}>
        <CarteNuit style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={st.k}>{t("Salle de jeux")}</Text>
            <Text style={[st.h2, { fontSize: 22 }]}>{t("Envie de jouer ?")}</Text>
            <Text style={st.hd2}>{t("Simulateur, arcade, missions, ligue et chat.")}</Text>
          </View>
          <KashyDessin humeur="happy" taille={64} tenue="gamer" />
        </CarteNuit>
      </Pressable>

      <Pressable onPress={() => Linking.openURL(YT_URL)} accessibilityRole="link" style={({ pressed }) => [st.yt, pressed && { opacity: 0.9 }]}>
        <View style={st.ytI}><Text style={{ color: "#fff", fontSize: 16 }}>▶</Text></View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={st.ytK}>{t("Kashy sur YouTube")}</Text>
          <Text style={st.mondeT}>{t("Une minute pour piger l'argent")}</Text>
          <Text style={st.mondeS}>{t("Arnaques, Bourse, budget : une nouvelle vidéo chaque semaine.")}</Text>
        </View>
        <Text style={st.ytG}>{t("Voir la chaîne")}</Text>
      </Pressable>

      <View style={st.sec}><Text style={st.secT} accessibilityRole="header">{t("Ta team")}</Text><Text style={st.secS}>{t("Grimpe avec tes potes.")}</Text></View>
      <Carte style={{ gap: 10 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <SVG xml={cupSVG(L.tier, 46)} l={46} h={46} />
          <View style={{ flex: 1 }}>
            <Text style={st.mondeS}>{t("Ligue")}</Text>
            <Text style={st.mondeT}>{t(LIGUES[L.tier].n)}</Text>
            <Text style={st.mondeS}>{t("§1 XP ce cycle", Math.round(L.cx || 0))}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <View style={{ flex: 1 }}><Bouton titre={t("Classement")} onPress={() => router.push({ pathname: "/jouer", params: { vue: "ligue" } })} /></View>
          <View style={{ flex: 1 }}><Bouton type="lien" titre={t("Chat")} onPress={() => router.push({ pathname: "/jouer", params: { vue: "amis" } })} /></View>
        </View>
      </Carte>

      <Petit>{t("Simulation pédagogique, sans argent réel et sans conseil en investissement. Les prix sont arrondis et approximatifs, hors dividendes. Les performances passées ne préjugent pas des performances futures.")}</Petit>
    </Ecran>
  );
}

function BanniereSauvegarde() {
  const { changer } = useJoueur();
  const t = useT();
  return (
    <View style={st.bk}>
      <Text style={st.bkT}><Text style={{ fontFamily: F.noir }}>{t("Garde ta progression")} </Text>{t("Copie ton code de sauvegarde : il te permet de tout récupérer sur un autre téléphone ou sur le site.")}</Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <View style={{ flex: 1 }}><Bouton titre={t("Sauvegarder")} onPress={() => router.push({ pathname: "/moi", params: { vue: "reglages" } })} /></View>
        <View style={{ flex: 1 }}><Bouton type="lien" titre={t("Plus tard")} onPress={() => changer({ bkLater: Date.now() })} /></View>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  k: { fontFamily: F.noir, fontSize: 12.5, letterSpacing: 0.25, color: C.or2 },
  h2: { fontFamily: F.titre, fontSize: 26, lineHeight: 29, letterSpacing: -0.4, color: "#fff" },
  hd: { fontFamily: F.corps, fontSize: 13.6, lineHeight: 19, color: C.surNuit, width: "62%" },
  hd2: { fontFamily: F.corps, fontSize: 13.6, lineHeight: 19, color: C.surNuit },
  meta: { flexDirection: "row", flexWrap: "wrap", gap: 6, width: "62%" },
  puce: { fontFamily: F.gras, fontSize: 11.5, color: "#fff", backgroundColor: "rgba(255,255,255,0.08)", borderWidth: 1, borderColor: "rgba(255,255,255,0.13)", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, overflow: "hidden" },
  puceIc: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(255,255,255,0.08)", borderWidth: 1, borderColor: "rgba(255,255,255,0.13)", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2 },
  puceTx: { fontFamily: F.gras, fontSize: 11.5, color: "#fff" },
  hp: { fontFamily: F.corps, fontSize: 12.5, color: C.surNuit },
  hn: { fontFamily: F.corps, fontSize: 12.5, color: C.surNuit, width: "60%" },
  kashy: { position: "absolute", right: -6, bottom: -6 },
  warn: { flexDirection: "row", gap: 10, alignItems: "center", backgroundColor: "#FFF4D6", borderWidth: 1, borderColor: C.or, borderRadius: 14, padding: 12 },
  warnTx: { flex: 1, fontFamily: F.corps, fontSize: 14, lineHeight: 20, color: C.encre },
  sec: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginTop: 6 },
  secT: { fontFamily: F.titre, fontSize: 22, color: C.encre },
  secS: { fontFamily: F.demi, fontSize: 13, color: C.doux },
  jour: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1, borderColor: C.ligne, padding: 12, minHeight: 60 },
  jourOk: { borderColor: C.or, backgroundColor: "#FFFBEF" },
  coche: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: C.ligne, alignItems: "center", justifyContent: "center" },
  jourIc: { width: 36, alignItems: "center" },
  jourT: { fontFamily: F.noir, fontSize: 15, color: C.encre },
  jourS: { fontFamily: F.demi, fontSize: 12.5, color: C.doux },
  anneau: { fontFamily: F.noir, fontSize: 12, color: C.bleu, borderWidth: 2.5, borderColor: C.bleu, borderRadius: 18, width: 36, height: 36, textAlign: "center", lineHeight: 31 },
  fleche: { fontFamily: F.noir, fontSize: 22, color: C.bleu },
  train: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: C.encre, borderRadius: 14, borderBottomWidth: 3, borderBottomColor: C.orFonce, paddingHorizontal: 14, paddingVertical: 12, minHeight: 48 },
  trainT: { flex: 1, fontFamily: F.noir, fontSize: 15, color: "#fff" },
  trainS: { fontFamily: F.gras, fontSize: 12.5, color: C.or2 },
  cycle: { gap: 1, marginTop: 4 },
  cycleK: { fontFamily: F.noir, fontSize: 12, color: C.orTexte },
  cycleT: { fontFamily: F.titre, fontSize: 18, color: C.encre },
  monde: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1.5, borderColor: C.ligne, padding: 12 },
  mondeCur: { borderColor: C.or, backgroundColor: "#FFFBEF" },
  statut: { fontFamily: F.noir, fontSize: 11.5, color: C.bleu },
  mondeT: { fontFamily: F.noir, fontSize: 15.5, color: C.encre },
  mondeS: { fontFamily: F.corps, fontSize: 13, lineHeight: 18, color: C.doux },
  compte: { fontFamily: F.noir, fontSize: 13, color: C.doux },
  yt: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1, borderColor: C.ligne, padding: 12 },
  ytI: { width: 42, height: 42, borderRadius: 12, backgroundColor: "#E5484D", alignItems: "center", justifyContent: "center" },
  ytK: { fontFamily: F.noir, fontSize: 12, color: "#B4232A" },
  ytG: { fontFamily: F.noir, fontSize: 12.5, color: C.bleu },
  bk: { gap: 10, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1.5, borderColor: C.bleu, padding: 14 },
  bkT: { fontFamily: F.corps, fontSize: 14, lineHeight: 20, color: C.encre },
});

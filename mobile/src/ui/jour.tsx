// Les rendez-vous du jour : défi du jour, quêtes, coffre, et les messages en haut de l'écran.
import { useEffect, useRef, useState } from "react";
import { Animated, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { niveau } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { coffreOuvert, defiDuJour, defiFait, quetes } from "@/etat/regles";
import { Coffre } from "./dessin";
import { IcOk } from "./icones";
import { Barre, Bouton, C, Carte, F, Petit, Section, Texte, useT } from "./kit";

// ---- Messages en haut de l'écran (3 au plus) ----
export function Messages() {
  const { messages } = useJoueur();
  const t = useT();
  const haut = useSafeAreaInsets().top;
  if (!messages.length) return null;
  return (
    <View pointerEvents="none" style={[st.msgs, { top: haut + 8 }]} accessibilityLiveRegion="polite">
      {messages.map(m => {
        const [phrase, valeur] = m.texte.split("|");
        return <Text key={m.id} style={st.msg}>{valeur !== undefined ? t(phrase, isNaN(+valeur) ? t(valeur) : valeur) : t(phrase)}</Text>;
      })}
    </View>
  );
}

// ---- Défi du jour ----
export function DefiDuJour() {
  const { j, repondreDefi } = useJoueur();
  const t = useT();
  const q = defiDuJour(j, niveau(j.xp).n);
  const a = defiFait(j) ? j.daily : null;
  return (
    <Carte>
      <Section titre={t("Défi du jour")} />
      <Texte style={{ fontFamily: F.gras }}>{t(q.q)}</Texte>
      <View style={{ gap: 8 }}>
        {q.o.map((o, i) => {
          const bon = a && i === q.g, faux = a && i === a.pick && !a.ok;
          return (
            <Pressable key={i} disabled={!!a} onPress={() => repondreDefi(i)} accessibilityRole="button" accessibilityState={{ disabled: !!a, selected: !!a && i === a.pick }}
              style={[st.opt, bon && { backgroundColor: C.okFond, borderColor: C.ok }, faux && { backgroundColor: C.koFond, borderColor: C.ko }]}>
              <Text style={[st.optTx, bon && { color: C.okTexte }, faux && { color: C.koTexte }]}>{t(o)}</Text>
            </Pressable>
          );
        })}
      </View>
      {a ? (
        <View style={{ gap: 4 }}>
          <Texte style={{ fontFamily: F.noir, color: a.ok ? C.okTexte : C.koTexte }}>{a.ok ? t("Bien joué !") : t("Pas tout à fait.")}</Texte>
          <Petit style={{ fontFamily: F.corps, fontSize: 14, lineHeight: 20 }}>{t(q.why)}</Petit>
          <Petit>{t("Reviens demain pour un nouveau défi.")}</Petit>
        </View>
      ) : (
        <Petit>{t("Une question, 30 secondes")}</Petit>
      )}
    </Carte>
  );
}

// ---- Quêtes du jour et coffre ----
export function QuetesDuJour() {
  const { j, ouvrirCoffre } = useJoueur();
  const t = useT();
  const [fete, setFete] = useState(false);
  const qs = quetes(j), toutes = qs.every(x => x.done), ouvert = coffreOuvert(j);
  return (
    <Carte>
      <Section titre={t("Quêtes du jour")} />
      {qs.map(x => (
        <View key={x.id} style={st.quete}>
          <View style={[st.rond, x.done && { backgroundColor: C.or, borderColor: C.orFonce }]}>{x.done ? <IcOk couleur={C.encre} taille={14} /> : null}</View>
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={[st.qt, x.done && { color: C.doux }]}>{t(x.t)}</Text>
            <Barre part={x.v / x.need} couleur={x.done ? C.orFonce : C.bleu} h={5} />
          </View>
          <Text style={st.qv}>{x.v} / {x.need}{x.unite ? " " + x.unite : ""}</Text>
        </View>
      ))}
      <View style={st.coffre}>
        <Coffre etat={ouvert ? "open" : toutes ? "ready" : "locked"} taille={96} />
        <View style={{ flex: 1, gap: 6 }}>
          <Texte style={{ fontFamily: F.noir }}>{t("Coffre du jour")}</Texte>
          <Petit style={{ fontFamily: F.corps, fontSize: 13.5, lineHeight: 19 }}>
            {ouvert ? t("Ouvert aujourd'hui (+30 XP). Reviens demain pour de nouvelles quêtes !") : toutes ? t("Tes 3 quêtes sont terminées !") : t("Termine les 3 quêtes pour l'ouvrir.")}
          </Petit>
          {toutes && !ouvert ? <Bouton type="or" titre={t("Ouvrir le coffre (+30 XP)")} onPress={() => { if (ouvrirCoffre()) setFete(true); }} /> : null}
        </View>
      </View>
      <OuvertureCoffre visible={fete} fermer={() => setFete(false)} />
    </Carte>
  );
}

// Fenêtre d'ouverture : le coffre tombe, s'ouvre, puis les XP s'affichent (comme chestModalHTML).
function OuvertureCoffre({ visible, fermer }: { visible: boolean; fermer: () => void }) {
  const t = useT();
  const chute = useRef(new Animated.Value(0)).current;
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => {
    if (!visible) return;
    setOuvert(false); chute.setValue(0);
    Animated.spring(chute, { toValue: 1, useNativeDriver: true, friction: 5 }).start();
    const id = setTimeout(() => setOuvert(true), 900);
    return () => clearTimeout(id);
  }, [visible]);
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={fermer}>
      <View style={st.voile}>
        <View style={st.boite} accessibilityViewIsModal>
          <Animated.View style={{ transform: [{ translateY: chute.interpolate({ inputRange: [0, 1], outputRange: [-160, 0] }) }, { scale: chute.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }}>
            <Coffre etat={ouvert ? "open" : "ready"} taille={200} />
          </Animated.View>
          <Text style={st.boiteT} accessibilityRole="header">{t("Coffre du jour")}</Text>
          <Text style={[st.boiteXp, { opacity: ouvert ? 1 : 0 }]}>+30 XP</Text>
          <Petit style={{ textAlign: "center", color: C.surNuit }}>{t("Tes 3 quêtes sont faites. Reviens demain pour un nouveau coffre.")}</Petit>
          <Bouton type="or" titre={t("Super !")} onPress={fermer} style={{ alignSelf: "stretch" }} />
        </View>
      </View>
    </Modal>
  );
}

// Petit résumé pour l'accueil.
export function ResumeDuJour({ ouvrir }: { ouvrir: () => void }) {
  const { j } = useJoueur();
  const t = useT();
  const qs = quetes(j), faites = qs.filter(x => x.done).length, ouvert = coffreOuvert(j);
  return (
    <Pressable onPress={ouvrir} accessibilityRole="button" style={st.resume}>
      <Coffre etat={ouvert ? "open" : faites === qs.length ? "ready" : "locked"} taille={64} />
      <View style={{ flex: 1, gap: 3 }}>
        <Text style={st.qt}>{t("Ta journée")}</Text>
        <Petit>{t("Défi du jour")} : {defiFait(j) ? t("Fait") : t("À faire")} · {t("Quêtes")} {faites}/{qs.length}</Petit>
        <Barre part={faites / qs.length} couleur={C.orFonce} h={5} />
      </View>
      <Text style={st.fleche}>›</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  msgs: { position: "absolute", left: 0, right: 0, alignItems: "center", gap: 6, zIndex: 50 },
  msg: { fontFamily: F.gras, fontSize: 14, color: "#fff", backgroundColor: C.encre, borderColor: C.or, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8, overflow: "hidden", maxWidth: 360 },
  opt: { borderWidth: 1.5, borderColor: C.ligne, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, backgroundColor: C.carte, minHeight: 48, justifyContent: "center" },
  optTx: { fontFamily: F.demi, fontSize: 15, color: C.encre },
  quete: { flexDirection: "row", alignItems: "center", gap: 10 },
  rond: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: C.ligne, alignItems: "center", justifyContent: "center" },
  qt: { fontFamily: F.gras, fontSize: 15, color: C.encre },
  qv: { fontFamily: F.gras, fontSize: 12.5, color: C.doux, minWidth: 54, textAlign: "right" },
  coffre: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4, paddingTop: 12, borderTopWidth: 1, borderTopColor: C.ligne },
  voile: { flex: 1, backgroundColor: "rgba(12,27,58,0.72)", alignItems: "center", justifyContent: "center", padding: 24 },
  boite: { width: "100%", maxWidth: 360, backgroundColor: C.encre, borderRadius: 22, borderWidth: 1, borderColor: C.or, padding: 22, alignItems: "center", gap: 10 },
  boiteT: { fontFamily: F.titre, fontSize: 24, color: "#fff" },
  boiteXp: { fontFamily: F.noir, fontSize: 30, color: C.or2 },
  resume: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1, borderColor: C.ligne, padding: 12, minHeight: 64 },
  fleche: { fontFamily: F.noir, fontSize: 26, color: C.bleu },
});

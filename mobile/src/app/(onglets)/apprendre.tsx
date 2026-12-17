// Apprendre, comme sur le site : la progression, puis chaque cycle avec ses mondes et ses leçons.
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { CYCLES, LECONS, MONDES, NUMERO, VIDEO_DE_LECON, leconsDuMonde, mondeDeLecon } from "@/contenu";
import { cycleOuvert, etapeFaite, leconFaite, leconVerrouillee, leconsReussies, mondeFini, prochaineLecon, useJoueur } from "@/etat/joueur";
import { mission } from "@/etat/missions";
import { Coffre } from "@/ui/dessin";
import { Badge, Barre, C, Carte, Ecran, F, Petit, Texte, Titre, useT } from "@/ui/kit";
import { IcCadenas, IcLecture, IcOk } from "@/ui/icones";
import { Dictionnaire, Fiches, Journal } from "@/ui/explorer";

// Les 4 rubriques d'Apprendre, comme les puces du site : Leçons, Dictionnaire, Actions & ETF, Actus.
const RUBRIQUES = [["lecons", "Leçons"], ["dico", "Dictionnaire"], ["fiches", "Actions & ETF"], ["actus", "Actus"]] as const;
type Rubrique = (typeof RUBRIQUES)[number][0];

export default function Apprendre() {
  const t = useT();
  const [vue, setVue] = useState<Rubrique>("lecons");
  return (
    <Ecran>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist" contentContainerStyle={st.puces} style={{ flexGrow: 0, marginHorizontal: -16 }}>
        {RUBRIQUES.map(([k, nom]) => (
          <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: vue === k }} onPress={() => setVue(k)} style={[st.puce, vue === k && st.puceOn]}>
            <Text style={[st.puceTx, vue === k && { color: C.or2 }]}>{t(nom)}</Text>
          </Pressable>
        ))}
      </ScrollView>
      {vue === "lecons" ? <><Titre>{t("Apprendre la finance")}</Titre><Parcours /></> : vue === "dico" ? <Dictionnaire /> : vue === "fiches" ? <Fiches /> : <Journal />}
    </Ecran>
  );
}

// Le coffre d'un monde : +25 XP quand toutes ses étapes sont faites.
function CoffreMonde({ id, pret, ouvert }: { id: string; pret: boolean; ouvert: boolean }) {
  const { ouvrirCoffreMonde } = useJoueur();
  const t = useT();
  return (
    <Pressable disabled={!pret || ouvert} onPress={() => ouvrirCoffreMonde(id)} accessibilityRole="button" accessibilityState={{ disabled: !pret || ouvert }}
      accessibilityLabel={`${t("Coffre de l'unité")}. ${ouvert ? t("Ouvert") : pret ? "+25 XP" : t("Termine le monde pour l'ouvrir.")}`}
      style={[st.lecon, pret && !ouvert && st.leconNext, { paddingVertical: 6 }]}>
      <Coffre etat={ouvert ? "open" : pret ? "ready" : "locked"} taille={52} />
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={st.titreLecon}>{t("Coffre de l'unité")}</Text>
        <Text style={st.statut}>{ouvert ? t("Ouvert") : pret ? t("Touche pour l'ouvrir : +25 XP") : t("Termine le monde pour l'ouvrir.")}</Text>
      </View>
    </Pressable>
  );
}

function Parcours() {
  const { j } = useJoueur();
  const t = useT();
  const ouvert = cycleOuvert(j);
  const suivante = prochaineLecon(j);
  const [deplies, setDeplies] = useState<Record<number, boolean>>({ [mondeDeLecon(suivante ?? 0)?.lv ?? 0]: true });
  const vues = Object.keys(j.fait).filter(c => c.startsWith("vid:")).length;
  const nbVideos = new Set(Object.values(VIDEO_DE_LECON)).size;

  return (
    <>

      <Carte style={{ borderColor: C.encre, gap: 8 }}>
        <View style={st.ligne}>
          <Texte style={{ fontFamily: F.gras }}>{t("Ta progression")}</Texte>
          <Badge>{t("§1 / §2 leçons", leconsReussies(j), LECONS.length)}</Badge>
        </View>
        <Barre part={leconsReussies(j) / LECONS.length} />
        <Text style={st.aide}>
          {t("Lis la leçon, puis réponds à la question : +10 XP si tu réussis.")} {t("§1 / §2 vidéos vues.", vues, nbVideos)}
        </Text>
      </Carte>

      {CYCLES.map((cy, c) => {
        const ferme = c > ouvert;
        const lecons = MONDES.filter(m => m.lv === c).flatMap(leconsDuMonde);
        const ouvre = !ferme && !!deplies[c];
        return (
          <View key={cy.n} style={[st.cycle, ferme && { opacity: 0.75 }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: ouvre, disabled: ferme }}
              disabled={ferme}
              onPress={() => setDeplies(d => ({ ...d, [c]: !d[c] }))}
              style={st.tete}
            >
              <View style={{ flex: 1 }}>
                <Text style={st.qui}>{t("Cycle §1", c + 1)} · {t(cy.who)}</Text>
                <Text style={st.nom}>{t(cy.n)}</Text>
              </View>
              <Badge>{lecons.filter(k => leconFaite(j, k)).length} / {lecons.length}</Badge>
              <View style={st.rond}>
                {ferme ? <IcCadenas couleur={C.bleu} taille={15} /> : <Text style={st.rondTx}>{ouvre ? "−" : "+"}</Text>}
              </View>
            </Pressable>
            {ferme ? <Petit>{t("Termine le cycle §1 pour ouvrir ce monde.", c)}</Petit> : null}

            {ouvre ? MONDES.filter(m => m.lv === c).map(m => {
              const ks = leconsDuMonde(m);
              return (
                <View key={m.id} style={{ gap: 8, marginTop: 6 }}>
                  <View style={st.ligne}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, flex: 1 }}>
                      <View style={[st.point, { backgroundColor: m.c }]} />
                      <Text style={st.monde}>{t(m.t)}</Text>
                    </View>
                    <Text style={st.compte}>{ks.filter(k => leconFaite(j, k)).length} / {ks.length}</Text>
                  </View>
                  {ks.map(k => {
                    const fait = leconFaite(j, k), verrou = leconVerrouillee(j, k), next = k === suivante;
                    const video = !!VIDEO_DE_LECON[String(k)];
                    return (
                      <Pressable
                        key={k}
                        accessibilityRole="button"
                        accessibilityLabel={`${t("Leçon §1", NUMERO[k])} : ${t(LECONS[k].t)}`}
                        disabled={verrou}
                        onPress={() => router.push({ pathname: "/lecon/[k]", params: { k: String(k) } })}
                        style={({ pressed }) => [st.lecon, next && st.leconNext, pressed && { opacity: 0.8 }]}
                      >
                        <View style={[st.num, fait ? st.numFait : next ? st.numNext : null]}>
                          {fait ? <IcOk couleur="#5B3B00" taille={18} /> : <Text style={[st.numTx, next && { color: C.encre }]}>{NUMERO[k]}</Text>}
                        </View>
                        <View style={{ flex: 1, gap: 1 }}>
                          <Text style={st.titreLecon}>{t(LECONS[k].t)}</Text>
                          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                            <Text style={st.statut}>{fait ? t("Réussie") : next ? t("À faire maintenant") : "+10 XP"}</Text>
                            {video ? <IcLecture couleur={C.doux} taille={13} /> : null}
                          </View>
                        </View>
                        <View style={st.plus}><Text style={st.plusTx}>+</Text></View>
                      </Pressable>
                    );
                  })}
                  {m.nodes.filter(n => n[0] === "m").map(n => {
                    const mi = mission(String(n[1]));
                    if (!mi) return null;
                    const fait = !!j.fait["sc:" + mi.id];
                    return (
                      <Pressable key={mi.id} accessibilityRole="button" accessibilityLabel={`${t("Mission")} : ${t(mi.title)}`}
                        onPress={() => router.push({ pathname: "/mission/[id]", params: { id: mi.id } })} style={({ pressed }) => [st.lecon, pressed && { opacity: 0.8 }]}>
                        <View style={[st.num, fait ? st.numFait : { backgroundColor: C.encre }]}>
                          {fait ? <IcOk couleur="#5B3B00" taille={18} /> : <Text style={[st.numTx, { color: C.or2, fontSize: 11 }]}>{/^\d+$/.test(mi.id) ? mi.id : "₿"}</Text>}
                        </View>
                        <View style={{ flex: 1, gap: 1 }}>
                          <Text style={st.titreLecon}>{t(mi.title)}</Text>
                          <Text style={st.statut}>{t("Mission")} · {fait ? t("Terminée") : "+20 XP"}</Text>
                        </View>
                        <View style={st.plus}><Text style={st.plusTx}>+</Text></View>
                      </Pressable>
                    );
                  })}
                  {m.nodes.filter(n => n[0] === "s" || n[0] === "r").map(n => {
                    const fait = etapeFaite(j, n as [string, string]), sim = n[0] === "s";
                    const sous = sim ? "Simulateur" : j.flags.rivalwin ? "Rival battu" : (j.nseas || 0) ? `${j.nseas} saison sur 2 · ou bats-le` : "2 saisons face à lui, ou bats-le";
                    return (
                      <Pressable key={n[0]} accessibilityRole="button" onPress={() => router.push("/simulateur")} style={({ pressed }) => [st.lecon, pressed && { opacity: 0.8 }]}>
                        <View style={[st.num, fait ? st.numFait : { backgroundColor: C.encre }]}>
                          {fait ? <IcOk couleur="#5B3B00" taille={18} /> : <Text style={[st.numTx, { color: C.or2 }]}>{sim ? "€" : "IA"}</Text>}
                        </View>
                        <View style={{ flex: 1, gap: 1 }}>
                          <Text style={st.titreLecon}>{t(sim ? "Ton premier portefeuille" : "Défier le rival IA")}</Text>
                          <Text style={st.statut}>{t(sous)}</Text>
                        </View>
                        <View style={st.plus}><Text style={st.plusTx}>+</Text></View>
                      </Pressable>
                    );
                  })}
                  <CoffreMonde id={m.id} pret={mondeFini(j, m)} ouvert={!!j.fait["unit:" + m.id]} />
                </View>
              );
            }) : null}
          </View>
        );
      })}
    </>
  );
}

const ombre = { shadowColor: "#1B1F5E", shadowOpacity: 0.16, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 2 };
const st = StyleSheet.create({
  puces: { flexDirection: "row", gap: 8, paddingHorizontal: 16 },
  puce: { borderRadius: 10, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 12, paddingVertical: 8, minHeight: 40, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.noir, fontSize: 13.5, color: C.encre },
  ligne: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  aide: { fontFamily: F.corps, fontSize: 14, lineHeight: 21, color: C.doux },
  cycle: { backgroundColor: C.carte, borderRadius: 20, borderWidth: 1, borderColor: C.ligne, paddingHorizontal: 16, paddingVertical: 14, gap: 4, ...ombre },
  tete: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 44 },
  qui: { fontFamily: F.noir, fontSize: 11.5, letterSpacing: 0.6, color: C.bleu, textTransform: "uppercase" },
  nom: { fontFamily: F.gras, fontSize: 17.5, color: C.doux },
  rond: { width: 26, height: 26, borderRadius: 13, backgroundColor: C.pale, alignItems: "center", justifyContent: "center" },
  rondTx: { fontFamily: F.noir, fontSize: 15, color: C.bleu, marginTop: -1 },
  point: { width: 10, height: 10, borderRadius: 5 },
  monde: { fontFamily: F.gras, fontSize: 16.5, color: C.encre },
  compte: { fontFamily: F.demi, fontSize: 14, color: C.doux },
  lecon: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.carte, borderRadius: 16, borderWidth: 1, borderColor: C.ligne, paddingHorizontal: 14, paddingVertical: 12, minHeight: 68, ...ombre },
  leconNext: { borderColor: C.or, borderWidth: 2, shadowColor: C.or, shadowOpacity: 0.35, shadowRadius: 6, shadowOffset: { width: 0, height: 0 } },
  num: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.bleu, alignItems: "center", justifyContent: "center" },
  numFait: { backgroundColor: "#F5AE12", borderWidth: 2, borderColor: "#FFD45E" },
  numNext: { backgroundColor: C.or },
  numTx: { fontFamily: F.noir, fontSize: 14, color: "#fff" },
  titreLecon: { fontFamily: F.gras, fontSize: 16, lineHeight: 21, color: C.encre },
  statut: { fontFamily: F.demi, fontSize: 12, color: C.doux },
  plus: { width: 26, height: 26, borderRadius: 13, backgroundColor: C.pale, alignItems: "center", justifyContent: "center" },
  plusTx: { fontFamily: F.noir, fontSize: 14, color: C.bleu, marginTop: -1 },
});

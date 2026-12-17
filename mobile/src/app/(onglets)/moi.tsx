// Moi, comme sur le site : deux onglets, Récompenses (le rang) et Réglages.
import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Alert, Platform, Pressable, Share, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { CYCLES, LECONS, VIDEO_DE_LECON, niveau } from "@/contenu";
import { leconsReussies, serie, useJoueur, type Joueur, type Langue } from "@/etat/joueur";
import { BADGES, RECOMPENSES, SUCCES, leconsFaites } from "@/etat/regles";
import { ecrireCode } from "@/etat/sauvegarde";
import { HEURES, autoriser } from "@/etat/rappels";
import { activerSons, bruit } from "@/ui/sons";
import { KashyDessin, SKINS } from "@/ui/dessin";
import { IcCadenas, IcOk } from "@/ui/icones";
import { QuetesDuJour } from "@/ui/jour";
import { Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Petit, Section, Texte, Titre, useT } from "@/ui/kit";

// Couleurs de Kashy : celles du Pass Saison s'ouvrent après 10 leçons réussies,
// celles des événements et de la ligue seulement si le site les a déjà données.
const couleurOuverte = (j: Joueur, k: (typeof SKINS)[number]) => {
  if (j.toutOuvert || !k.how) return true;
  if (k.pass) return leconsFaites(j) >= 10;
  const ev = (j.site.evown ?? {}) as Record<string, unknown>;
  return !!ev[k.id];
};

const LANGUES: [Langue, string, string][] = [["fr", "🇫🇷", "Français"], ["en", "🇬🇧", "English"], ["es", "🇪🇸", "Español"]];

export default function Moi() {
  const { j, changer, remettreAZero, importer } = useJoueur();
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const t = useT();
  // L'accueil peut ouvrir directement les Réglages (bannière de sauvegarde).
  const param = useLocalSearchParams<{ vue?: string }>().vue;
  const [vue, setVue] = useState<"rang" | "reglages">(param === "reglages" ? "reglages" : "rang");
  useEffect(() => { if (param === "reglages") setVue("reglages"); }, [param]);
  const nv = niveau(j.xp);
  const part = nv.suivant ? (j.xp - nv.debut) / (nv.suivant - nv.debut) : 1;
  const vues = Object.keys(j.fait).filter(c => c.startsWith("vid:")).length;

  const zero = () => {
    if (Platform.OS === "web") { if (globalThis.confirm?.(t("Tout effacer ?"))) remettreAZero(); return; }
    Alert.alert(t("Tout effacer ?"), t("Ta progression sera perdue."), [{ text: t("Annuler"), style: "cancel" }, { text: t("Effacer"), style: "destructive", onPress: remettreAZero }]);
  };

  const Choix = ({ on, onPress, children }: { on: boolean; onPress: () => void; children: React.ReactNode }) => (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress} style={[st.choix, on && st.choixOn]}>{children}</Pressable>
  );

  return (
    <Ecran>
      <View accessibilityRole="tablist" style={{ flexDirection: "row", gap: 8 }}>
        {([["rang", "Récompenses"], ["reglages", "Réglages"]] as const).map(([k, nom]) => (
          <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: vue === k }} onPress={() => setVue(k)} style={[st.puce, vue === k && st.puceOn]}>
            <Text style={[st.puceTx, vue === k && { color: C.or2 }]}>{t(nom)}</Text>
          </Pressable>
        ))}
      </View>

      {vue === "rang" ? (
        <>
          <CarteNuit style={{ gap: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <KashyDessin humeur="happy" taille={92} accessoire={j.acc} skin={j.skin} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={st.tonRang}>{t("Ton rang")}</Text>
                <Text style={st.rang}>{t("Niveau §1", nv.n)} · {t(nv.rang)}</Text>
                <Barre part={part} couleur={C.or} fond="rgba(255,255,255,0.15)" h={6} />
                {nv.suivant ? <Text style={st.encore}>{t("Encore §1 XP pour le niveau §2", nv.suivant - j.xp, nv.n + 1)}</Text> : null}
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              {[[`${leconsReussies(j)}/${LECONS.length}`, "Leçons"], [`${vues}/${new Set(Object.values(VIDEO_DE_LECON)).size}`, "Vidéos"], [String(j.xp), "XP"], [`${serie(j)} j`, "Série"]].map(([n, l]) => (
                <View key={l} style={st.tuile}><Text style={st.tuileN}>{n}</Text><Text style={st.tuileL}>{t(l)}</Text></View>
              ))}
            </View>
          </CarteNuit>
          <QuetesDuJour />

          <Carte>
            <Section titre={t("Accessoires de Kashy")} />
            <Petit>{t("Touche un accessoire débloqué pour l'équiper.")}</Petit>
            <View style={st.grille}>
              {RECOMPENSES.map(r => {
                const on = !!j.rw[r.id], porte = j.acc === r.id, [v, max, u] = r.prog(j);
                return (
                  <Pressable key={r.id} disabled={!on} onPress={() => changer({ acc: porte ? "" : r.id })} accessibilityRole="button"
                    accessibilityState={{ disabled: !on, selected: porte }} style={[st.objet, porte && st.choixOn, !on && { opacity: 0.75 }]}>
                    <KashyDessin humeur="happy" taille={64} accessoire={r.id} skin={j.skin} />
                    <Text style={st.objetN}>{t(r.n)}</Text>
                    {on ? <Text style={st.objetD}>{porte ? t("Équipé") : t("Débloqué")}</Text> : (
                      <>
                        <Text style={st.objetD}>{t(r.d)}</Text>
                        <View style={{ alignSelf: "stretch" }}><Barre part={v / max} h={4} /></View>
                        <Text style={st.objetD}>{v} / {max} {t(u)}</Text>
                      </>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </Carte>

          <Carte>
            <Section titre={t("Couleur de Kashy")} />
            <View style={st.grille}>
              {SKINS.map(k => {
                const ok = couleurOuverte(j, k), on = j.skin === k.id;
                return (
                  <Pressable key={k.id} disabled={!ok} onPress={() => changer({ skin: k.id })} accessibilityRole="button"
                    accessibilityLabel={t(k.n)} accessibilityState={{ disabled: !ok, selected: on }} style={[st.peau, on && st.choixOn]}>
                    <View style={{ opacity: ok ? 1 : 0.45 }}><KashyDessin taille={52} skin={k.id} /></View>
                    <Text style={st.objetN} numberOfLines={1}>{t(k.n)}</Text>
                    {!ok ? <View style={st.verrou}><IcCadenas couleur={C.doux} taille={13} /><Text style={st.objetD} numberOfLines={1}>{t(k.how ?? "")}</Text></View> : null}
                  </Pressable>
                );
              })}
            </View>
          </Carte>

          <Carte>
            <Section titre={t("Succès")} />
            {SUCCES.map(a => {
              const v = a.get(j), palier = a.tiers.filter(x => v >= x).length, cible = a.tiers[Math.min(palier, 2)];
              return (
                <View key={a.n} style={st.succes}>
                  <View style={{ flexDirection: "row", gap: 3 }}>
                    {[0, 1, 2].map(i => <View key={i} style={[st.etoile, i < palier && { backgroundColor: C.or, borderColor: C.orFonce }]} />)}
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={st.succesN}>{t(a.n)}</Text>
                    <Barre part={palier === 3 ? 1 : v / cible} h={4} couleur={palier === 3 ? C.orFonce : C.bleu} />
                  </View>
                  <Text style={st.objetD}>{palier === 3 ? t("Terminé") : `${v} / ${cible}`}</Text>
                </View>
              );
            })}
          </Carte>

          <Carte>
            <Section titre={t("Badges")} />
            <View style={st.grille}>
              {BADGES.map(b => {
                const on = !!j.badges[b.id];
                return (
                  <View key={b.id} style={[st.badge, on && { borderColor: C.or, backgroundColor: "#FFF8E1" }]} accessible accessibilityLabel={`${t(b.n)}. ${t(b.d)}. ${on ? t("Débloqué") : ""}`}>
                    <View style={[st.badgeRond, on && { backgroundColor: C.or, borderColor: C.orFonce }]}>{on ? <IcOk couleur={C.encre} taille={16} /> : <IcCadenas couleur={C.doux} taille={14} />}</View>
                    <Text style={st.objetN}>{t(b.n)}</Text>
                    <Text style={st.objetD}>{t(b.d)}</Text>
                  </View>
                );
              })}
            </View>
          </Carte>
        </>
      ) : (
        <>
          <Titre>{t("Réglages")}</Titre>
          <Carte>
            <Section titre={t("Langue")} />
            <View style={st.grille}>
              {LANGUES.map(([code, drapeau, nom]) => (
                <Choix key={code} on={j.langue === code} onPress={() => changer({ langue: code })}>
                  <Text style={st.choixTx}>{drapeau}  {nom}</Text>
                </Choix>
              ))}
            </View>
          </Carte>
          <Carte>
            <Section titre={t("Ma classe")} />
            <View style={st.grille}>
              {CYCLES.map((c, i) => (
                <Choix key={c.n} on={j.depart === i} onPress={() => changer({ depart: i })}>
                  <Text style={st.choixTx}>{t(c.who)}</Text>
                </Choix>
              ))}
            </View>
          </Carte>
          <Carte>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View style={{ flex: 1, gap: 2 }}>
                <Section titre={t("Sons et vibrations")} />
                <Texte style={{ color: C.doux, fontSize: 15 }}>{t("Bruitages des quiz, des récompenses et des nouveaux niveaux.")}</Texte>
              </View>
              <Switch value={j.sfx !== false} accessibilityLabel={t("Sons et vibrations")} trackColor={{ true: C.or, false: C.ligne }} thumbColor="#fff"
                onValueChange={v => { changer({ sfx: v }); if (v) { activerSons(true); bruit("ok"); } }} />
            </View>
          </Carte>
          {Platform.OS !== "web" ? (
            <Carte>
              <Section titre={t("Rappel quotidien")} />
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <Texte style={{ flex: 1, color: C.doux, fontSize: 15 }}>{t("Pour garder ta flamme allumée, choisis l'heure de ton rappel.")}</Texte>
                <Switch value={j.remN} accessibilityLabel={t("Rappel quotidien")} trackColor={{ true: C.or, false: C.ligne }} thumbColor="#fff"
                  onValueChange={async v => {
                    if (v && !(await autoriser())) { Alert.alert(t("Rappel quotidien"), t("Autorise les notifications de Kash Quest dans les réglages du téléphone.")); return; }
                    changer({ remN: v });
                  }} />
              </View>
              {j.remN ? (
                <View style={st.choix2}>
                  {HEURES.map(h => (
                    <Choix key={h} on={j.remH === h} onPress={() => changer({ remH: h })}><Text style={st.choixTx}>{h} h</Text></Choix>
                  ))}
                </View>
              ) : null}
              <Petit>{t("Pas de message si tu as déjà joué ce jour-là.")}</Petit>
            </Carte>
          ) : null}
          <Carte>
            <Section titre={t("Mode démo")} />
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Texte style={{ flex: 1, color: C.doux, fontSize: 15 }}>{t("Ouvre tous les cycles pour tout essayer.")}</Texte>
              <Switch value={j.toutOuvert} onValueChange={v => changer({ toutOuvert: v })} trackColor={{ true: C.or, false: C.ligne }} thumbColor="#fff" accessibilityLabel={t("Mode démo")} />
            </View>
          </Carte>
          <Carte>
            <Section titre={t("Sauvegarde")} />
            <Texte style={{ color: C.doux, fontSize: 15 }}>{t("Ton code garde toute ta progression. Il marche aussi sur kashquest.fr (Moi, Réglages).")}</Texte>
            <Bouton titre={t("Partager mon code")} onPress={() => { Share.share({ message: ecrireCode(j) }); changer({ bk: Date.now(), bkXp: j.xpTot || j.xp }); }} />
            <TextInput value={code} onChangeText={x => { setCode(x); setCodeMsg(""); }} placeholder="KQ1.…" placeholderTextColor={C.doux}
              autoCapitalize="none" autoCorrect={false} multiline style={st.champ} accessibilityLabel={t("Colle ton code ici")} />
            <Bouton type="or" titre={t("Reprendre ma progression")} desactive={!code.trim()} onPress={() => {
              const ok = importer(code);
              setCodeMsg(ok ? t("Progression récupérée !") : t("Ce code ne marche pas. Vérifie qu'il est complet."));
              if (ok) setCode("");
            }} />
            {codeMsg ? <Petit style={{ fontFamily: F.gras }}>{codeMsg}</Petit> : null}
          </Carte>
          <Bouton type="lien" titre={t("Remettre à zéro")} onPress={zero} />
          <Petit style={{ textAlign: "center" }}>Kash Quest · {t("créé par Kamil")} · kashquest.fr</Petit>
        </>
      )}
    </Ecran>
  );
}

const st = StyleSheet.create({
  puce: { borderRadius: 10, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 14, paddingVertical: 9, minHeight: 40, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.noir, fontSize: 14, color: C.encre },
  tonRang: { fontFamily: F.gras, fontSize: 13, color: C.or2 },
  rang: { fontFamily: F.noir, fontSize: 19, color: "#fff" },
  encore: { fontFamily: F.corps, fontSize: 13, color: C.surNuit },
  tuile: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.06)", borderWidth: 1, borderColor: "rgba(255,255,255,0.12)" },
  tuileN: { fontFamily: F.noir, fontSize: 17, color: "#fff" },
  tuileL: { fontFamily: F.demi, fontSize: 11.5, color: C.surNuit },
  grille: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  choix: { flexGrow: 1, flexBasis: "45%", minHeight: 54, borderRadius: 12, borderWidth: 1.5, borderColor: C.encre, backgroundColor: C.carte, paddingHorizontal: 14, justifyContent: "center", borderBottomWidth: 3 },
  choixOn: { borderColor: C.or, borderWidth: 2.5, borderBottomWidth: 4 },
  objet: { flexGrow: 1, flexBasis: "45%", alignItems: "center", gap: 4, padding: 10, borderRadius: 14, borderWidth: 1.5, borderColor: C.ligne, backgroundColor: C.carte },
  objetN: { fontFamily: F.noir, fontSize: 13.5, color: C.encre, textAlign: "center" },
  objetD: { fontFamily: F.demi, fontSize: 11.5, color: C.doux, textAlign: "center" },
  peau: { flexBasis: "30%", flexGrow: 1, alignItems: "center", gap: 2, paddingVertical: 8, paddingHorizontal: 4, borderRadius: 14, borderWidth: 1.5, borderColor: C.ligne, backgroundColor: C.carte },
  verrou: { flexDirection: "row", alignItems: "center", gap: 3, maxWidth: "100%" },
  succes: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 4 },
  succesN: { fontFamily: F.gras, fontSize: 14.5, color: C.encre },
  etoile: { width: 12, height: 12, borderRadius: 6, borderWidth: 1.5, borderColor: C.ligne },
  badge: { flexBasis: "45%", flexGrow: 1, alignItems: "center", gap: 4, padding: 10, borderRadius: 14, borderWidth: 1.5, borderColor: C.ligne, backgroundColor: C.pale },
  badgeRond: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: C.ligne, alignItems: "center", justifyContent: "center", backgroundColor: C.carte },
  choix2: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  champ: { minHeight: 70, borderWidth: 1.5, borderColor: C.ligne, borderRadius: 12, padding: 12, fontFamily: F.corps, fontSize: 14, color: C.encre, backgroundColor: C.pale, textAlignVertical: "top" },
  choixTx: { fontFamily: F.gras, fontSize: 15.5, color: C.encre },
});

// Jouer : la salle de jeux (simulateur, arcade, missions), la Ligue et les Amis.
import * as Linking from "expo-linking";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { VueAmis, VueLigue } from "@/ui/ligue";
import { SITE } from "@/contenu";
import { prochaineLecon, useJoueur } from "@/etat/joueur";
import { infoTickets, jeuOuvert, seuil } from "@/etat/arcade";
import { SAISON } from "@/etat/simulateur";
import { LISTE, finie, mission } from "@/etat/missions";
import { PASS_N, leconsFaites, passOuvert } from "@/etat/regles";
import { KashyDessin } from "@/ui/dessin";
import { IcCadenas, IcOk } from "@/ui/icones";
import { Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Petit, Section, Sous, Titre, useT } from "@/ui/kit";

function Salle() {
  const { j } = useJoueur();
  const t = useT();
  const pass = passOuvert(j);
  const enCours = j.partie && mission(j.partie.id);
  const ouvrir = (id: string) => router.push({ pathname: "/mission/[id]", params: { id } });
  return (
    <>
      <View style={{ gap: 4 }}>
        <Text style={st.k}>{t("Salle de jeux")}</Text>
        <Titre trait={false} style={{ fontSize: 28, lineHeight: 31 }}>{t("Joue, gagne des XP, bats le marché.")}</Titre>
        <Sous>{t("Tout est virtuel : tu ne risques pas un centime.")}</Sous>
      </View>

      {enCours && j.partie && !finie(enCours, j.partie) ? (
        <CarteNuit style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <KashyDessin taille={78} tenue="explorer" />
          <View style={{ flex: 1, gap: 8 }}>
            <Text style={st.nuitK}>{t("Partie en cours")}</Text>
            <Text style={st.nuitT}>{t(enCours.title)}</Text>
            <Bouton type="or" titre={t("Reprendre")} onPress={() => ouvrir(enCours.id)} />
          </View>
        </CarteNuit>
      ) : null}

      <Section titre={t("Simulateur")} />
      <CarteNuit style={{ gap: 8 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <KashyDessin taille={72} tenue="trader" />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={st.nuitK}>{t("Gère ton portefeuille")}</Text>
            <Text style={st.nuitT}>{t("Saison d'entraînement")}</Text>
          </View>
        </View>
        <Text style={st.nuitD}>{t("10 000 € virtuels, 26 semaines, des actions et des ETF. Bats le Rival Équilibre !")}</Text>
        {j.sim && j.sim.w < SAISON ? <Text style={st.nuitM}>{t("Semaine §1 / §2", j.sim.w, SAISON)}</Text> : j.nseas ? <Text style={st.nuitM}>{t("§1 saisons jouées", j.nseas)}{j.flags.rivalwin ? " · " + t("Rival battu") : ""}</Text> : null}
        <Bouton type="or" titre={j.sim && j.sim.w < SAISON ? t("Reprendre") : t("Commencer une saison")} onPress={() => router.push("/simulateur")} />
      </CarteNuit>

      <Section titre={t("Arcade")} />
      {([["kashy-run", "Kashy Run", "Course sans fin qui accélère. Évite les arnaques, enchaîne les combos, bats ton record.", j.arc.best],
         ["kashy-jet", "Kashy Jet", "Vagues infinies de plus en plus dures. Abats les arnaques, le Krach et la Pyramide de Ponzi.", j.arc.jet]] as const).map(([jeu, nom, d, record]) => {
        const ok = jeuOuvert(j, jeu), n = seuil(jeu), faites = leconsFaites(j), reste = n - faites;
        const [phrase, ...nb] = infoTickets(j);
        return (
          <CarteNuit key={jeu} style={{ gap: 8 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <KashyDessin taille={72} tenue="gamer" />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={st.nuitK}>{t("Mode infini")}</Text>
                <Text style={st.nuitT}>{nom}</Text>
              </View>
              {!ok ? <IcCadenas couleur={C.or2} taille={22} /> : null}
            </View>
            <Text style={st.nuitD}>{t(d)}</Text>
            {ok ? (
              <>
                <Text style={st.nuitM}>{t(phrase, ...nb)}{record ? ` · ${t("Ton record")} : ${record}` : ""}</Text>
                <Bouton type="or" titre={t("Jouer")} onPress={() => router.push({ pathname: "/arcade/[jeu]", params: { jeu } })} />
              </>
            ) : (
              <>
                <Text style={st.nuitM}>{reste > 1 ? t("Encore §1 leçons à réussir pour le débloquer.", reste) : t("Encore 1 leçon à réussir pour le débloquer.")}</Text>
                <Barre part={faites / n} couleur={C.or} fond="rgba(255,255,255,0.15)" />
                <Bouton type="or" titre={t("Faire une leçon")} onPress={() => { const k = prochaineLecon(j); if (k !== null) router.push({ pathname: "/lecon/[k]", params: { k: String(k) } }); }} />
              </>
            )}
          </CarteNuit>
        );
      })}
      <Petit style={{ fontFamily: F.corps, fontSize: 13.5, lineHeight: 19 }}>{t("1 leçon réussie = 1 partie, sur Kashy Run ou Kashy Jet.")} {t("5 parties par jour au plus. Toutes les leçons finies : 5 parties chaque jour.")}</Petit>

      <Section titre={t("Missions")} />
      <Petit style={{ fontFamily: F.corps, fontSize: 14, lineHeight: 20 }}>{t("Voyage dans le temps : investis 1 000 € virtuels au début d'une crise, puis décide à chaque étape.")}</Petit>

      {!pass ? (
        <Carte style={{ borderColor: C.or, gap: 6 }}>
          <Text style={st.titre}>{t("Pass Saison gratuit")}</Text>
          <Petit style={{ fontFamily: F.corps, fontSize: 14 }}>{t("Réussis §1 leçons pour débloquer 2 missions bonus.", PASS_N)}</Petit>
          <Barre part={leconsFaites(j) / PASS_N} couleur={C.orFonce} />
          <Petit>{leconsFaites(j)} / {PASS_N} {t("leçons")}</Petit>
        </Carte>
      ) : null}

      {LISTE.map(m => {
        const fait = !!j.fait["sc:" + m.id], verrou = !!m.premium && !pass;
        return (
          <Pressable key={m.id} disabled={verrou} onPress={() => ouvrir(m.id)} accessibilityRole="button" accessibilityState={{ disabled: verrou }}
            accessibilityLabel={`${t(m.title)}. ${verrou ? t("Pass Saison") : fait ? t("Terminée") : "+20 XP"}`}
            style={({ pressed }) => [st.mcarte, fait && { borderColor: C.or }, verrou && { opacity: 0.7 }, pressed && { opacity: 0.85 }]}>
            <View style={[st.annee, fait && { backgroundColor: C.or }]}>
              {verrou ? <IcCadenas couleur={C.or2} taille={18} /> : fait ? <IcOk couleur={C.encre} taille={20} /> : <Text style={st.anneeTx}>{/^\d+$/.test(m.id) ? m.id : "₿"}</Text>}
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={st.mT}>{t(m.title)}</Text>
              <Text style={st.mTheme}>{t(m.theme)}{verrou ? ` · ${t("Pass Saison")}` : fait ? ` · ${t("Terminée")}` : " · +20 XP"}</Text>
              <Text style={st.mI} numberOfLines={2}>{t(m.intro)}</Text>
            </View>
          </Pressable>
        );
      })}

      <Petit>{t("Simulation pédagogique, sans argent réel et sans conseil en investissement. Les prix sont arrondis et approximatifs, hors dividendes. Les performances passées ne préjugent pas des performances futures.")}</Petit>

      <Bouton type="lien" titre={t("Jouer sur kashquest.fr")} onPress={() => Linking.openURL(SITE)} />
    </>
  );
}

// Les 3 rubriques de Jouer, comme sur le site : Salle de jeux, Ligue, Amis.
const RUBRIQUES = [["salle", "Salle de jeux"], ["ligue", "Ligue"], ["amis", "Amis"]] as const;
type Rubrique = (typeof RUBRIQUES)[number][0];

export default function Jouer() {
  const t = useT();
  // L'accueil peut ouvrir directement la Ligue ou les Amis (carte « Ta team »).
  const param = useLocalSearchParams<{ vue?: string }>().vue;
  const [vue, setVue] = useState<Rubrique>(param === "ligue" || param === "amis" ? param : "salle");
  useEffect(() => { if (param === "ligue" || param === "amis") setVue(param); }, [param]);
  return (
    <Ecran>
      <View accessibilityRole="tablist" style={st.puces}>
        {RUBRIQUES.map(([k, nom]) => (
          <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: vue === k }} onPress={() => setVue(k)} style={[st.puce, vue === k && st.puceOn]}>
            <Text style={[st.puceTx, vue === k && { color: C.or2 }]}>{t(nom)}</Text>
          </Pressable>
        ))}
      </View>
      {vue === "salle" ? <Salle /> : vue === "ligue" ? <VueLigue /> : <VueAmis allerLigue={() => setVue("ligue")} />}
    </Ecran>
  );
}

const st = StyleSheet.create({
  puces: { flexDirection: "row", gap: 8 },
  puce: { borderRadius: 10, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 12, paddingVertical: 8, minHeight: 40, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.noir, fontSize: 13.5, color: C.encre },
  k: { fontFamily: F.noir, fontSize: 13, color: C.orTexte },
  kc: { fontFamily: F.noir, fontSize: 12.5, color: C.orTexte },
  titre: { fontFamily: F.titre, fontSize: 21, color: C.encre },
  nuitK: { fontFamily: F.noir, fontSize: 12.5, color: C.or2 },
  nuitT: { fontFamily: F.titre, fontSize: 21, color: "#fff" },
  nuitD: { fontFamily: F.corps, fontSize: 14, lineHeight: 20, color: C.surNuit },
  nuitM: { fontFamily: F.gras, fontSize: 13, color: C.or2 },
  mcarte: { flexDirection: "row", gap: 12, alignItems: "center", backgroundColor: C.carte, borderRadius: 16, borderWidth: 1.5, borderColor: C.ligne, padding: 14 },
  annee: { width: 58, height: 58, borderRadius: 29, backgroundColor: C.encre, borderWidth: 2, borderColor: C.orFonce, alignItems: "center", justifyContent: "center" },
  anneeTx: { fontFamily: F.noir, fontSize: 15, color: C.or2 },
  mT: { fontFamily: F.noir, fontSize: 16, color: C.encre },
  mTheme: { fontFamily: F.gras, fontSize: 12.5, color: C.orTexte },
  mI: { fontFamily: F.corps, fontSize: 13.5, lineHeight: 19, color: C.doux },
});

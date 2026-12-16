// Jouer : la salle de jeux. Les missions sont dans l'appli ; le simulateur et l'arcade arrivent ensuite.
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SITE } from "@/contenu";
import { useJoueur } from "@/etat/joueur";
import { LISTE, finie, mission } from "@/etat/missions";
import { PASS_N, leconsFaites, passOuvert } from "@/etat/regles";
import { KashyDessin } from "@/ui/dessin";
import { IcCadenas, IcOk } from "@/ui/icones";
import { Barre, Bouton, C, Carte, CarteNuit, Ecran, F, Petit, Section, Sous, Titre, useT } from "@/ui/kit";

export default function Jouer() {
  const { j } = useJoueur();
  const t = useT();
  const pass = passOuvert(j);
  const enCours = j.partie && mission(j.partie.id);
  const ouvrir = (id: string) => router.push({ pathname: "/mission/[id]", params: { id } });
  return (
    <Ecran>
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

      <Section titre={t("Bientôt dans l'appli")} />
      {([["Simulateur", "Gère ton portefeuille", "Actions, ETF, et un rival IA à battre."], ["Arcade", "Kashy Run et Kashy Jet", "Modes infinis : bats ton record."]] as const).map(([k, titre, d]) => (
        <Carte key={k} style={{ gap: 4 }}>
          <Text style={st.kc}>{t(k)}</Text>
          <Text style={st.titre}>{t(titre)}</Text>
          <Sous style={{ fontSize: 14 }}>{t(d)}</Sous>
        </Carte>
      ))}
      <Bouton type="lien" titre={t("Jouer sur kashquest.fr")} onPress={() => Linking.openURL(SITE)} />
    </Ecran>
  );
}

const st = StyleSheet.create({
  k: { fontFamily: F.noir, fontSize: 13, color: C.orTexte },
  kc: { fontFamily: F.noir, fontSize: 12.5, color: C.orTexte },
  titre: { fontFamily: F.titre, fontSize: 21, color: C.encre },
  nuitK: { fontFamily: F.noir, fontSize: 12.5, color: C.or2 },
  nuitT: { fontFamily: F.titre, fontSize: 21, color: "#fff" },
  mcarte: { flexDirection: "row", gap: 12, alignItems: "center", backgroundColor: C.carte, borderRadius: 16, borderWidth: 1.5, borderColor: C.ligne, padding: 14 },
  annee: { width: 58, height: 58, borderRadius: 29, backgroundColor: C.encre, borderWidth: 2, borderColor: C.orFonce, alignItems: "center", justifyContent: "center" },
  anneeTx: { fontFamily: F.noir, fontSize: 15, color: C.or2 },
  mT: { fontFamily: F.noir, fontSize: 16, color: C.encre },
  mTheme: { fontFamily: F.gras, fontSize: 12.5, color: C.orTexte },
  mI: { fontFamily: F.corps, fontSize: 13.5, lineHeight: 19, color: C.doux },
});

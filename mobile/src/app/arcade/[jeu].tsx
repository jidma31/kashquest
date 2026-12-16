// Un jeu d'arcade en plein écran : la page du site dans une WebView.
// Les liens « Retour à Kash Quest » du jeu ferment l'écran (le jeu a son propre bouton retour, en haut à gauche).
import * as Linking from "expo-linking";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { useJoueur } from "@/etat/joueur";
import { adresseJeu, donneesPourLeJeu, jeuOuvert, lireMessage, scriptAvant, type Jeu } from "@/etat/arcade";
import { Bouton, C, Ecran, F, Texte, useT } from "@/ui/kit";

export default function Arcade() {
  const { jeu } = useLocalSearchParams<{ jeu: string }>();
  const { j, retourArcade } = useJoueur();
  const t = useT();
  const [charge, setCharge] = useState(true);
  const [erreur, setErreur] = useState(false);
  const nom = (jeu === "kashy-jet" ? "kashy-jet" : "kashy-run") as Jeu;
  const url = adresseJeu(nom, j.langue);
  // Les données sont figées à l'ouverture : la partie ne doit pas recharger quand l'état change.
  const script = useMemo(() => scriptAvant(donneesPourLeJeu(j)), []);
  const fermer = () => (router.canGoBack() ? router.back() : router.replace("/jouer"));

  if (!jeuOuvert(j, nom)) return <Ecran dessus><Texte>{t("Encore quelques leçons à réussir pour le débloquer.")}</Texte><Bouton titre={t("Fermer")} onPress={fermer} /></Ecran>;

  // Dans le navigateur (tests), pas de WebView : on ouvre le jeu sur le site.
  if (Platform.OS === "web") {
    return (
      <Ecran dessus>
        <Texte>{t("Dans le navigateur, le jeu s'ouvre sur le site.")}</Texte>
        <Bouton titre={t("Jouer")} onPress={() => Linking.openURL(url)} />
        <Bouton type="lien" titre={t("Fermer")} onPress={fermer} />
      </Ecran>
    );
  }

  return (
    <SafeAreaView style={st.fond} edges={["top", "bottom"]}>
      <WebView
        source={{ uri: url }}
        style={st.fond}
        injectedJavaScriptBeforeContentLoaded={script}
        onMessage={e => { const o = lireMessage(e.nativeEvent.data); if (o) retourArcade(o); }}
        onShouldStartLoadWithRequest={r => {
          if (r.url.includes("/arcade/")) return true;
          fermer();
          return false;
        }}
        onLoadEnd={() => setCharge(false)}
        onError={() => setErreur(true)}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        bounces={false}
        overScrollMode="never"
        setSupportMultipleWindows={false}
      />
      {charge && !erreur ? <View style={st.voile}><ActivityIndicator color={C.or} size="large" /></View> : null}
      {erreur ? (
        <View style={[st.voile, { padding: 24, gap: 14 }]}>
          <Text style={st.err}>{t("Le jeu n'a pas pu se charger. Vérifie ta connexion à Internet.")}</Text>
          <Bouton type="or" titre={t("Fermer")} onPress={fermer} />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  fond: { flex: 1, backgroundColor: "#0b1030" },
  voile: { ...StyleSheet.absoluteFill, backgroundColor: "#0b1030", alignItems: "center", justifyContent: "center" },
  err: { fontFamily: F.gras, fontSize: 16, color: "#fff", textAlign: "center" },
});

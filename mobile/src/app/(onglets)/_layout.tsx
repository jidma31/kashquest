// Les 4 onglets du site : Accueil, Apprendre, Jouer, Moi, avec l'en-tête et la barre bleu nuit.
import { Redirect, Tabs } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useJoueur } from "@/etat/joueur";
import { BarreOnglets, EnTete } from "@/ui/barres";
import { C, useT } from "@/ui/kit";
import { IcAccueil, IcEclair, IcLivre, IcMoi } from "@/ui/icones";

export default function Onglets() {
  const { j } = useJoueur();
  const t = useT();
  // Premier lancement : on demande d'abord la classe.
  if (j.depart === null) return <Redirect href="/bienvenue" />;
  return (
    <View style={{ flex: 1, backgroundColor: C.fond }}>
      <SafeAreaView edges={["top"]} style={{ backgroundColor: C.fond }}><EnTete /></SafeAreaView>
      <Tabs tabBar={props => <BarreOnglets {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: C.fond } }}>
        <Tabs.Screen name="index" options={{ title: t("Accueil"), tabBarIcon: ({ color }) => <IcAccueil couleur={String(color)} /> }} />
        <Tabs.Screen name="apprendre" options={{ title: t("Apprendre"), tabBarIcon: ({ color }) => <IcLivre couleur={String(color)} /> }} />
        <Tabs.Screen name="jouer" options={{ title: t("Jouer"), tabBarIcon: ({ color }) => <IcEclair couleur={String(color)} /> }} />
        <Tabs.Screen name="moi" options={{ title: t("Moi"), tabBarIcon: ({ color }) => <IcMoi couleur={String(color)} /> }} />
      </Tabs>
    </View>
  );
}

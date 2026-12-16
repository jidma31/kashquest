// La barre d'onglets en bas : Accueil, Apprendre, Moi.
import { Redirect, Tabs } from "expo-router";
import { Platform } from "react-native";
import { useJoueur } from "@/etat/joueur";
import { C, F, useT } from "@/ui/kit";
import { IcAccueil, IcLivre, IcMoi } from "@/ui/icones";

export default function Onglets() {
  const { j } = useJoueur();
  const t = useT();
  // Premier lancement : on demande d'abord la classe.
  if (j.depart === null) return <Redirect href="/bienvenue" />;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: C.fond2, borderTopColor: C.bord, ...(Platform.OS === "web" ? { height: 64, paddingBottom: 8 } : {}) },
        tabBarActiveTintColor: C.or,
        tabBarInactiveTintColor: C.doux,
        tabBarLabelStyle: { fontFamily: F.gras, fontSize: 11 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t("Accueil"), tabBarIcon: ({ color }) => <IcAccueil couleur={String(color)} /> }} />
      <Tabs.Screen name="apprendre" options={{ title: t("Apprendre"), tabBarIcon: ({ color }) => <IcLivre couleur={String(color)} /> }} />
      <Tabs.Screen name="moi" options={{ title: t("Moi"), tabBarIcon: ({ color }) => <IcMoi couleur={String(color)} /> }} />
    </Tabs>
  );
}

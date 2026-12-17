// Point de départ de l'appli : polices, état du joueur, et la pile d'écrans.
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { View } from "react-native";
import { JoueurProvider, useJoueur } from "@/etat/joueur";
import { C } from "@/ui/kit";
import { Messages } from "@/ui/jour";

// L'écran de lancement (la pièce K sur fond bleu nuit) reste affiché jusqu'à ce que
// les polices et la progression soient chargées.
SplashScreen.preventAutoHideAsync().catch(() => {});
SplashScreen.setOptions({ duration: 300, fade: true });

function Pile() {
  const { pret } = useJoueur();
  useEffect(() => { if (pret) SplashScreen.hideAsync().catch(() => {}); }, [pret]);
  if (!pret) return <View style={{ flex: 1, backgroundColor: C.fond }} />;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.fond } }}>
      <Stack.Screen name="(onglets)" />
      <Stack.Screen name="lecon/[k]" options={{ presentation: "modal" }} />
      <Stack.Screen name="bienvenue" options={{ gestureEnabled: false }} />
      <Stack.Screen name="jour" options={{ presentation: "modal" }} />
      <Stack.Screen name="mission/[id]" options={{ presentation: "modal" }} />
      <Stack.Screen name="simulateur" options={{ presentation: "modal" }} />
      <Stack.Screen name="entrainement" options={{ presentation: "modal" }} />
      <Stack.Screen name="arcade/[jeu]" options={{ presentation: "fullScreenModal", gestureEnabled: false }} />
    </Stack>
  );
}

export default function Racine() {
  const [polices] = useFonts({
    Fraunces: require("../../assets/fonts/fraunces-latin-600-normal.ttf"),
    Manrope: require("../../assets/fonts/manrope-latin-500-normal.ttf"),
    ManropeSemi: require("../../assets/fonts/manrope-latin-600-normal.ttf"),
    ManropeBold: require("../../assets/fonts/manrope-latin-700-normal.ttf"),
    ManropeBlack: require("../../assets/fonts/manrope-latin-800-normal.ttf"),
  });
  if (!polices) return <View style={{ flex: 1, backgroundColor: C.fond }} />;
  return (
    <JoueurProvider>
      <StatusBar style="dark" />
      <Pile />
      <Messages />
    </JoueurProvider>
  );
}

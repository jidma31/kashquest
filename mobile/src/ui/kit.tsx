// Les briques d'interface réutilisées partout : couleurs, textes, cartes, boutons.
import type { ReactNode } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useJoueur } from "@/etat/joueur";
import { traduire, typo } from "@/etat/langue";

export const C = {
  fond: "#2B2070",
  fond2: "#1E165A",
  carte: "rgba(255,255,255,0.08)",
  bord: "rgba(255,255,255,0.14)",
  texte: "#FFFFFF",
  doux: "#C9C3F0",
  or: "#E9C657",
  encre: "#0C1B3A",
  vert: "#3DDC97",
  rouge: "#FF6B6B",
};
export const F = { titre: "Fraunces", corps: "Poppins", gras: "PoppinsBold", noir: "PoppinsBlack" };

// t("Phrase") traduit dans la langue du joueur et ajoute les espaces insécables.
export function useT() {
  const { j } = useJoueur();
  return (phrase: string, ...n: (string | number)[]) => typo(traduire(phrase, j.langue, ...n));
}

export function Ecran({ children, defile = true }: { children: ReactNode; defile?: boolean }) {
  return (
    <SafeAreaView style={s.ecran} edges={["top"]}>
      {defile ? <ScrollView contentContainerStyle={s.contenu}>{children}</ScrollView> : <View style={[s.contenu, { flex: 1 }]}>{children}</View>}
    </SafeAreaView>
  );
}

export const Titre = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.titre, style]}>{children}</Text>;
export const Texte = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.texte, style]}>{children}</Text>;
export const Petit = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.petit, style]}>{children}</Text>;

export const Carte = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[s.carte, style]}>{children}</View>;

export function Bouton({ titre, onPress, type = "or", desactive }: { titre: string; onPress: () => void; type?: "or" | "simple"; desactive?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={desactive}
      onPress={onPress}
      style={({ pressed }) => [s.bouton, type === "simple" && s.boutonSimple, (pressed || desactive) && { opacity: 0.6 }]}
    >
      <Text style={[s.boutonTexte, type === "simple" && { color: C.texte }]}>{titre}</Text>
    </Pressable>
  );
}

export function Barre({ part, couleur = C.or }: { part: number; couleur?: string }) {
  return (
    <View style={s.barre}>
      <View style={[s.barreIn, { width: `${Math.round(Math.max(0, Math.min(1, part)) * 100)}%`, backgroundColor: couleur }]} />
    </View>
  );
}

const IMAGES = {
  happy: require("../../assets/kashy/happy.png"),
  think: require("../../assets/kashy/think.png"),
  worried: require("../../assets/kashy/worried.png"),
  celebrate: require("../../assets/kashy/celebrate.png"),
};
export const Kashy = ({ humeur = "happy", taille = 120 }: { humeur?: keyof typeof IMAGES; taille?: number }) => (
  <Image source={IMAGES[humeur]} style={{ width: taille, height: taille }} accessibilityLabel="Kashy" />
);

const s = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: C.fond },
  contenu: { padding: 18, paddingBottom: 40, gap: 14, maxWidth: 640, width: "100%", alignSelf: "center" },
  titre: { fontFamily: F.titre, fontSize: 30, color: C.texte, lineHeight: 36 },
  texte: { fontFamily: F.corps, fontSize: 16, color: C.texte, lineHeight: 24 },
  petit: { fontFamily: F.corps, fontSize: 13, color: C.doux, lineHeight: 18 },
  carte: { backgroundColor: C.carte, borderColor: C.bord, borderWidth: 1, borderRadius: 20, padding: 16, gap: 8 },
  bouton: { backgroundColor: C.or, borderRadius: 16, paddingVertical: 15, paddingHorizontal: 20, alignItems: "center", minHeight: 52, justifyContent: "center" },
  boutonSimple: { backgroundColor: "transparent", borderWidth: 1, borderColor: C.bord },
  boutonTexte: { fontFamily: F.gras, fontSize: 16, color: C.encre },
  barre: { height: 10, borderRadius: 5, backgroundColor: "rgba(255,255,255,0.15)", overflow: "hidden" },
  barreIn: { height: "100%", borderRadius: 5 },
});

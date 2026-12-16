// Les briques d'interface, avec les couleurs et les styles du site (thème « Prestige clair »).
import type { ReactNode } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import { useJoueur } from "@/etat/joueur";
import { traduire, typo } from "@/etat/langue";
import { LIGNES_SVG } from "./art";

// Couleurs relevées sur kashquest.fr
export const C = {
  fond: "#EEF1F7",      // fond de page
  carte: "#FFFFFF",
  ligne: "#D7DDEA",     // bordures et barres vides
  encre: "#0C1B3A",     // bleu nuit : textes, en-tête, barre d'onglets
  doux: "#5E6A88",      // textes secondaires
  bleu: "#1F3A8A",      // numéros de leçon, barres, liens
  pale: "#F3F5FA",      // badges, bulle de Kashy
  or: "#E9C657",
  or2: "#F2DC8A",
  orFonce: "#C9A227",
  orOmbre: "#8A6B12",
  orTexte: "#765A0C",
  surNuit: "#C8D0E6",   // textes secondaires sur fond bleu nuit
  ok: "#2FB36A", okFond: "#D7F7E4", okTexte: "#0C5A31",
  ko: "#E5484D", koFond: "#FFE0E3", koTexte: "#8F1520",
};
export const F = { titre: "Fraunces", corps: "Manrope", demi: "ManropeSemi", gras: "ManropeBold", noir: "ManropeBlack" };

// t("Phrase") traduit dans la langue du joueur et ajoute les espaces insécables.
export function useT() {
  const { j } = useJoueur();
  return (phrase: string, ...n: (string | number)[]) => typo(traduire(phrase, j.langue, ...n));
}

export function Ecran({ children, haut, pied, dessus = false, centre = false }: { children: ReactNode; haut?: ReactNode; pied?: ReactNode; dessus?: boolean; centre?: boolean }) {
  return (
    <SafeAreaView style={s.ecran} edges={dessus ? ["top", "bottom"] : []}>
      {haut}
      <ScrollView contentContainerStyle={[s.contenu, centre && { flexGrow: 1, justifyContent: "center" }]}>{children}</ScrollView>
      {pied}
    </SafeAreaView>
  );
}

// Grand titre en Fraunces, avec le petit trait bleu et or dessous, comme sur le site.
export function Titre({ children, trait = true, style }: { children: ReactNode; trait?: boolean; style?: StyleProp<TextStyle> }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={[s.titre, style]} accessibilityRole="header">{children}</Text>
      {trait ? <View style={s.trait}><View style={{ flex: 2, backgroundColor: C.encre }} /><View style={{ flex: 1, backgroundColor: C.or }} /></View> : null}
    </View>
  );
}
export const Sous = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.sous, style]}>{children}</Text>;
export const Texte = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.texte, style]}>{children}</Text>;
export const Petit = ({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) => <Text style={[s.petit, style]}>{children}</Text>;

export const Carte = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[s.carte, style]}>{children}</View>;

// Titre de section avec la barre or à gauche (Réglages, Quêtes du jour).
export const Section = ({ titre }: { titre: string }) => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
    <View style={{ width: 4, height: 20, borderRadius: 2, backgroundColor: C.orFonce }} />
    <Text style={s.section}>{titre}</Text>
  </View>
);

export const Badge = ({ children }: { children: ReactNode }) => <Text style={s.badge}>{children}</Text>;

// Boutons : "nuit" (bleu nuit, liseré or), "or" (dégradé or des cartes de l'accueil), "lien".
export function Bouton({ titre, onPress, type = "nuit", desactive, style }: { titre: string; onPress: () => void; type?: "nuit" | "or" | "lien"; desactive?: boolean; style?: StyleProp<ViewStyle> }) {
  const st = type === "or" ? s.btnOr : type === "lien" ? s.btnLien : s.btnNuit;
  const tx = type === "or" ? s.btnOrTx : type === "lien" ? s.btnLienTx : s.btnNuitTx;
  return (
    <Pressable accessibilityRole="button" disabled={desactive} onPress={onPress} style={({ pressed }) => [st, style, (pressed || desactive) && { opacity: 0.75, transform: [{ translateY: 1 }] }]}>
      <Text style={tx}>{titre}</Text>
    </Pressable>
  );
}

export function Barre({ part, couleur = C.bleu, fond = C.ligne, h = 6 }: { part: number; couleur?: string; fond?: string; h?: number }) {
  return (
    <View style={{ height: h, borderRadius: 99, backgroundColor: fond, overflow: "hidden" }}>
      <View style={{ height: "100%", width: `${Math.round(Math.max(0, Math.min(1, part)) * 100)}%`, backgroundColor: couleur, borderRadius: 99 }} />
    </View>
  );
}

// Carte bleu nuit avec les lignes dorées du site (accueil, bienvenue, rang).
export function CarteNuit({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[s.nuit, style]}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <SvgXml xml={LIGNES_SVG} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
      </View>
      {children}
    </View>
  );
}

const IMAGES = {
  happy: require("../../assets/kashy/happy.png"),
  think: require("../../assets/kashy/think.png"),
  worried: require("../../assets/kashy/worried.png"),
  celebrate: require("../../assets/kashy/celebrate.png"),
  eleve: require("../../assets/kashy/eleve.png"),
  elevePense: require("../../assets/kashy/eleve_pense.png"),
  champion: require("../../assets/kashy/champion.png"),
  bravo: require("../../assets/kashy/bravo.png"),
};
export const Kashy = ({ humeur = "happy", taille = 120, style }: { humeur?: keyof typeof IMAGES; taille?: number; style?: StyleProp<any> }) => (
  <Image source={IMAGES[humeur]} style={[{ width: taille, height: taille }, style]} accessibilityLabel="Kashy" />
);

const s = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: C.fond },
  contenu: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 28, gap: 14, maxWidth: 640, width: "100%", alignSelf: "center" },
  titre: { fontFamily: F.titre, fontSize: 32, lineHeight: 35, letterSpacing: -0.5, color: C.encre },
  trait: { flexDirection: "row", width: 72, height: 5, borderRadius: 3, overflow: "hidden" },
  sous: { fontFamily: F.corps, fontSize: 15, lineHeight: 22, color: C.doux },
  texte: { fontFamily: F.corps, fontSize: 16, lineHeight: 23, color: C.encre },
  petit: { fontFamily: F.demi, fontSize: 12.5, lineHeight: 18, color: C.doux },
  section: { fontFamily: F.titre, fontSize: 20, color: C.encre },
  carte: { backgroundColor: C.carte, borderColor: C.ligne, borderWidth: 1, borderRadius: 18, padding: 16, gap: 10, shadowColor: "#1B1F5E", shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 2 },
  badge: { fontFamily: F.noir, fontSize: 11.5, color: C.bleu, backgroundColor: C.pale, borderRadius: 99, paddingHorizontal: 8, paddingVertical: 2, overflow: "hidden" },
  nuit: { backgroundColor: C.encre, borderRadius: 20, borderWidth: 1, borderColor: "rgba(201,162,39,0.5)", padding: 16, overflow: "hidden", gap: 8 },
  btnNuit: { backgroundColor: C.encre, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 16, alignItems: "center", minHeight: 50, justifyContent: "center", borderBottomWidth: 3, borderBottomColor: C.orFonce },
  btnNuitTx: { fontFamily: F.noir, fontSize: 16.5, color: "#FFFFFF" },
  btnOr: { backgroundColor: C.or, borderRadius: 10, paddingVertical: 11, paddingHorizontal: 18, alignItems: "center", alignSelf: "flex-start", minHeight: 46, justifyContent: "center", borderBottomWidth: 3, borderBottomColor: C.orOmbre },
  btnOrTx: { fontFamily: F.noir, fontSize: 15.5, color: C.encre },
  btnLien: { alignItems: "center", paddingVertical: 8, minHeight: 44, justifyContent: "center" },
  btnLienTx: { fontFamily: F.corps, fontSize: 13.5, color: C.doux, textDecorationLine: "underline" },
});

// Kashy en dessin (avec sa couleur et son accessoire) et le coffre au trésor.
// Le dessin est le même code que sur le site (contenu/dessins.js), affiché avec SvgXml.
import { useMemo } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { SvgXml } from "react-native-svg";
import { chestArt, kashyDraw, type Peau } from "@/contenu/dessins";
import PEAUX from "@/contenu/skins.json";

export const SKINS = PEAUX as Peau[];
export const peau = (id: string) => SKINS.find(k => k.id === id) ?? SKINS[0];

// On garde seulement le viewBox de la balise <svg> : la taille vient de l'appli.
const nettoyer = (xml: string) => xml.replace(/<svg[^>]*?(viewBox="[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" $1>');

export function KashyDessin({ humeur = "happy", taille = 96, accessoire = "", skin = "or", tenue, style }: { humeur?: string; taille?: number; accessoire?: string; skin?: string; tenue?: string; style?: StyleProp<ViewStyle> }) {
  const xml = useMemo(() => nettoyer(kashyDraw(humeur, taille, tenue ? "" : accessoire, peau(skin), "#1b1f5e", tenue)), [humeur, taille, accessoire, skin, tenue]);
  return (
    <View style={style} accessible accessibilityRole="image" accessibilityLabel="Kashy, la mascotte">
      <SvgXml xml={xml} width={taille} height={taille} />
    </View>
  );
}

export function Coffre({ etat, taille = 120 }: { etat: "locked" | "ready" | "open"; taille?: number }) {
  const { xml, h } = useMemo(() => {
    const brut = chestArt(etat, taille);
    const vb = brut.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const hauteur = vb ? Math.round((taille * +vb[2]) / +vb[1]) : taille;
    return { xml: nettoyer(brut), h: hauteur };
  }, [etat, taille]);
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants">
      <SvgXml xml={xml} width={taille} height={h} />
    </View>
  );
}

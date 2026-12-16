// L'en-tête bleu nuit et la barre d'onglets du bas, comme sur le site (.v5top et .nav).
import { router } from "expo-router";
import type { BottomTabBarProps } from "expo-router/tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, SvgXml } from "react-native-svg";
import { niveau } from "@/contenu";
import { serie, useJoueur } from "@/etat/joueur";
import { LOGO_SVG } from "./art";
import { IcFlamme } from "./icones";
import { C, F } from "./kit";

// Petit anneau de progression du niveau, avec le numéro du niveau au milieu.
function Anneau({ part, n }: { part: number; n: number }) {
  const r = 10, tour = 2 * Math.PI * r;
  return (
    <View style={{ width: 24, height: 24, alignItems: "center", justifyContent: "center" }}>
      <Svg width={24} height={24} style={StyleSheet.absoluteFill}>
        <Circle cx={12} cy={12} r={r} stroke="rgba(255,255,255,0.14)" strokeWidth={3} fill="none" />
        <Circle cx={12} cy={12} r={r} stroke={C.orFonce} strokeWidth={3} fill="none" strokeDasharray={`${tour * part} ${tour}`} strokeLinecap="round" transform="rotate(-90 12 12)" />
      </Svg>
      <Text style={{ fontFamily: F.noir, fontSize: 11, color: C.or2 }}>{n}</Text>
    </View>
  );
}

export function EnTete() {
  const { j } = useJoueur();
  const nv = niveau(j.xp);
  const part = nv.suivant ? (j.xp - nv.debut) / (nv.suivant - nv.debut) : 1;
  return (
    <View style={st.haut}>
      <Pressable accessibilityRole="button" accessibilityLabel="Kash Quest" onPress={() => router.navigate("/")} style={{ transform: [{ rotate: "-8deg" }] }}>
        <SvgXml xml={LOGO_SVG} width={34} height={34} />
      </Pressable>
      <View style={{ flexDirection: "row", gap: 6 }}>
        <View style={st.puce} accessibilityLabel={`Série : ${serie(j)} jours`}>
          <IcFlamme couleur={C.surNuit} taille={16} />
          <Text style={st.puceTx}>{serie(j)}</Text>
        </View>
        <View style={st.puce} accessibilityLabel={`Niveau ${nv.n}, ${j.xp} XP`}>
          <Anneau part={part} n={nv.n} />
          <Text style={st.puceTx}>{j.xp} XP</Text>
        </View>
      </View>
    </View>
  );
}

export function BarreOnglets({ state, descriptors, navigateToTab }: BottomTabBarProps) {
  const bas = useSafeAreaInsets().bottom;
  return (
    <View accessibilityRole="tablist" style={[st.nav, { marginBottom: Math.max(10, bas) }]}>
      {state.routes.map((route, i) => {
        const on = state.index === i;
        const o = descriptors[route.key].options;
        const couleur = on ? C.or2 : C.surNuit;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => { if (!on) navigateToTab(route.key); }}
            style={[st.onglet, on && st.ongletOn]}
          >
            {o.tabBarIcon?.({ focused: on, color: couleur, size: 22 })}
            <Text style={[st.ongletTx, { color: couleur }]}>{String(o.title ?? route.name)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const st = StyleSheet.create({
  haut: {
    alignSelf: "center", width: "95%", maxWidth: 620, marginTop: 6, height: 58, borderRadius: 16, backgroundColor: C.encre,
    borderBottomWidth: 2, borderBottomColor: C.orFonce, flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingLeft: 12, paddingRight: 10, shadowColor: C.encre, shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 6,
  },
  puce: { flexDirection: "row", alignItems: "center", gap: 6, height: 36, paddingHorizontal: 10, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.05)", borderWidth: 1, borderColor: "rgba(201,162,39,0.33)" },
  puceTx: { fontFamily: F.noir, fontSize: 13, color: C.or2 },
  nav: {
    alignSelf: "center", width: "95%", maxWidth: 620, borderRadius: 18, backgroundColor: C.encre, borderTopWidth: 2, borderTopColor: C.orFonce, padding: 6,
    flexDirection: "row", gap: 4, shadowColor: "#000", shadowOpacity: 0.23, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 8,
  },
  onglet: { flex: 1, alignItems: "center", gap: 2, paddingTop: 7, paddingBottom: 6, borderRadius: 22, minHeight: 52 },
  ongletOn: { backgroundColor: "rgba(255,255,255,0.09)" },
  ongletTx: { fontFamily: F.gras, fontSize: 12.5 },
});

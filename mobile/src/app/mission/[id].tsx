// Une mission : l'actualité de l'étape, ton patrimoine, la courbe, puis ta décision. À la fin, ton profil.
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Polyline } from "react-native-svg";
import DICO from "@/contenu/dico.json";
import { useJoueur } from "@/etat/joueur";
import { traduireHtml, typo } from "@/etat/langue";
import { START, bilan, euros, finie, mission, paroleKashy, pourcent, valeur, type Action, type Mission, type Partie } from "@/etat/missions";
import { passOuvert } from "@/etat/regles";
import { KashyDessin } from "@/ui/dessin";
import { IcFermer } from "@/ui/icones";
import { Barre, Bouton, C, Carte, Ecran, F, Petit, Texte, useT } from "@/ui/kit";

const MOT = Object.fromEntries((DICO as { id: string; t: string; d: string }[]).map(m => [m.id, m]));

// La courbe du prix (chart sur le site) : pointillés = prix de départ, rouge = ventes, vert = rachats.
function Courbe({ m, s, jusqua }: { m: Mission; s: Partie; jusqua: number }) {
  const t = useT();
  const W = 520, H = 190, pad = 14, pts = m.steps.slice(0, jusqua + 1).map(x => x.p);
  const lo = Math.min(...pts) * 0.95, hi = Math.max(...pts) * 1.05, n = m.steps.length - 1;
  const x = (i: number) => pad + (W - 2 * pad) * (i / n);
  const y = (p: number) => H - pad - (H - 2 * pad) * ((p - lo) / (hi - lo || 1));
  const der = pts.length - 1;
  return (
    <View style={{ gap: 6 }}>
      <View accessible accessibilityRole="image" accessibilityLabel={t("Évolution du prix")} style={{ width: "100%", aspectRatio: W / H }}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
          <Line x1={pad} x2={W - pad} y1={y(m.steps[0].p)} y2={y(m.steps[0].p)} stroke={C.ligne} strokeWidth={2} strokeDasharray="4 4" />
          <Polyline points={pts.map((p, i) => `${x(i).toFixed(1)},${y(p).toFixed(1)}`).join(" ")} fill="none" stroke={C.bleu} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
          {s.log.filter(l => l.i <= jusqua).map((l, k) => <Circle key={k} cx={x(l.i)} cy={y(l.p)} r={6} fill={l.type === "sell" ? C.ko : C.ok} />)}
          <Circle cx={x(der)} cy={y(pts[der])} r={5} fill={C.bleu} />
        </Svg>
      </View>
      <Petit>{t("Ligne pointillée = ton prix de départ. Points rouges = ventes, verts = rachats. Dates non à l'échelle.")}</Petit>
    </View>
  );
}

function Bulle({ humeur, children, html = false }: { humeur: string; children: string; html?: boolean }) {
  const t = useT();
  const { j } = useJoueur();
  return (
    <View style={st.kk}>
      <KashyDessin taille={64} humeur={humeur} tenue="explorer" />
      <View style={st.bulle}>
        <Text style={st.qui}>KASHY</Text>
        <Text style={st.bulleTx}>{html ? typo(traduireHtml(children, j.langue)) : t(children)}</Text>
      </View>
    </View>
  );
}

function Choix({ titre, sous, onPress }: { titre: string; sous: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [st.choix, pressed && { opacity: 0.85 }]}>
      <Text style={st.choixT}>{titre}</Text>
      <Text style={st.choixS}>{sous}</Text>
    </Pressable>
  );
}

export default function MissionEcran() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { j, commencerMission, decider, quitterMission } = useJoueur();
  const t = useT();
  const m = mission(String(id));
  const s = j.partie && j.partie.id === id ? j.partie : null;
  const bloquee = !!m?.premium && !passOuvert(j);

  // On ouvre une mission : si une autre partie était en cours, on la remplace (comme newGame sur le site).
  useEffect(() => { if (m && !s && !bloquee) commencerMission(m.id); }, [id]);

  const fermer = () => (router.canGoBack() ? router.back() : router.replace("/jouer"));
  const haut = (
    <View style={st.haut}>
      <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={fermer} style={st.fermer}><IcFermer couleur={C.encre} taille={20} /></Pressable>
      {m && s ? <View style={{ flex: 1 }}><Barre part={s.i / (m.steps.length - 1)} h={10} /></View> : <View style={{ flex: 1 }} />}
      {m && s ? <Text style={st.etape}>{t("Étape §1 / §2", Math.min(s.i + 1, m.steps.length), m.steps.length)}</Text> : null}
    </View>
  );

  if (!m || bloquee) return <Ecran dessus haut={haut}><Texte>{t(bloquee ? "Réussis §1 leçons pour débloquer 2 missions bonus." : "Mission introuvable.", 10)}</Texte></Ecran>;
  if (!s) return <Ecran dessus haut={haut}><View /></Ecran>;

  // ---- Fin de partie ----
  if (finie(m, s)) {
    const b = bilan(m, s), der = m.steps.length - 1;
    return (
      <Ecran dessus haut={haut}>
        <Text style={st.tag}>{t(m.title)} · {t("Résultat")}</Text>
        <Bulle html humeur={b.final >= b.sansRien ? "celebrate" : "think"}>{`Tu es allé jusqu'au bout, bravo ! Écoute ton profil : <b>${b.titre.replace("Profil : ", "")}</b>.`}</Bulle>
        <Text style={st.gros}>{euros(b.final)}</Text>
        <Text style={[st.var, { color: b.final >= START ? C.okTexte : C.koTexte }]}>{pourcent(b.final / START - 1)} <Text style={st.varS}>{t("depuis ton départ")}</Text></Text>
        <Carte style={{ gap: 10 }}>
          <Courbe m={m} s={s} jusqua={der} />
          {([["Ton résultat", euros(b.final), C.encre], ["Si tu n'avais rien touché", euros(b.sansRien), C.encre], ["Si tu étais resté en liquidités", euros(START), C.encre],
            ["Écart avec « ne rien faire »", (b.ecart >= 0 ? "+" : "−") + euros(Math.abs(b.ecart)), b.ecart >= 0 ? C.okTexte : C.koTexte]] as const).map(([k, v, c]) => (
            <View key={k} style={st.ligne}><Text style={st.ligneK}>{t(k)}</Text><Text style={[st.ligneV, { color: c }]}>{v}</Text></View>
          ))}
          <View style={st.verdict}>
            {(() => { const [a, c] = traduireHtml(`<b>${b.titre}</b><br>${b.texte}`, j.langue).split("\n"); return <><Text style={st.verdictT}>{typo(a)}</Text><Text style={st.bulleTx}>{typo(c ?? "")}</Text></>; })()}
          </View>
        </Carte>
        <Carte style={{ gap: 10 }}>
          <Text style={st.h2}>{t("Mots à connaître pour ce scénario")}</Text>
          {m.terms.map(id => MOT[id]).filter(Boolean).map(w => (
            <View key={w.id} style={{ gap: 2 }}><Text style={st.choixT}>{t(w.t)}</Text><Text style={st.choixS}>{t(w.d)}</Text></View>
          ))}
        </Carte>
        <Bouton titre={t("Rejouer ce scénario")} onPress={() => commencerMission(m.id)} />
        <Bouton type="lien" titre={t("Choisir un autre scénario")} onPress={() => { quitterMission(); fermer(); }} />
        <Petit>{t("Simulation pédagogique, sans argent réel ni conseil en investissement. Prix approximatifs, hors dividendes.")}</Petit>
      </Ecran>
    );
  }

  // ---- Une étape ----
  const st0 = m.steps[s.i], v = valeur(m, s, s.i), ch = v / START - 1, investi = s.units > 0, liquide = s.cash > 0;
  const k = paroleKashy(m, s);
  const choix: [Action, string, string][] = [];
  if (investi) choix.push(["hold", "Garder", "Je ne touche à rien et j'attends."], ["sellhalf", "Vendre la moitié", "Je sécurise une partie."], ["sellall", "Tout vendre", "Je passe en liquidités."]);
  if (liquide) {
    choix.push(["buy", "Tout racheter", t("Je réinvestis mes liquidités (§1).", euros(s.cash))]);
    if (!investi) choix.push(["hold", "Rester en liquidités", "J'attends que ça se calme."]);
  }
  return (
    <Ecran dessus haut={haut}>
      <Text style={st.tag}>{t(m.title)}</Text>
      <Bulle humeur={k.humeur}>{k.texte}</Bulle>
      <Carte style={{ gap: 6 }}>
        <Text style={st.date}>{t(st0.d)}</Text>
        {s.i === 0 ? (() => {
          // Sur le site, la première nouvelle et la phrase de départ forment un seul texte.
          const [a, ...b] = traduireHtml(`${st0.news} <br><br><b>Tu viens d'investir 1 000 € virtuels dans ${m.asset}.</b>`, j.langue).split("\n");
          return <><Texte>{typo(a)}</Texte><Texte style={{ fontFamily: F.noir }}>{typo(b.join(" ").trim())}</Texte></>;
        })() : <Texte>{t(st0.news)}</Texte>}
      </Carte>
      <Carte style={{ gap: 6 }}>
        <Petit>{t("Ton patrimoine virtuel")}</Petit>
        <View style={st.ligne}>
          <Text style={st.gros}>{euros(v)}</Text>
          <Text style={[st.var, { color: ch >= 0 ? C.okTexte : C.koTexte }]}>{pourcent(ch)}</Text>
        </View>
        <Petit>{t("Investi")} : {euros(s.units * st0.p)} · {t("Liquidités")} : {euros(s.cash)}</Petit>
        <Courbe m={m} s={s} jusqua={s.i} />
      </Carte>
      <Text style={st.h2} accessibilityRole="header">{t("Que fais-tu ?")}</Text>
      {choix.map(([a, titre, sous]) => <Choix key={a + titre} titre={t(titre)} sous={t(sous)} onPress={() => decider(a)} />)}
      <Bouton type="lien" titre={t("Quitter la partie")} onPress={() => { quitterMission(); fermer(); }} />
    </Ecran>
  );
}

const st = StyleSheet.create({
  haut: { flexDirection: "row", alignItems: "center", gap: 12, width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, alignItems: "center", justifyContent: "center" },
  etape: { fontFamily: F.noir, fontSize: 13, color: C.doux },
  tag: { fontFamily: F.noir, fontSize: 13, color: C.bleu },
  kk: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  bulle: { flex: 1, backgroundColor: C.pale, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, borderRadius: 16, borderBottomLeftRadius: 4, paddingHorizontal: 14, paddingVertical: 10, gap: 2 },
  qui: { fontFamily: F.gras, fontSize: 12.5, letterSpacing: 0.8, color: C.bleu },
  bulleTx: { fontFamily: F.corps, fontSize: 15, lineHeight: 22, color: C.encre },
  date: { fontFamily: F.noir, fontSize: 13, color: C.orTexte },
  gros: { fontFamily: F.titre, fontSize: 30, color: C.encre },
  var: { fontFamily: F.noir, fontSize: 16 },
  varS: { fontFamily: F.corps, fontSize: 14, color: C.doux },
  ligne: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  ligneK: { flex: 1, fontFamily: F.corps, fontSize: 14, color: C.doux },
  ligneV: { fontFamily: F.noir, fontSize: 15 },
  verdict: { gap: 4, backgroundColor: C.pale, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.ligne },
  verdictT: { fontFamily: F.noir, fontSize: 15, color: C.encre },
  h2: { fontFamily: F.titre, fontSize: 20, color: C.encre },
  choix: { backgroundColor: C.carte, borderRadius: 14, borderWidth: 1.5, borderColor: C.encre, borderBottomWidth: 3, paddingHorizontal: 16, paddingVertical: 12, gap: 2, minHeight: 56 },
  choixT: { fontFamily: F.noir, fontSize: 15.5, color: C.encre },
  choixS: { fontFamily: F.corps, fontSize: 13.5, lineHeight: 19, color: C.doux },
});

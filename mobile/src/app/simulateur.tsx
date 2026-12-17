// Le simulateur de portefeuille : 10 000 € virtuels, 26 semaines, un coach (Kashy) et un rival IA.
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Polyline } from "react-native-svg";
import { SvgXml } from "react-native-svg";
import { rivalSVG } from "@/contenu/dessins";
import { useJoueur } from "@/etat/joueur";
import { traduireAvecTitre, traduireHtml, typo } from "@/etat/langue";
import { DEPART, RIVAUX, SAISON, TITRES, bilanSaison, coach, devis, eur, paroleRival, pct, valeur, valeurRival, type CleRival, type Saison } from "@/etat/simulateur";
import { KashyDessin } from "@/ui/dessin";
import { IcFermer } from "@/ui/icones";
import { Barre, Bouton, C, Carte, Ecran, F, Petit, Section, Texte, useT } from "@/ui/kit";
import { dire, taire } from "@/ui/voix";
import { bruit } from "@/ui/sons";

const nettoyer = (xml: string) => xml.replace(/<svg[^>]*?(viewBox="[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" $1>');
// Sur le site, le CSS cache les effets du rival (éclair, nuage, fumée, larmes…) et les montre seulement pendant l'animation.
// Ici, le dessin est fixe : on enlève ces effets, et quand il perd on garde son visage « après l'éclair » (.post) et ses larmes.
function rivalFixe(xml: string, perd: boolean) {
  let x = xml
    .replace(/<g class="stars">[\s\S]*?<\/g><\/g>/g, "")
    .replace(/<g class="(flag|smoke)">[\s\S]*?<\/g>/g, "")
    .replace(/<(path|rect|polygon) class="(cloud|bolt|soot|spikes)"[^>]*\/>/g, "");
  if (perd) x = x.replace(/<g class="pre">[\s\S]*?<\/g>/, "");
  else x = x.replace(/<path class="tear[^"]*"[^>]*\/>/g, "");
  return x;
}

// Courbes : toi (bleu), le rival (or), l'ETF Monde seul (pointillés). Même calcul que lineChart sur le site.
function Courbes({ series }: { series: { pts: number[]; col: string; w?: number; dash?: boolean }[] }) {
  const t = useT();
  const W = 520, H = 180, pad = 14, tous = series.flatMap(s => s.pts), lo = Math.min(...tous) * 0.97, hi = Math.max(...tous) * 1.03;
  const n = Math.max(1, Math.max(...series.map(s => s.pts.length)) - 1);
  const x = (i: number) => pad + (W - 2 * pad) * (i / n), y = (p: number) => H - pad - (H - 2 * pad) * ((p - lo) / (hi - lo || 1));
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={t("Évolution de la valeur du portefeuille")} style={{ width: "100%", aspectRatio: W / H }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        {series.map((s, k) => (
          <Polyline key={k} points={s.pts.map((p, i) => `${x(i).toFixed(1)},${y(p).toFixed(1)}`).join(" ")} fill="none" stroke={s.col} strokeWidth={s.w ?? 3}
            strokeDasharray={s.dash ? "6 5" : undefined} strokeLinejoin="round" strokeLinecap="round" />
        ))}
      </Svg>
    </View>
  );
}

// Le rival qui parle. Quand il perd la semaine, il tremble (l'éclair du site, en plus simple).
function Rival({ cle, humeur, texte, clips, version }: { cle: CleRival; humeur: "neutral" | "smug" | "lose"; texte: string; clips: string[]; version: string }) {
  const { j, changer } = useJoueur();
  const t = useT();
  const xml = useMemo(() => nettoyer(rivalFixe(rivalSVG(cle, humeur, 84), humeur === "lose")), [cle, humeur]);
  const secousse = useMemo(() => new Animated.Value(0), [version]);
  useEffect(() => {
    if (j.voix) dire(clips, j.langue);
    // Le rival perd la semaine : l'éclair (zap) puis le petit air triste, comme strikeFX sur le site.
    let minuteur: ReturnType<typeof setTimeout> | undefined;
    if (humeur === "lose") { bruit("zap"); minuteur = setTimeout(() => bruit("lose"), 1200); }
    if (humeur === "lose") Animated.sequence([0, 1, 2, 3, 4, 5].map(i => Animated.timing(secousse, { toValue: i % 2 ? -6 : 6, duration: 60, useNativeDriver: true })).concat([Animated.timing(secousse, { toValue: 0, duration: 60, useNativeDriver: true })])).start();
    return () => { taire(); if (minuteur) clearTimeout(minuteur); };
  }, [version]);
  return (
    <View style={st.rv}>
      <Animated.View style={{ transform: [{ translateX: secousse }] }} importantForAccessibility="no-hide-descendants">
        <SvgXml xml={xml} width={84} height={84 * 130 / 112} />
      </Animated.View>
      <View style={st.rvBulle}>
        <View style={st.entre}>
          <Text style={st.qui}>{t(RIVAUX[cle].name)}</Text>
          <Pressable onPress={() => { if (j.voix) taire(); changer({ voix: !j.voix }); }} accessibilityRole="button" accessibilityLabel={t(j.voix ? "Couper la voix du rival" : "Activer la voix du rival")} hitSlop={10}>
            <Text style={st.voix}>{j.voix ? "🔊" : "🔇"}</Text>
          </Pressable>
        </View>
        <Text style={st.rvTx}>{t(texte)}</Text>
      </View>
    </View>
  );
}

function Fermer() {
  const t = useT();
  return (
    <View style={st.haut}>
      <Pressable accessibilityRole="button" accessibilityLabel={t("Fermer")} onPress={() => (router.canGoBack() ? router.back() : router.replace("/jouer"))} style={st.fermer}>
        <IcFermer couleur={C.encre} taille={20} />
      </Pressable>
    </View>
  );
}

export default function Simulateur() {
  const { j, commencerSaison, avancerSemaine, passerOrdre, changerMontant, gagner, compter } = useJoueur();
  const t = useT();
  const [rival, setRival] = useState<CleRival>("equilibre");
  const [ord, setOrd] = useState<{ id: string; achat: boolean } | null>(null);
  const [actus, setActus] = useState<string | null>(null);
  const S = j.sim;

  // ---- Avant la première saison ----
  if (!S) {
    return (
      <Ecran dessus haut={<Fermer />}>
        <Text style={st.h1}>{t("Simulateur de portefeuille")}</Text>
        <Texte style={{ color: C.doux }}>{typo(traduireHtml("Tu gères 10 000 € <b>virtuels</b> pendant 26 semaines. Tu choisis parmi des ETF et des actions, tu avances semaine après semaine, et tu vois comment réagissent tes choix face aux événements.", j.langue))}</Texte>
        <Bouton type="or" titre={t("Commencer une saison")} onPress={commencerSaison} />
        <Carte style={{ gap: 6 }}>
          <Text style={st.gras}>{t("Marché d'entraînement")}</Text>
          {["Les prix de cette version sont <b>fictifs</b> : ils évoluent au hasard, avec des événements inventés pour apprendre. Ils ne représentent pas de vraies cotations.",
            "Frais de 0,1 % à chaque ordre, comme sur une vraie plateforme.", "Ton résultat est comparé à un simple ETF Monde et à deux rivaux IA, avec des règles claires.",
            "Un coach t'explique chaque semaine ce qui s'est passé, sans recommander de produit réel."].map(x => <Texte key={x} style={{ color: C.doux, fontSize: 14.5 }}>• {typo(traduireHtml(x, j.langue))}</Texte>)}
        </Carte>
        <Petit>{t("Simulation pédagogique, sans argent réel ni conseil en investissement.")}</Petit>
      </Ecran>
    );
  }

  // ---- Fin de saison ----
  if (S.w >= SAISON) return <FinSaison S={S} />;

  // ---- Une semaine ----
  const v = valeur(S), ret = v / DEPART - 1, br = S.bench[S.bench.length - 1] / DEPART - 1;
  const co = coach(S, rival), pr = paroleRival(S, rival), rv = valeurRival(S, rival);
  const montants: [number | "max", string][] = [[500, "500 €"], [1000, "1 000 €"], [2000, "2 000 €"], ["max", t("Tout")]];
  const pied = <View style={st.pied}><Bouton type="or" style={{ alignSelf: "stretch" }} titre={t("Avancer d'une semaine")} onPress={() => { setOrd(null); avancerSemaine(); }} /></View>;

  return (
    <Ecran dessus haut={<Fermer />} pied={pied}>
      <View style={st.entre}><Text style={st.tag}>{t("Saison d'entraînement")}</Text><Text style={st.petit}>{t("Semaine §1 / §2", S.w, SAISON)}</Text></View>
      <Barre part={S.w / SAISON} />

      <Carte style={{ gap: 6 }}>
        <View style={st.kk}>
          <KashyDessin taille={64} humeur={co.humeur} tenue="trader" />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={st.qui}>{t("Kashy, ton coach")}</Text>
            {co.intro ? <Texte style={{ fontSize: 14.5 }}>{t(co.intro)}</Texte> : co.lignes.map(([a, b]) => {
              // Sur le site, chaque ligne est « <b>Titre</b> texte » : on la traduit d'un bloc.
              const [ta, tb] = traduireAvecTitre(a, b, j.langue);
              return <Texte key={a} style={{ fontSize: 14.5 }}><Text style={st.gras}>{typo(ta)} </Text>{typo(tb)}</Texte>;
            })}
            {co.question ? <Texte style={{ fontSize: 14, color: C.doux, fontStyle: "italic" }}>{t(co.question)}</Texte> : null}
          </View>
        </View>
        <Petit>{t("Kashy explique, il ne recommande aucun produit réel.")}</Petit>
      </Carte>

      <Carte style={{ gap: 8 }}>
        <Text style={st.tag}>{t("Rival IA")}</Text>
        <View style={st.puces}>
          {(Object.keys(RIVAUX) as CleRival[]).map(k => (
            <Pressable key={k} onPress={() => setRival(k)} accessibilityRole="button" accessibilityState={{ selected: rival === k }} style={[st.puce, rival === k && st.puceOn]}>
              <Text style={[st.puceTx, rival === k && { color: C.or2 }]}>{t(RIVAUX[k].name.replace("Rival ", ""))}</Text>
            </Pressable>
          ))}
        </View>
        <Rival cle={rival} humeur={pr.humeur} texte={pr.texte} clips={pr.clips} version={S.sid + ":" + S.w + ":" + rival} />
        <Petit style={{ fontFamily: F.corps, fontSize: 13.5 }}>{t(RIVAUX[rival].desc)}</Petit>
        <View style={st.entre}><Text style={st.cle}>{t("Sa valeur")}</Text><Text style={st.val}>{eur(rv)} ({pct(rv / DEPART - 1)})</Text></View>
        <View style={st.entre}><Text style={st.cle}>{t("La tienne")}</Text><Text style={st.val}>{eur(v)} ({pct(ret)})</Text></View>
      </Carte>

      <Carte style={{ gap: 6 }}>
        <Petit>{t("Valeur de ton portefeuille")}</Petit>
        <View style={st.entre}><Text style={st.gros}>{eur(v)}</Text><Text style={[st.var, { color: ret >= 0 ? C.okTexte : C.koTexte }]}>{pct(ret)}</Text></View>
        <Petit>{t("Liquidités")} : {eur(S.cash)} · {t("ETF Monde seul")} : {pct(br)}</Petit>
        <Courbes series={[{ pts: S.bench, col: C.doux, dash: true, w: 2 }, { pts: S.bots[rival].hist, col: "#d99a00", w: 2.5 }, { pts: S.hist, col: C.bleu }]} />
        <Petit>{t(`Bleu = toi · Or = ${RIVAUX[rival].name} · Pointillé = ETF Monde. Prix fictifs.`)}</Petit>
      </Carte>

      {S.last ? (
        <Carte style={{ gap: 4, borderColor: C.or }}>
          <Text style={st.tag}>{t("Événement d'entraînement")}</Text>
          <Texte style={st.gras}>{t(S.last.t)}</Texte>
          <Petit style={{ fontFamily: F.corps, fontSize: 13.5 }}>{t(S.last.why)}</Petit>
        </Carte>
      ) : null}
      {S.maxShare > 0.5 ? <Carte style={{ borderColor: C.ko }}><Texte style={{ fontSize: 14.5 }}>{(() => { const [a, c] = traduireAvecTitre("Attention :", "plus de la moitié de ton portefeuille est dans un seul titre. Si ce titre chute, tout le portefeuille chute avec lui.", j.langue); return <><Text style={st.gras}>{typo(a)} </Text>{typo(c)}</>; })()}</Texte></Carte> : null}

      <Section titre={t("Montant par ordre")} />
      <View style={st.puces}>
        {montants.map(([m, nom]) => (
          <Pressable key={String(m)} onPress={() => changerMontant(m)} accessibilityRole="button" accessibilityState={{ selected: S.amt === m }} style={[st.puce, S.amt === m && st.puceOn]}>
            <Text style={[st.puceTx, S.amt === m && { color: C.or2 }]}>{nom}</Text>
          </Pressable>
        ))}
      </View>

      <Carte style={{ gap: 14 }}>
        {TITRES.map(x => {
          const u = S.pos[x.id] || 0, vx = u * S.px[x.id], part = v ? vx / v : 0, c = S.chg[x.id];
          const ouvert = ord?.id === x.id, q = ouvert ? devis(S, x.id, ord!.achat) : null;
          return (
            <View key={x.id} style={{ gap: 6 }}>
              <View style={st.entre}><Text style={st.gras}>{t(x.name)}</Text><Text style={st.val}>{S.px[x.id].toFixed(2).replace(".", ",")} €</Text></View>
              <View style={st.entre}>
                <Text style={[st.petit, { flex: 1 }]}>{u > 0 ? t("Tu en détiens pour §1 (§2 %)", eur(vx), (part * 100).toFixed(0)) : t(x.sub)}</Text>
                {S.w ? <Text style={[st.petit, { color: c >= 0 ? C.okTexte : C.koTexte, fontFamily: F.noir }]}>{pct(c)}</Text> : null}
              </View>
              <View style={st.puces}>
                <Pressable onPress={() => setOrd({ id: x.id, achat: true })} accessibilityRole="button" accessibilityLabel={`${t("Acheter")} ${t(x.name)}`} style={[st.puce, ouvert && ord!.achat && st.puceOn]}>
                  <Text style={[st.puceTx, ouvert && ord!.achat && { color: C.or2 }]}>{t("Acheter")}</Text>
                </Pressable>
                <Pressable disabled={u <= 0} onPress={() => setOrd({ id: x.id, achat: false })} accessibilityRole="button" accessibilityState={{ disabled: u <= 0 }} accessibilityLabel={`${t("Vendre")} ${t(x.name)}`}
                  style={[st.puce, u <= 0 && { opacity: 0.45 }, ouvert && !ord!.achat && st.puceOn]}>
                  <Text style={[st.puceTx, ouvert && !ord!.achat && { color: C.or2 }]}>{t("Vendre")}</Text>
                </Pressable>
                <Pressable onPress={() => { const o = actus === x.id ? null : x.id; setActus(o); if (o) { gagner("news:" + o, 3); compter("reads"); } }} accessibilityRole="button"
                  accessibilityState={{ expanded: actus === x.id }} style={[st.puce, actus === x.id && st.puceOn]}>
                  <Text style={[st.puceTx, actus === x.id && { color: C.or2 }]}>{t("Actus")}</Text>
                </Pressable>
              </View>
              {ouvert && q ? (
                <View style={st.ordre} accessibilityLabel={t("Vérifier l'ordre avant de confirmer")}>
                  <View style={st.entre}><Text style={st.gras}>{t(ord!.achat ? "Achat" : "Vente")}</Text><Text style={st.petit}>{t(x.name)}</Text></View>
                  {q.ok ? (
                    <>
                      <View style={st.entre}><Text style={st.cle}>{t(ord!.achat ? "Montant investi" : "Valeur vendue")}</Text><Text style={st.val}>{eur(q.A)}</Text></View>
                      <View style={st.entre}><Text style={st.cle}>{t("Frais (0,1 %)")}</Text><Text style={st.val}>{ord!.achat ? "+ " : "− "}{eur(q.fee)}</Text></View>
                      <View style={st.entre}><Text style={st.gras}>{t(ord!.achat ? "Total payé" : "Tu reçois")}</Text><Text style={st.gras}>{eur(q.total)}</Text></View>
                    </>
                  ) : <Texte style={{ fontSize: 14 }}>{t(ord!.achat ? "Pas assez de liquidités pour cet achat." : "Tu n'as rien à vendre.")}</Texte>}
                  <View style={st.puces}>
                    <Bouton type="lien" titre={t("Annuler")} onPress={() => setOrd(null)} />
                    {q.ok ? <Bouton titre={t(ord!.achat ? "Confirmer l'achat" : "Confirmer la vente")} onPress={() => { passerOrdre(x.id, ord!.achat); setOrd(null); }} /> : null}
                  </View>
                </View>
              ) : null}
              {actus === x.id ? (
                <View style={st.ordre}>
                  {S.news[x.id].length ? S.news[x.id].slice(-4).reverse().map((n, i) => (
                    <View key={i} style={{ gap: 2 }}>
                      <Text style={st.petit}><Text style={st.gras}>{t("Semaine §1", n.w)}</Text> · <Text style={{ color: n.c >= 0 ? C.okTexte : C.koTexte }}>{pct(n.c)}</Text></Text>
                      <Texte style={{ fontSize: 14 }}>{t(n.t)}</Texte>
                      <Petit>{t(n.why)}</Petit>
                    </View>
                  )) : <Petit>{t("Aucune actualité pour l'instant. Avance d'une semaine.")}</Petit>}
                  <Petit>{t("Actualités d'entraînement, inventées pour apprendre.")}</Petit>
                </View>
              ) : null}
            </View>
          );
        })}
      </Carte>
      <Petit>{t("Simulation pédagogique, sans argent réel. Les prix sont fictifs et aléatoires.")}</Petit>
    </Ecran>
  );
}

function FinSaison({ S }: { S: Saison }) {
  const { j, commencerSaison } = useJoueur();
  const t = useT();
  const b = bilanSaison(S), ret = b.v / DEPART - 1, br = b.bv / DEPART - 1;
  const lignes: [string, string][] = [
    ["Ton portefeuille", `${eur(b.v)} (${pct(ret)})`], ["ETF Monde seul", `${eur(b.bv)} (${pct(br)})`],
    ["Pire baisse (ton portefeuille)", `−${(b.pireMoi * 100).toFixed(1).replace(".", ",")} %`], ["Pire baisse (ETF Monde)", `−${(b.pireEtf * 100).toFixed(1).replace(".", ",")} %`],
    ["Rival Équilibre", `${eur(b.rE)} (${pct(b.rE / DEPART - 1)})`], ["Rival Audacieux", `${eur(b.rA)} (${pct(b.rA / DEPART - 1)})`], ["Frais payés", eur(S.fees)],
  ];
  return (
    <Ecran dessus haut={<Fermer />} pied={<View style={st.pied}><Bouton type="or" style={{ alignSelf: "stretch" }} titre={t("Nouvelle saison")} onPress={commencerSaison} /></View>}>
      <Text style={st.tag}>{t("Saison terminée")}</Text>
      <Text style={st.h1}>{eur(b.v)}</Text>
      <Text style={[st.var, { color: ret >= 0 ? C.okTexte : C.koTexte }]}>{pct(ret)} <Text style={st.petit}>{t("en §1 semaines", SAISON)}</Text></Text>
      <Carte><Rival cle="equilibre" humeur={b.rival.humeur} texte={b.rival.texte} clips={b.rival.clips} version={"fin:" + S.sid} /></Carte>
      <Carte style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
        <KashyDessin taille={72} humeur={b.gagne ? "celebrate" : "think"} tenue="trader" />
        <Texte style={{ flex: 1, fontSize: 14.5 }}>{t(b.gagne ? "Bravo, tu as battu le Rival Équilibre ! Regarde bien pourquoi : le talent ou la chance ?" : "Le Rival Équilibre a fait mieux cette fois. Regarde ce qu'il a fait différemment, puis retente ta chance.")}</Texte>
      </Carte>
      <Carte style={{ gap: 8 }}>
        <Courbes series={[{ pts: S.bench, col: C.doux, dash: true, w: 2 }, { pts: S.bots.equilibre.hist, col: "#d99a00", w: 2.5 }, { pts: S.bots.audacieux.hist, col: "#16a34a", w: 2.5 }, { pts: S.hist, col: C.bleu }]} />
        <Petit>{t("Bleu = toi · Or = Rival Équilibre · Vert = Rival Audacieux · Pointillé = ETF Monde.")}</Petit>
        {lignes.map(([k, val]) => <View key={k} style={st.entre}><Text style={st.cle}>{t(k)}</Text><Text style={st.val}>{val}</Text></View>)}
        <View style={st.ordre}><Text style={st.gras}>{t(b.titre)}</Text><Texte style={{ fontSize: 14.5 }}>{t(b.texte)}</Texte></View>
      </Carte>
      <Carte style={{ gap: 6 }}>
        <Section titre={t("À retenir")} />
        {[["Le hasard pèse lourd", "sur 26 semaines : un bon résultat ne prouve pas une bonne méthode."], ["Gain et risque vont ensemble", ": regarde la pire baisse, pas seulement le résultat final."],
          ["Les frais s'accumulent", ": chaque ordre a un coût."], ["Un ETF diversifié", "sert de repère : battre ce repère demande de prendre des risques."]].map(([a, c]) => (
          <Texte key={a} style={{ fontSize: 14.5 }}>• {(() => { const [x, y] = traduireAvecTitre(a, c, j.langue); return <><Text style={st.gras}>{typo(x)}</Text> {typo(y)}</>; })()}</Texte>
        ))}
      </Carte>
      <Petit>{t("Simulation pédagogique, sans argent réel ni conseil en investissement.")}</Petit>
    </Ecran>
  );
}

const st = StyleSheet.create({
  pied: { width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8 },
  haut: { flexDirection: "row", width: "100%", maxWidth: 640, alignSelf: "center", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  fermer: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.carte, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, alignItems: "center", justifyContent: "center" },
  h1: { fontFamily: F.titre, fontSize: 30, color: C.encre },
  tag: { fontFamily: F.noir, fontSize: 13, color: C.bleu },
  petit: { fontFamily: F.demi, fontSize: 13, color: C.doux },
  gras: { fontFamily: F.noir, color: C.encre, fontSize: 15 },
  gros: { fontFamily: F.titre, fontSize: 28, color: C.encre },
  var: { fontFamily: F.noir, fontSize: 16 },
  entre: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  cle: { flex: 1, fontFamily: F.corps, fontSize: 14, color: C.doux },
  val: { fontFamily: F.noir, fontSize: 14, color: C.encre },
  kk: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  qui: { fontFamily: F.gras, fontSize: 12.5, letterSpacing: 0.6, color: C.bleu },
  rv: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  rvBulle: { flex: 1, backgroundColor: C.pale, borderWidth: 1, borderColor: C.encre, borderBottomWidth: 3, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, gap: 4 },
  rvTx: { fontFamily: F.corps, fontSize: 14.5, lineHeight: 21, color: C.encre },
  voix: { fontSize: 18 },
  puces: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
  puce: { borderRadius: 10, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 12, paddingVertical: 8, minHeight: 40, justifyContent: "center" },
  puceOn: { backgroundColor: C.encre, borderColor: C.encre },
  puceTx: { fontFamily: F.noir, fontSize: 13.5, color: C.encre },
  ordre: { gap: 8, backgroundColor: C.pale, borderRadius: 12, borderWidth: 1, borderColor: C.ligne, padding: 12 },
});

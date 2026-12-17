// La Ligue (viewLigue) et les cercles d'amis (viewAmis), comme sur le site.
// Pour être en ligne, il faut un pseudo et l'accord d'un parent (une multiplication à résoudre).
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Linking, Modal, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View, type ScrollViewInstance } from "react-native";
import { SvgXml } from "react-native-svg";
import { cupSVG } from "@/contenu/dessins";
import { CHAT_Q, CODE_AL, codeOK, distressed, fmtCode, msgOK, normCode, pseudoOK } from "@/contenu/ligue-site";
import { useJoueur } from "@/etat/joueur";
import {
  AV_COLS, LG_SIZE, LG_SOLO, LIGUES, classement, couleurSure, effacerMesDonnees, enLigne, lgZones, lireLigue, lireMessages,
  nouveauCode, posterMessage, pseudoAuHasard, signalerMessage, tempsRestant, type Ligne, type Message,
} from "@/etat/ligue";
import { KashyDessin } from "./dessin";
import { Barre, Bouton, C, Carte, CarteNuit, F, Petit, Section, Texte, useT } from "./kit";

const Coupe = ({ tier, taille, eteinte = false }: { tier: number; taille: number; eteinte?: boolean }) => {
  const xml = useMemo(() => cupSVG(tier, taille, eteinte).replace(/<svg[^>]*?(viewBox="[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" $1>'), [tier, taille, eteinte]);
  return <View importantForAccessibility="no-hide-descendants" accessible={false}><SvgXml xml={xml} width={taille} height={taille} /></View>;
};
const Avatar = ({ nom, col, taille = 34 }: { nom: string; col: string; taille?: number }) => (
  <View style={[st.av, { width: taille, height: taille, borderRadius: taille / 2, backgroundColor: couleurSure(col) }]}>
    <Text style={[st.avTx, { fontSize: taille * 0.45 }]}>{(nom || "?").trim().charAt(0).toUpperCase() || "?"}</Text>
  </View>
);
const nomAffiche = (r: Ligne, moiNomme: boolean) => (r.me ? (moiNomme ? r.name : "Toi") : pseudoOK(r.name).ok ? r.name : "Joueur");

// ---- Avatar de ligue et accord parental (profCard) ----
function CarteProfil() {
  const { j, changer, profil, synchroLigue } = useJoueur();
  const t = useT();
  const P = j.prof;
  const [brouillon, setBrouillon] = useState(P?.name ?? "");
  const [err, setErr] = useState("");
  const [q] = useState(() => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)]);
  const [rep, setRep] = useState("");
  const [errP, setErrP] = useState("");
  const [oubli, setOubli] = useState(0);
  const [oubliMsg, setOubliMsg] = useState("");
  const col = P?.col ?? AV_COLS[0];

  const enregistrerPseudo = () => {
    const v = brouillon.trim().replace(/\s+/g, " "), ck = pseudoOK(v);
    if (!ck.ok) return setErr(ck.why ?? "");
    setErr("");
    changer({ prof: { ...profil(), name: v } });
  };
  const rejoindre = () => {
    if (+rep !== q[0] * q[1]) return setErrP(t("Ce n'est pas la bonne réponse. Demande à un parent."));
    const d = new Date(), consent = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    changer({ prof: { ...profil(), online: true, ask: false, consent } });
    setErrP(""); setTimeout(synchroLigue, 0);
  };
  const oublier = async () => {
    if (!oubli) { setOubli(1); setOubliMsg(t("Appuie encore une fois pour confirmer : ton pseudo, tes XP de ligue et tes messages seront effacés du serveur.")); return; }
    setOubli(0);
    try { await effacerMesDonnees(profil()); changer({ prof: { ...profil(), online: false, ask: false }, circles: [] }); setOubliMsg(t("C'est fait : tes données en ligne sont supprimées.")); }
    catch { setOubliMsg(t("La suppression n'a pas pu se faire. Réessaie, ou demande à l'adulte qui gère l'app.")); }
  };

  return (
    <Carte>
      <Section titre={t("Ton avatar de ligue")} />
      <Petit style={st.p}>{t("Choisis le pseudo que tu veux (3 à 16 caractères). Pas de gros mots, et évite ton vrai nom de famille.")}</Petit>
      <View style={st.ligneAv}><Avatar nom={brouillon} col={col} /><Text style={st.nom}>{brouillon || t("Ton pseudo")}</Text></View>
      <View style={st.rangee}>
        <TextInput value={brouillon} onChangeText={x => { setBrouillon(x); setErr(""); }} maxLength={16} placeholder={t("Ton pseudo")} placeholderTextColor={C.doux}
          autoCapitalize="words" autoCorrect={false} accessibilityLabel={t("Ton pseudo")} style={[st.champ, { flex: 1 }]} />
        <Bouton type="lien" titre={t("Au hasard")} onPress={() => { setBrouillon(pseudoAuHasard()); setErr(""); }} />
      </View>
      {err ? <Text style={st.err}>{t(err)}</Text> : null}
      <View style={st.couleurs}>
        {AV_COLS.map(c => (
          <Pressable key={c} onPress={() => changer({ prof: { ...profil(), col: c } })} accessibilityRole="button" accessibilityLabel={t("couleur")} accessibilityState={{ selected: col === c }}
            style={[st.pastille, { backgroundColor: c }, col === c && st.pastilleOn]} />
        ))}
      </View>
      <Bouton titre={P?.name ? t("Enregistrer mon avatar") : t("Valider mon avatar")} onPress={enregistrerPseudo} />

      {P?.name && !P.online ? (P.ask ? (
        <View style={st.parent}>
          <Texte style={{ fontSize: 14.5 }}><Text style={{ fontFamily: F.noir }}>{t("À faire avec un parent.")} </Text>{t("Ton pseudo, ta couleur et tes XP de ligue seront visibles des autres joueurs. Tu pourras aussi écrire dans des cercles d'amis privés. Aucune autre information n'est envoyée.")}</Texte>
          <Bouton type="lien" titre={t("Lire les règles de confidentialité")} onPress={() => Linking.openURL("https://www.kashquest.fr/confidentialite.html")} />
          <Texte style={{ fontSize: 14.5 }}>{t("Question pour le parent : combien font §1 × §2 ?", q[0], q[1])}</Texte>
          <TextInput value={rep} onChangeText={setRep} keyboardType="number-pad" accessibilityLabel={t("Réponse du parent")} style={st.champ} />
          {errP ? <Text style={st.err}>{errP}</Text> : null}
          <Bouton type="or" titre={t("Un parent est d'accord, je rejoins")} onPress={rejoindre} />
          <Bouton type="lien" titre={t("Annuler")} onPress={() => changer({ prof: { ...profil(), ask: false } })} />
        </View>
      ) : (
        <Bouton type="or" titre={t("Rejoindre le classement en ligne")} onPress={() => changer({ prof: { ...profil(), ask: true } })} />
      )) : null}
      {P?.name && P.online ? (
        <View style={{ gap: 4 }}>
          <Petit>{t("Tu es dans le classement en ligne.")}</Petit>
          <Bouton type="lien" titre={t("Quitter")} onPress={() => changer({ prof: { ...profil(), online: false, ask: false } })} />
          <Bouton type="lien" titre={t("Effacer mes données en ligne")} onPress={oublier} />
          {oubliMsg ? <Petit style={{ fontFamily: F.gras }}>{oubliMsg}</Petit> : null}
        </View>
      ) : null}
    </Carte>
  );
}

// ---- La Ligue ----
export function VueLigue() {
  const { j, changer, synchroLigue } = useJoueur();
  const t = useT();
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [erreur, setErreur] = useState(false);
  const L = j.lg, nomme = !!j.prof?.name, enL = enLigne(j.prof);

  const charger = useCallback(async () => {
    await synchroLigue();
    if (!enLigne(j.prof)) return;
    try { setLignes(await lireLigue(L.tier, L.cyc, LG_SIZE)); setErreur(false); } catch { setErreur(true); }
  }, [L.tier, L.cyc, enL]);
  useEffect(() => { charger(); const id = setInterval(charger, 15000); return () => clearInterval(id); }, [charger]);

  // Pendant l'affichage, on ne crée pas l'avatar (ça changerait l'état en plein rendu) : on prend un avatar vide.
  const st0 = classement(L, j.prof ?? { id: "moi", tok: "", name: "", col: AV_COLS[0], online: false, ask: false }, enL ? lignes : []), n = st0.length, z = lgZones(n);
  const moi = st0.find(x => x.me)!, haut = L.tier === LIGUES.length - 1, bas = L.tier === 0, lig = LIGUES[L.tier];
  let cible = 0, etiquette = "";
  if (n >= 5) { cible = Math.max(1, st0[Math.max(0, z.up - 1)].xp); etiquette = haut ? "Pour rester champion" : "Pour monter"; }
  else if (!haut) { cible = LG_SOLO[L.tier]; etiquette = "Pour monter"; }

  const message = !nomme ? t("Crée ton avatar pour apparaître dans le classement.")
    : n < 5 ? (!haut ? t("Peu de joueurs dans ta ligue : atteins §1 XP avant la fin du cycle pour monter.", LG_SOLO[L.tier]) : t("Tu es au sommet : Diamant Cristal !"))
    : moi.rank! <= z.up ? (haut ? t("Tu es dans le top §1 : tu gardes le titre de Diamant Cristal.", z.up) : t("Tu es dans la zone de promotion ! Garde ta place jusqu'à la fin du cycle."))
    : z.down && moi.rank! > n - z.down && !bas ? t("Attention, zone de relégation ! Dépasse le joueur au-dessus de toi pour en sortir.")
    : t(haut ? "Il te faut encore §1 XP pour entrer dans la zone des champions." : "Il te faut encore §1 XP pour entrer dans la zone de promotion.", Math.max(1, st0[z.up - 1].xp - L.cx + 1));

  const r = L.last;
  const resultat = r ? (() => {
    // La phrase entière, puis traduite d'un bloc. §1 = rang, §2 = nombre de joueurs, §3 = nouvelle ligue.
    const nm = t(LIGUES[r.nt].n), plusieurs = r.n > 1;
    const modele = r.res === "up" ? (plusieurs ? "Promotion ! Tu finis §1e sur §2 joueurs et montes en Ligue §3." : "Promotion ! Tu finis §1e et montes en Ligue §3.")
      : r.res === "down" ? (plusieurs ? "Tu finis §1e sur §2 joueurs et descends en Ligue §3. Reviens plus fort !" : "Tu finis §1e et descends en Ligue §3. Reviens plus fort !")
      : r.res === "top" ? "Tu finis §1e et gardes la Ligue Diamant Cristal !" : plusieurs ? "Tu finis §1e sur §2 joueurs et restes en Ligue §3." : "Tu finis §1e et restes en Ligue §3.";
    const txt = t(modele, r.rank, r.n, nm);
    return (
      <Carte style={{ flexDirection: "row", gap: 12, alignItems: "center", borderColor: r.res === "down" ? C.ko : C.or }}>
        <Coupe tier={r.nt} taille={72} eteinte={r.res === "down"} />
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={st.nom}>{t("Cycle terminé")}</Text>
          <Texte style={{ fontSize: 14.5 }}>{txt}</Texte>
          <Bouton titre="OK" onPress={() => changer({ lg: { ...L, last: null } })} />
        </View>
      </Carte>
    );
  })() : null;

  return (
    <>
      {resultat}
      <CarteNuit style={{ alignItems: "center", gap: 8 }}>
        <Coupe tier={L.tier} taille={130} />
        <Text style={st.nuitK}>{t("Ligue")}</Text>
        <Text style={st.nuitT}>{t(lig.n)}</Text>
        <View style={st.puces}>
          {[t("Fin dans §1", tempsRestant()), n > 1 ? t("§1 joueurs", n) : t("1 joueur"), t("§1 XP ce cycle", L.cx)].map(x => <Text key={x} style={st.puce}>{x}</Text>)}
        </View>
        {cible ? (
          <View style={{ alignSelf: "stretch", gap: 4 }}>
            <View style={st.entre}><Text style={st.nuitP}>{t(etiquette)}</Text><Text style={st.nuitP}>{Math.min(L.cx, cible)} / {cible} XP</Text></View>
            <Barre part={L.cx / cible} couleur={C.or} fond="rgba(255,255,255,0.15)" />
          </View>
        ) : <Text style={st.nuitP}>{t("Tu es au sommet !")}</Text>}
      </CarteNuit>

      {!nomme ? <CarteProfil /> : null}

      <Carte>
        <View style={st.entre}><Section titre={t("Classement")} /><Text style={st.badge}>{n > 1 ? t("§1 joueurs", n) : t("1 joueur")}</Text></View>
        <Petit style={st.p}>{message}</Petit>
        {st0.map(x => {
          const zone = z.up && x.rank! <= z.up ? "haut" : z.down && !bas && x.rank! > n - z.down ? "bas" : "";
          return (
            <View key={x.id + x.rank} style={[st.rang, x.me && st.rangMoi, zone === "haut" && { borderLeftColor: C.ok }, zone === "bas" && { borderLeftColor: C.ko }]}>
              <Text style={[st.num, x.rank! <= 3 && { color: C.orTexte }]}>{x.rank}</Text>
              <Avatar nom={nomAffiche(x, nomme)} col={x.col} taille={30} />
              <Text style={[st.nomL, x.me && { fontFamily: F.noir }]} numberOfLines={1}>{nomAffiche(x, nomme)}</Text>
              <Text style={st.xp}>{x.xp} XP</Text>
            </View>
          );
        })}
        {z.up || z.down ? <Petit>{z.up ? `▲ ${t("Top §1 : ", z.up)}${t(haut ? "champions" : "promotion")}` : ""}{z.down && !bas ? `   ▼ ${t("§1 derniers : relégation", z.down)}` : ""}</Petit> : null}
        <Petit>{enL ? (erreur ? t("Connexion impossible pour le moment : tes XP sont gardés et seront envoyés plus tard.") : t("Classement en ligne · joueurs réels")) : t("Classement local : tu es seul pour l'instant.")}</Petit>
      </Carte>

      <Carte>
        <Section titre={t("Ta vitrine")} />
        <View style={st.vitrine}>
          {LIGUES.map((l, i) => (
            <View key={l.id} style={[st.marche, i === L.tier && st.marcheOn]}>
              <Coupe tier={i} taille={42} eteinte={i > L.tier} />
              <Text style={st.marcheTx} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{t(l.n.split(" ")[0])}</Text>
            </View>
          ))}
        </View>
        <Petit style={st.p}>{n < 5 ? t("Dès qu'il y a au moins 5 joueurs dans ta ligue, les meilleurs montent et les derniers descendent.") : t("Les meilleurs de la ligue montent d'une coupe, les derniers descendent.")} {t("Gagne de l'XP en jouant, en lisant et avec le défi du jour.")}</Petit>
      </Carte>

      {nomme ? <CarteProfil /> : null}

      {L.hist.length ? (
        <Carte>
          <Section titre={t("Tes derniers cycles")} />
          {L.hist.slice(0, 5).map((h, i) => (
            <View key={i} style={st.entre}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}><Coupe tier={h.tier} taille={22} /><Text style={st.nomL}>{t("Ligue §1", t(LIGUES[h.tier].n))}</Text></View>
              <Text style={st.xp}>{h.rank}e · {h.xp} XP · {h.res === "up" ? "▲" : h.res === "down" ? "▼" : h.res === "top" ? "★" : "="}</Text>
            </View>
          ))}
        </Carte>
      ) : null}
    </>
  );
}

// ---- Fenêtre d'aide si un message montre un mal-être (helpModal) ----
function Aide({ visible, fermer }: { visible: boolean; fermer: () => void }) {
  const t = useT();
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={fermer}>
      <View style={st.voile}>
        <View style={st.aide} accessibilityViewIsModal>
          <KashyDessin humeur="worried" taille={90} />
          <Text style={st.aideT} accessibilityRole="header">{t("Tu n'es pas seul")}</Text>
          <Texte>{t("On dirait que ça ne va pas fort. Ton message n'a été envoyé à personne. Parles-en à un adulte de confiance, un parent, un prof ou l'infirmière scolaire.")}</Texte>
          <Pressable style={st.appel} accessibilityRole="link" onPress={() => Linking.openURL("tel:3114")}>
            <Text style={st.appelN}>3114</Text><Text style={st.appelD}>{t("Prévention du suicide, en France. Gratuit, 24h/24 et 7j/7.")}</Text>
          </Pressable>
          <Pressable style={st.appel} accessibilityRole="link" onPress={() => Linking.openURL("tel:0800235236")}>
            <Text style={st.appelN}>0 800 235 236</Text><Text style={st.appelD}>{t("Fil Santé Jeunes, pour les 12-25 ans. Gratuit et anonyme, de 9h à 23h.")}</Text>
          </Pressable>
          <Petit>{t("En cas de danger immédiat : appelle le 15 ou le 112.")}</Petit>
          <Bouton type="or" titre={t("J'ai compris")} onPress={fermer} />
        </View>
      </View>
    </Modal>
  );
}

// ---- Un cercle de chat ----
function Cercle({ code, retour }: { code: string; retour: () => void }) {
  const { j, changer, profil, annoncer } = useJoueur();
  const t = useT();
  const c = j.circles.find(x => x.code === code)!;
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [brouillon, setBrouillon] = useState("");
  const [err, setErr] = useState("");
  const [aide, setAide] = useState(false);
  const dernier = useRef(0), defil = useRef<ScrollViewInstance>(null);
  const moi = j.prof?.id;

  const rafraichir = useCallback(async () => {
    try { setMsgs(await lireMessages(code)); setErr(e => (e === t("Connexion impossible pour le moment.") ? "" : e)); }
    catch { setErr(t("Connexion impossible pour le moment.")); }
  }, [code]);
  useEffect(() => { rafraichir(); const id = setInterval(rafraichir, 5000); return () => clearInterval(id); }, [rafraichir]);

  const envoyer = async (brut: string) => {
    if (distressed(brut)) { setBrouillon(""); setErr(""); setAide(true); return; }
    const ck = msgOK(brut);
    if (!ck.ok) { setErr(ck.why ? t(ck.why) : ""); return; }
    if (Date.now() - dernier.current < 2000) { setErr(t("Doucement ! Attends une seconde entre deux messages.")); return; }
    dernier.current = Date.now(); setErr(""); setBrouillon("");
    const P = profil();
    setMsgs(m => [...m, { id: -Date.now(), pid: P.id, name: P.name, col: P.col, txt: ck.t!, at: new Date().toISOString() }]);
    try { await posterMessage(code, P, ck.t!); }
    catch (e) {
      const m = String((e as Error)?.message || "");
      if (/aide/.test(m)) setAide(true);
      else setErr(t(/^muet/.test(m) ? "Tu ne peux plus écrire pendant quelques jours : plusieurs de tes messages ont été signalés."
        : /^filtre/.test(m) ? "Message refusé : reste poli, et pas de lien, de numéro ni d'autre appli."
        : /^pause/.test(m) ? "Tu as envoyé beaucoup de messages : fais une pause d'une heure." : "Message non envoyé : réessaie dans un instant."));
    }
    rafraichir();
  };
  const signaler = (m: Message) => {
    setMsgs(x => x.filter(y => y.id !== m.id));
    signalerMessage(code, m.id, profil()).catch(() => {});
    annoncer(["Message signalé, merci"]);
  };
  const bloquer = (pid: string) => {
    if (!/^[0-9a-f]{24}$/.test(pid) || pid === moi || j.blk.includes(pid)) return;
    changer({ blk: [...j.blk, pid].slice(-200) });
    annoncer(["Joueur bloqué : tu ne verras plus ses messages"]);
  };
  const visibles = msgs.filter(m => !j.blk.includes(m.pid));
  const heure = (iso: string) => { const d = new Date(iso); return isNaN(+d) ? "" : String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };

  return (
    <Carte style={{ gap: 10 }}>
      <View style={st.entre}>
        <Bouton type="lien" titre={"← " + t("Mes cercles")} onPress={retour} />
        <Bouton type="lien" titre={t("Quitter")} onPress={() => { changer({ circles: j.circles.filter(x => x.code !== code) }); retour(); }} />
      </View>
      <Text style={st.titreC}>{t(c?.name ?? "Cercle d'amis")}</Text>
      <View style={st.rangee}>
        <Petit>{t("Code d'invitation")} : <Text style={{ fontFamily: F.noir, color: C.encre }}>{fmtCode(code)}</Text></Petit>
        <Bouton type="lien" titre={t("Partager")} onPress={() => Share.share({ message: fmtCode(code) })} />
      </View>
      <Petit style={st.p}>{t("Ne partage jamais ton vrai nom, ton adresse, ton école ou ton numéro. Un message gênant ? Appuie sur ⚑ et parles-en à un parent.")}</Petit>
      <ScrollView ref={defil} style={st.liste} contentContainerStyle={{ gap: 8, padding: 8 }} onContentSizeChange={() => defil.current?.scrollToEnd({ animated: false })} accessibilityLiveRegion="polite">
        {!msgs.length ? <Petit style={{ textAlign: "center", marginVertical: 20 }}>{t("Aucun message. Dis bonjour !")}</Petit>
          : !visibles.length ? <Petit style={{ textAlign: "center", marginVertical: 20 }}>{t("Aucun message visible.")}</Petit>
          : visibles.map(m => {
            const mien = m.pid === moi, nom = pseudoOK(m.name).ok ? m.name : "Joueur", ok = msgOK(m.txt).ok;
            return (
              <View key={m.id} style={[st.msg, mien && { flexDirection: "row-reverse" }]}>
                <Avatar nom={nom} col={m.col} taille={28} />
                <View style={[st.bulle, mien && st.bulleMoi]}>
                  <View style={st.rangee}>
                    <Text style={st.msgNom}>{mien ? t("Toi") : nom}</Text>
                    <Text style={st.heure}>{heure(m.at)}</Text>
                    {!mien ? (
                      <>
                        <Pressable onPress={() => bloquer(m.pid)} accessibilityRole="button" accessibilityLabel={t("Bloquer ce joueur")} hitSlop={10}><Text style={st.ico}>🚫</Text></Pressable>
                        <Pressable onPress={() => signaler(m)} accessibilityRole="button" accessibilityLabel={t("Signaler ce message")} hitSlop={10}><Text style={st.ico}>⚑</Text></Pressable>
                      </>
                    ) : null}
                  </View>
                  <Text style={st.msgTx}>{ok ? m.txt : t("[message masqué]")}</Text>
                </View>
              </View>
            );
          })}
      </ScrollView>
      {err ? <Text style={st.err}>{err}</Text> : null}
      <View style={st.rapides} accessibilityLabel={t("Messages rapides")}>
        {CHAT_Q.map(q => <Pressable key={q} onPress={() => envoyer(q)} accessibilityRole="button" style={st.rapide}><Text style={st.rapideTx}>{t(q)}</Text></Pressable>)}
      </View>
      <View style={st.rangee}>
        <TextInput value={brouillon} onChangeText={setBrouillon} maxLength={140} placeholder={t("Ton message")} placeholderTextColor={C.doux} accessibilityLabel={t("Ton message")}
          style={[st.champ, { flex: 1 }]} onSubmitEditing={() => envoyer(brouillon)} returnKeyType="send" />
        <Bouton titre={t("Envoyer")} onPress={() => envoyer(brouillon)} />
      </View>
      <Petit style={st.p}>
        {t("Quelqu'un t'embête ? Signale son message et parles-en à un adulte. Harcèlement : ")}
        <Text style={st.lien} onPress={() => Linking.openURL("tel:3018")}>3018</Text>
        {t(", gratuit et anonyme, de 9h à 23h. Ça ne va pas ? ")}
        <Text style={st.lien} onPress={() => Linking.openURL("tel:3114")}>3114</Text>{t(", 24h/24.")}
      </Petit>
      <Aide visible={aide} fermer={() => setAide(false)} />
    </Carte>
  );
}

// ---- Mes cercles ----
export function VueAmis({ allerLigue }: { allerLigue: () => void }) {
  const { j, changer, profil } = useJoueur();
  const t = useT();
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");

  if (!enLigne(j.prof)) {
    return (
      <Carte>
        <Section titre={t("Chat")} />
        <Texte>{t("Pour discuter avec tes amis, crée ton avatar et rejoins le classement en ligne (avec l'accord d'un parent).")}</Texte>
        <Bouton titre={t("Aller à la Ligue")} onPress={allerLigue} />
      </Carte>
    );
  }
  if (ouvert && j.circles.some(c => c.code === ouvert)) return <Cercle code={ouvert} retour={() => setOuvert(null)} />;

  const creer = () => {
    if (j.circles.length >= 5) return;
    const c = nouveauCode(CODE_AL);
    changer({ circles: [...j.circles, { code: c, name: "Cercle de " + profil().name }] });
    setOuvert(c);
  };
  const rejoindre = () => {
    const c = normCode(code);
    if (!codeOK(c)) return setErr(t("Code invalide : il a 10 caractères (lettres et chiffres)."));
    if (!j.circles.some(x => x.code === c)) changer({ circles: [...j.circles, { code: c, name: "Cercle d'amis" }] });
    setErr(""); setCode(""); setOuvert(c);
  };
  return (
    <>
      <Carte>
        <Section titre={t("Mes cercles de chat")} />
        <Petit style={st.p}>{t("Un cercle est privé : on y entre uniquement avec un code d'invitation. Donne le code seulement à des amis que tu connais.")}</Petit>
        {j.circles.length ? j.circles.map(c => (
          <View key={c.code} style={st.entre}>
            <View style={{ flex: 1 }}><Text style={st.nomL}>{c.name.startsWith("Cercle de ") ? t("Cercle de §1", c.name.slice(10)) : t(c.name)}</Text><Petit>{fmtCode(c.code)}</Petit></View>
            <Bouton type="lien" titre={t("Ouvrir")} onPress={() => setOuvert(c.code)} />
          </View>
        )) : <Petit>{t("Tu n'as pas encore de cercle.")}</Petit>}
      </Carte>
      {j.circles.length < 5 ? (
        <Carte>
          <Bouton titre={t("Créer un cercle")} onPress={creer} />
          <Petit style={st.p}>{t("Ou rejoins le cercle d'un ami avec son code :")}</Petit>
          <View style={st.rangee}>
            <TextInput value={code} onChangeText={x => { setCode(x); setErr(""); }} maxLength={12} autoCapitalize="characters" autoCorrect={false} placeholder="XXXXX-XXXXX"
              placeholderTextColor={C.doux} accessibilityLabel={t("Code d'invitation du cercle")} style={[st.champ, { flex: 1 }]} />
            <Bouton type="or" titre={t("Rejoindre")} onPress={rejoindre} />
          </View>
          {err ? <Text style={st.err}>{err}</Text> : null}
        </Carte>
      ) : <Petit>{t("Tu as atteint le maximum de 5 cercles.")}</Petit>}
      {j.blk.length ? <Bouton type="lien" titre={t("Débloquer tous les joueurs")} onPress={() => changer({ blk: [] })} /> : null}
    </>
  );
}

const st = StyleSheet.create({
  p: { fontFamily: F.corps, fontSize: 14, lineHeight: 20 },
  av: { alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#fff" },
  avTx: { fontFamily: F.noir, color: "#fff" },
  ligneAv: { flexDirection: "row", alignItems: "center", gap: 10 },
  nom: { fontFamily: F.noir, fontSize: 16, color: C.encre },
  rangee: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  champ: { borderWidth: 1.5, borderColor: C.ligne, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontFamily: F.corps, fontSize: 15, color: C.encre, backgroundColor: C.carte, minHeight: 46 },
  err: { fontFamily: F.gras, fontSize: 13.5, color: C.koTexte },
  couleurs: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  pastille: { width: 34, height: 34, borderRadius: 17, borderWidth: 3, borderColor: "#fff" },
  pastilleOn: { borderColor: C.encre },
  parent: { gap: 8, backgroundColor: C.pale, borderRadius: 14, borderWidth: 1, borderColor: C.or, padding: 12 },
  nuitK: { fontFamily: F.noir, fontSize: 12.5, color: C.or2 },
  nuitT: { fontFamily: F.titre, fontSize: 28, color: "#fff" },
  nuitP: { fontFamily: F.gras, fontSize: 13, color: C.surNuit },
  puces: { flexDirection: "row", flexWrap: "wrap", gap: 6, justifyContent: "center" },
  puce: { fontFamily: F.gras, fontSize: 12.5, color: "#fff", backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, overflow: "hidden" },
  entre: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  badge: { fontFamily: F.noir, fontSize: 12, color: C.encre, backgroundColor: C.pale, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, overflow: "hidden" },
  rang: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 6, paddingHorizontal: 8, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: "transparent" },
  rangMoi: { backgroundColor: "#FFF8E1" },
  num: { fontFamily: F.noir, fontSize: 14, color: C.doux, width: 24, textAlign: "center" },
  nomL: { flex: 1, fontFamily: F.gras, fontSize: 14.5, color: C.encre },
  xp: { fontFamily: F.noir, fontSize: 13, color: C.encre },
  vitrine: { flexDirection: "row", flexWrap: "wrap", gap: 6, justifyContent: "space-between" },
  marche: { alignItems: "center", gap: 2, padding: 4, borderRadius: 10, flexBasis: "15%", flexGrow: 1 },
  marcheOn: { backgroundColor: "#FFF8E1", borderWidth: 1, borderColor: C.or },
  marcheTx: { fontFamily: F.gras, fontSize: 11, color: C.doux },
  titreC: { fontFamily: F.titre, fontSize: 21, color: C.encre },
  liste: { maxHeight: 360, minHeight: 160, backgroundColor: C.pale, borderRadius: 12, borderWidth: 1, borderColor: C.ligne },
  msg: { flexDirection: "row", gap: 6, alignItems: "flex-end" },
  bulle: { maxWidth: "80%", backgroundColor: C.carte, borderRadius: 14, borderWidth: 1, borderColor: C.ligne, paddingHorizontal: 10, paddingVertical: 6, gap: 2 },
  bulleMoi: { backgroundColor: "#E8EDFB", borderColor: "#C9D3F0" },
  msgNom: { fontFamily: F.noir, fontSize: 12.5, color: C.encre },
  heure: { fontFamily: F.corps, fontSize: 11.5, color: C.doux },
  ico: { fontSize: 13 },
  msgTx: { fontFamily: F.corps, fontSize: 14.5, lineHeight: 20, color: C.encre },
  rapides: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  rapide: { borderRadius: 999, borderWidth: 1, borderColor: C.ligne, backgroundColor: C.carte, paddingHorizontal: 10, paddingVertical: 6, minHeight: 34, justifyContent: "center" },
  rapideTx: { fontFamily: F.gras, fontSize: 13, color: C.encre },
  lien: { fontFamily: F.noir, color: C.bleu, textDecorationLine: "underline" },
  voile: { flex: 1, backgroundColor: "rgba(12,27,58,0.72)", alignItems: "center", justifyContent: "center", padding: 20 },
  aide: { width: "100%", maxWidth: 380, backgroundColor: C.carte, borderRadius: 20, padding: 20, gap: 10, alignItems: "center" },
  aideT: { fontFamily: F.titre, fontSize: 24, color: C.encre },
  appel: { alignSelf: "stretch", backgroundColor: C.pale, borderRadius: 12, borderWidth: 1, borderColor: C.ligne, padding: 12, gap: 2 },
  appelN: { fontFamily: F.noir, fontSize: 20, color: C.bleu },
  appelD: { fontFamily: F.corps, fontSize: 13.5, color: C.doux },
});

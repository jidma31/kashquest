# Kash Quest : guide pour Claude Code

App web de finance pour ados (collège et lycée), créée par Kamil. Tout est virtuel. Site : https://www.kashquest.fr/ (GitHub Pages, branche `main`). Le README explique le projet aux humains. Ce fichier explique comment y travailler.

## Façon de travailler

- Réponds en français, avec des phrases courtes. Pas de tiret cadratin.
- Le dépôt est public : jamais de mot de passe, de clé secrète, ni de donnée personnelle (la clé Supabase « publishable » dans `KQ_ONLINE` est la seule autorisée).
- Une modification = une branche (`git checkout -b nom-court`), jamais directement sur `main`.
- Avant toute fusion sur `main` : créer une branche de sauvegarde de `main` et la pousser (`backup-avant-<sujet>-AAAA-MM-JJ`). Règle fixe de Majid.
- Ne fusionner que si Majid dit « fusionne ». Pousser la branche et le laisser valider avant.
- Tester avant de pousser (voir plus bas), sur mobile (390 px) et sur PC (1280 px).

## Architecture

Un seul fichier d'app : `index.html` (HTML, CSS et JavaScript, environ 800 Ko). Pas de build, pas de dépendance.

- État du joueur : `G` (sauvegardé par `save()`). État d'affichage : `V` (jamais sauvegardé). `render()` redessine tout.
- Contenu : `LESSONS` (56, les 25 dernières ajoutées en fin de tableau pour ne pas casser la progression sauvegardée), `PUNITS` (mondes), `PLEVELS` (niveaux), `SCENARIOS` (missions), `VIDEOS` et `LVID` (quelle leçon a quelle vidéo), `LDESC` (une phrase par leçon).
- Parcours : `pnode`, `pathModel`, `seriesHTML` (galerie style Netflix), `v5Home` (accueil et carte violette), `epDesc` (description d'un épisode).
- Cycles verrouillés : `lvOpen`, `lvDone`, `lessonLocked` (les 4 parties du programme `PLEVELS`, dans le code « lv »).
- Classement et chat en ligne : Supabase, facultatif (`KQ_ONLINE`). L'app marche sans.
- `sw.js` : mode hors ligne et rappels. `CACHE` (par exemple `kq-v2`) change seulement si on veut forcer le vidage du cache chez tous les joueurs.
- `videos/` : les films `.mp4`, non mis en cache par `sw.js`.

## Pièges connus

- `grep` sur `index.html` : certaines lignes font plusieurs centaines de Ko (la table `I18N`). Toujours ajouter `| cut -c1-200`.
- Traductions : `I18N` est indexé par les phrases françaises. Une nouvelle phrase n'est pas traduite en anglais et en espagnol tant qu'on n'ajoute pas sa ligne.
- Vocabulaire : « Niveau » = le niveau d'XP du joueur (avec son rang). « Cycle » = une partie du programme (Cycle 1 Découverte à Cycle 4 Approfondir). Ne pas mélanger les deux à l'écran.
- Les cycles au-dessus de la classe choisie sont verrouillés. Le Mode démo (Moi, puis Réglages) ouvre tout.
- La liste complète des épisodes (`.series`) ne s'affiche que si `V.pfull` est vrai.
- Chat : le filtre existe dans l'app (`msgOK`) ET sur Supabase (`kq_txt_bad`, appelé par `kq_chat_post2`). Les deux listes de mots doivent rester identiques. Migration : `supabase/moderation_chat.sql`.
- Signalements : `kq_chat_report2` (joueur identifié) remplit `kq_reports`. 3 messages signalés par au moins 2 joueurs en 7 jours = sourdine (`kq_muted`). Messages effacés après 30 jours (90 jours s'ils sont signalés). Pour modérer : dans Supabase, SQL Editor, `select * from kq_moderation;`. Le blocage d'un joueur reste dans l'app (`G.blk`).
- Pass Saison gratuit : il s'ouvre après 10 leçons réussies (`PASS_N`, `lessonsDone`, `passOn`), ou en Mode démo. Il n'y a plus de prix ni de faux paiement. `G.pass` sert seulement à n'afficher qu'une fois le message de déblocage.
- Rappel de sauvegarde sur l'accueil (`bkBanner`, `bkDue`) : après 3 leçons, puis chaque semaine s'il y a du nouveau. « Plus tard » le cache 3 jours (`G.bkLater`).
- Typographie : `nbFix` met une espace insécable avant : ; ? ! » % € et après «, et colle un petit nombre de fin de ligne à son mot. Elle passe après `lngTx`, à chaque rendu. Les jeux ont la même règle dans `tt` (`nb`).
- Icônes : jeu d'icônes au trait `ICP` et `IC(nom)` (24 px, trait 2). `icoFix` remplace à chaque rendu les émojis d'interface 🎬 🔒 ⏱ ★ par ces icônes, sans toucher les clés de traduction. Les icônes des onglets (`TI`) viennent aussi de `IC`. Ne pas remettre d'émoji dans l'interface.
- Quêtes du jour (`QPOOL`, `quests`) : défi du jour, plus 2 quêtes tirées parmi « Réussis une nouvelle leçon » (`qday().les`), « Prends 6 décisions », « Lis 3 fiches », « Gagne 40 XP ». Plus de quête ni de récompense liée au temps passé.
- Coffres : dessin réaliste en SVG `chestArt(état, taille[, anim])` (états `locked`, `ready`, `open`), utilisé dans Moi (`chestSVG`), sur l'accueil quand l'épisode en cours est un coffre, sur la page d'un monde et dans la galerie. Ouverture : `chestOpen(titre, xp, texte)` remplit `V.chestFx`, et `chestModalHTML` affiche la fenêtre animée (chute, secousses, couvercle, pièces, rayons). Les délais CSS partent de `--d` (temps déjà écoulé), donc un nouveau rendu ne relance pas l'animation. Pas de « +XP » volant pour les clés `chest:` et `unit:` (le coffre affiche déjà les XP).
- Une leçon sans vidéo s'ouvre directement sur le texte (`lessonSheet` remet `V.sph` à 0) : jamais d'écran « vidéo bientôt disponible ».
- Rangs (`TIERS`) : Stagiaire, Analyste, Trader, Gérant, Directeur, Associé, Légende (même logique de paliers qu'avant). Missions : une seule couleur, l'année en médaille (`.myear`).
- Guide en direct (`GUIDES`, `gdStart`, `gdHTML`, `gdPlace`) : l'écran s'assombrit sauf le vrai bouton expliqué, avec une bulle de Kashy. Visite principale `main` (10 étapes sur l'accueil), puis mini-guides `apprendre`, `jeux`, `moi` à la première ouverture de ces onglets (`GD_AUTO`, `gdAuto` au début de `render`). Bouton « ? » dans l'en-tête (`data-gdhelp`, guide de l'onglet en cours via `GD_OF`) et « Revoir la visite guidée » dans Réglages. Guides vus : `G.gds` (`{all:1}` = tous vus, utile pour les tests). Une étape = `{tab, sel, t, d}` : si le sélecteur ne trouve rien, la bulle s'affiche au centre. L'ancienne visite en 3 cartes (`TOUR`) n'est plus lancée.
- Comptage anonyme des visites (`visitHit`, `visitSrc`) : une fois par jour et par navigateur (clé `kq_hit_d`), l'app appelle `kq_hit(source, langue)` sur Supabase. Source lue dans `?src=` (yt, ig, tt, fb, li, wa, share) ou dans le référent (youtube, google, instagram…), sinon `direct`. Seulement sur kashquest.fr ou github.io, jamais en test (`navigator.webdriver`). Le joueur peut le couper (`G.statOff`, Réglages, Confidentialité). Table `kq_stats` (jour, source, langue, total), sans identifiant. Migration : `supabase/stats_visites.sql`, qui donne aussi la requête pour lire les chiffres. La politique de confidentialité (`confidentialite.html` et `viewPrivacy`) le décrit : la garder à jour.
- YouTube : chaîne `https://www.youtube.com/@KashQuest_fr` (`YT_URL`). Carte `ytCard()` sur l'accueil après « Envie de jouer ? », et carte dans Réglages.
- Messages en haut de l'écran : 3 au plus à la fois (le « +1 partie d'arcade » saute en premier).
- Accessibilité : contrôle avec axe-core (`npm i axe-core`), niveau WCAG AA, thèmes clair et sombre. Aucune erreur au 5 décembre 2026.
- Les leçons sur la fiscalité, le crédit, les assurances, le logement, la retraite et la création d'entreprise (leçons 18 à 21 et 31 à 55) n'ont pas été relues par un professionnel. Les leçons 31 à 55 sont traduites en anglais et espagnol, mais sans relecture par un natif, vidéos comprises.

## Tester en local

```bash
python3 -m http.server 8765        # puis http://localhost:8765/index.html
```

Un double-clic sur le fichier ne suffit pas (vidéos et hors ligne). Test automatique avec Playwright et Chrome (`--no-sandbox`) : régler l'état puis redessiner, par exemple

```js
V.tour=null; V.sheet=null; V.dsheet=null; V.tab='parcours'; V.pfull=true;
G.startSet=true; G.start=0; G.gds={all:1}; save(); render()
```

Attendre environ 2,5 s après le chargement : un écran de lancement masque l'app au début. Vérifier aussi qu'il n'y a aucune erreur JavaScript (`page.on("pageerror")`).

## Publier

1. `git push -u origin <branche>`, puis ouvrir une PR vers `main`.
2. Majid valide sur la branche.
3. Sauvegarde de `main`, puis fusion de la PR.
4. GitHub Pages met à jour en 1 à 2 minutes. Recharger en forçant (Ctrl+Maj+R).

## Ajouter une vidéo

Mettre le `.mp4` dans `videos/`, ajouter une ligne dans `VIDEOS` et une dans `LVID`, puis publier.

Langues : l'app cherche d'abord `videos/<id>_<lang>.mp4` (`en`, `es`), puis retombe sur `videos/<id>.mp4` (voir `vidCands`). Une vidéo traduite n'a donc besoin d'aucune ligne en plus dans `VIDEOS` ou `LVID`.

Dans l'app, le quiz d'une leçon avec vidéo reste verrouillé tant que la vidéo n'est pas vue (`qLocked`), sauf avec « Passer la vidéo » (`G.vskip`) ou le Mode démo. Dans l'Explorer, le bouton vidéo ouvre la même fiche que le Parcours (`V.sheet`, `V.sph=2`).

## Fabriquer les vidéos (style A)

L'outil n'est pas dans ce dépôt. Une copie est dans l'iCloud de Majid : `Finance-Ado/Documents/voix/outil-video-kq-videos-src.tgz` (à décompresser, par exemple dans `/home/claude/kq-videos-src`). Le même dossier `voix` contient le script de voix, les textes et les mp3.

- Moteur maison HTML/JS (`engine/engine.js`, `engine/kit.js`, `engine/style.css`), rendu image par image avec Playwright et ffmpeg, en 1920x1080 à 30 i/s. Sans réseau ni dépendance à installer.
- Un scénario par vidéo dans `specs/<id>.js` : `KQ.define({ id, scenes:[...] })`. Une scène = un paragraphe de voix (`say`), son sous-titre (`cap`, mots en couleur entre `*`) et ses éléments à l'écran (`build`). Les éléments apparaissent sur un mot de la voix (`S.t('@mot')`). Les briques courantes sont dans `KQ.K` (`row`, `flow`, `eq`, `bars`, `split`, `steps`, `lines`, `people`, `ask`, `quiz`).
- Version traduite : `specs/<id>_en.js` avec `id: '<id>_en'`, voix, sous-titres et textes à l'écran traduits (exemple : `besoins_en.js`). Les traductions des 13 premières sont dans `lang/en.json` et `lang/es.json`.
- Chaîne pour une vidéo :
  ```bash
  python3 check.py <id>                  # planche de contrôle /tmp/chk/<id>_sheet.png (sans voix)
  python3 render.py <id> --still 1       # crée out/<id>_info.json
  python3 audio.py sync <id> <voix.mp3>  # cale les scènes sur les pauses de la voix
  python3 render.py <id> --timing --jobs 3
  python3 audio.py mux <id> <voix.mp3> lofi   # donne out/<id>_lofi.mp4 (environ 1 min 30)
  ```
- Kashy dans les vidéos : `engine/k2_<tenue>/<humeur>.png` (happy, think, worried, celebrate), dessinés depuis l'app avec `mascot(humeur, 600, '', 'or', tenue)` sur une page sans feuille de style (sinon un halo violet apparaît dans les coins). `render.py <id> --mascot k2_<tenue>` choisit la tenue. Tenues : trader (Bourse, placements, change, bénéfice, financer), detective (arnaques, pub, abonnements, comparer, crédit, coûts), student (budget, bases, salaire, études, louer), professor (impôts, retraite, économie, assurances), reporter (inflation), explorer (panique), champion (micro-entreprise). Script par lots : `batch_kashy.py`.
- Si une coupe de scène tombe mal (ElevenLabs enchaîne deux paragraphes sans pause), on la force dans `cuts/<id>.json`, par exemple `{"0": 4.36}` (fin de la scène 0, en secondes dans la voix d'origine). Contrôle : environ 16 à 22 caractères par seconde dans chaque scène.

## Voix ElevenLabs

- Voix Kashy : ID `3Tp5mYhT9wrfnry9pzvV`, modèle `eleven_multilingual_v2` (parle aussi anglais et espagnol). Réglages : vitesse 1,0, stabilité 0,49, similarité 0,40, style 0,08, speaker boost. Une vitesse de 0,81 donne une voix trop lente.
- Script `generer_voix.py` (dossier `voix` de Majid). Majid le lance lui-même sur son Mac : sa clé reste dans son Terminal (`export ELEVENLABS_API_KEY=...`), jamais dans le chat ni dans le dépôt. Claude ne peut pas le lancer : la machine liée ne joint pas l'API.
  ```bash
  python3 generer_voix.py textes_en_13_videos.txt --voix 3Tp5mYhT9wrfnry9pzvV --modele eleven_multilingual_v2 [--seulement besoins_en] [--refaire]
  ```
- Format des fichiers de textes : un bloc `=== n. id  (à enregistrer sous : <nom>.mp3) ===` par vidéo, un paragraphe par scène, chiffres écrits en toutes lettres. Les mp3 sortent dans `voix/mp3`, déjà présents = sautés.

## État des vidéos (3 décembre 2026)

- Français : 38 vidéos, une par leçon avec vidéo (13 premières + leçons 31 à 55).
- Anglais et espagnol : les 38 (`<id>_en.mp4`, `<id>_es.mp4`). Toutes les leçons avec vidéo existent dans les 3 langues.
- Textes à l'écran traduits : `lang/screen.py` (13 premières) et `lang/screen25.py` (25 nouvelles, fabriqué par `lang/build25.py` à partir de `lang/t25_*.py`). `python3 lang/make.py [13|25]` fabrique les `specs/<id>_<lang>.js` à partir du scénario français (repères `%fraction` au lieu de `@mot`). `besoins_en.js` est fait à la main et n'est pas régénéré.
- Dans `engine/kit.js`, la pastille du quiz et le « ou » de `K.ask` suivent la langue de la vidéo (suffixe `_en` ou `_es` de l'id).
- Textes de voix : `textes_en_25_videos.txt` et `textes_es_25_videos.txt` dans le dossier `voix`.
- Coupes forcées des voix traduites : `cuts/` (arnaques_en, benefice_en, etudes_en, microentreprise_en, tva_en, abonnements_es). Pour vérifier une coupe : compter les phrases de la scène contre les pauses (`ffmpeg -af silencedetect=n=-35dB:d=0.12`).
- Relecture par des natifs anglais et espagnols : pas encore faite.

## Voix du rival IA (simulateur)

- Le rival parle avec des répliques enregistrées : `audio/rival/<id>_<fr|en|es>.mp3` (81 fichiers, mono 64 kbit/s). Voix ElevenLabs du rival : ID `4TfTGcPwoefWe878B0rm` (pas celle de Kashy), modèle `eleven_multilingual_v2`. Textes : `textes_rival_fr.txt`, `_en`, `_es` dans le dossier `voix`.
- La voix dit une version sans chiffres ; la bulle garde les pourcentages. Choix des répliques : `rivalLine` remplit `RVC` (ex. `rv_e_win1`, `rv_a_lose0`, puis `rv_e_rebal` ou `_calm`), `rivalSay` ajoute `rv_faint<n>`, la fin de saison `rv_e_endwin` ou `rv_e_endlose`. `speak(texte, force, clips)` joue les fichiers ; s'il en manque un, retour à la voix du téléphone (`ttsSpeak`).
- Nouvelle réplique : l'ajouter aux 3 fichiers de textes, faire générer les mp3 par Majid, les compresser (`ffmpeg -ac 1 -b:a 64k`) et les mettre dans `audio/rival/`.

## Arcade (mini-jeux)

- `arcade/kashy-run.html` : jeu autonome (canvas, sons WebAudio, sans dépendance). Police Poppins servie par le site (`fonts/poppins-latin-*.woff2`, licence OFL dans `fonts/poppins-OFL.txt`) : aucun appel à Google. Carte « Kashy Run » en tête de Jouer (`data-arcade`), qui ouvre la page. Le jeu a un lien retour vers l'app.
- XP : à la fin d'une partie, le jeu ajoute ses XP dans `localStorage.kq_arcade_xp` (au plus 40 par partie) et son record dans `kq_arcade_best`. L'app les récupère au retour (`arcadeClaim`, sur `pageshow`) avec `award`, puis supprime la clé.
- Le jeu garde ses propres clés : `kashyrun_best`, `kashyrun_bank` (cagnotte pour les skins), `kashyrun_owned`, `kashyrun_skin`, `kashyrun_mute`.
- Contenu : 3 mondes (Ville, Bourse, Crypto-land), arnaques à sauter, envies à éviter, tirelires (intérêts composés), bonus Bouclier, Aimant, x2, 3 mini-objectifs par partie, boutique de 6 skins.
- Mode infini (Kashy Run) : plein écran, HUD en verre (score en direct `G.score`, multiplicateur `G.mult` ×1 à ×8 par série d'actions réussies `G.chain`, record). Niveau tous les 20 s (`G.lvl`, bannière DOM `showBanner`, éclair `fx`). Vitesse `260 + 4,6 t + 3,6 (t − 90)`, ajustée à la largeur de l'écran, donc impossible vers 2 à 3 minutes. Dès le niveau 3 : arnaques en double ; dès le niveau 5 : arnaques volantes (ne pas sauter). « CHAUD ! » : arnaque frôlée, +150 et ralenti. Record en points : `kashyrun_bestscore` (et `kq_arcade_best` pour l'app), meilleur niveau `kashyrun_bestlvl`. `H` et `GY` suivent la taille de l'écran (`size`).
- Verrous de l'arcade, au nombre de leçons réussies (n'importe lesquelles, clés `quiz:` dans `G.done`) : Kashy Run 3, sa Bourse 8, Crypto-land 14, Kashy Jet 20. Dans l'app : `ARC_N`, `runOpen`, `jetOpen`, `arcLock` (carte grisée avec « Encore N leçons », barre, bouton vers la prochaine leçon `learnNext`). Dans les jeux, mêmes seuils : `UN` (Kashy Run) et `NJET`, `UNK` (Kashy Jet), comptés depuis `kq_v1`. Rien n'est gardé : changer les seuils reverrouille aussitôt. Mode démo : tout ouvert. Sans `kq_v1` (jeu ouvert seul), tout est ouvert.
- Tickets : 1 leçon terminée = 1 partie (`award` sur une clé `quiz:`, `daily:` ou `chest:` appelle `arcTixAdd`), 5 parties au plus par jour, première partie offerte. Toutes les leçons faites (`arcAll`, clé `kq_arc_all`) : 5 parties par jour sans ticket. Clés partagées : `kq_arc_tix` (parties en réserve) et `kq_arc_day` (`{d, n}`, parties du jour). Le jeu les vérifie avant chaque partie (`canPlay`, `useTicket`). Le Mode démo (`openAll`) donne des parties illimitées.
- Premier essai guidé de 15 s (`TSTEPS`, clé `kashyrun_tuto`), bouton pause (et Échap ou P, pause auto si l'onglet passe en arrière-plan).
- Défi du jour (`DPOOL`, tiré selon la date, clé `kashyrun_daily`) : +30 XP et +50 € de cagnotte, une fois par jour.
- Fin de partie : explication des arnaques touchées (`EX`, par monde) et de la plus grosse envie achetée.
- Test : `arcade/kashy-run.html#debug` expose `window.KR.G` (l'état de la partie).
- Kashy dans le jeu : images `arcade/k/<skin>_<humeur>.png` (6 skins du jeu × happy, celebrate, worried), tenue gamer, dessinées depuis l'app avec `kashyDraw(humeur, 180, '', K, '#1b1f5e', 'gamer')` sur une page sans feuille de style. `drawKashy` les affiche (`KIMG`), avec l'ancien dessin en secours si une image manque.
- Langues : le jeu lit `?lang=` (passé par l'app) ou `G.lang` dans `kq_v1`. Ses textes sont dans le dictionnaire `D` (français → anglais, espagnol) et `WL` (mondes). Onglet « Arcade » dans Jouer (`viewArcade`) et carte sur l'accueil (`.v5arc`).
- `arcade/kashy-jet.html` : shoot'em up vertical (canvas en haute définition, sprites dessinés une fois puis réutilisés, lumière additive, sans dépendance). Carte dans Arcade (`jetCard`) et dans Missions. 3 niveaux et 3 boss : la Ville des arnaques (Roi du Phishing), la Bourse en folie (le Krach), Crypto-land (Pyramide de Ponzi). Bonus : diversification (tir élargi), intérêts composés (dégâts ×2), épargne (bouclier), €. Une leçon courte après chaque boss.
- Verrous de Kashy Jet : voir plus haut (20 leçons pour le jeu, 8 et 14 pour ses niveaux 2 et 3). Si le niveau suivant est fermé, la partie s'arrête après le boss avec « Niveau 1 réussi ».
- Kashy Run, gestes : toucher = saut (deux fois = double saut), glisser vers le bas = glissade (`down`, `G.slide`, flèche du bas ou S). Un glissement juste après un toucher annule le petit saut. En l'air, glisser vers le bas fait redescendre vite.
- Kashy Run, pièges propres à chaque monde dès le niveau 2 (`sigAt`, `drawSig`) : Ville = pub suspendue « offre limitée » (glisser dessous), Bourse = bougie du krach de 110 px (double saut), Crypto-land = trou rug pull (sauter ; si on tombe, `fallInGap` retire une vie). Conseil et ralenti la première fois (`kashyrun_tip_<type>`). Leçons de fin dans `EX2`.
- Défi entre amis (les deux jeux) : bouton « Défier un ami » en fin de partie, lien `?defi=<score>` partagé avec `navigator.share` ou copié. Le jeu affiche « À battre » puis « Défi relevé ! ». Aucun nom n'est lu dans l'adresse.
- Kashy Jet, Boule de neige : jauge qui se remplit en abattant des ennemis (`chargeAdd`), bouton rond en bas à droite (ou Espace, Entrée, X). Elle efface les tirs ennemis, frappe tous les ennemis et 12 % de la vie du boss (`special`).
- Kashy Jet, hangar : 6 jets (`JSK`, `mkShip(palette)`, clé `kq_jet_skin`) débloqués par la meilleure vague, le record ou les défis du jour réussis (`kq_jet_dailyn`). Défi du jour du jeu (`JDP`, clé `kq_jet_daily`) : +30 XP.
- Mode infini (Kashy Jet) : vagues sans fin (`G.stage`, `DF()` = vague − 1). Après chaque boss, monde suivant ouvert (`nextWorld`, les mondes verrouillés sont sautés), +1 vie. La leçon du boss (`ovMid`) ne s'affiche que la première fois par partie. Ennemis plus nombreux, plus rapides et plus solides, boss plus résistants et qui tirent plus, tempo de la musique qui monte (`MUS.tempo`). Score avec combo ×1 à ×8 (`comboUp`, `comboLost`), record en direct, bannière « Nouveau record ! ». Records : `kq_jet_best` et `kq_jet_bestwave`. Étiquettes des ennemis seulement dans les vagues 1 et 2.
- Tickets : Kashy Run et Kashy Jet partagent `kq_arc_tix`, `kq_arc_day` et `kq_arc_all` (5 parties par jour pour les deux jeux). Kashy Jet garde son record dans `kq_jet_best` et donne ses XP par `kq_arcade_xp` (au plus 40 par partie). Langues : `?lang=`, dictionnaire `D` dans le jeu. Test : `#debug` expose `window.KJ` (`KJ.G`, `KJ.kill()`). Image de la carte : `arcade/k/jet.png`.
- Musique de Kashy Jet : jouée en direct en WebAudio, sans fichier (`SONGS`, un morceau par niveau, `musStep` pour chaque double croche). Montée avant le boss (`musBuild`), drop à son arrivée (`musDrop`), son étouffé derrière les écrans (`musMuffle`). Bouton « Musique » au départ et dans la pause (clé `kq_jet_music`). Couper les sons de Kashy Run (`kashyrun_mute`) coupe aussi cette musique.
- Clés I18N de l'app : les chiffres y sont remplacés par `§1` (exemple : « §1 mondes · bonus · skins »). Prototypes non retenus (Boule de neige, Tri du budget) : dossier iCloud `Finance-Ado/Documents/jeux`.

## Adresse du site

Le fichier `CNAME` contient `www.kashquest.fr`. Ne pas le supprimer. Le DNS est chez le vendeur du domaine : `www` pointe en CNAME vers `jidma31.github.io`, et le domaine nu a les 4 adresses A de GitHub Pages. La progression des joueurs est gardée par adresse dans le navigateur : changer d'adresse remet les joueurs à zéro, sauf avec leur code ou leur fichier de sauvegarde.

# Guide d'installation du projet : construire et publier Kash Quest, une app de finance pour ados

Site en ligne : https://jidma31.github.io/kashquest/

> Simulation pédagogique, sans argent réel et sans conseil en investissement.

## Objectif et plan

En 4 semaines, tu vas reconstruire toi-même une app web de finance pour ados, la mettre en ligne gratuitement et la faire tester par 5 à 10 copains. Ce n'est pas l'app qui compte le plus, c'est ce que tu en fais : tu l'as construite, testée, améliorée, et tu peux le prouver.

**Ce que contient le prototype (Kash Quest)** : 7 missions dans de vraies crises boursières, un simulateur de portefeuille sur un marché d'entraînement fictif, des fiches ETF et entreprises, un journal pour ados, des leçons avec quiz, un lexique de plus de 40 mots, et une progression avec points d'expérience et badges. Le nom est provisoire : tu peux le changer en une ligne dans le code (`APP_NAME`) et dans la balise `<title>`. Le logo et ses variantes (SVG et PNG haute résolution) sont fournis dans le pack `kashquest-logos.zip`.

**Nouveauté v0.4 : rival IA, coach et actus.** Dans le Portefeuille, deux rivaux jouent la même saison que toi avec des règles écrites dans le code : l'Équilibre (diversifié, rééquilibre toutes les 4 semaines si sa répartition s'écarte de plus de 2 points de sa cible) et l'Audacieux (quelques actions, ne rééquilibre jamais). Le coach explique chaque semaine ce qui s'est passé et commente ta répartition, sans jamais recommander un produit réel. Chaque titre a un bouton Actus avec ses dernières nouvelles, fictives. Dans le code, cherche `BOTS`, `botStep`, `coachCard` et `newsPanel`.

**Le parcours en 6 étapes (v0.9).** L'app s'adresse aux élèves de 4e et 3e. La page d'accueil guide dans l'ordre : les bases, une première mission, un premier portefeuille, les fiches des titres, l'actualité, puis le défi du rival IA. Les 4 onglets suivent cette logique : Parcours, Apprendre, S'entraîner, Explorer. Il y a 11 leçons (dont les prix qui bougent, lire un graphique, l'inflation et les frais) et 4 styles visuels au choix. Dans le code, cherche `LESSONS`, `steps` et `viewParcours`.

Le projet part d'un prototype de départ (un seul fichier `index.html`). Tu t'en sers comme modèle pour comprendre, puis tu le refais à ta façon.

**Plan sur 4 semaines**

1. Semaine 1 : installer tes outils, ouvrir le prototype, comprendre comment il marche, faire les premiers exercices.
2. Semaine 2 : reconstruire ta version, ajouter ton premier scénario et tes premiers mots de lexique.
3. Semaine 3 : remplacer les données approximatives par de vraies données, tester sur ton ordinateur, puis mettre en ligne.
4. Semaine 4 : faire tester par les copains, noter les retours, améliorer, écrire le bilan.

**Ce que tu apprends au passage** : HTML, CSS, JavaScript, Git, publication d'un site, test auprès d'utilisateurs, et les bases de la finance.

## Étape 1 : préparer tes outils

Tout est gratuit et il n'y a rien à payer ni à héberger sur un serveur : ton app est un site « statique », c'est-à-dire de simples fichiers que le navigateur lit directement.

- **Un navigateur** : Chrome, Firefox, Edge ou Safari.
- **Un éditeur de code** : Visual Studio Code (gratuit), sur ton ordinateur.
- **Git et un compte GitHub** : pour sauvegarder ton travail et garder l'historique de chaque version.
- **Un compte d'hébergement** (étape 5) : Netlify, GitHub Pages ou Cloudflare Pages.

**Règle importante** : crée tous les comptes avec un parent, avec son adresse e-mail, et vérifie l'âge minimum demandé par chaque service dans ses conditions d'utilisation. Ne mets jamais ton vrai nom complet ni ta photo sur la page publique de l'app.

**Tes premiers réflexes**

1. Crée un dossier `finance-ados` sur ton ordinateur.
2. Copie dedans le fichier `index.html` du prototype.
3. Ouvre le dossier avec Visual Studio Code, puis fais un clic droit sur `index.html` et ouvre-le dans le navigateur. Tu dois voir l'app.

## Étape 2 : comprendre le prototype et le refaire à ta façon

Le fichier `index.html` contient trois choses mélangées : la structure de la page (HTML), son look (CSS) et son comportement (JavaScript). Ne copie pas sans comprendre : change un petit truc, regarde ce qui se passe, recommence.

**Les 3 blocs du fichier**

| Bloc | Rôle | Où le trouver |
|---|---|---|
| HTML | Les éléments de la page (titres, boutons) | Entre `<body>` et `<script>` |
| CSS | Couleurs, tailles, mise en page | Entre `<style>` et `</style>` |
| JavaScript | Le jeu : scores, étapes, lexique, quiz | Entre `<script>` et `</script>` |

**Exercices dans l'ordre**

1. Change la couleur principale (cherche `--pri` dans le CSS) et recharge la page.
2. Change le titre de l'app et invente le nom de ta marque.
3. Ajoute un mot au lexique : copie une ligne de la liste `LEX` et modifie-la.
4. Ajoute une question à une leçon dans la liste `LESSONS`.
5. Ajoute ton premier scénario : copie un bloc de la liste `SCENARIOS` (par exemple 2008), change les dates, les prix et les textes d'actualité. Chaque étape a une date, un prix et une phrase d'actualité.
6. Repère comment le jeu calcule ton résultat (fonctions `act` et `viewEnd`) et change la règle de ton choix, par exemple ajouter un bouton « Acheter plus ».

**Exercices pour les nouveaux modules**

7. Ajoute une fiche : copie un bloc de la liste `INSTR` (une entreprise ou un ETF qui t'intéresse), écris ses cinq champs avec tes mots et choisis les mots du lexique à lier.
8. Ajoute un article au journal dans la liste `ARTICLES` : trois petits paragraphes et une phrase « À retenir ».
9. Crée un nouvel événement d'entraînement dans la liste `EVENTS` et explique, dans le champ `why`, pourquoi il fait bouger certains titres.
10. Ajoute un badge dans la liste `BADGES` et une règle pour le débloquer.
11. Remplace le logo dans la fonction `logo()` par ta propre version (garde un fichier d'origine de côté).

**Exercices 12 à 15 : rival, coach, actus**

12. Change la cible du Rival Équilibre (par exemple 60 % ETF Monde) puis relance dix saisons : bat-il plus souvent ou moins souvent le joueur ?
13. Crée un troisième rival, le « Dormeur », qui achète une fois un ETF Monde et ne touche plus à rien. Compare-le aux deux autres.
14. Ajoute au coach une phrase qui réagit quand les frais payés dépassent 20 €.
15. Écris cinq nouveaux événements d'actualité fictifs avec leur explication, et vérifie qu'ils apparaissent dans les Actus des bons titres.

Pour chaque exercice, note dans ton journal de bord ce que tu as changé, ce qui a cassé et comment tu l'as réparé : c'est ce qui rend un projet crédible dans un dossier.

**Exercices 16 à 18 : leçons et parcours**

16. Écris une 12e leçon (par exemple les dividendes) avec sa question et sa réponse, puis vérifie qu'elle apparaît dans l'onglet Apprendre.
17. Change le nombre de leçons demandées à l'étape 1 du parcours (dans `steps`), puis teste.
18. Ajoute un 5e style visuel dans `identity` (un nouveau bloc `html[data-theme=...]`) et une pastille pour le choisir.

**Pour aller plus loin**

- Quand tu es bloqué, décris le problème avec tes mots à un assistant IA ou à un adulte, et comprends la réponse avant de l'appliquer.
- Quand c'est trop long à lire, divise le fichier en trois : `index.html`, `style.css`, `app.js`. C'est un bon exercice pour comprendre comment les morceaux se relient.

## Étape 3 : remplacer les prix approximatifs par de vraies données

Les prix du prototype sont arrondis et saisis de mémoire. Avant de montrer l'app à des copains, remplace-les par des données historiques vérifiées. C'est aussi un excellent point pour ton dossier : tu sais d'où viennent tes chiffres.

**Où chercher** (gratuit, à vérifier site par site)

- Des sites qui proposent des historiques de cours en téléchargement CSV, comme Stooq, Yahoo Finance ou FRED (données de la Réserve fédérale américaine).
- Les sites officiels des indices et des places boursières.

**Méthode**

1. Choisis la série (par exemple l'indice S&P 500) et télécharge son historique.
2. Ouvre le fichier avec un tableur et repère les dates clés de ton scénario.
3. Reporte le prix de clôture de ces dates dans la liste `steps` de ton scénario.
4. Note la source et la date de consultation dans ton journal de bord.
5. Lis les conditions d'utilisation du site : n'affiche publiquement que ce qui est autorisé, et cite la source dans l'app.

**Bon à savoir** : les prix de l'app ne tiennent pas compte des dividendes. Dis-le clairement dans l'app, c'est une limite honnête.

**Brancher des cours réels différés (après la mise en ligne)**

Dans le prototype, le simulateur de portefeuille utilise un marché d'entraînement fictif, car la page de démonstration ne peut appeler aucune API externe. Une fois ton site hébergé par toi, tu peux brancher une API de cours en suivant ces étapes :

1. Compare quelques fournisseurs qui proposent un niveau gratuit de données différées. Vérifie pour chacun les limites d'appels, les conditions d'utilisation et le droit d'afficher les cours publiquement.
2. Renseigne le champ `sym` de chaque titre de la liste `INSTR` avec le symbole attendu par l'API choisie.
3. Ne mets jamais une clé d'API dans le code visible de la page : n'importe qui pourrait la copier. Crée plutôt une petite fonction hébergée (Netlify Functions ou Cloudflare Workers) qui garde la clé secrète et renvoie les cours à ton app, avec l'aide d'un parent.
4. Garde les cours en mémoire quelques minutes pour respecter les limites de l'API.
5. Affiche toujours « données différées » et la source, et reviens au marché d'entraînement si l'API ne répond pas.

## Étape 4 : tester sur ton ordinateur

Avant de publier, vérifie chaque fonction toi-même, dans cet ordre :

1. Joue chaque scénario jusqu'à la fin au moins une fois.
2. Essaie toutes les actions (garder, vendre, racheter) et regarde si les chiffres te semblent justes, en refaisant un calcul à la main.
3. Réponds à tous les quiz et teste la recherche du lexique.
4. Ouvre l'app sur ton téléphone (via un lien d'essai, voir étape 5) : la plupart de tes copains la verront sur mobile.
5. Fais relire les textes par un adulte pour les fautes et les erreurs de fond.

**Astuce** : note chaque bug dans une liste, avec la phrase « quand je fais A, il se passe B au lieu de C ». Un bug bien décrit est à moitié corrigé.

## Étape 5 : publier en ligne, gratuitement, sans serveur

Ton app est faite de simples fichiers : pas besoin de louer un serveur. Un service d'hébergement statique les met en ligne et te donne un lien à envoyer à tes copains. Choisis une seule option pour commencer.

| Option | Pour qui | Principe |
|---|---|---|
| Netlify Drop | Le plus rapide, pour un premier test | Tu glisses ton dossier sur la page et tu obtiens un lien |
| GitHub Pages | Le plus utile pour ton dossier | Ton code est sur GitHub et le site se met à jour à chaque modification |
| Cloudflare Pages | Quand tu veux grandir | Connexion à ton dépôt GitHub, sans commande de build |

**Avant de publier**

1. Ajoute dans la balise `<head>` de ta page la ligne `<meta name="robots" content="noindex">` pour qu'elle n'apparaisse pas dans Google pendant la phase de test.
2. Choisis un nom d'utilisateur qui ne contient pas ton nom complet.
3. Vérifie qu'aucune donnée personnelle ne figure dans les fichiers : le site public est lisible par tout le monde.
4. Garde bien le message « simulation pédagogique, sans conseil en investissement » visible dans l'app.

**Le plus rapide : Netlify Drop.** Sur app.netlify.com/drop, glisse ton dossier (ou ton fichier `index.html` renommé dans un dossier) dans la page : tu obtiens un lien public en une minute. Sans compte, le site est supprimé après un court délai : fais créer le compte par un parent, puis garde-le. Partage le lien à 5 ou 6 copains, pas à tout le monde.

**Option A : Netlify Drop**

1. Avec un parent, crée un compte Netlify.
2. Ouvre la page Netlify Drop et glisse ton dossier `finance-ados` dessus.
3. Netlify te donne une adresse en `.netlify.app` : ouvre-la sur ton téléphone pour vérifier.
4. Pour mettre à jour : glisse à nouveau le dossier modifié.

**Option B : GitHub Pages**

1. Avec un parent, crée un compte GitHub et un dépôt public nommé `finance-ados`.
2. Envoie tes fichiers dans le dépôt (voir les commandes Git en annexe).
3. Dans le dépôt, ouvre Settings, puis Pages, et choisis la branche `main` et le dossier racine.
4. Après une ou deux minutes, ton site est disponible à l'adresse `https://ton-pseudo.github.io/finance-ados/`.
5. Chaque `git push` met le site à jour.

**Option C : Cloudflare Pages**

1. Crée un compte avec un parent et connecte ton dépôt GitHub.
2. Laisse la commande de build vide et indique le dossier racine comme dossier de sortie.
3. Chaque `git push` redéploie ton site.

**Un nom de domaine** (par exemple `tonappli.fr`) n'est pas obligatoire. Si tu en veux un plus tard, c'est un achat pour un parent, de l'ordre de quelques euros par an.

L'interface de ces services change régulièrement : si un bouton n'est plus là, cherche « Netlify Drop » ou « GitHub Pages » dans leur documentation officielle.

## Étape 6 : faire tester par les copains

Vise 5 à 10 testeurs de ton âge. Envoie-leur le lien, laisse-les jouer seuls et observe sans les aider : c'est là que tu découvres ce qui n'est pas clair.

**Avant**

1. Préviens les parents de tes copains avant de leur envoyer le lien.
2. Prépare un court message : ce qu'est l'app, combien de temps ça prend (10 minutes) et ce que tu attends d'eux.
3. Crée un formulaire de retours anonyme (Google Forms, Tally ou un autre outil) : pas de nom ni d'adresse e-mail demandés.

**Pendant : ce que tu observes**

- Combien de copains vont jusqu'à la fin d'une partie ?
- À quel moment hésitent-ils ou abandonnent-ils ?
- Quels mots ne comprennent-ils pas ?
- Quel scénario préfèrent-ils ?

**Les questions du formulaire**

1. Qu'as-tu compris de la Bourse après avoir joué ?
2. Qu'est-ce qui t'a le plus plu ? Le plus ennuyé ?
3. Quel mot ou quelle phrase n'était pas clair ?
4. Sur 10, as-tu envie de rejouer ou de le montrer à un ami ?
5. Que changerais-tu en premier ?

**Mesurer sans espionner** : pour compter les visites, utilise un outil de statistiques sans cookies et sans données personnelles (vérifie ses conditions avec un parent). Sinon, compte simplement les réponses au formulaire.

## Étape 7 : améliorer et documenter

Ton dossier sera plus fort si tu peux montrer une progression : un problème, ce que tu as changé et ce que ça a donné.

1. **Un journal de bord** : une ligne par séance avec la date, ce que tu as fait et ce que tu as appris.
2. **Des captures d'écran** de chaque version (avant et après).
3. **Un fichier de retours** : chaque remarque de testeur, ce que tu as décidé d'en faire et pourquoi.
4. **Des chiffres vrais** : nombre de testeurs, taux de parties terminées, note moyenne, nombre de scénarios et de mots.
5. **Un court texte** de 10 lignes : pourquoi cette app, ce que tu as appris, ce que tu referais différemment.

Avance par petites versions : corrige les 3 retours qui reviennent le plus, republie, fais retester par de nouveaux testeurs. Quand tu seras à l'aise, tu pourras proposer l'app à une classe, à un club ou à une association, avec l'accord d'un adulte responsable.

Sois honnête dans ce que tu écris : des chiffres modestes mais vrais valent mieux que de grands chiffres inventés.

## Règles à respecter

- **Simulation uniquement** : jamais d'argent réel dans l'app, jamais de paiement ni de lien vers l'achat de produits financiers.
- **Aucun conseil** : l'app explique, elle ne dit jamais « achète telle action ». Garde le message « simulation pédagogique, sans conseil en investissement » visible.
- **Données personnelles** : ne demande ni nom, ni e-mail, ni âge à tes testeurs. Moins tu collectes, moins tu as de risques.
- **Sources et droits** : cite d'où viennent tes données. N'utilise pas de logos, de photos ou de textes pris ailleurs sans autorisation. Écris tes propres textes.
- **Honnêteté** : dis que les prix sont des historiques simplifiés, sans dividendes, et que le passé ne prédit pas l'avenir.
- **Parents dans la boucle** : comptes, publication et envoi du lien aux copains se font avec l'accord d'un parent.

## Annexes

**Checklist avant de publier**

- [ ] Tous les scénarios se jouent jusqu'à la fin, sur ordinateur et sur téléphone
- [ ] Les prix viennent de sources vérifiées et la source est citée dans l'app
- [ ] Le message « simulation, sans conseil » est visible
- [ ] Aucun nom complet, aucune photo ni donnée personnelle dans les fichiers
- [ ] La balise `noindex` est en place pour la phase de test
- [ ] Un adulte a relu les textes
- [ ] Les parents des testeurs sont prévenus

**Commandes Git de base** (dans le terminal, dans ton dossier)

```
git init
git add .
git commit -m "Première version"
git branch -M main
git remote add origin https://github.com/ton-pseudo/finance-ados.git
git push -u origin main
```

Pour chaque nouvelle version : `git add .`, puis `git commit -m "ce que j'ai changé"`, puis `git push`.

**Idées pour la suite**

- Un simulateur de portefeuille avec plusieurs titres (actions, ETF, obligations).
- Des fiches sur les entreprises et les ETF.
- Un journal boursier expliqué aux ados, avec l'actualité de la semaine.
- Des ligues entre classes ou entre collèges.
- Une version anglaise de l'app.

## Annexe : publier avec GitHub Pages

GitHub garde l'historique de ton code et publie ton site gratuitement. Crée le compte avec un parent et choisis un pseudo sans nom de famille.

**1. Créer le dépôt**

1. Va sur github.com et crée un compte (Sign up).
2. Clique sur le **+** en haut à droite, puis **New repository**.
3. Nom : `kashquest`. Coche **Public** et **Add a README file**, puis **Create repository**.

**2. Mettre ton fichier**

1. Dans le dépôt, clique sur **Add file**, puis **Upload files**.
2. Glisse ton fichier `index.html` (il doit s'appeler exactement comme ça).
3. Écris un message court (par exemple « première version »), puis clique sur **Commit changes**.

**3. Le publier (GitHub Pages)**

1. Va dans **Settings**, puis **Pages**.
2. Sous Branch, choisis **main** et le dossier **/ (root)**, puis **Save**.
3. Attends 1 à 2 minutes : ton site est à l'adresse `https://ton-pseudo.github.io/kashquest/`.

**4. Modifier plus tard**

- Ouvre `index.html` dans le dépôt, clique sur le crayon, modifie, puis **Commit changes**. Ou renvoie le fichier avec **Upload files**.
- Chaque modification est sauvegardée : dans **History**, tu peux revenir à n'importe quelle version.
- Plus tard, **GitHub Desktop** permet d'envoyer tes modifications depuis ton ordinateur en un clic.

**5. Envoyer depuis l'ordinateur avec Git (en place depuis le 29 novembre 2026)**

Le dossier `Finance-Ado` sur l'ordinateur est relié au dépôt `jidma31/kashquest`. Tu n'as plus besoin de *Upload files* : trois commandes suffisent.

1. Modifie `index.html` et teste-le en l'ouvrant dans le navigateur.
2. Dans le Terminal, depuis le dossier `Finance-Ado`, tape ces trois commandes l'une après l'autre (le message entre guillemets dit ce que tu as changé).
3. Attends 1 à 2 minutes, puis recharge https://jidma31.github.io/kashquest/.

```bash
git add .
git commit -m "ce que j'ai changé"
git push
```

- La première fois, GitHub demande un nom (`jidma31`) et un **jeton d'accès** qui commence par `ghp_`, jamais le mot de passe GitHub. Le Mac le retient ensuite.
- Colle le jeton seulement quand le Terminal affiche `Password`. Jamais comme une commande, jamais dans un chat ni dans le code.
- `index1.html` reste sur l'ordinateur : il n'est pas envoyé sur GitHub.

**6. L'image d'aperçu (og.png)**

Quand on partage le lien sur WhatsApp ou Instagram, l'appli affiche l'image `og.png` (1200 × 630 pixels). Elle est dans le dépôt, et les balises `og:image` et `twitter:image` du `<head>` de `index.html` pointent vers https://jidma31.github.io/kashquest/og.png.

- Pour changer l'image, garde le même nom et la même taille.
- WhatsApp peut garder l'ancien aperçu quelques jours : c'est normal.

**Règles importantes**

- Le dépôt est public : n'y mets jamais de mot de passe, de clé d'accès ni d'informations personnelles.
- Garde un seul lien principal pour tes copains : https://jidma31.github.io/kashquest/ (on n'utilise plus Netlify).
- Teste toujours en local avant de publier, et garde une copie `index_original.html` que tu ne modifies jamais.

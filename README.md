# Kash Quest

Apprendre la finance de marché en jouant, sans argent réel. Une web app pour les collégiens et les lycéens, créée par Kamil.

Site en ligne : https://www.kashquest.fr/

> Simulation pédagogique. Aucun argent réel, aucun conseil en investissement.

## Ce que contient l'app

- 4 niveaux, 16 mondes, 56 leçons avec quiz, traduites en français, anglais et espagnol. 13 leçons ont une courte vidéo sous-titrée.
- Au départ, l'élève choisit sa classe. Les niveaux au-dessus du sien sont verrouillés et s'ouvrent quand il termine le niveau d'avant. Les niveaux en dessous restent ouverts. Le Mode démo (Moi, puis Réglages) ouvre tout.
- 9 missions dans de vraies crises boursières (2 sont réservées au Pass démo), un simulateur de portefeuille fictif avec deux rivaux IA et un coach, des fiches actions et ETF, des actus fictives, un lexique de plus de 70 mots.
- Séries, points d'expérience, 12 badges, ligue, classement et chat entre amis (facultatif, en ligne).
- Rappel quotidien, sauvegarde de la progression par code ou par fichier, mode hors ligne, 3 thèmes, français, anglais et espagnol.

## Règles

- Tout est virtuel. Le Pass Saison est une démonstration : le paiement est simulé.
- Le classement en ligne et le chat demandent l'accord d'un parent. Le chat refuse les liens et les numéros, et permet de signaler un message ou de bloquer un joueur.
- Le dépôt est public : jamais de mot de passe, de clé secrète ni de données personnelles dedans.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'app : HTML, CSS et JavaScript |
| `v5.html` | Redirige vers l'accueil (anciens liens) |
| `sw.js` | Mode hors ligne et rappels |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Installation sur l'écran d'accueil |
| `og.png` | Image d'aperçu quand on partage le lien |
| `videos/` | Les 13 films `.mp4` |

## Lancer en local

```bash
git clone https://github.com/jidma31/kashquest.git
cd kashquest
python3 -m http.server 8000
```

Ouvrir ensuite http://localhost:8000. Un double-clic sur le fichier ne suffit pas : les vidéos et le mode hors ligne ont besoin du petit serveur.

## Publier

```bash
git add .
git commit -m "Ma modification"
git push
```

GitHub Pages met le site à jour en une minute environ. Recharger la page en forçant (Ctrl+Maj+R) si rien ne change.

## Où modifier quoi (dans `index.html`, Ctrl+F)

| Pour changer | Chercher |
|---|---|
| Le nom et la phrase d'accroche | `APP_NAME`, `TAGLINE` |
| Les leçons et leurs quiz | `LESSONS` |
| Les mondes et les niveaux | `PUNITS`, `PLEVELS` |
| Les missions | `SCENARIOS` |
| Les règles de verrouillage des niveaux | `lvOpen`, `lvDone`, `lessonLocked` |
| Les vidéos | `VIDEOS` (la liste) et `LVID` (quelle leçon a quelle vidéo) |
| Les rappels | `remCard`, `remICS` |
| La connexion au classement en ligne | `KQ_ONLINE` |

Pour ajouter une vidéo : mettre le `.mp4` dans `videos/`, ajouter une ligne dans `VIDEOS` et une dans `LVID`, puis publier.

## Supabase (facultatif)

Le classement et le chat passent par Supabase. L'app marche sans.

- `KQ_ONLINE` contient l'adresse du projet et la clé publique (« publishable »). Ne jamais mettre la clé « secret » dans le code.
- Un script SQL de sécurité (jeton par joueur, plafonds d'XP, limites du chat, droit à l'effacement) se lance une fois dans le SQL Editor de Supabase, après la création des tables. Il est fourni à part et n'est pas dans ce dépôt.

## Limites connues

- 43 leçons n'ont pas encore de vidéo (dont les 25 dernières, prévues).
- Il n'y a pas de comptes : la progression reste sur l'appareil. Pour la retrouver ailleurs, il faut le code ou le fichier de sauvegarde.
- Les leçons sur la fiscalité, le crédit, les assurances, le logement, la retraite et la création d'entreprise doivent être relues par un professionnel avant un usage large.

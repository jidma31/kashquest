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
- Niveaux verrouillés : `lvOpen`, `lvDone`, `lessonLocked`.
- Classement et chat en ligne : Supabase, facultatif (`KQ_ONLINE`). L'app marche sans.
- `sw.js` : mode hors ligne et rappels. `CACHE` (par exemple `kq-v2`) change seulement si on veut forcer le vidage du cache chez tous les joueurs.
- `videos/` : les films `.mp4`, non mis en cache par `sw.js`.

## Pièges connus

- `grep` sur `index.html` : certaines lignes font plusieurs centaines de Ko (la table `I18N`). Toujours ajouter `| cut -c1-200`.
- Traductions : `I18N` est indexé par les phrases françaises. Une nouvelle phrase n'est pas traduite en anglais et en espagnol tant qu'on n'ajoute pas sa ligne.
- Les niveaux au-dessus de la classe choisie sont verrouillés. Le Mode démo (Moi, puis Réglages) ouvre tout.
- La liste complète des épisodes (`.series`) ne s'affiche que si `V.pfull` est vrai.
- Le chat filtre les liens et les numéros côté navigateur seulement. Un vrai filtrage demanderait une règle côté Supabase.
- Les leçons sur la fiscalité, le crédit, les assurances, le logement, la retraite et la création d'entreprise (leçons 18 à 21 et 31 à 55) n'ont pas été relues par un professionnel. Les leçons 31 à 55 sont traduites en anglais et espagnol, mais sans relecture par un natif. Leurs vidéos (leçons 31 à 55) existent en français seulement.

## Tester en local

```bash
python3 -m http.server 8765        # puis http://localhost:8765/index.html
```

Un double-clic sur le fichier ne suffit pas (vidéos et hors ligne). Test automatique avec Playwright et Chrome (`--no-sandbox`) : régler l'état puis redessiner, par exemple

```js
V.tour=null; V.sheet=null; V.dsheet=null; V.tab='parcours'; V.pfull=true;
G.startSet=true; G.start=0; save(); render()
```

Attendre environ 2,5 s après le chargement : un écran de lancement masque l'app au début. Vérifier aussi qu'il n'y a aucune erreur JavaScript (`page.on("pageerror")`).

## Publier

1. `git push -u origin <branche>`, puis ouvrir une PR vers `main`.
2. Majid valide sur la branche.
3. Sauvegarde de `main`, puis fusion de la PR.
4. GitHub Pages met à jour en 1 à 2 minutes. Recharger en forçant (Ctrl+Maj+R).

## Ajouter une vidéo

Mettre le `.mp4` dans `videos/`, ajouter une ligne dans `VIDEOS` et une dans `LVID`, puis publier.

## Adresse du site

Le fichier `CNAME` contient `www.kashquest.fr`. Ne pas le supprimer. Le DNS est chez le vendeur du domaine : `www` pointe en CNAME vers `jidma31.github.io`, et le domaine nu a les 4 adresses A de GitHub Pages. La progression des joueurs est gardée par adresse dans le navigateur : changer d'adresse remet les joueurs à zéro, sauf avec leur code ou leur fichier de sauvegarde.

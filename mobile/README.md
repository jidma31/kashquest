# Kash Quest, l'appli mobile

L'appli iPhone et Android de Kash Quest, faite avec React Native et Expo. Le site (`../index.html`) reste en ligne et garde le même contenu.

## Lancer l'appli sur ton téléphone

1. Installe Node.js (version 22 ou plus) sur le Mac, et l'appli **Expo Go** sur l'iPhone.
2. Dans le Terminal :
   ```bash
   cd mobile
   npm install
   npx expo start
   ```
3. Scanne le QR code avec l'appareil photo de l'iPhone. L'appli s'ouvre dans Expo Go.

Pour la voir dans un navigateur : `npx expo start --web`.

## Mettre à jour les leçons

Les leçons, mondes, vidéos et traductions viennent du site. Après une modification dans `index.html` :

```bash
cd mobile
npm run contenu
```

Le script `scripts/extraire-contenu.mjs` recopie le contenu dans `src/contenu/*.json`. Ne modifie pas ces fichiers à la main.

## Où est quoi

- `src/app/` : les écrans. Chaque fichier est une page (Expo Router).
  - `(onglets)/` : Accueil, Apprendre, Jouer (bientôt), Moi.
  - `lecon/[k].tsx` : une leçon (vidéo, texte, quiz).
  - `bienvenue.tsx` : le choix de la classe au premier lancement.
- `src/etat/joueur.tsx` : l'état du joueur (XP, leçons réussies, langue), sauvegardé dans le téléphone.
- `src/etat/langue.ts` et `phrases-appli.ts` : les traductions.
- `src/ui/` : couleurs et styles du site (thème Prestige clair), en-tête et barre d'onglets, icônes, lecteur vidéo, logo K et lignes dorées (`art.ts`).
- `src/contenu/` : le contenu copié du site.

## Version 1

Accueil, leçons, vidéos, quiz, XP et niveaux, série de jours, profil, 3 langues, Mode démo.

Pas encore : missions, simulateur et rival IA, quêtes, coffres, arcade, classement et chat, notifications, transfert de la progression du site.

Les vidéos sont lues en direct depuis www.kashquest.fr.

## Polices

Manrope et Fraunces, les polices du site, sous licence SIL Open Font License (`assets/fonts/LICENCES.txt`).

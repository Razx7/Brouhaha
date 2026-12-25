# Brouhaha

Jeu d'aventure en pixel art, jouable au clavier et au tactile, dans un seul fichier : ouvrez `index.html`.

Bourg-Herbette, le village le plus bruyant du monde, perd peu à peu ses sons. Choisissez un Brouha, gagnez les trois carillons des gardiens et découvrez ce qui se cache dans la Grotte du Silence.

- 7 chapitres, 23 régions, 22 intérieurs, 164 créatures originales (75 lignées d’évolution), évolutions, dresseurs, quêtes et boutique
- combats au tour par tour et en rythme : appuyez quand l'anneau rejoint le cercle, et remplissez la jauge de Vacarme
- héros à personnaliser (peau, coupe, cheveux, haut, bas, casque), avec marche, course, attente en musique et saut de joie
- combats en 3D (WebGL 2, repli automatique en 2D) avec caméra mobile, rendu en style pixel
- 37 musiques composées et synthétisées par le jeu, préparées en arrière-plan
- jour, nuit, pluie, et un compagnon qui vous suit
- déplacement en 8 directions
- 3 emplacements de sauvegarde, enregistrement automatique, copie de secours et code de partie à recopier d'un appareil à l'autre
- console translucide en 6 couleurs, LED et haut-parleurs qui suivent la musique (Réglages → Coque)
- images, musiques et cris créés par le code

| Action | Clavier | Console |
|---|---|---|
| Se déplacer | Flèches, ZQSD | Croix |
| Parler, valider | Entrée, Espace, E | A |
| Annuler, courir (maintenir) | Échap, Retour, Maj | B |
| Menu | M, Tab | X ou START |
| Course automatique | C | Y |
| Son | P | SELECT |
| Plein écran | F | Plein écran |

## Développement

Les sources sont dans `src/`. Après une modification : `node tools/build.mjs` régénère `index.html`.

Police : Jersey (licence OFL, voir `src/FONT-LICENSE.txt`), embarquée dans le fichier.

# Le carnet de Koltilasko

Blog de Benjamin Bismuth (Koltilasko), modeleur et animateur Blockbench.
Il est rangé dans le dossier `blog/` du dépôt du portfolio :
**https://bismuthbenjamin.github.io/koltilasko/blog/**

## Comment ça marche
- Site statique, sans installation : tout le contenu (profil, articles, bestiaire, amis…) est dans `js/data.js`.
- **Modifier le blog** : ouvrir `blog/admin.html` (page non liée depuis le site), se connecter avec un token GitHub
  « fine-grained » limité au dépôt `koltilasko` avec la permission *Contents : Read and write*, puis « Publier ».
  L'admin réécrit `blog/js/data.js` et range les images dans `blog/img/`, la musique dans `blog/audio/`.
- **Commentaires et livre d'or** : partagés en ligne via Supabase (`supabase.sql`). Ce blog utilise le préfixe `kolt-`,
  ses commentaires sont donc séparés de ceux des autres blogs qui partagent la même base.

## Direction artistique
Un mélange de trois inspirations : page perso « en dentelle » (bandeau de forêt brumeuse, bords en dentelle,
plaques de titre, carnet de mises à jour sur papier ligné), interface pixel rétro (fenêtres à barre de titre,
images tramées, boutons 88×31) et planche éditoriale jaune moutarde (tableau encadré, mots verticaux,
gravures à l'encre bleu marine, japonais vertical).

Polices (Google Fonts, licence OFL) : UnifrakturMaguntia, IM Fell English / English SC, EB Garamond,
Pixelify Sans, Shippori Mincho.

## Images
Œuvres du domaine public (Wikimedia Commons), retravaillées pour le site :
- `foret.jpg` : Ivan Chichkine et Constantin Savitsky, *Matin dans une forêt de pins* (1889), virée sépia.
- `vague-pixel.png` : Hokusai, *La Grande Vague de Kanagawa* (vers 1831), tramée en pixels.
- `champ-de-ble.jpg` : Vincent van Gogh, *Champ de blé avec cyprès* (1889).
- `rhinoceros.png` : Albrecht Dürer, *Rhinocéros* (1515), encre bleu marine.
- `dragon-gravure.png` : Albrecht Dürer, *Saint Michel combattant le dragon* (1498), encre bleu marine.
- `chevalier.png` : Albrecht Dürer, *Le Chevalier, la Mort et le Diable* (1513), encre bleu marine.

Les rendus de créatures (golem, dragon, chaton, Cobblemon) sont ceux de Benjamin, repris du portfolio.

/* Contenu du blog de Koltilasko : modifié par admin.html (ou à la main).
   Format JSON : garde les guillemets droits et les virgules. */
window.DATA = {
  "site": {
    "titreSite": "Koltilasko",
    "supabaseUrl": "https://pmztawkfhespujhivnol.supabase.co",
    "supabaseKey": "sb_publishable_M4j4bq8sfPjkH-XHyN28gA_2M4S0D8Y",
    "commentPrefix": "kolt-",
    "pseudo": "Koltilasko",
    "nomReel": "Benjamin Bismuth",
    "citation": "un cube après l'autre",
    "age": "",
    "ville": "",
    "pays": "France",
    "statut": "modeleur & animateur Blockbench",
    "humeur": "concentré, Blockbench ouvert",
    "photo": "img/dragon-glide.jpg",
    "depuis": "2026-12-01",
    "compteurDepart": 0,
    "url": "https://bismuthbenjamin.github.io/koltilasko/blog/",
    "portfolio": "../",
    "bienvenue": "Bienvenue dans mon carnet d'atelier ! Ici je raconte ce qui se passe entre deux exports Blockbench : les créatures en cours, les poses qui ne marchent pas du premier coup, les astuces de rig et de particules. Le portfolio montre le résultat ; ce blog montre le chemin.",
    "apropos": "J'anime des créatures et des personnages en cubes dans Blockbench, au format Bedrock et pour les mods Java (GeckoLib). Je travaille les poses clés, l'anticipation et le timing, et je synchronise les particules avec l'action.",
    "rencontrer": "des gens qui font des mods, des packs de ressources ou des maps, et qui ont besoin d'une créature qui bouge bien.",
    "interets": [
      ["Logiciel", "Blockbench"],
      ["Formats", "Bedrock, GeckoLib (mods Java)"],
      ["Animation", "Molang, poses clés, anticipation, timing"],
      ["Effets", "particules Bedrock"],
      ["Mods", "Cobblemon"]
    ],
    "contacts": [
      ["Fiverr", "https://www.fiverr.com/koltilasko/model-and-animate-your-custom-minecraft-mob-in-blockbench"],
      ["Portfolio", "../"]
    ],
    "amis": [
      { "nom": "luvubadis★", "seed": 12 }
    ],
    "chanson": { "titre": "Thème de l'atelier", "artiste": "boîte à musique maison" },
    "une": {
      "gauche": "Introduction",
      "droite": "atelier",
      "japonais": "コルティラスコの工房",
      "image": "img/champ-de-ble.jpg",
      "legende": "Vincent van Gogh, Champ de blé avec cyprès (1889)",
      "texte": "Un carnet de bord tenu entre deux exports : les créatures en cours, les ratés, les astuces de rig, de texture et de particules.",
      "titre": "Les enfants du cube",
      "notes": [
        ["MODÈLE", "en cubes, 16 pixels par bloc."],
        ["ANIME", "poses clés, timing, particules."]
      ]
    },
    "bestiaire": [
      { "nom": "Golem de lave", "fichier": "golem.bbmodel", "image": "img/golem-roar.jpg", "lien": "../#golem", "texte": "51 os · 374 cubes · 14 animations" },
      { "nom": "Dragon rouge", "fichier": "dragon.bbmodel", "image": "img/dragon-breath.jpg", "lien": "../#dragon", "texte": "111 os · 443 cubes · 21 animations" },
      { "nom": "Chaton de compagnie", "fichier": "chaton.bbmodel", "image": "img/petit-chat-assis.jpg", "lien": "../#petit-chat", "texte": "dort, donne la patte, grimpe sur l'épaule" },
      { "nom": "Attaques Cobblemon", "fichier": "cobblemon.bbmodel", "image": "img/cobblemon-psycho_boost.jpg", "lien": "../#cobblemon", "texte": "attaques signature, particules" }
    ],
    "bientot": [
      { "date": "2026-12-28", "titre": "Making-of : peindre une texture à 16 pixels par bloc", "cat": "atelier" },
      { "date": "2027-01-10", "titre": "Une nouvelle créature (surprise)", "cat": "creatures" }
    ],
    "blinkies": ["made with Blockbench", "GeckoLib inside", "16 px / bloc", "fait main", "pixel power"],
    "livreDor": []
  },
  "categories": [
    { "id": "creatures", "nom": "Créatures" },
    { "id": "atelier", "nom": "Atelier" },
    { "id": "carnet", "nom": "Carnet" }
  ],
  "posts": [
    {
      "slug": "golem-de-lave",
      "titre": "Le golem de lave : un cœur qui brûle et 14 animations",
      "date": "2026-12-17",
      "cat": "creatures",
      "humeur": "fier (et un peu brûlé)",
      "musique": "",
      "image": "img/golem-roar.jpg",
      "resume": "Un golem de cristal sombre au cœur ardent, prêt pour un mod Java : il marche sur les poings, frappe le sol, rugit un jet de feu, s'endort et se réveille.",
      "contenu": "Le golem de lave est enfin terminé ! C'est un énorme golem de **cristal sombre** avec un cœur en fusion, prêt pour un mod Java avec GeckoLib.\n\n## Ce qu'il sait faire\n\n- marcher et courir appuyé sur ses poings\n- frapper le sol des deux mains, balayer d'un bras\n- rugir un **jet de feu**\n- s'endormir, puis se réveiller quand son cœur se rallume\n- se retourner, encaisser un coup, mourir dans un nuage de fumée\n\n## En chiffres\n\n51 os, 374 cubes, 14 animations et 6 effets de particules : lave, feu, braises, poussière et fumée.\n\n## Le feu vivant\n\nLa flamme sur son dos, ce sont **sept plans croisés**, chacun animé séparément. Leur taille règle la force du feu : petite quand il dort, énorme pendant les attaques.\n\n## Des particules calées sur l'action\n\n52 clés de particules en tout : des braises qui montent du cœur, de la poussière à chaque appui des mains et sur la frappe au sol, un jet de feu pendant le rugissement, et de la lave qui goutte des poignets.\n\n## La texture\n\nUne texture de 512 × 256 (16 pixels par bloc), livrée aussi en 32 et 64 pixels par bloc. Un masque de lueur à part fait briller les veines de lave, le cœur et les flammes dans le noir.\n\nToutes les animations sont visibles sur le [portfolio](../#golem).",
      "commentaires": []
    },
    {
      "slug": "dragon-rouge",
      "titre": "Le dragon rouge prend son envol",
      "date": "2026-12-08",
      "cat": "creatures",
      "humeur": "les ailes en compote",
      "musique": "",
      "image": "img/dragon-fly.jpg",
      "resume": "Un grand dragon rouge en cubes, pour un mod Java : il marche, court, décolle, vole, plane, mord, crache du feu et s'endort. 21 animations.",
      "contenu": "Le plus gros morceau de l'année : un **grand dragon rouge** en cubes, prêt pour un mod Java avec GeckoLib.\n\nIl marche, court, décolle, vole, plane, mord, balaie avec sa queue, crache du feu et s'endort. En tout **21 animations**, chacune avec ses effets de particules.\n\n## Les ailes\n\nLe plus dur, ce sont les ailes : les **membranes restent tendues entre les doigts** pendant tout le battement, au lieu de passer à travers ou de se froisser. Ça demande de penser le rig de l'aile comme une vraie main.\n\n## En chiffres\n\n111 os, 443 cubes, 21 animations et 5 effets de particules.\n\nLe vol battu, le plané et le jet de flammes sont visibles sur le [portfolio](../#dragon).",
      "commentaires": []
    },
    {
      "slug": "chaton-de-compagnie",
      "titre": "Un chaton tigré pour l'épaule",
      "date": "2026-11-27",
      "cat": "creatures",
      "humeur": "attendri",
      "musique": "",
      "image": "img/petit-chat-assis.jpg",
      "resume": "Un petit chat tigré en cubes, pensé comme compagnon d'un personnage : il dort, donne la patte, joue et grimpe sur l'épaule de son maître.",
      "contenu": "Après les gros monstres, un projet tout doux : un **chaton tigré** en cubes, pensé comme le compagnon d'un personnage.\n\nIl dort, s'étire, donne la patte, bondit, joue, et surtout il **grimpe sur l'épaule** de son maître pour y rester posé.\n\nSur le portfolio, l'animation « donner la patte » est décomposée pose par pose : c'est une bonne façon de voir comment on construit un mouvement à partir de quelques poses clés.\n\n[Voir le chaton sur le portfolio](../#petit-chat)",
      "commentaires": []
    },
    {
      "slug": "attaques-cobblemon",
      "titre": "Des attaques Cobblemon sur la plage de Koltilasko",
      "date": "2026-11-15",
      "cat": "atelier",
      "humeur": "joueur",
      "musique": "",
      "image": "img/cobblemon-psycho_boost.jpg",
      "resume": "Les attaques signature de Pokémon légendaires et célèbres pour le mod Cobblemon, avec animations et particules faites pour le jeu.",
      "contenu": "Un projet perso pour le plaisir : les **attaques signature** de Pokémon légendaires et célèbres, pour le mod **Cobblemon**, avec des animations et des particules faites pour le jeu.\n\nLa plupart frappent un pauvre Psykokwak, sur la plage de Koltilasko.\n\nC'est une vitrine de fan : je ne vends pas de contenu Pokémon ou Cobblemon.\n\n[Voir les attaques sur le portfolio](../#cobblemon)",
      "commentaires": []
    },
    {
      "slug": "bienvenue-a-l-atelier",
      "titre": "Bienvenue à l'atelier",
      "date": "2026-11-02",
      "cat": "carnet",
      "humeur": "content",
      "musique": "",
      "image": "img/golem-idle.jpg",
      "resume": "Pourquoi un blog à côté du portfolio : pour garder une trace du chemin, pas seulement du résultat.",
      "contenu": "Le portfolio montre les créatures terminées, avec leurs vidéos et leurs textures. Mais il ne dit rien de **tout ce qu'il y a avant** : les croquis, les rigs refaits trois fois, les particules qui partent dans le mauvais sens.\n\nCe blog sert à ça. J'y raconterai :\n\n- les créatures en cours et leurs étapes\n- mes méthodes de rig, de texture et d'animation\n- ce que j'apprends en route\n\nLaisse un mot dans le livre d'or si tu passes par là !",
      "commentaires": []
    }
  ]
};

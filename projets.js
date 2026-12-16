/*
  CONTENU DU SITE : c'est le seul fichier à modifier pour ajouter un lot.

  Pour ajouter un lot d'animations :
  1. Crée un dossier lots/<id-du-lot>/ avec tes vidéos (MP4) et images (JPG/PNG).
  2. Copie le bloc du petit chat ci-dessous dans LOTS, change l'id, les textes et les fichiers.
  3. Les champs « etapes », « texture » et « notes » sont facultatifs : supprime-les si tu n'en as pas.

  L'id du lot sert aussi d'adresse : index.html#petit-chat ouvre directement le lot.
  Utilise seulement des lettres minuscules, des chiffres et des tirets.
*/

window.SITE = {
  nom: "Koltilasko",
  fond: "fond_koltilasko.jpg",
  accroche: "Modèles et animations en cubes pour Minecraft : créatures, compagnons et attaques, prêts pour le jeu.",
  apropos: [
    "J'anime des créatures et des personnages en cubes dans Blockbench, au format Bedrock et pour les mods Java.",
    "Je travaille les poses clés, l'anticipation et le timing, et je cale les particules sur l'action."
  ],
  outils: ["Blockbench", "Format Bedrock", "Molang", "Particules Bedrock", "Cobblemon"],
  contact: [
    { label: "Fiverr", valeur: "fiverr.com/koltilasko", lien: "https://www.fiverr.com/koltilasko/model-and-animate-your-custom-minecraft-mob-in-blockbench" }
  ]
};

window.LOTS = [
  {
    id: "dragon",
    titre: "Dragon rouge",
    resume: "Un grand dragon rouge en cubes, prêt pour un mod Java (GeckoLib) : il marche, court, décolle, vole, plane, mord, balaie de la queue, crache du feu et s'endort. 20 animations, avec ses effets de particules.",
    dossier: "lots/dragon/",
    couverture: { video: "v/breath.mp4", image: "img/p_breath.jpg" },
    vitrine: { video: "v/fly.mp4", image: "img/p_fly.jpg", legende: "Vol battu" },
    tags: ["Créature", "GeckoLib", "Vol", "Particules"],
    chiffres: [["75", "os"], ["439", "cubes"], ["20", "animations"], ["4", "particules"]],
    animations: [
      { f: "breath",       nom: "Souffle de feu",      duree: "3,2 s", mode: "une fois",      fx: "feu, fumée",       texte: "Se redresse, inspire, puis crache un jet de flammes avant de refermer la gueule." },
      { f: "fly",          nom: "Vol",                 duree: "3,4 s", mode: "boucle",        texte: "Grands battements d'ailes, le corps monte et descend au rythme des ailes." },
      { f: "roar",         nom: "Rugissement",         duree: "2,6 s", mode: "une fois",      fx: "fumée",            texte: "Ouvre les ailes, lève la tête et rugit, la gueule grande ouverte." },
      { f: "idle",         nom: "Repos",               duree: "8 s",   mode: "boucle",        fx: "fumée",            texte: "Respiration lente, la queue ondule, deux petites fumées par les naseaux." },
      { f: "walk",         nom: "Marche",              duree: "2,4 s", mode: "boucle",        texte: "Marche à quatre pattes, lourde, la tête qui compense chaque pas." },
      { f: "run",          nom: "Course",              duree: "0,8 s", mode: "boucle",        texte: "Galop rapide, ailes plaquées contre le corps." },
      { f: "takeoff",      nom: "Décollage",           duree: "2,4 s", mode: "une fois",      fx: "poussière",        texte: "Se ramasse, déploie les ailes et s'arrache du sol." },
      { f: "hover",        nom: "Vol sur place",       duree: "2,4 s", mode: "boucle",        texte: "Reste en l'air sans avancer, battements plus courts." },
      { f: "glide",        nom: "Vol plané",           duree: "4 s",   mode: "boucle",        texte: "Ailes tendues, il plane et s'incline doucement." },
      { f: "land",         nom: "Atterrissage",        duree: "2 s",   mode: "une fois",      fx: "poussière",        texte: "Freine avec les ailes, touche le sol et amortit." },
      { f: "bite",         nom: "Morsure",             duree: "1,3 s", mode: "une fois",      texte: "Recule la tête, puis mord en avant d'un coup sec." },
      { f: "tail_swipe",   nom: "Coup de queue",       duree: "1,6 s", mode: "une fois",      texte: "Pivote et balaie le sol avec la queue." },
      { f: "fly_bite",     nom: "Morsure en vol",      duree: "1,7 s", mode: "une fois",      texte: "En plein vol, plonge vers sa cible et mord." },
      { f: "idle_sniff",   nom: "Renifler",            duree: "4 s",   mode: "une fois",      fx: "fumée",            texte: "Baisse la tête, renifle le sol et s'ébroue." },
      { f: "idle_stretch", nom: "Étirement",           duree: "2,6 s", mode: "une fois",      texte: "S'étire et bâille, les ailes grandes ouvertes." },
      { f: "turn_left",    nom: "Tourner à gauche",    duree: "2 s",   mode: "boucle",        texte: "Virage serré sur place, vers la gauche." },
      { f: "turn_right",   nom: "Tourner à droite",    duree: "2 s",   mode: "boucle",        texte: "Virage serré sur place, vers la droite." },
      { f: "hurt",         nom: "Touché",              duree: "0,7 s", mode: "une fois",      texte: "Encaisse un coup et se recroqueville une fraction de seconde." },
      { f: "death",        nom: "Mort",                duree: "3 s",   mode: "tient la pose", fx: "poussière, fumée", texte: "Vacille, s'effondre sur le flanc et lâche un dernier souffle." },
      { f: "sleep",        nom: "Sommeil",             duree: "6 s",   mode: "boucle",        fx: "Z, fumée",         texte: "Enroulé sur lui-même, respiration profonde et un soupir de fumée." }
    ],
    modele3d: "dragon.gltf.json",
    zoom3d: .55,
    texture: { img: "img/texture.png", texte: "Une texture de 512×1024 pixels (32 pixels par bloc), plus proche du style Minecraft, avec un calque lumineux à part pour faire briller les yeux dans le noir." },
    notes: [
      ["Prêt pour GeckoLib", "Livré avec le modèle, les 21 clips, la texture et une notice d'intégration : quel clip jouer selon l'état du dragon (au sol, en l'air, en attaque)."],
      ["Points d'ancrage", "Des repères sur la gueule, les naseaux, le ventre et le dos servent au feu, à la fumée, à la poussière et à la place du cavalier."],
      ["Particules calées sur l'action", "Feu de 1 à 2,45 s du souffle, poussière au décollage et à l'atterrissage, Z pendant le sommeil."],
      ["Gueule additive", "Un clip à part ouvre la gueule par-dessus n'importe quelle autre animation."]
    ]
  },
  {
    id: "petit-chat",
    titre: "Petit chat",
    resume: "Un chaton tigré en cubes, pensé comme compagnon d'un personnage : il dort, donne la patte, joue et grimpe sur l'épaule de son maître.",
    dossier: "lots/petit-chat/",
    couverture: { video: "v/donne_patte.mp4", image: "img/p_donne_patte.jpg" },
    vitrine: { video: "v/saut_joie.mp4", image: "img/p_saut_joie.jpg", legende: "Sur le fond commun" },
    tags: ["Compagnon", "Bedrock", "Particules"],
    chiffres: [["15", "cubes"], ["64×32", "texture"], ["13", "animations"], ["3", "particules"]],
    animations: [
      { f: "donne_patte",   nom: "Donner la patte",       duree: "3 s",   mode: "une fois",      fx: "cœurs",            texte: "Se prépare, tend la patte à côté de la joue et la tient." },
      { f: "monter_epaule", nom: "Monter sur l'épaule",   duree: "3,3 s", mode: "tient la pose", fx: "poussière, cœurs", texte: "Se ramasse, saute et s'installe sur l'épaule d'un personnage." },
      { f: "idle",          nom: "Repos",                 duree: "2 s",   mode: "boucle",        texte: "Respiration, oreilles qui bougent, queue en vague." },
      { f: "marche",        nom: "Marche",                duree: "0,8 s", mode: "boucle",        texte: "Cycle de marche, pattes avant et arrière en opposition." },
      { f: "saut_joie",     nom: "Saut de joie",          duree: "1,8 s", mode: "une fois",      fx: "poussière, cœurs", texte: "Petit bond sur place, tout content." },
      { f: "assis",         nom: "Assis",                 duree: "3 s",   mode: "boucle",        texte: "S'assoit sur l'arrière-train, la queue bat doucement." },
      { f: "coucher",       nom: "Se coucher",            duree: "2 s",   mode: "tient la pose", texte: "Passe du repos à la position couchée." },
      { f: "dodo",          nom: "Dodo",                  duree: "4 s",   mode: "boucle",        fx: "Z",                texte: "Couché, yeux fermés, respiration lente." },
      { f: "toilette",      nom: "Toilette",              duree: "2 s",   mode: "boucle",        texte: "Se lèche la patte avant." },
      { f: "etirement",     nom: "Étirement",             duree: "2,8 s", mode: "une fois",      texte: "Grand étirement, puis retour au repos." },
      { f: "joue_pattes",   nom: "Jouer",                 duree: "1,6 s", mode: "boucle",        texte: "Tape dans le vide avec les pattes avant." },
      { f: "bondir",        nom: "Bondir",                duree: "2,6 s", mode: "une fois",      fx: "poussière",        texte: "Se ramasse, bondit en avant et se réceptionne." },
      { f: "epaule_idle",   nom: "Repos sur l'épaule",    duree: "3 s",   mode: "boucle",        texte: "Installé sur l'épaule, respire, la queue en vague." }
    ],
    etapes: {
      titre: "Donner la patte, pose par pose",
      texte: "On prépare le geste, on le fait, on le tient le temps qu'il se lise, puis on revient. Les cœurs sont calés sur la tenue.",
      duree: 3,
      poses: [
        { img: "img/pose_1.jpg", t: 0,   nom: "Repos" },
        { img: "img/pose_2.jpg", t: 0.8, nom: "Anticipation" },
        { img: "img/pose_3.jpg", t: 1.0, nom: "Action" },
        { img: "img/pose_4.jpg", t: 1.4, nom: "Tenue" },
        { img: "img/pose_5.jpg", t: 2.4, nom: "Retour" }
      ]
    },
    // Modèle 3D exporté de Blockbench (Fichier > Exporter > glTF, en .gltf renommé en .gltf.json) : il s'affiche dans la visionneuse.
    modele3d: "chat.gltf.json",
    inspiration: {
      img: "img/inspiration.jpg",
      legende: "Chip Adopted a PET in Minecraft",
      texte: "Le chaton tigré aux grands yeux bleus de cette vidéo a servi de point de départ : même pelage gris rayé, mêmes yeux bleus, même allure de petit compagnon. Je l'ai retranscrit en cubes, au format du jeu.",
      source: "Milo and Chip (YouTube)",
      lien: "https://www.youtube.com/results?search_query=Milo+and+Chip+Chip+Adopted+a+PET+in+Minecraft"
    },
    texture: { img: "img/texture.png", texte: "Une seule texture de 64×32 pixels en Box UV. Les paupières sont des cubes cachés dans la tête qui ressortent pour fermer les yeux." },
    notes: [
      ["Racine fixe", "Tout déplacement passe par un os « deplacement », pour laisser le jeu gérer la position de l'entité."],
      ["Anticipation et dépassement", "Le chat se ramasse avant chaque saut et dépasse un peu sa pose d'arrivée."],
      ["Queue en Molang", "Une onde sinusoïdale, avec le bout décalé dans le temps."],
      ["Particules calées", "Poussière au décollage et à l'atterrissage, cœurs à la tenue, Z pendant le sommeil."]
    ]
  },
  {
    id: "cobblemon",
    titre: "Attaques Cobblemon",
    resume: "Des attaques signature de Pokémon légendaires et iconiques pour le mod Cobblemon, avec des animations et des particules faites pour le jeu. Chacune frappe un Psykokwak sur la plage Koltilasko.",
    dossier: "lots/cobblemon/",
    couverture: { video: "v/lame_pangeenne.mp4", image: "img/p_lame_pangeenne.jpg" },
    vitrine: { video: "v/lame_pangeenne.mp4", image: "img/p_lame_pangeenne.jpg", legende: "Lame Pangéenne contre Psykokwak" },
    tags: ["Cobblemon", "Attaques", "Particules"],
    chiffres: [["6", "Pokémon"], ["10", "animations"], ["4", "formes de Deoxys"]],
    animations: [
      { f: "lame_pangeenne",        nom: "Groudon · Lame Pangéenne",        duree: "4 s",   mode: "une fois", fx: "lames de roche, lave, poussière", texte: "Groudon frappe le sol : une ligne de lames de roche jaillit jusqu'à Psykokwak et explose sous lui." },
      { f: "spatio_rift",           nom: "Palkia · Spatio-Rift",            duree: "3,5 s", mode: "une fois", fx: "arcs d'espace, déchirure",        texte: "Palkia bondit, arme son bras et tranche l'espace : une déchirure s'ouvre sur Psykokwak." },
      { f: "fournaise_gmax",        nom: "Dracaufeu Gigamax · Fournaise G-Max", duree: "5,4 s", mode: "une fois", fx: "flammes, fumée, tourbillon de feu", texte: "Le Dracaufeu géant crache un torrent de flammes puis enferme Psykokwak dans un tourbillon de feu." },
      { f: "pikachute",             nom: "Pikachu · Pikachute Foudroyante", duree: "4,3 s", mode: "une fois", fx: "éclairs, étincelles, fumée",       texte: "Pikachu se charge d'électricité, bondit dans le ciel et s'abat sur Psykokwak dans un éclair géant." },
      { f: "revenant", groupe: "giratina", forme: "Alternative",              nom: "Giratina Alternatif · Revenant",             duree: "7 s",   mode: "deux temps", fx: "ombre, fumée, déchirure",       texte: "Giratina plonge dans son ombre et disparaît, puis ressurgit sous Psykokwak pour frapper." },
      { f: "revenant_originelle", groupe: "giratina", forme: "Originelle",   nom: "Giratina Originel · Revenant",    duree: "7 s",   mode: "deux temps", fx: "ombre, déchirure",              texte: "La même attaque pour la forme Originelle, qui se déplace en volant." },
      { f: "psycho_boost", groupe: "deoxys", forme: "Normale",          nom: "Deoxys · Psycho-Boost",           duree: "3,2 s", mode: "une fois", fx: "orbe psychique, éclats",          texte: "Deoxys concentre son énergie dans une orbe et la projette sur Psykokwak." },
      { f: "psycho_boost_attaque", groupe: "deoxys", forme: "Attaque",  nom: "Deoxys Attaque · Psycho-Boost",   duree: "3,2 s", mode: "une fois", fx: "orbe psychique, éclats",          texte: "La version de la forme Attaque, avec sa posture propre." },
      { f: "psycho_boost_defense", groupe: "deoxys", forme: "Défense",  nom: "Deoxys Défense · Psycho-Boost",   duree: "3,2 s", mode: "une fois", fx: "orbe psychique, éclats",          texte: "La version de la forme Défense, plus massive." },
      { f: "psycho_boost_vitesse", groupe: "deoxys", forme: "Vitesse",  nom: "Deoxys Vitesse · Psycho-Boost",   duree: "3,2 s", mode: "une fois", fx: "orbe psychique, éclats",          texte: "La version de la forme Vitesse, plus fine et plus vive." }
    ],
    inspiration: {
      img: "img/inspiration.jpg",
      ratio: "5/3",
      alt: "Primo-Groudon lance Lame Pangéenne : des pics de roche jaillissent de la lave autour de lui",
      legende: "Lame Pangéenne de Primo-Groudon",
      texte: "Je suis fan des jeux Pokémon. Pour ces attaques, je prends un peu de l’anime, un peu des jeux, comme cette Lame Pangéenne où les pics de roche jaillissent de la lave, un peu des animations faites par les fans, et j’y ajoute ma propre réflexion pour que chaque coup se lise bien en cubes, dans Minecraft.",
      source: "Pokémon Rubis Oméga et Saphir Alpha (Nintendo 3DS)"
    },
    notes: [
      ["Fait pour le jeu", "Chaque attaque est une animation Bedrock du modèle Cobblemon, avec ses propres effets de particules."],
      ["Un adversaire commun", "Psykokwak, le modèle officiel de Cobblemon, remplace la cible d'entraînement : il encaisse le coup et recule."],
      ["Même décor", "Toutes les attaques sont rendues sur le fond plage Koltilasko, comme le reste du portfolio."]
    ]
  }
];

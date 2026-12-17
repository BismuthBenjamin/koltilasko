/*
  SITE CONTENT: this is the only file to edit when adding a set.

  To add a set of animations:
  1. Create a folder lots/<set-id>/ with your videos (MP4) and images (JPG/PNG).
  2. Copy the kitten block below into LOTS, then change the id, the texts and the files.
  3. The "etapes", "texture" and "notes" fields are optional: delete them if you don't need them.

  The set id is also its address: index.html#petit-chat opens that set directly.
  Use only lowercase letters, digits and hyphens.
*/

window.SITE = {
  nom: "Koltilasko",
  fond: "fond_koltilasko.jpg",
  accroche: "Blocky models and animations for Minecraft: creatures, pets and attacks, ready for the game.",
  apropos: [
    "I animate blocky creatures and characters in Blockbench, in Bedrock format and for Java mods.",
    "I work on key poses, anticipation and timing, and I sync the particles with the action."
  ],
  outils: ["Blockbench", "Bedrock format", "GeckoLib", "Molang", "Bedrock particles", "Cobblemon"],
  contact: [
    { label: "Fiverr", valeur: "fiverr.com/koltilasko", lien: "https://www.fiverr.com/koltilasko/model-and-animate-your-custom-minecraft-mob-in-blockbench" }
  ]
};

window.LOTS = [
  {
    id: "golem",
    titre: "Lava golem",
    resume: "A huge golem of dark crystal with a burning core, ready for a Java mod (GeckoLib): it walks on its fists, slams the ground, swipes, roars a jet of fire, falls asleep and wakes up again. 14 animations, with lava, fire, embers, dust and smoke.",
    dossier: "lots/golem/",
    couverture: { video: "v/roar.mp4", image: "img/p_roar.jpg" },
    vitrine: { video: "v/attack_slam.mp4", image: "img/p_attack_slam.jpg", legende: "Ground slam" },
    tags: ["Boss", "GeckoLib", "Fire", "Particles"],
    chiffres: [["51", "bones"], ["374", "cubes"], ["14", "animations"], ["6", "particles"]],
    animations: [
      { f: "roar",         nom: "Fire roar",     duree: "3.2 s", mode: "once",       fx: "fire, embers, smoke", texte: "Rears up, throws its arms open and roars a jet of fire from 1 to 2.3 s." },
      { f: "attack_slam",  nom: "Ground slam",   duree: "2.4 s", mode: "once",       fx: "dust, fire, embers",  texte: "Raises both fists and smashes the ground: impact at 1 s, with dust and fire under the hands." },
      { f: "attack_swipe", nom: "Swipe",         duree: "1.6 s", mode: "once",       fx: "fire, embers",        texte: "Winds up and sweeps its right arm, hitting around 0.7 s." },
      { f: "idle",         nom: "Idle",          duree: "6 s",   mode: "loop",       fx: "embers, lava drips",  texte: "Slow breathing, the head looking around, embers rising from the core and lava dripping from the wrists." },
      { f: "look_around",  nom: "Look around",   duree: "4 s",   mode: "once",       fx: "embers, fire",        texte: "An idle variant: looks left and right, then grunts with a puff of fire." },
      { f: "walk",         nom: "Walk",          duree: "1.9 s", mode: "loop",       fx: "dust, embers",        texte: "Heavy walk leaning on its fists, dust at each hand step." },
      { f: "run",          nom: "Run",           duree: "1 s",   mode: "loop",       fx: "dust, embers",        texte: "Charges forward on all fours." },
      { f: "awaken",       nom: "Awaken",        duree: "3.4 s", mode: "once",       fx: "fire, embers, dust",  texte: "The core lights up again, it pushes on its fists and straightens up. Plays after the sleep." },
      { f: "sleep",        nom: "Sleep",         duree: "6 s",   mode: "loop",       fx: "smoke, lava drips",   texte: "Hunched over, the fire burning low, a wisp of smoke." },
      { f: "turn_left",    nom: "Turn left",     duree: "2.4 s", mode: "loop",       fx: "embers",              texte: "Heavy turn on the spot, to the left." },
      { f: "turn_right",   nom: "Turn right",    duree: "2.4 s", mode: "loop",       fx: "embers",              texte: "Heavy turn on the spot, to the right." },
      { f: "hurt",         nom: "Hurt",          duree: "0.7 s", mode: "once",       fx: "fire, embers",        texte: "Takes a hit and its core flares up." },
      { f: "death",        nom: "Death",         duree: "3.6 s", mode: "holds pose", fx: "fire, dust, smoke",   texte: "The core flares, it collapses forward at 1.8 s and its fire dies out in smoke." }
    ],
    modele3d: "golem.gltf.json",
    zoom3d: .9,
    texture: { img: "img/texture.png", texte: "A 512×256 texture (16 pixels per block), also delivered at 32 and 64 pixels per block. A separate glow mask makes the lava veins, the core and the flames shine in the dark." },
    notes: [
      ["Living fire", "The flame on its back is seven crossed planes, each one animated on its own; its scale sets the fire's strength (low while sleeping, roaring during the attacks)."],
      ["Particles synced with the action", "52 particle keys: embers from the core, dust on each hand step and on the slam, a jet of fire during the roar, lava drips from the wrists."],
      ["Ready for GeckoLib", "Delivered with the model, the clips, the texture in three resolutions, the glow mask and an integration guide (which clip to play in which state)."],
      ["Additive jaw", "A separate clip opens the jaw on top of the walk or the idle."]
    ]
  },
  {
    id: "dragon",
    titre: "Red dragon",
    resume: "A large blocky red dragon, ready for a Java mod (GeckoLib): it walks, runs, takes off, flies, glides, bites, sweeps its tail, breathes fire and falls asleep. 21 animations, with their particle effects, and wing membranes that stay stretched between the fingers.",
    dossier: "lots/dragon/",
    couverture: { video: "v/breath.mp4", image: "img/p_breath.jpg" },
    vitrine: { video: "v/fly.mp4", image: "img/p_fly.jpg", legende: "Flapping flight" },
    tags: ["Creature", "GeckoLib", "Flight", "Particles"],
    chiffres: [["111", "bones"], ["443", "cubes"], ["21", "animations"], ["5", "particles"]],
    animations: [
      { f: "breath",       nom: "Fire breath",      duree: "3.2 s", mode: "once",       fx: "fire, embers, smoke",     texte: "Rears up, breathes in, then spits a jet of flames before closing its jaws." },
      { f: "fly",          nom: "Flight",           duree: "3.4 s", mode: "loop",       texte: "Big wing beats; the body rises and falls with the wings." },
      { f: "roar",         nom: "Roar",             duree: "2.6 s", mode: "once",       fx: "embers, smoke",           texte: "Spreads its wings, raises its head and roars with its jaws wide open." },
      { f: "idle",         nom: "Idle",             duree: "8 s",   mode: "loop",       fx: "smoke",             texte: "Slow breathing, the tail sways, two little puffs of smoke from the nostrils." },
      { f: "walk",         nom: "Walk",             duree: "2.4 s", mode: "loop",       texte: "Heavy four-legged walk, the head balancing each step." },
      { f: "run",          nom: "Run",              duree: "0.8 s", mode: "loop",       texte: "Fast gallop, wings folded against the body." },
      { f: "takeoff",      nom: "Takeoff",          duree: "2.4 s", mode: "once",       fx: "dust",              texte: "Crouches, unfolds its wings and launches off the ground." },
      { f: "hover",        nom: "Hover",            duree: "2.4 s", mode: "loop",       texte: "Stays in the air without moving forward, with shorter wing beats." },
      { f: "glide",        nom: "Glide",            duree: "4 s",   mode: "loop",       texte: "Wings stretched out, it glides and banks gently." },
      { f: "land",         nom: "Landing",          duree: "2 s",   mode: "once",       fx: "dust",              texte: "Brakes with its wings, touches down and absorbs the impact." },
      { f: "bite",         nom: "Bite",             duree: "1.3 s", mode: "once",       texte: "Pulls its head back, then snaps forward." },
      { f: "tail_swipe",   nom: "Tail swipe",       duree: "1.6 s", mode: "once",       texte: "Turns and sweeps the ground with its tail." },
      { f: "fly_bite",     nom: "Flying bite",      duree: "1.7 s", mode: "once",       texte: "In mid-flight, dives at its target and bites." },
      { f: "idle_sniff",   nom: "Sniff",            duree: "4 s",   mode: "once",       fx: "smoke",             texte: "Lowers its head, sniffs the ground and snorts." },
      { f: "idle_stretch", nom: "Stretch",          duree: "2.6 s", mode: "once",       texte: "Stretches and yawns, wings wide open." },
      { f: "turn_left",    nom: "Turn left",        duree: "2 s",   mode: "loop",       texte: "Tight turn on the spot, to the left." },
      { f: "turn_right",   nom: "Turn right",       duree: "2 s",   mode: "loop",       texte: "Tight turn on the spot, to the right." },
      { f: "hurt",         nom: "Hurt",             duree: "0.7 s", mode: "once",       texte: "Takes a hit and flinches for a split second." },
      { f: "death",        nom: "Death",            duree: "3 s",   mode: "holds pose", fx: "dust, smoke",       texte: "Staggers, collapses on its side and lets out a last breath." },
      { f: "sleep",        nom: "Sleep",            duree: "6 s",   mode: "loop",       fx: "Z, smoke",          texte: "Curled up, deep breathing and a sigh of smoke." }
    ],
    modele3d: "dragon.gltf.json",
    zoom3d: .55,
    texture: { img: "img/texture.png", texte: "A 256×512 texture (16 pixels per block, the vanilla Minecraft density), with a separate glow mask so the eyes shine in the dark." },
    notes: [
      ["Stretched wing membranes", "Each wing has seven membrane pieces, each stretched between two bones and recomputed on every frame, so the skin stays attached to the fingers even when the wing half folds."],
      ["Ready for GeckoLib", "Delivered with the model, the 21 clips, the texture and an integration guide: which clip to play depending on the dragon's state (on the ground, in the air, attacking)."],
      ["Locators", "Markers on the mouth, nostrils, belly and back are used for fire, smoke, dust and the rider's seat."],
      ["Particles synced with the action", "Fire and embers from 1 to 2.5 s of the breath, smoke from the nostrils, dust on takeoff, landing and death, Z while sleeping."],
      ["Additive jaw", "A separate clip opens the jaws on top of any other animation."]
    ]
  },
  {
    id: "petit-chat",
    titre: "Pet kitten",
    resume: "A blocky tabby kitten, designed as a character's companion: it sleeps, gives its paw, plays and climbs onto its owner's shoulder.",
    dossier: "lots/petit-chat/",
    couverture: { video: "v/donne_patte.mp4", image: "img/p_donne_patte.jpg" },
    vitrine: { video: "v/saut_joie.mp4", image: "img/p_saut_joie.jpg", legende: "On the shared backdrop" },
    tags: ["Pet", "Bedrock", "Particles"],
    chiffres: [["15", "cubes"], ["64×32", "texture"], ["13", "animations"], ["3", "particles"]],
    animations: [
      { f: "donne_patte",   nom: "Give paw",            duree: "3 s",   mode: "once",       fx: "hearts",        texte: "Gets ready, holds its paw up next to its cheek and keeps it there." },
      { f: "monter_epaule", nom: "Climb onto shoulder", duree: "3.3 s", mode: "holds pose", fx: "dust, hearts",  texte: "Crouches, jumps and settles on a character's shoulder." },
      { f: "idle",          nom: "Idle",                duree: "2 s",   mode: "loop",       texte: "Breathing, twitching ears, wavy tail." },
      { f: "marche",        nom: "Walk",                duree: "0.8 s", mode: "loop",       texte: "Walk cycle, front and back legs in opposition." },
      { f: "saut_joie",     nom: "Happy jump",          duree: "1.8 s", mode: "once",       fx: "dust, hearts",  texte: "A little hop on the spot, all happy." },
      { f: "assis",         nom: "Sit",                 duree: "3 s",   mode: "loop",       texte: "Sits on its hindquarters, the tail gently swaying." },
      { f: "coucher",       nom: "Lie down",            duree: "2 s",   mode: "holds pose", texte: "Goes from idle to lying down." },
      { f: "dodo",          nom: "Sleep",               duree: "4 s",   mode: "loop",       fx: "Z",             texte: "Lying down, eyes closed, slow breathing." },
      { f: "toilette",      nom: "Grooming",            duree: "2 s",   mode: "loop",       texte: "Licks its front paw." },
      { f: "etirement",     nom: "Stretch",             duree: "2.8 s", mode: "once",       texte: "A big stretch, then back to idle." },
      { f: "joue_pattes",   nom: "Play",                duree: "1.6 s", mode: "loop",       texte: "Swats the air with its front paws." },
      { f: "bondir",        nom: "Pounce",              duree: "2.6 s", mode: "once",       fx: "dust",          texte: "Crouches, leaps forward and lands." },
      { f: "epaule_idle",   nom: "Shoulder idle",       duree: "3 s",   mode: "loop",       texte: "Settled on the shoulder, breathing, tail swaying." }
    ],
    etapes: {
      titre: "Give paw, pose by pose",
      texte: "Prepare the move, perform it, hold it long enough to read, then come back. The hearts are synced with the hold.",
      duree: 3,
      poses: [
        { img: "img/pose_1.jpg", t: 0,   nom: "Rest" },
        { img: "img/pose_2.jpg", t: 0.8, nom: "Anticipation" },
        { img: "img/pose_3.jpg", t: 1.0, nom: "Action" },
        { img: "img/pose_4.jpg", t: 1.4, nom: "Hold" },
        { img: "img/pose_5.jpg", t: 2.4, nom: "Return" }
      ]
    },
    // 3D model exported from Blockbench (File > Export > glTF, as .gltf renamed to .gltf.json): it shows up in the 3D viewer.
    modele3d: "chat.gltf.json",
    inspiration: {
      img: "img/inspiration.jpg",
      legende: "Chip Adopted a PET in Minecraft",
      texte: "The blue-eyed tabby kitten from this video was the starting point: same grey striped fur, same blue eyes, same little-companion look. I translated it into cubes, in the game's format.",
      source: "Milo and Chip (YouTube)",
      lien: "https://www.youtube.com/results?search_query=Milo+and+Chip+Chip+Adopted+a+PET+in+Minecraft"
    },
    texture: { img: "img/texture.png", texte: "A single 64×32 texture in Box UV. The eyelids are cubes hidden inside the head that slide out to close the eyes." },
    notes: [
      ["Fixed root", "All movement goes through a \"deplacement\" (movement) bone, so the game keeps control of the entity's position."],
      ["Anticipation and overshoot", "The kitten crouches before each jump and slightly overshoots its landing pose."],
      ["Molang tail", "A sine wave, with the tip offset in time."],
      ["Synced particles", "Dust on takeoff and landing, hearts during the hold, Z while sleeping."]
    ]
  },
  {
    id: "cobblemon",
    titre: "Cobblemon attacks",
    resume: "Signature moves of legendary and iconic Pokémon for the Cobblemon mod, with animations and particles made for the game. Most of them hit a Psyduck on the Koltilasko beach. A personal fan showcase: I don't sell Pokémon or Cobblemon content.",
    dossier: "lots/cobblemon/",
    couverture: { video: "v/lame_pangeenne.mp4", image: "img/p_lame_pangeenne.jpg" },
    vitrine: { video: "v/lame_pangeenne.mp4", image: "img/p_lame_pangeenne.jpg", legende: "Groudon · Precipice Blades" },
    tags: ["Cobblemon", "Attacks", "Particles"],
    chiffres: [["6", "Pokémon"], ["10", "animations"], ["4", "Deoxys forms"]],
    animations: [
      { f: "lame_pangeenne",        nom: "Groudon · Precipice Blades",            duree: "3.8 s", mode: "once", fx: "rock blades, lava cracks, embers, dust", texte: "Groudon rears up roaring and stomps: lava cracks run forward and three waves of rock blades burst out of the ground, up to a giant blade at the target." },
      { f: "spatio_rift",           nom: "Palkia · Spacial Rend",                 duree: "3.5 s", mode: "once", fx: "space arcs, rift",              texte: "Palkia leaps, draws back its arm and slices through space: a rift opens on Psyduck." },
      { f: "fournaise_gmax",        nom: "Gigantamax Charizard · G-Max Wildfire", duree: "5.4 s", mode: "once", fx: "flames, smoke, fire vortex",    texte: "The giant Charizard breathes a torrent of flames, then traps Psyduck in a fire vortex." },
      { f: "pikachute",             nom: "Pikachu · Catastropika",                duree: "4.3 s", mode: "once", fx: "lightning, sparks, smoke",      texte: "Pikachu charges up with electricity, leaps into the sky and crashes down on Psyduck in a giant lightning bolt." },
      { f: "revenant", groupe: "giratina", forme: "Altered",               nom: "Altered Giratina · Shadow Force",   duree: "7 s",   mode: "two-part", fx: "shadow, smoke, rift", texte: "Giratina dives into its shadow and vanishes, then bursts out under Psyduck to strike." },
      { f: "revenant_originelle", groupe: "giratina", forme: "Origin",     nom: "Origin Giratina · Shadow Force",    duree: "7 s",   mode: "two-part", fx: "shadow, rift",        texte: "The same move for the Origin Forme, which moves by flying." },
      { f: "psycho_boost", groupe: "deoxys", forme: "Normal",              nom: "Deoxys · Psycho Boost",             duree: "3.2 s", mode: "once", fx: "psychic orb, shards",           texte: "Deoxys focuses its energy into an orb and hurls it at Psyduck." },
      { f: "psycho_boost_attaque", groupe: "deoxys", forme: "Attack",      nom: "Attack Deoxys · Psycho Boost",      duree: "3.2 s", mode: "once", fx: "psychic orb, shards",           texte: "The Attack Forme version, with its own stance." },
      { f: "psycho_boost_defense", groupe: "deoxys", forme: "Defense",     nom: "Defense Deoxys · Psycho Boost",     duree: "3.2 s", mode: "once", fx: "psychic orb, shards",           texte: "The Defense Forme version, bulkier." },
      { f: "psycho_boost_vitesse", groupe: "deoxys", forme: "Speed",       nom: "Speed Deoxys · Psycho Boost",       duree: "3.2 s", mode: "once", fx: "psychic orb, shards",           texte: "The Speed Forme version, slimmer and snappier." }
    ],
    inspiration: {
      img: "img/inspiration.jpg",
      ratio: "5/3",
      alt: "Primal Groudon uses Precipice Blades: rock spikes burst out of the lava around it",
      legende: "Primal Groudon's Precipice Blades",
      texte: "I'm a fan of the Pokémon games. For these moves, I take a bit from the anime, a bit from the games, like this Precipice Blades where the rock spikes burst out of the lava, a bit from fan-made animations, and I add my own thinking so that every hit reads well in cubes, in Minecraft.",
      source: "Pokémon Omega Ruby and Alpha Sapphire (Nintendo 3DS)"
    },
    notes: [
      ["Made for the game", "Each attack is a Bedrock animation of the Cobblemon model, with its own particle effects."],
      ["A shared opponent", "Psyduck, the official Cobblemon model, replaces the training dummy: it takes the hit and recoils."],
      ["Same backdrop", "Every attack is rendered on the Koltilasko beach backdrop, like the rest of the portfolio."],
      ["Fan showcase", "Pokémon and Cobblemon belong to their owners (Nintendo, Game Freak, Creatures, The Pokémon Company). This set is a non-commercial showcase of my animation work."]
    ]
  }
];

import type { Lang } from "./site";

/**
 * Short description of each project image and video, keyed by its path in /public.
 * Used as alt text (prefixed with the project title on project pages) and for screen readers.
 * A new image without an entry falls back to the project title.
 */
export const IMAGE_ALTS: Record<string, Record<Lang, string>> = {
  // Logyze
  "/imgs/projects/logyze/thumbnail.webp": { fr: "ordinateur portable affichant la tour 3D, slogan « Comprenez en 5 mins ce qui se passe sur les marchés financiers »", en: "laptop showing the 3D tower, with the tagline “Understand what's happening on the financial markets in 5 minutes”" },
  "/imgs/projects/logyze/accueil.webp": { fr: "écran d'accueil qui présente la démo en trois étapes", en: "welcome screen presenting the demo in three steps" },
  "/imgs/projects/logyze/suivi-chat.webp": { fr: "suivi en direct des missions des agents dans le chat", en: "live tracking of the agents' missions in the chat" },
  "/imgs/projects/logyze/immeuble-3d.webp": { fr: "tour 3D où chaque étage abrite une équipe d'agents", en: "3D tower where each floor hosts a team of agents" },
  "/imgs/projects/logyze/rapport.webp": { fr: "rapport final avec ses sources", en: "final report with its sources" },
  "/imgs/projects/logyze/hackathon-1.webp": { fr: "étudiant.es au travail pendant le hackathon", en: "students at work during the hackathon" },
  "/imgs/projects/logyze/hackathon-2.webp": { fr: "l'équipe en pleine discussion pendant le hackathon", en: "the team in discussion during the hackathon" },

  // Architech
  "/imgs/projects/architech/mockup-hand.png": { fr: "écrans de l'application mobile : avancement, galerie photo et formulaire", en: "mobile app screens: progress, photo gallery and form" },
  "/imgs/projects/architech/page-de-presentation.webp": { fr: "présentation du projet « Blue House » sur mobile", en: "the “Blue House” project overview on mobile" },
  "/imgs/projects/architech/vue-sur-le-projet.webp": { fr: "parcours d'écrans, de l'état général d'une structure à la galerie", en: "flow of screens, from a structure's overall condition to the gallery" },
  "/imgs/projects/architech/floating-phones.webp": { fr: "deux téléphones : l'espace de travail DTG et la fiche d'un projet", en: "two phones: the DTG workspace and a project page" },

  // 3D
  "/imgs/projects/3d/trophees.webp": { fr: "rendu de trophées dorés sur des podiums", en: "render of golden trophies on podiums" },
  "/imgs/projects/3d/Trophee-film.png": { fr: "trophée « Meilleur film » en forme d'appareil photo et de pellicule", en: "“Best film” trophy shaped like a camera and film reel" },
  "/imgs/projects/3d/switch.png": { fr: "console Nintendo Switch modélisée avec son dock", en: "modeled Nintendo Switch console with its dock" },
  "/imgs/projects/3d/cat-wip.webp": { fr: "modélisation d'un chat en cours dans Blender, avec ses références", en: "cat model in progress in Blender, with its references" },
  "/imgs/projects/3d/robot.webp": { fr: "bras robotisé en vue filaire dans Blender", en: "robotic arm in wireframe view in Blender" },
  "/imgs/projects/3d/animation.mp4": { fr: "animation de cartons sur une chaîne d'entrepôt", en: "animation of boxes on a warehouse conveyor" },
  "/imgs/projects/3d/kirby.mp4": { fr: "animation d'un personnage rose sur un skateboard, en ville la nuit", en: "animation of a pink character on a skateboard, in the city at night" },
  "/imgs/projects/3d/pigeon.mp4": { fr: "animation d'un pigeon qui picore", en: "animation of a pigeon pecking" },
  "/imgs/projects/3d/pigeon-die.mp4": { fr: "animation d'un pigeon qui s'effondre", en: "animation of a pigeon collapsing" },

  // Piageon
  "/imgs/projects/piageon/preview.webp": { fr: "l'île flottante low-poly et ses pigeons", en: "the low-poly floating island and its pigeons" },
  "/imgs/projects/piageon/isle.webp": { fr: "pigeons de différents partis dans la forêt de l'île", en: "pigeons from different parties in the island's forest" },
  "/imgs/projects/piageon/top-isle.webp": { fr: "l'île vue du dessus", en: "the island seen from above" },
  "/imgs/projects/piageon/idle.gif": { fr: "pigeon 3D animé au repos", en: "animated 3D pigeon, idle" },
  "/imgs/projects/piageon/die.gif": { fr: "pigeon 3D animé qui meurt", en: "animated 3D pigeon dying" },

  // Les Nananimaux
  "/imgs/projects/nananimaux/atelier-cerf.webp": { fr: "atelier : une Nana avec des bois de cerf", en: "workshop: a Nana with deer antlers" },
  "/imgs/projects/nananimaux/atelier-lapin.webp": { fr: "atelier : une Nana avec des oreilles de lapin", en: "workshop: a Nana with rabbit ears" },
  "/imgs/projects/nananimaux/galerie.webp": { fr: "galerie des Nanas enregistrées", en: "gallery of saved Nanas" },

  // Regard
  "/imgs/projects/regard/regard-overview.webp": { fr: "écrans de l'application et sphère 3D générative", en: "app screens and the generative 3D sphere" },

  // Girly Chaos
  "/imgs/projects/girlyChaos/chess-overview.webp": { fr: "croquis des pièces et rendus de l'échiquier 3D", en: "sketches of the pieces and renders of the 3D chessboard" },
  "/imgs/projects/girlyChaos/render1.webp": { fr: "échiquier rose vu de haut, pièces en place", en: "pink chessboard seen from above, pieces in place" },
  "/imgs/projects/girlyChaos/render2.webp": { fr: "les pièces noires vues de côté", en: "the black pieces seen from the side" },
  "/imgs/projects/girlyChaos/render3.webp": { fr: "vue du camp blanc face aux pièces noires", en: "view from the white side facing the black pieces" },
  "/imgs/projects/girlyChaos/render4.webp": { fr: "vue du camp noir face aux pièces blanches", en: "view from the black side facing the white pieces" },

  // Ply Converter
  "/imgs/projects/plyConverter/ply-converter.webp": { fr: "nuage de points affiché dans l'outil, avec le panneau de rotation et d'export", en: "point cloud shown in the tool, with the rotation and export panel" },

  // Average Player
  "/imgs/projects/averagePlayer/Champions.webp": { fr: "liste des champions", en: "list of champions" },
  "/imgs/projects/averagePlayer/Guesser.png": { fr: "quiz : deviner le champion", en: "quiz: guess the champion" },
  "/imgs/projects/averagePlayer/Scoreboard.png": { fr: "classement des joueur.euses", en: "player scoreboard" },
  "/imgs/projects/averagePlayer/SmashOrPass.webp": { fr: "statistiques du mode « Smash or Pass »", en: "“Smash or Pass” mode statistics" },

  // RER A Gate
  "/imgs/projects/rerAGate/rer-a-gate.webp": { fr: "écran titre en pixel art avec les contrôleurs", en: "pixel-art title screen with the ticket inspectors" },
  "/imgs/projects/rerAGate/rer-a-play.webp": { fr: "partie en cours sur la carte", en: "game in progress on the map" },

  // Pigeon Gate
  "/imgs/projects/pigeonGate/pigeon-gate.png": { fr: "page d'accueil et pigeons tendance", en: "home page and trending pigeons" },
  "/imgs/projects/pigeonGate/homePigeon.png": { fr: "page d'accueil : pigeons tendance et principe du site", en: "home page: trending pigeons and how the site works" },
  "/imgs/projects/pigeonGate/registerPigeon.png": { fr: "page d'inscription avec choix d'avatar", en: "sign-up page with avatar choice" },
  "/imgs/projects/pigeonGate/cardPigeon.png": { fr: "fiche d'un pigeon et ses commentaires", en: "a pigeon's profile and its comments" },
  "/imgs/projects/pigeonGate/aProposPigeon.png": { fr: "page « À propos » et l'équipe", en: "“About” page and the team" },

  // Moulagos
  "/imgs/projects/moulagos/kits-soiree.webp": { fr: "packagings des kits « Brillax au Max » et « Après en photo »", en: "packaging for the “Brillax au Max” and “Après en photo” kits" },
  "/imgs/projects/moulagos/logo.webp": { fr: "logo", en: "logo" },
  "/imgs/projects/moulagos/logo-m.webp": { fr: "monogramme M", en: "M monogram" },
  "/imgs/projects/moulagos/mindmap.webp": { fr: "mind map de la stratégie", en: "strategy mind map" },
  "/imgs/projects/moulagos/persona.webp": { fr: "persona et moodboard", en: "persona and moodboard" },
  "/imgs/projects/moulagos/user-journey.webp": { fr: "parcours utilisateur", en: "user journey" },
  "/imgs/projects/moulagos/kit-quitte.webp": { fr: "packaging du « Kit Quitté »", en: "packaging for the “Kit Quitté” (Dumped Kit)" },
  "/imgs/projects/moulagos/kit-sans-valentin.webp": { fr: "packaging du « Kit Sans Valentin »", en: "packaging for the “Kit Sans Valentin” (No-Valentine Kit)" },
  "/imgs/projects/moulagos/site-versions.webp": { fr: "versions successives de la page Saint-Valentin du site", en: "successive versions of the website's Valentine's page" },

  // Elixir
  "/imgs/projects/elixir/Elixir.png": { fr: "écran d'accueil : Discover ou Play", en: "home screen: Discover or Play" },
  "/imgs/projects/elixir/ElixirHome.png": { fr: "écran d'accueil", en: "home screen" },
  "/imgs/projects/elixir/ElixirDiscover.png": { fr: "sélection de cocktails et leurs recettes", en: "selection of cocktails and their recipes" },
  "/imgs/projects/elixir/ElixirPlay1.png": { fr: "jeu : retrouver les ingrédients du cocktail", en: "game: find the cocktail's ingredients" },
  "/imgs/projects/elixir/ElixirPlay2.png": { fr: "jeu : recette proposée et réponse", en: "game: submitted recipe and answer" },

  // Le Making-Of Sauvage
  "/imgs/projects/makingOfSauvage/making-of-sauvage.webp": { fr: "affiche du film avec l'équipe", en: "film poster with the team" },

  // MARI-E
  "/imgs/projects/mari-e/brochure-marie.png": { fr: "brochure du projet", en: "project brochure" },
  "/imgs/projects/mari-e/marie-home1.png": { fr: "écran d'accueil de l'expérience", en: "experience start screen" },
  "/imgs/projects/mari-e/marie-home2.png": { fr: "consigne : bouger le téléphone pour explorer à 360°", en: "instruction: move the phone to explore in 360°" },
  "/imgs/projects/mari-e/marie-home3.png": { fr: "expérience en réalité augmentée devant un tableau", en: "augmented reality experience in front of a painting" },
  "/imgs/projects/mari-e/marie-ia.png": { fr: "panorama de visuels générés dans le style de Marie Laurencin", en: "panorama of visuals generated in Marie Laurencin's style" },

  // Inu's Tale
  "/imgs/projects/inusTale/inus-tale.png": { fr: "écran titre", en: "title screen" },
  "/imgs/projects/inusTale/characters.png": { fr: "choix des personnages : Nao l'humain et Inu le yōkai", en: "character selection: Nao the human and Inu the yōkai" },
  "/imgs/projects/inusTale/map.png": { fr: "le village pendant le matsuri", en: "the village during the matsuri" },
  "/imgs/projects/inusTale/cave.png": { fr: "dialogue dans une grotte", en: "dialogue in a cave" },

  // Au Fil du Temps
  "/imgs/projects/auFilDuTemps/AuFilDuTemps1.png": { fr: "écran titre", en: "title screen" },
  "/imgs/projects/auFilDuTemps/AuFilDuTemps2.png": { fr: "les émotions de la promo en lignes ondulées", en: "the class's emotions as wavy lines" },
  "/imgs/projects/auFilDuTemps/AuFilDuTemps4.webp": { fr: "une ligne mise en avant au survol", en: "one line highlighted on hover" },
  "/imgs/projects/auFilDuTemps/AuFilDuTemps3.webp": { fr: "les émotions d'une personne en bulles de couleur", en: "one person's emotions as colored bubbles" },
};

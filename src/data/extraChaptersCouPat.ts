import { Chapter } from '../types/curriculum';
import { PASTRY_IMAGE, SEWING_IMAGE } from './tradesPart1';

export const SEWING_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'cou-ch5',
    number: 5,
    title: 'Cols, encolures et parementures professionnelles',
    duration: '2h30',
    summary:
      'Construire des encolures nettes (ronde, V, bateau), poser une parementure thermocollée qui ne rebique pas et réussir un col chemisier.',
    objectives: [
      'Thermocoller une parementure avec l’entoilage adapté au poids du tissu',
      'Cranter précisément les courbes et les pointes avant retournement',
      'Réaliser une sous-piqûre invisible qui maintient la parementure à l’intérieur',
    ],
    imageUrl: SEWING_IMAGE,
    imageCaption: 'Techniques d’entoilage, de crantage et de sous-piqûre pour des encolures impeccables.',
    diagramType: 'sewing-pattern',
    diagramSpec: {
      layout: 'steps',
      heading: 'Réussir une parementure d’encolure sans pli',
      subtitle: 'Cliquez sur chaque étape clé de finition haute couture',
      nodes: [
        { label: 'Thermocollage', detail: 'Appliquer l’entoilage fin (Vlieseline) sur l’envers de la parementure au fer vapeur sans glisser pour éviter les bulles.', metric: 'Fer pressé', tone: 'amber' },
        { label: 'Assemblage précis', detail: 'Piquer endroit contre endroit à 1 cm exact du bord. Sur une encolure en V, réduire le point à 1,5 mm dans la pointe.', metric: 'Point 1,5 mm', tone: 'orange' },
        { label: 'Crantage des courbes', detail: 'Fendre la marge de couture perpendiculairement tous les 1 cm (sans couper la piqûre) pour détendre les courbes.', metric: 'Tous les 1 cm', tone: 'blue' },
        { label: 'Sous-piqûre & repassage', detail: 'Piquer la parementure sur ses marges à 2 mm de la couture : elle reste invisible sur l’endroit même après lavage.', metric: 'À 2 mm', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi une encolure bâille-t-elle ?',
        body: 'Le biais naturel du tissu se détend sous la manipulation. Piquer une ligne de soutien (à 0,8 cm du bord) dès la coupe empêche toute déformation avant même de poser le col ou la parementure.',
      },
      {
        title: '2. Le col chemisier en deux pièces',
        body: 'Un col chemisier comprend le pied de col et le tombant. Un bon entoilage, un dégarnissage soigné des angles et un repassage minutieux font toute la différence entre un vêtement amateur et un rendu boutique.',
      },
    ],
    keyTakeaways: [
      'Toujours cranter les courbes et dégarnir les pointes avant de retourner.',
      'La sous-piqûre empêche la parementure de ressortir à l’extérieur.',
      'Choisir un entoilage plus léger que le tissu principal.',
    ],
    exercise: {
      title: 'Montage d’une encolure en V entoilée',
      duration: '30 min',
      materials: ['Chutes de tissu wax', 'Entoilage fin', 'Fer à repasser'],
      steps: [
        'Coupez un carré d’essai devant avec encolure V et sa parementure identique.',
        'Posez l’entoilage et piquez à 1 cm avec point resserré à la pointe.',
        'Crantez exactement dans l’angle, sous-piquez et repassez bien à plat.',
      ],
      expectedResult: 'Pointe V parfaitement nette, symétrique et plate.',
    },
    homework: {
      title: 'Corriger un biais d’encolure qui gondole',
      prompt: 'Une élève a posé un biais sur une robe en coton et tout le tour du cou rebique vers l’extérieur. Identifiez 2 causes possibles et expliquez la correction.',
      deliverables: ['2 causes fréquentes', 'Méthode de pose correcte'],
      modelAnswer: 'Le biais a probablement été posé sans être légèrement étiré sur les courbes intérieures (ou avec une tension de fil trop forte), ce qui crée un excédent de longueur sur le bord libre. La seconde cause est un repassage insuffisant pour former l’arrondi. Il faut découdre délicatement, reposer le biais en le tendant légèrement sur les creux, cranter, et mettre en forme à la vapeur.',
      gradingCriteria: ['Mentionne la gestion de l’embu/étirement', 'Cite le repassage de mise en forme'],
    },
    quiz: [
      { id: 'cou5-q1', question: 'À quoi sert la sous-piqûre sur une parementure ?', options: ['Décorer l’extérieur', 'Maintenir la parementure rabattue à l’intérieur', 'Élargir la manche', 'Remplacer l’entoilage'], correctIndex: 1, explanation: 'Elle empêche le bord intérieur de rouler et d’apparaître sur l’endroit.' },
      { id: 'cou5-q2', question: 'Pourquoi cranter une couture courbe avant de retourner ?', options: ['Pour casser le fil', 'Pour éviter les plis et tensions dans la courbe', 'Pour réduire le prix du tissu', 'Pour faire un ourlet'], correctIndex: 1, explanation: 'Les entailles libèrent le surplus de tissu dans les courbes concaves.' },
      { id: 'cou5-q3', question: 'Comment poser l’entoilage thermocollant ?', options: ['En frottant fort de gauche à droite', 'En pressant 10 s au fer sans glisser', 'Sous l’eau froide', 'Sur l’endroit du tissu'], correctIndex: 1, explanation: 'Presser verticalement évite de déplacer la colle et de créer des plis.' },
    ],
  },
  {
    id: 'cou-ch6',
    number: 6,
    title: 'Manches montées, poignets et emmanchures',
    duration: '2h30',
    summary:
      'Calculer et résorber l’embu d’une tête de manche, aligner les crans devant/dos et monter une manche proprement sans faux plis.',
    objectives: [
      'Distinguer le devant et le dos d’une manche grâce aux crans de montage',
      'Passer deux fils de fronce pour résorber l’embu de la tête de manche',
      'Assembler un poignet boutonné avec fente indéchirable',
    ],
    imageCaption: 'Alignement des repères et résorption d’embu d’une manche montée.',
    diagramType: 'sewing-pattern',
    diagramSpec: {
      layout: 'grid',
      heading: 'Anatomie d’une manche montée sans plis',
      subtitle: 'Cliquez sur chaque point de contrôle de montage',
      nodes: [
        { label: 'Cran d’épaule (sommet)', detail: 'Doit tomber exactement sur la couture d’épaule du buste pour un tombé naturel du bras.', metric: 'Repère haut', tone: 'orange' },
        { label: 'Embu (2 à 3 cm)', detail: 'Léger surplus de tissu sur le haut de la tête de manche qui donne le volume arrondi de l’épaule sans créer de fronces visibles.', metric: '2–3 cm', tone: 'blue' },
        { label: 'Crans devant / dos', detail: '1 cran indique le devant (plus creusé), 2 crans indiquent le dos (plus arrondi). Une manche inversée tire sous les bras.', metric: '1 vs 2 crans', tone: 'emerald' },
        { label: 'Surfilage & repassage', detail: 'Repasser les marges vers la manche pour donner un beau maintien galbé sans aplatir la courbe.', metric: 'Vers manche', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Éviter les plis de fronce involontaires',
        body: 'Pour résorber l’embu, piquez deux lignes parallèles à grand point (4 mm) sans point d’arrêt entre les crans de la tête de manche. Tirez doucement les fils de canette pour ajuster exactement à la taille de l’emmanchure.',
      },
      {
        title: '2. Contrôler le confort de mouvement',
        body: 'Demandez toujours à la cliente de croiser les bras devant elle lors de l’essayage. Si la manche tire dans le dos, il manque un peu d’aisance ou l’emmanchure est trop creusée.',
      },
    ],
    keyTakeaways: [
      'Un cran = devant ; deux crans = dos.',
      'L’embu se répartit uniquement sur le haut arrondi de la tête de manche.',
      'Toujours surfiler proprement l’emmanchure après contrôle du tombé.',
    ],
    exercise: {
      title: 'Préparation de 2 fils de fronce d’embu',
      duration: '20 min',
      materials: ['Tissu d’essai', 'Épingles', 'Ciseaux'],
      steps: [
        'Marquez le sommet, 1 cran devant et 2 crans dos sur votre patron.',
        'Piquez 2 rangées parallèles à point long entre les crans sans arrêter les fils.',
        'Ajustez la tête de manche à l’emmanchure et épinglez tous les 2 cm.',
      ],
      expectedResult: 'Arrondi souple et régulier sans aucun pli pincé.',
    },
    homework: {
      title: 'Diagnostiquer une manche qui vrille',
      prompt: 'Après essayage, la cliente sent que sa manche tire vers l’arrière lorsqu’elle lève le bras. Donnez 2 erreurs fréquentes de coupe ou montage.',
      deliverables: ['2 causes précises', 'Vérification à effectuer'],
      modelAnswer: 'Cause 1 : la manche gauche et la manche droite ont été inversées (le côté dos double cran a été posé sur le devant). Cause 2 : la coupe n’a pas respecté le droit-fil vertical au milieu de la manche ou le cran d’épaule est décalé vers l’arrière. Vérifiez les crans et recentrez le sommet sur la couture d’épaule.',
      gradingCriteria: ['Identifie l’inversion devant/dos', 'Cite le droit-fil et le cran d’épaule'],
    },
    quiz: [
      { id: 'cou6-q1', question: 'Combien de crans distinguent généralement le dos d’une manche ?', options: ['Aucun', '1 cran', '2 crans', '5 crans'], correctIndex: 2, explanation: 'Par convention, 1 cran marque le devant et 2 crans marquent le dos.' },
      { id: 'cou6-q2', question: 'À quoi sert l’embu en tête de manche ?', options: ['Raccourcir le bras', 'Donner le volume arrondi de l’épaule sans fronces', 'Économiser du fil', 'Remplacer la fermeture'], correctIndex: 1, explanation: 'Il épouse naturellement la forme bombée de l’épaule.' },
      { id: 'cou6-q3', question: 'Quelle longueur de point choisir pour les fils d’embu ?', options: ['1 mm', 'Point long (~4 mm) sans point d’arrêt', 'Zigzag serré', 'Point arrière'], correctIndex: 1, explanation: 'Le point long permet de coulisser facilement les fils de canette.' },
    ],
  },
  {
    id: 'cou-ch7',
    number: 7,
    title: 'Pantalons, jupes, pinces et ceintures ajustées',
    duration: '2h45',
    summary:
      'Calculer les pinces taille/bassin, assembler la fourche d’un pantalon sans tiraillement et poser une ceinture entoilée droite ou en forme.',
    objectives: [
      'Répartir harmonieusement la différence tour de bassin / tour de taille en pinces',
      'Assembler et renforcer la couture de fourche d’un pantalon',
      'Poser une ceinture avec surpiqûre régulière « dans le sillon »',
    ],
    imageCaption: 'Équilibre des pinces taille/bassin et montage de la ceinture.',
    diagramType: 'sewing-measurements',
    diagramSpec: {
      layout: 'compare',
      heading: 'Construction du bas : Jupe vs Pantalon',
      subtitle: 'Cliquez sur un bloc pour voir les règles d’aisance et de solidité',
      nodes: [
        { label: 'Pinces de taille', detail: 'Pour éviter les plis creux, limiter chaque pince entre 2 et 3,5 cm de profondeur et s’arrêter 2 à 3 cm avant la pointe de bassin.', metric: '2–3,5 cm', tone: 'orange' },
        { label: 'Couture de fourche', detail: 'Toujours renforcer par une double piqûre élastique ou serrée dans l’arrondi d’entrejambe pour résister à l’assise.', metric: 'Double piqûre', tone: 'blue' },
        { label: 'Ceinture entoilée', detail: 'Prévoir un entoilage ferme sur toute la hauteur pour empêcher la ceinture de rouler à la taille.', metric: 'Fermeté', tone: 'emerald' },
        { label: 'Ourlet invisible / pantalon', detail: 'Faire marcher et s’asseoir la cliente avant de fixer la longueur finale (talons ou chaussures plates).', metric: 'Essayage final', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La règle d’équilibre des pinces',
        body: 'Si le bassin mesure 104 cm et la taille 76 cm, il y a 28 cm d’écart total (soit 7 cm par quart). Répartir cet écart entre la courbe de hanche et deux pinces (devant + dos) donne une coupe fluide et élégante.',
      },
      {
        title: '2. Des poches italiennes qui ne s’ouvrent pas',
        body: 'Stabilisez toujours l’ouverture de poche avec un petit ruban droit-fil thermocollant : la poche reste parfaitement plaquée contre la hanche.',
      },
    ],
    keyTakeaways: [
      'Arrêter les pointes de pinces par des nœuds faits main (sans point arrière qui crée des bosses).',
      'Doubler la piqûre de l’arrondi de fourche sur tout pantalon ajusté.',
      'Toujours entoiler la ceinture.',
    ],
    exercise: {
      title: 'Calcul de répartition des pinces',
      duration: '20 min',
      materials: ['Cahier', 'Calculatrice', 'Mètre ruban'],
      scenario: 'Une cliente a un tour de taille de 72 cm et un tour de hanches de 100 cm.',
      steps: [
        'Calculez la différence totale puis la différence par quart.',
        'Répartissez cette valeur entre la couture côté et les pinces devant/dos.',
        'Notez la longueur recommandée pour la pince devant (8–10 cm) et dos (11–13 cm).',
      ],
      expectedResult: 'Écart 28 cm → 7 cm/quart répartis équitablement entre hanche et pinces.',
    },
    homework: {
      title: 'Éviter les plis de tiraillement à l’assise',
      prompt: 'Un pantalon en tissu non extensible est beau debout mais tire fortement à l’entrejambe dès que le client s’assoit. Quelle mesure ou correction faut-il revoir ?',
      deliverables: ['Mesure oubliée', 'Aisance recommandée'],
      modelAnswer: 'Il manque de profondeur de fourche dos et/ou d’aisance aux cuisses et hanches (au moins +2 à +4 cm sur le tour de bassin pour un tissu chaîne et trame rigide). Il faut contrôler le montant assis sur une chaise rigide et ajouter de la marge à l’arrondi de fourche dos.',
      gradingCriteria: ['Mentionne la hauteur/profondeur de fourche', 'Cite l’aisance des tissus non extensibles'],
    },
    quiz: [
      { id: 'cou7-q1', question: 'Comment arrêter proprement la pointe fine d’une pince ?', options: ['Gros point arrière épais', 'Nouer les 2 fils à la main et repasser vers le milieu', 'Mettre de la colle', 'Couper à ras sans nœud'], correctIndex: 1, explanation: 'Un nœud fin évite la petite bosse disgracieuse à l’extrémité de la pince.' },
      { id: 'cou7-q2', question: 'Pourquoi entoiler la ceinture d’une jupe ou d’un pantalon ?', options: ['Pour la rendre glissante', 'Pour éviter qu’elle roule et se plisse au porté', 'Pour raccourcir le tissu', 'Pour éviter le lavage'], correctIndex: 1, explanation: 'L’entoilage maintient la ceinture bien droite.' },
      { id: 'cou7-q3', question: 'Quelle zone d’un pantalon subit le plus de tension ?', options: ['Le bas de l’ourlet', 'L’arrondi de la couture de fourche', 'L’étiquette', 'Le bouton de poche'], correctIndex: 1, explanation: 'La double piqûre renforce durablement la fourche.' },
    ],
  },
  {
    id: 'cou-ch8',
    number: 8,
    title: 'Doublures, finitions intérieures et surjeteuse',
    duration: '2h15',
    summary:
      'Choisir la bonne doublure respirante, réaliser des coutures anglaises impeccables et maîtriser la tension de la surjeteuse 4 fils.',
    objectives: [
      'Sélectionner une doublure adaptée à la chaleur (voile de coton, viscose, Bemberg)',
      'Exécuter une couture anglaise propre sans surjeteuse',
      'Repérer les 4 fils d’une surjeteuse et régler le couteau',
    ],
    imageCaption: 'Comparaison des finitions intérieures professionnelles.',
    diagramType: 'sewing-assembly',
    diagramSpec: {
      layout: 'grid',
      heading: 'Finitions intérieures dignes d’une maison de couture',
      subtitle: 'L’intérieur d’un vêtement révèle la maîtrise du couturier',
      nodes: [
        { label: 'Couture anglaise', detail: 'Enferme totalement les bords bruts entre deux piqûres : idéale pour les mousselines, soies et tissus transparents.', metric: 'Double piqûre', tone: 'orange' },
        { label: 'Doublure respirante', detail: 'Privilégier coton fin ou viscose en climat tropical plutôt que le polyester lourd qui retient la transpiration.', metric: 'Confort chaud', tone: 'emerald' },
        { label: 'Surjet 4 fils', detail: 'Assemble et surfile en une passe. L’enfilage suit l’ordre strict : boucleur supérieur, inférieur, aiguille droite, gauche.', metric: 'Ordre strict', tone: 'blue' },
        { label: 'Ourlet gansé / biais', detail: 'Bordure de bas ou d’emmanchure finie au ruban biais contrasté pour une touche haut de gamme immédiate.', metric: 'Signature', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La couture anglaise pas à pas',
        body: 'Piquez d’abord envers contre envers à 0,5 cm, coupez l’excédent à 3 mm, repassez, retournez endroit contre endroit puis piquez à 0,8 cm. Résultat : zéro fil qui s’effiloche, même sans surjeteuse.',
      },
      {
        title: '2. L’aisance de la doublure',
        body: 'Une doublure ne doit jamais tirer sur le tissu principal. Coupez-la toujours avec 1 à 2 cm plus courte que l’ourlet extérieur et un léger pli d’aisance dans le dos.',
      },
    ],
    keyTakeaways: [
      'En Afrique de l’Ouest, préférer doublure coton/viscose pour le confort thermique.',
      'La couture anglaise commence toujours ENVERS contre ENVERS.',
      'Retirer les épingles loin du couteau de la surjeteuse !',
    ],
    exercise: {
      title: 'Essai de couture anglaise',
      duration: '15 min',
      materials: ['2 chutes de tissu léger', 'Fer à repasser'],
      steps: [
        'Assemblez envers contre envers à 0,5 cm et recoupez à 3 mm.',
        'Repassez bien la pliure.',
        'Retournez endroit contre endroit et piquez à 0,8 cm.',
      ],
      expectedResult: 'Couture plate et entièrement enfermée des deux côtés.',
    },
    homework: {
      title: 'Choisir la meilleure finition pour une robe en dentelle',
      prompt: 'Vous réalisez une robe en dentelle guipure doublée pour un mariage à Abidjan. Quelle doublure et quelles finitions choisissez-vous ?',
      deliverables: ['Choix de doublure', 'Type de finitions des coutures intérieures'],
      modelAnswer: 'Choisir une doublure voile de coton ou viscose fluide assortie au teint de la cliente (respirante malgré la chaleur). Assembler les côtés avec des coutures anglaises ou biais de finition fin ton sur ton afin qu’aucune couture ne gratte la peau et ne soit visible par transparence.',
      gradingCriteria: ['Choix respirant adapté au climat', 'Finition esthétique par transparence'],
    },
    quiz: [
      { id: 'cou8-q1', question: 'Par quelle face commence une couture anglaise ?', options: ['Endroit contre endroit', 'Envers contre envers', 'Sur la doublure seule', 'Avec un zigzag large'], correctIndex: 1, explanation: 'On enferme ensuite le bord brut en retournant endroit contre endroit.' },
      { id: 'cou8-q2', question: 'Quelle précaution vitale sur une surjeteuse ?', options: ['Laisser les épingles sous le couteau', 'Retirer absolument toutes les épingles avant le passage', 'Couper les fils à la main', 'Éteindre la lumière'], correctIndex: 1, explanation: 'Le couteau peut casser brutalement sur une épingle et projeter un éclat.' },
      { id: 'cou8-q3', question: 'Quelle doublure privilégier par temps chaud ?', options: ['Bâche plastique', 'Voile de coton ou viscose respirante', 'Polyester épais', 'Laine'], correctIndex: 1, explanation: 'Les fibres naturelles/cellulosiques évacuent mieux la chaleur et l’humidité.' },
    ],
  },
  {
    id: 'cou-ch9',
    number: 9,
    title: 'Tenues traditionnelles, wax et retouches rapides',
    duration: '2h30',
    summary:
      'Harmoniser les grands motifs wax, kita ou bazin, optimiser le placement sur pagne (6 yards) et proposer des retouches rapides à forte marge.',
    objectives: [
      'Centrer un motif fort (symétrie) sur le devant d’une robe ou tunique',
      'Repasser le bazin riche à l’envers pour préserver sa brillance',
      'Organiser une grille claire de retouches express (ourlets, zips, ajustements)',
    ],
    imageCaption: 'Gestion des motifs sur pagne 6 yards et atelier de retouches rentables.',
    diagramType: 'sewing-tools',
    diagramSpec: {
      layout: 'grid',
      heading: 'Maîtriser les tissus africains & les retouches',
      subtitle: 'Optimisation du métrage et satisfaction immédiate',
      nodes: [
        { label: 'Pagne wax (6 yards)', detail: 'Un pagne standard fait ~5,48 m × 1,15 m : idéal pour un ensemble complet + foulard si le placement est calculé avant découpe.', metric: '~5,48 m', tone: 'orange' },
        { label: 'Raccords & symétrie', detail: 'Plier le tissu en observant exactement le motif principal pour éviter qu’un dessin soit coupé au milieu du buste ou inversé.', metric: 'Axe central', tone: 'blue' },
        { label: 'Bazin & broderies', detail: 'Repasser sur l’envers avec une pattemouille humide pour ne pas lustrer ni brûler les fils brillants.', metric: 'Pattemouille', tone: 'amber' },
        { label: 'Retouches express', detail: 'Ourlets, fermetures éclair, reprise taille : peu de tissu, délai 24 h et trésorerie immédiate pour l’atelier.', metric: 'Cash rapide', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. L’art de découper un seul pagne pour deux pièces',
        body: 'Avant le moindre coup de ciseaux, tracez à la craie tailleur toutes vos pièces sur l’envers du pagne en plaçant les motifs les plus forts sur le corsage et le bas de la jupe.',
      },
      {
        title: '2. Ne jamais sous-estimer les retouches',
        body: 'Les retouches font entrer de nouveaux clients chaque semaine qui reviendront ensuite commander leurs tenues de cérémonie sur mesure.',
      },
    ],
    keyTakeaways: [
      'Prévoir systématiquement le sens des motifs avant de couper le wax.',
      'Toujours repasser le bazin et les perles avec une pattemouille.',
      'Les retouches génèrent un flux de trésorerie régulier toute l’année.',
    ],
    exercise: {
      title: 'Placement de patron sur coupon 3 yards',
      duration: '20 min',
      materials: ['Feuille quadrillée', 'Crayon'],
      steps: [
        'Dessinez un rectangle représentant un coupon de 2,74 m × 1,15 m.',
        'Placez schématiquement devant, dos, jupe et manches en respectant le droit-fil.',
        'Entourez la zone réservée aux chutes utiles (ceinture, bandeau, poche).',
      ],
      expectedResult: 'Plan d’économie limitant les chutes inutilisables sous 15 %.',
    },
    homework: {
      title: 'Fixer un tarif de retouches affiché en atelier',
      prompt: 'Créez un mini barème de 5 prestations de retouche courantes avec prix FCFA et délai annoncé.',
      deliverables: ['5 retouches + prix cohérents + délai'],
      modelAnswer: 'Exemple : Ourlet pantalon/robe simple : 1 500 FCFA (24 h) ; Remplacement fermeture éclair jean : 2 500 FCFA (24 h) ; Reprise taille pantalon/jupe : 2 000 FCFA (24–48 h) ; Pose de 4 boutons + boutonnières : 1 000 FCFA (immédiat) ; Changement doublure jupe : 4 000 FCFA (48 h).',
      gradingCriteria: ['Tarifs réalistes et lisibles', 'Délais clairs et tenables'],
    },
    quiz: [
      { id: 'cou9-q1', question: 'Quelle est la longueur approximative d’un pagne wax complet de 6 yards ?', options: ['1,2 m', '2,5 m', '5,48 m', '12 m'], correctIndex: 2, explanation: '1 yard = 0,9144 m, donc 6 yards ≈ 5,48 m.' },
      { id: 'cou9-q2', question: 'Comment repasser du bazin riche sans abîmer sa brillance ?', options: ['Fer très chaud directement sur l’endroit', 'Sur l’envers avec une pattemouille', 'Sans repasser', 'Au chalumeau'], correctIndex: 1, explanation: 'La pattemouille évite les marques de lustrage et brûlures.' },
      { id: 'cou9-q3', question: 'Quel avantage apportent les retouches à un atelier ?', options: ['Elles font perdre de l’argent', 'Elles assurent des revenus rapides et attirent de futurs clients sur mesure', 'Elles cassent les machines', 'Aucun avantage'], correctIndex: 1, explanation: 'Un client satisfait d’une retouche commande facilement ses tenues suivantes.' },
    ],
  },
  {
    id: 'cou-ch10',
    number: 10,
    title: 'Collection capsule, prise de commande et vente',
    duration: '2h30',
    summary:
      'Construire une petite collection cohérente (3 à 5 pièces), fixer un acompte obligatoire, photographier ses créations et vendre via WhatsApp Business.',
    objectives: [
      'Définir un calendrier de confection sans retard pour les fêtes et mariages',
      'Calculer son prix de vente sur mesure en incluant temps et amortissement machine',
      'Mettre en valeur ses tenues en lumière naturelle pour les réseaux',
    ],
    imageCaption: 'Du premier essayage à la livraison ponctuelle et la vente en ligne.',
    diagramType: 'sewing-assembly',
    diagramSpec: {
      layout: 'flow',
      heading: 'Parcours d’une commande sur mesure réussie',
      subtitle: 'Respecter les délais est la meilleure publicité d’un atelier de mode',
      nodes: [
        { label: 'Devis & acompte 50 %', detail: 'Confirmer modèle, tissu, date exacte de cérémonie et encaisser 50 % d’acompte avant tout achat ou découpe.', metric: '50 % acompte', tone: 'orange' },
        { label: 'Essayage intermédiaire', detail: 'Prévoir un premier essayage bâti 4 à 5 jours avant la livraison pour ajuster sans stress.', metric: 'J-4', tone: 'blue' },
        { label: 'Finitions & repassage', detail: 'Couper tous les fils, vérifier la fermeture, repasser et livrer sur cintre ou sac propre.', metric: 'Zéro défaut', tone: 'emerald' },
        { label: 'Photo & recommandation', detail: 'Demander l’accord de la cliente pour une photo en lumière naturelle et récolter son avis sur WhatsApp.', metric: 'Bouche-à-oreille', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais oublier le coût de son propre temps',
        body: 'Le prix d’une tenue = Coût fournitures (fil, zip, doublure, entoilage) + Main-d’œuvre (heures passées × tarif horaire) + Charges atelier + Marge bénéficiaire.',
      },
      {
        title: '2. Dire non aux délais impossibles',
        body: 'Mieux vaut refuser une commande pour le lendemain que de bâcler une tenue ou de décevoir une cliente fidèle le jour de son mariage.',
      },
    ],
    keyTakeaways: [
      'Toujours prendre 50 % d’acompte avant de commencer une commande.',
      'Photographier ses créations près d’une fenêtre (lumière naturelle, fond propre).',
      'Prévoir un planning mural avec dates limites d’essayage et livraison.',
    ],
    exercise: {
      title: 'Fixer le prix complet d’une robe wax de cérémonie',
      duration: '20 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Fournitures = 4 500 FCFA, temps total = 5 h (2 000 FCFA/h), charges atelier = 1 500 FCFA.',
      steps: [
        'Additionnez le coût de revient complet hors marge.',
        'Ajoutez une marge bénéficiaire de 25 % pour le développement de l’atelier.',
        'Déterminez le montant de l’acompte (50 %) à demander.',
      ],
      expectedResult: 'Coût = 16 000 FCFA · Prix conseillé = 20 000 FCFA · Acompte = 10 000 FCFA.',
    },
    homework: {
      title: 'Rédiger votre message de confirmation WhatsApp',
      prompt: 'Écrivez un message court et professionnel à envoyer dès qu’une cliente verse son acompte pour une tenue.',
      deliverables: ['Message clair avec date d’essayage, montant payé et solde'],
      modelAnswer: 'Bonjour [Prénom], merci pour votre confiance ! Votre commande [Modèle] est bien confirmée. Acompte reçu : [X] FCFA — Solde restant à la livraison : [Y] FCFA. Votre essayage est prévu le [Date] à [Heure], pour une livraison finale le [Date]. À très vite à l’atelier !',
      gradingCriteria: ['Clarté financière', 'Dates précises', 'Ton chaleureux et pro'],
    },
    quiz: [
      { id: 'cou10-q1', question: 'Pourquoi demander un acompte de 50 % à la commande ?', options: ['Par habitude', 'Pour couvrir les fournitures et éviter les désistements', 'Pour baisser le prix', 'Pour ne pas faire d’essayage'], correctIndex: 1, explanation: 'L’acompte sécurise l’engagement client et finance les achats.' },
      { id: 'cou10-q2', question: 'Quel moment est idéal pour photographier une tenue ?', options: ['Dans le noir avec flash', 'En plein jour près d’une fenêtre sur fond dégagé', 'Au sol froissée', 'Avec un filtre flou'], correctIndex: 1, explanation: 'La lumière naturelle révèle fidèlement les couleurs du tissu et la coupe.' },
      { id: 'cou10-q3', question: 'À quoi sert l’essayage intermédiaire ?', options: ['Faire patienter la cliente', 'Ajuster les courbes avant les finitions définitives', 'Réduire le nombre de fils', 'Couper le tissu'], correctIndex: 1, explanation: 'Corriger avant de doubler ou surfiler fait gagner beaucoup de temps.' },
    ],
  },
];

export const PASTRY_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'pat-ch5',
    number: 5,
    title: 'Boulangerie de base : pain, brioche et fermentation',
    duration: '2h45',
    summary:
      'Maîtriser le pétrissage, le pointage, le façonnage, l’apprêt et la cuisson à la vapeur des pains moelleux et brioches au beurre.',
    objectives: [
      'Contrôler l’activation de la levure sans la tuer (eau tiède < 35 °C)',
      'Réussir le test du voile de gluten lors du pétrissage',
      'Créer une croûte dorée et brillante grâce à la buée et à la dorure',
    ],
    imageUrl: PASTRY_IMAGE,
    imageCaption: 'Cycle complet de panification et viennoiserie briochée en atelier.',
    diagramType: 'pastry-lamination',
    diagramSpec: {
      layout: 'flow',
      heading: 'Les 4 temps essentiels de la fermentation',
      subtitle: 'Respecter les temps de repos garantit une mie légère et digeste',
      nodes: [
        { label: 'Pétrissage & réseau glutineux', detail: 'Mélanger farine, eau, levure puis sel (sans contact direct sel/levure) jusqu’à obtenir une pâte lisse qui se décolle.', metric: 'Test du voile', tone: 'orange' },
        { label: 'Pointage (1re pousse)', detail: 'Repos couvert entre 26 et 28 °C jusqu’au doublement de volume pour développer arômes et élasticité.', metric: '1 h – 1 h 30', tone: 'amber' },
        { label: 'Dégazage & façonnage', detail: 'Chasser délicatement l’excès de gaz, donner la forme finale sans déchirer la peau de pâte.', metric: 'Régulier', tone: 'blue' },
        { label: 'Apprêt & cuisson', detail: 'Deuxième pousse de 45–60 min, scarification / dorure à l’œuf, puis cuisson en four préchauffé.', metric: '180–220 °C', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Ennemi n°1 de la levure : le sel et la chaleur',
        body: 'Ne versez jamais le sel directement sur la levure boulangère, et n’utilisez jamais d’eau brûlante (> 40 °C) qui détruit immédiatement les ferments vivants.',
      },
      {
        title: '2. Adaptation au climat chaud et humide',
        body: 'En Côte d’Ivoire, la pâte lève vite ! Utilisez de l’eau fraîche (voire légèrement glacée) si vous pétrissez au robot pour maintenir la pâte autour de 24–26 °C en fin de pétrissage.',
      },
    ],
    keyTakeaways: [
      'Séparer le sel et la levure dans le bol au début.',
      'Le réseau de gluten doit passer le « test du voile » sans se déchirer.',
      'Ne pas trop pousser en apprêt au risque de voir la brioche s’affaisser au four.',
    ],
    exercise: {
      title: 'Pétrissage et façonnage d’une fournée briochée',
      duration: '30 min',
      materials: ['Farine T45', 'Levure', 'Beurre froid en dés', 'Œufs'],
      steps: [
        'Incorporez les œufs et la farine, pétrissez jusqu’au décollement de la cuve.',
        'Ajoutez le beurre froid petit à petit puis vérifiez l’élasticité.',
        'Notez la température ambiante et ajustez le temps de pousse.',
      ],
      expectedResult: 'Pâte brillante, souple, formant un film fin translucide lorsqu’on l’étire.',
    },
    homework: {
      title: 'Corriger un pain compact qui ne lève pas',
      prompt: 'Un élève obtient un pain dense et lourd comme un gâteau raté. Listez 3 causes possibles et la correction immédiate.',
      deliverables: ['3 causes précises', 'Mesure corrective'],
      modelAnswer: '1) Eau trop chaude qui a tué la levure (contrôler au doigt : tiède < 35 °C) ou levure périmée. 2) Contact direct sel/levure avant mélange. 3) Pétrissage insuffisant ou manque de pousse avant enfournement. Vérifier la vitalité de la levure dans un peu d’eau tiède sucrée (elle doit mousser en 10 min) avant de lancer la recette.',
      gradingCriteria: ['Identifie le rôle température/sel', 'Cite le pétrissage et la levure'],
    },
    quiz: [
      { id: 'pat5-q1', question: 'Pourquoi éviter le contact direct entre le sel et la levure ?', options: ['Ça colore la farine', 'Le sel freine ou détruit l’activité de la levure', 'Ça fond le beurre', 'Ça donne un goût sucré'], correctIndex: 1, explanation: 'On les place sur deux côtés opposés de la cuve.' },
      { id: 'pat5-q2', question: 'À quoi sert le test du voile ?', options: ['Vérifier la couleur du four', 'Vérifier que le réseau glutineux est bien développé', 'Peser le sucre', 'Mesurer la dorure'], correctIndex: 1, explanation: 'Un voile fin sans déchirure garantit une mie aérée.' },
      { id: 'pat5-q3', question: 'Que faire si la pièce est très chaude (> 30 °C) ?', options: ['Utiliser de l’eau bouillante', 'Utiliser de l’eau fraîche et surveiller la pousse plus courte', 'Ajouter 3 fois plus de levure', 'Couper le four'], correctIndex: 1, explanation: 'La chaleur accélère fortement la fermentation.' },
    ],
  },
  {
    id: 'pat-ch6',
    number: 6,
    title: 'Génoises, biscuits légers et entremets',
    duration: '2h30',
    summary:
      'Réussir une génoise aérienne sans levure chimique, maîtriser la cuisson du biscuit roulé et monter un entremet équilibré en textures.',
    objectives: [
      'Monter œufs + sucre jusqu’au ruban parfait',
      'Incorporer la farine tamisée à la maryse sans faire retomber la masse',
      'Imbiber légèrement au sirop pour une génoise moelleuse',
    ],
    imageCaption: 'Superposition équilibrée d’un entremet moderne (croquant, biscuit, crémeux, mousse).',
    diagramType: 'pastry-ingredients',
    diagramSpec: {
      layout: 'layers',
      heading: 'Architecture d’un entremet équilibré',
      subtitle: 'Alterner moelleux, croustillant et fondant en bouche',
      nodes: [
        { label: 'Glaçage ou décor léger', detail: 'Finition nette (glaçage miroir cacao, fruits frais ou crème lissée) qui protège aussi l’entremet du dessèchement.', metric: 'Finition', tone: 'orange' },
        { label: 'Mousse légère / Chantilly mascarpone', detail: 'Apporte fraîcheur et volume sans alourdir. Tenir au frais constant avant montage et transport.', metric: '+4 °C', tone: 'blue' },
        { label: 'Insert fruité / crémeux', detail: 'Note acidulée (mangue, fruit de la passion, fraise) qui casse le sucré et crée une coupe magnifique.', metric: 'Contraste', tone: 'emerald' },
        { label: 'Génoise & base croustillante', detail: 'Un biscuit imbibé au sirop léger posé sur un feuilleté praliné croquant pour la tenue au découpage.', metric: 'Texture', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. La règle des 30 g par œuf',
        body: 'La formule classique infaillible de la génoise : par œuf (≈50 g), comptez 30 g de sucre et 30 g de farine tamisée. Fouettez longtemps à vitesse moyenne jusqu’à ce que le mélange triple de volume.',
      },
      {
        title: '2. Ne jamais ouvrir le four durant les 20 premières minutes',
        body: 'Le choc d’air frais fait retomber immédiatement la génoise au centre. Testez la cuisson à la pointe du couteau uniquement quand la surface est dorée et élastique.',
      },
    ],
    keyTakeaways: [
      'Formule génoise facile : 1 œuf / 30 g sucre / 30 g farine.',
      'Tamiser la farine et l’incorporer délicatement du centre vers les bords.',
      'Laisser refroidir complètement avant de trancher ou garnir.',
    ],
    exercise: {
      title: 'Calcul de proportions pour un moule Ø 24 cm',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Vous devez préparer une génoise chocolat avec 6 œufs.',
      steps: [
        'Calculez le poids total de sucre nécessaire.',
        'Calculez farine + cacao (en remplaçant 25 g de farine par 25 g de cacao non sucré).',
        'Rédigez le sirop d’imbibage simple (eau + sucre + vanille).',
      ],
      expectedResult: '6 œufs · 180 g sucre · 155 g farine + 25 g cacao.',
    },
    homework: {
      title: 'Sauver une génoise trop sèche',
      prompt: 'Comment éviter qu’un gâteau d’anniversaire soit sec à la découpe sans détremper la base ?',
      deliverables: ['Technique d’imbibage', 'Dosage approximatif et astuce de conservation'],
      modelAnswer: 'Préparer un sirop léger (tant pour tant eau/sucre porté à ébullition puis refroidi et parfumé). Appliquer au pinceau de façon uniforme sur chaque disque refroidi (environ 10–15 % du poids du biscuit) puis filmer ou recouvrir rapidement de crème et conserver au réfrigérateur (+4 °C) jusqu’au service.',
      gradingCriteria: ['Explique le sirop refroidi', 'Évite le détrempage'],
    },
    quiz: [
      { id: 'pat6-q1', question: 'Selon la formule classique, pour 4 œufs combien faut-il de sucre ?', options: ['40 g', '120 g', '400 g', '80 g'], correctIndex: 1, explanation: '4 × 30 g = 120 g de sucre (et 120 g de farine).' },
      { id: 'pat6-q2', question: 'Comment incorporer la farine sans faire retomber les œufs montés ?', options: ['Au mixeur rapide', 'À la maryse en soulevant délicatement', 'Avec un fouet électrique à fond', 'En versant d’un coup'], correctIndex: 1, explanation: 'Des gestes lents préservent les bulles d’air incorporées.' },
      { id: 'pat6-q3', question: 'Pourquoi ne pas ouvrir le four trop tôt ?', options: ['Ça salit le moule', 'Le choc thermique fait retomber la génoise', 'Ça augmente la farine', 'Aucun effet'], correctIndex: 1, explanation: 'La structure encore liquide s’effondre à la baisse de température.' },
    ],
  },
  {
    id: 'pat-ch7',
    number: 7,
    title: 'Meringues, choux, éclairs et petits fours',
    duration: '2h30',
    summary:
      'Maîtriser le dessèchement de la pâte à choux, le pochage régulier des éclairs et les 3 types de meringue (française, suisse, italienne).',
    objectives: [
      'Préparer une panade sèche et doser l’œuf au « ruban cassant »',
      'Pocher régulièrement à la douille cannelée ou unie',
      'Choisir la meringue adaptée au climat humide',
    ],
    imageCaption: 'Comparaison des trois meringues et secrets de la pâte à choux.',
    diagramType: 'pastry-creams',
    diagramSpec: {
      layout: 'grid',
      heading: 'Réussir pâte à choux & meringues',
      subtitle: 'Maîtrise de l’humidité et des températures de cuisson',
      nodes: [
        { label: 'Dessécher la panade', detail: 'Remuer la pâte sur feu doux 1 à 2 min jusqu’à ce qu’une fine pellicule attache au fond de la casserole.', metric: '1–2 min feu', tone: 'orange' },
        { label: 'Dosage des œufs', detail: 'Incorporer hors du feu un par un : la pâte doit former un « V » lisse en retombant de la spatule.', metric: 'Test du V', tone: 'amber' },
        { label: 'Meringue suisse', detail: 'Chauffée au bain-marie à 55–60 °C avant d’être montée : beaucoup plus stable en climat humide.', metric: '55–60 °C', tone: 'blue' },
        { label: 'Cuisson choux / éclairs', detail: 'Enfourner sans ouvrir la porte et laisser sécher en fin de cuisson pour éviter que les choux ramollissent.', metric: '180 °C · 30 min', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi les éclairs retombent à la sortie du four ?',
        body: 'Si la croûte n’est pas suffisamment sèche ou si la porte du four est ouverte à mi-cuisson, la vapeur s’échappe trop vite et le chou s’aplatit. Prolongez la cuisson 5 minutes à chaleur douce si nécessaire.',
      },
      {
        title: '2. Des blancs d’œufs sans trace de gras',
        body: 'Une goutte de jaune ou de beurre dans le bol empêche les blancs de monter en neige ferme. Essuyez votre bol au vinaigre blanc ou au citron avant de démarrer.',
      },
    ],
    keyTakeaways: [
      'La pâte à choux doit toujours passer le « test du V ».',
      'La meringue suisse ou italienne tient mieux sous forte humidité.',
      'Aucun gras ni jaune d’œuf dans la cuve à blancs.',
    ],
    exercise: {
      title: 'Réglage du pochage régulier',
      duration: '20 min',
      materials: ['Poche à douille', 'Douille unie', 'Plaque sulfurisée'],
      steps: [
        'Tenez la poche verticalement (90°) pour des choux et inclinée (45°) pour des éclairs.',
        'Tracez des éclairs réguliers de 12 cm espacés de 3 cm.',
        'Passez un coup de fourchette humide pour éviter les fissures irrégulières.',
      ],
      expectedResult: 'Éclairs droits, espacés et de poids homogène.',
    },
    homework: {
      title: 'Dépanner des choux fendillés et plats',
      prompt: 'Vos choux sont restés plats et très humides à l’intérieur. Donnez 2 erreurs probables et les ajustements pour la fournée suivante.',
      deliverables: ['2 erreurs identifiées', 'Correction technique'],
      modelAnswer: '1) Panade insuffisamment desséchée ou excès d’œufs (pâte trop liquide qui ne tient pas au pochage). 2) Four ouvert trop tôt ou temps de cuisson trop court. Il faut bien dessécher sur le feu, ajouter le dernier œuf battu petit à petit en vérifiant le test du V et cuire jusqu’à coloration dorée franche sans ouvrir la porte.',
      gradingCriteria: ['Identifie panade/œufs', 'Identifie cuisson/porte four'],
    },
    quiz: [
      { id: 'pat7-q1', question: 'Quel test confirme la bonne consistance d’une pâte à choux ?', options: ['Le test du glaçon', 'Le test du V qui retombe lisse de la spatule', 'Le test du sel', 'Aucun test'], correctIndex: 1, explanation: 'Un ruban en forme de V garantit le bon équilibre humidité/œufs.' },
      { id: 'pat7-q2', question: 'Quelle substance empêche totalement les blancs de monter ?', options: ['Le sucre', 'Une trace de matière grasse (jaune, huile, beurre)', 'L’air', 'Le métal propre'], correctIndex: 1, explanation: 'Les lipides brisent la structure protéique qui retient l’air.' },
      { id: 'pat7-q3', question: 'Quel avantage offre la meringue suisse ?', options: ['Elle est plus liquide', 'Plus stable et pasteurisée en douceur à 55–60 °C', 'Elle ne contient pas de sucre', 'Elle se cuit au frigo'], correctIndex: 1, explanation: 'La chauffe dissout parfaitement le sucre et stabilise les blancs.' },
    ],
  },
  {
    id: 'pat-ch8',
    number: 8,
    title: 'Traiteur salé, buffets et conservation froide',
    duration: '2h30',
    summary:
      'Préparer des pièces salées rentables (mini-pizzas, quiches, chaussons, brochettes), organiser un buffet événementiel et maîtriser la chaîne du froid.',
    objectives: [
      'Calculer les quantités de pièces salées/sucrées par invité',
      'Respecter les températures de conservation chaude (> 63 °C) et froide (< 4 °C)',
      'Optimiser la mise en place la veille sans altérer le croustillant',
    ],
    imageCaption: 'Organisation d’un service traiteur salé sûr et rentable.',
    diagramType: 'pastry-hygiene',
    diagramSpec: {
      layout: 'steps',
      heading: 'Organisation d’une commande buffet 50 personnes',
      subtitle: 'La rigueur logistique permet de livrer chaud/frais sans stress',
      nodes: [
        { label: 'Quantités calibrées', detail: 'Compter 8 à 10 pièces salées et 3 à 4 mignardises sucrées par personne pour un cocktail dînatoire.', metric: '12–14 pcs/pers', tone: 'orange' },
        { label: 'Préparation J-1', detail: 'Pâtes, farces cuites et sauces refroidies rapidement puis stockées filmées à +4 °C séparées du cru.', metric: '+4 °C max', tone: 'blue' },
        { label: 'Cuisson & dressage Jour J', detail: 'Cuire les feuilletés juste avant le départ pour conserver le croustillant et étiqueter allergènes (arachide, gluten, lait).', metric: 'Croustillant', tone: 'emerald' },
        { label: 'Transport sécurisé', detail: 'Glacières isothermes pour produits frais/crèmes et caissons chauffants (> 63 °C) pour pièces chaudes.', metric: '<4 °C / >63 °C', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La zone de danger bactérien',
        body: 'Entre +10 °C et +63 °C, les bactéries se multiplient très rapidement en climat tropical. Ne laissez jamais des sauces mayonnaise, crèmes pâtissières ou viandes cuites à température ambiante plus de 2 heures.',
      },
      {
        title: '2. Varier les saveurs locales pour se démarquer',
        body: 'Intégrer des ingrédients locaux (poulet braisé émietté, banane plantain, bissap, gingembre, coco, mangue) valorise votre offre et réduit vos coûts d’approvisionnement.',
      },
    ],
    keyTakeaways: [
      'Conserver froid sous +4 °C et chaud au-dessus de +63 °C.',
      'Séparer absolument viandes crues et pâtisseries dans le réfrigérateur.',
      'Prévoir toujours 5 % de marge de sécurité sur les buffets.',
    ],
    exercise: {
      title: 'Plan de production d’un cocktail de 30 personnes',
      duration: '20 min',
      materials: ['Cahier', 'Calculatrice'],
      scenario: 'Un bureau commande un cocktail de 30 personnes avec 8 pièces salées et 3 sucrées par invité.',
      steps: [
        'Calculez le nombre total de pièces salées et sucrées (+5 % marge).',
        'Répartissez en 4 variétés salées et 2 sucrées.',
        'Indiquez quelles tâches se font la veille et lesquelles se font le jour même.',
      ],
      expectedResult: '252 salés et 95 sucrés environ, planning J-1 / Jour J réaliste.',
    },
    homework: {
      title: 'Sécuriser un transport de gâteau et mignardises en ville',
      prompt: 'Comment organisez-vous la livraison d’un layer cake à la crème et de 40 chaussons chauds lors d’un trajet de 45 min à Abidjan ?',
      deliverables: ['Conditionnement froid', 'Conditionnement chaud', 'Précautions véhicule'],
      modelAnswer: 'Le gâteau doit être bien raffermi au froid (+4 °C) 2 h avant départ, calé à plat au sol climatisé dans une boîte rigide (ou glacière rigide), jamais posé sur un siège incliné. Les chaussons sont placés dans des cartons alimentaires percés légèrement pour éviter la condensation dans un sac isotherme dédié. Vérifier la stabilité à chaque ralentisseur.',
      gradingCriteria: ['Sépare le chaud et le froid', 'Protège la tenue du gâteau', 'Évite la condensation'],
    },
    quiz: [
      { id: 'pat8-q1', question: 'Quelle est la plage critique de température pour la prolifération bactérienne ?', options: ['0 °C à 2 °C', '10 °C à 63 °C', '80 °C à 120 °C', '-18 °C à -5 °C'], correctIndex: 1, explanation: 'On sort les aliments de cette zone en les gardant soit très froids, soit très chauds.' },
      { id: 'pat8-q2', question: 'Combien de pièces salées prévoir environ par invité en cocktail dînatoire ?', options: ['1 pièce', '8 à 10 pièces', '40 pièces', 'Aucune'], correctIndex: 1, explanation: 'Complétées de 3 à 4 mignardises sucrées, cela offre un buffet généreux.' },
      { id: 'pat8-q3', question: 'Où placer un gâteau à la crème pendant la livraison en voiture ?', options: ['Sur le capot', 'Sur une surface parfaitement plane et climatisée', 'Sur un siège incliné', 'Au soleil'], correctIndex: 1, explanation: 'Le plancher côté passager assure stabilité et fraîcheur.' },
    ],
  },
  {
    id: 'pat-ch9',
    number: 9,
    title: 'Décoration, glaçages et esthétique événementielle',
    duration: '2h15',
    summary:
      'Maîtriser le lissage d’une crème au beurre/mascarpone, utiliser les couleurs avec sobriété et réaliser des décors chics (fruits frais, chocolat tempéré).',
    objectives: [
      'Appliquer la sous-couche « ramasse-miettes » (crumb coat) avant le lissage final',
      'Réaliser des copeaux ou feuilles simples en chocolat',
      'Harmoniser 2 à 3 couleurs maximum sur un gâteau de fête',
    ],
    imageCaption: 'Méthode professionnelle pour un gâteau lisse, net et stable à la chaleur.',
    diagramType: 'pastry-creams',
    diagramSpec: {
      layout: 'steps',
      heading: 'Réussir un lissage impeccable en 4 étapes',
      subtitle: 'La régularité du froid donne des angles parfaits',
      nodes: [
        { label: 'Crème adaptée au climat', detail: 'Utiliser chantilly mascarpone ferme ou crème au beurre légère à la meringue suisse pour tenir lors des événements.', metric: 'Bonne tenue', tone: 'orange' },
        { label: 'Sous-couche ramasse-miettes', detail: 'Appliquer une fine couche de crème pour piéger toutes les miettes puis passer 20 min au frais.', metric: '20 min froid', tone: 'blue' },
        { label: 'Lissage au racloir chauffé', detail: 'Égaliser au plateau tournant avec spatule coudée et racloir métallique droit légèrement tiédi.', metric: 'Angles nets', tone: 'emerald' },
        { label: 'Décor sobre & frais', detail: 'Privilégier fruits frais essuyés, fleurs comestibles non traitées ou touches dorées alimentaires.', metric: '2–3 tons', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. Attention aux fleurs non comestibles',
        body: 'Ne plantez jamais directement la tige d’une fleur de fleuriste (pesticides, sève toxique) dans un gâteau. Enveloppez-la proprement ou utilisez des fleurs comestibles certifiées.',
      },
      {
        title: '2. Des photos qui donnent envie de commander',
        body: 'L’aspect visuel représente 70 % de la décision d’achat sur Instagram et WhatsApp. Dégagez l’arrière-plan, shootez à hauteur des yeux du gâteau et montrez aussi une photo de la tranche coupée.',
      },
    ],
    keyTakeaways: [
      'La couche ramasse-miettes garantit un rendu zéro miette.',
      'Limiter sa palette à 2 ou 3 couleurs harmonieuses.',
      'Isoler toute tige décorative du contact alimentaire direct.',
    ],
    exercise: {
      title: 'Croquis de décoration d’un gâteau d’anniversaire',
      duration: '15 min',
      materials: ['Cahier', 'Crayons'],
      steps: [
        'Choisissez 2 couleurs dominantes + 1 accent métallique ou naturel.',
        'Placez le point focal (fruits, écriture ou macaron) en haut à droite.',
        'Vérifiez que la décoration reste facile à transporter.',
      ],
      expectedResult: 'Plan esthétique clair validable avec le client avant production.',
    },
    homework: {
      title: 'Gérer une commande de gâteau fragile en saison chaude',
      prompt: 'Un client souhaite une chantilly fraîche pure pour un mariage en extérieur à midi. Quels risques lui expliquez-vous et quelle alternative proposez-vous ?',
      deliverables: ['Risque chaleur', 'Alternative stable et savoureuse'],
      modelAnswer: 'La chantilly classique à la crème liquide seule retombe et fond très rapidement au-dessus de 25 °C en extérieur. Il faut recommander une chantilly mascarpone bien serrée (plus stable et légère) ou une crème au beurre à la meringue suisse aromatisée légèrement, et convenir d’une sortie du réfrigérateur juste avant la découpe.',
      gradingCriteria: ['Identifie le risque de fonte', 'Propose une alternative réaliste et goûteuse'],
    },
    quiz: [
      { id: 'pat9-q1', question: 'À quoi sert la couche ramasse-miettes ?', options: ['Donner plus de sucre', 'Fixer les miettes avant la couche finale parfaitement lisse', 'Économiser le chocolat', 'Chauffer le gâteau'], correctIndex: 1, explanation: 'Un passage au froid après cette couche fige les miettes.' },
      { id: 'pat9-q2', question: 'Pourquoi isoler les tiges de fleurs sur un gâteau ?', options: ['Pour décorer', 'Pour éviter toute contamination chimique ou toxique des aliments', 'Pour que le gâteau soit plus lourd', 'Aucun besoin'], correctIndex: 1, explanation: 'Seules les fleurs comestibles non traitées peuvent toucher directement la crème.' },
      { id: 'pat9-q3', question: 'Quelle crème résiste le mieux à une réception chaude ?', options: ['Lait battu seul', 'Crème mascarpone ferme ou crème au beurre meringue suisse', 'Eau sucrée', 'Mousse non réfrigérée'], correctIndex: 1, explanation: 'Ces crèmes conservent leur structure bien plus longtemps.' },
    ],
  },
  {
    id: 'pat-ch10',
    number: 10,
    title: 'Emballage alimentaire, prix de vente et fidélisation',
    duration: '2h00',
    summary:
      'Calculer le coût de revient exact avec emballage et énergie, fixer un tarif rentable et développer un carnet de commandes récurrentes (entreprises, fêtes, brunchs).',
    objectives: [
      'Appliquer le coefficient multiplicateur adapté à la pâtisserie artisanale',
      'Choisir des boîtes alimentaires propres, rigides et identifiées à votre marque',
      'Mettre en place un système simple d’acompte et de relance clients',
    ],
    imageCaption: 'Maîtrise des coûts et développement commercial d’un atelier de pâtisserie.',
    diagramType: 'pastry-hygiene',
    diagramSpec: {
      layout: 'grid',
      heading: 'Décomposition du prix d’un gâteau rentable',
      subtitle: 'Ne vendez jamais en devinant : chaque gramme et chaque minute comptent',
      nodes: [
        { label: 'Matières premières', detail: 'Additionner farine, beurre, œufs, sucre, fruits, crème et chocolat au prix réel du marché local.', metric: 'Coût base', tone: 'orange' },
        { label: 'Emballage & énergie', detail: 'Inclure carton, semelle rigide, ruban, étiquette, gaz/électricité et eau de lavage.', metric: 'Souvent oublié', tone: 'amber' },
        { label: 'Temps de travail', detail: 'Votre savoir-faire a un prix : comptez pesée, cuisson, montage, décoration et vaisselle.', metric: 'Main-d’œuvre', tone: 'blue' },
        { label: 'Marge & croissance', detail: 'Un coefficient de 2,5 à 3 sur les matières couvre généralement charges et bénéfice net.', metric: '×2,5 à ×3', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La règle de l’acompte 50 %',
        body: 'En pâtisserie sur mesure, les achats périssables se font avant la livraison. Exiger 50 % d’acompte confirme la commande et évite les annulations de dernière minute.',
      },
      {
        title: '2. Fidéliser les entreprises et les familles',
        body: 'Créez des offres récurrentes simples : plateaux petit-déjeuner du vendredi pour bureaux, coffrets goûter du week-end et cartes anniversaire.',
      },
    ],
    keyTakeaways: [
      'Toujours intégrer emballage et gaz/électricité dans le prix de vente.',
      'Demander 50 % d’acompte à la commande.',
      'Une étiquette propre avec votre numéro WhatsApp génère de nouveaux clients gratuits.',
    ],
    exercise: {
      title: 'Calcul du prix d’une commande de 12 cupcakes',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Ingrédients = 2 800 FCFA, boîte + caissettes = 700 FCFA, énergie = 500 FCFA.',
      steps: [
        'Calculez le coût matériel complet de la boîte.',
        'Appliquez un multiplicateur de 2,5 pour couvrir main-d’œuvre et marge.',
        'Fixez un prix psychologique lisible pour la boîte de 12.',
      ],
      expectedResult: 'Coût = 4 000 FCFA · Prix de vente recommandé = 10 000 FCFA (soit ~830 FCFA/unité).',
    },
    homework: {
      title: 'Imaginer une offre d’abonnement petit-déjeuner entreprise',
      prompt: 'Proposez en 5 lignes une offre simple chaque vendredi matin pour une PME locale (menu, prix par personne et modalité de commande).',
      deliverables: ['Contenu clair', 'Prix FCFA', 'Condition de commande'],
      modelAnswer: 'Formule « Vendredi Gourmand » (dès 10 personnes) : 2 mini-viennoiseries ou brioches + 1 chausson salé + 1 jus naturel frais (bissap/gingembre) à 2 500 FCFA / personne, livrés à 8 h 30 dans un coffret collectif soigné. Commande confirmée le mercredi soir avec acompte Wave de 50 %.',
      gradingCriteria: ['Offre adaptée aux bureaux', 'Prix cohérent', 'Délai et acompte clairs'],
    },
    quiz: [
      { id: 'pat10-q1', question: 'Quel élément est le plus souvent oublié dans le calcul du prix ?', options: ['Le poids du sucre', 'Emballage, énergie (gaz/électricité) et temps de travail', 'Le nom du client', 'La date'], correctIndex: 1, explanation: 'Ces coûts invisibles grignotent rapidement la marge réelle.' },
      { id: 'pat10-q2', question: 'Quelle bonne pratique affiche directement vos coordonnées sur les commandes ?', options: ['Une boîte vierge', 'Une étiquette propre avec marque et numéro WhatsApp', 'Ne rien donner', 'Un papier sale'], correctIndex: 1, explanation: 'Chaque invité qui goûte votre gâteau devient un client potentiel.' },
      { id: 'pat10-q3', question: 'Pourquoi exiger un acompte sur commande périssable ?', options: ['Pour retarder la livraison', 'Pour couvrir les achats et éviter les annulations de dernière minute', 'Pour cuire plus vite', 'Pour ajouter du sucre'], correctIndex: 1, explanation: 'Les gâteaux personnalisés ne peuvent pas être revendus facilement.' },
    ],
  },
];

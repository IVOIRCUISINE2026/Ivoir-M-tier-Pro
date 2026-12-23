import { Chapter } from '../types/curriculum';
import { ELECTRICITY_IMAGE } from './tradesPart1';

export const ELECTRICITY_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'ele-ch5',
    number: 5,
    title: 'Sections de câbles, gaines ICTA et pose encastrée',
    duration: '2h30',
    summary:
      'Dimensionner chaque conducteur (1,5 mm², 2,5 mm², 4 mm², 6 mm²), respecter le taux de remplissage des gaines ICTA et soigner les saignées murales.',
    objectives: [
      'Associer chaque calibre de disjoncteur à la section de câble réglementaire',
      'Calculer le taux de remplissage maximal d’une gaine (règle du tiers)',
      'Réaliser des saignées conformes sans affaiblir un mur porteur',
    ],
    imageUrl: ELECTRICITY_IMAGE,
    imageCaption: 'Câblage normalisé par sections et distribution sous gaines ICTA.',
    diagramType: 'elec-panel',
    diagramSpec: {
      layout: 'grid',
      heading: 'Tableau de correspondance Section / Disjoncteur',
      subtitle: 'Cliquez sur une ligne pour vérifier l’usage domestique exact',
      nodes: [
        { label: 'Éclairage · 1,5 mm²', detail: 'Jusqu’à 8 points lumineux par circuit. Protégé par disjoncteur 10 A (ou 16 A max selon norme). Couleur neutre bleu, phase rouge/marron.', metric: '10–16 A max', tone: 'blue' },
        { label: 'Prises standard · 2,5 mm²', detail: 'Jusqu’à 8 à 12 socles de prises par circuit domestique. Protégé par disjoncteur 16 A ou 20 A.', metric: '16–20 A max', tone: 'orange' },
        { label: 'Climatiseur / Four · 2,5 à 4 mm²', detail: 'Circuit spécialisé individuel depuis le tableau pour éviter les échauffements lors du démarrage du compresseur.', metric: 'Dédié 20–25 A', tone: 'amber' },
        { label: 'Cuisinière / Ligne principale · 6 à 10 mm²', detail: 'Alimentation de forte puissance ou liaison compteur-tableau. Protégé par disjoncteur 32 A (6 mm²) ou adapté au disjoncteur abonné.', metric: '32 A+', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La règle du tiers dans les gaines ICTA',
        body: 'Les fils ne doivent jamais être tassés dans une gaine : au moins 2/3 de la section intérieure doit rester libre pour permettre la dissipation de chaleur et faciliter le tirage futur d’un câble.',
      },
      {
        title: '2. Interdiction de mélanger courant fort et faible',
        body: 'Séparez toujours les gaines électriques 220 V des gaines TV, fibre optique et réseau Ethernet afin d’éviter parasites et risques d’électrocution.',
      },
    ],
    keyTakeaways: [
      'Jamais un disjoncteur 20 A sur un câble 1,5 mm² en pratique sécuritaire courante (privilégier 10–16 A).',
      'Laisser les fils coulisser librement dans les gaines ICTA.',
      'Reboucher proprement les saignées après test de continuité.',
    ],
    exercise: {
      title: 'Affecter section et disjoncteur à 4 circuits',
      duration: '15 min',
      materials: ['Cahier', 'Tableau normatif'],
      steps: [
        'Attribuez la bonne section et le bon calibre à : 6 ampoules LED, 6 prises salon, 1 split 1,5 CV, 1 plaque électrique 32 A.',
        'Indiquez les 3 couleurs réglementaires utilisées.',
        'Précisez le diamètre minimal conseillé pour la gaine ICTA (16, 20 ou 25 mm).',
      ],
      expectedResult: 'Sélection sans erreur de section, protection et couleur.',
    },
    homework: {
      title: 'Détecter un risque d’incendie sur un ancien câblage',
      prompt: 'Vous visitez un appartement où le disjoncteur d’un circuit de prises câblé en 1,5 mm² est un 32 A. Expliquez le danger exact au propriétaire.',
      deliverables: ['Risque thermique expliqué simplement', 'Action corrective immédiate'],
      modelAnswer: 'Le fil en 1,5 mm² ne supporte pas plus de 16 A en sécurité. Avec un disjoncteur 32 A, le fil peut surchauffer jusqu’à fondre son isolant et provoquer un incendie dans le mur bien avant que le disjoncteur ne déclenche. Il faut immédiatement remplacer le disjoncteur par un 10 A (ou repasser le circuit prises en 2,5 mm² avec un disjoncteur 16–20 A).',
      gradingCriteria: ['Explique le déclenchement trop tardif', 'Donne les deux corrections sûres'],
    },
    quiz: [
      { id: 'ele5-q1', question: 'Quelle section de fil cuivre utilise-t-on pour un circuit de prises standard ?', options: ['0,5 mm²', '1,5 mm²', '2,5 mm²', '16 mm²'], correctIndex: 2, explanation: 'Le 2,5 mm² supporte les appareils courants sous protection 16–20 A.' },
      { id: 'ele5-q2', question: 'Que signifie la règle du tiers pour une gaine ICTA ?', options: ['Remplir à 100 %', 'Les conducteurs ne doivent pas occuper plus d’un tiers du volume', 'Utiliser 3 gaines', 'Couper au tiers'], correctIndex: 1, explanation: 'Cet espace libre facilite le refroidissement et les tirages futurs.' },
      { id: 'ele5-q3', question: 'Quelle couleur identifie obligatoirement le conducteur de terre ?', options: ['Rouge', 'Noir', 'Vert/Jaune', 'Bleu'], correctIndex: 2, explanation: 'Le bicolore vert/jaune est exclusivement réservé à la terre.' },
    ],
  },
  {
    id: 'ele-ch6',
    number: 6,
    title: 'Télérupteur, minuterie et commande multi-points',
    duration: '2h30',
    summary:
      'Remplacer un montage va-et-vient limité à 2 points par un télérupteur ou une minuterie dans un couloir, escalier ou grand salon.',
    objectives: [
      'Différencier un interrupteur va-et-vient d’un bouton-poussoir',
      'Câbler la bobine A1/A2 et le contact puissance 1/2 d’un télérupteur',
      'Régler la temporisation d’une minuterie d’escalier',
    ],
    imageCaption: 'Commande d’éclairage depuis 3 points ou plus via télérupteur modulaire.',
    diagramType: 'elec-circuits',
    diagramSpec: {
      layout: 'flow',
      heading: 'Principe de câblage d’un télérupteur (3+ boutons)',
      subtitle: 'Chaque pression brève sur un poussoir inverse l’état des lampes',
      nodes: [
        { label: 'Disjoncteur 10 A', detail: 'Protège la ligne commande (boutons-poussoirs) et la ligne puissance (lampes) en aval du différentiel 30 mA.', metric: '10 A', tone: 'orange' },
        { label: 'Boutons-poussoirs', detail: 'Montés en parallèle sur la phase : chaque impulsion envoie une brève commande à la borne A1 de la bobine.', metric: 'En parallèle', tone: 'blue' },
        { label: 'Bobine A1 / A2', detail: 'Reçoit la phase commutée sur A1 et le neutre permanent sur A2 pour actionner le contact interne du télérupteur.', metric: 'A1 / A2', tone: 'amber' },
        { label: 'Lampes (contact 1 / 2)', detail: 'Le contact ferme la phase vers les luminaires ; tous les retours neutre rejoignent directement le neutre du disjoncteur.', metric: '1 → 2', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi choisir un télérupteur plutôt qu’un permutateur ?',
        body: 'Dès qu’il faut commander un éclairage depuis 3, 4 ou 6 endroits (long couloir, villa duplex, cage d’escalier), le télérupteur est plus simple à câbler, plus évolutif et beaucoup plus facile à dépanner.',
      },
      {
        title: '2. Minuterie d’escalier : confort et économie',
        body: 'Une minuterie fonctionne comme un télérupteur mais coupe automatiquement la lumière après 1 à 7 minutes, évitant les oublis d’éclairage toute la nuit dans les parties communes d’un immeuble.',
      },
    ],
    keyTakeaways: [
      'Les boutons-poussoirs reviennent seuls en position repos et se branchent en parallèle.',
      'Séparer mentalement le circuit de commande (A1/A2) et le circuit de puissance (lampes).',
      'Le télérupteur évite de tirer des dizaines de navettes dans les murs.',
    ],
    exercise: {
      title: 'Schéma unifilaire d’un couloir à 4 commandes',
      duration: '20 min',
      materials: ['Cahier', 'Crayon bleu / rouge / noir'],
      steps: [
        'Dessinez le disjoncteur 10 A et le télérupteur (bornes A1, A2, 1, 2).',
        'Tracez 4 boutons-poussoirs en parallèle reliés à A1.',
        'Tracez les 3 ampoules LED en parallèle reliées à la borne 2 et au neutre bleu.',
      ],
      expectedResult: 'Schéma clair et sans confusion entre neutre permanent et retour lampe.',
    },
    homework: {
      title: 'Diagnostiquer un télérupteur qui bourdonne',
      prompt: 'Un bouton-poussoir bloqué maintient en permanence la bobine du télérupteur sous tension. Que risque-t-il de se passer et comment localiser le bouton défectueux ?',
      deliverables: ['Risque pour la bobine', 'Méthode de test rapide'],
      modelAnswer: 'La bobine d’un télérupteur n’est pas conçue pour rester alimentée en continu : elle chauffe, bourdonne fort puis grille définitivement. Pour trouver le bouton bloqué, coupez le courant, débranchez le fil de commande A1 et testez chaque poussoir (ou inspectez mécaniquement lequel reste enfoncé ou coince) avant de remplacer le poussoir défectueux.',
      gradingCriteria: ['Identifie la surchauffe bobine', 'Décrit la méthode de recherche par isolement'],
    },
    quiz: [
      { id: 'ele6-q1', question: 'Quel appareillage utilise-t-on avec un télérupteur ?', options: ['Des interrupteurs simples', 'Des boutons-poussoirs', 'Des prises 32 A', 'Des disjoncteurs différentiels'], correctIndex: 1, explanation: 'Un poussoir délivre une impulsion brève qui inverse le télérupteur.' },
      { id: 'ele6-q2', question: 'Quelle est la différence principale entre télérupteur et minuterie ?', options: ['Le prix seul', 'La minuterie coupe automatiquement la lumière après une durée réglée', 'La minuterie marche en DC', 'Aucune différence'], correctIndex: 1, explanation: 'La minuterie économise l’électricité dans les couloirs et escaliers.' },
      { id: 'ele6-q3', question: 'Comment sont câblés les boutons-poussoirs d’un télérupteur ?', options: ['En série', 'En parallèle', 'Sur la terre', 'En court-circuit'], correctIndex: 1, explanation: 'En parallèle, appuyer sur n’importe quel bouton alimente la bobine A1.' },
    ],
  },
  {
    id: 'ele-ch7',
    number: 7,
    title: 'Disjoncteurs différentiels 30 mA et sécurité humide',
    duration: '2h30',
    summary:
      'Comprendre le rôle vital du différentiel 30 mA (types AC, A et F), répartir les rangées d’un tableau et protéger salle de bain et cuisine.',
    objectives: [
      'Distinguer un disjoncteur magnétothermique (surcharge/court-circuit) d’un différentiel (fuite à la terre)',
      'Choisir le type A pour plaque de cuisson, lave-linge et chargeurs',
      'Respecter les volumes de sécurité dans une salle de bain',
    ],
    imageCaption: 'Protection des personnes contre l’électrocution par interrupteur différentiel 30 mA.',
    diagramType: 'elec-earthing',
    diagramSpec: {
      layout: 'compare',
      heading: 'Magnétothermique vs Interrupteur Différentiel 30 mA',
      subtitle: 'Les deux protections sont complémentaires et obligatoires',
      nodes: [
        { label: 'Disjoncteur magnétothermique', detail: 'Protège les CÂBLES et appareils contre les surcharges lentes (thermique) et les courts-circuits francs (magnétique).', metric: '10 A – 32 A', tone: 'orange' },
        { label: 'Interrupteur différentiel 30 mA', detail: 'Protège les PERSONNES : compare le courant qui entre (phase) et celui qui sort (neutre). S’il manque 30 mA (fuite), il coupe en < 40 ms !', metric: '30 mA · <40 ms', tone: 'emerald' },
        { label: 'Type AC', detail: 'Usage général : éclairage, prises courantes, ventilateurs et appareils résistifs simples.', metric: 'Courant AC', tone: 'blue' },
        { label: 'Type A', detail: 'Détecte en plus les courants de fuite continus pulsés : indispensable pour machine à laver, plaque de cuisson et onduleurs.', metric: 'Électronique', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. Tester le bouton « T » chaque mois',
        body: 'Le bouton Test « T » simule une petite fuite électrique pour vérifier mécaniquement que le ressort déclenche encore. Montrez toujours ce geste simple au client lors de la remise des clés.',
      },
      {
        title: '2. Pourquoi ne jamais relier le neutre à la terre ?',
        body: 'Relier neutre et terre en aval d’un différentiel provoque un déclenchement immédiat et permanent. De plus, en cas de rupture de neutre, toutes les carcasses métalliques deviennent mortelles.',
      },
    ],
    keyTakeaways: [
      'Un différentiel 30 mA ne fonctionne pleinement qu’associé à une vraie prise de terre.',
      'Le type A est obligatoire pour lave-linge et plaques de cuisson.',
      'En salle de bain, aucune prise classique près de la douche ou baignoire.',
    ],
    exercise: {
      title: 'Composition d’une rangée de tableau sécurisée',
      duration: '15 min',
      materials: ['Schéma de tableau vierge'],
      steps: [
        'Placez un interrupteur différentiel 40 A / 30 mA type A en tête de rangée.',
        'Raccordez en aval 1 circuit lave-linge (20 A), 1 cuisinière (32 A) et 2 circuits prises/éclairage.',
        'Vérifiez que la somme cohérente ne surcharge pas le différentiel.',
      ],
      expectedResult: 'Rangée équilibrée conforme aux règles de sécurité des personnes.',
    },
    homework: {
      title: 'Résoudre un différentiel 30 mA qui saute',
      prompt: 'Un différentiel 30 mA déclenche dès qu’on branche le réfrigérateur. Décrivez la procédure méthodique pour confirmer que la panne vient du frigo et non du tableau.',
      deliverables: ['Étapes d’isolement', 'Conclusion et action recommandée'],
      modelAnswer: 'Débrancher le frigo et réarmer le différentiel : s’il tient, tester un autre appareil sur la même prise pour innocenter la ligne murale. Rebrancher le frigo seul : s’il resaute aussitôt, il y a un défaut d’isolement interne (compresseur ou résistance dégivrage à la terre). Ne jamais shunter la terre ni retirer le différentiel ; faire réparer ou remplacer l’appareil.',
      gradingCriteria: ['Teste par élimination', 'Interdit formellement de supprimer la protection'],
    },
    quiz: [
      { id: 'ele7-q1', question: 'Que protège principalement un interrupteur différentiel 30 mA ?', options: ['Le compteur CIE', 'Les personnes contre l’électrocution par fuite de courant', 'Les ampoules LED', 'Les murs en béton'], correctIndex: 1, explanation: 'Il détecte la moindre différence phase/neutre due à une fuite vers la terre ou un corps humain.' },
      { id: 'ele7-q2', question: 'Quel type de différentiel privilégier pour une machine à laver ?', options: ['Type Z', 'Type A', 'Aucun différentiel', 'Fusible plomb'], correctIndex: 1, explanation: 'Le type A détecte les défauts à composante continue issus de l’électronique.' },
      { id: 'ele7-q3', question: 'À quoi sert le bouton « T » sur le différentiel ?', options: ['Augmenter la tension', 'Tester le déclenchement mécanique de la protection', 'Allumer la cuisine', 'Mesurer le tarif'], correctIndex: 1, explanation: 'Il faut le presser périodiquement pour vérifier le bon état du dispositif.' },
    ],
  },
  {
    id: 'ele-ch8',
    number: 8,
    title: 'Raccordement climatiseurs split, chauffe-eau et moteurs',
    duration: '2h30',
    summary:
      'Dimensionner les circuits spécialisés pour charges inductives et thermiques fortes (splits, chauffe-eau électrique, surpresseurs d’eau) avec protection adaptée.',
    objectives: [
      'Calculer le courant nominal d’un climatiseur split (1 CV, 1,5 CV, 2 CV)',
      'Choisir entre courbe C et courbe D pour les moteurs à fort appel de courant',
      'Assurer la liaison équipotentielle sur les chauffe-eau métalliques',
    ],
    imageCaption: 'Alimentation dédiée des équipements de forte puissance domestique.',
    diagramType: 'elec-earthing',
    diagramSpec: {
      layout: 'grid',
      heading: 'Circuits spécialisés de forte puissance',
      subtitle: 'Chaque appareil puissant possède son propre disjoncteur au tableau',
      nodes: [
        { label: 'Split 1 CV (~9 000 BTU)', detail: 'Puissance électrique absorbée ≈ 750–900 W. Prévoir ligne dédiée 2,5 mm² + disjoncteur 16 A courbe C + terre.', metric: '16 A · 2,5 mm²', tone: 'blue' },
        { label: 'Split 1,5 à 2 CV', detail: 'Puissance ≈ 1 100–1 800 W avec fort pic de démarrage compresseur. Prévoir 2,5 à 4 mm² + 20 A dédié.', metric: '20 A · 2,5–4 mm²', tone: 'orange' },
        { label: 'Chauffe-eau électrique', detail: 'Résistance 1 500 à 2 400 W fonctionnant en milieu humide : ligne dédiée 2,5 mm² + disjoncteur 16–20 A + différentiel 30 mA.', metric: 'Milieu humide', tone: 'amber' },
        { label: 'Surpresseur / Pompe', detail: 'Charge inductive : vérifier le bon serrage des bornes et prévoir un interrupteur différentiel pour éviter tout choc via les tuyaux.', metric: 'Courbe C/D', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi le disjoncteur d’un climatiseur chauffe-t-il ?',
        body: 'Sur un appareil qui tire 8 à 12 A plusieurs heures d’affilée, une borne mal serrée ou une multiprise bon marché fond rapidement. Utilisez toujours une prise dédiée 20 A ou un raccordement direct en boîtier étanche.',
      },
      {
        title: '2. Ne jamais confondre CV frigorifique et Watts',
        body: 'Un climatiseur « 1,5 CV » ne consomme pas nécessairement exactement 1 100 W en continu : référez-vous toujours à la plaque signalétique (I max et P max) avant de choisir le câble et le disjoncteur.',
      },
    ],
    keyTakeaways: [
      'Un climatiseur ou chauffe-eau = un circuit individuel dédié depuis le tableau.',
      'Toujours lire la plaque signalétique du fabricant (intensité max A).',
      'Resserrer les bornes avec soin pour éliminer tout point chaud.',
    ],
    exercise: {
      title: 'Calcul de puissance d’un local équipé de 3 splits',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Un bureau possède 2 splits 1,5 CV (1 200 W chacun) et 1 split 2 CV (1 800 W) en 220 V.',
      steps: [
        'Calculez le courant nominal total (I = P / 220) en fonctionnement simultané.',
        'Vérifiez si un abonnement monophasé 20 A suffit.',
        'Proposez la répartition des disjoncteurs divisionnaires.',
      ],
      expectedResult: 'P = 4 200 W → I ≈ 19,1 A (très proche de 20 A : conseiller 25–30 A avec marge).',
    },
    homework: {
      title: 'Corriger un raccordement dangereux de climatiseur',
      prompt: 'Un locataire a branché un split 1,5 CV sur une multiprise partagée avec un téléviseur et un micro-ondes. Expliquez les conséquences et la mise en conformité.',
      deliverables: ['3 risques concrets', 'Solution propre depuis le tableau'],
      modelAnswer: 'Risques : surintensité sur le câble fin de la multiprise, fonte de la prise murale, risque d’incendie et déclenchements intempestifs. Mise en conformité : tirer une ligne directe 2,5 mm² depuis un disjoncteur dédié 20 A protégé par le 30 mA jusqu’à un boîtier/interrupteur bipolaire près du climatiseur avec terre connectée.',
      gradingCriteria: ['Identifie le risque thermique multiprise', 'Propose un circuit dédié normalisé'],
    },
    quiz: [
      { id: 'ele8-q1', question: 'Peut-on brancher deux climatiseurs sur une même multiprise ordinaire ?', options: ['Oui sans souci', 'Non, risque grave d’échauffement et d’incendie', 'Seulement la nuit', 'Avec du scotch'], correctIndex: 1, explanation: 'Chaque appareil de forte puissance requiert une ligne dédiée adaptée.' },
      { id: 'ele8-q2', question: 'Quel document indique le courant exact d’un appareil ?', options: ['La couleur du carton', 'La plaque signalétique fixée sur l’appareil', 'La taille de la pièce', 'Le prix en magasin'], correctIndex: 1, explanation: 'La plaque précise tension, puissance et intensité maximale.' },
      { id: 'ele8-q3', question: 'Pourquoi serrer fermement chaque borne de circuit puissant ?', options: ['Pour abîmer la vis', 'Pour éviter les faux contacts et points chauds', 'Pour augmenter la facture', 'Pour réduire la terre'], correctIndex: 1, explanation: 'Une résistance de contact crée une surchauffe proportionnelle à I².' },
    ],
  },
  {
    id: 'ele-ch9',
    number: 9,
    title: 'Parafoudres, équilibre de phases (triphasé) et surtensions',
    duration: '2h30',
    summary:
      'Protéger les habitations et ateliers contre la foudre en saison des pluies, comprendre le triphasé 380/400 V et équilibrer les phases.',
    objectives: [
      'Installer un parafoudre Type 2 avec sa règle de câblage court (< 50 cm)',
      'Comprendre la différence entre tension simple (230 V) et composée (400 V)',
      'Équilibrer les circuits sur les 3 phases L1, L2 et L3',
    ],
    imageCaption: 'Protection contre les surtensions atmosphériques et équilibrage triphasé.',
    diagramType: 'elec-panel',
    diagramSpec: {
      layout: 'layers',
      heading: 'Protection foudre & équilibrage triphasé',
      subtitle: 'Essentiel pour protéger climatiseurs, téléviseurs et serveurs en Côte d’Ivoire',
      nodes: [
        { label: 'Parafoudre Type 2', detail: 'Déclenche en microsecondes pour écouler vers la terre les pics de tension causés par la foudre ou les reprises réseau CIE.', metric: 'Type 2 · ≤ 50 cm', tone: 'orange' },
        { label: 'Liaison courte vers la terre', detail: 'La longueur cumulée des fils du parafoudre (phase + neutre + terre) doit rester inférieure à 50 cm pour être efficace.', metric: 'Règle 50 cm', tone: 'emerald' },
        { label: 'Tension simple vs composée', detail: 'Entre phase et neutre : ~220–230 V. Entre deux phases (L1–L2) : ~380–400 V ! Erreur mortelle pour les appareils 220 V.', metric: '230 V / 400 V', tone: 'blue' },
        { label: 'Équilibrage L1 / L2 / L3', detail: 'Répartir les gros appareils (splits, éclairage, prises) également sur les 3 phases pour éviter le déclenchement sur une seule phase surchargée.', metric: '3 phases égales', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La règle d’or des 50 cm sur le parafoudre',
        body: 'Si vous faites de longues boucles esthétiques sur les fils d’un parafoudre, son impédance grimpe lors d’un choc foudre et il laisse passer la surtension vers vos appareils. Gardez les conducteurs courts et droits.',
      },
      {
        title: '2. Vérifier le voyant vert/rouge du parafoudre',
        body: 'Après un gros orage, une cartouche parafoudre qui a absorbé une surtension passe au rouge : il faut remplacer la cartouche débrochable pour restaurer la protection.',
      },
    ],
    keyTakeaways: [
      'Parafoudre efficace = bonne terre + fils courts (< 50 cm).',
      'Vérifier la tension au multimètre avant de raccorder une installation triphasée.',
      'Équilibrer L1, L2 et L3 évite les coupures générales inutiles.',
    ],
    exercise: {
      title: 'Équilibrer 6 circuits sur un tableau triphasé',
      duration: '15 min',
      materials: ['Cahier', 'Calculatrice'],
      scenario: 'Un local possède : 3 splits de 1 800 W, 1 four de 2 000 W, 1 frigo 300 W et 1 éclairage 200 W.',
      steps: [
        'Répartissez les 6 circuits sur L1, L2 et L3 pour obtenir des puissances très proches.',
        'Additionnez la charge totale sur chaque phase.',
        'Vérifiez le risque de déséquilibre.',
      ],
      expectedResult: 'L1 = 2 000 W · L2 = 2 100 W · L3 = 2 000 W (répartition quasi parfaite).',
    },
    homework: {
      title: 'Expliquer pourquoi un neutre coupé grille les appareils en triphasé',
      prompt: 'Un commerce a perdu 4 téléviseurs et 2 congélateurs après la rupture du fil de neutre général en triphasé. Expliquez simplement pourquoi.',
      deliverables: ['Explication de la surtension entre phases', 'Prévention possible'],
      modelAnswer: 'En triphasé déséquilibré, si le neutre se coupe, les appareils branchés sur deux phases différentes se retrouvent en série sous 400 V au lieu de 230 V. Les appareils les moins puissants (TV, chargeurs, box) reçoivent alors jusqu’à 300–350 V et grillent immédiatement. Un relais de protection surtension/sous-tension en tête de tableau évite ce désastre.',
      gradingCriteria: ['Mentionne la montée au-delà de 230 V', 'Cite le relais de protection tension'],
    },
    quiz: [
      { id: 'ele9-q1', question: 'Quelle est la longueur maximale cumulée conseillée pour câbler un parafoudre ?', options: ['5 mètres', '50 cm', '12 mètres', 'Sans limite'], correctIndex: 1, explanation: 'La règle des 50 cm minimise la tension résiduelle en cas d’impact foudre.' },
      { id: 'ele9-q2', question: 'Que signifie un voyant rouge sur une cartouche parafoudre ?', options: ['Tout va bien', 'La cartouche est usée et doit être remplacée', 'Tension trop basse', 'Économie d’énergie'], correctIndex: 1, explanation: 'La cartouche s’est sacrifiée pour protéger les appareils.' },
      { id: 'ele9-q3', question: 'Quelle tension mesure-t-on entre deux phases d’un réseau 230/400 V ?', options: ['110 V', '230 V', '400 V', '12 V'], correctIndex: 2, explanation: 'La tension composée vaut √3 × 230 ≈ 400 V.' },
    ],
  },
  {
    id: 'ele-ch10',
    number: 10,
    title: 'Schéma unifilaire, repérage et devis de chantier',
    duration: '2h15',
    summary:
      'Établir un schéma clair de tableau, étiqueter durablement chaque disjoncteur, chiffrer un chantier électrique complet et respecter les délais.',
    objectives: [
      'Étiqueter chaque disjoncteur avec la pièce exacte desservie',
      'Calculer un devis en métrant les câbles, gaines, boîtiers et appareillages',
      'Vérifier la conformité finale avec un dossier client simple',
    ],
    imageCaption: 'Livraison professionnelle d’un tableau électrique étiqueté et chiffré.',
    diagramType: 'elec-testing',
    diagramSpec: {
      layout: 'steps',
      heading: 'Dossier de livraison d’un chantier bâtiment',
      subtitle: 'Un travail propre se reconnaît à la clarté du tableau électrique',
      nodes: [
        { label: 'Métré sur plan', detail: 'Compter précisément points lumineux, prises simples/doubles, boîtes de dérivation et longueurs de gaines (+10 % marge).', metric: '+10 % marge', tone: 'blue' },
        { label: 'Câblage propre au tableau', detail: 'Couper les fils à la bonne longueur, utiliser peignes horizontaux et serrer au couple sans cuivre apparent.', metric: 'Zéro fil nu', tone: 'orange' },
        { label: 'Étiquetage clair', detail: 'Coller une légende lisible sous chaque disjoncteur (« Cuisine prises », « Salon clim », « Chambre 1 lumière »).', metric: '100 % repéré', tone: 'emerald' },
        { label: 'Tests finaux & PV', detail: 'Contrôler terre, continuité, polarité des prises, test bouton T des 30 mA et remise de la fiche au propriétaire.', metric: 'Réception', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais oublier les consommables invisibles',
        body: 'Bornes de connexion rapides (Wago), chevilles, colliers, ruban isolant, boîtes d’encastrement, plâtre/ciment de rebouchage et peignes de tableau représentent parfois 15 % du coût matériel.',
      },
      {
        title: '2. Des devis clairs évitent les conflits',
        body: 'Précisez toujours si le devis comprend uniquement la main-d’œuvre ou « fourniture et pose », ainsi que les marques de disjoncteurs prévues (Schneider, Legrand, Hager ou équivalent certifié).',
      },
    ],
    keyTakeaways: [
      'Un tableau non étiqueté fait perdre un temps précieux lors de chaque dépannage.',
      'Prévoir +10 % sur les longueurs estimées de câbles et gaines.',
      'Toujours tester le bouton « T » des différentiels avant de quitter le chantier.',
    ],
    exercise: {
      title: 'Quantitatif d’un studio neuf',
      duration: '20 min',
      materials: ['Cahier', 'Calculatrice'],
      scenario: 'Un studio comprend : séjour (2 lampes, 4 prises), chambre (1 lampe, 3 prises), cuisine (1 lampe, 3 prises), SDB (1 lampe).',
      steps: [
        'Listez le nombre de disjoncteurs divisionnaires nécessaires.',
        'Prévoyez 1 différentiel 40 A / 30 mA type A et 1 coffret 12 modules (avec réserve).',
        'Rédigez les étiquettes exactes de chaque module.',
      ],
      expectedResult: 'Tableau équilibré avec 20 % d’emplacements libres de réserve.',
    },
    homework: {
      title: 'Rédiger les conditions d’un devis électrique clair',
      prompt: 'Rédigez 4 clauses courtes protégeant l’électricien et le client dans un devis de câblage d’une villa.',
      deliverables: ['4 clauses claires (matériel, acompte, modifications, garantie)'],
      modelAnswer: '1) Matériel certifié conforme précisé par marque et gamme (tout changement fait l’objet d’un avenant). 2) Paiement : 50 % à la commande, 30 % après tirage des câbles et pose du tableau, 20 % à la mise en service validée. 3) Tout point lumineux ou prise supplémentaire demandé en cours de chantier est facturé en option. 4) Garantie main-d’œuvre de 12 mois hors modification par un tiers.',
      gradingCriteria: ['Clarté juridique simple', 'Équilibre client/artisan'],
    },
    quiz: [
      { id: 'ele10-q1', question: 'Pourquoi laisser 20 % d’emplacements libres dans un coffret électrique ?', options: ['Pour mettre des outils', 'Pour permettre les ajouts futurs (clim, solaire, prise) sans changer le tableau', 'Par obligation esthétique', 'Pour aérer les fils'], correctIndex: 1, explanation: 'La réserve anticipe les besoins futurs du logement.' },
      { id: 'ele10-q2', question: 'Quel accessoire remplace avantageusement les dominos mal serrés ?', options: ['Du ruban adhésif seul', 'Des bornes de connexion rapides à levier ou ressort certifiées', 'Des clous', 'De la ficelle'], correctIndex: 1, explanation: 'Les bornes certifiées assurent une pression constante et sécurisée.' },
      { id: 'ele10-q3', question: 'Que faut-il mentionner sur les étiquettes du tableau ?', options: ['Le nom du peintre', 'La pièce et l’usage exact de chaque circuit', 'L’heure de pose', 'La couleur des rideaux'], correctIndex: 1, explanation: 'Cela permet de couper immédiatement le bon circuit en urgence.' },
    ],
  },
];

export const HAIR_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'coi-ch5',
    number: 5,
    title: 'Coupe femme, dégradés et maîtrise de la tondeuse',
    duration: '2h30',
    summary:
      'Maîtriser les angles de coupe aux ciseaux, réaliser un dégradé propre (fade) à la tondeuse et équilibrer la symétrie selon la morphologie du visage.',
    objectives: [
      'Comprendre les 3 angles de projection (0°, 45°, 90°)',
      'Créer des transitions douces entre sabots sans démarcation dure',
      'Respecter l’implantation naturelle de la nuque et des contours',
    ],
    imageCaption: 'Progression technique des sabots pour un dégradé fondu sans ligne.',
    diagramType: 'hair-sectioning',
    diagramSpec: {
      layout: 'flow',
      heading: 'Réaliser un dégradé (fade) net et harmonieux',
      subtitle: 'Cliquez sur chaque étape pour effacer proprement les démarcations',
      nodes: [
        { label: 'Préparation & ligne guide', detail: 'Cheveux propres et secs. Tracer une ligne horizontale équilibrée autour de la tête (miroir frontal + latéral).', metric: 'Symétrie', tone: 'zinc' },
        { label: 'Zone haute (sabot 2 / 3)', detail: 'Dégager le volume supérieur avant d’affiner les côtés pour maîtriser la forme globale du crâne.', metric: 'Volume', tone: 'blue' },
        { label: 'Effacement par demi-sabots', detail: 'Travailler levier ouvert / mi-ouvert / fermé avec un mouvement de poignet en « C » (flick) pour fondre la ligne.', metric: 'Mouvement C', tone: 'orange' },
        { label: 'Contours & finition', detail: 'Travailler les tempes et la nuque sans remonter trop haut, puis nettoyer au blaireau et désinfecter la tondeuse.', metric: 'Net & frais', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Adapter la coupe à la forme du visage',
        body: 'Visage rond : créer un peu de hauteur au sommet et garder des côtés nets. Visage allongé : éviter trop de hauteur et conserver de la douceur sur les côtés. Toujours valider la longueur souhaitée devant le miroir avant le premier coup de ciseaux.',
      },
      {
        title: '2. Entretien des lames de tondeuse',
        body: 'Une lame non huilée chauffe vite, tire les cheveux et irrite la peau. Brossez, désinfectez et appliquez 2 gouttes d’huile entre chaque série de coupes.',
      },
    ],
    keyTakeaways: [
      'Regarder régulièrement dans le miroir pour vérifier la symétrie à distance.',
      'Travailler en mouvement courbe vers l’extérieur (« en C ») pour fondre un dégradé.',
      'Huiler et désinfecter les lames entre chaque client.',
    ],
    exercise: {
      title: 'Plan de transition sur dégradé bas',
      duration: '15 min',
      materials: ['Cahier', 'Fiche morphologie'],
      steps: [
        'Notez l’ordre exact des hauteurs de sabot (du plus grand au plus court ou inversement).',
        'Expliquez à quoi sert le levier latéral de la tondeuse.',
        'Listez 3 vérifications de symétrie face au miroir avant la sortie client.',
      ],
      expectedResult: 'Méthode structurée garantissant un fondu progressif.',
    },
    homework: {
      title: 'Rattraper une ligne trop marquée sur un dégradé',
      prompt: 'Comment effacer une barre nette créée par erreur au sabot n°1 sans raser toute la tête ?',
      deliverables: ['Réglage levier et sabot intermédiaire', 'Geste technique'],
      modelAnswer: 'Utiliser le sabot immédiatement inférieur (0,5) levier ouvert en attaquant uniquement sur la ligne avec les angles de la lame (corner blending) et un geste très léger en « C ». Refermer progressivement le levier vers le bas si besoin sans jamais dépasser la zone supérieure.',
      gradingCriteria: ['Cite l’usage du levier intermédiaire', 'Explique le travail léger aux coins de lame'],
    },
    quiz: [
      { id: 'coi5-q1', question: 'À quoi sert le mouvement de poignet en « C » avec la tondeuse ?', options: ['Raser plus fort', 'Fondre progressivement les longueurs sans laisser de ligne dure', 'Couper les oreilles', 'Éteindre la tondeuse'], correctIndex: 1, explanation: 'Sortir légèrement la lame en courbe adoucit naturellement la transition.' },
      { id: 'coi5-q2', question: 'Pourquoi vérifier la coupe dans le miroir ?', options: ['Pour se reposer', 'Pour repérer avec recul les asymétries gauche/droite', 'Pour chauffer les ciseaux', 'Aucun intérêt'], correctIndex: 1, explanation: 'Le recul visuel révèle immédiatement une ligne décalée.' },
      { id: 'coi5-q3', question: 'Que faire si une lame de tondeuse devient chaude et tire les cheveux ?', options: ['Appuyer plus fort', 'La nettoyer, désinfecter, huiler et la laisser refroidir', 'La mouiller sous le robinet', 'La frapper'], correctIndex: 1, explanation: 'La friction manque de lubrification et peut brûler la peau.' },
    ],
  },
  {
    id: 'coi-ch6',
    number: 6,
    title: 'Tresses africaines, vanilles, locs et protection',
    duration: '2h45',
    summary:
      'Exécuter des coiffures protectrices durables sans traction excessive, préparer le cheveu en amont et prévenir l’alopécie de traction sur les tempes.',
    objectives: [
      'Préparer les cheveux texturés (lavage, soin hydratant, démêlage doux aux pointes)',
      'Maîtriser la tension modérée sur les bords (baby hairs et tempes)',
      'Conseiller un entretien nocturne (foulard satin) et une durée maximale de pose',
    ],
    imageCaption: 'Bonnes pratiques des coiffures protectrices respectueuses du cuir chevelu.',
    diagramType: 'hair-sectioning',
    diagramSpec: {
      layout: 'steps',
      heading: 'Protocole d’une tresse protectrice saine',
      subtitle: 'Une belle coiffure ne doit jamais arracher la racine ni faire mal',
      nodes: [
        { label: 'Hydratation préalable', detail: 'Shampoing doux, masque nourrissant et crème hydratante avant tressage pour éviter la casse au retrait.', metric: 'Cheveu préparé', tone: 'blue' },
        { label: 'Sections propres & égales', detail: 'Utiliser un peigne à queue et de petites noisettes de gel non alcoolisé pour un tracé net et régulier.', metric: 'Sections nettes', tone: 'orange' },
        { label: 'Tension respectueuse', detail: 'Ne jamais serrer excessivement les tempes ni les petits cheveux fins : prévient l’alopécie de traction irréversible.', metric: 'Zéro douleur', tone: 'emerald' },
        { label: 'Conseils de retrait', detail: 'Recommander de garder 4 à 6 semaines max, hydrater 2×/semaine et dormir avec bonnet/taie en satin.', metric: '4–6 sem. max', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. Prévenir l’alopécie de traction',
        body: 'Les tresses trop serrées tirent constamment sur les follicules pileux des tempes (ligne frontale). Si une cliente dit que « ça tire trop et donne mal à la tête », détendez immédiatement la tresse.',
      },
      {
        title: '2. Rincer les mèches synthétiques alcalines',
        body: 'Certaines mèches synthétiques sont recouvertes d’un enduit alcalin qui provoque démangeaisons et pellicules. Les tremper 15 min dans eau + vinaigre de cidre puis sécher avant pose améliore grandement le confort.',
      },
    ],
    keyTakeaways: [
      'Ne jamais serrer la racine au point de faire mal ou d’irriter les tempes.',
      'Recommander le bonnet en satin pour conserver la brillance et éviter les frisottis.',
      'Ne pas dépasser 4 à 6 semaines avec des rajouts synthétiques.',
    ],
    exercise: {
      title: 'Préparation complète avant pose de knotless braids',
      duration: '15 min',
      materials: ['Peigne à queue', 'Pinces', 'Vaporisateur'],
      steps: [
        'Décrivez les 3 étapes de soin avant de commencer le tressage.',
        'Tracez la répartition des rangées pour éviter le poids excessif à l’avant.',
        'Écrivez 3 conseils d’entretien que la cliente appliquera à la maison.',
      ],
      expectedResult: 'Guide client clair pour des coiffures durables et sans casse.',
    },
    homework: {
      title: 'Conseiller une cliente aux tempes dégarnies',
      prompt: 'Une cliente ayant perdu des cheveux au niveau des tempes à cause de tresses serrées demande des box braids fines très lourdes. Quelle solution esthétique et protectrice lui proposez-vous ?',
      deliverables: ['Mise en garde bienveillante', 'Coiffure alternative légère'],
      modelAnswer: 'Expliquer avec tact que des tresses fines et lourdes aggraveraient la chute définitive sur les follicules fragilisés. Proposer de laisser reposer la bordure frontale (massage doux huile légère/soin stimulant) et opter pour une coiffure sans tension : twists/vanilles légères de taille moyenne, ou foulard/turban élégant le temps de la repousse.',
      gradingCriteria: ['Protège la ligne frontale', 'Propose une alternative flatteuse'],
    },
    quiz: [
      { id: 'coi6-q1', question: 'Quel est le principal danger des tresses excessivement serrées sur les bords ?', options: ['Les cheveux poussent 3 fois plus vite', 'L’alopécie de traction (chute définitive au niveau des tempes)', 'La brillance', 'Aucun danger'], correctIndex: 1, explanation: 'La tension répétée détruit progressivement les follicules frontaux.' },
      { id: 'coi6-q2', question: 'Pourquoi recommander un bonnet ou une taie en satin la nuit ?', options: ['Pour mouiller les cheveux', 'Pour limiter les frottements, la casse et garder l’hydratation', 'Pour teindre les mèches', 'Pour serrer plus'], correctIndex: 1, explanation: 'Le coton absorbe l’humidité et crée des frisottis.' },
      { id: 'coi6-q3', question: 'Quelle durée maximale est conseillée pour des rajouts tressés ?', options: ['6 mois', '4 à 6 semaines', '1 jour', '1 an'], correctIndex: 1, explanation: 'Au-delà, les nœuds, résidus et tractions abîment fortement le cheveu naturel.' },
    ],
  },
  {
    id: 'coi-ch7',
    number: 7,
    title: 'Soins profonds des cheveux texturés, porosité et lissage',
    duration: '2h15',
    summary:
      'Identifier la porosité capillaire, alterner soins hydratants et protéinés, et appliquer la protection thermique avant tout brushing ou plaque.',
    objectives: [
      'Réaliser le diagnostic d’élasticité et de porosité d’une mèche',
      'Équilibrer hydratation (eau/humectants) et protéines (kératine)',
      'Régler la température du fer à lisser selon la fragilité du cheveu',
    ],
    imageCaption: 'Équilibre hydratation-protéines et protection thermique du cheveu.',
    diagramType: 'hair-care',
    diagramSpec: {
      layout: 'compare',
      heading: 'Diagnostic rapide : Hydratation vs Protéines',
      subtitle: 'Chaque cheveu texturé a des besoins différents selon son état',
      nodes: [
        { label: 'Besoin d’hydratation', detail: 'Cheveu sec, rêche, terne et cassant sans élasticité. Traiter avec masque hydratant (aloe, glycérine, eau) + chaleur douce (casque vapeur) puis sceller à l’huile légère.', metric: 'Humidité', tone: 'blue' },
        { label: 'Besoin de protéines', detail: 'Cheveu mou, élastique qui s’étire sans revenir (suite à décoloration/défrisage). Apporter kératine, protéines de riz ou de soie.', metric: 'Structure', tone: 'orange' },
        { label: 'Protection thermique', detail: 'Appliquer systématiquement un soin thermo-protecteur avant sèche-cheveux ou lisseur et limiter le nombre de passages.', metric: '170–200 °C max', tone: 'amber' },
        { label: 'Scellage léger', detail: 'Une huile végétale (jojoba, avocat, karité fluide) enferme l’hydratation sans étouffer le cuir chevelu.', metric: 'Pointes', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. L’eau est le seul véritable hydratant',
        body: 'Mettre du beurre épais ou de la pommade sur un cheveu déjà sec ne l’hydrate pas : cela crée simplement une barrière grasse. Apportez toujours eau ou masque hydratant en premier, puis scellez légèrement.',
      },
      {
        title: '2. Ne jamais passer le fer sur cheveux humides',
        body: 'Si un fer à lisser « fume » et grésille sur un cheveu humide, l’eau contenue dans la fibre bout et fait éclater la cuticule. Séchez à 100 % avant tout lissage.',
      },
    ],
    keyTakeaways: [
      'Toujours hydrater avant de sceller avec une huile ou un beurre léger.',
      'Appliquer un thermo-protecteur sur cheveux 100 % secs avant plaque.',
      'Couper régulièrement les pointes fourchues qui remontent le long de la fibre.',
    ],
    exercise: {
      title: 'Établir une routine mensuelle sur mesure',
      duration: '15 min',
      materials: ['Fiche diagnostic'],
      steps: [
        'Déterminez si une mèche cassante manque d’eau ou de protéines.',
        'Planifiez 4 soins hebdomadaires (3 hydratants, 1 protéiné).',
        'Précisez la température maximale conseillée avant un brushing.',
      ],
      expectedResult: 'Routine simple et efficace à remettre à la cliente.',
    },
    homework: {
      title: 'Expliquer pourquoi les pointes cassent malgré l’huile',
      prompt: 'Une cliente applique quotidiennement du beurre pur sur ses longueurs mais ses pointes restent sèches et cassantes. Que lui expliquez-vous ?',
      deliverables: ['Erreur identifiée', 'Routine corrigée en 3 étapes'],
      modelAnswer: 'Le beurre seul scelle mais n’apporte pas d’eau : appliqué sur cheveux secs, il empêche même l’humidité de rentrer (accumulation / build-up). Il faut d’abord faire un shampoing clarifiant doux pour retirer l’excès de gras, appliquer un masque hydratant à base d’eau sous chaleur douce, puis vaporiser un peu d’eau/soin sans rinçage avant de sceller très légèrement les pointes.',
      gradingCriteria: ['Distingue hydratation et nutrition/scellage', 'Propose le lavage préalable'],
    },
    quiz: [
      { id: 'coi7-q1', question: 'Que doit-on vérifier avant de passer un fer à lisser ?', options: ['Que les cheveux dégoulinent d’eau', 'Que les cheveux sont 100 % secs et protégés par un thermo-protecteur', 'Qu’ils sont pleins de sable', 'Aucun besoin'], correctIndex: 1, explanation: 'L’eau piégée sous la plaque brûle la fibre de l’intérieur.' },
      { id: 'coi7-q2', question: 'Quel est l’élément hydratant de base du cheveu ?', options: ['L’eau', 'La cire', 'Le vernis', 'La poudre'], correctIndex: 0, explanation: 'Les huiles et beurres servent surtout à retenir l’hydratation apportée.' },
      { id: 'coi7-q3', question: 'Que révèle un cheveu élastique et mou après décoloration ?', options: ['Trop d’eau', 'Un besoin de soin protéiné reconstructeur', 'Une allergie', 'Une coupe parfaite'], correctIndex: 1, explanation: 'Les protéines renforcent temporairement la structure fragilisée.' },
    ],
  },
  {
    id: 'coi-ch8',
    number: 8,
    title: 'Maquillage beauté et mise en valeur des peaux noires/métisses',
    duration: '2h30',
    summary:
      'Préparer la peau, identifier le sous-ton (chaud, neutre, froid), unifier le teint sans effet masque et réaliser un maquillage jour/soirée durable.',
    objectives: [
      'Distinguer la carnation (claire, moyenne, foncée) du sous-ton (doré, rouge, neutre)',
      'Fixer le teint durablement face à la chaleur et la transpiration',
      'Désinfecter pinceaux, éponges et palettes entre chaque cliente',
    ],
    imageCaption: 'Étapes d’un teint lumineux et longue tenue sous climat chaud.',
    diagramType: 'hair-care',
    diagramSpec: {
      layout: 'steps',
      heading: 'Teint parfait et longue tenue (climat tropical)',
      subtitle: 'La préparation de peau assure 60 % du résultat final',
      nodes: [
        { label: 'Nettoyage & base matifiante', detail: 'Hydrater légèrement sans corps gras excessif puis appliquer une base floutante/matifiante sur la zone T.', metric: 'Peau prête', tone: 'blue' },
        { label: 'Sous-ton & correction', detail: 'Tester le fond de teint sur la mâchoire à la lumière du jour (ni trop gris, ni trop orangé) et corriger les zones sombres avec finesse.', metric: 'Mâchoire', tone: 'orange' },
        { label: 'Poudre fixante ciblée', detail: 'Poudrer légèrement le contour des yeux, le front et les ailes du nez avec une houppette propre pour bloquer la brillance.', metric: 'Anti-brillance', tone: 'amber' },
        { label: 'Brume fixatrice & regard', detail: 'Structurer les sourcils naturellement, poser un accent yeux OU lèvres, puis sceller l’ensemble au spray fixateur.', metric: 'Tenue 12 h', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Éviter l’effet grisâtre ou « masque »',
        body: 'Sur peaux foncées, une poudre trop claire ou contenant trop de silice blanche donne un effet cendré sur les photos au flash. Choisissez des poudres translucides adaptées ou légèrement teintées (dorée/banane/cacao).',
      },
      {
        title: '2. Hygiène irréprochable du kit maquillage',
        body: 'Ne plongez jamais le même applicateur de mascara ou de gloss sur deux clientes différentes : utilisez des goupillons et pinceaux jetables pour prévenir toute conjonctivite ou herpès.',
      },
    ],
    keyTakeaways: [
      'Toujours tester le fond de teint sur la ligne de la mâchoire à la lumière naturelle.',
      'Utiliser des applicateurs jetables pour mascara et lèvres.',
      'Préférer un maquillage léger et lumineux plutôt que trop chargé en couches épaisses.',
    ],
    exercise: {
      title: 'Préparation de la trousse hygiène maquillage',
      duration: '15 min',
      materials: ['Liste matériel'],
      steps: [
        'Séparez les produits applicables directement de ceux qui exigent une spatule ou brosse jetable.',
        'Indiquez comment nettoyer et sécher les pinceaux après une journée.',
        'Définissez un duo yeux/lèvres élégant pour une mariée civile.',
      ],
      expectedResult: 'Protocole maquillage professionnel et hygiénique.',
    },
    homework: {
      title: 'Éviter un maquillage qui brille au bout d’une heure',
      prompt: 'Une cliente à la peau mixte se marie en extérieur à 11 h. Listez 3 techniques concrètes pour garder son teint frais et mat sans effet cartonné.',
      deliverables: ['3 astuces tenue chaleur', 'Accessoire retouche à laisser à la mariée'],
      modelAnswer: '1) Utiliser un primer matifiant ciblé uniquement sur la zone T avant un fond de teint longue tenue fluide (couches fines). 2) Fixer avec poudre fine au pressage + brume fixatrice entre les étapes. 3) Laisser à la mariée des papiers matifiants (qui absorbent le sébum sans déplacer la poudre) et un rouge à lèvres mat pour retouches.',
      gradingCriteria: ['Cible la zone T et couches fines', 'Mentionne les papiers matifiants'],
    },
    quiz: [
      { id: 'coi8-q1', question: 'Où doit-on tester la teinte d’un fond de teint ?', options: ['Sur la paume de main', 'Sur la ligne de la mâchoire à la lumière du jour', 'Sur le coude', 'Dans le noir'], correctIndex: 1, explanation: 'Cela assure la continuité naturelle entre le visage et le cou.' },
      { id: 'coi8-q2', question: 'Comment éviter de transmettre une infection avec le mascara ?', options: ['Le souffler', 'Utiliser un goupillon jetable neuf par cliente', 'Le rincer à l’eau froide', 'Rien faire'], correctIndex: 1, explanation: 'La zone oculaire est extrêmement sensible aux contaminations croisées.' },
      { id: 'coi8-q3', question: 'Quel accessoire retire la brillance sans abîmer le maquillage ?', options: ['Serviette mouillée', 'Papier matifiant tamponné doucement', 'Savon', 'Huile'], correctIndex: 1, explanation: 'Il absorbe le sébum en surface sans déplacer les pigments.' },
    ],
  },
  {
    id: 'coi-ch9',
    number: 9,
    title: 'Esthétique avancée : épilation douce et massage bien-être',
    duration: '2h15',
    summary:
      'Maîtriser les règles de température de cire, le sens d’arrachage, le soin post-épilation apaisant et les manœuvres relaxantes du cuir chevelu/mains.',
    objectives: [
      'Contrôler la température de la cire sur soi avant tout contact client',
      'Appliquer dans le sens de pousse et retirer dans le sens inverse en tendant la peau',
      'Connaître les contre-indications simples (varices, plaies, brûlures)',
    ],
    imageCaption: 'Hygiène et confort lors des prestations d’épilation et de modelage.',
    diagramType: 'hair-salon',
    diagramSpec: {
      layout: 'flow',
      heading: 'Protocole d’épilation propre et sans irritation',
      subtitle: 'Ne jamais réutiliser une spatule déjà touchée sur la peau (zéro double trempage)',
      nodes: [
        { label: 'Désinfection & talc', detail: 'Nettoyer la zone puis appliquer un léger voile de talc qui absorbe l’humidité pour une meilleure adhérence de la cire.', metric: 'Peau sèche', tone: 'blue' },
        { label: 'Test température cire', detail: 'Tester sur votre poignet interne : la cire doit être tiède et souple, jamais brûlante. Spatule neuve à chaque plongée.', metric: 'Zéro brûlure', tone: 'orange' },
        { label: 'Tendre & retirer net', detail: 'Appliquer dans le sens du poil, tendre fermement la peau et retirer d’un geste sec parallèle à la peau (pas vers le haut).', metric: 'Parallèle', tone: 'amber' },
        { label: 'Apaisement post-soin', detail: 'Appliquer un gel aloe vera ou lotion calmante sans alcool et déconseiller soleil/parfum pendant 24 h.', metric: '24 h douceur', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La règle stricte du « zéro double trempage »',
        body: 'Plonger une spatule usagée dans le pot de cire contamine tout le bac de manière durable. Utilisez une spatule en bois jetable neuve pour chaque prise de cire.',
      },
      {
        title: '2. Le modelage cuir chevelu : un plus fidélisant',
        body: 'Trois minutes de massage doux du cuir chevelu pendant le temps de pause du masque capillaire transforment une simple visite en vrai moment de détente et justifient votre niveau de prestation.',
      },
    ],
    keyTakeaways: [
      'Toujours tester la cire sur son poignet avant l’application.',
      'Tirer parallèlement à la peau pour éviter les hématomes.',
      'Recommander d’éviter soleil, gommage fort et parfum pendant 24 h.',
    ],
    exercise: {
      title: 'Check-list hygiène cabine esthétique',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Listez les éléments jetables à changer entre chaque cliente.',
        'Notez 3 contre-indications qui obligent à reporter l’épilation.',
        'Décrivez les 3 conseils post-épilation remis oralement.',
      ],
      expectedResult: 'Standard d’hygiène sécurisant pour le salon.',
    },
    homework: {
      title: 'Prendre en charge une peau très sensible après épilation',
      prompt: 'Une cliente présente des rougeurs marquées sur les bras après épilation. Comment l’apaiser immédiatement et éviter les poils incarnés ?',
      deliverables: ['Soin calmant immédiat', 'Routine prévention poils incarnés'],
      modelAnswer: 'Appliquer aussitôt une compresse fraîche puis un gel pur à l’aloe vera sans alcool ni parfum, et conseiller des vêtements amples en coton. À partir de 3–4 jours (une fois la peau totalement calmée), recommander une hydratation régulière et un gommage très doux 1 fois par semaine pour éviter les poils incarnés.',
      gradingCriteria: ['Apaise sans alcool', 'Planifie le gommage uniquement après 3–4 jours'],
    },
    quiz: [
      { id: 'coi9-q1', question: 'Pourquoi interdit-on le « double trempage » d’une spatule dans la cire ?', options: ['Ça refroidit le pot', 'Pour éviter toute contamination bactérienne de l’ensemble du pot', 'Ça change la couleur', 'Ça abîme le bois'], correctIndex: 1, explanation: 'Les germes cutanés contaminent immédiatement la cire partagée.' },
      { id: 'coi9-q2', question: 'Dans quelle direction retirer une bande de cire ?', options: ['Tout droit vers le plafond', 'Parallèlement à la peau dans le sens inverse du poil', 'Lentement en tournant', 'Peu importe'], correctIndex: 1, explanation: 'Un retrait parallèle évite les bleus et limite la douleur.' },
      { id: 'coi9-q3', question: 'Que faut-il éviter dans les 24 h suivant une épilation ?', options: ['Boire de l’eau', 'Soleil intense, parfum alcoolisé et sport très transpirant', 'Dormir', 'Porter du coton'], correctIndex: 1, explanation: 'Les pores ouverts s’irritent facilement au soleil ou à l’alcool.' },
    ],
  },
  {
    id: 'coi-ch10',
    number: 10,
    title: 'Expérience client, réseaux sociaux et rentabilité salon',
    duration: '2h00',
    summary:
      'Remplir son agenda grâce aux photos avant/après, fixer des forfaits rentables, suivre sa caisse quotidienne et fidéliser par WhatsApp Business.',
    objectives: [
      'Créer 3 forfaits beauté attractifs augmentant le panier moyen',
      'Organiser son agenda pour éviter les attentes longues en salon',
      'Calculer la rentabilité nette d’un poste coiffure ou esthétique',
    ],
    imageCaption: 'Gestion moderne et fidélisation d’un salon de coiffure et beauté.',
    diagramType: 'hair-salon',
    diagramSpec: {
      layout: 'grid',
      heading: 'Développer un salon rentable et reconnu',
      subtitle: 'L’accueil et la constance qualité transforment une visite en cliente fidèle',
      nodes: [
        { label: 'Forfaits combinés', detail: 'Ex. « Soin + Tresses » ou « Coupe + Soin visage » : augmente la valeur par cliente tout en offrant un avantage visible.', metric: '+30 % panier', tone: 'orange' },
        { label: 'Agenda sur rendez-vous', detail: 'Limiter l’attente au salon et envoyer un rappel WhatsApp la veille réduit fortement les rendez-vous manqués.', metric: 'Rappel J-1', tone: 'blue' },
        { label: 'Reels / Photos avant-après', detail: 'Avec l’accord de la cliente, une courte vidéo bien éclairée montre la qualité réelle du travail et attire naturellement.', metric: 'Organique', tone: 'emerald' },
        { label: 'Suivi de caisse strict', detail: 'Séparer l’argent du salon des dépenses personnelles et mettre de côté une réserve pour le réassort produits/loyer.', metric: 'Discipline', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La règle d’or : ne jamais mélanger l’argent du salon et la poche',
        body: 'Versez-vous un salaire fixe hebdomadaire ou mensuel. Laissez le reste sur la caisse dédiée au loyer, eau/électricité, shampoings, mèches et entretien matériel.',
      },
      {
        title: '2. Le message de suivi 7 jours après',
        body: 'Envoyer un simple « Bonjour ! Votre coiffure vous plaît toujours ? » crée un lien de confiance rare et déclenche facilement le prochain rendez-vous.',
      },
    ],
    keyTakeaways: [
      'Afficher clairement ses tarifs à l’entrée du salon.',
      'Séparer la caisse professionnelle des dépenses personnelles.',
      'Publier régulièrement des photos nettes et authentiques (lumière naturelle).',
    ],
    exercise: {
      title: 'Créer 3 forfaits pour un salon de quartier',
      duration: '15 min',
      materials: ['Cahier', 'Calculatrice'],
      steps: [
        'Définissez 1 forfait « Entretien express », 1 forfait « Soin complet » et 1 forfait « Cérémonie / Mariée ».',
        'Vérifiez le coût produits et le temps passé pour chacun.',
        'Fixez des prix attractifs garantissant au moins 50 % de marge.',
      ],
      expectedResult: 'Carte tarifaire claire et rentable.',
    },
    homework: {
      title: 'Rédiger un message de rappel rendez-vous & fidélisation',
      prompt: 'Écrivez 2 courts messages WhatsApp : un rappel de rendez-vous la veille et un message de suivi 10 jours après une prestation.',
      deliverables: ['2 messages courts, chaleureux et professionnels'],
      modelAnswer: 'Rappel : « Bonjour [Prénom], petit rappel pour votre rendez-vous [Prestation] demain à [Heure] au salon. Dites-moi si vous avez un empêchement. À très vite ! » · Suivi : « Bonjour [Prénom], j’espère que vous êtes ravie de votre [Prestation] ! Pensez à bien hydrater vos longueurs cette semaine. N’hésitez pas à réserver pour votre prochain soin. »',
      gradingCriteria: ['Ton chaleureux et pro', 'Incitatif sans insister'],
    },
    quiz: [
      { id: 'coi10-q1', question: 'Quel réflexe financier sauve la plupart des petits salons ?', options: ['Dépenser toute la caisse le soir', 'Séparer caisse salon et dépenses personnelles avec salaire fixe', 'Ne pas noter les ventes', 'Cacher les prix'], correctIndex: 1, explanation: 'Cela garantit la capacité de payer loyer et réassort produits.' },
      { id: 'coi10-q2', question: 'Pourquoi envoyer un rappel la veille sur WhatsApp ?', options: ['Pour déranger la cliente', 'Pour réduire les retards et absences non prévues', 'Pour augmenter le loyer', 'Aucun intérêt'], correctIndex: 1, explanation: 'Un rappel rapide fiabilise le planning de la journée.' },
      { id: 'coi10-q3', question: 'Quel avantage offrent les forfaits combinés ?', options: ['Ils baissent la qualité', 'Ils augmentent le panier moyen et la satisfaction client', 'Ils cassent les peignes', 'Ils suppriment le besoin d’hygiène'], correctIndex: 1, explanation: 'La cliente gagne du temps et perçoit une meilleure valeur globale.' },
    ],
  },
];

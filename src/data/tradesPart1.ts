import { Trade } from '../types/curriculum';

export const SOLAR_IMAGE = '/src/assets/images/trade_solar_installation_1798053305232.jpg';
export const PHONE_IMAGE = '/src/assets/images/trade_phone_repair_1798053304332.jpg';
export const SEWING_IMAGE = '/src/assets/images/trade_sewing_fashion_1798053306915.jpg';
export const PASTRY_IMAGE = '/src/assets/images/trade_pastry_culinary_1798053306015.jpg';
export const ELECTRICITY_IMAGE = '/src/assets/images/trade_electricity_building_1798053306209.jpg';

export const TRADES_PART_1: Trade[] = [
  {
    id: 'solaire',
    order: 1,
    code: 'SOL',
    title: 'Installation Solaire',
    shortTitle: 'Solaire',
    category: 'Technique',
    duration: '12 heures',
    level: 'Débutant à pratique',
    description:
      'Maîtrisez le dimensionnement, le câblage sécurisé, la pose sur toiture et la maintenance préventive des installations photovoltaïques résidentielles et commerciales en Afrique de l’Ouest.',
    careerOutcomes: [
      'Installateur photovoltaïque autonome',
      'Technicien de maintenance solaire',
      'Conseiller en dimensionnement énergétique',
    ],
    imageUrl: SOLAR_IMAGE,
    chapters: [
      {
        id: 'sol-ch1',
        number: 1,
        title: 'Architecture d’une installation photovoltaïque',
        duration: '2h30',
        summary:
          'Identifier chaque composant d’un kit solaire autonome (panneaux, régulateur MPPT, batteries, onduleur hybride et protections DC/AC).',
        objectives: [
          'Distinguer les panneaux monocristallins et polycristallins',
          'Expliquer le rôle du régulateur MPPT face au PWM',
          'Reconnaître le sens de circulation du courant continu (DC) et alternatif (AC)',
        ],
        imageUrl: SOLAR_IMAGE,
        imageCaption: 'Banc complet d’une installation solaire résidentielle avec coffret DC, régulateur MPPT, onduleur hybride et parc batteries LFP.',
        diagramType: 'solar-chain',
        hotspots: [
          {
            id: 'h-panel',
            label: 'Panneaux photovoltaïques',
            x: 18,
            y: 45,
            description: 'Convertissent le rayonnement solaire en courant continu (DC). Sous le climat ivoirien, on privilégie le monocristallin pour son rendement élevé même sous forte chaleur.',
          },
          {
            id: 'h-dc',
            label: 'Sectionneur & coffret DC',
            x: 53,
            y: 42,
            description: 'Permet d’isoler les panneaux lors de la maintenance et protège la ligne contre les surintensités et la foudre (parafoudre DC).',
          },
          {
            id: 'h-mppt',
            label: 'Régulateur MPPT',
            x: 68,
            y: 42,
            description: 'Optimise en permanence la tension des panneaux pour recharger les batteries efficacement (gain de 15 à 30 % par rapport au PWM).',
          },
          {
            id: 'h-inv',
            label: 'Onduleur hybride',
            x: 82,
            y: 35,
            description: 'Transforme le courant continu des batteries (12V, 24V ou 48V) en courant alternatif 220V / 50Hz utilisable par les appareils de la maison.',
          },
          {
            id: 'h-bat',
            label: 'Parc batteries LiFePO4',
            x: 88,
            y: 72,
            description: 'Stocke l’énergie pour la nuit et les coupures. Les batteries lithium LFP supportent jusqu’à 80 % de décharge utile contre 50 % pour le plomb-gel.',
          },
        ],
        sections: [
          {
            title: '1. Du photon au courant électrique',
            body: 'Une cellule photovoltaïque en silicium capte la lumière du soleil et libère des électrons pour produire un courant continu (DC). Plusieurs cellules reliées en série forment un panneau solaire dont la puissance est exprimée en Watt-crête (Wc).',
            bullets: [
              'Monocristallin : rendement 19–22 %, performant par temps chaud et faible ensoleillement.',
              'Polycristallin : rendement 15–18 %, coût unitaire légèrement inférieur.',
              'Orientation optimale en Côte d’Ivoire (latitude ~5°N) : plein Sud avec une inclinaison de 10° à 15° pour faciliter le nettoyage naturel par la pluie.',
            ],
          },
          {
            title: '2. Chaîne de conversion et de stockage',
            body: 'Les appareils domestiques fonctionnent en 220V alternatif, mais le soleil ne brille que le jour. C’est pourquoi la chaîne intègre un régulateur MPPT, des batteries et un onduleur pur sinus.',
            callout: {
              label: 'Règle de sécurité',
              text: 'Ne jamais brancher un panneau solaire directement sur une batterie sans régulateur de charge : le risque de surcharge et d’incendie est immédiat.',
            },
          },
        ],
        keyTakeaways: [
          'DC (panneaux, batteries) précède toujours la conversion AC (220V/50Hz) réalisée par l’onduleur.',
          'Le régulateur MPPT est indispensable pour les installations à partir de 400 Wc.',
          'Incliner les panneaux entre 10° et 15° évite la stagnation de la poussière en saison sèche.',
        ],
        exercise: {
          title: 'Repérage et inventaire d’un kit solaire 3 kW',
          duration: '25 min',
          materials: ['Cahier de chantier', 'Stylos', 'Schéma annoté ci-dessus'],
          scenario: 'Un client à Yopougon souhaite alimenter un réfrigérateur, un téléviseur, un ventilateur et 6 ampoules LED lors des délestages.',
          steps: [
            'Cliquez sur les 5 repères de la photo pour relever le rôle exact de chaque équipement.',
            'Classez les équipements selon qu’ils traitent du courant continu (DC), alternatif (AC) ou les deux.',
            'Indiquez l’ordre exact de mise sous tension : batterie d’abord, puis régulateur, puis panneaux, et enfin onduleur.',
            'Notez dans votre carnet deux précautions contre la poussière et la chaleur à Abidjan.',
          ],
          expectedResult: 'Un tableau d’inventaire complet précisant DC/AC et la séquence exacte de mise en service.',
        },
        homework: {
          title: 'Comparaison technologique pour un commerce de quartier',
          prompt: 'Un propriétaire de cybercafé vous demande pourquoi il ne peut pas simplement utiliser un régulateur PWM bon marché avec deux panneaux de 550 Wc (tension Voc = 49,5 V) et une batterie 24 V. Rédigez une explication claire en 6 à 10 lignes destinée au client.',
          deliverables: [
            'Explication de la perte de tension avec un PWM',
            'Justification chiffrée de l’avantage du MPPT',
            'Conseil sur le choix de batterie (Gel vs LiFePO4)',
          ],
          modelAnswer: 'Avec deux panneaux de 550 Wc fonctionnant vers 41 V (Vmp), un régulateur PWM abaisse brutalement la tension au niveau de la batterie (24–28 V), ce qui entraîne une perte d’environ 30 à 40 % de la puissance solaire produite. Un régulateur MPPT convertit l’excédent de tension en courant de charge supplémentaire, récupérant ainsi presque toute l’énergie des 1 100 Wc. Enfin, bien que plus chère à l’achat, une batterie LiFePO4 dure 3 à 5 fois plus longtemps (plus de 4 000 cycles) qu’une batterie gel et supporte mieux la température ambiante élevée.',
          gradingCriteria: [
            'Mentionne l’adaptation de tension du MPPT face au PWM',
            'Explique le gain énergétique concret pour le client',
            'Compare la durée de vie et la profondeur de décharge des batteries',
          ],
        },
        quiz: [
          {
            id: 'sol1-q1',
            question: 'Quel composant convertit le courant continu des batteries en courant alternatif 220V / 50Hz ?',
            options: ['Le régulateur MPPT', 'L’onduleur', 'Le sectionneur DC', 'Le connecteur MC4'],
            correctIndex: 1,
            explanation: 'L’onduleur transforme le courant continu (DC) en courant alternatif (AC) compatible avec les prises domestiques.',
          },
          {
            id: 'sol1-q2',
            question: 'En Côte d’Ivoire, quelle inclinaison est recommandée pour fixer des panneaux sur toiture ?',
            options: ['45° plein Nord', '10° à 15° plein Sud', 'Verticalement à 90°', 'À plat à 0° strict'],
            correctIndex: 1,
            explanation: 'Une pente de 10° à 15° orientée vers le Sud maximise la captation solaire près de l’équateur tout en favorisant l’évacuation de l’eau de pluie et de la poussière.',
          },
          {
            id: 'sol1-q3',
            question: 'Dans quel ordre doit-on connecter un régulateur solaire lors de la mise en service ?',
            options: ['Panneaux puis batterie', 'Onduleur puis panneaux', 'Batterie d’abord puis panneaux', 'Les deux simultanément'],
            correctIndex: 2,
            explanation: 'On branche toujours la batterie en premier pour que le régulateur détecte automatiquement la tension système (12V, 24V ou 48V) avant de recevoir la tension des panneaux.',
          },
        ],
      },
      {
        id: 'sol-ch2',
        number: 2,
        title: 'Dimensionnement énergétique et bilan de puissance',
        duration: '3h00',
        summary:
          'Calculer précisément la consommation journalière en Wh, la capacité batterie en Ah/kWh et le nombre de panneaux nécessaires.',
        objectives: [
          'Établir un bilan de puissance complet (Puissance × Durée)',
          'Calculer l’énergie à produire en intégrant les pertes système (coefficient 1,3)',
          'Dimensionner le parc batterie selon la profondeur de décharge (DoD)',
        ],
        imageCaption: 'Méthode de calcul pas à pas d’un bilan énergétique solaire quotidien.',
        diagramType: 'solar-sizing',
        sections: [
          {
            title: '1. Formule du bilan énergétique journalier (Ej)',
            body: 'Avant de proposer un devis, il faut lister chaque appareil, sa puissance en Watts (W) et sa durée d’utilisation quotidienne en heures (h).',
            bullets: [
              'Énergie par appareil (Wh) = Puissance (W) × Heures d’utilisation (h).',
              'Exemple : 4 ampoules LED de 10 W allumées 5 h = 200 Wh/jour.',
              'Exemple : 1 ventilateur de 60 W tournant 8 h = 480 Wh/jour.',
              'Énergie totale à produire = Ej × 1,3 (compensation des pertes de câbles, poussière et onduleur).',
            ],
          },
          {
            title: '2. Calcul des panneaux et des batteries',
            body: 'En Côte d’Ivoire, l’irradiation solaire utile moyenne (HSP) varie entre 4,5 h et 5,2 h par jour selon la saison (pluies vs saison sèche).',
            callout: {
              label: 'Formules clés',
              text: 'Puissance crête (Wc) = (Ej × 1,3) ÷ HSP. Capacité batterie (Wh) = (Ej × Jours d’autonomie) ÷ (DoD × 0,9).',
            },
          },
        ],
        keyTakeaways: [
          'Toujours séparer les besoins permanents (frigo) et intermittents (fer à repasser, pompe).',
          'Prendre un coefficient de perte minimal de 1,3 pour éviter les sous-dimensionnements.',
          'Pour un parc au plomb/gel, limiter la DoD à 0,5 ; pour le lithium LiFePO4, utiliser 0,8.',
        ],
        exercise: {
          title: 'Dimensionner un salon de coiffure à Bouaké',
          duration: '30 min',
          materials: ['Calculatrice', 'Feuille de bilan'],
          scenario: 'Appareils à alimenter : 6 ampoules LED 12 W (6 h), 2 ventilateurs 65 W (8 h), 1 téléviseur 80 W (5 h), 1 tondeuse rechargeable 15 W (4 h).',
          steps: [
            'Calculez la consommation journalière Ej en Wh de chaque appareil puis faites la somme.',
            'Appliquez le coefficient de sécurité de 1,3 pour trouver l’énergie solaire à produire.',
            'Divisez par HSP = 4,8 h pour déterminer la puissance crête totale des panneaux.',
            'Calculez la capacité utile d’une batterie 24 V LiFePO4 (DoD = 0,8) pour 1 jour d’autonomie.',
          ],
          expectedResult: 'Ej = 1 932 Wh/j ; Énergie à produire ≈ 2 512 Wh/j ; Panneaux ≈ 523 Wc (2 × 300 Wc) ; Batterie ≥ 2 683 Wh (112 Ah en 24 V).',
        },
        homework: {
          title: 'Devis technique commenté',
          prompt: 'Un atelier dispose d’un besoin quotidien de 3 200 Wh/j et souhaite 1,5 jour d’autonomie avec des batteries Gel (DoD = 0,5) en 48 V. Calculez la puissance crête des panneaux (HSP = 4,5 h) et la capacité du parc batterie en Ah. Expliquez le choix d’une tension système de 48 V plutôt que 12 V.',
          deliverables: [
            'Calcul détaillé des panneaux (Wc)',
            'Calcul détaillé de la capacité batterie (Ah sous 48 V)',
            'Justification technique de la tension 48 V',
          ],
          modelAnswer: 'Énergie à produire = 3 200 × 1,3 = 4 160 Wh/j. Puissance panneaux = 4 160 ÷ 4,5 = 924 Wc (soit 2 panneaux de 500 Wc = 1 000 Wc). Capacité batterie = (3 200 × 1,5) ÷ (0,5 × 0,9) = 10 667 Wh. Sous 48 V : 10 667 ÷ 48 ≈ 222 Ah (parc 4 batteries de 12V / 225Ah en série). Passer en 48 V divise l’intensité par 4 par rapport au 12 V (I = P/U), réduisant fortement la section des câbles et les pertes par échauffement.',
          gradingCriteria: [
            'Exactitude de la puissance crête (~924–1000 Wc)',
            'Exactitude du parc batterie (~222 Ah en 48 V)',
            'Explication claire de la réduction d’intensité et des pertes Joule en 48 V',
          ],
        },
        quiz: [
          {
            id: 'sol2-q1',
            question: 'Que représente l’abréviation HSP dans le dimensionnement solaire ?',
            options: ['Hauteur de Support Panneau', 'Heures de Soleil Plein (équivalentes par jour)', 'Hausse de Sécurité Phase', 'Heure de Service Permanent'],
            correctIndex: 1,
            explanation: 'HSP exprime l’irradiation solaire journalière convertie en heures équivalentes à 1 000 W/m².',
          },
          {
            id: 'sol2-q2',
            question: 'Combien d’énergie consomme un réfrigérateur de 120 W fonctionnant 10 heures cumulées par jour ?',
            options: ['120 Wh', '1 200 Wh', '220 Wh', '12 000 Wh'],
            correctIndex: 1,
            explanation: '120 W × 10 h = 1 200 Wh (soit 1,2 kWh par jour).',
          },
          {
            id: 'sol2-q3',
            question: 'Pourquoi privilégier un parc en 48 V plutôt qu’en 12 V pour un onduleur de 5 kW ?',
            options: ['Les panneaux sont plus petits', 'L’intensité du courant est divisée par 4, limitant les pertes et la section des câbles', 'Les batteries ne se déchargent jamais', 'Le courant devient alternatif automatiquement'],
            correctIndex: 1,
            explanation: 'À puissance égale (P = U × I), multiplier la tension par 4 divise le courant par 4, ce qui réduit drastiquement les pertes thermiques (R × I²).',
          },
        ],
      },
      {
        id: 'sol-ch3',
        number: 3,
        title: 'Câblage série/parallèle et protections électriques',
        duration: '3h30',
        summary:
          'Maîtriser les branchements série/parallèle, le sertissage MC4, le choix des sections de câbles et la mise à la terre.',
        objectives: [
          'Différencier les effets d’un câblage en série vs parallèle sur tension et courant',
          'Vérifier la tension à vide (Voc) maximale supportée par le régulateur MPPT',
          'Installer correctement fusibles DC, parafoudre et piquet de terre',
        ],
        imageCaption: 'Schéma de raccordement série/parallèle et emplacement des protections DC/AC.',
        diagramType: 'solar-wiring',
        sections: [
          {
            title: '1. Règle d’or : Série vs Parallèle',
            body: 'En série (+ vers -), les tensions s’additionnent et le courant reste identique. En parallèle (+ vers + et - vers -), les courants s’additionnent et la tension reste identique.',
            bullets: [
              'Série : idéal pour réduire les pertes en ligne et atteindre la plage MPPT.',
              'Parallèle : augmente l’intensité mais exige des câbles de section plus importante et des fusibles de string.',
              'Ne jamais dépasser la tension maximale d’entrée (Voc max) du régulateur MPPT, même par matin frais.',
            ],
          },
          {
            title: '2. Protections obligatoires et section de câble',
            body: 'Une chute de tension supérieure à 3 % du côté DC gaspille votre production solaire. Utilisez toujours des câbles solaires double isolation résistants aux UV (4 mm² ou 6 mm² pour les strings).',
            callout: {
              label: 'Mise à la terre',
              text: 'Les cadres aluminium des panneaux, le coffret métallique et le parafoudre doivent être reliés au piquet de terre via un câble vert/jaune.',
            },
          },
        ],
        keyTakeaways: [
          'Série = U s’additionne ; Parallèle = I s’additionne.',
          'Utiliser exclusivement des connecteurs MC4 sertis avec une pince adaptée.',
          'Séparer les chemins de câbles DC (continu) et AC (alternatif) dans des gaines distinctes.',
        ],
        exercise: {
          title: 'Contrôle d’un string de 4 panneaux avant raccordement',
          duration: '25 min',
          materials: ['Multimètre DC', 'Gants isolants', 'Connecteurs MC4'],
          scenario: 'Vous avez 4 panneaux identiques de 400 Wc (Voc = 42 V, Isc = 11,5 A) et un régulateur MPPT 150/60.',
          steps: [
            'Testez la configuration 4 panneaux en série : calculez Voc totale et vérifiez la limite de 150 V.',
            'Testez la configuration 2 en série × 2 en parallèle (2S2P) : calculez Voc et Isc.',
            'Choisissez la configuration sécurisée qui évite de griller le régulateur MPPT.',
            'Décrivez la polarité exacte à vérifier au multimètre avant de fermer le sectionneur DC.',
          ],
          expectedResult: 'La configuration 4S donne 168 V (>150 V, dangereuse). La configuration 2S2P donne 84 V / 23 A, parfaitement compatible avec le MPPT 150/60.',
        },
        homework: {
          title: 'Plan de câblage sécurisé pour un toit en tôle',
          prompt: 'Un installateur débutant a utilisé des câbles audio fins et du ruban adhésif noir au lieu de connecteurs MC4 sur un toit en tôle exposé au soleil. Identifiez 4 risques graves et proposez les corrections conformes aux normes.',
          deliverables: [
            '4 risques techniques et humains précis',
            'Correction matérielle pour chaque risque',
            'Checklist de sécurité finale',
          ],
          modelAnswer: '1) Risque d’incendie par échauffement : les câbles fins créent une chute de tension et fondent sous forte intensité -> remplacer par câble solaire 4–6 mm² double isolation UV. 2) Risque d’arc électrique DC : le ruban adhésif se dégrade à la chaleur et provoque des faux contacts -> sertir des connecteurs MC4 étanches IP67. 3) Risque d’électrocution : absence de mise à la terre du cadre métallique -> relier rails et cadres au piquet de terre (cuivre 6 mm² vert/jaune). 4) Absence de coupure d’urgence : ajouter un sectionneur DC et un parafoudre adaptés.',
          gradingCriteria: [
            'Identifie l’arc électrique DC et la surchauffe',
            'Mentionne les connecteurs MC4 et le câble solaire anti-UV',
            'Intègre la mise à la terre et le parafoudre DC',
          ],
        },
        quiz: [
          {
            id: 'sol3-q1',
            question: 'Que se passe-t-il si vous branchez deux panneaux de 12 V / 10 A en série ?',
            options: ['12 V / 20 A', '24 V / 10 A', '24 V / 20 A', '6 V / 10 A'],
            correctIndex: 1,
            explanation: 'En montage série, les tensions s’additionnent (12 + 12 = 24 V) tandis que le courant reste identique (10 A).',
          },
          {
            id: 'sol3-q2',
            question: 'Quelle chute de tension maximale vise-t-on sur la liaison DC panneaux → régulateur ?',
            options: ['Inférieure à 3 %', 'Entre 15 % et 20 %', 'Exactement 10 %', 'Peu importe'],
            correctIndex: 0,
            explanation: 'Une chute de tension inférieure à 3 % préserve le rendement global et évite l’échauffement excessif des conducteurs.',
          },
          {
            id: 'sol3-q3',
            question: 'Quel type de connecteur étanche est le standard sur les panneaux solaires ?',
            options: ['Domino simple', 'Connecteur MC4 serti', 'Prise RJ45', 'Ruban isolant PVC'],
            correctIndex: 1,
            explanation: 'Le connecteur MC4 garantit étanchéité IP67, tenue mécanique et absence de faux contacts dangereux en courant continu.',
          },
        ],
      },
      {
        id: 'sol-ch4',
        number: 4,
        title: 'Maintenance préventive et dépannage sur site',
        duration: '3h00',
        summary:
          'Diagnostiquer les pannes courantes (baisse de production, alarme onduleur, batterie sulfatée) et établir un contrat de maintenance.',
        objectives: [
          'Appliquer un calendrier de nettoyage adapté à l’harmattan et à la saison sèche',
          'Diagnostiquer une baisse de production via des mesures au multimètre',
          'Rédiger un rapport d’intervention professionnel pour fidéliser le client',
        ],
        imageCaption: 'Cycle de maintenance préventive et arbre de diagnostic rapide des pannes solaires.',
        diagramType: 'solar-maintenance',
        sections: [
          {
            title: '1. Nettoyage et inspection visuelle',
            body: 'Pendant l’harmattan, la poussière fine peut réduire la production solaire de 20 à 35 % en quelques semaines. Le nettoyage s’effectue tôt le matin ou en fin de journée à l’eau claire tiède avec une raclette douce (jamais de jet haute pression sur panneau brûlant).',
            bullets: [
              'Contrôle mensuel : dépoussiérage des panneaux et vérification des grilles d’aération de l’onduleur.',
              'Contrôle trimestriel : resserrage des bornes batterie et inspection des câbles extérieurs.',
              'Contrôle annuel : test d’isolement, mesure de terre et vérification des disjoncteurs DC.',
            ],
          },
          {
            title: '2. Dépannage méthodique',
            body: 'Face à une panne d’alimentation, procédez toujours de la source vers la charge : mesurez la tension des batteries, puis la tension Voc de chaque string solaire, enfin la sortie AC 220V de l’onduleur.',
          },
        ],
        keyTakeaways: [
          'Ne jamais arroser un panneau solaire en plein midi : le choc thermique peut fissurer le verre.',
          'Un serrage défectueux sur borne batterie provoque surchauffe et baisse de tension sous charge.',
          'Proposer un carnet de maintenance annuel assure un revenu récurrent à l’installateur.',
        ],
        exercise: {
          title: 'Diagnostic de panne sur une villa à Cocody',
          duration: '25 min',
          materials: ['Multimètre', 'Carnet d’intervention'],
          scenario: 'Le client signale que l’onduleur coupe tous les soirs à 21h alors que les batteries étaient « pleines » à 17h.',
          steps: [
            'Formulez 3 hypothèses possibles (surcharge nocturne, batterie vieillissante, panneau encrassé).',
            'Listez les mesures à prendre en plein soleil (Voc string, courant de charge MPPT) et le soir (tension batterie sous charge).',
            'Vérifiez le serrage et la température des cosses de batterie.',
            'Rédigez une recommandation claire pour résoudre durablement la panne.',
          ],
          expectedResult: 'Plan de diagnostic logique reliant mesures électriques précises et causes probables.',
        },
        homework: {
          title: 'Fiche de maintenance préventive annuelle',
          prompt: 'Rédigez un modèle de contrat/fiche de maintenance trimestrielle (en 5 points de contrôle précis) que vous remettrez à un hôtel équipé de 10 kWc solaires.',
          deliverables: [
            'Liste des 5 points de contrôle technique',
            'Fréquence et précautions horaires',
            'Recommandation tarifaire indicative ou argument commercial',
          ],
          modelAnswer: '1) Nettoyage doux des panneaux tôt le matin (avant 8h) pour supprimer la poussière d’harmattan. 2) Inspection des fixations, joints et câbles anti-UV sur toiture. 3) Mesure de tension et intensité de chaque string au multimètre/pince ampèremétrique pour repérer un panneau ombragé ou défaillant. 4) Contrôle thermique et resserrage des bornes batterie, nettoyage des filtres ventilateurs de l’onduleur. 5) Test du déclenchement du parafoudre/différentiel AC et remise d’un rapport écrit avec photos avant/après.',
          gradingCriteria: [
            'Couvre la sécurité thermique du nettoyage',
            'Inclut des contrôles électriques mesurables',
            'Prévoit un suivi documenté pour le client',
          ],
        },
        quiz: [
          {
            id: 'sol4-q1',
            question: 'Quel est le meilleur moment pour laver des panneaux solaires poussiéreux ?',
            options: ['À 13h en plein soleil', 'Tôt le matin ou en fin d’après-midi', 'Uniquement pendant un orage', 'Jamais'],
            correctIndex: 1,
            explanation: 'Le verre est frais le matin ou en fin de journée, évitant tout risque de fissure par choc thermique.',
          },
          {
            id: 'sol4-q2',
            question: 'Quelle perte de rendement la poussière d’harmattan peut-elle provoquer ?',
            options: ['Moins de 1 %', 'Entre 20 % et 35 %', '95 % immédiat', 'Elle augmente le rendement'],
            correctIndex: 1,
            explanation: 'Une couche fine de poussière réduit sensiblement la lumière transmise aux cellules et dégrade la production de 20 à 35 %.',
          },
          {
            id: 'sol4-q3',
            question: 'Que révèle une cosse de batterie anormalement brûlante au toucher (après coupure) ?',
            options: ['Un fonctionnement normal', 'Un faux contact ou un desserrage générant de la résistance', 'Une surcharge du Wi-Fi', 'Un panneau trop neuf'],
            correctIndex: 1,
            explanation: 'Une connexion desserrée augmente la résistance de contact, produisant un échauffement dangereux (P = R × I²).',
          },
        ],
      },
    ],
  },

  {
    id: 'telephone',
    order: 2,
    code: 'TEL',
    title: 'Réparation de Téléphones',
    shortTitle: 'Téléphones',
    category: 'Technique',
    duration: '14 heures',
    level: 'Débutant à pratique',
    description:
      'Diagnostiquez les pannes matérielles et logicielles de smartphones Android et iPhone, remplacez écrans et batteries, réparez les connecteurs de charge et maîtrisez le multimètre.',
    careerOutcomes: [
      'Technicien en réparation mobile',
      'Gérant d’atelier GSM / accessoires',
      'Spécialiste micro-soudure débutant',
    ],
    imageUrl: PHONE_IMAGE,
    chapters: [
      {
        id: 'tel-ch1',
        number: 1,
        title: 'Poste de travail ESD et anatomie d’un smartphone',
        duration: '3h00',
        summary:
          'Organiser un établi antistatique sécurisé et reconnaître chaque module interne d’un téléphone (carte mère, nappes FPC, batterie, écran).',
        objectives: [
          'Identifier l’outillage indispensable (tapis ESD, pince Brucelles, multimètre, station air chaud)',
          'Reconnaître les nappes d’écran, carte de charge et connecteur batterie',
          'Appliquer la règle de sécurité n°1 : déconnecter la batterie avant toute intervention',
        ],
        imageUrl: PHONE_IMAGE,
        imageCaption: 'Poste professionnel de réparation mobile équipé d’un tapis ESD bleu, multimètre, station air chaud, microscope et kit de tournevis de précision.',
        diagramType: 'phone-board',
        hotspots: [
          {
            id: 't-hotair',
            label: 'Station à air chaud',
            x: 16,
            y: 28,
            description: 'Sert à ramollir la colle des écrans/caches arrière (80–100°C) et à dessouder des connecteurs de charge CMS (320–360°C avec flux).',
          },
          {
            id: 't-multi',
            label: 'Multimètre numérique',
            x: 30,
            y: 47,
            description: 'Indispensable pour tester la tension batterie (3,7–4,2 V), la continuité et les courts-circuits en mode diode.',
          },
          {
            id: 't-mobo',
            label: 'Carte mère & châssis',
            x: 49,
            y: 56,
            description: 'Regroupe le processeur (SoC), la mémoire, le circuit de charge (PMIC) et les connecteurs FPC fragiles.',
          },
          {
            id: 't-screen',
            label: 'Module écran OLED / LCD',
            x: 70,
            y: 62,
            description: 'Relié à la carte mère par une nappe flexible. Ne jamais plier brusquement cette nappe sous peine de lignes verticales ou écran noir.',
          },
          {
            id: 't-micro',
            label: 'Microscope binoculaire',
            x: 80,
            y: 24,
            description: 'Permet d’inspecter les soudures microscopiques, l’oxydation due à l’eau et les pistes arrachées.',
          },
        ],
        sections: [
          {
            title: '1. Protection contre les décharges électrostatiques (ESD)',
            body: 'L’électricité statique du corps humain peut détruire instantanément un processeur mobile même sans étincelle visible. Le tapis antistatique relié à la terre et le bracelet ESD sont donc essentiels.',
          },
          {
            title: '2. Anatomie modulaire et règle des vis',
            body: 'Sur chaque smartphone, on classe les vis par emplacement exact sur les compartiments magnétiques du tapis. Une vis trop longue vissée dans la mauvaise entretoise peut traverser la carte mère (« long screw damage »).',
            callout: {
              label: 'Réflexe vital',
              text: 'Toujours utiliser une spatule en plastique pour débrancher la batterie en premier dès l’ouverture, jamais de pince métallique près des bornes.',
            },
          },
        ],
        keyTakeaways: [
          'Débrancher la batterie en premier évite 90 % des courts-circuits accidentels.',
          'Organiser les vis par position empêche les perforations de carte mère.',
          'Le flux de soudure et le tapis ESD sont deux investissements peu chers qui sauvent des appareils.',
        ],
        exercise: {
          title: 'Préparation sécurisée avant démontage',
          duration: '20 min',
          materials: ['Tapis de travail compartimenté', 'Jeu de tournevis précision', 'Spatule plastique'],
          scenario: 'Un client dépose un smartphone dont l’écran est fissuré mais qui reste allumé.',
          steps: [
            'Éteignez complètement l’appareil et retirez le tiroir SIM.',
            'Repérez sur la photo la station à air chaud, le multimètre et les pincettes.',
            'Classez les étapes d’ouverture : chauffer le dos → décoller → dévisser le blindage → débrancher la batterie.',
            'Notez deux outils à ne jamais utiliser sur un connecteur de batterie.',
          ],
          expectedResult: 'Procédure d’ouverture sûre sans risque ESD ni court-circuit.',
        },
        homework: {
          title: 'Fiche de réception client en atelier',
          prompt: 'Concevrez une fiche de réception rapide en 6 vérifications avant d’accepter la réparation d’un téléphone (afin d’éviter tout litige avec le client au moment du retrait).',
          deliverables: [
            '6 points de contrôle avant démontage',
            'Mention sur les données personnelles et code verrouillage',
            'Engagement de transparence sur l’état initial',
          ],
          modelAnswer: '1) Test tactile/affichage (zones mortes ou taches). 2) Test de charge (courant entrant via testeur USB). 3) Test micros, haut-parleur et caméras avant/arrière. 4) Vérification de l’indicateur d’oxydation et fissures du châssis. 5) Réseau SIM / Wi-Fi / Bluetooth. 6) État des boutons volume/power. Ajouter la date, le numéro de série/IMEI, le montant du devis accepté et recommander une sauvegarde des données client.',
          gradingCriteria: [
            'Vérifie les fonctions clés avant ouverture',
            'Protège l’atelier des litiges via l’IMEI et l’état initial',
            'Mentionne la sauvegarde des données client',
          ],
        },
        quiz: [
          {
            id: 'tel1-q1',
            question: 'Quelle est la toute première nappe à débrancher dès qu’on ouvre un smartphone ?',
            options: ['La nappe caméra', 'La nappe de la batterie', 'Le câble d’antenne coaxiale', 'La nappe vibreur'],
            correctIndex: 1,
            explanation: 'Couper l’alimentation batterie immédiatement protège la carte mère contre les courts-circuits.',
          },
          {
            id: 'tel1-q2',
            question: 'Pourquoi utiliser une spatule en plastique plutôt qu’en métal pour déconnecter une nappe ?',
            options: ['Le plastique est plus rapide', 'Éviter de court-circuiter ou d’arracher les composants CMS voisins', 'Le plastique colle mieux', 'Le métal est trop léger'],
            correctIndex: 1,
            explanation: 'Le métal conduit l’électricité et peut ripper sur les petits condensateurs autour du connecteur FPC.',
          },
          {
            id: 'tel1-q3',
            question: 'Quel risque court-on si on mélange les vis lors du remontage d’un smartphone ?',
            options: ['Perdre le Wi-Fi', 'Transpercer une piste de carte mère avec une vis trop longue', 'Effacer les photos', 'Décharger le chargeur'],
            correctIndex: 1,
            explanation: 'Le « long screw damage » est une panne fréquente et coûteuse causée par une vis plus longue placée au mauvais endroit.',
          },
        ],
      },
      {
        id: 'tel-ch2',
        number: 2,
        title: 'Diagnostic au multimètre et pannes d’alimentation',
        duration: '3h30',
        summary:
          'Tester une batterie Li-ion, repérer un court-circuit sur la ligne principale et distinguer panne matérielle vs panne logicielle.',
        objectives: [
          'Mesurer correctement la tension d’une batterie lithium',
          'Utiliser le mode continuité/bip pour détecter un court-circuit franc',
          'Identifier les symptômes d’une panne de démarrage',
        ],
        imageCaption: 'Arbre de décision pour diagnostiquer un téléphone qui ne s’allume plus.',
        diagramType: 'phone-diagnostic',
        sections: [
          {
            title: '1. Tester une batterie lithium',
            body: 'Une batterie smartphone saine affiche entre 3,7 V (seuil de démarrage) et 4,2 V (pleine charge). En dessous de 3,2 V, elle est en décharge profonde : le téléphone refuse de s’allumer et nécessite un réveil contrôlé (« boost ») sur alimentation stabilisée.',
          },
          {
            title: '2. Repérer un court-circuit carte mère',
            body: 'En mode bip/diode, pointe rouge sur la masse (blindage métallique) et pointe noire sur le pôle positif batterie : un bip continu avec valeur proche de 0,000 signale un court-circuit franc.',
          },
        ],
        keyTakeaways: [
          'Une batterie en dessous de 3,6 V peut empêcher le démarrage malgré un chargeur branché.',
          'Toujours vérifier la ligne de charge avec un ampèremètre USB avant d’incriminer la carte mère.',
          'Séparer les pannes écran noir (vibre/sonne mais pas d’image) des vraies pannes d’alimentation.',
        ],
        exercise: {
          title: 'Diagnostic de 3 téléphones éteints',
          duration: '25 min',
          materials: ['Multimètre', 'Testeur USB'],
          scenario: 'Relevez la panne la plus probable pour chaque symptôme.',
          steps: [
            'Cas A : Vibre au démarrage, reçoit des appels, mais écran noir → identifiez la pièce en cause.',
            'Cas B : Batterie mesurée à 2,8 V après chute prolongée sans charge → action recommandée.',
            'Cas C : Le testeur USB indique 0,00 A quand on branche le câble → premier élément à tester.',
          ],
          expectedResult: 'Cas A : écran ou rétroéclairage. Cas B : réveil/remplacement batterie. Cas C : câble/chargeur puis connecteur de charge.',
        },
        homework: {
          title: 'Procédure écrite de diagnostic « Téléphone tombé dans l’eau »',
          prompt: 'Un client vient d’échapper son téléphone dans l’eau. Quelles sont les 4 actions immédiates à effectuer et l’erreur populaire à éviter absolument (comme le riz ou le sèche-cheveux) ?',
          deliverables: ['4 actions de sauvetage en atelier', 'Explication scientifique contre le riz/sèche-cheveux'],
          modelAnswer: '1) Ne surtout pas essayer de rallumer ni charger. 2) Ouvrir immédiatement et déconnecter la batterie. 3) Nettoyer la carte mère à l’alcool isopropylique 99 % et brosse antistatique (ou bac à ultrasons) pour stopper l’oxydation. 4) Sécher doucement puis inspecter les nappes au microscope avant test sur alimentation stabilisée. Le riz ne sèche pas l’intérieur des blindages et laisse passer la poussière/amidon ; le sèche-cheveux fait fondre les nappes et déplace les minéraux conducteurs.',
          gradingCriteria: [
            'Déconnexion batterie prioritaire',
            'Mention de l’alcool isopropylique 99 %',
            'Réfutation claire du mythe du riz/sèche-cheveux',
          ],
        },
        quiz: [
          {
            id: 'tel2-q1',
            question: 'Quelle tension indique une batterie lithium de smartphone pleinement chargée ?',
            options: ['1,5 V', '4,2 V environ', '12 V', '220 V'],
            correctIndex: 1,
            explanation: 'La tension nominale est ~3,8 V et la pleine charge se situe autour de 4,2 V (jusqu’à 4,35–4,4 V selon les cellules HV).',
          },
          {
            id: 'tel2-q2',
            question: 'Un téléphone sonne quand on l’appelle, mais son écran reste noir. Quelle cause est prioritaire ?',
            options: ['Carte mère détruite', 'Écran / nappe d’affichage déconnectée ou défaillante', 'Batterie vide', 'Carte SIM bloquée'],
            correctIndex: 1,
            explanation: 'Le système démarre normalement (sonnerie active) : le défaut se situe sur le bloc écran, sa nappe ou son circuit rétroéclairage.',
          },
          {
            id: 'tel2-q3',
            question: 'Quel produit utilise-t-on pour nettoyer une carte mère oxydée par l’eau ?',
            options: ['Eau savonneuse', 'Alcool isopropylique à 99 %', 'Huile de frein', 'Eau de javel'],
            correctIndex: 1,
            explanation: 'L’alcool isopropylique s’évapore sans résidu conducteur et dissout les sels minéraux responsables de la corrosion.',
          },
        ],
      },
      {
        id: 'tel-ch3',
        number: 3,
        title: 'Remplacement d’écran et collage professionnel',
        duration: '4h00',
        summary:
          'Décoller sans casser, tester le nouvel écran avant collage, nettoyer le châssis et appliquer un joint uniforme.',
        objectives: [
          'Distinguer un écran avec châssis (« frame ») d’un écran sans châssis',
          'Tester tactile, luminosité et couleurs avant de retirer les films protecteurs',
          'Réussir un collage étanche et propre sans débordement de colle',
        ],
        imageCaption: 'Étapes clés d’un remplacement d’écran propre et garanti.',
        diagramType: 'phone-screen',
        sections: [
          {
            title: '1. Tester avant de coller !',
            body: 'Règle impérative des fournisseurs : aucun écran collé ou privé de son film garantie n’est échangeable. Branchez toujours le nouvel écran « à blanc », allumez le téléphone et glissez une icône partout sur la surface pour vérifier qu’il n’y a aucune zone morte.',
          },
          {
            title: '2. Nettoyage du châssis et dosage de colle',
            body: 'La moindre écharde de verre restante sur le rebord métallique brisera le nouvel écran dès la pression des pinces. Utilisez de la colle adaptée (B-7000 transparente ou T-7000 noire) en mince cordon continu, puis maintenez 30 à 45 minutes avec des élastiques doux.',
          },
        ],
        keyTakeaways: [
          'Toujours tester 100 % du tactile avant d’appliquer la colle.',
          'Nettoyer chaque millimètre du châssis pour éviter les éclats résiduels.',
          'Ne jamais comprimer excessivement un écran OLED au séchage.',
        ],
        exercise: {
          title: 'Validation qualité d’un écran de remplacement',
          duration: '20 min',
          materials: ['Smartphone de test', 'Écran neuf', 'Chiffon microfibre'],
          steps: [
            'Débranchez la batterie avant de clipser la nappe de l’écran neuf.',
            'Rebranchez la batterie puis allumez : testez les 4 coins et les bords tactiles.',
            'Testez la luminosité minimale et maximale ainsi que le capteur de proximité.',
            'Vérifiez qu’aucune poussière n’obstrue la caméra frontale.',
          ],
          expectedResult: 'Liste de contrôle qualité validée avant le collage définitif.',
        },
        homework: {
          title: 'Gestion des pièces détachées et garantie client',
          prompt: 'Un client souhaite le moins cher possible et hésite entre un écran LCD compatible et un écran OLED qualité d’origine. Rédigez une recommandation honnête comparant contraste, épaisseur, consommation batterie et durabilité.',
          deliverables: ['Comparaison claire LCD vs OLED', 'Conseil de garantie et pose de verre trempé'],
          modelAnswer: 'L’écran OLED offre des noirs profonds, une finesse identique à l’origine et consomme moins d’énergie sur les thèmes sombres, avec un tactile très réactif. L’écran LCD compatible est moins cher mais légèrement plus épais (risque de dépassement léger du châssis), moins lumineux au soleil et consomme davantage de batterie. Je conseille l’OLED si le client veut garder le téléphone longtemps, sinon le LCD pour un budget serré — dans les deux cas avec pose d’un verre trempé de protection.',
          gradingCriteria: [
            'Compare fidèlement qualité visuelle et consommation',
            'Aborde l’épaisseur et l’ajustement dans le châssis',
            'Propose un conseil orienté client et transparent',
          ],
        },
        quiz: [
          {
            id: 'tel3-q1',
            question: 'À quel moment doit-on tester le tactile d’un nouvel écran acheté chez le fournisseur ?',
            options: ['Après avoir mis la colle', 'Avant de retirer les films et avant collage', 'Une semaine après remise au client', 'Jamais'],
            correctIndex: 1,
            explanation: 'Tester à blanc permet d’échanger la pièce défectueuse sous garantie fournisseur avant tout collage irréversible.',
          },
          {
            id: 'tel3-q2',
            question: 'Quelle colle est la plus utilisée pour recoller un écran smartphone proprement sur cadre noir ?',
            options: ['Colle forte instantanée (super glue)', 'Colle souple T-7000 / B-7000', 'Ciment colle', 'Colle papier'],
            correctIndex: 1,
            explanation: 'La super glue dégage des vapeurs blanchissantes et est indémontable ; la T-7000/B-7000 reste souple, absorbe les chocs et se décolle à la chaleur.',
          },
          {
            id: 'tel3-q3',
            question: 'Pourquoi le retrait minutieux des éclats de verre sur le rebord du châssis est-il vital ?',
            options: ['Pour la couleur', 'Un seul fragment restant fissure le nouvel écran lors du serrage', 'Pour le réseau 4G', 'Pour augmenter la mémoire'],
            correctIndex: 1,
            explanation: 'Une pression ponctuelle sur un grain de verre sous la dalle OLED/LCD provoque immédiatement des pixels morts ou une fissure.',
          },
        ],
      },
      {
        id: 'tel-ch4',
        number: 4,
        title: 'Connecteur de charge, soudure et réinstallation logicielle',
        duration: '3h30',
        summary:
          'Remplacer une platine de charge USB-C/Micro-USB, nettoyer un port encrassé et diagnostiquer les blocages logiciels.',
        objectives: [
          'Distinguer un port de charge encrassé d’un port dessoudé',
          'Connaître la procédure de soudure à l’air chaud avec flux',
          'Appliquer les bases de sauvegarde et réinitialisation logicielle',
        ],
        imageCaption: 'Chaîne de charge d’un smartphone : du câble USB au circuit PMIC.',
        diagramType: 'phone-charging',
        sections: [
          {
            title: '1. Commencer par le simple avant de souder',
            body: 'Dans près de 40 % des pannes de charge en boutique, le connecteur est simplement bouché par des peluches tassées au fond du port. Utilisez une aiguille très fine ou une pince courbée en plastique (batterie éteinte) pour extraire les débris sans tordre les broches.',
          },
          {
            title: '2. Remplacement de sous-carte (sub-board) vs soudure CMS',
            body: 'Sur la plupart des modèles Android modernes, le connecteur USB-C est monté sur une petite platine secondaire rapide à remplacer. Pour les modèles soudés directement sur carte mère, protégez le micro voisin avec du ruban Kapton avant de chauffer.',
          },
        ],
        keyTakeaways: [
          'Toujours vérifier le câble et le bloc secteur du client avant d’ouvrir le téléphone.',
          'Protéger le microphone MEMS avec du ruban Kapton avant d’utiliser l’air chaud.',
          'Ne jamais utiliser de solvant liquide excessif dans un connecteur micro.',
        ],
        exercise: {
          title: 'Contrôle d’un port USB-C ne tenant plus le câble',
          duration: '20 min',
          materials: ['Loupe ou lampe frontale', 'Testeur USB', 'Cure-dent en bois fin'],
          steps: [
            'Éteignez le téléphone et éclairez le fond du port USB-C.',
            'Extrayez délicatement les peluches tassées sans gratter la languette centrale.',
            'Testez avec un câble neuf et notez la tension (5 V) et l’intensité (1,5–2 A) sur le testeur USB.',
            'Si le câble flotte toujours, planifiez le remplacement de la platine de charge.',
          ],
          expectedResult: 'Diagnostic fiable évitant une soudure inutile.',
        },
        homework: {
          title: 'Devis et rentabilité d’un atelier de quartier',
          prompt: 'Une platine USB-C vous coûte 1 800 FCFA, la colle/consommables 400 FCFA et l’intervention dure 35 minutes. Proposez un prix client réaliste à Abidjan, calculez votre marge brute et expliquez comment justifier la garantie de 30 jours.',
          deliverables: ['Prix de vente et marge brute en FCFA', 'Conditions claires de la garantie 30 jours'],
          modelAnswer: 'Prix client conseillé : 6 000 à 7 000 FCFA (selon modèle). Coût direct : 2 200 FCFA. Marge brute : 3 800 à 4 800 FCFA (soit environ 63 % à 69 % avant loyer/électricité). Garantie 30 jours couvrant la charge normale et le micro, excluant explicitement casse physique, oxydation/eau et utilisation de chargeurs défectueux non certifiés.',
          gradingCriteria: [
            'Calcul correct de la marge brute en FCFA',
            'Prix cohérent avec le marché local',
            'Conditions d’exclusion de garantie professionnelles',
          ],
        },
        quiz: [
          {
            id: 'tel4-q1',
            question: 'Quel ruban résistant à la chaleur protège les micros lors du dessoudage à air chaud ?',
            options: ['Ruban papier', 'Ruban Kapton (polyimide)', 'Scotch transparent', 'Ruban médical'],
            correctIndex: 1,
            explanation: 'Le ruban Kapton résiste aux hautes températures (jusqu’à ~260–300°C) et protège les composants sensibles voisins.',
          },
          {
            id: 'tel4-q2',
            question: 'Quelle tension standard sort d’un chargeur USB classique (non charge rapide) ?',
            options: ['1,2 V', '5 V', '19 V', '48 V'],
            correctIndex: 1,
            explanation: 'La norme USB standard délivre 5 V en courant continu.',
          },
          {
            id: 'tel4-q3',
            question: 'Quelle vérification simple effectuer en premier quand un câble USB ne tient plus en place ?',
            options: ['Changer la carte mère', 'Vérifier et nettoyer les poussières tassées au fond du port', 'Remplacer la caméra', 'Formater le téléphone'],
            correctIndex: 1,
            explanation: 'Les peluches de poche empêchent le connecteur mâle de se verrouiller complètement.',
          },
        ],
      },
    ],
  },

  {
    id: 'couture',
    order: 3,
    code: 'COU',
    title: 'Couture et Mode',
    shortTitle: 'Couture',
    category: 'Artisanat & Services',
    duration: '12 heures',
    level: 'Débutant à pratique',
    description:
      'Apprenez la prise de mesures exacte, le tracé des patrons de base (robe, chemise, pagne moderne), la découpe du tissu wax et les finitions couture haut de gamme.',
    careerOutcomes: [
      'Tailleur / Couturière indépendante',
      'Modéliste prête-à-porter wax',
      'Retoucheur et créateur de tenues sur mesure',
    ],
    imageUrl: SEWING_IMAGE,
    chapters: [
      {
        id: 'cou-ch1',
        number: 1,
        title: 'Atelier, outillage et maîtrise de la machine',
        duration: '2h30',
        summary:
          'Connaître les outils indispensables du modéliste, enfiler une machine industrielle et régler la tension du fil.',
        objectives: [
          'Identifier la fonction de chaque outil (perroquet, craie, ciseaux tailleur, mètre ruban)',
          'Comprendre l’équilibre tension fil supérieur / canette',
          'Réaliser des coutures droites régulières et des points d’arrêt solides',
        ],
        imageUrl: SEWING_IMAGE,
        imageCaption: 'Table de coupe d’un atelier de couture moderne avec règles courbes, ciseaux tailleur en laiton, mètre ruban et machine industrielle.',
        diagramType: 'sewing-tools',
        hotspots: [
          {
            id: 'c-pattern',
            label: 'Règles courbes (perroquet)',
            x: 58,
            y: 45,
            description: 'Permettent de tracer proprement les emmanchures, encolures et courbes de hanches sur papier patron.',
          },
          {
            id: 'c-shears',
            label: 'Ciseaux tailleur',
            x: 42,
            y: 78,
            description: 'Réservés strictement à la coupe du tissu (jamais pour le papier, qui émousse la lame).',
          },
          {
            id: 'c-tape',
            label: 'Mètre ruban souple',
            x: 28,
            y: 65,
            description: 'Indispensable pour prendre les mesures corporelles au millimètre près sans serrer.',
          },
          {
            id: 'c-machine',
            label: 'Machine piqueuse plate',
            x: 80,
            y: 60,
            description: 'Machine industrielle à grande vitesse dédiée au point droit propre et régulier sur coton, wax et lin.',
          },
        ],
        sections: [
          {
            title: '1. Préparer et régler la machine avant chaque tissu',
            body: 'Un fil qui boucle sous le tissu révèle généralement une tension supérieure trop lâche ou un mauvais enfilage. Choisissez toujours l’aiguille adaptée : n° 80/90 pour le coton/wax, n° 70 pour la soie ou la mousseline, n° 100 pour le jean épais.',
          },
          {
            title: '2. Règle des ciseaux et repassage intermédiaire',
            body: 'On repasse chaque couture au fur et à mesure de l’assemblage : c’est le secret d’un vêtement qui tombe impeccablement bien.',
          },
        ],
        keyTakeaways: [
          'Dédier une paire de ciseaux au tissu et une autre au papier.',
          'Faire un essai de tension sur une chute du même tissu avant de piquer la pièce.',
          'Toujours faire 3 points avant / 3 points arrière (point d’arrêt) au début et à la fin d’une couture.',
        ],
        exercise: {
          title: 'Contrôle des points droits et virages à 90°',
          duration: '25 min',
          materials: ['Chute de tissu coton 25 × 25 cm', 'Craie tailleur', 'Règle'],
          steps: [
            'Tracez 3 lignes parallèles espacées de 2 cm et un carré intérieur à la craie.',
            'Piquez les lignes avec un point d’arrêt solide aux extrémités.',
            'Sur le carré, laissez l’aiguille plantée dans le tissu pour pivoter nettement dans les angles.',
            'Vérifiez que l’envers du point est aussi tendu et régulier que l’endroit.',
          ],
          expectedResult: 'Coutures rectilignes à tension équilibrée sans fils lâches.',
        },
        homework: {
          title: 'Diagnostic de 3 défauts de machine à coudre',
          prompt: 'Expliquez la cause probable et la solution rapide pour : (1) fil qui casse fréquemment, (2) boucles sous le tissu, (3) points sautés sur un tissu extensible.',
          deliverables: ['Diagnostic et solution pour chacun des 3 cas'],
          modelAnswer: '1) Fil qui casse : tension trop élevée, fil de mauvaise qualité ou aiguille abîmée -> vérifier le chemin d’enfilage, baisser légèrement la tension et changer l’aiguille. 2) Boucles dessous : mauvais enfilage du fil supérieur (souvent hors des disques de tension) -> réenfiler pied-de-biche relevé. 3) Points sautés sur tissu extensible : aiguille standard trop pointue -> installer une aiguille stretch/jersey à bout rond.',
          gradingCriteria: [
            'Relie correctement le défaut à sa cause mécanique',
            'Mentionne l’enfilage pied-de-biche relevé',
            'Connaît l’aiguille jersey pour tissus extensibles',
          ],
        },
        quiz: [
          {
            id: 'cou1-q1',
            question: 'Pourquoi ne doit-on jamais couper du papier avec ses ciseaux tailleur ?',
            options: ['Le papier salit le tissu', 'Le papier émousse rapidement les lames', 'C’est interdit sur le coton', 'Les ciseaux deviennent trop courts'],
            correctIndex: 1,
            explanation: 'Les fibres minérales du papier émoussent le tranchant, ce qui mâche et tire les fils du tissu lors des coupes suivantes.',
          },
          {
            id: 'cou1-q2',
            question: 'Dans quelle position doit être le pied-de-biche lorsqu’on enfile le fil supérieur ?',
            options: ['Relevé', 'Abaissé', 'Retiré', 'Peu importe'],
            correctIndex: 0,
            explanation: 'Relever le pied-de-biche ouvre les disques de tension pour que le fil s’y loge correctement.',
          },
          {
            id: 'cou1-q3',
            question: 'Quelle aiguille utiliser sur un tissu coton / wax d’épaisseur moyenne ?',
            options: ['Aiguille cuir n°110', 'Aiguille universelle n°80 ou 90', 'Aiguille à laine', 'Aiguille ultra-fine n°60'],
            correctIndex: 1,
            explanation: 'Le numéro 80/90 traverse proprement la toile de coton/wax sans faire de trous visibles.',
          },
        ],
      },
      {
        id: 'cou-ch2',
        number: 2,
        title: 'Prise de mesures précises et tableau de tailles',
        duration: '2h30',
        summary:
          'Prendre les 10 mesures essentielles sans erreur et ajouter les valeurs d’aisance adaptées au style souhaité.',
        objectives: [
          'Prendre tour de poitrine, taille, bassin, carrure et longueurs',
          'Appliquer correctement les marges d’aisance selon la coupe',
          'Convertir les mesures totales en quarts/demis pour le patron',
        ],
        imageCaption: 'Points de repère anatomiques pour une prise de mesures professionnelle.',
        diagramType: 'sewing-measurements',
        sections: [
          {
            title: '1. Les 4 règles d’or de la prise de mesures',
            body: 'La cliente doit se tenir droite, sans contracter les épaules, en portant ses sous-vêtements habituels. Posez un mince ruban élastique autour de la taille naturelle pour obtenir un repère fixe pour toutes les hauteurs.',
            bullets: [
              'Tour de poitrine : partie la plus forte, mètre bien horizontal dans le dos.',
              'Tour de taille : creux le plus fin, sans serrer (glisser un doigt dessous).',
              'Tour de hanches/bassin : partie la plus large environ 20–22 cm sous la taille.',
              'Aisance standard robe ajustée : +2 à +4 cm sur le tour de poitrine ; robe ample : +8 à +12 cm.',
            ],
          },
        ],
        keyTakeaways: [
          'Toujours vérifier que le mètre ruban reste parallèle au sol dans le dos.',
          'Écrire les mesures immédiatement dans un cahier client avec la date et le croquis du modèle.',
          'Ne jamais oublier de rajouter la marge de couture (1 à 1,5 cm) au moment de la coupe.',
        ],
        exercise: {
          title: 'Fiche de mesures et calcul en quarts',
          duration: '20 min',
          materials: ['Mètre ruban', 'Carnet client'],
          steps: [
            'Prenez ou simulez : Poitrine 96 cm, Taille 76 cm, Bassin 104 cm.',
            'Ajoutez +4 cm d’aisance sur chaque tour.',
            'Divisez chaque résultat par 4 pour préparer un quart de patron devant/dos.',
            'Ajoutez +1,5 cm de marge de couture sur le côté.',
          ],
          expectedResult: 'Quarts avec aisance : Poitrine 25 cm, Taille 20 cm, Bassin 27 cm (+1,5 cm marge couture).',
        },
        homework: {
          title: 'Corriger une coupe trop serrée',
          prompt: 'Une cliente mesure 102 cm de bassin mais votre modèle de jupe droite a été coupé exactement à 102 cm sans aisance ni marge d’aisance marche. Que va-t-il se passer et quelles valeurs exactes auriez-vous dû prévoir ?',
          deliverables: ['Conséquences au porter', 'Valeurs corrigées (aisance + marge couture + fente)'],
          modelAnswer: 'La jupe formera des plis horizontaux disgracieux, remontera en marchant et risque de craquer sur la couture arrière. Il fallait prévoir au moins +4 cm d’aisance (106 cm, soit 26,5 cm par quart) + 1,5 cm de marge de couture sur chaque côté, et ajouter une fente d’aisance arrière de 15 à 18 cm pour permettre de marcher naturellement.',
          gradingCriteria: [
            'Explique les plis et la gêne à la marche',
            'Donne l’aisance correcte (+4 cm minimum)',
            'Pense à la fente d’aisance arrière',
          ],
        },
        quiz: [
          {
            id: 'cou2-q1',
            question: 'Pourquoi place-t-on un ruban à la taille avant de mesurer la hauteur taille-bassin ?',
            options: ['Pour décorer', 'Pour disposer d’un repère horizontal fixe et précis', 'Pour serrer la cliente', 'Pour remplacer la craie'],
            correctIndex: 1,
            explanation: 'Le ruban stabilise le point de départ exact de toutes les mesures verticales (dos, devant, jupe).',
          },
          {
            id: 'cou2-q2',
            question: 'Si le tour de hanches avec aisance est de 108 cm, quelle largeur mesure un quart du patron ?',
            options: ['54 cm', '27 cm', '36 cm', '21,6 cm'],
            correctIndex: 1,
            explanation: '108 ÷ 4 = 27 cm pour un quart (demi-devant ou demi-dos).',
          },
          {
            id: 'cou2-q3',
            question: 'Quelle est la différence entre aisance et valeur de couture ?',
            options: ['C’est la même chose', 'L’aisance permet de bouger ; la valeur de couture sert à assembler les pièces', 'L’aisance sert uniquement aux manches', 'La valeur de couture se retire sur le papier'],
            correctIndex: 1,
            explanation: 'L’aisance détermine le confort et le tombé du vêtement fini ; la valeur de couture (1–1,5 cm) est consommée par l’assemblage.',
          },
        ],
      },
      {
        id: 'cou-ch3',
        number: 3,
        title: 'Tracé du patron de base et découpe sur tissu wax',
        duration: '3h30',
        summary:
          'Tracer un buste de base équilibré, respecter le droit-fil du tissu et positionner les motifs pagne/wax harmonieusement.',
        objectives: [
          'Construire le cadre rectangulaire d’un corsage devant/dos',
          'Repérer le droit-fil parallèle à la lisière du tissu',
          'Couper un tissu wax à grands motifs sans décalage disgracieux',
        ],
        imageCaption: 'Construction géométrique d’un patron de corsage de base avec repères de pince et droit-fil.',
        diagramType: 'sewing-pattern',
        sections: [
          {
            title: '1. Le droit-fil : la garantie d’un vêtement qui ne vrille pas',
            body: 'Couper de travers fait tourner la robe ou la manche autour du bras après lavage. Placez toujours la ligne verticale du patron strictement parallèle à la lisière (bord tissé fini) du coupon.',
          },
          {
            title: '2. Sublimer les motifs wax',
            body: 'Le tissu pagne wax possède des motifs géométriques ou floraux forts. Centrez toujours le motif principal sur le milieu devant et vérifiez le sens des dessins (têtes/fleurs vers le haut) avant de donner le premier coup de ciseaux.',
          },
        ],
        keyTakeaways: [
          'Plier toujours le tissu endroit contre endroit pour tracer sur l’envers.',
          'Marquer tous les crans de montage (taille, hanches, milieu) dès la découpe.',
          'Centrer les motifs wax au milieu devant valorise instantanément une création.',
        ],
        exercise: {
          title: 'Placement économe sur coupon 2 yards (1,80 m)',
          duration: '30 min',
          materials: ['Papier patron', 'Épingles', 'Ciseaux papier'],
          steps: [
            'Dessinez un cadre représentant un tissu plié en deux (largeur pliée 60 cm × longueur 180 cm).',
            'Positionnez le milieu devant « au pli » côté pliure.',
            'Positionnez les deux demi-dos avec +2 cm de croisure/fermeture éclair côté lisière.',
            'Ajoutez 1,5 cm de marge sur côtés/épaules et 3 cm pour l’ourlet du bas.',
          ],
          expectedResult: 'Plan de coupe optimisé avec peu de chutes et motifs alignés.',
        },
        homework: {
          title: 'Calcul de métrage pour une robe évasée',
          prompt: 'Vous devez réaliser une robe courte (longueur 105 cm) + deux manches courtes (30 cm) dans un pagne wax de 115 cm de large. Calculez la longueur totale minimale en mètres (avec marges d’ourlet et alignement motif) et précisez le conseil d’entretien avant la coupe.',
          deliverables: ['Calcul détaillé du métrage', 'Conseil de prélavage / repassage du coton wax'],
          modelAnswer: 'Longueur robe finie 105 cm + ourlet/épaules 8 cm = 113 cm. Si la largeur le permet, les deux demi-manches demandent ~35–40 cm. Pour pouvoir centrer le motif et gérer la largeur du bas évasé, prévoir 2 à 2,5 mètres (soit 3 yards ≈ 2,70 m pour plus de sécurité). Avant la coupe, conseiller de laver ou repasser à la vapeur le wax afin de retirer l’apprêt et anticiper un léger rétrécissement (2 à 3 %).',
          gradingCriteria: [
            'Calcule correctement longueurs + marges',
            'Intègre la largeur utile pour l’évasé',
            'Mentionne le prélavage / retrait du coton',
          ],
        },
        quiz: [
          {
            id: 'cou3-q1',
            question: 'Qu’est-ce que le droit-fil d’un tissu ?',
            options: ['La couture du bas', 'La direction parallèle à la lisière du tissu', 'La diagonale à 45°', 'L’étiquette du rouleau'],
            correctIndex: 1,
            explanation: 'Le fil de chaîne parallèle à la lisière est le plus solide et le moins extensible : il assure le bon tombé du vêtement.',
          },
          {
            id: 'cou3-q2',
            question: 'Comment pose-t-on le bord « milieu devant » d’un patron sur un tissu plié ?',
            options: ['Sur le pli exact du tissu', 'À 10 cm du pli', 'En travers du coin', 'Sur la lisière ouverte'],
            correctIndex: 0,
            explanation: 'Poser le milieu devant exactement sur le pli évite d’avoir une couture inutile au centre de la poitrine.',
          },
          {
            id: 'cou3-q3',
            question: 'Quelle marge prévoit-on généralement pour un ourlet propre de robe ?',
            options: ['0,2 cm', '3 à 4 cm', '15 cm', '0 cm'],
            correctIndex: 1,
            explanation: '3 à 4 cm permettent un double repli net qui donne du poids et un tombé élégant au bas de la robe.',
          },
        ],
      },
      {
        id: 'cou-ch4',
        number: 4,
        title: 'Assemblage, pose de fermeture invisible et finitions',
        duration: '3h30',
        summary:
          'Assembler un vêtement dans l’ordre logique, surfiler proprement et poser une fermeture éclair invisible avec un rendu boutique.',
        objectives: [
          'Suivre la gamme de montage d’un vêtement sans devoir découdre',
          'Poser une fermeture éclair invisible bien alignée',
          'Maîtriser les finitions (parementure, biais, ourlet invisible)',
        ],
        imageCaption: 'Ordre logique d’assemblage et finitions intérieures haut de gamme.',
        diagramType: 'sewing-assembly',
        sections: [
          {
            title: '1. Gamme de montage standard',
            body: 'Respecter l’ordre d’assemblage fait gagner la moitié du temps : (1) coudre et repasser les pinces, (2) assembler les épaules, (3) poser les finitions d’encolure (parementure ou biais), (4) poser la fermeture invisible, (5) assembler les côtés, (6) monter les manches, (7) faire l’ourlet.',
          },
          {
            title: '2. Le secret d’un rendu couture',
            body: 'Repassez la spirale de la fermeture éclair invisible à plat avant couture et utilisez un pied spécial fermeture invisible. Au contrôle final, coupez tous les fils flottants au ras du tissu.',
          },
        ],
        keyTakeaways: [
          'Surfiler ou utiliser des coutures anglaises pour éviter l’effilochage au lavage.',
          'Faire correspondre les coutures de taille de part et d’autre de la fermeture éclair.',
          'L’inspection finale des fils et du repassage fait la réputation de votre atelier.',
        ],
        exercise: {
          title: 'Contrôle qualité d’une robe finie',
          duration: '20 min',
          materials: ['Vêtement cousu ou croquis', 'Fiche qualité'],
          steps: [
            'Vérifiez la symétrie des épaules et des emmanchures.',
            'Testez la fluidité d’ouverture/fermeture du zip invisible sur toute la longueur.',
            'Vérifiez l’horizontalité de l’ourlet et la propreté des surjets intérieurs.',
            'Notez les 2 retouches de finition prioritaires avant livraison.',
          ],
          expectedResult: 'Grille de contrôle qualité niveau prêt-à-porter.',
        },
        homework: {
          title: 'Fixer le prix d’une tenue sur mesure',
          prompt: 'Une robe en wax demande : tissu fourni par la cliente, doublure 2 500 FCFA, fermeture et fils 1 000 FCFA, et 6 heures de travail. Comment calculez-vous un tarif juste couvrant vos frais et votre temps ? Présentez votre devis détaillé.',
          deliverables: ['Détail des coûts directs', 'Rémunération horaire et prix final proposé'],
          modelAnswer: 'Fournitures (doublure + zip + fil) : 3 500 FCFA. Charges atelier (électricité, entretien machine, amortissement) estimées à 1 500 FCFA. Main-d’œuvre (6 h × 1 500 FCFA/h) : 9 000 FCFA. Marge de sécurité/bénéfice atelier : 2 000 FCFA. Prix client recommandé : 16 000 FCFA (acompte de 50 % à la commande, solde à la livraison après essayage).',
          gradingCriteria: [
            'Intègre fournitures et charges atelier',
            'Valorise honnêtement le temps de travail',
            'Propose un acompte sécurisant la trésorerie',
          ],
        },
        quiz: [
          {
            id: 'cou4-q1',
            question: 'Quelle étape réalise-t-on généralement en premier lors du montage d’un buste ?',
            options: ['L’ourlet du bas', 'Les pinces poitrine/taille', 'Couper les fils finaux', 'Repasser le vêtement fini'],
            correctIndex: 1,
            explanation: 'Coudre et repasser les pinces à plat en premier permet d’obtenir un volume exact avant d’assembler épaules et côtés.',
          },
          {
            id: 'cou4-q2',
            question: 'À quoi sert une couture anglaise ou un surfilage ?',
            options: ['Alourdir le vêtement', 'Empêcher le bord brut du tissu de s’effilocher au lavage', 'Rétrécir la taille', 'Remplacer la fermeture'],
            correctIndex: 1,
            explanation: 'Les finitions intérieures protègent les bords coupés contre l’usure et garantissent un vêtement durable.',
          },
          {
            id: 'cou4-q3',
            question: 'Quel pied-de-biche assure un rendu totalement caché sur un zip invisible ?',
            options: ['Le pied à froncer', 'Le pied spécial fermeture invisible', 'Le pied standard large', 'Aucun pied'],
            correctIndex: 1,
            explanation: 'Ses rainures écartent délicatement la spirale du zip afin que l’aiguille pique juste au ras des dents.',
          },
        ],
      },
    ],
  },

  {
    id: 'patisserie',
    order: 4,
    code: 'PAT',
    title: 'Pâtisserie et Restauration',
    shortTitle: 'Pâtisserie',
    category: 'Artisanat & Services',
    duration: '12 heures',
    level: 'Débutant à pratique',
    description:
      'Maîtrisez la pesée de précision, les pâtes de base, le feuilletage, les crèmes pâtissières, la cuisson, l’hygiène alimentaire HACCP et le calcul du coût matière.',
    careerOutcomes: [
      'Pâtissier artisan ou traiteur événementiel',
      'Gérant de kiosque viennoiserie / jus',
      'Cuisinier en restauration rapide de qualité',
    ],
    imageUrl: PASTRY_IMAGE,
    chapters: [
      {
        id: 'pat-ch1',
        number: 1,
        title: 'Ingrédients fondamentaux et pesée de précision',
        duration: '2h30',
        summary:
          'Comprendre le rôle exact de la farine, du sucre, du beurre, des œufs et de la levure pour réussir toutes vos recettes de façon régulière.',
        objectives: [
          'Peser systématiquement au gramme près avec balance numérique',
          'Différencier farine T45/T55, levure chimique et levure boulangère',
          'Utiliser la méthode du pourcentage boulanger',
        ],
        imageUrl: PASTRY_IMAGE,
        imageCaption: 'Poste de pâtisserie artisanale : croissants laminés, balance numérique de précision, poche à douille, cacao et tartelettes aux fruits tropicaux.',
        diagramType: 'pastry-ingredients',
        hotspots: [
          {
            id: 'p-croissant',
            label: 'Pâte levée feuilletée',
            x: 24,
            y: 55,
            description: 'Croissants façonnés avant pousse finale (26–28°C). Le feuilletage demande un beurre bien froid pour éviter de fondre entre les couches.',
          },
          {
            id: 'p-scale',
            label: 'Balance numérique',
            x: 57,
            y: 53,
            description: 'En pâtisserie, la précision est une science : une erreur de 15 g de levure ou de beurre change toute la texture.',
          },
          {
            id: 'p-piping',
            label: 'Poche à douille & crème',
            x: 80,
            y: 52,
            description: 'Permet un garnissage propre, régulier et rapide des choux, tartelettes et gâteaux d’anniversaire.',
          },
          {
            id: 'p-cocoa',
            label: 'Cacao local tamisé',
            x: 20,
            y: 80,
            description: 'Tamiser farine et cacao évite les grumeaux et incorpore de l’air pour une texture plus légère.',
          },
        ],
        sections: [
          {
            title: '1. Chaque ingrédient a une fonction chimique précise',
            body: 'Contrairement à la cuisine salée où l’on peut improviser, la pâtisserie exige des proportions exactes : la farine construit le squelette (gluten/amidon), les œufs lient et émulsionnent, le sucre dore et retient l’humidité, le beurre apporte fondant et arômes.',
            bullets: [
              'Levure chimique : action rapide à la chaleur (cakes, génoises, muffins).',
              'Levure boulangère : micro-organismes vivants qui fermentent avant cuisson (brioches, pains, croissants).',
              'Ne jamais mettre le sel directement en contact avec la levure boulangère !',
            ],
          },
        ],
        keyTakeaways: [
          'Toujours préparer la « mise en place » (ingrédients pesés) avant de mélanger.',
          'Respecter le grammage d’un œuf moyen (50 g sans coquille).',
          'En climat chaud, travailler les pâtes riches en beurre dans un endroit frais.',
        ],
        exercise: {
          title: 'Adapter une recette pour une commande événementielle',
          duration: '20 min',
          materials: ['Calculatrice', 'Fiche recette'],
          scenario: 'Une recette de cake au citron pour 6 personnes utilise : 200 g farine, 150 g sucre, 120 g beurre, 3 œufs (150 g), 8 g levure chimique.',
          steps: [
            'Calculez le coefficient multiplicateur pour servir 30 personnes.',
            'Multipliez chaque ingrédient avec précision (en grammes).',
            'Vérifiez le poids total de la pâte crue obtenue.',
            'Notez pourquoi on pèse les œufs plutôt que de compter « à l’œil ».',
          ],
          expectedResult: 'Coefficient ×5 : 1 000 g farine, 750 g sucre, 600 g beurre, 750 g œufs (15 moyens), 40 g levure chimique.',
        },
        homework: {
          title: 'Correction d’une brioche ratée',
          prompt: 'Un apprenti a versé du lait brûlant (65°C) sur sa levure boulangère fraîche puis a ajouté le sel par-dessus. Sa pâte n’a jamais levé. Expliquez les deux erreurs fatales et la procédure correcte.',
          deliverables: ['Explication des deux erreurs', 'Protocole exact de pétrissage et pousse'],
          modelAnswer: 'Erreur 1 : la levure boulangère est un organisme vivant détruit dès 45–50°C ; le lait brûlant l’a tuée. Erreur 2 : le sel en contact direct déshydrate et bloque l’activité de la levure. Procédure correcte : utiliser du lait tiède (28–32°C max), diluer la levure dans le liquide, placer le sel à l’opposé dans le bol sous la farine, pétrir jusqu’à ce que la pâte se décolle puis laisser pousser couvert à température ambiante (26–28°C).',
          gradingCriteria: [
            'Explique la destruction thermique de la levure',
            'Explique l’action inhibitrice du sel',
            'Indique la bonne température de pousse et de liquide',
          ],
        },
        quiz: [
          {
            id: 'pat1-q1',
            question: 'À partir de quelle température la levure boulangère est-elle détruite ?',
            options: ['10°C', '45–50°C', '100°C seulement', 'Elle résiste jusqu’à 200°C'],
            correctIndex: 1,
            explanation: 'Au-delà de 45–50°C, les cellules de levure meurent et la pâte ne gonflera plus.',
          },
          {
            id: 'pat1-q2',
            question: 'Quel ingrédient pèse environ 50 g sans coquille dans les fiches professionnelles ?',
            options: ['Un œuf moyen', 'Une gousse de vanille', 'Un sachet de sucre vanillé', 'Une pincée de sel'],
            correctIndex: 0,
            explanation: 'En pâtisserie, on compte 50 g par œuf moyen (30 g blanc + 20 g jaune).',
          },
          {
            id: 'pat1-q3',
            question: 'Pourquoi tamise-t-on le cacao et la farine avant mélange ?',
            options: ['Pour refroidir le four', 'Pour éliminer les grumeaux et aérer la poudre', 'Pour sucrer davantage', 'Pour réduire le poids'],
            correctIndex: 1,
            explanation: 'Le tamisage garantit une pâte lisse, homogène et plus légère.',
          },
        ],
      },
      {
        id: 'pat-ch2',
        number: 2,
        title: 'Pâtes de base, feuilletage et maîtrise de la cuisson',
        duration: '3h00',
        summary:
          'Réussir pâte sucrée, pâte à choux et détrempe feuilletée même sous climat tropical grâce au contrôle de la température.',
        objectives: [
          'Distinger sablage et crémage pour les fonds de tarte',
          'Appliquer le temps de repos au froid entre les tours de feuilletage',
          'Ajuster chaleur tournante vs sole/voûte selon le produit',
        ],
        imageCaption: 'Courbe de température et étapes de pliage d’une pâte feuilletée à 27 couches.',
        diagramType: 'pastry-lamination',
        sections: [
          {
            title: '1. La règle du froid pour le beurre',
            body: 'En Côte d’Ivoire, si le beurre ramollit trop pendant le tourage, il s’incorpore dans la pâte et détruit le feuilletage. Alternez toujours 1 tour simple / 1 tour double avec 30 minutes de repos au réfrigérateur (4°C).',
          },
          {
            title: '2. Repères de cuisson au four',
            body: 'Préchauffez systématiquement votre four 15 minutes avant enfournement : un gâteau enfourné dans un four tiède s’affaisse. Tartes : 170–180°C ; Croissants/viennoiseries : 185–195°C ; Meringues : 90–100°C.',
          },
        ],
        keyTakeaways: [
          'Ne jamais trop pétrir une pâte sucrée ou brisée : cela active le gluten et la rétracte à la cuisson.',
          'Surveiller le feuilletage au froid évite que le beurre ne s’échappe dans le four.',
          'La lame de couteau sèche indique la cuisson à cœur d’un gâteau moelleux.',
        ],
        exercise: {
          title: 'Contrôle thermique d’une cuisson de tartelettes',
          duration: '20 min',
          materials: ['Thermomètre de four (recommandé)', 'Carnet recette'],
          steps: [
            'Décrivez la différence entre pâte sablée (sablage) et pâte brisée.',
            'Planifiez les temps de repos froid pour 2 tours doubles de feuilletage.',
            'Écrivez la température et la durée de cuisson cible pour un fond de tarte à blanc.',
          ],
          expectedResult: 'Fiche technique claire adaptée aux cuisines chaudes.',
        },
        homework: {
          title: 'Résoudre une tarte qui rétrécit à la cuisson',
          prompt: 'Vos fonds de tarte rétrécissent systématiquement de 2 cm sur les bords dans le four. Identifiez 3 causes techniques et donnez les corrections exactes.',
          deliverables: ['3 causes techniques', '3 gestes correctifs concrets'],
          modelAnswer: 'Causes : (1) pâte trop pétrie qui a développé de l’élasticité (gluten), (2) absence de repos au froid avant enfournement, (3) étirement excessif lors du fonçage dans le cercle. Corrections : arrêter le mélange dès homogénéité, laisser reposer la pâte foncée 30–45 min au réfrigérateur (ou 15 min au congélateur), piquer le fond et utiliser des billes/poids de cuisson à 175°C.',
          gradingCriteria: [
            'Mentionne l’élasticité du gluten',
            'Insiste sur le repos au froid avant four',
            'Propose des gestes de fonçage doux',
          ],
        },
        quiz: [
          {
            id: 'pat2-q1',
            question: 'Pourquoi laisse-t-on reposer un fond de tarte au frais avant de l’enfourner ?',
            options: ['Pour sucrer la pâte', 'Pour figer le beurre et détendre le gluten afin d’éviter la rétractation', 'Pour sécher les fruits', 'Pour faire lever la levure'],
            correctIndex: 1,
            explanation: 'Le froid stabilise les matières grasses et permet au bord de tarte de garder une hauteur régulière.',
          },
          {
            id: 'pat2-q2',
            question: 'À quelle température cuit-on classiquement des croissants bien feuilletés ?',
            options: ['90°C', '185–195°C', '270°C', '110°C'],
            correctIndex: 1,
            explanation: 'Une chaleur vive autour de 190°C crée la vapeur interne qui fait gonfler et feuilleter instantanément les couches.',
          },
          {
            id: 'pat2-q3',
            question: 'Que se passe-t-il si le beurre fond dans la pâte pendant le tourage ?',
            options: ['Le croissant devient plus feuilleté', 'Les couches fusionnent et le produit devient lourd et gras', 'La cuisson est plus rapide', 'Rien ne change'],
            correctIndex: 1,
            explanation: 'Pour feuilletage aérien, beurre et détrempe doivent rester distincts et de fermeté similaire.',
          },
        ],
      },
      {
        id: 'pat-ch3',
        number: 3,
        title: 'Crèmes pâtissières, ganaches et dressage',
        duration: '3h00',
        summary:
          'Réaliser une crème pâtissière sans grumeaux, une ganache montée équilibrée et un dressage soigné mettant en valeur mangue, ananas et cacao.',
        objectives: [
          'Maîtriser la cuisson et le refroidissement rapide de la crème pâtissière',
          'Équilibrer chocolat et crème chaude pour une ganache lisse',
          'Réussir un pochage régulier pour une présentation commerciale',
        ],
        imageCaption: 'Équilibres matières et températures des crèmes de pâtisserie.',
        diagramType: 'pastry-creams',
        sections: [
          {
            title: '1. La sécurité microbienne des crèmes aux œufs',
            body: 'La crème pâtissière contient lait et œufs : portez-la à ébullition 1 à 2 minutes (pasteurisation de l’amidon), filmez immédiatement « au contact » pour éviter la croûte et refroidissez rapidement sous 4°C.',
          },
          {
            title: '2. Ganache chocolat réussie',
            body: 'Versez la crème bouillante en 3 fois sur le chocolat noir haché en émulsionnant au centre avec une maryse (sans incorporer d’air). Ratio classique ganache enrobage/tarte chocolat noir : 100 g chocolat pour 100 g crème.',
          },
        ],
        keyTakeaways: [
          'Toujours filmer la crème pâtissière au contact dès la sortie du feu.',
          'Ne jamais laisser une crème aux œufs à température ambiante plus de 2 heures.',
          'Valoriser les produits ivoiriens (cacao, mangue, coco, gingembre doux) crée une signature unique.',
        ],
        exercise: {
          title: 'Ratio ganache et planification du refroidissement',
          duration: '20 min',
          materials: ['Calculatrice', 'Fiche atelier'],
          steps: [
            'Calculez les quantités pour 600 g de ganache chocolat noir (1:1).',
            'Listez les 3 étapes de refroidissement sûr d’une crème pâtissière chaude.',
            'Proposez un décor simple utilisant des fruits locaux (mangue fraîche, zeste de citron vert).',
          ],
          expectedResult: '300 g chocolat noir + 300 g crème + méthode HACCP refroidissement rapide.',
        },
        homework: {
          title: 'Valoriser une tartelette mangue-cacao signature',
          prompt: 'Composez une fiche technique rapide pour une tartelette signature de Côte d’Ivoire (base, garniture, finition visuelle) et indiquez son temps de conservation maximal au réfrigérateur.',
          deliverables: ['Composition 3 couches', 'Conservation et allergènes à signaler'],
          modelAnswer: 'Base : pâte sucrée croustillante au cacao amer. Garniture : fine couche de ganache chocolat noir 65 % + crème pâtissière vanille légère refroidie. Finition : éventail de mangue fraîche nappée légèrement pour briller + zeste de citron vert. Conservation maximale : 24 à 36 heures à +4°C max. Allergènes principaux : gluten, œufs, lait (et fruits à coque si amandes utilisées).',
          gradingCriteria: [
            'Équilibre textures et saveurs locales',
            'Respect strict de la chaîne du froid (+4°C)',
            'Identifie les allergènes majeurs',
          ],
        },
        quiz: [
          {
            id: 'pat3-q1',
            question: 'Que signifie « filmer au contact » pour une crème pâtissière ?',
            options: ['Poser le film sur les bords du plat', 'Coller le film plastique directement sur la surface de la crème', 'Mettre au four filmé', 'Mélanger le film dans la crème'],
            correctIndex: 1,
            explanation: 'Filmer au contact empêche l’air d’oxyder la surface et évite la formation d’une peau sèche épaisse.',
          },
          {
            id: 'pat3-q2',
            question: 'À quelle température maximale doit-on conserver les pâtisseries à la crème ?',
            options: ['25°C', '15°C', '4°C maximum', '37°C'],
            correctIndex: 2,
            explanation: 'Entre +1°C et +4°C, la multiplication des bactéries est fortement ralentie.',
          },
          {
            id: 'pat3-q3',
            question: 'Pour une ganache lisse et brillante, comment verse-t-on la crème chaude sur le chocolat ?',
            options: ['En une fois en fouettant violemment', 'En 3 fois en émulsionnant doucement du centre vers l’extérieur', 'Avec un peu d’eau froide', 'On fait bouillir le chocolat à sec'],
            correctIndex: 1,
            explanation: 'L’incorporation progressive crée une émulsion stable entre le beurre de cacao et l’eau de la crème sans trancher.',
          },
        ],
      },
      {
        id: 'pat-ch4',
        number: 4,
        title: 'Hygiène HACCP, coût matière et rentabilité',
        duration: '3h30',
        summary:
          'Appliquer les règles strictes d’hygiène en laboratoire alimentaire et calculer le prix de vente rentable de vos gâteaux et plats.',
        objectives: [
          'Appliquer la marche en avant et le lavage régulier des mains',
          'Calculer le coût matière d’une recette et le coefficient multiplicateur',
          'Fixer un prix de vente rentable incluant emballages et pertes',
        ],
        imageCaption: 'Organisation hygiène HACCP et formule de rentabilité pâtisserie.',
        diagramType: 'pastry-hygiene',
        sections: [
          {
            title: '1. La méthode des 5 M (hygiène HACCP)',
            body: 'Maîtrisez les 5 sources de contamination : Main-d’œuvre (charlotte, ongles courts, lavage mains), Matériel (inox nettoyé/désinfecté), Matières premières (contrôle DLC et chaîne du froid), Milieu (plans propres séparés), Méthode (ne jamais recongeler un produit décongelé).',
          },
          {
            title: '2. Calculer son prix de vente (coefficient)',
            body: 'En pâtisserie artisanale, le coût matière (ingrédients + boîte/support) ne doit idéalement pas dépasser 25 à 33 % du prix de vente HT. Un coefficient de 3 à 3,5 permet de payer gaz/électricité, transport, salaire et bénéfice.',
          },
        ],
        keyTakeaways: [
          'Séparer toujours les zones « sale » (cartons, œufs crus) et « propre » (dressage).',
          'Ne jamais oublier le coût de la boîte pâtissière et du ruban dans le calcul du prix.',
          'Un produit vendu à perte même très populaire épuise votre trésorerie.',
        ],
        exercise: {
          title: 'Calcul de rentabilité d’un lot de 20 tartelettes',
          duration: '25 min',
          materials: ['Calculatrice', 'Tableau de coûts'],
          scenario: 'Ingrédients totaux : 6 000 FCFA. Boîtes & caissettes : 1 500 FCFA. Gaz/électricité estimé : 1 000 FCFA.',
          steps: [
            'Calculez le coût total direct du lot puis le coût unitaire par tartelette.',
            'Appliquez un coefficient de 2,8 sur le coût matière unitaire pour trouver le prix de vente conseillé.',
            'Calculez le bénéfice brut total si vous vendez les 20 pièces.',
          ],
          expectedResult: 'Coût direct = 8 500 FCFA (425 FCFA/u). Prix vente conseillé ≈ 1 200 FCFA/u (soit 24 000 FCFA de CA et 15 500 FCFA de marge avant salaire).',
        },
        homework: {
          title: 'Plan de lancement d’un service de gâteaux sur commande',
          prompt: 'Un gâteau d’anniversaire 12 parts vous coûte 7 500 FCFA en ingrédients + boîte + électricité. Fixez votre prix de vente, expliquez la règle d’acompte à la commande et donnez 3 règles d’hygiène visibles qui rassurent vos clients.',
          deliverables: ['Prix de vente et marge', 'Politique d’acompte', '3 preuves d’hygiène'],
          modelAnswer: 'Prix de vente conseillé : 22 000 à 25 000 FCFA (marge brute ~14 500 à 17 500 FCFA couvrant main-d’œuvre, matériel et livraison). Exiger 50 % d’acompte à la commande (non remboursable à moins de 48h) pour financer les ingrédients frais. Preuves d’hygiène : (1) boîte pâtissière fermée scellée avec étiquette date de fabrication, (2) photos propres avec gants/charlotte lors du dressage, (3) respect strict de la livraison réfrigérée/fraîche.',
          gradingCriteria: [
            'Fixe un prix rentable couvrant temps et frais',
            'Sécurise la trésorerie par l’acompte',
            'Relie hygiène et confiance commerciale',
          ],
        },
        quiz: [
          {
            id: 'pat4-q1',
            question: 'Que signifie ne jamais « rompre la chaîne du froid » ?',
            options: ['Ne jamais utiliser de glace', 'Maintenir les aliments sensibles constamment au frais sans remontée de température', 'Congeler le pain chaud', 'Laver le frigo à l’eau chaude'],
            correctIndex: 1,
            explanation: 'Toute hausse de température prolongée réveille la prolifération bactérienne dans les produits frais.',
          },
          {
            id: 'pat4-q2',
            question: 'Quelle part du prix de vente le coût matière (ingrédients + emballage) vise-t-il idéalement en pâtisserie ?',
            options: ['90 %', '25 % à 35 %', '5 %', '110 %'],
            correctIndex: 1,
            explanation: 'Maintenir le coût matière autour de 30 % laisse la marge nécessaire pour couvrir énergie, salaires, loyer et bénéfice.',
          },
          {
            id: 'pat4-q3',
            question: 'Est-il autorisé de recongeler une crème ou viande déjà décongelée ?',
            options: ['Oui si on ajoute du sucre', 'Non, jamais (risque sanitaire élevé)', 'Oui une seule fois', 'Seulement le dimanche'],
            correctIndex: 1,
            explanation: 'La décongélation multiplie les bactéries ; recongeler sans cuisson complète présente un risque grave d’intoxication.',
          },
        ],
      },
    ],
  },

  {
    id: 'electricite',
    order: 6,
    code: 'ELE',
    title: 'Électricité Bâtiment',
    shortTitle: 'Électricité',
    category: 'Technique',
    duration: '14 heures',
    level: 'Débutant à pratique',
    description:
      'Maîtrisez la norme domestique 220V/50Hz, le câblage d’un tableau électrique (disjoncteurs et différentiel 30 mA), la mise à la terre, l’éclairage et le diagnostic à la pince ampèremétrique.',
    careerOutcomes: [
      'Électricien bâtiment qualifié',
      'Technicien de dépannage domestique',
      'Installateur de tableaux et éclairage LED',
    ],
    imageUrl: ELECTRICITY_IMAGE,
    chapters: [
      {
        id: 'ele-ch1',
        number: 1,
        title: 'Anatomie du tableau électrique et code couleur',
        duration: '3h30',
        summary:
          'Identifier chaque organe d’un tableau résidentiel (interrupteur différentiel 30 mA, disjoncteurs divisionnaires, borniers Neutre et Terre) et respecter strictement les couleurs réglementaires.',
        objectives: [
          'Distinger le rôle du différentiel (protection des personnes) et du disjoncteur (protection des câbles)',
          'Mémoriser les couleurs normalisées : Rouge/Marron (Phase), Bleu (Neutre), Vert/Jaune (Terre)',
          'Lire les calibres usuels (10 A, 16 A, 20 A, 32 A)',
        ],
        imageUrl: ELECTRICITY_IMAGE,
        imageCaption: 'Tableau électrique résidentiel câblé proprement : bornier PE vert/jaune à gauche, bornier Neutre bleu à droite, différentiel central et disjoncteurs modulaires.',
        diagramType: 'elec-panel',
        hotspots: [
          {
            id: 'e-pe',
            label: 'Bornier de terre (PE)',
            x: 28,
            y: 44,
            description: 'Collecte tous les conducteurs vert/jaune reliés aux carcasses métalliques et prises, puis descend vers le piquet de terre.',
          },
          {
            id: 'e-rcd',
            label: 'Interrupteur différentiel',
            x: 50,
            y: 46,
            description: 'Détecte toute fuite de courant vers la terre (≥ 30 mA) et coupe instantanément le circuit pour sauver les vies.',
          },
          {
            id: 'e-cb',
            label: 'Disjoncteurs divisionnaires',
            x: 47,
            y: 23,
            description: 'Protègent chaque circuit contre les courts-circuits et surcharges (10 A éclairage, 16 A prises, 20 A clim/frigo).',
          },
          {
            id: 'e-n',
            label: 'Bornier Neutre (N)',
            x: 73,
            y: 44,
            description: 'Regroupe les retours bleu ciel. Ne jamais mélanger le neutre de deux rangées différentielles distinctes.',
          },
          {
            id: 'e-clamp',
            label: 'Pince ampèremétrique',
            x: 63,
            y: 83,
            description: 'Mesure l’intensité en ampères autour d’un seul fil (phase) sans couper ni dénuder le circuit.',
          },
        ],
        sections: [
          {
            title: '1. Protection des personnes vs protection du matériel',
            body: 'Un disjoncteur magnéto-thermique classique (16 A) ne protège PAS un humain d’une électrocution : il faut 30 mA (0,03 A) seulement pour être mortel ! Seul l’interrupteur différentiel haute sensibilité 30 mA détecte la fuite et coupe en moins de 40 ms.',
          },
          {
            title: '2. Code couleur obligatoire des conducteurs',
            body: 'Respecter les couleurs sauve des vies lors des dépannages futurs.',
            bullets: [
              'Bleu clair : exclusivement réservé au Neutre (N).',
              'Vert/Jaune : exclusivement réservé à la Terre de protection (PE).',
              'Rouge, marron ou noir : réservé à la Phase (L) et aux retours lampe (orange/violet).',
            ],
          },
        ],
        keyTakeaways: [
          'Différentiel 30 mA = protège les personnes ; Disjoncteur = protège les fils et appareils.',
          'Ne jamais utiliser un fil vert/jaune pour faire passer une phase ou un neutre.',
          'Tester le bouton « T » du différentiel régulièrement.',
        ],
        exercise: {
          title: 'Repérage et association calibre / section',
          duration: '25 min',
          materials: ['Schéma du tableau ci-dessus', 'Cahier technique'],
          scenario: 'Associez chaque circuit d’un appartement 3 pièces au bon calibre et à la bonne section de fil cuivre.',
          steps: [
            'Circuit Éclairage (8 points LED) → calibre et section.',
            'Circuit Prises chambre/salon (6 prises) → calibre et section.',
            'Circuit Climatiseur split ou Chauffe-eau → calibre et section.',
            'Indiquez sur la photo le rôle exact du bornier PE à gauche et du bornier N à droite.',
          ],
          expectedResult: 'Éclairage : 10 A / 1,5 mm² ; Prises : 16 A / 2,5 mm² ; Clim/Chauffe-eau : 20 A / 2,5 mm² (circuit spécialisé dédié).',
        },
        homework: {
          title: 'Alerter un client sur un tableau sans différentiel',
          prompt: 'Vous intervenez dans une maison ancienne sans fil de terre ni interrupteur différentiel 30 mA. Rédigez une recommandation ferme mais claire expliquant au propriétaire les deux risques mortels et la solution minimale prioritaire.',
          deliverables: ['Explication des deux risques', 'Solution prioritaire chiffrée en composants'],
          modelAnswer: 'Sans différentiel 30 mA ni terre, toute fuite de courant dans la carcasse d’un réfrigérateur, chauffe-eau ou machine à laver reste active : la personne qui touche l’appareil reçoit le choc électrique fatal avant que le vieux disjoncteur 16 A/32 A ne réagisse. Solution prioritaire : installer au minimum un interrupteur différentiel 30 mA (40 A ou 63 A selon abonnement) en tête du tableau ET créer un piquet de terre relié en câble vert/jaune aux prises cuisine, salle de bain et électroménager.',
          gradingCriteria: [
            'Explique pourquoi le disjoncteur 16 A ne protège pas les personnes',
            'Recommande le différentiel 30 mA et le piquet de terre',
            'Cible en priorité les zones humides et appareils métalliques',
          ],
        },
        quiz: [
          {
            id: 'ele1-q1',
            question: 'Quelle couleur de fil est strictement réservée au conducteur de Terre (PE) ?',
            options: ['Bleu', 'Vert/Jaune', 'Rouge', 'Noir'],
            correctIndex: 1,
            explanation: 'Le conducteur bicolore vert/jaune est universellement réservé à la mise à la terre.',
          },
          {
            id: 'ele1-q2',
            question: 'Quel appareil protège spécifiquement les personnes contre l’électrocution ?',
            options: ['Le disjoncteur 10 A', 'L’interrupteur différentiel 30 mA', 'La prise murale', 'Le fusible 20 A'],
            correctIndex: 1,
            explanation: 'Le différentiel 30 mA coupe l’alimentation en quelques millisecondes dès qu’il détecte une fuite de courant vers la terre.',
          },
          {
            id: 'ele1-q3',
            question: 'Quelle section de fil cuivre utilise-t-on pour un circuit d’éclairage standard (10 A) ?',
            options: ['1,5 mm²', '6 mm²', '10 mm²', '0,5 mm²'],
            correctIndex: 0,
            explanation: 'Le fil cuivre 1,5 mm² est normalisé pour les circuits éclairage protégés par un disjoncteur 10 A.',
          },
        ],
      },
      {
        id: 'ele-ch2',
        number: 2,
        title: 'Circuits éclairage : simple allumage et va-et-vient',
        duration: '3h30',
        summary:
          'Schématiser et câbler proprement un simple allumage et un va-et-vient pour couloir ou chambre à coucher.',
        objectives: [
          'Respecter le principe absolu : l’interrupteur coupe toujours la Phase, jamais le Neutre',
          'Tracer les deux fils navettes d’un va-et-vient',
          'Réaliser des connexions fiables avec bornes automatiques (type Wago)',
        ],
        imageCaption: 'Schéma unifilaire et développé d’un circuit va-et-vient.',
        diagramType: 'elec-circuits',
        sections: [
          {
            title: '1. Simple allumage',
            body: 'La phase (rouge) arrive sur la borne L de l’interrupteur. Le retour lampe (orange/violet) part de l’interrupteur vers la douille. Le neutre (bleu) va directement du tableau à la douille sans jamais passer par l’interrupteur.',
          },
          {
            title: '2. Va-et-vient',
            body: 'Permet de commander une même lampe depuis deux endroits (ex. porte et tête de lit). La phase arrive sur L du premier interrupteur ; deux navettes (orange/marron) relient les bornes 1-1 et 2-2 des deux interrupteurs ; le retour lampe part de L du second interrupteur vers la lampe.',
          },
        ],
        keyTakeaways: [
          'Couper le neutre laisse la douille sous tension permanente : danger lors du changement d’ampoule.',
          'Utiliser une couleur différente pour les navettes évite les confusions dans les boîtes de dérivation.',
          'Laisser 15 cm de mou dans les boîtiers d’encastrement facilite le remplacement futur.',
        ],
        exercise: {
          title: 'Plan de câblage d’un couloir avec 2 interrupteurs',
          duration: '25 min',
          materials: ['Crayons de couleur (rouge, bleu, orange, vert/jaune)', 'Feuille schéma'],
          steps: [
            'Tracez le neutre bleu directement du disjoncteur 10 A vers les deux lampes du couloir.',
            'Tracez la phase rouge vers la borne L du premier interrupteur.',
            'Reliez les bornes 1 et 2 des deux interrupteurs avec deux navettes.',
            'Reliez la borne L du second interrupteur aux deux lampes.',
          ],
          expectedResult: 'Schéma va-et-vient fonctionnel respectant le code couleur.',
        },
        homework: {
          title: 'Diagnostiquer un va-et-vient inversé',
          prompt: 'Un apprenti a câblé un va-et-vient mais la lampe ne s’allume que si le premier interrupteur est dans une position précise, rendant le second inopérant. Expliquez l’erreur de branchement sur la borne commune (L) et comment la corriger.',
          deliverables: ['Identification de l’erreur de bornes', 'Méthode rapide de test hors tension'],
          modelAnswer: 'Il a inversé la phase (ou le retour lampe) avec une des deux navettes sur le premier interrupteur. Conséquence : quand le basculeur se met sur la mauvaise position, la liaison entre les deux interrupteurs est rompue définitivement. Correction (hors tension) : vérifier la continuité au multimètre ou repérer les couleurs afin que la phase entre bien sur L (borne rouge) du premier va-et-vient, que les navettes soient uniquement sur 1 et 2 des deux côtés, et que le retour lampe sorte de L du second.',
          gradingCriteria: [
            'Repère l’inversion phase/navette sur la borne commune L',
            'Précise de travailler hors tension (consignation)',
            'Donne le branchement exact des deux interrupteurs',
          ],
        },
        quiz: [
          {
            id: 'ele2-q1',
            question: 'Quel conducteur doit obligatoirement être coupé par un interrupteur ?',
            options: ['Le Neutre (bleu)', 'La Phase (rouge)', 'La Terre (vert/jaune)', 'Les deux en même temps avec un interrupteur simple'],
            correctIndex: 1,
            explanation: 'Couper la phase met réellement la douille hors tension lorsque l’interrupteur est éteint.',
          },
          {
            id: 'ele2-q2',
            question: 'Combien de fils « navettes » relient deux interrupteurs va-et-vient ?',
            options: ['1 fil', '2 fils', '4 fils', 'Aucun'],
            correctIndex: 1,
            explanation: 'Deux navettes permettent au courant de basculer d’un chemin à l’autre depuis n’importe lequel des deux interrupteurs.',
          },
          {
            id: 'ele2-q3',
            question: 'Quelle puissance maximale approx. supporte un disjoncteur 10 A sous 220 V ?',
            options: ['220 W', '2 200 W', '10 000 W', '500 W'],
            correctIndex: 1,
            explanation: 'P = U × I = 220 V × 10 A = 2 200 W.',
          },
        ],
      },
      {
        id: 'ele-ch3',
        number: 3,
        title: 'Mise à la terre, prises spécialisées et climatiseurs',
        duration: '3h30',
        summary:
          'Dimensionner les circuits spécialisés (cuisine, chauffe-eau, split) et installer un piquet de terre efficace sous sol sec ou humide.',
        objectives: [
          'Créer un circuit dédié pour chaque gros appareil énergivore',
          'Installer correctement un piquet de terre et sa barrette de coupure',
          'Éviter la surcharge d’une multiprise',
        ],
        imageCaption: 'Principe d’évacuation du courant de défaut vers le sol via le piquet de terre.',
        diagramType: 'elec-earthing',
        sections: [
          {
            title: '1. Un gros appareil = un circuit dédié',
            body: 'Les climatiseurs split, chauffe-eaux, congélateurs professionnels et cuisinières doivent chacun partir directement d’un disjoncteur indépendant du tableau (20 A en 2,5 mm² ou 32 A en 6 mm² pour plaque/four).',
          },
          {
            title: '2. Réaliser une vraie prise de terre',
            body: 'Enfoncez un piquet en acier cuivré de 1,5 à 2 m en zone humide/accessible, reliez-le en cuivre nu 25 mm² (ou 16 mm² isolé) jusqu’à la barrette de mesure, puis remontez en vert/jaune au bornier PE du tableau. Une bonne valeur de résistance de terre est inférieure à 100 Ω (idéalement < 30 Ω).',
          },
        ],
        keyTakeaways: [
          'Ne jamais brancher un climatiseur sur un circuit éclairage ou une multiprise plastique.',
          'Placer la barrette de coupure de terre dans un endroit accessible pour les contrôles.',
          'Identifier chaque disjoncteur du tableau avec une étiquette claire.',
        ],
        exercise: {
          title: 'Dimensionnement électrique d’une cuisine moderne',
          duration: '20 min',
          materials: ['Cahier de chantier', 'Calculatrice'],
          scenario: 'Appareils prévus : 1 micro-ondes (1 200 W), 1 frigo (250 W), 1 climatiseur (1 800 W), 1 bouilloire (2 000 W).',
          steps: [
            'Calculez le courant absorbé (I = P ÷ 220) par le climatiseur et la bouilloire.',
            'Répartissez ces appareils sur des circuits indépendants.',
            'Précisez le calibre de disjoncteur et la section cuivre de chaque départ.',
          ],
          expectedResult: 'Climatiseur : 8,2 A → circuit dédié 20 A / 2,5 mm². Prises plan de travail (bouilloire/micro-ondes) : 16 A ou 20 A / 2,5 mm² dédiés.',
        },
        homework: {
          title: 'Expliquer le danger des multiprises en cascade',
          prompt: 'Dans un bureau, un employé branche sur une seule multiprise bon marché : un climatiseur mobile, un réfrigérateur, une imprimante laser et un micro-ondes. Calculez approximativement la puissance cumulée et expliquez le risque physique immédiat.',
          deliverables: ['Estimation puissance totale (W) et courant (A)', 'Risque incendie et recommandation'],
          modelAnswer: 'Puissance estimée : clim (1 500 W) + frigo (250 W) + imprimante laser (800 W) + micro-ondes (1 200 W) = 3 750 W soit environ 17 A. Une multiprise standard bon marché est souvent limitée à 10 A (2 200 W) : l’effet Joule (P = R × I²) surchauffe les lamelles internes, fait fondre le plastique et déclenche un incendie avant même que certains disjoncteurs vétustes ne coupent. Solution : créer deux à trois lignes indépendantes en 2,5 mm² directement depuis le tableau.',
          gradingCriteria: [
            'Estime correctement l’intensité totale (≈17 A)',
            'Identifie la limite de charge des multiprises',
            'Recommande des lignes indépendantes au tableau',
          ],
        },
        quiz: [
          {
            id: 'ele3-q1',
            question: 'Quelle formule permet de calculer l’intensité absorbée par un appareil résistif en 220 V ?',
            options: ['I = P × U', 'I = P ÷ U', 'I = U ÷ P', 'I = P + U'],
            correctIndex: 1,
            explanation: 'Puisque P = U × I, on obtient I = P ÷ U (ex. 2 200 W ÷ 220 V = 10 A).',
          },
          {
            id: 'ele3-q2',
            question: 'Quel seuil maximal de résistance de terre vise-t-on avec un différentiel 30 mA ?',
            options: ['Inférieure à 100 Ω', 'Supérieure à 5 000 Ω', 'Exactement 220 Ω', 'Aucune importance'],
            correctIndex: 0,
            explanation: 'En dessous de 100 Ω (idéalement < 30 Ω), le courant de défaut déclenche le différentiel sans élever la tension de contact dangereusement.',
          },
          {
            id: 'ele3-q3',
            question: 'Quelle ligne doit-on installer pour un climatiseur split de 12 000 BTU (~1 200 W) ?',
            options: ['Un repiquage depuis l’ampoule du salon', 'Un circuit dédié depuis le tableau (disjoncteur 16–20 A, fil 2,5 mm²)', 'Une rallonge de 10 mètres', 'Un câble téléphonique'],
            correctIndex: 1,
            explanation: 'Le pic de démarrage d’un compresseur impose un circuit dédié protégé et dimensionné en 2,5 mm².',
          },
        ],
      },
      {
        id: 'ele-ch4',
        number: 4,
        title: 'Consignation, sécurité VAT et dépannage',
        duration: '3h30',
        summary:
          'Appliquer la règle vitale de consignation (VAT), rechercher un défaut d’isolement qui fait sauter le différentiel et tester les installations.',
        objectives: [
          'Suivre les étapes de consignation avant de toucher un conducteur',
          'Isoler le circuit coupable lorsque le différentiel 30 mA disjoncte',
          'Utiliser la pince ampèremétrique pour mesurer une surcharge',
        ],
        imageCaption: 'Méthode d’isolement rapide d’un circuit défaillant au tableau électrique.',
        diagramType: 'elec-testing',
        sections: [
          {
            title: '1. La règle d’or de la consignation (avant toute intervention)',
            body: '1) Couper le disjoncteur général ou le départ concerné. 2) Verrouiller/signaler pour que personne ne réenclenche. 3) Effectuer une Vérification d’Absence de Tension (VAT) avec un testeur homologué (vérifier le testeur avant et après sur une prise active).',
          },
          {
            title: '2. Méthode rapide si le différentiel 30 mA saute',
            body: 'Abaissez tous les disjoncteurs divisionnaires de la rangée. Réenclenchez le différentiel 30 mA, puis relevez les disjoncteurs un par un jusqu’à identifier exactement le circuit qui fait déclencher. Ensuite, débranchez un par un les appareils de ce circuit.',
          },
        ],
        keyTakeaways: [
          'Un tournevis testeur bon marché n’est PAS un vérificateur d’absence de tension fiable.',
          'La pince ampèremétrique s’enroule autour d’un seul fil (Phase), jamais sur un câble entier (Phase + Neutre s’annulent).',
          'Ne jamais travailler pieds nus sur sol humide.',
        ],
        exercise: {
          title: 'Simulation d’isolement de panne différentielle',
          duration: '20 min',
          materials: ['Pince ampèremétrique', 'Carnet d’intervention'],
          steps: [
            'Listez les 3 étapes de consignation avant d’ouvrir le tableau.',
            'Décrivez la procédure pour trouver lequel des 6 circuits fait sauter le 30 mA.',
            'Expliquez pourquoi une pince mise autour des 2 fils d’une rallonge affiche 0 A.',
          ],
          expectedResult: 'Démarche méthodique de diagnostic hors danger.',
        },
        homework: {
          title: 'Rapport d’intervention professionnel',
          prompt: 'Un restaurant perd le courant chaque matin dès la mise en route de la friteuse et du congélateur. Rédigez un compte rendu clair expliquant la mesure réalisée à la pince ampèremétrique, le diagnostic (surcharge ou fuite à la terre) et la solution pérenne.',
          deliverables: ['Constat et mesure', 'Solution technique et prévention'],
          modelAnswer: 'Constat : le disjoncteur général déclenche uniquement en période de pointe. Mesure pince sur la phase principale : 34 A pour un abonnement/disjoncteur limité à 25 A → surcharge thermique (et non défaut d’isolement). Vérification des circuits dédiés : le congélateur et la friteuse partageaient le même départ 16 A. Solution : dédier une ligne 20 A en 2,5 mm² pour la friteuse, rééquilibrer les charges et recommander le passage à un abonnement 30–40 A si l’activité continue de croître.',
          gradingCriteria: [
            'Différencie surcharge thermique et fuite à la terre',
            'Cite correctement la mesure à la pince sur la phase',
            'Propose une séparation de lignes et adaptation d’abonnement',
          ],
        },
        quiz: [
          {
            id: 'ele4-q1',
            question: 'Pourquoi une pince ampèremétrique serrée autour d’un câble contenant Phase + Neutre indique-t-elle 0 A ?',
            options: ['La pince est en panne', 'Les champs magnétiques de la phase et du neutre s’annulent', 'Il n’y a pas de courant', 'Le câble est en cuivre'],
            correctIndex: 1,
            explanation: 'Le courant aller (phase) et retour (neutre) sont égaux et de sens opposés : leurs champs s’annulent. Il faut pincer un seul conducteur.',
          },
          {
            id: 'ele4-q2',
            question: 'Que vérifie-t-on avec un VAT avant de toucher un fil supposé coupé ?',
            options: ['La résistance de la terre', 'L’absence réelle de tension entre phase/neutre, phase/terre et neutre/terre', 'La puissance du Wi-Fi', 'La température du mur'],
            correctIndex: 1,
            explanation: 'La Vérification d’Absence de Tension protège contre une erreur de repérage au tableau.',
          },
          {
            id: 'ele4-q3',
            question: 'Si le différentiel 30 mA saute immédiatement, quelle est la méthode de recherche la plus rapide ?',
            options: ['Le bloquer avec du scotch', 'Couper tous les divisionnaires, réarmer le 30 mA puis les relever un à un', 'Changer toutes les ampoules', 'Augmenter le fusible'],
            correctIndex: 1,
            explanation: 'Isoler circuit par circuit repère instantanément la ligne en défaut sans jamais shunter la protection.',
          },
        ],
      },
    ],
  },
];

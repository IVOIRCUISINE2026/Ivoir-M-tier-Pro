import { Chapter } from '../types/curriculum';
import { PHONE_IMAGE, SOLAR_IMAGE } from './tradesPart1';

export const SOLAR_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'sol-ch5',
    number: 5,
    title: 'Fixation mécanique sur toiture et étanchéité',
    duration: '2h30',
    summary:
      'Choisir les rails aluminium, tirefonds inox et pattes adaptées aux toitures tôle bac alu, tuiles ou terrasse béton afin de résister aux rafales de pluie.',
    objectives: [
      'Sélectionner la structure porteuse adaptée au type de toiture en Côte d’Ivoire',
      'Positionner les points d’ancrage directement sur les pannes porteuses',
      'Garantir l’étanchéité absolue de chaque perçage avec joint EPDM',
    ],
    imageUrl: SOLAR_IMAGE,
    imageCaption: 'Fixation mécanique de modules photovoltaïques sur rails aluminium avec brides et joints d’étanchéité.',
    diagramType: 'solar-wiring',
    diagramSpec: {
      layout: 'layers',
      heading: 'Coupes d’une fixation solaire étanche sur tôle',
      subtitle: 'Cliquez sur chaque couche pour vérifier le rôle mécanique et l’étanchéité',
      nodes: [
        { label: 'Panneau photovoltaïque & brides', detail: 'Les brides intermédiaires et d’extrémité serrent le cadre aluminium au couple recommandé (12 à 16 N·m) sans écraser le verre.', metric: '12–16 N·m', tone: 'orange' },
        { label: 'Rail aluminium anodisé', detail: 'Assure une lame d’air de 8 à 12 cm sous le panneau pour évacuer la chaleur et limiter la perte de rendement thermique.', metric: '8–12 cm air', tone: 'blue' },
        { label: 'Rondelle d’étanchéité EPDM', detail: 'Placée systématiquement entre la patte et le sommet de la nervure de la tôle pour bloquer toute infiltration d’eau de pluie.', metric: 'Sommet nervure', tone: 'emerald' },
        { label: 'Tirefond inox sur panne bois/métal', detail: 'L’ancrage traverse la tôle pour mordre directement dans la charpente porteuse afin de résister aux vents de tornade tropicale.', metric: 'Inox A2/A4', tone: 'zinc' },
      ],
      note: 'Ne jamais percer le creux (gorge) d’une tôle où ruisselle l’eau de pluie.',
    },
    sections: [
      {
        title: '1. Adaptation aux toitures locales',
        body: 'En Côte d’Ivoire, les maisons utilisent majoritairement la tôle bac alu/acier, les tuiles ou la dalle béton. Chaque support exige des fixations inoxydables (aluminium anodisé + inox A2/A4) pour éviter la corrosion galvanique et la rouille en zone côtière.',
        bullets: [
          'Tôle bac alu : pattes de fixation vissées sur le sommet des nervures dans la panne.',
          'Terrasse béton : châssis lesté ou chevilles chimiques orientées plein Sud à 10°–15°.',
          'Espacement des rails : 1/4 de la longueur du panneau en retrait depuis chaque bord court.',
        ],
      },
      {
        title: '2. Ventilation et tenue au vent',
        body: 'Un panneau posé trop près d’une tôle surchauffée peut dépasser 65 °C, ce qui réduit sa production de 12 à 18 %. Une lame d’air libre sous les modules prolonge aussi la durée de vie des boîtes de jonction.',
        callout: {
          label: 'Conseil chantier',
          text: 'Respectez un retrait de 30 cm minimum par rapport aux rives et au faîtage pour éviter l’arrachement lors des premières tornades de la saison des pluies.',
        },
      },
    ],
    keyTakeaways: [
      'Toujours percer le sommet de la nervure, jamais le creux.',
      'Associer aluminium anodisé et visserie inox pour contrer la corrosion.',
      'Laisser 8 à 12 cm de ventilation sous les panneaux pour limiter la surchauffe.',
    ],
    exercise: {
      title: 'Calepinage d’un champ de 6 panneaux sur toit tôle',
      duration: '25 min',
      materials: ['Mètre ruban', 'Cahier', 'Crayon'],
      scenario: 'Un toit en tôle bac alu de 8 m × 5 m doit accueillir 6 panneaux de 1,13 m × 2,27 m en mode portrait.',
      steps: [
        'Vérifiez la largeur totale des 6 panneaux avec 2 cm d’écart entre chaque bride.',
        'Tracez la marge de sécurité de 30 cm sur chaque bord de toiture.',
        'Calculez le nombre de brides d’extrémité (4 par rangée) et de brides intermédiaires.',
        'Notez les points de perçage en face des pannes porteuses.',
      ],
      expectedResult: 'Plan de pose coté avec nombre exact de rails, pattes et brides.',
    },
    homework: {
      title: 'Prévenir les fuites après une saison des pluies',
      prompt: 'Un client se plaint d’infiltrations d’eau au plafond deux mois après l’installation solaire réalisée par un ancien prestataire. Listez les 4 vérifications prioritaires à faire sur le toit et vos mesures correctives.',
      deliverables: ['Liste des 4 défauts fréquents', 'Action corrective durable pour chaque point'],
      modelAnswer: 'Vérifier d’abord si les vis traversent le creux des nervures (à reboucher au mastic polyuréthane UV + déplacer au sommet), contrôler l’écrasement ou l’absence de rondelles EPDM, inspecter les joints de passage de câble (remplacer un trou brut par un presse-étoupe étanche IP68), et vérifier la compatibilité de la visserie (remplacer toute vis acier rouillée par de l’inox A2 avec rondelle néoprène).',
      gradingCriteria: [
        'Repère les perçages en creux de nervure',
        'Mentionne les joints EPDM et le passage étanche des câbles',
        'Propose des matériaux adaptés au climat humide',
      ],
    },
    quiz: [
      { id: 'sol5-q1', question: 'Où doit-on fixer les tirefonds sur une tôle bac alu ?', options: ['Dans le creux d’évacuation d’eau', 'Au sommet de la nervure en atteignant la panne', 'Uniquement dans le bord libre de la tôle', 'Dans la gouttière'], correctIndex: 1, explanation: 'Le sommet de nervure évite la stagnation de l’eau et l’ancrage dans la panne garantit la résistance au vent.' },
      { id: 'sol5-q2', question: 'Pourquoi laisser une lame d’air sous les panneaux ?', options: ['Pour faciliter la poussière', 'Pour refroidir les cellules et préserver le rendement', 'Pour économiser les câbles', 'Pour cacher la batterie'], correctIndex: 1, explanation: 'La chaleur réduit la tension et le rendement des panneaux photovoltaïques.' },
      { id: 'sol5-q3', question: 'Quel matériau de visserie privilégier près du littoral ?', options: ['Acier brut', 'Laiton mince', 'Inox A2 ou A4', 'Vis à placo'], correctIndex: 2, explanation: 'L’acier inoxydable résiste durablement à l’air marin salin et humide.' },
    ],
  },
  {
    id: 'sol-ch6',
    number: 6,
    title: 'Technologies de batteries et paramétrage du BMS',
    duration: '2h45',
    summary:
      'Comparer plomb ouvert, AGM, Gel et Lithium LiFePO4, câbler un parc en série/parallèle équilibré et régler les seuils de charge/décharge.',
    objectives: [
      'Comparer la profondeur de décharge (DoD) et la durée de vie de chaque technologie',
      'Réaliser un équilibrage diagonal sur un banc de batteries en parallèle',
      'Régler correctement les tensions Bulk, Absorption et Float du régulateur',
    ],
    imageCaption: 'Comparaison technique et câblage équilibré d’un parc de stockage solaire.',
    diagramType: 'solar-sizing',
    diagramSpec: {
      layout: 'compare',
      heading: 'Plomb-Gel vs Lithium LiFePO4 (12V / 48V)',
      subtitle: 'Cliquez sur une technologie pour comparer ses performances réelles sur 10 ans',
      nodes: [
        { label: 'Batterie Plomb-Gel', detail: 'Coût initial bas mais profondeur de décharge limitée à 50 % et 500 à 800 cycles en climat chaud. Sensible aux charges incomplètes répétées.', metric: 'DoD 50 % · ~700 cycles', tone: 'amber' },
        { label: 'Batterie Lithium LiFePO4', detail: 'Intègre un BMS protecteur, accepte 80 à 90 % de décharge utile et dépasse 4 000 cycles. Rendement de charge supérieur à 96 %.', metric: 'DoD 80 % · >4 000 cycles', tone: 'emerald' },
        { label: 'Câblage équilibré diagonal', detail: 'Le câble positif (+) part de la 1re batterie et le négatif (-) de la dernière : chaque batterie subit exactement le même courant.', metric: 'Longueurs égales', tone: 'blue' },
        { label: 'Protection par fusible DC / BMS', detail: 'Un disjoncteur ou fusible principal calibré près de la borne positive protège le parc contre tout court-circuit franc.', metric: '125 A – 250 A', tone: 'orange' },
      ],
    },
    sections: [
      {
        title: '1. Choisir la bonne chimie selon le budget client',
        body: 'Le parc batteries représente souvent 40 à 55 % du budget d’un système solaire autonome. Une batterie plomb mal dimensionnée meurt en moins de 12 mois ; une LiFePO4 bien ventilée fonctionne plus de 8 à 10 ans.',
        bullets: [
          'DoD (Depth of Discharge) : ne pas dépasser 50 % pour le Gel, 80 % pour le LiFePO4.',
          'Égalisation des batteries plomb : à désactiver impérativement sur les batteries Gel et LiFePO4.',
          'Local batterie : ombragé, ventilé, sec et hors de portée des enfants.',
        ],
      },
      {
        title: '2. Règle des trois phases de charge',
        body: 'Tout régulateur MPPT applique trois phases : Bulk (courant maximal), Absorption (tension constante pour finir la charge) et Float (maintien sans surcharge). Les seuils doivent correspondre exactement à la fiche fabricant de la batterie.',
        callout: {
          label: 'Attention surtension',
          text: 'Régler un chargeur sur un profil « Plomb ouvert 15 V » sur une batterie Gel ou LiFePO4 gonfle définitivement les cellules.',
        },
      },
    ],
    keyTakeaways: [
      'Deux batteries en parallèle doivent avoir la même marque, capacité et ancienneté.',
      'Toujours prélever le (+) sur la première batterie et le (-) sur la dernière (câblage diagonal).',
      'Vérifier les tensions d’absorption et de coupure basse dans le menu du MPPT.',
    ],
    exercise: {
      title: 'Calcul de capacité utile et d’autonomie',
      duration: '20 min',
      materials: ['Calculatrice', 'Fiche technique batterie'],
      scenario: 'Un client possède un besoin nocturne de 2 400 Wh en 24 V.',
      steps: [
        'Calculez la capacité brute nécessaire en Plomb-Gel (DoD 50 %).',
        'Calculez la capacité brute nécessaire en LiFePO4 (DoD 80 %).',
        'Tracez le schéma de branchement équilibré de 2 batteries 12 V 200 Ah en série.',
      ],
      expectedResult: 'Gel : 200 Ah en 24 V (4 800 Wh brut) ; LiFePO4 : 125 Ah en 24 V (3 000 Wh brut).',
    },
    homework: {
      title: 'Expliquer le coût réel sur 5 ans',
      prompt: 'Un client hésite entre un pack Gel à 350 000 FCFA (remplacé tous les 2 ans) et un pack LiFePO4 à 680 000 FCFA (durée 8 ans). Rédigez une recommandation chiffrée claire.',
      deliverables: ['Coût total sur 6 ans pour chaque option', 'Conclusion commerciale claire'],
      modelAnswer: 'Sur 6 ans, le pack Gel devra être racheté 3 fois (3 × 350 000 = 1 050 000 FCFA) sans compter les frais de déplacement et les pertes de service. Le pack LiFePO4 à 680 000 FCFA fonctionne sans remplacement sur toute la période, permettant une économie directe de 370 000 FCFA avec un meilleur confort énergétique.',
      gradingCriteria: ['Calcul exact sur la durée', 'Prise en compte des remplacements', 'Argumentaire client clair'],
    },
    quiz: [
      { id: 'sol6-q1', question: 'Quel est le principal avantage du câblage diagonal sur un banc parallèle ?', options: ['Il réduit la tension', 'Il équilibre le courant et l’usure entre les batteries', 'Il remplace le fusible', 'Il refroidit l’onduleur'], correctIndex: 1, explanation: 'La longueur totale de câble traversée par le courant devient identique pour chaque batterie.' },
      { id: 'sol6-q2', question: 'Quelle profondeur de décharge (DoD) ne pas dépasser sur une batterie Gel ?', options: ['10 %', '50 %', '95 %', '100 %'], correctIndex: 1, explanation: 'Rester sous 50 % de décharge préserve le nombre de cycles des batteries plomb-gel.' },
      { id: 'sol6-q3', question: 'À quoi sert le BMS intégré d’une batterie lithium ?', options: ['Produire de la lumière', 'Protéger contre surtension, décharge profonde, surintensité et température', 'Remplacer les panneaux', 'Convertir 220V en 12V'], correctIndex: 1, explanation: 'Le Battery Management System surveille et protège chaque cellule en temps réel.' },
    ],
  },
  {
    id: 'sol-ch7',
    number: 7,
    title: 'Onduleurs hybrides et couplage réseau CIE / groupe',
    duration: '3h00',
    summary:
      'Configurer les priorités de source (SBU / UTI / SOL), synchroniser le solaire avec le réseau CIE et éviter tout retour de courant dangereux.',
    objectives: [
      'Comprendre les modes de priorité SBU, SOL et UTI d’un onduleur hybride',
      'Câbler correctement les entrées AC IN et sorties AC OUT (secourues)',
      'Installer un inverseur de source mécanique en sécurité',
    ],
    imageCaption: 'Architecture de bascule automatique entre solaire, batteries, réseau CIE et groupe électrogène.',
    diagramType: 'solar-chain',
    diagramSpec: {
      layout: 'flow',
      heading: 'Priorité intelligente d’un onduleur hybride (Mode SBU)',
      subtitle: 'Cliquez sur chaque source pour voir l’ordre d’alimentation automatique',
      nodes: [
        { label: 'Solaire (S)', detail: 'Priorité n°1 en journée : les panneaux alimentent directement la maison et rechargent le parc batteries gratuitement.', metric: 'Priorité 1', tone: 'orange' },
        { label: 'Batterie (B)', detail: 'Priorité n°2 la nuit ou par temps couvert jusqu’au seuil de bascule programmé (ex. 20 % restant sur lithium).', metric: 'Priorité 2', tone: 'emerald' },
        { label: 'Réseau CIE (U)', detail: 'Priorité n°3 uniquement si les batteries atteignent le seuil bas, garantissant zéro coupure sans dépenser inutilement.', metric: 'Secours', tone: 'blue' },
        { label: 'Charges secourues', detail: 'Prises, éclairage, Wi-Fi, caméras et réfrigérateur restent alimentés sans micro-coupure lors de la bascule (< 10 ms).', metric: '< 10 ms', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Séparer les charges secourues et non secourues',
        body: 'Une erreur fréquente consiste à brancher toute une maison (chauffe-eau électrique, plusieurs climatiseurs split, fer à repasser) sur un onduleur 3 kVA. Il faut réserver la sortie secourue aux circuits essentiels.',
        bullets: [
          'AC IN : alimentation depuis le tableau CIE protégée par un disjoncteur bipolaire.',
          'AC OUT : alimente uniquement le tableau secouru (éclairage, TV, frigo, ventilateurs, informatique).',
          'Ne jamais relier AC OUT et AC IN ensemble sous peine de détruire immédiatement l’onduleur.',
        ],
      },
      {
        title: '2. Onduleur hybride et groupe électrogène',
        body: 'Pour recharger les batteries par un groupe électrogène, utilisez un groupe AVR / Inverter délivrant une tension stable autour de 220–230 V / 50 Hz et réglez le courant de charge AC à une valeur compatible avec la puissance du groupe.',
      },
    ],
    keyTakeaways: [
      'Le mode SBU réduit fortement la facture CIE en exploitant d’abord le soleil puis les batteries.',
      'Toujours repérer clairement AC IN et AC OUT par étiquetage dans le tableau.',
      'Le temps de transfert d’un bon onduleur hybride est inférieur à 15 ms.',
    ],
    exercise: {
      title: 'Répartition des circuits d’une villa F4',
      duration: '20 min',
      materials: ['Liste des appareils', 'Tableau papier'],
      scenario: 'Un client possède un onduleur hybride 5 kVA et un compteur CIE 15 A.',
      steps: [
        'Classez chaque appareil en « Secouru » ou « Non secouru » (éclairage, Wi-Fi, frigo, 3 climatisations, pompe piscine).',
        'Vérifiez la puissance simultanée maximale sur AC OUT pour rester sous 80 % de 5 kVA.',
        'Choisissez le mode de priorité (SBU ou UTI) selon l’objectif d’économie de facture.',
      ],
      expectedResult: 'Plan de répartition équilibré évitant toute surcharge onduleur.',
    },
    homework: {
      title: 'Sécuriser la bascule solaire / réseau CIE',
      prompt: 'Expliquez pourquoi il est formellement interdit de brancher un câble mâle-mâle dans une prise murale pour alimenter la maison depuis un onduleur ou un groupe électrogène.',
      deliverables: ['Explication des risques mortels et matériels', 'Solution réglementaire (coffret inverseur)'],
      modelAnswer: 'Un câble mâle-mâle expose des broches sous tension 220 V mortelles et risque de réinjecter du courant sur le réseau public CIE lors d’une coupure, électrocutant les techniciens en intervention sur la ligne. Au retour du courant, la collision de phase détruit l’onduleur ou le groupe. La seule solution sûre est un inverseur de source mécanique (I-0-II) ou la sortie AC OUT dédiée d’un onduleur hybride certifié.',
      gradingCriteria: ['Mentionne le danger pour les agents CIE', 'Explique le risque de retour de phase', 'Cite l’inverseur de source'],
    },
    quiz: [
      { id: 'sol7-q1', question: 'Que signifie le mode de priorité SBU ?', options: ['Stockage – Brûleur – Unité', 'Solaire – Batterie – Réseau (Utility)', 'Série – Branche – Urgence', 'Soleil – Backup – Uniforme'], correctIndex: 1, explanation: 'L’onduleur consomme d’abord le solaire, puis la batterie, et enfin le réseau CIE en secours.' },
      { id: 'sol7-q2', question: 'Que se passe-t-il si on relie directement AC OUT sur AC IN ?', options: ['Double puissance', 'Destruction immédiate par boucle/court-circuit', 'Économie d’énergie', 'Charge accélérée'], correctIndex: 1, explanation: 'Cette boucle provoque une destruction grave de l’étage de puissance.' },
      { id: 'sol7-q3', question: 'Pourquoi isoler les appareils très énergivores (chauffe-eau, gros splits) ?', options: ['Ils fonctionnent seulement la nuit', 'Pour éviter de surcharger l’onduleur et vider rapidement les batteries', 'Ils n’acceptent pas le 50 Hz', 'Pour augmenter la facture'], correctIndex: 1, explanation: 'Réserver la sortie secourue aux circuits prioritaires assure une autonomie durable.' },
    ],
  },
  {
    id: 'sol-ch8',
    number: 8,
    title: 'Pompage solaire agricole et rural',
    duration: '2h45',
    summary:
      'Dimensionner une pompe solaire immergée ou de surface à partir du débit journalier et de la hauteur manométrique totale (HMT).',
    objectives: [
      'Calculer la hauteur manométrique totale (HMT = dénivelé + pertes de charge)',
      'Choisir entre stockage par château d’eau et batteries',
      'Protéger la pompe contre la marche à sec grâce à la sonde de niveau',
    ],
    imageCaption: 'Principe d’une installation de pompage solaire au fil du soleil avec château d’eau.',
    diagramType: 'solar-sizing',
    diagramSpec: {
      layout: 'flow',
      heading: 'Système de pompage solaire au fil du soleil',
      subtitle: 'Stocker l’eau dans un réservoir coûte moins cher que stocker l’électricité en batteries',
      nodes: [
        { label: 'Champ solaire PV', detail: 'Alimente directement le variateur solaire du lever au coucher du soleil, avec un pic de débit entre 10 h et 15 h.', metric: 'DC direct', tone: 'orange' },
        { label: 'Variateur / Contrôleur MPPT', detail: 'Adapte la fréquence et le courant selon l’ensoleillement pour éviter les calages et coupe en cas de manque d’eau.', metric: 'MPPT + sonde', tone: 'blue' },
        { label: 'Pompe immergée inox', detail: 'Sélectionnée selon la courbe débit/HMT pour extraire l’eau du forage ou du puits sans cavitation.', metric: 'm³/jour', tone: 'zinc' },
        { label: 'Château d’eau / Réservoir', detail: 'Fait office de « batterie hydraulique » : l’eau pompée le jour est distribuée par gravité même la nuit.', metric: 'Autonomie 2 j', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La formule clé : Hauteur Manométrique Totale (HMT)',
        body: 'Avant de commander une pompe, mesurez toujours la profondeur dynamique du forage, la hauteur du château d’eau et les pertes de charge liées à la longueur et aux coudes du tuyau. La HMT détermine la pression que la pompe doit vaincre.',
        bullets: [
          'HMT = Niveau dynamique + Hauteur réservoir + Pertes de charge (environ +10 % en pratique).',
          'Ne jamais utiliser un diamètre de tuyau trop petit : les frottements font chuter le débit.',
          'Installer impérativement la sonde anti-marche à sec 1 m au-dessus de l’aspiration.',
        ],
      },
      {
        title: '2. Pourquoi préférer le stockage d’eau ?',
        body: 'En zone agricole (maraîchage, élevage, village), supprimer les batteries divise fortement le budget d’entretien. Un réservoir surélevé de 5 000 à 10 000 L assure une pression naturelle constante sans aucune pièce électronique fragile.',
      },
    ],
    keyTakeaways: [
      'Un pompage au fil du soleil remplace les batteries par un château d’eau.',
      'La HMT additionne profondeur d’eau, hauteur de refoulement et pertes de charge.',
      'La sonde de niveau bas évite de griller le moteur par marche à sec.',
    ],
    exercise: {
      title: 'Estimation de HMT pour un périmètre maraîcher',
      duration: '20 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Un forage à Bouaké a un niveau dynamique à 35 m, un château d’eau haut de 6 m et un refoulement estimé à 4 m de pertes de charge.',
      steps: [
        'Calculez la HMT totale du projet.',
        'Estimez le débit horaire moyen nécessaire pour obtenir 18 m³/jour avec 6 heures solaires utiles.',
        'Indiquez la capacité minimale conseillée pour le réservoir (autonomie 1,5 jour).',
      ],
      expectedResult: 'HMT = 45 m · Débit = 3 m³/h · Réservoir = 27 m³ (ou 30 000 L).',
    },
    homework: {
      title: 'Conseiller une coopérative de femmes maraîchères',
      prompt: 'Une coopérative demande si elle doit ajouter des batteries pour pomper l’eau la nuit. Rédigez une réponse simple, économique et technique.',
      deliverables: ['Comparaison coût batteries vs cuve surélevée', 'Recommandation pratique'],
      modelAnswer: 'Ajouter des batteries double le coût initial et impose leur remplacement tous les quelques années. En pompant au fil du soleil dans un ou deux réservoirs surélevés (dimensionnés pour 1,5 à 2 jours de besoin), la coopérative arrose librement tôt le matin et tard le soir par simple gravité, avec une installation plus fiable et beaucoup moins coûteuse à entretenir.',
      gradingCriteria: ['Démontre l’intérêt du stockage hydraulique', 'Évoque la durée de vie et la maintenance', 'Langage accessible'],
    },
    quiz: [
      { id: 'sol8-q1', question: 'Que remplace avantageusement un château d’eau dans un pompage solaire ?', options: ['Les panneaux', 'Le parc de batteries', 'Les tuyaux', 'La sonde de niveau'], correctIndex: 1, explanation: 'L’eau stockée en hauteur fournit l’énergie par gravité sans coût de batterie.' },
      { id: 'sol8-q2', question: 'Quel accessoire protège la pompe lorsque le puits se vide ?', options: ['Un parafoudre', 'Une sonde de niveau / anti-marche à sec', 'Un compteur CIE', 'Une lampe témoin'], correctIndex: 1, explanation: 'Elle coupe immédiatement le moteur dès que l’eau descend sous le seuil critique.' },
      { id: 'sol8-q3', question: 'Que comprend la HMT ?', options: ['Uniquement la marque de la pompe', 'Niveau dynamique + hauteur de refoulement + pertes de charge', 'Uniquement la largeur du champ', 'La puissance en Watts'], correctIndex: 1, explanation: 'La HMT représente la hauteur totale équivalente à vaincre.' },
    ],
  },
  {
    id: 'sol-ch9',
    number: 9,
    title: 'Éclairage public solaire et kits domestiques autonomes',
    duration: '2h15',
    summary:
      'Installer et entretenir des lampadaires solaires tout-en-un pour cours, villages, parkings et rues ainsi que des kits autonomes LED.',
    objectives: [
      'Définir la hauteur de mât et l’espacement optimal entre deux lampadaires',
      'Configurer les modes détecteur de mouvement et minuterie crépusculaire',
      'Vérifier la solidité du massif béton d’ancrage',
    ],
    imageCaption: 'Implantation type d’un éclairage solaire autonome avec mât et détection de mouvement.',
    diagramType: 'solar-wiring',
    diagramSpec: {
      layout: 'grid',
      heading: 'Paramètres clés d’un lampadaire solaire',
      subtitle: 'Cliquez sur chaque paramètre pour éviter les zones d’ombre et pannes précoces',
      nodes: [
        { label: 'Hauteur du mât', detail: 'Pour une cour résidentielle : 4 à 5 m. Pour une voie publique ou un parking : 6 à 8 m avec semelle béton armé.', metric: '4–8 m', tone: 'zinc' },
        { label: 'Espacement entre mâts', detail: 'En règle générale, l’espacement vaut 3 à 4 fois la hauteur du mât afin d’obtenir un recouvrement lumineux homogène.', metric: '3 × hauteur', tone: 'orange' },
        { label: 'Orientation du panneau', detail: 'Même en modèle tout-en-un, veillez à orienter la face photovoltaïque plein Sud et loin de l’ombre des manguiers ou façades.', metric: 'Plein Sud', tone: 'blue' },
        { label: 'Mode gradation intelligent', detail: 'Fonctionne à 30 % en veille et passe à 100 % lors du passage détecté : garantit jusqu’à 2 nuits pluvieuses d’autonomie.', metric: '30 % / 100 %', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Éviter les lampadaires sous-dimensionnés',
        body: 'Le marché regorge de projecteurs affichant « 1 000 W » fictifs. Un professionnel évalue toujours la surface du panneau solaire réel, la capacité de la batterie en Wh (LiFePO4) et le flux lumineux en lumens (lm).',
      },
      {
        title: '2. Massif béton et mise à niveau',
        body: 'Un mât de 6 m subit une forte prise au vent. Coulez un massif béton proportionné avec tiges d’ancrage filetées parfaitement verticales et laissez sécher au moins 7 jours avant de fixer la potence et le luminaire.',
      },
    ],
    keyTakeaways: [
      'Espacement recommandé = 3 à 4 fois la hauteur du mât.',
      'Comparer les lumens et Wh batterie plutôt que les « Watts » marketing.',
      'Utiliser la gradation 30 % / 100 % pour maximiser l’autonomie par temps nuageux.',
    ],
    exercise: {
      title: 'Éclairage d’une allée résidentielle de 60 m',
      duration: '15 min',
      materials: ['Schéma papier', 'Calculatrice'],
      scenario: 'Vous devez éclairer une allée de 60 m avec des lampadaires solaires sur mâts de 5 m.',
      steps: [
        'Déterminez l’espacement idéal entre deux mâts.',
        'Calculez le nombre total de lampadaires nécessaires.',
        'Listez les 3 critères de qualité à vérifier sur la fiche produit avant l’achat.',
      ],
      expectedResult: 'Espacement ~15–20 m → 4 lampadaires bien répartis.',
    },
    homework: {
      title: 'Rédiger un mini cahier des charges d’éclairage villageois',
      prompt: 'Un comité de quartier vous demande une proposition fiable pour 10 points lumineux solaires. Précisez les spécifications minimales (batterie, IP, mode de fonctionnement et maintenance).',
      deliverables: ['Spécifications techniques minimales', 'Planning simple de nettoyage'],
      modelAnswer: 'Exiger un indice d’étanchéité IP65 minimum, une batterie LiFePO4 remplaçable avec au moins 2 nuits d’autonomie en mode gradation (30 % veille / 100 % détection), un panneau monocristallin dimensionné pour recharger en 5 h solaires, un mât galvanisé avec massif béton et un nettoyage à l’eau claire des panneaux tous les 2 mois en saison sèche.',
      gradingCriteria: ['Mentionne IP65 et LiFePO4', 'Précise le mode gradation', 'Intègre la maintenance'],
    },
    quiz: [
      { id: 'sol9-q1', question: 'Quel indicateur mesure réellement la luminosité d’un lampadaire LED ?', options: ['Le poids du carton', 'Les lumens (lm)', 'La couleur du mât', 'La longueur du fil'], correctIndex: 1, explanation: 'Les lumens expriment le flux lumineux réel perçu.' },
      { id: 'sol9-q2', question: 'Quel indice d’étanchéité minimal choisir en extérieur ?', options: ['IP20', 'IP65', 'IP00', 'IP10'], correctIndex: 1, explanation: 'IP65 protège contre la poussière et les jets d’eau de pluie.' },
      { id: 'sol9-q3', question: 'Pourquoi activer la gradation (30 % / 100 %) ?', options: ['Pour casser la LED', 'Pour économiser la batterie et couvrir plusieurs nuits', 'Pour éteindre la rue', 'Pour charger plus lentement'], correctIndex: 1, explanation: 'La gradation adapte la puissance au passage réel tout en préservant l’autonomie.' },
    ],
  },
  {
    id: 'sol-ch10',
    number: 10,
    title: 'Mise en service, dossier client et devis rentable',
    duration: '2h30',
    summary:
      'Suivre la check-list de recette finale, former le client aux bons réflexes, livrer un dossier technique propre et chiffrer un devis solaire rentable.',
    objectives: [
      'Appliquer la séquence réglementaire d’allumage et de coupure',
      'Construire un devis clair séparant matériel, protections, pose et garantie',
      'Rédiger un contrat de maintenance récurrente pour fidéliser le client',
    ],
    imageCaption: 'Processus complet de recette chantier, remise au client et suivi de garantie.',
    diagramType: 'solar-maintenance',
    diagramSpec: {
      layout: 'steps',
      heading: 'Recette finale & remise du chantier solaire',
      subtitle: 'Les 4 vérifications obligatoires avant d’encaisser le solde client',
      nodes: [
        { label: 'Contrôle tensions & polarités', detail: 'Mesurer Voc de chaque string, polarité DC et absence de défaut d’isolement avant fermeture des disjoncteurs.', metric: 'Multimètre', tone: 'orange' },
        { label: 'Séquence de mise sous tension', detail: 'Toujours allumer dans l’ordre : Batterie → Régulateur/Onduleur → Panneaux PV → Charges AC secourues.', metric: 'Ordre strict', tone: 'blue' },
        { label: 'Essai en charge réelle', detail: 'Tester le démarrage du frigo, des ventilateurs, de l’éclairage et simuler une coupure CIE pour vérifier la bascule.', metric: 'Test coupure', tone: 'emerald' },
        { label: 'Remise du dossier & formation', detail: 'Donner le schéma unifilaire, les notices, les consignes d’urgence et former le client en 10 minutes sur l’écran.', metric: 'Garantie', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais oublier les « petits » coûts dans un devis',
        body: 'Beaucoup de débutants facturent seulement panneaux + onduleur + batterie et oublient câbles solaires, gaines, cosses, coffrets DC/AC, parafoudres, transport et main-d’œuvre. Ce sont eux qui garantissent la sécurité et la marge.',
      },
      {
        title: '2. Fidéliser avec le contrat de maintenance',
        body: 'Proposer deux visites par an (nettoyage panneaux, serrage bornes, relevé tensions batteries) crée un revenu récurrent stable et déclenche de nombreuses recommandations clients.',
      },
    ],
    keyTakeaways: [
      'Toujours respecter l’ordre d’allumage : batterie d’abord, panneaux ensuite.',
      'Détailler les protections DC/AC et la mise à la terre dans chaque devis.',
      'Former brièvement le client évite 80 % des appels SAV inutiles.',
    ],
    exercise: {
      title: 'Établir un devis transparent pour un kit 3 kVA',
      duration: '25 min',
      materials: ['Calculatrice', 'Feuille de devis'],
      scenario: 'Vous préparez un devis pour un commerce avec 4 panneaux, 1 onduleur hybride 3 kVA et 1 batterie LiFePO4 2,5 kWh.',
      steps: [
        'Listez 6 lignes matérielles distinctes incluant coffret DC/AC, câbles et structures.',
        'Ajoutez la main-d’œuvre, le transport et la marge de garantie/imprévus.',
        'Fixez des modalités de paiement sécurisées (ex. 60 % acompte commande, 30 % livraison, 10 % après essai final).',
      ],
      expectedResult: 'Devis professionnel détaillé protégeant votre trésorerie et rassurant le client.',
    },
    homework: {
      title: 'Rédiger la fiche de consignes remise au client',
      prompt: 'Rédigez en 6 points clairs les consignes d’utilisation et d’urgence que vous laissez affichées près de l’onduleur chez un client particulier.',
      deliverables: ['6 consignes simples et actionnables', 'Numéro d’assistance technique'],
      modelAnswer: '1) Ne jamais couper la batterie pendant que les panneaux débitent sans isoler d’abord le sectionneur PV. 2) Ne pas brancher d’appareils non prévus (fer à repasser, chauffe-eau) sur les prises secourues. 3) Garder le local ventilé et sans objets posés sur l’onduleur. 4) En cas d’odeur ou fumée, ouvrir immédiatement les disjoncteurs AC puis DC. 5) Nettoyer les panneaux à l’eau claire tôt le matin. 6) Contacter le technicien avant toute modification du câblage.',
      gradingCriteria: ['Clarté pour un non-technicien', 'Exactitude de la sécurité électrique', 'Inclut l’entretien de base'],
    },
    quiz: [
      { id: 'sol10-q1', question: 'Quel élément doit toujours être mis sous tension en premier ?', options: ['Les panneaux solaires', 'Le parc batteries', 'Le climatiseur', 'Le parafoudre'], correctIndex: 1, explanation: 'La batterie initialise la tension de référence du régulateur et de l’onduleur.' },
      { id: 'sol10-q2', question: 'Quelle modalité de paiement protège le mieux la trésorerie de l’installateur ?', options: ['100 % après 6 mois', 'Acompte à la commande, tranche livraison et solde après recette', 'Tout payer en cash au fournisseur sans acompte', 'Aucun reçu'], correctIndex: 1, explanation: 'L’acompte couvre l’achat matériel et évite le financement personnel du chantier.' },
      { id: 'sol10-q3', question: 'Quel service génère des revenus récurrents après l’installation ?', options: ['Oublier le client', 'Le contrat de maintenance préventive semestrielle', 'Débrancher les câbles', 'Revendre ses outils'], correctIndex: 1, explanation: 'Le suivi périodique prolonge la durée de vie de l’installation et fidélise.' },
    ],
  },
];

export const PHONE_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'tel-ch5',
    number: 5,
    title: 'Batteries lithium, connecteurs FPC et sécurité thermique',
    duration: '2h15',
    summary:
      'Manipuler sans risque une batterie Li-Ion/Li-Po collée, diagnostiquer son gonflement et préserver les connecteurs FPC fragiles sur carte mère.',
    objectives: [
      'Retirer une batterie collée sans la percer ni la plier',
      'Repérer les signes d’une batterie gonflée ou dégradée',
      'Déconnecter proprement les nappes FPC avec un levier plastique',
    ],
    imageUrl: PHONE_IMAGE,
    imageCaption: 'Intervention sécurisée sur batterie lithium et nappes FPC sur poste ESD.',
    diagramType: 'phone-board',
    diagramSpec: {
      layout: 'steps',
      heading: 'Dépose sécurisée d’une batterie collée',
      subtitle: 'Cliquez sur chaque étape pour éviter tout emballement thermique',
      nodes: [
        { label: 'Décharge partielle', detail: 'Si possible, travaillez sous 25 % de charge : une batterie peu chargée réagit moins violemment en cas d’incident.', metric: '< 25 % charge', tone: 'blue' },
        { label: 'Isolement du connecteur', detail: 'Débranchez toujours la nappe batterie EN PREMIER avec un spudger en plastique (jamais une pince métallique).', metric: 'Spudger nylon', tone: 'orange' },
        { label: 'Alcool isopropylique', detail: 'Appliquez quelques gouttes d’alcool IPA 99 % sous les adhésifs pour les ramollir sans chauffer excessivement.', metric: 'IPA 99 %', tone: 'emerald' },
        { label: 'Retrait doux & inspection', detail: 'Tirez les languettes parallèlement au châssis et ne réutilisez jamais une batterie tordue ou percée.', metric: 'Zéro levier dur', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Prévention absolue de l’incendie lithium',
        body: 'Une batterie lithium percée par un tournevis peut s’enflammer en quelques secondes avec des fumées toxiques. Gardez toujours un récipient métallique ou du sable sec à portée de main sur votre établi.',
      },
      {
        title: '2. Préserver les connecteurs FPC',
        body: 'Les connecteurs FPC (Flexible Printed Circuit) s’arrachent facilement si on tire de travers. Soulevez verticalement d’un seul mouvement propre et vérifiez l’alignement au doigt avant d’encliqueter au remontage.',
      },
    ],
    keyTakeaways: [
      'Toujours débrancher la batterie avant toute autre nappe.',
      'Ne jamais percer, chauffer au pistolet à 300 °C ou plier une batterie lithium.',
      'Remplacer systématiquement toute batterie gonflée (risque écran cassé et feu).',
    ],
    exercise: {
      title: 'Protocole de remplacement de batterie interne',
      duration: '20 min',
      materials: ['Spudger plastique', 'Alcool isopropylique', 'Adhésifs neufs'],
      steps: [
        'Décrivez l’ordre exact de déconnexion des nappes.',
        'Indiquez comment ramollir une bande adhésive cassée.',
        'Testez la nouvelle batterie (charge, pourcentage, chauffe) avant de refermer le dos.',
      ],
      expectedResult: 'Dépose sans dommage et remplacement sûr avec test de charge validé.',
    },
    homework: {
      title: 'Expliquer le risque d’une batterie gonflée au client',
      prompt: 'Un client veut continuer à utiliser son téléphone dont l’écran se soulève légèrement à cause de la batterie. Rédigez une explication claire et convaincante.',
      deliverables: ['Explication technique simple', 'Consignes de sécurité immédiates'],
      modelAnswer: 'Le soulèvement de l’écran est causé par la production de gaz internes dans une batterie dégradée. Continuer à la charger risque non seulement de briser définitivement l’écran (beaucoup plus cher à changer), mais surtout de provoquer un court-circuit ou un départ de feu. Il est urgent d’arrêter de charger l’appareil et de remplacer la batterie immédiatement.',
      gradingCriteria: ['Identifie le danger thermique', 'Évoque le coût de l’écran', 'Ton professionnel'],
    },
    quiz: [
      { id: 'tel5-q1', question: 'Quelle nappe doit-on débrancher en premier après ouverture ?', options: ['La caméra', 'La batterie', 'Le haut-parleur', 'L’antenne'], correctIndex: 1, explanation: 'Couper la batterie élimine toute tension sur la carte mère pendant l’intervention.' },
      { id: 'tel5-q2', question: 'Quel outil utiliser pour déconnecter une nappe FPC ?', options: ['Un tournevis plat métallique', 'Un spudger en plastique/nylon', 'Un cutter', 'Une pince coupante'], correctIndex: 1, explanation: 'Le plastique évite les courts-circuits et n’abîme pas les composants CMS voisins.' },
      { id: 'tel5-q3', question: 'Que faire si une batterie est gonflée ?', options: ['La percer pour vider l’air', 'La remplacer immédiatement et la stocker en lieu sûr', 'La scotcher fort', 'La mettre au soleil'], correctIndex: 1, explanation: 'Percer une batterie gonflée provoque un risque immédiat d’incendie et de brûlure.' },
    ],
  },
  {
    id: 'tel-ch6',
    number: 6,
    title: 'Désoxydation et sauvetage après chute dans l’eau',
    duration: '2h45',
    summary:
      'Intervenir méthodiquement sur un smartphone oxydé : démontage urgent, brossage à l’alcool IPA 99 %, bain ultrasons et contrôle des lignes corrodées.',
    objectives: [
      'Comprendre pourquoi le riz ne répare jamais l’oxydation électronique',
      'Nettoyer la corrosion sous les blindages avec IPA 99 % et brosse antistatique',
      'Tester la consommation au bloc d’alimentation réglable avant toute remise sous tension',
    ],
    imageCaption: 'Protocole de désoxydation professionnelle après contact liquide.',
    diagramType: 'phone-diagnostic',
    diagramSpec: {
      layout: 'flow',
      heading: 'Sauvetage d’un smartphone tombé dans l’eau',
      subtitle: 'La rapidité d’intervention détermine le taux de réussite',
      nodes: [
        { label: 'Coupure & démontage', detail: 'Éteindre aussitôt, ne PAS brancher le chargeur, retirer carte SIM, batterie et blindages amovibles.', metric: 'Urgence < 2 h', tone: 'orange' },
        { label: 'Brossage IPA 99 %', detail: 'Éliminer les dépôts blancs/verts (corrosion galvanique) à l’aide d’une brosse ESD et d’alcool isopropylique pur.', metric: 'IPA 99 %', tone: 'blue' },
        { label: 'Séchage contrôlé', detail: 'Sécher à air tiède modéré (50–60 °C) ou étuve, puis inspecter chaque connecteur à la loupe/microscope.', metric: '50–60 °C', tone: 'amber' },
        { label: 'Test alimentation labo', detail: 'Mesurer la résistance au multimètre et alimenter sous courant limité (1 A) pour vérifier l’absence de court-circuit.', metric: 'Limité 1 A', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. L’eau salée, le savon et les jus sucrés',
        body: 'Les liquides conducteurs accélèrent l’électrolyse tant que la batterie est connectée. Même si l’appareil sèche en surface, les résidus minéraux continuent de ronger les pistes en cuivre pendant plusieurs semaines.',
      },
      {
        title: '2. Transparence sur la garantie client',
        body: 'Sur un appareil oxydé, expliquez toujours avant intervention que des pannes secondaires peuvent réapparaître (micro, réseau, rétroéclairage). Facturez un forfait diagnostic/désoxydation clairement annoncé.',
      },
    ],
    keyTakeaways: [
      'Ne jamais brancher un téléphone mouillé pour « voir s’il s’allume ».',
      'Le riz laisse l’amidon et la poussière à l’intérieur sans stopper la corrosion.',
      'Tester au multimètre avant de rebrancher une batterie chargée.',
    ],
    exercise: {
      title: 'Triage d’un smartphone tombé dans la pluie',
      duration: '20 min',
      materials: ['Multimètre', 'Loupe', 'IPA 99 %'],
      steps: [
        'Identifiez les 3 zones les plus souvent touchées (port de charge, connecteur écran, nappes caméra).',
        'Vérifiez la continuité entre la borne (+) batterie et la masse avant de rebrancher.',
        'Rédigez la fiche d’acceptation client précisant la limite de garantie sur liquide.',
      ],
      expectedResult: 'Procédure claire évitant toute aggravation ou litige client.',
    },
    homework: {
      title: 'Répondre au mythe du sac de riz',
      prompt: 'Un client vous dit qu’il a laissé son téléphone 3 jours dans du riz avant de venir. Expliquez-lui ce qui s’est passé à l’intérieur de l’appareil.',
      deliverables: ['Explication scientifique simple', 'Bon réflexe à recommander la prochaine fois'],
      modelAnswer: 'Le riz n’absorbe que très lentement l’humidité extérieure et ne retire jamais les sels minéraux déposés sur les composants. Pendant ces 3 jours avec la batterie branchée, la corrosion a continué d’attaquer les soudures et les lignes d’alimentation. Le bon réflexe est d’éteindre immédiatement le téléphone, ne jamais le charger et l’apporter rapidement en atelier pour démontage et nettoyage à l’alcool isopropylique pur.',
      gradingCriteria: ['Démonte le mythe du riz', 'Explique la corrosion interne', 'Donne la bonne conduite d’urgence'],
    },
    quiz: [
      { id: 'tel6-q1', question: 'Quelle est la première erreur à éviter après chute dans l’eau ?', options: ['Retirer la SIM', 'Brancher le chargeur pour tester', 'Éteindre le téléphone', 'Aller en atelier'], correctIndex: 1, explanation: 'Injecter du courant en présence d’eau provoque des courts-circuits destructeurs.' },
      { id: 'tel6-q2', question: 'Quel liquide utilise-t-on pour nettoyer une carte mère ?', options: ['Eau du robinet', 'Alcool isopropylique (IPA) 99 %', 'Huile moteur', 'Eau de javel'], correctIndex: 1, explanation: 'L’IPA pur dissout les résidus et s’évapore sans laisser d’eau ni d’oxyde.' },
      { id: 'tel6-q3', question: 'Pourquoi limiter le courant à 1 A sur l’alimentation de laboratoire ?', options: ['Pour charger plus vite', 'Pour éviter de brûler les pistes en cas de court-circuit', 'Pour économiser le courant CIE', 'Pour augmenter la luminosité'], correctIndex: 1, explanation: 'La limitation protège la carte mère tout en révélant la zone qui chauffe.' },
    ],
  },
  {
    id: 'tel-ch7',
    number: 7,
    title: 'Audio, micros, caméras et capteurs de proximité',
    duration: '2h15',
    summary:
      'Diagnostiquer et remplacer les périphériques essentiels : écouteur interne, haut-parleur, micro principal, caméras avant/arrière et capteur de proximité.',
    objectives: [
      'Isoler une panne logicielle d’une panne matérielle audio/caméra',
      'Repérer l’obstruction mécanique des grilles par la poussière',
      'Protéger les lentilles caméra contre toute trace de doigt ou colle',
    ],
    imageCaption: 'Diagnostic méthodique des périphériques audio, photo et capteurs.',
    diagramType: 'phone-board',
    diagramSpec: {
      layout: 'grid',
      heading: 'Arbre de panne : Audio, Caméra & Capteurs',
      subtitle: 'Cliquez sur un module pour tester la panne sans changer de pièce inutilement',
      nodes: [
        { label: 'Écouteur & Haut-parleur', detail: 'Vérifier d’abord si la grille est bouchée par la poussière/maquillage (nettoyage doux) avant d’incriminer le haut-parleur.', metric: 'Test sonnerie', tone: 'orange' },
        { label: 'Micro d’appel / dictaphone', detail: 'Tester avec l’enregistreur vocal : si le micro marche en vidéo mais pas en appel, suspecter le micro secondaire ou la nappe.', metric: 'Test vocal', tone: 'blue' },
        { label: 'Modules caméra', detail: 'Éviter absolument de toucher le verre de la lentille. Tester grand-angle, autofocus et flash avant fermeture finale.', metric: 'Focus + Flash', tone: 'emerald' },
        { label: 'Capteur de proximité', detail: 'Si l’écran reste noir pendant un appel, vérifier la vitre de protection trop opaque ou le caoutchouc du capteur oublié au montage.', metric: 'Joint caoutchouc', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Tester avant de commander une pièce',
        body: 'Sur plus de 30 % des demandes de « haut-parleur faible » ou « micro faible », il s’agit simplement de poussière compactée dans la grille métallique. Un brossage soigneux règle le problème en 5 minutes.',
      },
      {
        title: '2. Le petit joint oublié qui cause un retour SAV',
        body: 'Lors d’un remplacement d’écran, beaucoup oublient de transférer le minuscule joint caoutchouc du capteur de proximité. Résultat : l’écran devient noir à chaque appel ou vocal WhatsApp.',
      },
    ],
    keyTakeaways: [
      'Toujours inspecter la propreté des grilles avant de remplacer un module audio.',
      'Ne jamais oublier le joint caoutchouc du capteur de proximité après changement d’écran.',
      'Effectuer un test d’appel et d’enregistrement vidéo avant de rendre l’appareil.',
    ],
    exercise: {
      title: 'Check-list de test périphériques (entrée & sortie atelier)',
      duration: '15 min',
      materials: ['Fiche test', 'Carte SIM de test'],
      steps: [
        'Testez haut-parleur, écouteur interne, micro appel et micro vidéo.',
        'Testez caméra avant, arrière, flash et autofocus.',
        'Testez le capteur de proximité en passant la main devant le haut de l’écran en appel.',
      ],
      expectedResult: 'Liste complète évitant tout oubli lors de la restitution.',
    },
    homework: {
      title: 'Diagnostiquer un écran noir en vocal WhatsApp',
      prompt: 'Un client revient juste après un changement d’écran : son écran s’éteint tout seul dès qu’il écoute une note vocale WhatsApp. Donnez les 2 causes les plus probables et votre solution.',
      deliverables: ['2 causes précises', 'Vérification et correction rapide'],
      modelAnswer: 'Les deux causes les plus probables sont l’absence/déplacement du joint caoutchouc autour du capteur de proximité (la lumière infrarouge rebondit dans le châssis), ou la pose d’un verre trempé teinté/mal aligné qui couvre le capteur. Il faut d’abord tester sans verre trempé, puis rouvrir pour replacer proprement le joint et nettoyer la fenêtre optique interne.',
      gradingCriteria: ['Cite le joint caoutchouc', 'Cite l’obstruction/verre trempé', 'Solution rapide et logique'],
    },
    quiz: [
      { id: 'tel7-q1', question: 'Quelle est la cause n°1 d’un écouteur d’oreille très faible ?', options: ['Écran fissuré', 'Grille obstruée par la poussière', 'Batterie vide', 'Carte SIM pleine'], correctIndex: 1, explanation: 'La poussière fine étouffe la sortie sonore du haut-parleur.' },
      { id: 'tel7-q2', question: 'Que provoque l’oubli du joint de capteur de proximité ?', options: ['Perte de Wi-Fi', 'Écran qui reste noir pendant les appels/vocaux', 'Charge impossible', 'Surchauffe batterie'], correctIndex: 1, explanation: 'Le capteur croit en permanence que l’oreille est collée à l’écran.' },
      { id: 'tel7-q3', question: 'Comment protéger une lentille caméra ouverte ?', options: ['La nettoyer au papier de verre', 'Ne pas la toucher avec les doigts ni y approcher de colle', 'La frotter à la colle', 'Mettre du vernis'], correctIndex: 1, explanation: 'Les empreintes et vapeurs de colle voilent définitivement la lentille.' },
    ],
  },
  {
    id: 'tel-ch8',
    number: 8,
    title: 'Microsoudure de base : flux, étain et air chaud',
    duration: '3h00',
    summary:
      'Maîtriser les températures de fer à souder et station à air chaud, doser le flux, étamer proprement et dessouder un port sans arracher les pastilles.',
    objectives: [
      'Régler le flux et la température (fer 330–360 °C, air chaud selon le composant)',
      'Éviter l’arrachement des pastilles en cuivre par traction prématurée',
      'Nettoyer proprement une zone avec tresse à dessouder',
    ],
    imageCaption: 'Paramètres de base et sécurité pour une microsoudure fiable.',
    diagramType: 'phone-charging',
    diagramSpec: {
      layout: 'steps',
      heading: 'Séquence propre pour remplacer un connecteur USB soudé',
      subtitle: 'La patience et le flux protègent les pistes de la carte mère',
      nodes: [
        { label: 'Protection alentours', detail: 'Appliquer du ruban Kapton résistant à la chaleur autour du micro et des plastiques proches.', metric: 'Ruban Kapton', tone: 'amber' },
        { label: 'Flux & alliage bas point', detail: 'Appliquer du flux et mélanger de l’étain plombé 63/37 pour abaisser le point de fusion de la soudure usine.', metric: 'Flux + 63/37', tone: 'orange' },
        { label: 'Air chaud maîtrisé', detail: 'Chauffer circulairement sans souffler sur les micros. Ne soulever le connecteur que lorsqu’il glisse librement.', metric: '340–360 °C', tone: 'blue' },
        { label: 'Nettoyage & contrôle', detail: 'Aplanir les pastilles à la tresse, nettoyer à l’IPA et inspecter chaque broche à la loupe après soudure.', metric: 'Test 5 V', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Le secret d’une belle soudure : le flux',
        body: 'Le flux désoxyde les surfaces métalliques et permet à l’étain de couler en ménisques brillants et réguliers. Sans flux, l’étain forme des boules ternes et des soudures sèches qui cassent vite.',
      },
      {
        title: '2. Ne jamais tirer sur un composant froid',
        body: 'Tirer sur un connecteur alors que l’étain n’est pas complètement liquide arrache les pistes en cuivre de la carte. Attendez toujours que la pièce bouge d’une simple touchette de brucelle.',
      },
    ],
    keyTakeaways: [
      'Protéger micros et plastiques avec du ruban Kapton.',
      'Le flux rend les soudures brillantes et empêche les ponts d’étain.',
      'S’entraîner sur des cartes mères hors service avant d’intervenir chez un client.',
    ],
    exercise: {
      title: 'Entraînement sur carte mère HS',
      duration: '30 min',
      materials: ['Carte HS', 'Fer à souder', 'Flux', 'Tresse à dessouder'],
      steps: [
        'Déposez un connecteur USB sur la carte HS sans arracher aucune pastille.',
        'Nettoyez toutes les pastilles à l’aide de la tresse imbibée de flux.',
        'Soudez le connecteur et vérifiez l’absence de pont entre les broches.',
      ],
      expectedResult: 'Connecteur aligné, soudures brillantes et zéro pastille arrachée.',
    },
    homework: {
      title: 'Corriger un micro grillé après air chaud',
      prompt: 'Un apprenti a chauffé un port USB à 420 °C débit max et le micro situé à 1 cm ne fonctionne plus. Expliquez les deux erreurs commises et comment les éviter.',
      deliverables: ['2 erreurs identifiées', 'Bon réglage et protection'],
      modelAnswer: 'Première erreur : température et débit d’air beaucoup trop élevés, soufflant directement vers le micro MEMS (très sensible à la chaleur et au flux liquide). Deuxième erreur : absence de protection au ruban Kapton et de bouclier métallique. Il faut abaisser l’air vers 340–360 °C débit modéré, couvrir le micro au Kapton et orienter la buse à l’opposé du micro.',
      gradingCriteria: ['Identifie l’excès de chaleur/flux', 'Cite le ruban Kapton et la direction du souffle'],
    },
    quiz: [
      { id: 'tel8-q1', question: 'Quel produit empêche l’oxydation et rend les soudures brillantes ?', options: ['L’eau', 'Le flux à souder', 'Le talc', 'La colle B7000'], correctIndex: 1, explanation: 'Le flux nettoie chimiquement le métal à chaud et améliore la capillarité de l’étain.' },
      { id: 'tel8-q2', question: 'Quel ruban résiste aux fortes chaleurs lors de la soudure ?', options: ['Ruban de masquage papier', 'Ruban Kapton', 'Scotch bureau', 'Sparadrap'], correctIndex: 1, explanation: 'Le polyimide (Kapton) protège les composants voisins sans fondre.' },
      { id: 'tel8-q3', question: 'Pourquoi ne jamais tirer un composant avant fusion complète ?', options: ['Ça salit la table', 'Cela arrache les pastilles en cuivre de la carte mère', 'Ça use le chargeur', 'Ça coupe le son'], correctIndex: 1, explanation: 'Les pistes cuivre sont fines et cèdent sous la moindre traction à froid.' },
    ],
  },
  {
    id: 'tel-ch9',
    number: 9,
    title: 'Logiciel, sauvegardes, FRP légitime et réinitialisation',
    duration: '2h15',
    summary:
      'Gérer les pannes logicielles courantes (bootloop, stockage saturé, applications plantées), réaliser des sauvegardes client et vérifier la propriété légitime.',
    objectives: [
      'Distinguer une panne logicielle d’une défaillance de mémoire eMMC/UFS',
      'Sauvegarder photos, contacts et WhatsApp avant une réinitialisation',
      'Exiger une preuve d’achat avant toute procédure de déblocage compte',
    ],
    imageCaption: 'Cycle d’intervention logicielle sécurisé et éthique en atelier.',
    diagramType: 'phone-diagnostic',
    diagramSpec: {
      layout: 'flow',
      heading: 'Diagnostic logiciel responsable',
      subtitle: 'Ne jamais effacer les données d’un client sans son accord écrit',
      nodes: [
        { label: 'Vérification propriété', detail: 'Pour toute demande de réinitialisation ou blocage, vérifier facture/boîte/identité pour rester strictement légal.', metric: 'Éthique pro', tone: 'zinc' },
        { label: 'Sauvegarde complète', detail: 'Aider le client à sauvegarder contacts Google, photos et discussions WhatsApp avant tout effacement.', metric: 'Zéro perte', tone: 'emerald' },
        { label: 'Mode sans échec / wipe', detail: 'Tester le démarrage en mode sans échec puis réinitialiser ou flasher le firmware officiel correspondant au modèle exact.', metric: 'ROM officielle', tone: 'blue' },
        { label: 'Test réseau & stabilité', detail: 'Vérifier appel, 4G, Wi-Fi, Bluetooth, capteurs et recharge pendant 10 minutes avant restitution.', metric: 'Validation', tone: 'orange' },
      ],
    },
    sections: [
      {
        title: '1. Éthique et sécurité juridique de l’atelier',
        body: 'Refusez catégoriquement tout déblocage d’appareil manifestement volé ou sans preuve de propriété. Une réputation propre protège votre atelier contre les poursuites et attire une clientèle sérieuse.',
      },
      {
        title: '2. Ne jamais se tromper de firmware',
        body: 'Flasher une ROM prévue pour une autre variante régionale peut bloquer le réseau ou éteindre définitivement la carte mère (hard brick). Vérifiez toujours le numéro de modèle exact et le niveau de batterie (> 60 %).',
      },
    ],
    keyTakeaways: [
      'Obtenir l’accord écrit du client avant tout effacement de données.',
      'Toujours vérifier le modèle exact et avoir plus de 60 % de batterie avant un flash.',
      'Refuser toute manipulation suspecte ou sans preuve de propriété.',
    ],
    exercise: {
      title: 'Procédure d’intervention « téléphone lent / bloqué logo »',
      duration: '15 min',
      materials: ['Cahier de procédures'],
      steps: [
        'Listez 3 questions à poser au client avant d’accepter l’intervention.',
        'Précisez les vérifications matérielles rapides (boutons coincés, batterie faible).',
        'Rédigez la phrase d’accord client sur les données à signer.',
      ],
      expectedResult: 'Processus clair protégeant l’atelier et le client.',
    },
    homework: {
      title: 'Gérer une demande de déblocage sans facture',
      prompt: 'Un inconnu vous demande de retirer le verrouillage iCloud ou Google d’un téléphone sans boîte ni justificatif. Comment réagissez-vous avec fermeté et politesse ?',
      deliverables: ['Réponse professionnelle', 'Rappel du risque légal pour l’atelier'],
      modelAnswer: 'Expliquer calmement que la politique de l’atelier impose une preuve de propriété (facture, boîte d’origine ou accès au compte associé) conformément à la loi sur le recel. Inviter la personne à revenir avec un justificatif ou à récupérer son compte via la procédure officielle du fabricant. Cette rigueur protège votre réputation et la sécurité juridique du commerce.',
      gradingCriteria: ['Refus ferme et courtois', 'Mentionne le risque légal', 'Propose la voie officielle'],
    },
    quiz: [
      { id: 'tel9-q1', question: 'Quel niveau de batterie minimal avant de lancer une mise à jour/flash ?', options: ['5 %', '12 %', 'Au moins 60 %', 'Batterie débranchée'], correctIndex: 2, explanation: 'Une coupure de courant en plein flash peut rendre la carte mère inutilisable.' },
      { id: 'tel9-q2', question: 'Que faire si un client veut récupérer ses photos avant réinitialisation ?', options: ['Effacer d’abord puis chercher', 'Sauvegarder sur cloud/PC avec son accord avant tout effacement', 'Changer le haut-parleur', 'Retirer l’antenne'], correctIndex: 1, explanation: 'Une réinitialisation usine efface durablement la mémoire utilisateur.' },
      { id: 'tel9-q3', question: 'Quelle attitude adopter face à un téléphone suspect sans preuve de propriété ?', options: ['Le débloquer en cachette', 'Refuser poliment et exiger un justificatif légitime', 'Le revendre', 'Changer son numéro'], correctIndex: 1, explanation: 'La déontologie et la loi interdisent toute complicité de recel.' },
    ],
  },
  {
    id: 'tel-ch10',
    number: 10,
    title: 'Gestion de stock, tarification et fidélisation d’atelier',
    duration: '2h00',
    summary:
      'Structurer son atelier rentable : registre d’entrée/sortie, garantie courte claire, gestion des pièces qualité originale/OEM et relation client durable.',
    objectives: [
      'Calculer le prix de vente d’une réparation (pièce + main-d’œuvre + risque)',
      'Tenir un cahier de suivi client (IMEI, panne, état cosmétique, prix)',
      'Fidéliser avec la pose offerte d’un accessoire ou un conseil de protection',
    ],
    imageCaption: 'Cycle opérationnel et rentable d’un atelier de réparation moderne.',
    diagramType: 'phone-screen',
    diagramSpec: {
      layout: 'grid',
      heading: 'Les 4 piliers d’un atelier rentable',
      subtitle: 'Au-delà de la technique, l’organisation fait la différence',
      nodes: [
        { label: 'Fiche de réception', detail: 'Noter état écran, châssis, IMEI, code de test si accordé et accessoire remis (coque/SIM). Évite toute contestation.', metric: '100 % tracé', tone: 'blue' },
        { label: 'Calcul du prix juste', detail: 'Prix client = Coût pièce + Main-d’œuvre + Provision SAV (10 %) + Marge nette. Ne pas oublier le transport d’approvisionnement.', metric: 'Marge saine', tone: 'orange' },
        { label: 'Garantie claire (7 à 30 j)', detail: 'Garantir la pièce posée (défaut tactile/charge) tout en excluant expressément la casse physique et les liquides.', metric: 'Écrite', tone: 'emerald' },
        { label: 'Vente additionnelle', detail: 'Proposer verre trempé, coque antichoc ou câble certifié à la sortie augmente la satisfaction et le panier moyen.', metric: '+25 % CA', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne pas travailler à perte sur les pièces fragiles',
        body: 'Si un écran neuf coûte 18 000 FCFA, prévoyez toujours une petite marge de risque/garantie. Facturer trop bas empêche d’absorber le moindre défaut fournisseur et pousse à acheter des pièces de mauvaise qualité.',
      },
      {
        title: '2. La propreté de la vitrine et le respect des délais',
        body: 'Un téléphone rendu propre (traces de colle et empreintes retirées) à l’heure promise vaut mieux que dix publicités. Informez immédiatement le client sur WhatsApp dès que son appareil est prêt.',
      },
    ],
    keyTakeaways: [
      'Toujours tenir un reçu précisant l’état d’entrée et les conditions de garantie.',
      'Intégrer le risque et la main-d’œuvre dans chaque devis.',
      'Proposer des accessoires de protection après chaque réparation d’écran.',
    ],
    exercise: {
      title: 'Calcul de rentabilité mensuelle de votre atelier',
      duration: '20 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Votre atelier répare 3 écrans/jour avec 6 000 FCFA de marge moyenne, et vend 4 accessoires/jour à 1 000 FCFA de marge.',
      steps: [
        'Calculez le revenu brut journalier sur 25 jours ouvrés.',
        'Déduisez loyer (50 000), électricité (15 000) et consommables (25 000).',
        'Notez le bénéfice net mensuel estimé.',
      ],
      expectedResult: 'Revenu brut = 550 000 FCFA/mois · Bénéfice net = 460 000 FCFA/mois.',
    },
    homework: {
      title: 'Créer votre politique de garantie atelier',
      prompt: 'Rédigez en 5 lignes la mention de garantie à imprimer au dos de vos reçus clients.',
      deliverables: ['Durée couverte', 'Ce qui est couvert et exclu', 'Comportement en cas de souci'],
      modelAnswer: 'Garantie de 15 jours sur la pièce remplacée (défaut d’affichage, tactile ou charge d’origine usine) sur présentation du reçu. Sont exclus : toute nouvelle fissure, choc, pression excessive, trace de liquide ou ouverture par un tiers. En cas d’anomalie, revenez directement à l’atelier avant toute autre manipulation pour un contrôle prioritaire.',
      gradingCriteria: ['Durée claire', 'Exclusions explicites', 'Présentation rassurante'],
    },
    quiz: [
      { id: 'tel10-q1', question: 'Pourquoi noter l’état cosmétique à la réception ?', options: ['Pour rallonger le ticket', 'Pour éviter les litiges sur des rayures ou fissures préexistantes', 'Pour baisser la tension', 'Pour charger plus vite'], correctIndex: 1, explanation: 'Un état des lieux signé protège aussi bien le client que le technicien.' },
      { id: 'tel10-q2', question: 'Que doit exclure explicitement une garantie d’écran ?', options: ['Un défaut de pixels', 'La casse par chute ou le contact liquide', 'Un tactile mort dès la sortie', 'Une facture signée'], correctIndex: 1, explanation: 'Les dommages physiques ou liquides ne relèvent pas d’un défaut pièce.' },
      { id: 'tel10-q3', question: 'Quelle habitude augmente facilement le chiffre d’affaires ?', options: ['Rendre l’appareil sale', 'Proposer un verre trempé et une coque adaptés', 'Ne jamais répondre aux appels', 'Cacher les prix'], correctIndex: 1, explanation: 'La protection post-réparation rend service au client et augmente le panier moyen.' },
    ],
  },
];

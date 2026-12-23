import { Trade } from '../types/curriculum';

export const TRADES_PART_2: Trade[] = [
  {
    id: 'coiffure',
    order: 5,
    code: 'COI',
    title: 'Coiffure et Esthétique',
    shortTitle: 'Coiffure',
    category: 'Artisanat & Services',
    duration: '11 heures',
    level: 'Débutant à pratique',
    description:
      'Apprenez l’hygiène en institut, le diagnostic capillaire, le sectionnement professionnel, la colorimétrie, les soins visage/onglerie et la fidélisation de la clientèle.',
    careerOutcomes: [
      'Coiffeur / Coiffeuse visagiste',
      'Esthéticienne soins visage & manucure',
      'Gérant de salon de beauté',
    ],
    chapters: [
      {
        id: 'coi-ch1',
        number: 1,
        title: 'Hygiène, désinfection et sectionnement du cuir chevelu',
        duration: '2h30',
        summary:
          'Préparer un poste irréprochable, désinfecter peignes/tondeuses entre chaque client et maîtriser les 4 à 6 zones de sectionnement.',
        objectives: [
          'Appliquer la désinfection des outils métalliques et plastiques',
          'Diviser une chevelure en 4 cadrans symétriques (frontal, nuque, côtés)',
          'Réaliser un diagnostic rapide de la texture capillaire (afro, bouclé, lisse, fragilisé)',
        ],
        imageCaption: 'Cartographie des 6 sections classiques du cuir chevelu pour coupes, tresses et soins.',
        diagramType: 'hair-sectioning',
        sections: [
          {
            title: '1. L’hygiène, premier critère de confiance',
            body: 'Peignes, brosses et ciseaux doivent être débarrassés des cheveux puis nettoyés et désinfectés entre chaque client (spray désinfectant, eau savonneuse ou stérilisateur UV). Utilisez une serviette propre et un peignoir nettoyé à chaque prestation.',
          },
          {
            title: '2. Le sectionnement en 4 ou 6 zones',
            body: 'Un bon sectionnement garantit symétrie et rapidité que ce soit pour des tresses, un brushing, un dégradé ou une coloration. Tracez une raie médiane du front à la nuque, puis une raie d’une oreille à l’autre passant par le sommet du crâne (vertex).',
          },
        ],
        keyTakeaways: [
          'Nettoyer mécaniquement les cheveux sur la tondeuse avant d’appliquer le désinfectant.',
          'Toujours vérifier la sensibilité du cuir chevelu (plaies, irritations) avant un produit chimique.',
          'Des sections propres réduisent de 30 % le temps de coiffage.',
        ],
        exercise: {
          title: 'Protocole complet d’accueil et diagnostic',
          duration: '20 min',
          materials: ['Peigne à queue', 'Pinces crocodiles', 'Fiche diagnostic'],
          steps: [
            'Listez les 4 étapes de désinfection d’une tondeuse après une coupe.',
            'Repérez sur le schéma les zones frontales, pariétales et occipitales.',
            'Écrivez 3 questions clés à poser à la cliente avant toute prestation (historique chimique, allergies, objectif).',
          ],
          expectedResult: 'Routine d’hygiène et fiche diagnostic client prêtes pour le salon.',
        },
        homework: {
          title: 'Gérer une cliente avec cuir chevelu irrité',
          prompt: 'Une cliente souhaite immédiatement un défrisage ou une coloration forte mais vous remarquez des micro-lésions dues à des tresses serrées la veille. Quelle décision professionnelle prenez-vous et comment lui expliquer sans perdre sa confiance ?',
          deliverables: ['Décision de sécurité', 'Argumentaire bienveillant et alternative'],
          modelAnswer: 'Refuser poliment la prestation chimique le jour même : les produits alcalins/oxydants sur cuir chevelu lésé provoquent brûlures sévères et chute de cheveux. Expliquer avec bienveillance que sa santé capillaire passe avant tout, proposer un soin apaisant hydratant (aloe vera / masque doux) et reprogrammer la coloration ou le défrisage 7 à 14 jours plus tard une fois le cuir chevelu cicatrisé.',
          gradingCriteria: [
            'Priorise la sécurité sanitaire de la cliente',
            'Propose un soin alternatif immédiat',
            'Fidélise par un discours rassurant et pro',
          ],
        },
        quiz: [
          {
            id: 'coi1-q1',
            question: 'Quelles sont les deux raies principales pour diviser une chevelure en 4 cadrans ?',
            options: ['Deux raies en diagonale', 'Une raie front-nuque et une raie oreille-oreille passant par le sommet', 'Une raie uniquement sur la nuque', 'Aucune raie'],
            correctIndex: 1,
            explanation: 'Ces deux lignes perpendiculaires créent 4 sections parfaitement équilibrées.',
          },
          {
            id: 'coi1-q2',
            question: 'Que doit-on faire en premier sur une tondeuse avant de pulvériser un désinfectant ?',
            options: ['La tremper dans l’eau bouillante', 'Retirer les cheveux et résidus à la brosse', 'Mettre du gel', 'La secouer'],
            correctIndex: 1,
            explanation: 'Le désinfectant agit efficacement uniquement sur une surface préalablement débarrassée des cheveux et du sébum.',
          },
          {
            id: 'coi1-q3',
            question: 'Pourquoi refuser une coloration ou un défrisage sur cuir chevelu irrité ?',
            options: ['Le produit coûte cher', 'Risque de brûlure chimique et d’infection', 'La couleur ne dure que 2 minutes', 'C’est plus long'],
            correctIndex: 1,
            explanation: 'Une barrière cutanée fragilisée amplifie la pénétration et les brûlures des agents alcalins.',
          },
        ],
      },
      {
        id: 'coi-ch2',
        number: 2,
        title: 'Colorimétrie de base et harmonie des tons',
        duration: '3h00',
        summary:
          'Lire l’étoile d’Oswald (couleurs primaires/complémentaires), neutraliser les reflets indésirables et respecter le test d’allergie 48 h.',
        objectives: [
          'Comprendre les 3 couleurs primaires et leurs complémentaires',
          'Neutraliser un reflet jaune ou orange indésirable',
          'Appliquer systématiquement le test de touche d’essai 48 h avant coloration',
        ],
        imageCaption: 'Cercle chromatique / étoile de colorimétrie pour neutraliser les reflets.',
        diagramType: 'hair-color',
        sections: [
          {
            title: '1. La loi des complémentaires',
            body: 'Sur le cercle chromatique, deux couleurs opposées se neutralisent pour obtenir un ton neutre et élégant : le Violet neutralise le Jaune ; le Bleu neutralise l’Orange ; le Vert neutralise le Rouge.',
          },
          {
            title: '2. Sécurité coloration : la touche d’essai 48 heures',
            body: 'Déposez une goutte du mélange colorant derrière l’oreille ou dans le pli du coude 48 h avant une première coloration d’oxydation. En cas de rougeur ou démangeaison, ne jamais appliquer le produit.',
          },
        ],
        keyTakeaways: [
          'Violet ↔ Jaune ; Bleu ↔ Orange ; Vert ↔ Rouge.',
          'Ne jamais promettre un résultat immédiat sur cheveux déjà teints très foncés sans décapage maîtrisé.',
          'Toujours travailler avec des gants nitrile lors de la manipulation d’oxydants.',
        ],
        exercise: {
          title: 'Neutralisation de reflets sur 3 cas pratiques',
          duration: '20 min',
          materials: ['Cercle chromatique interactif'],
          steps: [
            'Cheveux éclaircis virant au jaune poussin → choisissez la nuance neutralisante.',
            'Mèches cuivrées virant à l’orange → choisissez le pigment correcteur.',
            'Décrivez les étapes du test d’allergie 48 h.',
          ],
          expectedResult: 'Jaune → Violet (irisé) ; Orange → Bleu (cendré).',
        },
        homework: {
          title: 'Conseiller une coloration lumineuse sans abîmer le cheveu',
          prompt: 'Une cliente aux cheveux afro naturels foncés demande un blond platine en une seule séance. Expliquez les risques capillaires, proposez une approche progressive plus sûre et décrivez les soins post-éclaircissement.',
          deliverables: ['Explication du risque de casse', 'Plan progressif (miel / caramel → plus clair)', 'Routine de soin protéiné et hydratant'],
          modelAnswer: 'Passer du noir naturel (hauteur 1–2) au blond platine (9–10) en une séance oblige une décoloration agressive qui détruit les ponts disulfures du cheveu et provoque casse immédiate et porosité extrême. Il vaut mieux procéder en 2 à 3 étapes espacées de 3 à 4 semaines (ex. reflets miel/caramel d’abord) en intégrant un protecteur de liaisons, suivies de masques riches en hydratation (beurre de karité raffiné, aloe, céramides) et d’une coupe des pointes sèches.',
          gradingCriteria: [
            'Comprend la fragilité structurelle lors d’une forte décoloration',
            'Propose un éclaircissement progressif réaliste',
            'Recommande une routine d’entretien post-chimique',
          ],
        },
        quiz: [
          {
            id: 'coi2-q1',
            question: 'Quelle couleur neutralise un reflet orange / cuivré indésirable ?',
            options: ['Le rouge', 'Le bleu (cendré)', 'Le jaune', 'Le noir'],
            correctIndex: 1,
            explanation: 'Le bleu est la couleur complémentaire opposée à l’orange sur le cercle chromatique.',
          },
          {
            id: 'coi2-q2',
            question: 'Combien de temps avant une coloration d’oxydation réalise-t-on le test d’allergie ?',
            options: ['5 minutes', '48 heures', '1 mois', 'Après la coloration'],
            correctIndex: 1,
            explanation: '48 heures permettent de détecter toute réaction allergique retardée (gonflement, rougeur, démangeaison).',
          },
          {
            id: 'coi2-q3',
            question: 'Quelle couleur neutralise le jaune sur une chevelure éclaircie ?',
            options: ['Le violet (irisé)', 'Le vert', 'L’orange', 'Le marron'],
            correctIndex: 0,
            explanation: 'Les shampoings et patines violets neutralisent efficacement les reflets jaunes.',
          },
        ],
      },
      {
        id: 'coi-ch3',
        number: 3,
        title: 'Soins visage, hydratation et onglerie hygiénique',
        duration: '2h30',
        summary:
          'Identifier les 4 types de peau (sèche, grasse, mixte, sensible), dérouler un soin visage complet et réaliser une manucure propre sans blesser les cuticules.',
        objectives: [
          'Distinguer peau sèche, grasse, mixte et sensible',
          'Enchaîner démaquillage → gommage doux → vapeur/masque → hydratation → SPF',
          'Appliquer les règles d’hygiène lors d’une manucure / pose de vernis',
        ],
        imageCaption: 'Séquence complète d’un soin visage en cabine et adaptation selon le type de peau.',
        diagramType: 'hair-care',
        sections: [
          {
            title: '1. Protocole soin visage en 5 étapes',
            body: '1) Nettoyage/démaquillage doux. 2) Exfoliation adaptée (grains fins ou enzymatique). 3) Masque ciblé (argile pour peau grasse/mixte, hydratant apaisant pour peau sèche/sensible). 4) Sérum/crème hydratante par effleurages ascendants. 5) Protection solaire (SPF 30–50) indispensable sous le soleil ivoirien.',
          },
          {
            title: '2. Onglerie : protéger la matrice de l’ongle',
            body: 'Ne jamais couper agressivement les cuticules vivantes : elles protègent la racine de l’ongle contre les infections. Repoussez-les délicatement après ramollissement tiède et désinfectez la lime ou utilisez une lime jetable par cliente.',
          },
        ],
        keyTakeaways: [
          'Une peau grasse a AUSSI besoin d’hydratation (avec un gel léger non comédogène).',
          'La protection solaire est l’étape anti-taches n°1 sur peaux mates à foncées.',
          'Proscrire les produits éclaircissants agressifs (hydroquinone non contrôlée, corticoïdes).',
        ],
        exercise: {
          title: 'Prescription de routine visage pour peau mixte',
          duration: '20 min',
          materials: ['Cahier esthétique'],
          steps: [
            'Décrivez la zone T (front, nez, menton) face aux joues.',
            'Sélectionnez un nettoyant, un masque et une crème adaptés.',
            'Justifiez l’ajout d’une crème solaire SPF 30–50 le matin.',
          ],
          expectedResult: 'Routine simple, saine et sans actifs agressifs.',
        },
        homework: {
          title: 'Conseil éthique face aux crèmes éclaircissantes dangereuses',
          prompt: 'Une cliente demande un produit dépigmentant fort vendu sur le marché pour « éclaircir vite » ses taches. Rédigez une réponse professionnelle expliquant les dangers dermatologiques et une alternative cosmétique saine.',
          deliverables: ['Risques précis des produits dépigmentants dangereux', 'Alternative sûre pour unifier le teint'],
          modelAnswer: 'Les crèmes éclaircissantes non contrôlées (corticoïdes, hydroquinone excessive, mercure) amincissent la peau, créent des vergetures irréversibles, des taches rebonds plus foncées (ochronose) et fragilisent la barrière cutanée. Alternative professionnelle : nettoyer en douceur, exfolier 1 fois/semaine, utiliser un sérum unifiant sûr (niacinamide, vitamine C douce) et appliquer chaque matin un écran solaire SPF 50 pour faire estomper les taches tout en sublimant l’éclat naturel.',
          gradingCriteria: [
            'Explique les effets indésirables sérieux',
            'Propose une routine saine unifiante et protectrice',
            'Adopte une posture éthique et respectueuse',
          ],
        },
        quiz: [
          {
            id: 'coi3-q1',
            question: 'Une peau grasse a-t-elle besoin de crème hydratante ?',
            options: ['Non, jamais', 'Oui, avec une texture gel/fluide légère non comédogène', 'Uniquement de l’huile pure', 'Uniquement de l’alcool'],
            correctIndex: 1,
            explanation: 'Une peau déshydratée surproduit du sébum pour se défendre ; un hydratant léger équilibre la barrière cutanée.',
          },
          {
            id: 'coi3-q2',
            question: 'Quelle étape termine toujours un soin visage réalisé en journée ?',
            options: ['Un gommage à gros grains', 'Une protection solaire SPF 30 à 50', 'Un rinçage à l’eau chaude', 'Rien'],
            correctIndex: 1,
            explanation: 'La peau fraîchement exfoliée est plus sensible aux UV qui provoquent les taches pigmentaires.',
          },
          {
            id: 'coi3-q3',
            question: 'Pourquoi évite-t-on de couper profondément les cuticules lors d’une manucure ?',
            options: ['Elles protègent la matrice contre les bactéries et champignons', 'Elles empêchent le vernis de sécher', 'Pour gagner du temps', 'C’est plus douloureux pour le client seulement'],
            correctIndex: 0,
            explanation: 'Les cuticules forment un joint naturel étanche protégeant la base de l’ongle.',
          },
        ],
      },
      {
        id: 'coi-ch4',
        number: 4,
        title: 'Gestion de salon, tarification et fidélisation',
        duration: '3h00',
        summary:
          'Organiser les rendez-vous, calculer la rentabilité par prestation et transformer chaque visiteuse en ambassadrice du salon.',
        objectives: [
          'Structurer une grille tarifaire transparente par prestation',
          'Éviter la rupture de stock des consommables clés',
          'Mettre en place un suivi client simple (fiche fidélité & WhatsApp)',
        ],
        imageCaption: 'Équation de rentabilité et parcours de fidélisation d’un institut de beauté.',
        diagramType: 'hair-salon',
        sections: [
          {
            title: '1. Connaître le vrai coût de chaque prestation',
            body: 'Calculez produits consommés (shampoing, crème, mèches, vernis) + temps passé + part du loyer/eau/électricité. Une cliente satisfaite du résultat ET du délai d’attente revient et recommande 3 amies.',
          },
          {
            title: '2. L’expérience client fait la différence',
            body: 'Ponctualité, accueil souriant, musique douce, eau fraîche offerte et envoi d’un rappel de rendez-vous ou conseil d’entretien 48 h après une prestation technique (tresses, soin, couleur) distinguent un salon professionnel.',
          },
        ],
        keyTakeaways: [
          'Afficher clairement les tarifs évite toute incompréhension au moment de payer.',
          'Proposer un soin rapide complémentaire augmente le panier moyen sans forcer.',
          'Photographier (avec accord) vos réalisations alimente vos réseaux sociaux.',
        ],
        exercise: {
          title: 'Construire une offre pack attractive',
          duration: '20 min',
          materials: ['Cahier de gestion'],
          steps: [
            'Listez 3 prestations individuelles avec leurs prix (ex. soin visage 8 000 FCFA, manucure 4 000 FCFA, brushing 5 000 FCFA).',
            'Créez un « Pack Éclat Week-end » offrant 10 à 15 % de remise.',
            'Rédigez un court message WhatsApp professionnel de rappel de rendez-vous.',
          ],
          expectedResult: 'Offre commerciale claire et message de fidélisation prêt à l’emploi.',
        },
        homework: {
          title: 'Répondre avec classe à un avis négatif',
          prompt: 'Une cliente écrit sur vos réseaux qu’elle a attendu 45 minutes malgré son rendez-vous. Rédigez une réponse publique polie, responsable et constructive qui préserve l’image du salon.',
          deliverables: ['Réponse publique courte et empathique', 'Action interne pour éviter la répétition'],
          modelAnswer: 'Réponse : « Bonjour Madame, nous sommes sincèrement désolés pour cette attente inhabituelle qui ne correspond pas à nos standards de ponctualité. Merci de nous l’avoir signalé. Nous aimerions vous offrir un soin express hydratant lors de votre prochaine visite ; contactez-nous en privé pour réserver le créneau qui vous convient. — L’équipe du salon. » Action interne : ajouter une marge tampon de 10 min entre deux rendez-vous longs et prévenir par SMS en cas de retard imprévu.',
          gradingCriteria: [
            'Reste calme, respectueux et sans excuse défensive',
            'Propose un geste commercial mesuré',
            'Identifie une correction organisationnelle réelle',
          ],
        },
        quiz: [
          {
            id: 'coi4-q1',
            question: 'Quel avantage principal offre un affichage clair de la grille tarifaire à l’entrée ?',
            options: ['Décorer le mur', 'Établir la transparence et éviter les litiges au paiement', 'Réduire la durée des coupes', 'Remplacer les produits'],
            correctIndex: 1,
            explanation: 'Connaître le prix à l’avance rassure la clientèle et facilite la vente de prestations complémentaires.',
          },
          {
            id: 'coi4-q2',
            question: 'Quelle action simple augmente durablement la fidélité après une coupe ou un soin ?',
            options: ['Oublier le nom du client', 'Envoyer un rappel aimable et un conseil d’entretien adapté', 'Augmenter les prix sans prévenir', 'Fermer sans horaire'],
            correctIndex: 1,
            explanation: 'Un suivi attentionné démontre votre expertise et maintient le lien entre deux visites.',
          },
          {
            id: 'coi4-q3',
            question: 'Avant de publier la photo de coiffure d’une cliente sur Facebook/Instagram, que faut-il faire ?',
            options: ['Publier sans rien dire', 'Demander son accord explicite', 'Mettre un faux nom', 'Publier uniquement son numéro'],
            correctIndex: 1,
            explanation: 'Respecter le droit à l’image protège la relation de confiance avec chaque cliente.',
          },
        ],
      },
    ],
  },

  {
    id: 'informatique',
    order: 7,
    code: 'INF',
    title: 'Informatique de Base',
    shortTitle: 'Informatique',
    category: 'Numérique & Gestion',
    duration: '12 heures',
    level: 'Débutant complet',
    description:
      'Prenez en main l’ordinateur avec assurance : matériel et clavier, organisation des fichiers, Word, Excel (formules de calcul), navigation web et cybersécurité quotidienne.',
    careerOutcomes: [
      'Assistant(e) administratif / secrétariat',
      'Opérateur de saisie & bureautique',
      'Autonomie numérique professionnelle',
    ],
    chapters: [
      {
        id: 'inf-ch1',
        number: 1,
        title: 'Anatomie d’un ordinateur et raccourcis essentiels',
        duration: '2h30',
        summary:
          'Distinguer matériel (hardware) et logiciel (software), comprendre CPU/RAM/SSD et gagner du temps grâce aux raccourcis clavier.',
        objectives: [
          'Expliquer le rôle du processeur (CPU), de la mémoire vive (RAM) et du stockage (SSD/HDD)',
          'Différencier système d’exploitation (Windows) et applications (Word, Chrome)',
          'Utiliser quotidiennement Ctrl+C, Ctrl+V, Ctrl+Z et Ctrl+S',
        ],
        imageCaption: 'Architecture interne simplifiée d’un ordinateur et flux de données.',
        diagramType: 'pc-hardware',
        sections: [
          {
            title: '1. Hardware vs Software',
            body: 'Le matériel (hardware) comprend tout ce qu’on peut toucher : écran, clavier, processeur (cerveau), RAM (bureau temporaire rapide), disque SSD (armoire de stockage permanent). Le logiciel (software) regroupe les programmes et fichiers.',
          },
          {
            title: '2. Les 5 raccourcis qui doublent votre vitesse',
            body: 'Mémorisez-les dès le premier jour :',
            bullets: [
              'Ctrl + C : Copier | Ctrl + V : Coller | Ctrl + X : Couper',
              'Ctrl + Z : Annuler la dernière erreur (indispensable !)',
              'Ctrl + S : Sauvegarder immédiatement son travail',
              'Alt + Tab : Basculer entre deux fenêtres ouvertes',
            ],
          },
        ],
        keyTakeaways: [
          'La RAM s’efface quand on éteint l’ordinateur ; le disque SSD conserve vos fichiers.',
          'Appuyez sur Ctrl + S toutes les 5 minutes lors de la rédaction d’un document.',
          'Toujours utiliser « Arrêter » dans le menu Démarrer plutôt que débrancher brutalement.',
        ],
        exercise: {
          title: 'Pratique des raccourcis et choix d’un PC',
          duration: '20 min',
          materials: ['Ordinateur ou clavier'],
          steps: [
            'Comparez un PC 4 Go RAM / disque HDD vs 8 Go RAM / disque SSD pour un travail bureautique.',
            'Testez Ctrl+C, Ctrl+V, Ctrl+Z et Ctrl+S dans un éditeur de texte.',
            'Expliquez pourquoi éteindre un PC par le bouton d’alimentation prolongé risque de corrompre vos fichiers.',
          ],
          expectedResult: 'Choix matériel argumenté et maîtrise des raccourcis clés.',
        },
        homework: {
          title: 'Recommander un ordinateur adapté à un secrétaire',
          prompt: 'Un petit bureau dispose de 280 000 FCFA pour acheter un PC portable dédié à Word, Excel, emails et navigation internet. Indiquez les caractéristiques minimales (RAM, stockage SSD, taille écran) et justifiez chaque point.',
          deliverables: ['Fiche technique recommandée', 'Explication simple du rôle de la RAM et du SSD'],
          modelAnswer: 'Configuration recommandée : Processeur Core i3/i5 récent (ou Ryzen 3/5), 8 Go de RAM (permet d’ouvrir Excel, Word et navigateur sans ralentir), stockage SSD 256 Go ou 512 Go (démarrage en 10 secondes, résiste aux chocs contrairement au vieux disque mécanique HDD), écran 14 ou 15,6 pouces confortable avec pavé numérique pour la saisie comptable, et autonomie batterie correcte face aux coupures.',
          gradingCriteria: [
            'Recommande 8 Go de RAM minimum',
            'Privilégie le SSD face au HDD',
            'Prend en compte le confort bureautique',
          ],
        },
        quiz: [
          {
            id: 'inf1-q1',
            question: 'Quel composant stocke vos documents de manière permanente même ordinateur éteint ?',
            options: ['La RAM', 'Le disque dur (HDD) ou SSD', 'Le processeur (CPU)', 'La souris'],
            correctIndex: 1,
            explanation: 'Le SSD/HDD assure la conservation à long terme, tandis que la RAM est une mémoire de travail temporaire.',
          },
          {
            id: 'inf1-q2',
            question: 'Quel raccourci clavier permet d’annuler immédiatement une erreur de frappe ou suppression ?',
            options: ['Ctrl + S', 'Ctrl + Z', 'Ctrl + P', 'Ctrl + X'],
            correctIndex: 1,
            explanation: 'Ctrl + Z revient instantanément en arrière d’une ou plusieurs actions.',
          },
          {
            id: 'inf1-q3',
            question: 'Quel avantage majeur offre un disque SSD par rapport à un ancien disque HDD ?',
            options: ['Il est beaucoup plus rapide et moins sensible aux chocs', 'Il remplace l’écran', 'Il supprime le besoin de batterie', 'Il empêche les virus'],
            correctIndex: 0,
            explanation: 'Sans pièce mécanique tournante, le SSD charge Windows et les fichiers 4 à 6 fois plus vite.',
          },
        ],
      },
      {
        id: 'inf-ch2',
        number: 2,
        title: 'Gestion des fichiers, dossiers et sauvegardes',
        duration: '2h30',
        summary:
          'Organiser un espace de travail numérique clair, nommer ses fichiers proprement et sauvegarder selon la règle 3-2-1.',
        objectives: [
          'Créer une arborescence claire (Année → Projet → Type)',
          'Reconnaître les extensions courantes (.docx, .xlsx, .pdf, .jpg)',
          'Appliquer la règle de sauvegarde 3-2-1 (PC + clé/disque + Cloud)',
        ],
        imageCaption: 'Arborescence modèle de dossiers professionnels et extensions de fichiers.',
        diagramType: 'pc-files',
        sections: [
          {
            title: '1. Ne plus jamais perdre un fichier sur le Bureau',
            body: 'Évitez d’enregistrer « document1.docx » ou « nouveau_final_v2.pdf » en vrac sur le Bureau. Utilisez une nomenclature standardisée : `2026-04_Devis_ClientX.pdf`.',
          },
          {
            title: '2. Reconnaître les formats de fichiers',
            body: '`.docx` (texte modifiable Word), `.xlsx` (tableur calculs Excel), `.pdf` (document final figé prêt à envoyer/imprimer), `.jpg/.png` (images).',
          },
        ],
        keyTakeaways: [
          'Toujours envoyer un CV ou une facture au format PDF afin que la mise en page ne bouge pas.',
          'Faire une sauvegarde hebdomadaire sur disque externe ou Cloud (Google Drive).',
          'Vider la Corbeille libère réellement de l’espace disque.',
        ],
        exercise: {
          title: 'Concevoir l’arborescence d’une petite entreprise',
          duration: '20 min',
          materials: ['Ordinateur ou feuille'],
          steps: [
            'Créez un dossier racine `IvoirAtelier_2026`.',
            'Ajoutez 4 sous-dossiers : `01_Administratif`, `02_Clients_Devis`, `03_Factures_Compta`, `04_Visuels`.',
            'Renommez proprement un fichier test avec la date AAAA-MM-JJ.',
          ],
          expectedResult: 'Structure claire permettant de retrouver n’importe quel document en moins de 10 secondes.',
        },
        homework: {
          title: 'Plan de sauvegarde après panne informatique',
          prompt: 'Un commerçant vient de perdre toute sa comptabilité suite au vol de son PC portable sans aucune sauvegarde. Expliquez-lui la règle 3-2-1 en termes simples avec des outils concrets accessibles en Côte d’Ivoire.',
          deliverables: ['Explication de la règle 3-2-1', 'Outils concrets et fréquence de sauvegarde'],
          modelAnswer: 'La règle 3-2-1 signifie : conserver 3 copies de vos données importantes (l’original + 2 sauvegardes), sur 2 supports différents (ex. disque dur/clé USB + stockage Cloud), dont 1 copie hors des locaux (Cloud comme Google Drive/OneDrive ou disque stocké à domicile). Ainsi, même en cas de vol, incendie ou panne électrique du PC, les données sont immédiatement récupérables depuis un autre appareil.',
          gradingCriteria: [
            'Explique fidèlement les 3 chiffres (3 copies, 2 supports, 1 hors site)',
            'Cite des solutions accessibles (Drive + disque externe)',
            'Propose une routine régulière réaliste',
          ],
        },
        quiz: [
          {
            id: 'inf2-q1',
            question: 'Quel format choisir pour envoyer un CV ou une facture par email sans casser la mise en page ?',
            options: ['.txt', '.pdf', '.bmp', '.exe'],
            correctIndex: 1,
            explanation: 'Le format PDF fige fidèlement polices, marges et tableaux sur tous les téléphones et ordinateurs.',
          },
          {
            id: 'inf2-q2',
            question: 'Quelle extension identifie un tableur Excel ?',
            options: ['.xlsx', '.mp3', '.jpg', '.docx'],
            correctIndex: 0,
            explanation: '`.xlsx` est le format standard des classeurs Microsoft Excel.',
          },
          {
            id: 'inf2-q3',
            question: 'Pourquoi faut-il conserver une copie de sauvegarde hors de son PC (Cloud ou disque externe rangé ailleurs) ?',
            options: ['Pour ralentir internet', 'Pour survivre au vol, à la panne disque ou à l’incendie', 'Pour imprimer en couleur', 'C’est obligatoire par le clavier'],
            correctIndex: 1,
            explanation: 'Si la seule copie se trouve dans le même ordinateur, une panne matérielle efface tout définitivement.',
          },
        ],
      },
      {
        id: 'inf-ch3',
        number: 3,
        title: 'Bureautique : Word et formules essentielles Excel',
        duration: '4h00',
        summary:
          'Mettre en forme un courrier professionnel sous Word et automatiser vos devis/stocks sur Excel avec SOMME, MOYENNE et SI.',
        objectives: [
          'Structurer un document Word avec titres, marges propres et alignement',
          'Écrire une formule Excel commençant toujours par `=`',
          'Utiliser `=SOMME()`, `=MOYENNE()`, `=MAX()` et `=SI()`',
        ],
        imageCaption: 'Grille de calcul Excel illustrant références de cellules et formules dynamiques.',
        diagramType: 'pc-office',
        sections: [
          {
            title: '1. Word : la mise en page professionnelle',
            body: 'Utilisez les styles (`Titre 1`, `Titre 2`, `Normal`) au lieu de grossir chaque ligne à la main. Alignez les paragraphes proprement, gardez 1 à 2 polices maximum et insérez des en-têtes/pieds de page (numéro de page, contact).',
          },
          {
            title: '2. Excel : ne calculez plus jamais à la main',
            body: 'Toute formule commence obligatoirement par le signe `=`.',
            bullets: [
              '`=B2*C2` : multiplie Quantité par Prix unitaire.',
              '`=SOMME(D2:D10)` : additionne toute la colonne Total.',
              '`=MOYENNE(E2:E10)` : calcule une moyenne automatiquement.',
              '`=SI(D2>=50000;"Remise";"Standard")` : applique une condition logique.',
            ],
          },
        ],
        keyTakeaways: [
          'Référencer les cellules (`=B2*C2`) plutôt que taper les chiffres en dur rend le tableau réutilisable.',
          'Utiliser la poignée de recopie en bas à droite d’une cellule pour étirer une formule sur 100 lignes.',
          'Vérifier l’aperçu avant impression pour éviter les colonnes coupées sur deux pages.',
        ],
        exercise: {
          title: 'Automatiser un mini-devis sur tableur',
          duration: '30 min',
          materials: ['Excel / LibreOffice Calc / Google Sheets ou papier'],
          steps: [
            'Colonnes : `Article` (A), `Quantité` (B), `Prix Unitaire` (C), `Total` (D).',
            'Écrivez la formule en `D2` qui calcule Quantité × Prix Unitaire.',
            'Écrivez la formule en `D6` qui additionne les lignes `D2` à `D5`.',
            'Ajoutez une formule `=SI(D6>=100000; D6*0,05; 0)` pour une remise fidélité de 5 %.',
          ],
          expectedResult: 'Devis dynamique automatisé sans calcul manuel.',
        },
        homework: {
          title: 'Suivi de stock simple avec alerte rupture',
          prompt: 'Vous tenez un tableau Excel où la colonne C contient le stock actuel et la colonne D le seuil minimal d’alerte (ex. 5 unités). Écrivez la formule exacte à placer en colonne E pour afficher automatiquement « Commander » si stock ≤ seuil, sinon « OK ».',
          deliverables: ['Formule Excel exacte', 'Explication du fonctionnement de chaque argument de SI()'],
          modelAnswer: 'Formule à saisir en E2 (puis à étirer vers le bas) : `=SI(C2<=D2;"Commander";"OK")`. Premier argument (test logique) : `C2<=D2` vérifie si le stock est inférieur ou égal au seuil. Deuxième argument : valeur affichée si VRAI (`"Commander"`). Troisième argument : valeur affichée si FAUX (`"OK"`).',
          gradingCriteria: [
            'Commence par `=`',
            'Utilise correctement les 3 arguments de SI()',
            'Met les textes entre guillemets doubles',
          ],
        },
        quiz: [
          {
            id: 'inf3-q1',
            question: 'Par quel symbole doit obligatoirement commencer toute formule Excel ?',
            options: ['+', '=', '#', '*'],
            correctIndex: 1,
            explanation: 'Le signe `=` indique à Excel qu’il doit calculer le contenu de la cellule au lieu de l’afficher comme simple texte.',
          },
          {
            id: 'inf3-q2',
            question: 'Que calcule la formule `=SOMME(B2:B8)` ?',
            options: ['Uniquement B2 et B8', 'La somme de toutes les cellules de B2 jusqu’à B8 incluse', 'La moyenne de B2 et B8', 'Le plus grand nombre'],
            correctIndex: 1,
            explanation: 'Les deux-points `:` désignent une plage continue entre deux cellules.',
          },
          {
            id: 'inf3-q3',
            question: 'Que fait la fonction `=SI(test; valeur_si_vrai; valeur_si_faux)` ?',
            options: ['Elle imprime la feuille', 'Elle affiche un résultat différent selon qu’une condition est vraie ou fausse', 'Elle supprime les doublons', 'Elle envoie un email'],
            correctIndex: 1,
            explanation: 'SI permet d’automatiser les décisions simples (remises, alertes stock, admission/ajournement).',
          },
        ],
      },
      {
        id: 'inf-ch4',
        number: 4,
        title: 'Navigation web, emails pros et cybersécurité',
        duration: '3h00',
        summary:
          'Rédiger des emails professionnels clairs, repérer les tentatives d’arnaque (phishing) et sécuriser ses comptes avec mots de passe forts + 2FA.',
        objectives: [
          'Structurer un email professionnel (Objet clair, formule de politesse, signature)',
          'Reconnaître les signes d’un lien d’hameçonnage (phishing)',
          'Activer la double authentification (2FA) sur messagerie et Mobile Money',
        ],
        imageCaption: 'Bouclier de protection numérique : 4 vérifications avant de cliquer ou payer.',
        diagramType: 'pc-security',
        sections: [
          {
            title: '1. Reconnaître un phishing en 5 secondes',
            body: 'Les arnaques jouent sur l’urgence (« compte bloqué dans 2 h ! », « gagnez un iPhone ! »). Vérifiez toujours l’adresse complète de l’expéditeur et ne communiquez JAMAIS votre code OTP, code secret Mobile Money ou mot de passe par message/appel.',
          },
          {
            title: '2. Mots de passe et double authentification (2FA)',
            body: 'Un bon mot de passe contient au moins 12 caractères mélangeant lettres, chiffres et symboles (ou une phrase secrète longue), unique pour chaque compte. La 2FA ajoute un code temporaire obligatoire même si quelqu’un vole votre mot de passe.',
          },
        ],
        keyTakeaways: [
          'Ne jamais utiliser la même date de naissance ou « 123456 » comme mot de passe.',
          'Vérifier la présence du cadenas HTTPS et l’orthographe exacte du nom de domaine.',
          'Mettre son PC et navigateur à jour corrige les failles de sécurité connues.',
        ],
        exercise: {
          title: 'Rédiger un email de candidature impeccable',
          duration: '20 min',
          materials: ['Client email ou cahier'],
          steps: [
            'Écrivez un objet précis (ex. `Candidature – Poste d’assistant bureautique – Nom`).',
            'Rédigez une salutation, 4 lignes motivées et une annonce de pièce jointe PDF.',
            'Terminez par une signature complète (Nom, téléphone, email).',
          ],
          expectedResult: 'Email professionnel direct, poli et exempt de fautes.',
        },
        homework: {
          title: 'Analyser un SMS frauduleux',
          prompt: 'Vous recevez le SMS suivant : « URGENT ! Votre compte Orange/Wave sera suspendu aujourd’hui. Cliquez sur http://secu-verification-compte.xyz et entrez votre code secret à 4 chiffres. » Relevez 4 indices d’arnaque et la bonne réaction.',
          deliverables: ['4 indices de phishing précis', 'Conduite sécurisée à tenir'],
          modelAnswer: 'Indices : (1) Ton d’urgence menaçant (« suspendu aujourd’hui »), (2) Lien HTTP non sécurisé et nom de domaine suspect `.xyz` différent de l’opérateur officiel, (3) Demande du code secret à 4 chiffres (qu’un opérateur officiel ne demande JAMAIS), (4) Message générique sans personnalisation. Réaction : ne pas cliquer, ne rien saisir, supprimer/signaler le SMS, et vérifier directement son compte dans l’application officielle.',
          gradingCriteria: [
            'Identifie l’urgence artificielle',
            'Repère le domaine frauduleux et la demande de code secret',
            'Donne la marche à suivre sûre',
          ],
        },
        quiz: [
          {
            id: 'inf4-q1',
            question: 'Un conseiller téléphonique vous demande votre code secret SMS pour « débloquer un transfert ». Que faites-vous ?',
            options: ['Je lui donne rapidement', 'Je raccroche immédiatement : aucun service officiel ne demande un code secret', 'Je lui donne la moitié du code', 'Je l’envoie par email'],
            correctIndex: 1,
            explanation: 'Le code OTP/secret donne un contrôle immédiat sur votre compte : ne le partagez jamais.',
          },
          {
            id: 'inf4-q2',
            question: 'À quoi sert la double authentification (2FA) ?',
            options: ['Doubler la vitesse du Wi-Fi', 'Ajouter une seconde vérification (code SMS/app) en plus du mot de passe', 'Imprimer recto-verso', 'Supprimer les publicités'],
            correctIndex: 1,
            explanation: 'Même en cas de fuite de mot de passe, l’attaquant reste bloqué sans le second facteur.',
          },
          {
            id: 'inf4-q3',
            question: 'Quel élément doit toujours figurer dans l’objet d’un email professionnel ?',
            options: ['Un simple « Salut »', 'Un titre court résumant clairement le sujet', 'Tout le texte du message', 'Rien (laisser vide)'],
            correctIndex: 1,
            explanation: 'Un objet clair permet au destinataire de comprendre et retrouver immédiatement votre message.',
          },
        ],
      },
    ],
  },

  {
    id: 'marketing',
    order: 8,
    code: 'MKT',
    title: 'Marketing sur les Réseaux',
    shortTitle: 'Marketing',
    category: 'Numérique & Gestion',
    duration: '10 heures',
    level: 'Débutant à pratique',
    description:
      'Attirez et convertissez des clients sur Facebook, Instagram, TikTok et WhatsApp Business grâce à des contenus engageants, des campagnes ciblées et le suivi du ROI.',
    careerOutcomes: [
      'Community manager / Gestionnaire de pages',
      'Commerçant e-commerce réseaux sociaux',
      'Consultant visibilité locale',
    ],
    chapters: [
      {
        id: 'mkt-ch1',
        number: 1,
        title: 'Comprendre son client cible et le tunnel de conversion',
        duration: '2h30',
        summary:
          'Définir son client idéal (persona), choisir les plateformes pertinentes et guider un abonné jusqu’à la commande WhatsApp.',
        objectives: [
          'Construire un persona simple (besoins, budget, freins, plateforme favorite)',
          'Comprendre les 4 étapes AIDA (Attention, Intérêt, Désir, Action)',
          'Optimiser sa bio et son lien WhatsApp Business',
        ],
        imageCaption: 'Entonnoir de conversion réseaux sociaux : de la vue vidéo à la vente encaissée.',
        diagramType: 'mkt-funnel',
        sections: [
          {
            title: '1. Vendre à tout le monde, c’est ne vendre à personne',
            body: 'Plus votre offre cible un besoin précis (ex. « chaussures confort pour infirmières et enseignantes à Abidjan »), plus vos publications résonnent et génèrent des messages qualifiés.',
          },
          {
            title: '2. Le tunnel Facebook / TikTok → WhatsApp Business',
            body: 'En Afrique de l’Ouest, la majorité des ventes se concluent en conversation directe sur WhatsApp Business. Utilisez un catalogue clair avec prix affichés, photos nettes et réponse rapide configurée.',
          },
        ],
        keyTakeaways: [
          'Chaque publication doit comporter un seul appel à l’action (CTA) clair.',
          'Afficher le prix ou une fourchette qualifie mieux les vrais acheteurs.',
          'Une bio claire répond en 3 secondes : Qui ? Quoi ? Où ? Comment commander ?',
        ],
        exercise: {
          title: 'Rédiger le persona d’une boutique de sacs locaux',
          duration: '20 min',
          materials: ['Cahier marketing'],
          steps: [
            'Définissez âge, ville, métier et budget moyen du client idéal.',
            'Listez ses 2 principales craintes avant d’acheter en ligne (arnaque, qualité réelle).',
            'Écrivez une bio Instagram/Facebook en 3 lignes avec appel à l’action WhatsApp.',
          ],
          expectedResult: 'Portrait client concret et bio orientée conversion.',
        },
        homework: {
          title: 'Optimiser une fiche produit qui convertit',
          prompt: 'Une boutique poste simplement « Sac dispo, prix inbox ». Transformez cette annonce en une publication complète suivant la structure AIDA (accroche, bénéfices, preuve/réassurance livraison, prix & appel à l’action).',
          deliverables: ['Post AIDA complet prêt à publier', 'Explication de l’avantage de la transparence prix/livraison'],
          modelAnswer: 'Accroche : « Fatiguée des sacs qui lâchent après deux mois ? » Intérêt/Désir : « Découvrez notre sac bandoulière cousu main en cuir synthétique épais — format idéal téléphone + agenda + portefeuille. Disponible en noir, camel et orange. » Preuve/Réassurance : « Paiement à la livraison à Abidjan · Échange gratuit sous 48 h. » Action : « Prix : 12 000 FCFA. Cliquez sur le lien WhatsApp pour réserver le vôtre avant rupture ! » La transparence élimine les curieux non acheteurs et accélère la commande.',
          gradingCriteria: [
            'Applique clairement les 4 étapes AIDA',
            'Lève les freins (qualité, paiement à la livraison)',
            'Inclut prix et CTA unique',
          ],
        },
        quiz: [
          {
            id: 'mkt1-q1',
            question: 'Que signifie l’acronyme AIDA en rédaction commerciale ?',
            options: ['Argent, Image, Don, Achat', 'Attention, Intérêt, Désir, Action', 'Alerte, Info, Date, Accord', 'Annonce, Idée, Devis, Avis'],
            correctIndex: 1,
            explanation: 'AIDA structure le message pour capter l’attention puis conduire logiquement vers l’action d’achat.',
          },
          {
            id: 'mkt1-q2',
            question: 'Quel avantage offre l’utilisation de WhatsApp Business par rapport à WhatsApp classique ?',
            options: ['Gratuité des forfaits data', 'Catalogue produits, réponses rapides, horaires et étiquettes clients', 'Plus besoin de photos', 'Suppression automatique des concurrents'],
            correctIndex: 1,
            explanation: 'WhatsApp Business structure votre suivi commercial et professionnalise votre relation client.',
          },
          {
            id: 'mkt1-q3',
            question: 'Combien d’appels à l’action (CTA) principaux recommande-t-on par publication ?',
            options: ['5 à 6 différents', '1 seul CTA clair et précis', 'Aucun', '10 liens externes'],
            correctIndex: 1,
            explanation: 'Trop d’options diluent l’attention : un seul geste demandé maximise le taux de clic.',
          },
        ],
      },
      {
        id: 'mkt-ch2',
        number: 2,
        title: 'Création de contenu engageant et calendrier éditorial',
        duration: '2h30',
        summary:
          'Équilibrer vos publications (éduquer, rassurer, vendre) et tourner des vidéos courtes efficaces simplement avec un smartphone.',
        objectives: [
          'Appliquer la règle 40/40/20 (Valeur/Preuve sociale/Vente directe)',
          'Capter l’attention dès les 3 premières secondes d’une vidéo (hook)',
          'Planifier une semaine de publications à l’avance',
        ],
        imageCaption: 'Répartition idéale d’un calendrier éditorial hebdomadaire performant.',
        diagramType: 'mkt-content',
        sections: [
          {
            title: '1. Ne pas publier uniquement « Achetez ! »',
            body: 'Alterner 4 types de contenus crée la confiance : (1) Éducatif / Astuces métier, (2) Coulisses / Fabrication (montre votre sérieux), (3) Témoignages / Avis clients (preuve sociale), (4) Offre commerciale directe.',
          },
          {
            title: '2. Réussir une vidéo smartphone sans gros budget',
            body: 'Mettez-vous face à une fenêtre (lumière naturelle gratuite), stabilisez le téléphone, nettoyez l’objectif avant de filmer, et démarrez par une phrase d’accroche dynamique sans longue introduction.',
          },
        ],
        keyTakeaways: [
          'La régularité (3 à 4 posts/semaine tenus sur 6 mois) bat largement 10 posts en un jour puis le silence.',
          'Nettoyer la lentille de la caméra améliore instantanément la netteté.',
          'Un témoignage client authentique convainc plus que 10 slogans publicitaires.',
        ],
        exercise: {
          title: 'Planifier 5 idées de posts pour une pâtisserie',
          duration: '20 min',
          materials: ['Feuille calendrier'],
          steps: [
            'Lundi : post coulisses (préparation pâte).',
            'Mardi : astuce rapide (conserver un gâteau moelleux).',
            'Jeudi : témoignage photo client satisfait.',
            'Vendredi : offre directe du week-end avec CTA WhatsApp.',
            'Dimanche : sondage interactif (saveur préférée : mangue ou cacao ?).',
          ],
          expectedResult: 'Calendrier éditorial équilibré prêt à exécuter.',
        },
        homework: {
          title: 'Écrire le script d’une vidéo courte (30 secondes)',
          prompt: 'Rédigez le script minute/plan par plan d’un Reel/TikTok de 30 secondes pour promouvoir un service de réparation de téléphones ou de couture.',
          deliverables: ['Accroche (0–3 s)', 'Démonstration/preuve (3–22 s)', 'CTA final (22–30 s)'],
          modelAnswer: '0–3 s (Hook visuel avant/après) : « Écran cassé ? Voici comment il redevient neuf en 45 minutes ! » 3–22 s (Plans serrés : démontage propre sur tapis ESD, test tactile, collage soigné, résultat lumineux) : voix-off simple expliquant que la garantie 30 jours et le test avant collage protègent le client. 22–30 s (Face caméra + texte) : « Envoyez le modèle de votre téléphone sur WhatsApp pour un devis immédiat gratuit. »',
          gradingCriteria: [
            'Accroche immédiate dès les 3 premières secondes',
            'Met en avant la preuve visuelle et la confiance',
            'Finit sur un appel à l’action concret',
          ],
        },
        quiz: [
          {
            id: 'mkt2-q1',
            question: 'Pourquoi les 3 premières secondes d’une vidéo TikTok ou Reel sont-elles décisives ?',
            options: ['Elles décident si le spectateur continue à regarder ou scrolle ailleurs', 'Elles changent le prix du forfait', 'Elles ferment le compte', 'C’est là qu’on met le logo pendant 10 secondes'],
            correctIndex: 0,
            explanation: 'Le « hook » doit immédiatement promettre un bénéfice ou montrer une image forte pour stopper le défilement.',
          },
          {
            id: 'mkt2-q2',
            question: 'Quel type de publication rassure le plus un nouveau prospect méfiant ?',
            options: ['Un texte flou en majuscules', 'Un avis client réel ou une démonstration coulisse transparente', 'Poster 20 fois le même prix', 'Cacher l’adresse'],
            correctIndex: 1,
            explanation: 'La preuve sociale (avis, avant/après, fabrication) démontre votre fiabilité concrètement.',
          },
          {
            id: 'mkt2-q3',
            question: 'Quelle astuce gratuite améliore radicalement la lumière d’une vidéo smartphone ?',
            options: ['Filmer dos à la fenêtre', 'Se placer face à une fenêtre éclairée naturellement', 'Éteindre toute lumière', 'Mettre un flash dans un miroir'],
            correctIndex: 1,
            explanation: 'La lumière naturelle frontale illumine nettement le produit et les détails sans bruit numérique.',
          },
        ],
      },
      {
        id: 'mkt-ch3',
        number: 3,
        title: 'Publicité ciblée Meta Ads et maîtrise du budget',
        duration: '2h30',
        summary:
          'Comprendre la différence entre « Booster » et Gestionnaire de publicités, cibler par ville/intérêts et tester plusieurs visuels.',
        objectives: [
          'Choisir le bon objectif publicitaire (Messages / Trafic / Ventes)',
          'Configurer un ciblage géographique local cohérent',
          'Tester 2 créatifs différents (A/B test) avant d’augmenter le budget',
        ],
        imageCaption: 'Paramétrage de base d’une campagne Meta Ads locale à petit budget.',
        diagramType: 'mkt-ads',
        sections: [
          {
            title: '1. Ne pas gaspiller son budget en boostant à l’aveugle',
            body: 'Dans le Gestionnaire de publicités Meta, choisissez l’objectif « Engagement → Applications de messagerie (WhatsApp) » pour recevoir directement des clients intéressés au lieu de simples « J’aime » qui ne paient pas le loyer.',
          },
          {
            title: '2. Règle de test à petit budget',
            body: 'Commencez toujours avec un test modeste pendant 3 à 5 jours (ex. 2 000 à 3 000 FCFA/jour) avec deux visuels ou accroches différentes. Coupez l’annonce la moins rentable et réinvestissez uniquement sur la gagnante.',
          },
        ],
        keyTakeaways: [
          'Les likes ne sont pas des ventes : mesurez le coût par message qualifié.',
          'Ciblez uniquement les zones où vous pouvez réellement livrer rapidement.',
          'Arrêter une pub déficitaire tôt protège votre trésorerie.',
        ],
        exercise: {
          title: 'Planifier un mini-test publicitaire',
          duration: '20 min',
          materials: ['Cahier budget'],
          steps: [
            'Définissez zone géographique, tranche d’âge et objectif (Messages WhatsApp).',
            'Préparez un budget test sur 4 jours à 2 500 FCFA/jour (total 10 000 FCFA).',
            'Imaginez deux visuels distincts : Photo studio vs Vidéo démonstration.',
          ],
          expectedResult: 'Plan de campagne testable sans risque financier majeur.',
        },
        homework: {
          title: 'Calculer la rentabilité d’une publicité payante',
          prompt: 'Vous dépensez 15 000 FCFA en publicité Facebook. Vous recevez 30 messages WhatsApp et concluez 6 ventes de robes (marge nette 6 000 FCFA par robe). Calculez le coût par message, le coût d’acquisition par vente (CPA) et votre bénéfice net après pub.',
          deliverables: ['Coût par message', 'Coût par vente (CPA)', 'Bénéfice net et verdict'],
          modelAnswer: 'Coût par message = 15 000 ÷ 30 = 500 FCFA. Coût d’acquisition par vente (CPA) = 15 000 ÷ 6 = 2 500 FCFA. Marge brute totale générée = 6 × 6 000 = 36 000 FCFA. Bénéfice net après publicité = 36 000 − 15 000 = 21 000 FCFA (ROI positif de +140 % sur le budget pub !). La campagne est rentable et peut être poursuivie.',
          gradingCriteria: [
            'Exactitude du coût par message (500 FCFA)',
            'Exactitude du CPA (2 500 FCFA)',
            'Décision claire basée sur le bénéfice net (+21 000 FCFA)',
          ],
        },
        quiz: [
          {
            id: 'mkt3-q1',
            question: 'Quel objectif publicitaire privilégier si vous vendez via discussion sur WhatsApp ?',
            options: ['Notoriété simple', 'Messages / Engagement vers WhatsApp', 'Vues de photo de profil', 'Trafic vers une page vide'],
            correctIndex: 1,
            explanation: 'L’algorithme cherche alors les utilisateurs réellement enclins à démarrer une conversation d’achat.',
          },
          {
            id: 'mkt3-q2',
            question: 'Pourquoi tester deux visuels différents (« A/B testing ») au début d’une campagne ?',
            options: ['Pour payer double', 'Pour identifier objectivement l’annonce qui attire le plus de vrais prospects au meilleur coût', 'Pour compliquer le compte', 'C’est interdit'],
            correctIndex: 1,
            explanation: 'Le public décide toujours mieux que notre intuition : l’A/B test réduit le coût d’acquisition.',
          },
          {
            id: 'mkt3-q3',
            question: 'Que mesure le « Coût par acquisition » (CPA) ?',
            options: ['Le nombre de followers', 'Le budget publicitaire dépensé divisé par le nombre de ventes réalisées', 'Le prix du téléphone', 'La longueur du texte'],
            correctIndex: 1,
            explanation: 'Pour rester rentable, votre CPA doit impérativement être inférieur à votre marge nette par vente.',
          },
        ],
      },
      {
        id: 'mkt-ch4',
        number: 4,
        title: 'Suivi des indicateurs (KPI) et relation client',
        duration: '2h30',
        summary:
          'Suivre les vrais chiffres qui comptent (taux de conversion, panier moyen, réachat) et bâtir une réputation durable.',
        objectives: [
          'Distinguer métriques de vanité (vues/likes) et indicateurs business (ventes/marges)',
          'Calculer un taux de conversion (ventes ÷ prospects)',
          'Transformer un acheteur ponctuel en client fidèle',
        ],
        imageCaption: 'Tableau de bord simplifié des 4 indicateurs marketing qui font croître une activité.',
        diagramType: 'mkt-metrics',
        sections: [
          {
            title: '1. Mesurer pour améliorer',
            body: 'Notez chaque semaine dans un simple tableau : nombre de messages reçus, nombre de ventes conclues, chiffre d’affaires généré et source (Facebook, TikTok, bouche-à-oreille). Si 50 personnes demandent le prix mais seulement 2 achètent, retravaillez votre réponse rapide ou votre offre de livraison.',
          },
        ],
        keyTakeaways: [
          'Taux de conversion = (Nombre de ventes ÷ Nombre de messages reçus) × 100.',
          'Répondre en moins de 15 minutes double souvent le taux de conclusion sur WhatsApp.',
          'Un message de satisfaction 3 jours après la livraison génère des avis positifs gratuits.',
        ],
        exercise: {
          title: 'Analyse de performance mensuelle',
          duration: '20 min',
          materials: ['Calculatrice'],
          steps: [
            'Canal A (TikTok) : 40 messages → 2 ventes.',
            'Canal B (Facebook) : 25 messages → 5 ventes.',
            'Calculez le taux de conversion de chaque canal et indiquez où concentrer vos efforts.',
          ],
          expectedResult: 'TikTok : 5 % ; Facebook : 20 % → Facebook convertit 4× mieux sur cette période.',
        },
        homework: {
          title: 'Séquence de relance polie sur WhatsApp',
          prompt: 'Un prospect a demandé le prix et les frais de livraison hier, puis n’a plus répondu. Rédigez un court message de relance respectueux et utile (sans paraître insistant) pour rouvrir la discussion.',
          deliverables: ['Message de relance WhatsApp', 'Conseil sur le bon délai d’envoi'],
          modelAnswer: 'Délai idéal : 24 h à 48 h plus tard. Message : « Bonjour [Prénom], j’espère que vous allez bien ! Avez-vous pu réfléchir au modèle [Nom] qui vous intéressait ? Si vous avez une question sur la taille ou la livraison dans votre quartier, je reste disponible avec plaisir. Il nous reste 2 exemplaires disponibles cette semaine. »',
          gradingCriteria: [
            'Ton courtois, personnalisé et non agressif',
            'Ouvre une question utile (taille/livraison)',
            'Rappelle une rareté honnête sans harceler',
          ],
        },
        quiz: [
          {
            id: 'mkt4-q1',
            question: 'Sur 20 personnes ayant envoyé un message, 4 ont acheté. Quel est le taux de conversion ?',
            options: ['4 %', '20 %', '25 %', '80 %'],
            correctIndex: 1,
            explanation: '(4 ÷ 20) × 100 = 20 % de conversion.',
          },
          {
            id: 'mkt4-q2',
            question: 'Laquelle de ces métriques est appelée « métrique de vanité » si elle n’est pas reliée aux ventes ?',
            options: ['Le bénéfice net', 'Le nombre brut de likes', 'Le coût par vente', 'Le taux de réachat'],
            correctIndex: 1,
            explanation: 'Des milliers de likes ne garantissent pas que votre entreprise encaisse réellement du chiffre d’affaires.',
          },
          {
            id: 'mkt4-q3',
            question: 'Quel délai de réponse sur WhatsApp maximise vos chances de conclure une vente ?',
            options: ['3 jours après', 'Moins de 15 à 30 minutes pendant les heures ouvrées', 'Uniquement le mois suivant', 'Ne jamais répondre'],
            correctIndex: 1,
            explanation: 'L’intention d’achat refroidit vite : répondre rapidement devance vos concurrents.',
          },
        ],
      },
    ],
  },

  {
    id: 'comptabilite',
    order: 9,
    code: 'CPT',
    title: 'Comptabilité de Base',
    shortTitle: 'Comptabilité',
    category: 'Numérique & Gestion',
    duration: '12 heures',
    level: 'Débutant à pratique',
    description:
      'Tenez une comptabilité propre pour votre commerce ou PME (inspiration SYSCOHADA) : livre de caisse, partie double, compte de résultat, bilan et suivi de trésorerie.',
    careerOutcomes: [
      'Aide-comptable / Caissier gestionnaire',
      'Dirigeant maîtrisant ses finances',
      'Responsable administratif TPE',
    ],
    chapters: [
      {
        id: 'cpt-ch1',
        number: 1,
        title: 'Séparation des caisses et tenue du journal quotidien',
        duration: '2h30',
        summary:
          'Appliquer la règle n°1 du gestionnaire (séparer argent personnel et argent entreprise) et enregistrer chaque entrée/sortie avec pièce justificative.',
        objectives: [
          'Distinguer recette (vente), dépense (charge) et prélèvement personnel',
          'Enregistrer chronologiquement les mouvements dans un livre de caisse',
          'Justifier chaque écriture par un reçu, ticket ou facture numérotée',
        ],
        imageCaption: 'Modèle de livre de caisse / journal des opérations quotidiennes avec solde cumulé.',
        diagramType: 'acc-journal',
        sections: [
          {
            title: '1. L’erreur fatale : mélanger sa poche et sa caisse',
            body: 'Prendre dans la caisse du magasin pour payer ses courses familiales fausse totalement le calcul du bénéfice et ruine discrètement les meilleures boutiques. Versez-vous plutôt un salaire fixe mensuel prévu dans les charges.',
          },
          {
            title: '2. Solde final de caisse',
            body: 'Chaque soir, vérifiez l’égalité : `Solde théorique = Solde initial + Total Entrées − Total Sorties`. Comparez ce montant à l’argent réel présent dans le tiroir et le compte Mobile Money professionnel.',
          },
        ],
        keyTakeaways: [
          'Pas de justificatif = risque d’oubli et d’écart de caisse.',
          'Tenir sa caisse chaque soir prend 10 minutes et évite des pertes majeures.',
          'Séparer les flux espèces, banque et Mobile Money professionnel.',
        ],
        exercise: {
          title: 'Clôturer une journée de caisse boutique',
          duration: '25 min',
          materials: ['Calculatrice', 'Feuille livre de caisse'],
          steps: [
            'Solde d’ouverture matin : 45 000 FCFA.',
            'Entrées : ventes comptant 82 000 FCFA + règlement client 25 000 FCFA.',
            'Sorties : achat marchandise 55 000 FCFA + transport 4 000 FCFA + électricité 6 000 FCFA.',
            'Calculez le solde théorique de clôture le soir.',
          ],
          expectedResult: '45 000 + 107 000 − 65 000 = 87 000 FCFA en caisse.',
        },
        homework: {
          title: 'Expliquer un écart de caisse',
          prompt: 'Votre livre de caisse indique 87 000 FCFA théoriques mais le comptage physique montre 82 000 FCFA. Listez 4 vérifications à faire immédiatement et une règle simple pour éviter la répétition.',
          deliverables: ['4 vérifications précises', 'Mesure préventive durable'],
          modelAnswer: '1) Recompter les billets et pièces une seconde fois. 2) Vérifier si un paiement a été encaissé par Mobile Money au lieu d’espèces. 3) Chercher un ticket de dépense rapide (ex. carburant, sachets, monnaie) non encore noté dans le journal. 4) Vérifier une erreur de rendu monnaie ou de calcul d’addition. Mesure préventive : noter chaque sortie immédiatement sur un bon de caisse signé avant même que le billet ne quitte le tiroir.',
          gradingCriteria: [
            'Vérifie le comptage et les moyens de paiement alternatifs',
            'Cherche les justificatifs non enregistrés',
            'Instaure une discipline temps réel',
          ],
        },
        quiz: [
          {
            id: 'cpt1-q1',
            question: 'Quelle formule donne le solde théorique en fin de journée ?',
            options: ['Entrées + Sorties', 'Solde initial + Entrées − Sorties', 'Solde initial − Entrées', 'Sorties ÷ Entrées'],
            correctIndex: 1,
            explanation: 'Le solde évolue en additionnant les encaissements et en soustrayant les décaissements.',
          },
          {
            id: 'cpt1-q2',
            question: 'Quelle est la règle d’or pour ne pas fausser les comptes d’un petit commerce ?',
            options: ['Utiliser la caisse pour ses courses personnelles', 'Séparer strictement argent personnel et argent de l’entreprise', 'Ne jamais compter la monnaie', 'Jeter les reçus'],
            correctIndex: 1,
            explanation: 'Se verser un salaire fixe protège la trésorerie et permet de connaître la vraie rentabilité.',
          },
          {
            id: 'cpt1-q3',
            question: 'Quelle pièce doit accompagner chaque dépense enregistrée ?',
            options: ['Un dessin', 'Un justificatif (facture, reçu, ticket numéroté)', 'Rien', 'Un SMS personnel'],
            correctIndex: 1,
            explanation: 'La pièce justificative prouve la réalité, le montant et le motif de chaque sortie d’argent.',
          },
        ],
      },
      {
        id: 'cpt-ch2',
        number: 2,
        title: 'Principe de la partie double (Débit / Crédit)',
        duration: '3h30',
        summary:
          'Comprendre la logique universelle des comptes en T (Débit = Emploi / Crédit = Ressource) inspirée du référentiel SYSCOHADA.',
        objectives: [
          'Comprendre pourquoi Total Débit doit toujours égaler Total Crédit',
          'Reconnaître les grandes classes SYSCOHADA (Actif/Passif, Charges 6, Produits 7)',
          'Passer une écriture simple d’achat et de vente',
        ],
        imageCaption: 'Comptes en T équilibrés illustrant le principe Débit (Emploi) = Crédit (Ressource).',
        diagramType: 'acc-taccount',
        sections: [
          {
            title: '1. Une opération = deux faces équilibrées',
            body: 'Dans chaque opération économique, on identifie d’où vient l’argent (la Ressource → Crédit) et à quoi il sert (l’Emploi → Débit). Exemple : vous payez 50 000 FCFA de marchandises en espèces → Crédit Caisse (50 000) / Débit Achats marchandises (50 000).',
          },
          {
            title: '2. Repères SYSCOHADA essentiels',
            body: 'En Afrique de l’Ouest (espace OHADA), retenez les classes clés :',
            bullets: [
              'Classe 1 : Capitaux et emprunts | Classe 2 : Immobilisations (machines, matériel)',
              'Classe 3 : Stocks | Classe 4 : Tiers (Fournisseurs, Clients)',
              'Classe 5 : Trésorerie (Banque, Caisse, Mobile Money)',
              'Classe 6 : Charges (dépenses) | Classe 7 : Produits (ventes)',
            ],
          },
        ],
        keyTakeaways: [
          'Règle absolue : `Total Débit = Total Crédit` pour chaque écriture.',
          'Les charges (classe 6) augmentent au Débit ; les produits/ventes (classe 7) augmentent au Crédit.',
          'Connaître la classe 4 permet de suivre qui vous doit de l’argent (Clients) et qui vous payez (Fournisseurs).',
        ],
        exercise: {
          title: 'Équilibrer deux écritures simples en T',
          duration: '25 min',
          materials: ['Cahier comptable'],
          steps: [
            'Opération A : Vente de marchandises 100 000 FCFA encaissée en caisse (identifiez le compte débité et crédité).',
            'Opération B : Achat d’une machine 250 000 FCFA payée par banque.',
            'Vérifiez que Total Débit = Total Crédit dans chaque cas.',
          ],
          expectedResult: 'A : Débit Caisse (57) 100 000 / Crédit Ventes (70) 100 000. B : Débit Matériel (24) 250 000 / Crédit Banque (52) 250 000.',
        },
        homework: {
          title: 'Enregistrer une vente à crédit et son règlement',
          prompt: 'Vous vendez pour 150 000 FCFA de prestations à un client qui paiera dans 15 jours, puis il règle par virement bancaire. Décrivez les deux écritures Débit/Crédit successives (date vente puis date règlement).',
          deliverables: ['Écriture n°1 (constatation de la créance client)', 'Écriture n°2 (encaissement du règlement)'],
          modelAnswer: '1) À la facturation : Débit Client (411) 150 000 FCFA / Crédit Ventes de services (706) 150 000 FCFA. La vente est déjà acquise mais l’argent n’est pas encore en banque. 2) Au virement reçu : Débit Banque (521) 150 000 FCFA / Crédit Client (411) 150 000 FCFA. Le compte Client revient à 0 (soldé) et la trésorerie augmente de 150 000 FCFA.',
          gradingCriteria: [
            'Utilise le compte Client (411) pour la vente à crédit',
            'Équilibre Débit = Crédit sur les deux écritures',
            'Solde proprement le compte client au règlement',
          ],
        },
        quiz: [
          {
            id: 'cpt2-q1',
            question: 'Dans la comptabilité en partie double, quelle égalité doit toujours être vérifiée ?',
            options: ['Débit > Crédit', 'Total Débit = Total Crédit', 'Crédit = 0', 'Clients = Charges'],
            correctIndex: 1,
            explanation: 'Chaque ressource (Crédit) trouve exactement son emploi (Débit), maintenant l’équilibre permanent.',
          },
          {
            id: 'cpt2-q2',
            question: 'Dans le plan SYSCOHADA, quelle classe regroupe les ventes (produits) ?',
            options: ['Classe 6', 'Classe 7', 'Classe 2', 'Classe 5'],
            correctIndex: 1,
            explanation: 'La classe 6 rassemble les charges (dépenses) et la classe 7 rassemble les produits (ventes/recettes).',
          },
          {
            id: 'cpt2-q3',
            question: 'Quel compte enregistre les sommes dues par un client qui achète à crédit ?',
            options: ['Fournisseurs', 'Clients (créance client)', 'Loyer', 'Caisse'],
            correctIndex: 1,
            explanation: 'Tant que la facture n’est pas payée, elle représente une créance dans le compte Clients.',
          },
        ],
      },
      {
        id: 'cpt-ch3',
        number: 3,
        title: 'Compte de résultat et bilan simplifié',
        duration: '3h00',
        summary:
          'Calculer votre bénéfice net réel (Produits − Charges) et lire ce que l’entreprise possède (Actif) face à ce qu’elle doit (Passif).',
        objectives: [
          'Calculer marge brute et résultat net (bénéfice ou perte)',
          'Distinguer Actif (biens, stock, trésorerie) et Passif (capital, dettes)',
          'Ne pas confondre chiffre d’affaires et bénéfice !',
        ],
        imageCaption: 'Équilibre fondamental du Bilan (Actif = Passif) et cascade du Compte de résultat.',
        diagramType: 'acc-balance',
        sections: [
          {
            title: '1. Chiffre d’affaires ≠ Bénéfice',
            body: 'Le chiffre d’affaires (CA) est le total de vos ventes. Le bénéfice net (ou perte) est ce qu’il reste vraiment après avoir déduit TOUS les achats, loyers, salaires, transports, électricité, taxes et amortissements.',
          },
          {
            title: '2. Le Bilan : la photographie patrimoniale',
            body: 'À gauche, l’Actif (ce que possède l’entreprise : matériel, stock, créances clients, caisse/banque). À droite, le Passif (comment c’est financé : capital propre, réserves, emprunts bancaires, dettes fournisseurs). Toujours : `Total Actif = Total Passif`.',
          },
        ],
        keyTakeaways: [
          'Résultat net = Total Produits (7) − Total Charges (6).',
          'Une entreprise peut vendre beaucoup (fort CA) tout en faisant des pertes si ses charges explosent.',
          'Le Bilan mesure le patrimoine à une date donnée ; le Compte de résultat mesure la performance sur une période.',
        ],
        exercise: {
          title: 'Calculer le résultat net mensuel d’un atelier',
          duration: '20 min',
          materials: ['Calculatrice'],
          steps: [
            'Ventes du mois : 1 200 000 FCFA.',
            'Achats matières : 480 000 FCFA · Loyer : 150 000 · Salaires : 300 000 · Électricité/eau/transport : 90 000.',
            'Calculez la marge brute (Ventes − Achats matières) puis le résultat net final.',
          ],
          expectedResult: 'Marge brute = 720 000 FCFA ; Total charges = 1 020 000 FCFA ; Résultat net = +180 000 FCFA (bénéfice).',
        },
        homework: {
          title: 'Dresser un mini-bilan d’ouverture',
          prompt: 'Un entrepreneur crée sa boutique avec 500 000 FCFA d’apport personnel et un emprunt familial de 300 000 FCFA. Avec cet argent, il achète du matériel (250 000 FCFA), du stock (400 000 FCFA) et garde le reste en caisse. Présentez l’Actif et le Passif et vérifiez l’équilibre.',
          deliverables: ['Tableau Actif détaillé', 'Tableau Passif détaillé', 'Vérification Actif = Passif'],
          modelAnswer: 'ACTIF : Matériel 250 000 + Stock 400 000 + Caisse (800 000 − 650 000) 150 000 = Total Actif 800 000 FCFA. PASSIF : Capital propre 500 000 + Dettes/Emprunt 300 000 = Total Passif 800 000 FCFA. L’égalité patrimoniale est parfaitement vérifiée.',
          gradingCriteria: [
            'Classe correctement matériel/stock/caisse à l’Actif',
            'Classe capital/emprunt au Passif',
            'Équilibre exact à 800 000 FCFA',
          ],
        },
        quiz: [
          {
            id: 'cpt3-q1',
            question: 'Quelle formule permet de calculer le Résultat Net d’un exercice ?',
            options: ['Actif + Passif', 'Total Produits − Total Charges', 'Total Ventes + Achats', 'Caisse × 2'],
            correctIndex: 1,
            explanation: 'Un bénéfice apparaît lorsque les produits dépassent les charges ; sinon c’est une perte.',
          },
          {
            id: 'cpt3-q2',
            question: 'Où inscrit-on un ordinateur appartenant à l’entreprise dans le Bilan ?',
            options: ['À l’Actif (immobilisation)', 'Dans les produits exceptionnels', 'Au Passif (dette)', 'Dans les salaires'],
            correctIndex: 0,
            explanation: 'L’ordinateur est un bien durable possédé et utilisé par l’entreprise : il figure à l’Actif.',
          },
          {
            id: 'cpt3-q3',
            question: 'Vrai ou faux : un fort chiffre d’affaires garantit automatiquement un fort bénéfice.',
            options: ['Vrai', 'Faux (si les charges dépassent les ventes, l’entreprise perd de l’argent)'],
            correctIndex: 1,
            explanation: 'Seule la maîtrise des coûts et marges transforme le chiffre d’affaires en bénéfice net.',
          },
        ],
      },
      {
        id: 'cpt-ch4',
        number: 4,
        title: 'Trésorerie, seuil de rentabilité et relance factures',
        duration: '3h00',
        summary:
          'Calculer le point mort (nombre de ventes minimum pour couvrir vos charges) et prévenir les pannes de trésorerie.',
        objectives: [
          'Distinger charges fixes (loyer, salaires) et charges variables (achats, emballages)',
          'Calculer le seuil de rentabilité en unités ou en FCFA',
          'Mettre en place un plan de trésorerie prévisionnel simple',
        ],
        imageCaption: 'Graphique du seuil de rentabilité : intersection entre chiffre d’affaires et charges totales.',
        diagramType: 'acc-cashflow',
        sections: [
          {
            title: '1. Connaître son point mort',
            body: 'Vos charges fixes tombent chaque mois même si vous ne vendez rien. Formule magique : `Point mort (unités) = Charges fixes ÷ Marge unitaire`. Ce chiffre devient votre objectif de survie mensuel minimal.',
          },
          {
            title: '2. Protéger son cash (BFR)',
            body: 'Un patron peut faire du bénéfice sur papier mais fermer faute de liquide si ses clients paient à 60 jours alors que ses fournisseurs exigent d’être payés comptant. Demandez des acomptes et relancez poliment avant échéance.',
          },
        ],
        keyTakeaways: [
          'Charges fixes = indépendantes du volume de ventes ; Charges variables = proportionnelles aux ventes.',
          'Conserver un matelas de trésorerie couvrant 1 à 2 mois de charges fixes protège des imprévus.',
          'Facturer le jour même de la livraison accélère les encaissements.',
        ],
        exercise: {
          title: 'Calculer le point mort d’un kiosque sandwich',
          duration: '20 min',
          materials: ['Calculatrice'],
          steps: [
            'Charges fixes mensuelles (loyer + gaz + salaire) : 240 000 FCFA.',
            'Prix de vente d’un sandwich : 1 500 FCFA ; coût variable (pain/garniture/sac) : 700 FCFA.',
            'Calculez la marge unitaire puis le nombre minimum de sandwichs à vendre par mois pour être à l’équilibre.',
          ],
          expectedResult: 'Marge unitaire = 800 FCFA. Seuil = 240 000 ÷ 800 = 300 sandwichs/mois (soit ~12 par jour sur 25 jours).',
        },
        homework: {
          title: 'Plan de sauvetage trésorerie',
          prompt: 'Une petite entreprise réalise de bonnes ventes à crédit mais ne parvient plus à payer le loyer le 5 du mois. Proposez 3 actions concrètes immédiates pour rééquilibrer la trésorerie sans emprunter à taux élevé.',
          deliverables: ['3 actions de trésorerie immédiates', 'Règle commerciale durable'],
          modelAnswer: '1) Relancer immédiatement les factures échues avec remise légère (2 %) pour paiement comptant rapide. 2) Instaurer un acompte obligatoire de 40 à 50 % sur toute nouvelle commande et limiter les crédits clients à 15 jours max. 3) Écouler les stocks dormants par une promotion ciblée et négocier un étalement d’une semaine sur une échéance fournisseur non critique.',
          gradingCriteria: [
            'Agit directement sur le délai d’encaissement client',
            'Propose l’acompte préventif',
            'Évite le surendettement court terme',
          ],
        },
        quiz: [
          {
            id: 'cpt4-q1',
            question: 'Le loyer mensuel d’une boutique est une :',
            options: ['Charge variable', 'Charge fixe', 'Recette', 'Immobilisation gratuite'],
            correctIndex: 1,
            explanation: 'Le loyer reste identique quel que soit le nombre de clients servis dans le mois.',
          },
          {
            id: 'cpt4-q2',
            question: 'Que représente le « seuil de rentabilité » (point mort) ?',
            options: ['Le niveau de ventes où le bénéfice est exactement égal à 0 (charges couvertes)', 'Le maximum de dettes possibles', 'La faillite', 'Le prix du loyer'],
            correctIndex: 0,
            explanation: 'Au-dessus du point mort, chaque vente supplémentaire commence réellement à générer du bénéfice net.',
          },
          {
            id: 'cpt4-q3',
            question: 'Quelle pratique améliore immédiatement la trésorerie sur les commandes sur mesure ?',
            options: ['Livrer sans facture', 'Demander un acompte (40–50 %) à la commande', 'Accepter d’être payé dans 1 an', 'Baisser le prix sous le coût d’achat'],
            correctIndex: 1,
            explanation: 'L’acompte finance les achats de matières premières et réduit fortement les impayés.',
          },
        ],
      },
    ],
  },

  {
    id: 'entrepreneuriat',
    order: 10,
    code: 'ENT',
    title: 'Entrepreneuriat',
    shortTitle: 'Entrepreneuriat',
    category: 'Numérique & Gestion',
    duration: '12 heures',
    level: 'Tous niveaux',
    description:
      'Passez de l’idée à l’entreprise rentable : étude de marché terrain, Business Model Canvas, fixation des prix, gestion juridique/fiscale simplifiée et pitch investisseurs.',
    careerOutcomes: [
      'Fondateur / Chef d’entreprise autonome',
      'Porteur de projet prêt au financement',
      'Auto-entrepreneur structuré',
    ],
    chapters: [
      {
        id: 'ent-ch1',
        number: 1,
        title: 'Valider son idée et bâtir son Business Model Canvas',
        duration: '3h00',
        summary:
          'Identifier un vrai problème rentable, interroger 10 clients potentiels avant d’investir et structurer son modèle sur une seule page.',
        objectives: [
          'Distinger une bonne idée d’une vraie opportunité commerciale',
          'Compléter les 9 blocs essentiels du Business Model Canvas (BMC)',
          'Tester une offre minimale (MVP) à faible coût',
        ],
        imageCaption: 'Business Model Canvas visuel en 9 blocs pour clarifier toute activité.',
        diagramType: 'ent-bmc',
        sections: [
          {
            title: '1. Ne jamais investir tout son capital sans tester',
            body: 'Une entreprise échoue rarement faute d’envie, mais souvent parce qu’elle vend un produit que les clients ne jugent pas prioritaire. Avant de louer un grand local, parlez à 10–15 clients cibles et obtenez vos premières précommandes réelles.',
          },
          {
            title: '2. Le Business Model Canvas : votre carte routière',
            body: 'Sur une seule feuille, clarifiez : Proposition de valeur (quel problème résolvez-vous ?), Segments clients, Canaux de vente, Relation client, Sources de revenus, Ressources clés, Activités clés, Partenaires et Structure de coûts.',
          },
        ],
        keyTakeaways: [
          'Les clients achètent une solution à un problème (gain de temps, économie, confort, statut).',
          'Commencer petit (MVP), apprendre des retours, puis grandir avec les bénéfices.',
          'Écouter vos 5 premiers clients payants vaut mieux que 100 avis d’amis.',
        ],
        exercise: {
          title: 'Esquisser son propre Business Model Canvas',
          duration: '25 min',
          materials: ['Schéma BMC ci-dessus', 'Cahier projet'],
          steps: [
            'Décrivez en 1 phrase le problème précis que résout votre futur métier/service.',
            'Remplissez 4 blocs prioritaires : Clients cibles, Proposition de valeur, Canaux, Revenus.',
            'Listez 3 questions terrain à poser à un client réel demain.',
          ],
          expectedResult: 'Fondations claires d’un projet viable avant toute dépense lourde.',
        },
        homework: {
          title: 'Concevoir un test MVP à moins de 25 000 FCFA',
          prompt: 'Un jeune souhaite ouvrir un grand restaurant de jus naturels mais a un budget serré. Décrivez comment il peut valider sa demande réelle en 2 semaines (MVP) avant de signer un bail commercial coûteux.',
          deliverables: ['Description du test terrain à petit budget', 'Critère chiffré de validation pour passer à l’étape suivante'],
          modelAnswer: 'Au lieu de louer un local, il fabrique 3 saveurs signatures à domicile dans le respect de l’hygiène, conçoit des bouteilles étiquetées propres et propose des livraisons sur commande WhatsApp auprès de 2 immeubles de bureaux ou salons voisins. Budget initial (fruits, bouteilles, glacière) < 25 000 FCFA. Critère de validation : obtenir au moins 50 bouteilles vendues et 40 % de clients qui recommandent sur 2 semaines avant d’investir dans un kiosque.',
          gradingCriteria: [
            'Réduit radicalement le risque financier initial',
            'Vise de vrais clients payants',
            'Définit un objectif chiffré de validation',
          ],
        },
        quiz: [
          {
            id: 'ent1-q1',
            question: 'Qu’est-ce qu’un « MVP » (Produit Minimum Viable) ?',
            options: ['Un local de luxe', 'Une première version simple et peu coûteuse permettant de tester la demande réelle', 'Un emprunt bancaire', 'Un logo cher'],
            correctIndex: 1,
            explanation: 'Le MVP valide que des clients sont prêts à payer avant d’engager des investissements lourds.',
          },
          {
            id: 'ent1-q2',
            question: 'Combien de blocs structurent le Business Model Canvas ?',
            options: ['3 blocs', '9 blocs', '25 blocs', '2 blocs'],
            correctIndex: 1,
            explanation: 'Les 9 blocs synthétisent l’offre, la clientèle, l’infrastructure et l’équilibre financier.',
          },
          {
            id: 'ent1-q3',
            question: 'Quelle validation compte le plus au lancement d’une activité ?',
            options: ['Des compliments de proches', 'Des premiers clients réels prêts à payer', 'Un joli nom seul', 'Un long document non testé'],
            correctIndex: 1,
            explanation: 'L’acte d’achat réel est la preuve la plus fiable de la valeur de votre offre.',
          },
        ],
      },
      {
        id: 'ent-ch2',
        number: 2,
        title: 'Stratégie de prix, marge et financement malin',
        duration: '3h00',
        summary:
          'Fixer un prix juste sans brader son travail, éviter le piège du « moins cher » et identifier les sources de financement adaptées.',
        objectives: [
          'Calculer un prix basé sur les coûts + la valeur perçue + la concurrence',
          'Comprendre les dangers d’une guerre des prix',
          'Comparer autofinancement, tontine structurée, subventions/concours et microfinance',
        ],
        imageCaption: 'Construction d’un prix rentable et équilibre entre coût, valeur client et concurrence.',
        diagramType: 'ent-pricing',
        sections: [
          {
            title: '1. Ne jamais copier bêtement le prix du concurrent',
            body: 'Votre concurrent ne connaît peut-être pas ses propres coûts ou achète en très gros volume. Démarquez-vous par la qualité, la ponctualité, la garantie ou l’emballage plutôt qu’en détruisant votre marge.',
          },
          {
            title: '2. Financer le démarrage intelligemment',
            body: 'Privilégiez dans cet ordre : (1) Autofinancement et épargne personnelle, (2) Précommandes clients (acompte), (3) Concours/appuis jeunes entrepreneurs, (4) Microfinance/emprunt uniquement quand le modèle est déjà prouvé rentable.',
          },
        ],
        keyTakeaways: [
          'Un prix trop bas inspire parfois la méfiance sur la qualité et épuise l’entrepreneur.',
          'Ne jamais emprunter pour combler une mauvaise gestion quotidienne.',
          'La marge finance votre croissance, votre équipement et vos imprévus.',
        ],
        exercise: {
          title: 'Comparer 2 stratégies de positionnement prix',
          duration: '20 min',
          materials: ['Calculatrice'],
          steps: [
            'Scénario A : vendre 100 articles avec 500 FCFA de marge (50 000 FCFA total).',
            'Scénario B : vendre 40 articles mieux présentés avec 2 000 FCFA de marge (80 000 FCFA total).',
            'Comparez la charge de travail, le stock immobilisé et le gain final.',
          ],
          expectedResult: 'Le scénario B génère 60 % de bénéfice en plus avec moins d’épuisement logistique.',
        },
        homework: {
          title: 'Défendre son tarif face à « C’est trop cher ! »',
          prompt: 'Un prospect trouve votre devis de prestation supérieur de 20 % au prestataire du quartier. Rédigez une réponse professionnelle qui défend votre prix sans baisser immédiatement votre tarif.',
          deliverables: ['Réponse valorisant qualité/garantie/délais', 'Alternative optionnelle (version réduite plutôt que remise gratuite)'],
          modelAnswer: '« Je comprends tout à fait votre souci de budget ! La différence de prix s’explique par trois éléments inclus : matériaux certifiés de première qualité, respect strict du délai convenu et garantie écrite de 30 jours après livraison. Si vous souhaitez rester dans un budget inférieur, nous pouvons retirer l’option secondaire [X] plutôt que compromettre la durabilité de base. Qu’en pensez-vous ? »',
          gradingCriteria: [
            'Reste digne et orienté valeur perçue',
            'Ne brade pas sa marge sans contrepartie',
            'Propose une adaptation intelligente du périmètre',
          ],
        },
        quiz: [
          {
            id: 'ent2-q1',
            question: 'Quel est le principal risque d’être systématiquement le moins cher du marché ?',
            options: ['Gagner trop vite', 'Épuiser sa trésorerie sans pouvoir financer la qualité ni les imprévus', 'Attirer trop d’investisseurs', 'Aucun risque'],
            correctIndex: 1,
            explanation: 'Des marges trop faibles rendent l’entreprise fragile à la moindre hausse de coût ou panne.',
          },
          {
            id: 'ent2-q2',
            question: 'Quel est le meilleur moment pour contracter un emprunt bancaire ou microfinance ?',
            options: ['Avant d’avoir testé son idée', 'Une fois le modèle testé et prouvé rentable pour accélérer', 'Pour payer ses vacances', 'Pour couvrir une perte chronique'],
            correctIndex: 1,
            explanation: 'La dette doit servir de levier de croissance à un modèle rentable, jamais de pansement à une perte.',
          },
          {
            id: 'ent2-q3',
            question: 'Si un client demande un rabais, quelle approche préserve le mieux votre crédibilité ?',
            options: ['Accepter aussitôt −50 %', 'Expliquer la valeur incluse ou ajuster le contenu du service plutôt que brader', 'Se fâcher', 'Ne plus répondre'],
            correctIndex: 1,
            explanation: 'Protéger son tarif maintient l’image de qualité et votre viabilité économique.',
          },
        ],
      },
      {
        id: 'ent-ch3',
        number: 3,
        title: 'Acquisition client, vente et gestion d’équipe',
        duration: '3h00',
        summary:
          'Convertir les prospects en clients réguliers, organiser les tâches et déléguer efficacement quand l’activité grandit.',
        objectives: [
          'Structurer une argumentation commerciale centrée sur le bénéfice client',
          'Mettre en place un bouche-à-oreille actif (parrainage simple)',
          'Rédiger des fiches de poste claires avant de recruter un premier aide',
        ],
        imageCaption: 'Cycle d’acquisition et de recommandation locale pour TPE en croissance.',
        diagramType: 'ent-marketing',
        sections: [
          {
            title: '1. Parler bénéfices, pas seulement caractéristiques',
            body: 'Les clients se soucient moins de la technique pure que du résultat concret : « Des panneaux qui coupent 100 % des factures de délestage le soir » parle plus que « cellules mono 21 % ».',
          },
          {
            title: '2. Déléguer sans perdre la qualité',
            body: 'Avant d’embaucher, documentez vos procédures simples (ex. ouverture boutique, contrôle qualité, accueil client). Recrutez d’abord sur la fiabilité et l’envie d’apprendre.',
          },
        ],
        keyTakeaways: [
          'Un programme de parrainage simple (« −10 % ou cadeau à chaque ami recommandé ») réduit le coût d’acquisition.',
          'Écouter 70 % du temps et parler 30 % du temps fait les meilleurs vendeurs.',
          'Formaliser les objectifs hebdomadaires responsabilise l’équipe.',
        ],
        exercise: {
          title: 'Transformer une caractéristique en bénéfice client',
          duration: '20 min',
          materials: ['Cahier commercial'],
          steps: [
            'Traduissez 3 caractéristiques techniques de votre métier choisi en bénéfices concrets (temps gagné, argent économisé, sérénité).',
            'Imaginez une offre de parrainage simple à lancer dès votre 10e client satisfait.',
          ],
          expectedResult: 'Argumentaire naturel, concret et persuasif.',
        },
        homework: {
          title: 'Fiche de poste pour un premier assistant',
          prompt: 'Votre atelier déborde de commandes et vous recrutez un premier apprenti/assistant. Rédigez une fiche concise indiquant 4 missions quotidiennes, les horaires, et le critère n°1 de réussite au bout d’un mois.',
          deliverables: ['4 missions claires', 'Indicateur objectif d’évaluation à 30 jours'],
          modelAnswer: 'Missions quotidiennes : (1) Accueil client et tenue de la propreté de l’atelier dès 8h, (2) Préparation du matériel et inventaire des consommables manquants, (3) Exécution des tâches de base contrôlées et mise en ordre du poste, (4) Enregistrement des commandes et encaissements validés. Critère de réussite à 30 jours : ponctualité irréprochable, zéro oubli de commande et maîtrise autonome des 3 gestes techniques de base.',
          gradingCriteria: [
            'Définit des missions précises et observables',
            'Précise le cadre horaire et rigueur',
            'Fixe un critère d’évaluation mesurable',
          ],
        },
        quiz: [
          {
            id: 'ent3-q1',
            question: 'Qu’est-ce qui convainc généralement le plus vite un acheteur ?',
            options: ['Un jargon technique compliqué', 'Le bénéfice concret que le produit apporte à son quotidien', 'Parler sans écouter', 'Critiquer les concurrents'],
            correctIndex: 1,
            explanation: 'Le client veut comprendre comment votre offre résout son problème précis.',
          },
          {
            id: 'ent3-q2',
            question: 'Quelle proportion d’écoute / parole caractérise un bon entretien commercial ?',
            options: ['90 % parler / 10 % écouter', '70 % écouter / 30 % parler', '100 % silence', '50 % parler des concurrents'],
            correctIndex: 1,
            explanation: 'Poser de bonnes questions et écouter révèle exactement les objections et le besoin réel.',
          },
          {
            id: 'ent3-q3',
            question: 'Pourquoi rédiger une courte fiche de tâches avant de déléguer ?',
            options: ['Pour éviter les malentendus et garantir la qualité constante', 'Pour imprimer plus de papier', 'C’est inutile dans une petite équipe', 'Pour retarder le recrutement'],
            correctIndex: 0,
            explanation: 'Des attentes claires permettent à un collaborateur de réussir rapidement sans improviser.',
          },
        ],
      },
      {
        id: 'ent-ch4',
        number: 4,
        title: 'Formalisation, plan d’affaires et pitch 2 minutes',
        duration: '3h00',
        summary:
          'Structurer son mini business plan, comprendre les étapes de formalisation (entreprenant / RCCM) et présenter son projet avec assurance.',
        objectives: [
          'Assembler un mini plan d’affaires clair sur 1 à 2 pages',
          'Comprendre les avantages de la formalisation légale (marchés, banques, crédibilité)',
          'Rédiger et délivrer un pitch convaincant en moins de 2 minutes',
        ],
        imageCaption: 'Structure d’un mini business plan et chronologie d’un pitch 120 secondes.',
        diagramType: 'ent-plan',
        sections: [
          {
            title: '1. Pourquoi formaliser son entreprise ?',
            body: 'L’immatriculation (ex. statut de l’entreprenant, entreprise individuelle ou SARL auprès du CEPICI en Côte d’Ivoire) ouvre la porte aux contrats avec les entreprises, aux comptes bancaires dédiés, aux financements institutionnels et renforce fortement la confiance des clients.',
          },
          {
            title: '2. La structure d’un pitch mémorable en 5 temps',
            body: '1) Problème vécu par les clients. 2) Votre solution concrète. 3) Preuve / traction déjà obtenue. 4) Modèle économique (comment vous gagnez de l’argent). 5) Votre besoin précis (ce que vous demandez).',
          },
        ],
        keyTakeaways: [
          'Un pitch court, chiffré et enthousiaste convainc bien plus qu’un long discours flou.',
          'Tenir vos comptes propres dès le jour 1 facilite toutes vos demandes de financement.',
          'Passer à l’action dès aujourd’hui avec vos nouvelles compétences fait la vraie différence.',
        ],
        exercise: {
          title: 'Chronométrer son pitch de 90 secondes',
          duration: '20 min',
          materials: ['Chronomètre téléphone', 'Feuille notes'],
          steps: [
            'Rédigez 1 phrase pour chacun des 5 temps : Problème, Solution, Preuve, Revenus, Demande.',
            'Lisez-la à voix haute en vous chronométrant (objectif : 60 à 90 secondes).',
            'Supprimez tout mot compliqué ou hésitation.',
          ],
          expectedResult: 'Pitch fluide prêt pour un client, partenaire ou jury de financement.',
        },
        homework: {
          title: 'Mini-plan d’affaires final de votre projet',
          prompt: 'Synthétisez votre projet personnel (dans le métier choisi sur Ivoir’Métier Pro) en 5 points : Nom du projet & activité, Clients cibles, Besoin de démarrage estimé en FCFA, Prix moyen d’une prestation, et Objectif des 3 premiers mois.',
          deliverables: ['Mini business plan structuré en 5 points chiffrés'],
          modelAnswer: 'Exemple : Nom : Sol’Éclair Abidjan (installation & maintenance kits solaires domestiques). Cibles : ménages et commerces de proximité subissant des coupures fréquentes. Besoin de démarrage : 350 000 FCFA (outillage pro, multimètre, pince MC4, cartes/flyers et petit budget Ads). Tarif moyen installation : 65 000 FCFA de main-d’œuvre. Objectif 3 mois : réaliser 6 installations + 10 contrats de nettoyage/maintenance pour atteindre un CA mensuel récurrent stable.',
          gradingCriteria: [
            'Projet réaliste aligné avec un métier concret',
            'Budget et tarifs cohérents en FCFA',
            'Objectif à 3 mois précis et mesurable',
          ],
        },
        quiz: [
          {
            id: 'ent4-q1',
            question: 'Quel avantage concret procure la formalisation juridique de votre activité (RCCM / statut entreprenant) ?',
            options: ['Supprimer tout travail', 'Accéder aux comptes pro, contrats d’entreprises et financements bancaires', 'Éviter toute comptabilité', 'Rendre les clients invisibles'],
            correctIndex: 1,
            explanation: 'Être formalisé crédibilise votre activité auprès des partenaires majeurs et des institutions financières.',
          },
          {
            id: 'ent4-q2',
            question: 'Par quel élément débute idéalement un pitch entrepreneur de 2 minutes ?',
            options: ['Le prix de votre chaise de bureau', 'Le problème concret que rencontrent vos clients', 'Une blague sans rapport', 'Un historique de 15 minutes'],
            correctIndex: 1,
            explanation: 'Présenter immédiatement un problème réel capte instantanément l’attention de votre interlocuteur.',
          },
          {
            id: 'ent4-q3',
            question: 'Quel indicateur rend un mini business plan crédible aux yeux d’un financeur ?',
            options: ['Des chiffres réalistes et une cohérence entre coûts, prix et clients cibles', 'Des promesses vagues de millions sans plan', 'Des fautes d’orthographe', 'Uniquement un joli logo'],
            correctIndex: 0,
            explanation: 'La cohérence économique prouve que vous maîtrisez votre métier et vos risques.',
          },
        ],
      },
    ],
  },
];

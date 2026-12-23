import { Chapter } from '../types/curriculum';

export const ACCOUNTING_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'cpt-ch5',
    number: 5,
    title: 'Facturation normalisée, reçus et archivage des pièces',
    duration: '2h15',
    summary:
      'Établir une facture complète conforme (mentions obligatoires, numérotation continue, TVA éventuelle), émettre des reçus de paiement et archiver proprement.',
    objectives: [
      'Rédiger une facture sans omission (numéro unique, date, client, détail, total, mode de paiement)',
      'Maintenir une numérotation séquentielle sans trou (`FAC-2026-001`, `002`…)',
      'Classer chronologiquement les justificatifs papier et numériques',
    ],
    imageCaption: 'Mentions obligatoires et cycle documentaire d’une vente régulière.',
    diagramType: 'acc-journal',
    diagramSpec: {
      layout: 'steps',
      heading: 'Cycle de facturation propre et traçable',
      subtitle: 'Toute entrée ou sortie d’argent doit avoir une pièce justificative',
      nodes: [
        { label: 'Devis / Proforma', detail: 'Annonce le détail exact, prix unitaires, validité et conditions d’acompte avant validation du client.', metric: 'Avant vente', tone: 'blue' },
        { label: 'Facture numérotée', detail: 'Émise avec numéro continu unique (`FAC-2026-001`), identité vendeur/client, désignation et total net à payer.', metric: 'Sans trou', tone: 'orange' },
        { label: 'Reçu d’acompte / solde', detail: 'Atteste exactement la somme reçue (espèces, Wave, virement) et le reste éventuel à régler.', metric: 'Preuve', tone: 'emerald' },
        { label: 'Archivage mensuel', detail: 'Scanner chaque ticket/facture et classer par mois (`2026-01_Achats`, `2026-01_Ventes`) pour le contrôle comptable.', metric: '10 ans légal', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais déchirer une facture erronée',
        body: 'En comptabilité, une facture numérotée ne doit jamais disparaître (un trou dans la numérotation éveille la suspicion). En cas d’erreur, émettez une facture d’avoir qui l’annule proprement.',
      },
      {
        title: '2. Photographier immédiatement les reçus thermiques',
        body: 'Les tickets de caisse en papier thermique s’effacent au bout de quelques mois sous la chaleur. Prenez une photo nette et classez-la dans un dossier Drive daté.',
      },
    ],
    keyTakeaways: [
      'Numéroter ses factures en continu sans jamais sauter de numéro.',
      'Corriger une erreur par un avoir, jamais en jetant la facture.',
      'Archiver en double (classeur mensuel + photo Cloud).',
    ],
    exercise: {
      title: 'Rédiger un modèle de facture complet',
      duration: '15 min',
      materials: ['Cahier ou Word/Excel'],
      steps: [
        'Placez nom de votre entreprise, contact, numéro `FAC-2026-001` et date.',
        'Ajoutez 3 lignes produits/services avec quantité, PU et total.',
        'Indiquez le montant de l’acompte déjà payé et le net restant dû.',
      ],
      expectedResult: 'Facture lisible, professionnelle et conforme.',
    },
    homework: {
      title: 'Corriger une erreur de montant après envoi',
      prompt: 'Vous avez envoyé la facture `FAC-2026-014` de 150 000 FCFA au lieu de 120 000 FCFA. Comment corrigez-vous proprement cette erreur ?',
      deliverables: ['Procédure comptable exacte'],
      modelAnswer: 'Ne pas modifier ni effacer le numéro 014. Émettre une facture d’avoir `AV-2026-001` de 30 000 FCFA (ou annuler intégralement par un avoir de 150 000 FCFA puis réémettre `FAC-2026-015` de 120 000 FCFA en référençant la facture corrigée). Archiver les deux documents ensemble pour une piste d’audit limpide.',
      gradingCriteria: ['Respecte la numérotation continue', 'Utilise la facture d’avoir'],
    },
    quiz: [
      { id: 'cpt5-q1', question: 'Comment corriger une facture déjà émise et numérotée ?', options: ['La déchirer discrètement', 'Émettre une facture d’avoir de correction', 'Mettre du correcteur blanc', 'Sauter 5 numéros'], correctIndex: 1, explanation: 'L’avoir garde une trace comptable propre sans trou de numérotation.' },
      { id: 'cpt5-q2', question: 'Pourquoi photographier les tickets thermiques d’achat ?', options: ['Pour Instagram', 'Car l’encre thermique s’efface rapidement à la chaleur', 'Pour changer le prix', 'Inutile'], correctIndex: 1, explanation: 'La copie numérique garantit la conservation du justificatif.' },
      { id: 'cpt5-q3', question: 'Quelle règle s’applique à la numérotation des factures ?', options: ['Aléatoire', 'Séquentielle et chronologique sans interruption', 'Uniquement le prénom', 'Tout mettre en n°1'], correctIndex: 1, explanation: 'Une séquence continue est indispensable à la fiabilité fiscale.' },
    ],
  },
  {
    id: 'cpt-ch6',
    number: 6,
    title: 'Gestion des stocks, inventaire et calcul du CMUP',
    duration: '2h30',
    summary:
      'Éviter les ruptures et le sur-stockage, tenir une fiche de stock (entrées/sorties), valoriser ses marchandises et détecter les pertes invisibles.',
    objectives: [
      'Tenir une fiche de stock simple par référence produit',
      'Calculer le Coût Moyen Unitaire Pondéré (CMUP) après deux achats à prix différents',
      'Repérer l’écart entre stock théorique et stock physique lors de l’inventaire',
    ],
    imageCaption: 'Suivi rigoureux des entrées, sorties et valorisation du stock.',
    diagramType: 'acc-taccount',
    diagramSpec: {
      layout: 'flow',
      heading: 'Cycle de contrôle des stocks',
      subtitle: 'Un stock mal suivi immobilise de l’argent et cache des fuites',
      nodes: [
        { label: 'Entrée marchandise', detail: 'Compter physiquement à la réception avant de signer le bon de livraison et enregistrer quantité + coût unitaire.', metric: 'Contrôle', tone: 'blue' },
        { label: 'Fiche de stock', detail: 'Noter chaque vente, retour ou casse immédiatement pour connaître la quantité disponible réelle.', metric: 'Temps réel', tone: 'orange' },
        { label: 'Seuil d’alerte', detail: 'Fixer un stock minimum pour recommander avant la rupture sur les produits les plus vendus.', metric: 'Réassort', tone: 'amber' },
        { label: 'Inventaire physique', detail: 'Recompter réellement en rayon chaque fin de mois pour comparer avec le cahier et expliquer tout écart.', metric: 'Mensuel', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Formule simple du CMUP',
        body: 'Si vous achetez 10 articles à 1 000 FCFA puis 10 articles à 1 200 FCFA, votre stock vaut 22 000 FCFA pour 20 articles : le coût unitaire moyen est de 1 100 FCFA (CMUP = Valeur totale ÷ Quantité totale).',
      },
      {
        title: '2. FIFO (PEPS) pour les produits périssables',
        body: 'Premier entré, premier sorti : placez toujours les marchandises à date courte devant celles fraîchement livrées afin d’éviter les pertes sèches.',
      },
    ],
    keyTakeaways: [
      'Un inventaire physique régulier détecte rapidement vols, casses et erreurs de caisse.',
      'Le CMUP évite les erreurs de marge quand les prix fournisseurs varient.',
      'En périssable, toujours appliquer la règle FIFO (Premier entré, premier sorti).',
    ],
    exercise: {
      title: 'Calcul de CMUP sur deux approvisionnements',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      steps: [
        'Stock initial : 20 sacs à 4 000 FCFA.',
        'Nouvel achat : 30 sacs à 4 500 FCFA.',
        'Calculez la valeur totale du stock puis le nouveau CMUP par sac.',
      ],
      expectedResult: 'Valeur = 215 000 FCFA pour 50 sacs → CMUP = 4 300 FCFA / sac.',
    },
    homework: {
      title: 'Analyser un écart d’inventaire',
      prompt: 'Votre fiche affiche 48 téléphones en stock mais vous n’en comptez que 44 en boutique. Citez 4 causes possibles à vérifier et une mesure préventive.',
      deliverables: ['4 causes possibles', 'Action corrective durable'],
      modelAnswer: 'Causes possibles : ventes non enregistrées dans la précipitation, retours/échanges non tracés, erreur de comptage à la livraison fournisseur, ou vol/perte interne. Prévention : instaurer un double comptage à réception, un bon de sortie numéroté obligatoire par appareil (IMEI) et un point de stock hebdomadaire.',
      gradingCriteria: ['Liste 4 causes réalistes', 'Propose un contrôle concret'],
    },
    quiz: [
      { id: 'cpt6-q1', question: 'Que signifie la méthode FIFO (PEPS) ?', options: ['Fermer la caisse tôt', 'Premier entré, premier sorti', 'Facturer sans reçu', 'Racheter plus cher'], correctIndex: 1, explanation: 'Indispensable pour écouler d’abord les lots les plus anciens.' },
      { id: 'cpt6-q2', question: 'Vous avez 10 articles à 500 F et achetez 10 autres à 700 F. Quel est le CMUP ?', options: ['500 F', '600 F', '700 F', '1 200 F'], correctIndex: 1, explanation: '(5 000 + 7 000) ÷ 20 = 600 FCFA.' },
      { id: 'cpt6-q3', question: 'Pourquoi réaliser un inventaire physique mensuel ?', options: ['Pour fermer le commerce', 'Pour vérifier la réalité du stock et détecter pertes ou erreurs', 'Pour doubler le loyer', 'Inutile'], correctIndex: 1, explanation: 'Il aligne la comptabilité sur l’existant réel.' },
    ],
  },
  {
    id: 'cpt-ch7',
    number: 7,
    title: 'Rapprochement bancaire, Mobile Money et contrôle caisse',
    duration: '2h15',
    summary:
      'Vérifier chaque semaine que le solde réel (banque, Wave, Orange Money, espèces) correspond exactement au journal comptable et repérer les frais cachés.',
    objectives: [
      'Effectuer un comptage de caisse physique chaque soir en fin de journée',
      'Comparer le relevé Wave/Banque avec le cahier pour isoler les frais et écarts',
      'Ne jamais confondre un virement non encore encaissé avec du cash disponible',
    ],
    imageCaption: 'Alignement entre trésorerie réelle (espèces/Wave/banque) et journal comptable.',
    diagramType: 'acc-cashflow',
    diagramSpec: {
      layout: 'compare',
      heading: 'Réconcilier vos 3 poches de trésorerie',
      subtitle: 'Chaque support doit être vérifié et équilibré séparément',
      nodes: [
        { label: 'Caisse espèces', detail: 'Compter physiquement billets et pièces chaque soir : Solde matin + Ventes cash − Dépenses cash = Solde soir réel.', metric: 'Chaque soir', tone: 'orange' },
        { label: 'Compte Mobile Money (Wave…)', detail: 'Relever tous les encaissements et retraits, sans oublier de comptabiliser les frais de transaction (1 % ou autres) en charges.', metric: 'Chaque semaine', tone: 'blue' },
        { label: 'Compte bancaire', detail: 'Pointer chèques remis, virements reçus et frais mensuels de tenue de compte sur le relevé officiel.', metric: 'Chaque mois', tone: 'emerald' },
        { label: 'Écart = Alerte immédiate', detail: 'Un écart répété de 2 000 FCFA/jour représente 60 000 FCFA perdus par mois : investiguer dès le jour même !', metric: 'Zéro écart', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. Conserver un fond de caisse fixe',
        body: 'Laissez toujours un fond de monnaie constant (ex. 20 000 FCFA) le matin pour démarrer sereinement et déposez régulièrement l’excédent sur le compte bancaire ou coffre.',
      },
      {
        title: '2. Ne pas oublier les frais bancaires et Mobile Money',
        body: 'Les petites commissions de 1 % paraissent négligeables mais représentent des dizaines de milliers de FCFA par an : enregistrez-les toujours en charges financières.',
      },
    ],
    keyTakeaways: [
      'Contrôler le solde espèces tous les soirs sans exception.',
      'Pointer le relevé Wave/Banque ligne par ligne face au cahier.',
      'Un petit écart non vérifié finit souvent par grossir.',
    ],
    exercise: {
      title: 'Contrôle de caisse de fin de journée',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Fond matin = 15 000 F · Ventes cash = 128 000 F · Achat carburant = 10 000 F · Dépôt Wave = 50 000 F.',
      steps: [
        'Calculez le solde théorique devant se trouver dans le tiroir.',
        'Si vous comptez 81 000 F réellement, calculez l’écart.',
        'Listez 2 vérifications immédiates à effectuer.',
      ],
      expectedResult: 'Solde théorique = 83 000 F · Écart = −2 000 F (manquant à expliquer).',
    },
    homework: {
      title: 'Expliquer une différence entre relevé bancaire et journal',
      prompt: 'Votre journal affiche 950 000 FCFA en banque, mais votre relevé affiche 938 000 FCFA. Citez 3 explications fréquentes tout à fait normales.',
      deliverables: ['3 causes plausibles et vérification'],
      modelAnswer: '1) Des frais mensuels de tenue de compte / agios bancaires (ex. 12 000 F) non encore saisis dans votre journal. 2) Un chèque ou virement client enregistré dans le journal mais encore en cours de compensation bancaire. 3) Un prélèvement automatique (assurance, téléphone) passé côté banque avant sa saisie comptable.',
      gradingCriteria: ['Identifie frais bancaires, délais de compensation et prélèvements'],
    },
    quiz: [
      { id: 'cpt7-q1', question: 'À quelle fréquence doit-on compter la caisse espèces d’une boutique ?', options: ['Une fois par an', 'Chaque soir à la fermeture', 'Jamais', 'Tous les 6 mois'], correctIndex: 1, explanation: 'Un point quotidien permet de repérer toute erreur tant qu’elle est fraîche.' },
      { id: 'cpt7-q2', question: 'Que faire des frais de retrait Wave ou frais bancaires ?', options: ['Les ignorer', 'Les enregistrer dans le journal comme charges financières', 'Les ajouter aux ventes', 'Les effacer'], correctIndex: 1, explanation: 'Sinon votre solde théorique sera toujours faux.' },
      { id: 'cpt7-q3', question: 'Que signifie un écart de caisse négatif ?', options: ['Trop de clients', 'Il manque de l’argent réel par rapport au montant théorique', 'Bénéfice doublé', 'Tout est parfait'], correctIndex: 1, explanation: 'Il faut vérifier immédiatement une dépense oubliée ou une erreur de rendu monnaie.' },
    ],
  },
  {
    id: 'cpt-ch8',
    number: 8,
    title: 'Charges fixes, charges variables et amortissements',
    duration: '2h30',
    summary:
      'Distinguer les coûts liés au volume de vente des coûts fixes, comprendre l’amortissement d’une machine et éviter de surestimer son bénéfice.',
    objectives: [
      'Classer correctement chaque dépense en charge fixe ou charge variable',
      'Calculer une dotation annuelle d’amortissement linéaire simple',
      'Provisionner le remplacement futur de son matériel professionnel',
    ],
    imageCaption: 'Comprendre la structure de coûts pour fixer des prix solides.',
    diagramType: 'acc-balance',
    diagramSpec: {
      layout: 'compare',
      heading: 'Charges fixes, variables & amortissement',
      subtitle: 'Trois notions indispensables pour connaître votre vrai bénéfice',
      nodes: [
        { label: 'Charges fixes', detail: 'Existent même si vous réalisez 0 vente ce mois-ci : loyer, salaires fixes, abonnement Wi-Fi, assurance.', metric: 'Constantes', tone: 'zinc' },
        { label: 'Charges variables', detail: 'Augmentent proportionnellement à vos ventes : marchandises, matières premières, emballages, livraison, commissions.', metric: 'Liées aux ventes', tone: 'orange' },
        { label: 'Amortissement linéaire', detail: 'Étaler le prix d’une machine (ex. 500 000 F sur 5 ans = 100 000 F/an) pour refléter son usure réelle.', metric: 'Prix ÷ durée', tone: 'blue' },
        { label: 'Marge sur coût variable', detail: 'Prix de vente − Coûts variables. C’est elle qui doit payer toutes vos charges fixes avant de générer un profit.', metric: 'PV − CV', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi un équipement ne doit pas être oublié ?',
        body: 'Si votre four ou votre machine à coudre vaut 600 000 FCFA et dure 4 ans, mettez de côté 12 500 FCFA chaque mois. Le jour où il tombe définitivement en panne, votre activité continue sans emprunt panique.',
      },
      {
        title: '2. Ne pas confondre dépense d’investissement et perte',
        body: 'Acheter une machine utile pour 5 ans n’est pas une perte immédiate du mois : c’est un investissement qui crée de la richesse sur plusieurs années (immobilisation).',
      },
    ],
    keyTakeaways: [
      'Fixes = indépendantes des ventes ; Variables = proportionnelles aux ventes.',
      'Amortissement linéaire annuel = Valeur d’achat ÷ Durée d’utilisation estimée.',
      'Garder les charges fixes basses au démarrage protège votre trésorerie.',
    ],
    exercise: {
      title: 'Calcul d’amortissement mensuel d’un équipement',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Un atelier achète un groupe électrogène solaire/batterie à 1 200 000 FCFA d’une durée de vie estimée à 5 ans.',
      steps: [
        'Calculez l’amortissement annuel linéaire.',
        'Divisez par 12 pour obtenir la provision mensuelle à inclure dans vos charges.',
        'Classez « achat de tissus » et « loyer boutique » en fixe/variable.',
      ],
      expectedResult: '240 000 F/an soit 20 000 F/mois · Tissus = variable · Loyer = fixe.',
    },
    homework: {
      title: 'Évaluer le vrai bénéfice d’une couturière',
      prompt: 'Une couturière encaisse 400 000 F dans le mois, dépense 180 000 F en tissus/fournitures et croit avoir gagné 220 000 F net. Listez 4 charges qu’elle a probablement oubliées.',
      deliverables: ['4 charges oubliées et explication'],
      modelAnswer: 'Elle a probablement oublié : 1) le loyer de l’atelier, 2) l’électricité/eau/Wi-Fi, 3) le transport et l’entretien/amortissement des machines à coudre, 4) les impôts/patentes ou son propre salaire. Tant que ces charges fixes ne sont pas déduites, le bénéfice réel est largement surestimé.',
      gradingCriteria: ['Identifie au moins 4 charges réalistes', 'Explique la différence marge vs bénéfice net'],
    },
    quiz: [
      { id: 'cpt8-q1', question: 'Le loyer mensuel d’une boutique est généralement une charge :', options: ['Variable', 'Fixe', 'Inexistante', 'Exceptionnelle'], correctIndex: 1, explanation: 'Il reste dû même si vous ne vendez rien durant le mois.' },
      { id: 'cpt8-q2', question: 'Une machine achetée 400 000 F et utilisée 4 ans s’amortit à raison de :', options: ['10 000 F/an', '100 000 F/an', '400 000 F/mois', '0 F'], correctIndex: 1, explanation: '400 000 ÷ 4 ans = 100 000 FCFA par an.' },
      { id: 'cpt8-q3', question: 'À quoi sert de provisionner l’amortissement ?', options: ['À payer des amendes', 'À financer le remplacement du matériel usé sans bloquer l’activité', 'À baisser la qualité', 'Aucun intérêt'], correctIndex: 1, explanation: 'Cela anticipe sereinement l’usure des outils.' },
    ],
  },
  {
    id: 'cpt-ch9',
    number: 9,
    title: 'Créances clients, dettes fournisseurs et obligations de base',
    duration: '2h00',
    summary:
      'Gérer l’échéancier des factures à recevoir/payer, éviter les impayés grâce aux acomptes et préparer sereinement ses déclarations fiscales simplifiées.',
    objectives: [
      'Suivre un échéancier clair des créances clients (factures en retard)',
      'Éviter d’accorder du crédit non garanti à des clients occasionnels',
      'Mettre de côté chaque mois une réserve pour taxes et imprévus',
    ],
    imageCaption: 'Équilibre des délais de paiement clients et fournisseurs.',
    diagramType: 'acc-cashflow',
    diagramSpec: {
      layout: 'flow',
      heading: 'Réduire le risque d’impayés en 4 étapes',
      subtitle: 'Une vente non encaissée est un cadeau qui fragilise votre trésorerie',
      nodes: [
        { label: 'Acompte obligatoire', detail: 'Demander 30 à 50 % avant toute commande importante ou fabrication sur mesure.', metric: '30–50 %', tone: 'orange' },
        { label: 'Échéance écrite', detail: 'Préciser toujours une date limite claire sur la facture (ex. payable sous 15 jours, jamais « quand tu peux »).', metric: 'Date exacte', tone: 'blue' },
        { label: 'Relance graduée', detail: 'Rappel amical 2 jours avant échéance, relance polie à J+3, puis ferme à J+15 avec appel direct.', metric: 'J-2 / J+3 / J+15', tone: 'amber' },
        { label: 'Réserve fiscale', detail: 'Isoler dès chaque encaissement une petite réserve pour patentes, impôt synthétique et renouvellements.', metric: 'Prudence', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La règle d’or du crédit client',
        body: 'Le crédit accordé sans limite tue plus de petites entreprises que le manque de clients. Réservez les paiements différés uniquement aux clients réguliers fiables et fixez toujours un plafond.',
      },
      {
        title: '2. Payer ses fournisseurs à l’heure',
        body: 'Un fournisseur respecté vous accordera de meilleurs délais, des remises et la priorité en cas de rupture de stock.',
      },
    ],
    keyTakeaways: [
      'Fixer une date d’échéance précise sur chaque facture.',
      'Relancer rapidement et poliment dès le premier retard.',
      'Garder une petite réserve permanente pour les obligations fiscales et imprévus.',
    ],
    exercise: {
      title: 'Échéancier des créances de fin de mois',
      duration: '15 min',
      materials: ['Tableau Excel ou cahier'],
      steps: [
        'Notez 3 factures clients avec montant, date d’échéance et statut.',
        'Repérez celles déjà dépassées (priorité d’appel).',
        'Rédigez une phrase de relance ferme mais courtoise.',
      ],
      expectedResult: 'Plan clair de recouvrement rapide.',
    },
    homework: {
      title: 'Rédiger un accord écrit de paiement en 2 fois',
      prompt: 'Un client fiable demande de régler une commande de 200 000 FCFA en deux tranches. Rédigez une clause courte et claire protégeant les deux parties.',
      deliverables: ['Montants, dates exactes et condition de livraison'],
      modelAnswer: 'Accord de règlement — Commande de 200 000 FCFA : 1re tranche de 100 000 FCFA payée à la confirmation (lancement des travaux) ; solde de 100 000 FCFA exigible le [Date exacte] à la livraison / au plus tard 15 jours après réception par Wave ou virement. Reçu délivré à chaque versement.',
      gradingCriteria: ['Dates et montants précis', 'Mentionne les preuves de paiement'],
    },
    quiz: [
      { id: 'cpt9-q1', question: 'Quel danger représente un crédit client mal encadré ?', options: ['Il augmente le stock', 'Il crée une pénurie de trésorerie même avec beaucoup de ventes', 'Il baisse le loyer', 'Aucun risque'], correctIndex: 1, explanation: 'On doit payer ses charges avec du cash réel, pas des promesses.' },
      { id: 'cpt9-q2', question: 'Que faut-il toujours écrire sur une facture non payée comptant ?', options: ['« Payable plus tard »', 'La date exacte d’échéance et le mode de paiement', 'Rien', 'Un sourire'], correctIndex: 1, explanation: 'Une date précise légitime et facilite la relance.' },
      { id: 'cpt9-q3', question: 'Quel est l’avantage de payer ses fournisseurs ponctuellement ?', options: ['Aucun', 'Obtenir confiance, remises et priorité d’approvisionnement', 'Perdre de l’argent', 'Fermer la boutique'], correctIndex: 1, explanation: 'La fiabilité commerciale ouvre les meilleures conditions d’achat.' },
    ],
  },
  {
    id: 'cpt-ch10',
    number: 10,
    title: 'Tableau de bord mensuel et prise de décision',
    duration: '2h15',
    summary:
      'Synthétiser chaque mois ses chiffres sur une seule page (CA, marges, charges, trésorerie, créances) pour piloter sereinement la croissance.',
    objectives: [
      'Clôturer chaque mois en comparant les prévisions au réalisé',
      'Repérer les produits les plus rentables et ceux qui consomment de la trésorerie',
      'Prendre 2 décisions concrètes chaque début de mois à partir des chiffres',
    ],
    imageCaption: 'Synthèse mensuelle simple sur 1 page pour piloter son activité.',
    diagramType: 'acc-balance',
    diagramSpec: {
      layout: 'grid',
      heading: 'Tableau de bord du dirigeant (1 page / mois)',
      subtitle: 'Ne pilotez jamais à l’aveugle : regardez ces 4 indicateurs chaque 1er du mois',
      nodes: [
        { label: 'Chiffre d’affaires (CA)', detail: 'Total des ventes facturées du mois, comparé au mois précédent pour voir la tendance (+ ou − %).', metric: 'Ventes', tone: 'blue' },
        { label: 'Marge brute (%)', detail: '(CA − Coût d’achat marchandises) ÷ CA × 100. Si elle baisse, vos coûts montent ou vous faites trop de remises.', metric: 'Rentabilité', tone: 'orange' },
        { label: 'Résultat net réel', detail: 'Ce qu’il reste réellement après TOUTES les charges fixes, variables, salaires et amortissements.', metric: 'Profit net', tone: 'emerald' },
        { label: 'Trésorerie disponible', detail: 'Argent immédiatement disponible (Cash + Wave + Banque) pour tenir au moins 2 mois de charges fixes.', metric: 'Sécurité 2 mois', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. La règle de l’épargne de précaution',
        body: 'Visez progressivement une réserve de trésorerie équivalant à 2 ou 3 mois de charges fixes. Elle permet de traverser sans panique une baisse saisonnière ou une panne imprévue.',
      },
      {
        title: '2. Une heure de bilan le 1er de chaque mois',
        body: 'Bloquez 60 minutes au calme : vérifiez les ventes, les impayés, les stocks qui dorment et décidez 2 actions simples pour le mois suivant.',
      },
    ],
    keyTakeaways: [
      'Un gros chiffre d’affaires ne signifie rien si la marge ou la trésorerie est négative.',
      'Comparer chaque mois au mois précédent pour agir tôt.',
      'Constituer une réserve de sécurité de 2 mois de charges fixes.',
    ],
    exercise: {
      title: 'Mini bilan mensuel commenté',
      duration: '20 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'CA = 1 500 000 F · Achats = 900 000 F · Charges fixes = 350 000 F · Trésorerie = 200 000 F.',
      steps: [
        'Calculez la marge brute en FCFA et en %.',
        'Calculez le résultat net avant impôt.',
        'Dites si la trésorerie couvre 2 mois de charges fixes.',
      ],
      expectedResult: 'Marge = 600 000 F (40 %) · Résultat = 250 000 F · Trésorerie insuffisante (il manque 500 000 F pour 2 mois).',
    },
    homework: {
      title: 'Proposer 2 actions pour améliorer une marge en baisse',
      prompt: 'Votre marge brute est passée de 45 % à 32 % en 3 mois alors que le nombre de ventes est resté identique. Proposez 2 causes probables et 2 actions correctives.',
      deliverables: ['2 causes plausibles', '2 décisions concrètes'],
      modelAnswer: 'Causes : hausse des prix fournisseurs non répercutée sur les tarifs, trop de remises accordées aux clients ou pertes/gaspillage en stock. Actions : renégocier/comparer les fournisseurs ou ajuster légèrement les prix de vente, supprimer les remises non justifiées et mettre en place un inventaire strict hebdomadaire.',
      gradingCriteria: ['Identifie prix/coûts/pertes', 'Actions réalistes et chiffrables'],
    },
    quiz: [
      { id: 'cpt10-q1', question: 'Une entreprise qui vend beaucoup peut-elle quand même fermer faute d’argent ?', options: ['Impossible', 'Oui, si ses marges sont trop faibles ou ses clients ne paient pas à temps', 'Seulement le dimanche', 'Jamais avec un logo'], correctIndex: 1, explanation: 'La trésorerie et la marge garantissent la survie réelle.' },
      { id: 'cpt10-q2', question: 'Quelle réserve de trésorerie offre une bonne tranquillité ?', options: ['0 FCFA', '2 à 3 mois de charges fixes', '1 heure de ventes', 'Uniquement des dettes'], correctIndex: 1, explanation: 'Elle absorbe les imprévus et creux saisonniers.' },
      { id: 'cpt10-q3', question: 'Comment se calcule la marge brute ?', options: ['CA + loyer', 'CA − coût d’achat des marchandises vendues', 'Nombre de clients × 2', 'Trésorerie ÷ 12'], correctIndex: 1, explanation: 'La marge brute mesure ce qu’il reste pour payer les charges de structure.' },
    ],
  },
];

export const ENTREPRENEURSHIP_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'ent-ch5',
    number: 5,
    title: 'Étude de marché terrain et validation rapide',
    duration: '2h15',
    summary:
      'Tester une idée avec de vrais clients avant d’investir lourdement : interviews courtes, observation des concurrents et test d’offre minimum viable (MVP).',
    objectives: [
      'Poser 5 questions ouvertes qui révèlent de vrais problèmes clients',
      'Analyser 3 concurrents locaux (prix, qualité, faiblesses à combler)',
      'Vendre une première version test avant de louer un grand local',
    ],
    imageCaption: 'Méthode terrain pour valider une demande réelle sans gaspiller son capital.',
    diagramType: 'ent-bmc',
    diagramSpec: {
      layout: 'flow',
      heading: 'Valider son idée avant de dépenser gros',
      subtitle: 'La vraie preuve d’une bonne idée, c’est le premier client qui paie',
      nodes: [
        { label: 'Observation & 15 entretiens', detail: 'Parler à 15 clients potentiels de leurs difficultés actuelles (sans demander juste « Est-ce que tu aimes mon idée ? »).', metric: '15 personnes', tone: 'blue' },
        { label: 'Analyse 3 concurrents', detail: 'Relever leurs tarifs, points forts, retards ou manques pour identifier votre angle différenciant.', metric: '3 acteurs', tone: 'amber' },
        { label: 'Offre test (MVP)', detail: 'Lancer une version simple à petit budget (ex. précommande WhatsApp ou petit stock test) pour vérifier le prix.', metric: 'Coût minimal', tone: 'orange' },
        { label: 'Premières ventes réelles', detail: 'Ajuster l’offre selon les retours des 10 premiers acheteurs avant d’agrandir le stock ou le local.', metric: 'Validation', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Éviter le piège de « mes amis ont dit que c’est génial »',
        body: 'Les proches veulent souvent vous faire plaisir. Seul un client inconnu qui sort réellement son portefeuille valide la solidité d’une offre.',
      },
      {
        title: '2. Ne pas chercher à être le moins cher',
        body: 'Se battre uniquement sur le prix détruit votre marge. Démarquez-vous plutôt par la rapidité, la qualité constante, le service après-vente ou la ponctualité.',
      },
    ],
    keyTakeaways: [
      'Tester petit avant d’investir toutes ses économies dans un bail ou du gros matériel.',
      'Étudier ce que les clients reprochent à la concurrence actuelle.',
      'Une vraie validation repose sur des achats concrets, pas sur des compliments.',
    ],
    exercise: {
      title: 'Mini grille de comparaison de 3 concurrents',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Choisissez votre projet et identifiez 3 concurrents directs dans votre zone.',
        'Comparez : Prix, Délai/Qualité, Accueil, Ce qu’il leur manque.',
        'Formulez votre avantage clair en 1 phrase.',
      ],
      expectedResult: 'Positionnement précis qui donne envie de vous choisir.',
    },
    homework: {
      title: 'Concevoir un test MVP à moins de 25 000 FCFA',
      prompt: 'Comment testeriez-vous un service de livraison de repas santé pour bureaux sans louer de local ni acheter de grand four ?',
      deliverables: ['Description du test sur 1 semaine', 'Critère chiffré de réussite'],
      modelAnswer: 'Préparer 1 menu unique simple dans sa cuisine propre, publier un visuel clair dans 3 groupes/bureaux ciblés avec commande veille avant 17 h et paiement Wave, tester sur 10 à 15 plateaux pendant 5 jours ouvrés. Si au moins 60 % des clients recommandent la semaine suivante et que la marge nette couvre temps et livraison, le concept est validé pour grandir.',
      gradingCriteria: ['Faible investissement initial', 'Critère de succès chiffré'],
    },
    quiz: [
      { id: 'ent5-q1', question: 'Quelle est la meilleure preuve qu’une idée commerciale fonctionne ?', options: ['Les compliments de la famille', 'Des clients qui paient réellement le prix demandé', 'Un beau logo', 'Un grand bureau vide'], correctIndex: 1, explanation: 'L’acte d’achat valide concrètement la valeur perçue.' },
      { id: 'ent5-q2', question: 'Que signifie MVP en entrepreneuriat ?', options: ['Marque Vraiment Parfaite', 'Produit Minimum Viable permettant de tester vite à faible coût', 'Marge Variable Pro', 'Aucun sens'], correctIndex: 1, explanation: 'Il limite le risque financier au lancement.' },
      { id: 'ent5-q3', question: 'Pourquoi étudier les faiblesses de ses concurrents ?', options: ['Pour les critiquer publiquement', 'Pour mieux répondre aux attentes mal servies des clients', 'Pour fermer son entreprise', 'Inutile'], correctIndex: 1, explanation: 'C’est là que se trouvent vos meilleures opportunités de différenciation.' },
    ],
  },
  {
    id: 'ent-ch6',
    number: 6,
    title: 'Négociation commerciale et partenariat fournisseurs',
    duration: '2h00',
    summary:
      'Préparer une négociation gagnant-gagnant, comparer plusieurs devis fournisseurs, négocier les délais et sécuriser ses approvisionnements.',
    objectives: [
      'Comparer au moins 3 fournisseurs sur prix, qualité, disponibilité et délai',
      'Répondre calmement à l’objection « C’est trop cher » sans brader sa marge',
      'Créer des partenariats fiables avec livraison ou paiement échelonné',
    ],
    imageCaption: 'Techniques de négociation saine pour protéger vos marges.',
    diagramType: 'ent-pricing',
    diagramSpec: {
      layout: 'grid',
      heading: 'Les 4 leviers d’une bonne négociation',
      subtitle: 'Ne négociez jamais seulement le prix : jouez aussi sur les conditions',
      nodes: [
        { label: 'Préparer son prix plancher', detail: 'Connaître avant d’entrer le prix minimal en dessous duquel vous refusez poliment de vendre.', metric: 'Ligne rouge', tone: 'zinc' },
        { label: 'Échanger une contrepartie', detail: 'Si un client demande une remise, demander un volume plus grand, un paiement comptant ou une recommandation.', metric: 'Donnant-donnant', tone: 'orange' },
        { label: '3 devis fournisseurs', detail: 'Toujours comparer 3 sources avant un gros achat et ne jamais dépendre d’un fournisseur unique.', metric: 'Plan B', tone: 'blue' },
        { label: 'Qualité & délai écrits', detail: 'Confirmer par message WhatsApp écrit le tarif, la quantité, la garantie et la date de livraison.', metric: 'Trace écrite', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Répondre à « C’est trop cher ! »',
        body: 'Ne baissez jamais immédiatement votre prix : cela montre que votre tarif initial était gonflé. Réaffirmez plutôt la qualité, la garantie et le gain concret, ou proposez une formule plus compacte adaptée au budget.',
      },
      {
        title: '2. Sécuriser au moins 2 fournisseurs',
        body: 'Si votre unique fournisseur est en rupture de stock avant une fête, tout votre chiffre d’affaires s’arrête. Entretenez toujours un fournisseur de secours.',
      },
    ],
    keyTakeaways: [
      'Ne jamais accorder de remise sans contrepartie (volume, acompte immédiat…).',
      'Définir son prix plancher avant toute discussion.',
      'Conserver au moins 2 fournisseurs actifs pour les produits essentiels.',
    ],
    exercise: {
      title: 'Simulation d’objection prix',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Écrivez 2 réponses professionnelles à un client qui réclame −30 % de remise.',
        'Précisez une contrepartie acceptable si vous accordez −5 % (ex. paiement comptant ou 2e commande).',
        'Notez vos 2 critères principaux pour choisir un fournisseur.',
      ],
      expectedResult: 'Argumentaire ferme, respectueux et protecteur de votre marge.',
    },
    homework: {
      title: 'Comparer 2 devis fournisseurs intelligemment',
      prompt: 'Fournisseur A vend à 9 500 F mais livre en 5 jours avec 0 garantie ; Fournisseur B vend à 10 000 F, livre le jour même et échange tout défaut sous 7 jours. Lequel choisissez-vous et pourquoi ?',
      deliverables: ['Choix justifié sur le coût global réel'],
      modelAnswer: 'Le Fournisseur B est largement plus rentable sur le long terme : pour 500 F d’écart (5 %), il supprime les retards clients, les ruptures et le risque de perte sèche en cas de produit défectueux. Le coût réel total d’achat doit toujours inclure fiabilité, rapidité et garantie.',
      gradingCriteria: ['Regarde au-delà du prix facial', 'Valorise délai et garantie'],
    },
    quiz: [
      { id: 'ent6-q1', question: 'Que faire quand un client dit « C’est trop cher » ?', options: ['Baisser de 50 % immédiatement', 'Expliquer la valeur/garantie ou proposer une option adaptée sans brader', 'Se fâcher', 'Fermer le magasin'], correctIndex: 1, explanation: 'Préserver sa marge et valoriser la qualité protège la pérennité.' },
      { id: 'ent6-q2', question: 'Pourquoi toujours avoir un 2e fournisseur de secours ?', options: ['Pour doubler les dettes', 'Pour éviter toute rupture d’activité si le principal manque de stock', 'Par hasard', 'Inutile'], correctIndex: 1, explanation: 'Diversifier ses sources sécurise les livraisons clients.' },
      { id: 'ent6-q3', question: 'Qu’est-ce qu’une remise intelligente ?', options: ['Une baisse gratuite sans limite', 'Une remise liée à une contrepartie (grosse quantité, paiement immédiat)', 'Vendre à perte', 'Offrir tout'], correctIndex: 1, explanation: 'Les deux parties y trouvent un avantage équilibré.' },
    ],
  },
  {
    id: 'ent-ch7',
    number: 7,
    title: 'Leadership, recrutement simple et gestion d’équipe',
    duration: '2h15',
    summary:
      'Savoir quand recruter son premier collaborateur, définir des tâches claires, déléguer progressivement et garder une équipe motivée et fiable.',
    objectives: [
      'Identifier les tâches répétitives à déléguer en priorité',
      'Rédiger une fiche de poste courte (missions, horaires, objectifs, rémunération)',
      'Donner un feedback constructif qui fait progresser sans humilier',
    ],
    imageCaption: 'Construire une petite équipe autonome, respectée et productive.',
    diagramType: 'ent-marketing',
    diagramSpec: {
      layout: 'steps',
      heading: 'Réussir son premier recrutement',
      subtitle: 'Un collaborateur bien formé multiplie votre temps et vos ventes',
      nodes: [
        { label: 'Définir le besoin exact', detail: 'Lister les 4 tâches précises à confier (ex. accueil, emballage, livraisons) avant de chercher quelqu’un.', metric: 'Fiche simple', tone: 'blue' },
        { label: 'Essai pratique court', detail: 'Évaluer ponctualité, écoute et sérieux sur un mini exercice réel plutôt que sur de simples promesses.', metric: 'Test concret', tone: 'orange' },
        { label: 'Formation & procédures', detail: 'Expliquer clairement « comment faire bien », montrer une fois, faire faire ensemble puis laisser en autonomie.', metric: 'Standard', tone: 'amber' },
        { label: 'Suivi hebdo & respect', detail: 'Faire un point rapide de 15 min chaque semaine : féliciter ce qui marche et corriger calmement les erreurs.', metric: '15 min / sem', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Ne pas recruter « pour être patron », mais pour débloquer la croissance',
        body: 'Recrutez uniquement lorsque votre volume de commandes payées permet de couvrir le salaire ET que ce collaborateur vous libère du temps pour vendre davantage.',
      },
      {
        title: '2. Féliciter en public, recadrer en privé',
        body: 'Cette règle simple forge le respect mutuel, la loyauté et évite les tensions inutiles devant les clients.',
      },
    ],
    keyTakeaways: [
      'Écrire clairement les responsabilités dès le premier jour.',
      'Recruter pour la fiabilité et l’envie d’apprendre autant que pour la technique.',
      'Féliciter en public et corriger en privé.',
    ],
    exercise: {
      title: 'Rédiger une fiche de poste d’un assistant',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Décrivez 4 missions quotidiennes claires.',
        'Fixez les horaires et 2 qualités indispensables.',
        'Notez un critère simple permettant de juger sa réussite après 1 mois.',
      ],
      expectedResult: 'Annonce claire attirant les bons profils.',
    },
    homework: {
      title: 'Gérer un retard répété d’un collaborateur',
      prompt: 'Un vendeur pourtant très apprécié des clients arrive en retard 3 fois en une semaine. Comment menez-vous l’entretien en 4 étapes ?',
      deliverables: ['Approche calme, faits, écoute et engagement'],
      modelAnswer: '1) Le recevoir seul en privé, sans colère. 2) Rappeler les faits précis (3 retards, heures exactes) et l’impact concret sur les clients/l’équipe. 3) Écouter la cause réelle (transport, organisation familiale…). 4) Convenir d’une solution claire (ou ajustement horaire) et d’un engagement ferme vérifié dès la semaine suivante.',
      gradingCriteria: ['Respectueux mais ferme', 'Basé sur des faits concrets'],
    },
    quiz: [
      { id: 'ent7-q1', question: 'Quelle est la meilleure règle pour recadrer un collaborateur ?', options: ['Crier devant les clients', 'Lui parler calmement en privé avec des faits précis', 'L’ignorer définitivement', 'Publier sur Facebook'], correctIndex: 1, explanation: 'Le recadrage respectueux préserve la dignité et l’engagement.' },
      { id: 'ent7-q2', question: 'Quand est-il pertinent de recruter un premier assistant ?', options: ['Dès que l’on n’a aucune vente', 'Quand la demande régulière permet de payer son salaire et que vous manquez de temps', 'Pour impressionner ses voisins', 'Jamais'], correctIndex: 1, explanation: 'Une embauche prématurée alourdit fatalement les charges fixes.' },
      { id: 'ent7-q3', question: 'Comment éviter les malentendus sur le travail attendu ?', options: ['Ne rien préciser', 'Écrire les missions, horaires et règles simples dès le départ', 'Changer les règles chaque heure', 'Tout garder dans sa tête'], correctIndex: 1, explanation: 'La clarté permet au collaborateur d’être autonome et efficace.' },
    ],
  },
  {
    id: 'ent-ch8',
    number: 8,
    title: 'Financement intelligent et gestion du risque financier',
    duration: '2h30',
    summary:
      'Comparer autofinancement, tontines/coopératives, subventions et microcrédit, calculer la capacité de remboursement réelle et éviter le surendettement.',
    objectives: [
      'Identifier la source de financement adaptée à l’étape du projet',
      'Calculer si le bénéfice net permet réellement de rembourser une mensualité',
      'Éviter d’emprunter pour financer des dépenses personnelles ou un concept non testé',
    ],
    imageCaption: 'Choisir le bon financement sans mettre son projet en danger.',
    diagramType: 'ent-pricing',
    diagramSpec: {
      layout: 'compare',
      heading: 'Sources de financement : avantages & précautions',
      subtitle: 'Ne prenez jamais un crédit avant d’avoir validé vos premières ventes',
      nodes: [
        { label: 'Autofinancement / Love Money', detail: 'Épargne personnelle + acomptes clients + soutien famille. Zéro intérêt bancaire, rythme sain mais croissance progressive.', metric: 'Risque faible', tone: 'emerald' },
        { label: 'Tontine / Épargne groupe', detail: 'Permet de mobiliser un petit capital matériel sans taux élevé, à condition de rester très rigoureux sur les cotisations.', metric: 'Solidaire', tone: 'blue' },
        { label: 'Microcrédit / Prêt PME', detail: 'Utile pour financer un stock rentable ou une machine productive. Toujours vérifier le taux réel et garder une marge de sécurité.', metric: 'À rembourser', tone: 'amber' },
        { label: 'Aides & concours jeunes', detail: 'Subventions et programmes d’accompagnement exigent un projet clair, formalisé et des chiffres cohérents.', metric: 'Sans dette', tone: 'orange' },
      ],
    },
    sections: [
      {
        title: '1. La règle des 30 % pour une mensualité de crédit',
        body: 'Une mensualité de remboursement ne devrait jamais dépasser 30 à 40 % de votre bénéfice net mensuel stable. Au-delà, le moindre mois calme provoque un défaut de paiement.',
      },
      {
        title: '2. Emprunter pour produire, jamais pour consommer',
        body: 'Un crédit doit acheter un outil ou un stock qui génère plus d’argent qu’il ne coûte d’intérêts — jamais un téléphone de luxe ou des dépenses personnelles.',
      },
    ],
    keyTakeaways: [
      'Valider son idée par des ventes réelles avant tout emprunt.',
      'Comparer le coût total du crédit (taux + frais de dossier + assurance).',
      'Utiliser les acomptes clients comme le financement le moins cher qui existe.',
    ],
    exercise: {
      title: 'Vérifier la soutenabilité d’un microcrédit',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Votre activité dégage 180 000 F de bénéfice net stable/mois. On vous propose un prêt à rembourser à 110 000 F/mois.',
      steps: [
        'Calculez le % du bénéfice absorbé par la mensualité.',
        'Évaluez le risque en cas de baisse de ventes de 25 %.',
        'Proposez une alternative plus prudente.',
      ],
      expectedResult: '61 % du bénéfice : trop risqué → réduire le montant ou allonger la durée.',
    },
    homework: {
      title: 'Présenter une demande de financement crédible',
      prompt: 'Rédigez en 6 lignes votre demande de petit financement de 500 000 FCFA (usage exact, retour attendu, plan de remboursement).',
      deliverables: ['Besoin chiffré + rentabilité + sécurité'],
      modelAnswer: 'Objectif : financer un lot d’équipements solaires/outils à forte rotation (500 000 F) pour honorer un carnet de commandes déjà confirmé générant 220 000 F de marge nette/mois. L’apport personnel représente 30 % et la mensualité prévue (60 000 F sur 10 mois) reste sous 30 % du bénéfice mensuel, garantissant un remboursement serein.',
      gradingCriteria: ['Usage productif précis', 'Chiffres cohérents et prudents'],
    },
    quiz: [
      { id: 'ent8-q1', question: 'Quel est le financement le plus sain et le moins cher pour lancer une activité ?', options: ['Un prêt personnel à taux très élevé', 'L’épargne personnelle et les acomptes clients', 'Emprunter pour des sorties', 'Aucun suivi'], correctIndex: 1, explanation: 'Il ne crée aucune pression de remboursement ni intérêts.' },
      { id: 'ent8-q2', question: 'Que doit financer un crédit professionnel ?', options: ['Un achat de prestige personnel', 'Un investissement ou stock productif générant des revenus supérieurs aux intérêts', 'Des pertes répétées', 'Des vacances'], correctIndex: 1, explanation: 'La dette doit créer davantage de valeur qu’elle n’en coûte.' },
      { id: 'ent8-q3', question: 'Pourquoi vérifier le coût total d’un crédit ?', options: ['Pour décorer le dossier', 'Pour inclure intérêts, frais de dossier et assurance dans le vrai calcul', 'Pour ignorer la mensualité', 'Inutile'], correctIndex: 1, explanation: 'Les frais annexes alourdissent parfois fortement le remboursement réel.' },
    ],
  },
  {
    id: 'ent-ch9',
    number: 9,
    title: 'Qualité, digitalisation et automatisation simple',
    duration: '2h00',
    summary:
      'Standardiser ses services avec des check-lists simples, digitaliser les commandes/paiements (Wave, WhatsApp, Google Sheets) et gagner des heures chaque semaine.',
    objectives: [
      'Transformer une tâche répétitive en check-list reproductible en 5 étapes',
      'Centraliser commandes et suivis dans un fichier simple accessible sur mobile',
      'Réduire les erreurs humaines et offrir une expérience client constante',
    ],
    imageCaption: 'Simplicité et constance pour grandir sans perdre la qualité.',
    diagramType: 'ent-marketing',
    diagramSpec: {
      layout: 'grid',
      heading: 'Digitaliser une petite entreprise sans gros budget',
      subtitle: 'Des outils gratuits ou simples suffisent pour doubler son efficacité',
      nodes: [
        { label: 'Paiement fluide', detail: 'Accepter Wave, Orange Money, MTN et espèces avec un reçu clair accélère la conclusion des ventes.', metric: 'Mobile Money', tone: 'orange' },
        { label: 'Check-lists qualité', detail: 'Écrire les 5 vérifications obligatoires avant livraison : zéro oubli même dans le rush.', metric: 'Zéro erreur', tone: 'emerald' },
        { label: 'Suivi Google Sheets', detail: 'Un seul tableau partagé pour noter chaque commande, statut (En cours / Livré / Payé) et client.', metric: 'Temps réel', tone: 'blue' },
        { label: 'Localisation & fiche Google', detail: 'Créer gratuitement sa fiche Google Maps avec photo, horaires et numéro WhatsApp pour capter les clients proches.', metric: 'Gratuit', tone: 'amber' },
      ],
    },
    sections: [
      {
        title: '1. La qualité, c’est faire la même chose bien… à chaque fois',
        body: 'Un client qui recommande votre service s’attend à retrouver le même niveau de propreté, de ponctualité et de soin lors de sa 2e et 10e commande.',
      },
      {
        title: '2. Ne pas compliquer inutilement',
        body: 'N’achetez pas un logiciel coûteux que personne ne comprend : maîtrisez d’abord WhatsApp Business, Google Sheets, Canva et votre cahier de caisse.',
      },
    ],
    keyTakeaways: [
      'Les check-lists garantissent une qualité régulière même si vous déléguez.',
      'Une fiche Google Maps gratuite apporte des clients locaux qualifiés.',
      'Adopter des outils simples et fiables avant d’investir dans des logiciels lourds.',
    ],
    exercise: {
      title: 'Créer sa check-list de livraison parfaite',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Listez 5 contrôles obligatoires avant qu’une commande quitte votre atelier.',
        'Précisez l’outil gratuit utilisé pour notifier le client.',
        'Identifiez une tâche répétitive à simplifier dès cette semaine.',
      ],
      expectedResult: 'Procédure claire réduisant les oublis et retours.',
    },
    homework: {
      title: 'Planifier la digitalisation de son activité en 30 jours',
      prompt: 'Choisissez 3 outils simples gratuits que vous déployez en un mois (ex. WhatsApp Business, Google Sheets, Google Maps) et expliquez le gain attendu pour chacun.',
      deliverables: ['3 outils + usage précis + bénéfice mesurable'],
      modelAnswer: '1) WhatsApp Business : catalogue prix et réponses rapides (gain de 1 h/jour sur les messages). 2) Google Sheets : suivi centralisé commandes/dépenses (zéro vente oubliée). 3) Google Maps : fiche établissement avec avis clients et photos (nouveaux clients de proximité gratuits chaque semaine).',
      gradingCriteria: ['Outils simples et adaptés', 'Bénéfices concrets'],
    },
    quiz: [
      { id: 'ent9-q1', question: 'À quoi sert une check-list de livraison ?', options: ['Ralentir la journée', 'Garantir une qualité constante et éviter les oublis en période de rush', 'Remplacer le produit', 'Aucun effet'], correctIndex: 1, explanation: 'Elle fiabilise chaque commande, même lorsqu’on est pressé ou fatigué.' },
      { id: 'ent9-q2', question: 'Quel outil gratuit aide les clients du quartier à vous trouver sur leur téléphone ?', options: ['Une fiche Google Maps / Business', 'Un carnet fermé dans un tiroir', 'Une disquette', 'Aucun'], correctIndex: 0, explanation: 'Elle affiche horaires, photos, avis et itinéraire.' },
      { id: 'ent9-q3', question: 'Quelle erreur éviter lors de la digitalisation ?', options: ['Utiliser WhatsApp Business', 'Payer un logiciel trop complexe sans maîtriser ses processus de base', 'Sauvegarder sur le Cloud', 'Suivre ses ventes'], correctIndex: 1, explanation: 'Il faut d’abord stabiliser des habitudes simples et efficaces.' },
    ],
  },
  {
    id: 'ent-ch10',
    number: 10,
    title: 'Plan d’action 90 jours, croissance et vision long terme',
    duration: '2h30',
    summary:
      'Transformer toutes vos compétences techniques et de gestion en un plan concret sur 90 jours : objectifs mensuels mesurables, discipline hebdomadaire et réinvestissement.',
    objectives: [
      'Définir des objectifs SMART sur 30, 60 et 90 jours',
      'Réinvestir une partie des bénéfices pour accélérer la croissance',
      'Maintenir un apprentissage continu pour rester en avance sur son marché',
    ],
    imageCaption: 'Feuille de route claire sur 90 jours pour passer de la formation à l’action.',
    diagramType: 'ent-plan',
    diagramSpec: {
      layout: 'steps',
      heading: 'Feuille de route entrepreneuriale 90 jours',
      subtitle: 'Un plan simple exécuté chaque semaine vaut mieux qu’un gros dossier oublié',
      nodes: [
        { label: 'Jours 1–30 · Fondations', detail: 'Finaliser votre offre, vos prix, votre compte Wave/caisse séparée, votre catalogue WhatsApp et vos 5 premiers clients payants.', metric: 'Lancement', tone: 'orange' },
        { label: 'Jours 31–60 · Preuve & régularité', detail: 'Collecter témoignages et photos réelles, ajuster le produit selon les retours et viser 15 à 25 commandes payées.', metric: 'Traction', tone: 'blue' },
        { label: 'Jours 61–90 · Réinvestissement', detail: 'Stabiliser le bilan mensuel, constituer la réserve de trésorerie et réinvestir dans un outil ou une pub rentable.', metric: 'Croissance', tone: 'emerald' },
        { label: 'Bilan trimestriel', detail: 'Analyser ce qui a le plus rapporté, supprimer ce qui fatigue sans profit et fixer le cap des 90 jours suivants.', metric: 'Long terme', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. La règle des objectifs SMART',
        body: 'Ne dites pas « Je veux gagner beaucoup d’argent ». Dites : « D’ici 60 jours, je réalise 20 commandes payées à 15 000 FCFA avec au moins 30 % de marge nette » (Spécifique, Mesurable, Atteignable, Réaliste, Temporel).',
      },
      {
        title: '2. Réinvestir avant d’augmenter son train de vie',
        body: 'La première année, la discipline fait toute la différence : versez-vous un salaire raisonnable et réinvestissez le reste dans la qualité, le stock, les outils et la visibilité.',
      },
    ],
    keyTakeaways: [
      'Passer à l’action dès cette semaine avec une offre simple et chiffrée.',
      'Fixer des objectifs SMART vérifiés chaque vendredi.',
      'Réinvestir les premiers bénéfices dans le développement durable de l’activité.',
    ],
    exercise: {
      title: 'Écrire son objectif SMART des 30 prochains jours',
      duration: '15 min',
      materials: ['Cahier'],
      steps: [
        'Définissez votre objectif exact (produit/service, nombre de ventes, montant).',
        'Écrivez les 3 actions hebdomadaires non négociables pour l’atteindre.',
        'Choisissez la date exacte de bilan.',
      ],
      expectedResult: 'Plan d’action concret immédiatement exécutable.',
    },
    homework: {
      title: 'Bâtir sa feuille de route personnelle post-certificat',
      prompt: 'Rédigez en 6 à 8 lignes ce que vous allez accomplir dans les 90 prochains jours grâce à votre formation Ivoir’Métier Pro (activité choisie, offre, canal client, objectif mensuel).',
      deliverables: ['Feuille de route réaliste et chiffrée'],
      modelAnswer: 'Mois 1 : créer mon offre claire [Métier], fixer mes tarifs et ma caisse séparée, configurer WhatsApp Business et décrocher mes 5 premiers clients locaux. Mois 2 : publier 3 contenus/semaine (avant/après, conseils), récolter 5 témoignages clients et atteindre 15 commandes. Mois 3 : faire mon bilan mensuel, constituer 1 mois de réserve de charges et réinvestir 40 % des bénéfices dans l’équipement et une campagne locale ciblée.',
      gradingCriteria: ['Plan structuré par mois', 'Objectifs mesurables et réalistes', 'Discipline financière'],
    },
    quiz: [
      { id: 'ent10-q1', question: 'Que signifie le « M » dans un objectif SMART ?', options: ['Magique', 'Mesurable (chiffré et vérifiable)', 'Mystérieux', 'Minimum'], correctIndex: 1, explanation: 'Un objectif chiffré permet de savoir objectivement s’il est atteint.' },
      { id: 'ent10-q2', question: 'Que faire en priorité des premiers bénéfices de la 1re année ?', options: ['Tout dépenser immédiatement en luxe', 'Garder une réserve et réinvestir dans la croissance de l’activité', 'Arrêter de travailler', 'Fermer la caisse'], correctIndex: 1, explanation: 'Le réinvestissement bâtit une entreprise solide et autonome.' },
      { id: 'ent10-q3', question: 'Quelle habitude assure de progresser sur 90 jours ?', options: ['Ne jamais vérifier ses chiffres', 'Faire un point rapide chaque semaine et ajuster selon les résultats', 'Changer d’idée tous les 2 jours', 'Attendre sans agir'], correctIndex: 1, explanation: 'La constance hebdomadaire bat toujours la perfection théorique.' },
    ],
  },
];

import { Chapter } from '../types/curriculum';

export const INFORMATICS_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'inf-ch5',
    number: 5,
    title: 'Word avancé : styles, sommaire et mise en page pro',
    duration: '2h15',
    summary:
      'Mettre en forme des rapports, CV et courriers officiels impeccables avec styles Titre 1/2, sommaire automatique, en-têtes, pieds de page et export PDF.',
    objectives: [
      'Appliquer les styles hiérarchisés au lieu de changer chaque titre à la main',
      'Générer une table des matières automatique en un clic',
      'Exporter un document prêt à imprimer en PDF (sans décalage)',
    ],
    imageCaption: 'Structuration professionnelle d’un rapport ou CV dans Microsoft Word / LibreOffice.',
    diagramType: 'pc-office',
    diagramSpec: {
      layout: 'steps',
      heading: 'Construire un rapport Word impeccable',
      subtitle: 'Les styles évitent de tout refaire à la main lors des modifications',
      nodes: [
        { label: 'Styles hiérarchisés', detail: 'Appliquer « Titre 1 », « Titre 2 » et « Normal » pour uniformiser polices, tailles et espacements sur tout le document.', metric: 'Titre 1 / 2', tone: 'blue' },
        { label: 'Sauts de page propres', detail: 'Utiliser Ctrl + Entrée pour commencer un chapitre sur une nouvelle page (jamais 15 appuis sur Entrée !).', metric: 'Ctrl+Entrée', tone: 'orange' },
        { label: 'Table des matières auto', detail: 'Insérer le sommaire automatique qui affiche instantanément les titres et numéros de pages à jour.', metric: 'Mise à jour 1 clic', tone: 'emerald' },
        { label: 'En-tête & export PDF', detail: 'Ajouter numérotation de page + nom du dossier puis exporter en PDF avant tout envoi par email ou WhatsApp.', metric: 'Export PDF', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi toujours envoyer un CV ou devis en PDF ?',
        body: 'Un fichier `.docx` envoyé à un recruteur peut se décaler complètement sur son ordinateur ou son téléphone si les polices diffèrent. Le format PDF fige exactement votre mise en page.',
      },
      {
        title: '2. Raccourcis de mise en forme indispensables',
        body: 'Ctrl+G (Gras), Ctrl+I (Italique), Ctrl+S (Souligné ou Enregistrer selon langue), Ctrl+Z (Annuler), Ctrl+Entrée (Saut de page). Apprenez-les pour doubler votre rapidité de saisie.',
      },
    ],
    keyTakeaways: [
      'Utiliser les styles Titre 1/2 pour automatiser la table des matières.',
      'Jamais de sauts de ligne répétés à la place d’un saut de page (Ctrl+Entrée).',
      'Toujours exporter en PDF avant l’envoi externe.',
    ],
    exercise: {
      title: 'Mise en page d’un courrier administratif d’une page',
      duration: '20 min',
      materials: ['Word / LibreOffice / Google Docs'],
      steps: [
        'Placez expéditeur en haut à gauche, destinataire à droite, objet clair en gras.',
        'Justifiez le corps du texte avec un espacement propre de 6 pt après paragraphe.',
        'Exportez le fichier sous le nom `Demande_Stage_Nom_Prenom.pdf`.',
      ],
      expectedResult: 'Courrier net d’une seule page parfaitement lisible.',
    },
    homework: {
      title: 'Corriger un document Word mal structuré',
      prompt: 'Expliquez 3 erreurs courantes qui rendent un rapport amateur sur Word et comment les corriger rapidement.',
      deliverables: ['3 erreurs fréquentes', 'Correction propre pour chacune'],
      modelAnswer: '1) Utiliser la touche Entrée 20 fois pour changer de page (remplacer par Ctrl+Entrée). 2) Taper les numéros de page du sommaire à la main (utiliser les styles Titre 1/2 + table automatique). 3) Mélanger 4 polices et 5 couleurs vives (garder 1 ou 2 polices sobres et une seule couleur d’accent).',
      gradingCriteria: ['Identifie sauts de page, styles et sobriété visuelle'],
    },
    quiz: [
      { id: 'inf5-q1', question: 'Quel format garantit une mise en page identique sur tous les écrans lors de l’envoi d’un CV ?', options: ['.txt', '.pdf', '.bmp', '.zip'], correctIndex: 1, explanation: 'Le PDF conserve polices, marges et alignements quel que soit l’appareil.' },
      { id: 'inf5-q2', question: 'Quelle fonction permet de générer un sommaire automatique ?', options: ['Souligner en rouge', 'Appliquer les styles Titre 1, Titre 2, etc.', 'Mettre tout en majuscules', 'Utiliser la barre espace'], correctIndex: 1, explanation: 'Word lit la hiérarchie des styles pour construire la table.' },
      { id: 'inf5-q3', question: 'Quel raccourci insère proprement un saut de page ?', options: ['Ctrl + P', 'Ctrl + Entrée', 'Ctrl + X', 'Échap'], correctIndex: 1, explanation: 'Il passe à la page suivante sans décaler la suite lors d’ajouts.' },
    ],
  },
  {
    id: 'inf-ch6',
    number: 6,
    title: 'Excel pratique : tableaux, filtres et graphiques',
    duration: '2h45',
    summary:
      'Transformer une liste brute en tableau intelligent : tri, filtres automatiques, mise en forme conditionnelle, figer les volets et graphiques clairs.',
    objectives: [
      'Structurer une base de données (1 ligne = 1 enregistrement, 1 colonne = 1 info)',
      'Utiliser les formules `SOMME`, `MOYENNE`, `NB.SI` et `SI`',
      'Créer un graphique en barres ou secteurs lisible pour une présentation',
    ],
    imageCaption: 'Organisation d’un tableau de suivi commercial et visualisations Excel.',
    diagramType: 'pc-office',
    diagramSpec: {
      layout: 'grid',
      heading: 'Les 4 fonctions Excel qui font gagner des heures',
      subtitle: 'Cliquez sur une formule pour voir son utilité concrète',
      nodes: [
        { label: 'SOMME & MOYENNE', detail: 'Ex. `=SOMME(C2:C50)` additionne immédiatement toute une colonne de ventes sans calculatrice.', metric: '=SOMME()', tone: 'orange' },
        { label: 'Condition SI', detail: 'Ex. `=SI(D2>=10;"Admis";"Ajourné")` automatise une décision selon une note ou un seuil de stock.', metric: '=SI()', tone: 'blue' },
        { label: 'Compter avec NB.SI', detail: 'Ex. `=NB.SI(E2:E50;"Payé")` compte exactement combien de clients ont déjà réglé leur facture.', metric: '=NB.SI()', tone: 'emerald' },
        { label: 'Tri, filtre & graphique', detail: 'Activer les filtres sur la ligne d’en-tête pour isoler un mois ou un produit, puis insérer un histogramme clair.', metric: 'Analyse', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais fusionner les cellules dans un tableau de données',
        body: 'Les cellules fusionnées bloquent les tris, les filtres et les formules. Gardez chaque colonne simple avec un titre clair en ligne 1.',
      },
      {
        title: '2. Figer la ligne d’en-tête',
        body: 'Sur un tableau de 200 lignes, utilisez « Affichage → Figer la ligne supérieure » pour garder toujours les titres visibles en défilant.',
      },
    ],
    keyTakeaways: [
      'Toute formule Excel commence par le signe `=`.',
      'Ne pas saisir de texte (ex. « FCFA ») dans une cellule chiffrée : utiliser le format Nombre/Monétaire.',
      'Éviter les cellules fusionnées dans les bases de données.',
    ],
    exercise: {
      title: 'Tableau de suivi des ventes hebdomadaires',
      duration: '25 min',
      materials: ['Excel / LibreOffice Calc / Google Sheets'],
      steps: [
        'Créez les colonnes : Date, Produit, Quantité, Prix unitaire, Total, Statut (Payé / En attente).',
        'Calculez Total avec `=C2*D2` et recopiez vers le bas.',
        'Ajoutez le total général (`=SOMME(...)`) et le nombre de ventes payées (`=NB.SI(...)`).',
      ],
      expectedResult: 'Feuille dynamique qui se met à jour automatiquement à chaque nouvelle vente.',
    },
    homework: {
      title: 'Corriger une erreur #VALEUR! sur Excel',
      prompt: 'Un assistant a tapé « 5000 FCFA » à la main dans chaque cellule prix et sa formule `=SOMME(...)` affiche 0 ou erreur. Expliquez pourquoi et comment bien formater.',
      deliverables: ['Explication texte vs nombre', 'Bonne pratique de formatage'],
      modelAnswer: 'En écrivant les lettres « FCFA » dans la cellule, Excel considère la valeur comme du texte et non comme un nombre calculable. Il faut saisir uniquement `5000`, puis appliquer un format de nombre personnalisé (`# ##0 "FCFA"`). Les calculs `SOMME`, `MOYENNE` et graphiques fonctionneront alors immédiatement.',
      gradingCriteria: ['Distingue donnée numérique et texte', 'Propose le format de cellule'],
    },
    quiz: [
      { id: 'inf6-q1', question: 'Par quel caractère commence obligatoirement une formule Excel ?', options: ['#', '=', '@', '?'], correctIndex: 1, explanation: 'Le signe égal indique à Excel d’exécuter un calcul ou une fonction.' },
      { id: 'inf6-q2', question: 'Quelle formule compte combien de lignes contiennent le mot « Payé » ?', options: ['=SOMME("Payé")', '=NB.SI(E2:E50;"Payé")', '=MOYENNE(E2:E50)', '=MAX(E2:E50)'], correctIndex: 1, explanation: 'NB.SI compte les cellules respectant un critère précis.' },
      { id: 'inf6-q3', question: 'Pourquoi éviter d’écrire « FCFA » manuellement dans une cellule de calcul ?', options: ['C’est interdit par la loi', 'Excel la traite comme du texte et ne peut plus calculer', 'Ça ralentit Internet', 'Aucun souci'], correctIndex: 1, explanation: 'Utilisez plutôt le format d’affichage monétaire.' },
    ],
  },
  {
    id: 'inf-ch7',
    number: 7,
    title: 'PowerPoint et présentations visuelles percutantes',
    duration: '2h00',
    summary:
      'Concevoir un diaporama clair, aéré et professionnel (règle du 6×6, hiérarchie visuelle, graphiques simples, notes présentateur) pour réunions et exposés.',
    objectives: [
      'Appliquer la règle de lisibilité (peu de texte par diapositive, grande police)',
      'Choisir des visuels cohérents et aligner les blocs proprement',
      'Présenter efficacement en mode Diaporama sans lire son écran mot à mot',
    ],
    imageCaption: 'Principes d’une diapositive claire, lisible et convaincante.',
    diagramType: 'pc-office',
    diagramSpec: {
      layout: 'grid',
      heading: 'Les 4 règles d’une présentation réussie',
      subtitle: 'Vos diapositives illustrent votre discours : elles ne remplacent pas votre voix',
      nodes: [
        { label: '1 idée par diapositive', detail: 'Éviter les murs de texte copiés depuis Word : garder un titre fort + 3 à 5 puces courtes ou un graphique.', metric: '3–5 puces', tone: 'orange' },
        { label: 'Lisibilité & contraste', detail: 'Taille minimale 20–24 pt pour le corps de texte et fort contraste (texte sombre sur fond blanc ou inverse).', metric: '≥ 20 pt', tone: 'blue' },
        { label: 'Cohérence graphique', detail: 'Conserver la même police, le même alignement et 2 couleurs principales (ex. orange & anthracite) sur tout le deck.', metric: '2 couleurs', tone: 'emerald' },
        { label: 'Export PDF de secours', detail: 'Toujours enregistrer une copie PDF de secours au cas où l’ordinateur de salle n’a pas PowerPoint.', metric: 'Plan B', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Éviter les animations excessives',
        body: 'Les textes qui tournent, rebondissent ou volent distraient votre public et ralentissent votre rythme. Limitez-vous à des transitions sobres (« Fondu » ou aucune).',
      },
      {
        title: '2. Aligner et respirer',
        body: 'Laissez au moins 30 % d’espace vide (marges blanches) sur chaque diapositive : l’œil repère instantanément l’information essentielle.',
      },
    ],
    keyTakeaways: [
      'Maximum 1 idée forte par diapositive.',
      'Grande taille de police lisible depuis le fond de la salle.',
      'Prévoir une copie PDF sur clé USB avant toute présentation importante.',
    ],
    exercise: {
      title: 'Structure d’un exposé de 5 diapositives',
      duration: '15 min',
      materials: ['PowerPoint / Google Slides'],
      steps: [
        'Créez : 1) Titre, 2) Problème, 3) Solution, 4) Chiffres clés (graphique), 5) Conclusion / Contact.',
        'Respectez une palette de 2 couleurs maximum.',
        'Exportez en PDF.',
      ],
      expectedResult: 'Mini présentation fluide et professionnelle.',
    },
    homework: {
      title: 'Alléger une diapositive surchargée',
      prompt: 'Un collègue a collé 25 lignes de texte en police 10 pt sur une seule slide. Comment la transformez-vous pour qu’elle soit lisible en réunion ?',
      deliverables: ['Plan de découpage', 'Choix typographiques et visuels'],
      modelAnswer: 'Découper les 25 lignes en 2 ou 3 diapositives claires centrées chacune sur une idée précise. Remplacer les longues phrases par 3 à 4 mots-clés en police 22–26 pt, ajouter un schéma ou un chiffre clé mis en valeur, et déplacer le texte détaillé dans les « Notes du présentateur ».',
      gradingCriteria: ['Aère et découpe le contenu', 'Utilise les notes présentateur'],
    },
    quiz: [
      { id: 'inf7-q1', question: 'Quelle est la principale erreur dans un diaporama amateur ?', options: ['Mettre un titre clair', 'Surcharger chaque diapositive avec trop de texte minuscule', 'Exporter un PDF de secours', 'Laisser des marges'], correctIndex: 1, explanation: 'Un auditoire ne peut pas écouter et lire un long paragraphe en même temps.' },
      { id: 'inf7-q2', question: 'Où placer les détails que seul l’orateur a besoin de lire ?', options: ['En tout petit en bas de l’image', 'Dans la zone « Notes du présentateur »', 'Cachés derrière une photo', 'Sur un mur'], correctIndex: 1, explanation: 'Ces notes guident l’orateur sans encombrer l’écran projeté.' },
      { id: 'inf7-q3', question: 'Quelle taille minimale de texte facilite la lecture en salle ?', options: ['6 pt', '20–24 pt', '8 pt', '10 pt'], correctIndex: 1, explanation: 'La grande taille assure la lisibilité même depuis le fond de la pièce.' },
    ],
  },
  {
    id: 'inf-ch8',
    number: 8,
    title: 'Cloud, collaboration en ligne et visioconférence',
    duration: '2h00',
    summary:
      'Travailler efficacement à distance avec Google Drive / OneDrive, gérer les droits de partage (lecture / commentaire / modification) et réussir une visio pro.',
    objectives: [
      'Organiser et partager un dossier Cloud sans exposer des données sensibles',
      'Différencier les rôles Lecteur, Commentateur et Éditeur',
      'Configurer micro, caméra et partage d’écran avant un entretien en ligne',
    ],
    imageCaption: 'Gestion des droits de partage et bonnes pratiques du travail collaboratif.',
    diagramType: 'pc-files',
    diagramSpec: {
      layout: 'compare',
      heading: 'Droits de partage Cloud : donner le juste accès',
      subtitle: 'Ne mettez pas « Tous les utilisateurs peuvent modifier » sur un fichier officiel',
      nodes: [
        { label: 'Lecteur', detail: 'Peut consulter et télécharger sans rien modifier ni supprimer. Idéal pour un contrat, catalogue ou rapport final.', metric: 'Sécurisé', tone: 'emerald' },
        { label: 'Commentateur', detail: 'Peut proposer des remarques sans écraser votre texte original. Idéal pour une relecture avec un responsable.', metric: 'Relecture', tone: 'blue' },
        { label: 'Éditeur', detail: 'Accès complet pour modifier ou supprimer. À réserver aux seuls membres de confiance de l’équipe projet.', metric: 'Restreint', tone: 'amber' },
        { label: 'Règle 3-2-1 sauvegarde', detail: '3 copies de vos fichiers importants, sur 2 supports différents, dont 1 hors site (ex. Cloud).', metric: 'Zéro perte', tone: 'orange' },
      ],
    },
    sections: [
      {
        title: '1. Réussir son appel Google Meet / Zoom',
        body: 'Testez micro et connexion 5 minutes avant l’heure. Placez-vous face à la lumière (jamais dos à une fenêtre), coupez votre micro quand vous ne parlez pas et fermez les onglets privés avant de partager votre écran.',
      },
      {
        title: '2. Finir les fichiers « Rapport_final_v2_v3_VRAI »',
        body: 'Sur un document partagé dans le Cloud, toute l’équipe travaille sur la même version à jour avec historique des modifications intégré.',
      },
    ],
    keyTakeaways: [
      'Toujours accorder le niveau d’accès minimal nécessaire (Lecteur par défaut).',
      'Couper son micro en visioconférence lorsqu’on écoute.',
      'Appliquer la règle de sauvegarde 3-2-1 pour ses dossiers critiques.',
    ],
    exercise: {
      title: 'Préparer un partage de dossier propre',
      duration: '15 min',
      materials: ['Google Drive ou OneDrive'],
      steps: [
        'Créez un dossier `Projet_Equipe` avec 3 sous-dossiers (`01_Admin`, `02_Livrables`, `03_Photos`).',
        'Choisissez le bon droit de partage pour un client externe (Lecteur) vs un collègue (Éditeur).',
        'Vérifiez où retrouver l’historique des versions d’un document.',
      ],
      expectedResult: 'Espace collaboratif clair et sécurisé.',
    },
    homework: {
      title: 'Éviter une fuite ou suppression accidentelle sur Drive',
      prompt: 'Un stagiaire a partagé un tableau financier avec le paramètre « Tout utilisateur disposant du lien peut modifier ». Expliquez les 2 risques et la correction immédiate.',
      deliverables: ['2 risques concrets', 'Correction des paramètres'],
      modelAnswer: 'Risques : n’importe qui recevant le lien peut consulter des données confidentielles ou effacer/falsifier l’ensemble du tableau. Correction immédiate : passer le lien en accès « Limité » (uniquement les emails autorisés), vérifier l’historique des versions pour repérer d’éventuelles modifications et attribuer le rôle Lecteur aux personnes n’ayant pas besoin d’éditer.',
      gradingCriteria: ['Identifie confidentialité et intégrité', 'Décrit la restriction d’accès'],
    },
    quiz: [
      { id: 'inf8-q1', question: 'Quel droit accorder à un client qui doit seulement consulter un rapport ?', options: ['Éditeur', 'Lecteur', 'Propriétaire', 'Administrateur'], correctIndex: 1, explanation: 'Le mode Lecteur empêche toute modification accidentelle.' },
      { id: 'inf8-q2', question: 'Où se placer par rapport à une fenêtre lors d’une visioconférence ?', options: ['Dos à la fenêtre (contre-jour)', 'Face à la lumière naturelle', 'Dans le noir total', 'Sous le bureau'], correctIndex: 1, explanation: 'La lumière de face éclaire clairement votre visage.' },
      { id: 'inf8-q3', question: 'Que signifie la sauvegarde 3-2-1 ?', options: ['3 mots de passe courts', '3 copies, 2 supports différents, 1 copie hors site (Cloud)', '1 seul disque dur', 'Tout effacer'], correctIndex: 1, explanation: 'Elle protège contre panne disque, vol, incendie et virus.' },
    ],
  },
  {
    id: 'inf-ch9',
    number: 9,
    title: 'Maintenance préventive PC et dépannage quotidien',
    duration: '2h15',
    summary:
      'Accélérer un ordinateur lent sans réinstaller, gérer le démarrage automatique, libérer de l’espace disque, nettoyer la poussière et repérer une panne matérielle.',
    objectives: [
      'Identifier une saturation RAM, CPU ou disque dans le Gestionnaire des tâches',
      'Désactiver les programmes inutiles au démarrage Windows',
      'Conserver au moins 15 % d’espace libre sur le disque système (C:)',
    ],
    imageCaption: 'Diagnostic rapide d’un ordinateur lent avant toute intervention lourde.',
    diagramType: 'pc-hardware',
    diagramSpec: {
      layout: 'flow',
      heading: 'Réflexes de dépannage d’un PC lent',
      subtitle: '90 % des lenteurs quotidiennes se résolvent sans formater',
      nodes: [
        { label: 'Gestionnaire des tâches', detail: 'Ctrl + Maj + Échap : vérifier si le processeur, la RAM ou le disque dur est bloqué à 99–100 %.', metric: 'Diagnostic', tone: 'blue' },
        { label: 'Applications au démarrage', detail: 'Désactiver les logiciels lourds inutiles qui se lancent seuls à l’allumage pour diviser le temps de démarrage.', metric: 'Démarrage', tone: 'orange' },
        { label: 'Espace libre & cache', detail: 'Garder au moins 15–20 % d’espace libre sur C: (vider corbeille, téléchargements anciens, fichiers temporaires).', metric: '> 15 % libre', tone: 'emerald' },
        { label: 'Mise à jour & antivirus', detail: 'Lancer une analyse complète Windows Defender et redémarrer proprement le PC une fois par semaine.', metric: 'Hebdo', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Pourquoi laisser le ventilateur respirer ?',
        body: 'Poser un PC portable sur un lit ou un coussin bouche les grilles d’aération. La surchauffe fait ralentir le processeur pour se protéger et réduit fortement la durée de vie de la batterie.',
      },
      {
        title: '2. Ne jamais forcer l’extinction en mise à jour',
        body: 'Éteindre un ordinateur pendant une mise à jour Windows risque de corrompre le système. Branchez toujours le chargeur avant les mises à jour majeures.',
      },
    ],
    keyTakeaways: [
      'Raccourci diagnostic Windows : Ctrl + Maj + Échap.',
      'Conserver au moins 15 % de libre sur le disque principal.',
      'Redémarrer proprement (pas seulement fermer le capot) au moins une fois par semaine.',
    ],
    exercise: {
      title: 'Audit de santé express de son ordinateur',
      duration: '15 min',
      materials: ['PC Windows / Mac'],
      steps: [
        'Ouvrez le Gestionnaire des tâches / Moniteur d’activité et notez le % RAM et Disque.',
        'Vérifiez l’espace libre restant sur le disque principal.',
        'Désactivez 2 applications inutiles au démarrage.',
      ],
      expectedResult: 'PC plus réactif et démarrage nettement plus rapide.',
    },
    homework: {
      title: 'Conseiller un collègue dont le PC surchauffe',
      prompt: 'L’ordinateur portable d’un collègue fait un bruit de ventilateur très fort et s’éteint tout seul au bout de 20 min sur son canapé. Donnez les 3 conseils immédiats.',
      deliverables: ['3 causes/gestes immédiats'],
      modelAnswer: '1) Poser immédiatement le PC sur une surface plate et dure (table) pour dégager les grilles d’aération. 2) Souffler délicatement la poussière accumulée dans les évents (à l’air sec, PC éteint) ou faire un dépoussiérage atelier si ancien. 3) Fermer les onglets et applications inutiles visibles dans le Gestionnaire des tâches.',
      gradingCriteria: ['Identifie l’obstruction ventilation', 'Propose un entretien sûr'],
    },
    quiz: [
      { id: 'inf9-q1', question: 'Quel raccourci ouvre le Gestionnaire des tâches Windows ?', options: ['Ctrl + S', 'Ctrl + Maj + Échap', 'Alt + F4', 'Win + D'], correctIndex: 1, explanation: 'Il permet de repérer immédiatement un logiciel qui consomme toute la mémoire.' },
      { id: 'inf9-q2', question: 'Quel espace libre minimal faut-il garder sur le disque système ?', options: ['0 %', 'Au moins 15 %', '1 Mo', '0,5 %'], correctIndex: 1, explanation: 'Windows et les SSD ont besoin de marge libre pour fonctionner rapidement.' },
      { id: 'inf9-q3', question: 'Pourquoi éviter de poser un PC portable sur un matelas ?', options: ['Ça salit les draps', 'Cela bouche la ventilation et provoque une surchauffe', 'Ça coupe le Wi-Fi', 'Aucun risque'], correctIndex: 1, explanation: 'La surchauffe ralentit et endommage les composants internes.' },
    ],
  },
  {
    id: 'inf-ch10',
    number: 10,
    title: 'Identité numérique, CV pro et productivité au bureau',
    duration: '2h00',
    summary:
      'Construire un CV clair et moderne, soigner sa signature email professionnelle, protéger son compte avec la double authentification (2FA) et organiser sa journée.',
    objectives: [
      'Structurer un CV lisible en 1 page (coordonnées, profil, compétences, expériences)',
      'Activer la validation en 2 étapes (2FA) sur ses comptes essentiels',
      'Rédiger une candidature email courte, polie et percutante',
    ],
    imageCaption: 'Dernière étape pour être opérationnel et crédible dans le monde professionnel.',
    diagramType: 'pc-security',
    diagramSpec: {
      layout: 'grid',
      heading: 'Pack d’excellence numérique & emploi',
      subtitle: 'Les habitudes qui distinguent immédiatement un profil sérieux',
      nodes: [
        { label: 'CV PDF 1 page', detail: 'Clair, aéré, sans faute, nommé `CV_Prenom_Nom.pdf`. Mettre en avant les compétences concrètes et résultats.', metric: '1 page max', tone: 'orange' },
        { label: 'Email pro & objet précis', detail: 'Utiliser une adresse sérieuse (`prenom.nom@...`), un objet clair et une signature avec téléphone.', metric: 'Crédibilité', tone: 'blue' },
        { label: 'Double authentification', detail: 'Activer la 2FA (application ou SMS) sur Gmail, WhatsApp et réseaux pour bloquer le piratage même si un mot de passe fuite.', metric: '2FA active', tone: 'emerald' },
        { label: 'Liste de priorités', detail: 'Planifier chaque matin les 3 tâches prioritaires du jour et classer chaque pièce reçue dans le bon dossier.', metric: 'Top 3 / jour', tone: 'zinc' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais partager un code OTP reçu par SMS',
        body: 'Aucune banque, aucun opérateur (Wave, Orange, MTN) ni WhatsApp ne vous demandera jamais votre code de vérification à 6 chiffres par appel ou message.',
      },
      {
        title: '2. Vérifier chaque pièce jointe avant d’envoyer',
        body: 'Relisez l’orthographe, vérifiez que le destinataire est le bon et ouvrez votre PDF une dernière fois pour confirmer qu’il n’est ni vide ni coupé.',
      },
    ],
    keyTakeaways: [
      'Activer la double authentification sur email et WhatsApp.',
      'Ne jamais envoyer un CV sans l’exporter en PDF proprement nommé.',
      'Soigner l’objet et la signature de chaque email professionnel.',
    ],
    exercise: {
      title: 'Rédaction de son email de candidature type',
      duration: '15 min',
      materials: ['Messagerie / cahier'],
      steps: [
        'Rédigez un objet précis (ex. `Candidature – Assistant administratif – Nom Prénom`).',
        'Écrivez 5 lignes montrant votre valeur concrète.',
        'Ajoutez votre signature complète (Nom, Métier, Téléphone).',
      ],
      expectedResult: 'Modèle prêt à l’emploi pour vos recherches d’emploi ou stages.',
    },
    homework: {
      title: 'Déjouer une tentative de phishing WhatsApp / Email',
      prompt: 'Vous recevez un message urgent disant « Votre compte sera bloqué dans 2 heures, cliquez ici et entrez le code SMS reçu ». Identifiez les 3 signaux d’arnaque et votre réaction.',
      deliverables: ['3 signaux d’alerte', 'Bonne réaction sécurité'],
      modelAnswer: 'Signaux : 1) Urgence artificielle (« dans 2 heures »). 2) Lien suspect inconnu. 3) Demande du code de sécurité SMS (OTP). Réaction : ne jamais cliquer, ne jamais communiquer le code, bloquer/signaler l’expéditeur et activer la vérification en deux étapes dans les paramètres officiels de l’application.',
      gradingCriteria: ['Identifie urgence, lien et demande OTP', 'Propose les bons réflexes'],
    },
    quiz: [
      { id: 'inf10-q1', question: 'Que faire si quelqu’un vous réclame votre code SMS de vérification à 6 chiffres ?', options: ['Lui donner poliment', 'Refuser immédiatement : c’est une tentative de piratage', 'Le publier en statut', 'L’envoyer à deux amis'], correctIndex: 1, explanation: 'Un code OTP est strictement personnel et donne accès à votre compte.' },
      { id: 'inf10-q2', question: 'Quel nom de fichier est le plus professionnel pour un CV ?', options: ['doc1_final_final2.docx', 'CV_Aya_Kouassi_Comptable.pdf', 'nouveau.txt', 'photo123.jpg'], correctIndex: 1, explanation: 'Il permet au recruteur de retrouver immédiatement votre profil.' },
      { id: 'inf10-q3', question: 'À quoi sert la double authentification (2FA) ?', options: ['Ralentir l’écran', 'Ajouter une seconde barrière protégeant votre compte contre le vol de mot de passe', 'Effacer les contacts', 'Supprimer le Wi-Fi'], correctIndex: 1, explanation: 'Même avec le mot de passe, un pirate ne peut pas se connecter sans le 2e facteur.' },
    ],
  },
];

export const MARKETING_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'mkt-ch5',
    number: 5,
    title: 'Copywriting : écrire des textes qui donnent envie d’acheter',
    duration: '2h15',
    summary:
      'Maîtriser les structures AIDA et PAS, rédiger des accroches (hooks) qui stoppent le défilement et formuler des appels à l’action clairs.',
    objectives: [
      'Structurer un post de vente avec la méthode AIDA (Attention, Intérêt, Désir, Action)',
      'Transformer une simple caractéristique technique en bénéfice concret pour le client',
      'Rédiger un appel à l’action (CTA) direct et rassurant',
    ],
    imageCaption: 'Architecture d’un message commercial convaincant sur les réseaux.',
    diagramType: 'mkt-content',
    diagramSpec: {
      layout: 'flow',
      heading: 'La formule AIDA appliquée aux réseaux sociaux',
      subtitle: 'Les 2 premières secondes décident si le lecteur lit la suite ou défile',
      nodes: [
        { label: 'Attention (Accroche)', detail: 'Une première ligne forte qui parle directement du problème ou du désir client (ex. « Marre des coupures pendant vos appels clients ? »).', metric: '2 sec', tone: 'orange' },
        { label: 'Intérêt', detail: 'Montrer que vous comprenez sa situation quotidienne et présenter votre approche claire en 2 phrases simples.', metric: 'Empathie', tone: 'blue' },
        { label: 'Désir (Preuve)', detail: 'Ajouter bénéfices concrets, prix transparent, photo réelle ou témoignage client pour lever les doutes.', metric: 'Preuve sociale', tone: 'amber' },
        { label: 'Action (CTA)', detail: 'Indiquer UNE action précise : « Écrivez-nous sur WhatsApp au… » ou « Cliquez ici pour réserver votre place ».', metric: '1 seul CTA', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Caractéristique vs Bénéfice client',
        body: 'Le client n’achète pas « une batterie LiFePO4 4 000 cycles » : il achète « 10 ans de tranquillité sans racheter de batterie ». Traduisez toujours vos mots techniques en résultat concret.',
      },
      {
        title: '2. Éviter les textes longs sans respiration',
        body: 'Aérez vos publications avec de courts paragraphes de 2 lignes, des phrases simples et un appel à l’action très visible à la fin.',
      },
    ],
    keyTakeaways: [
      'Soigner la 1re ligne (accroche) plus que tout le reste.',
      'Parler des bénéfices pour le client avant les caractéristiques techniques.',
      'Terminer chaque publication commerciale par un seul appel à l’action clair.',
    ],
    exercise: {
      title: 'Rédiger un post de vente avec AIDA',
      duration: '15 min',
      materials: ['Cahier ou notes téléphone'],
      steps: [
        'Choisissez un produit ou service de votre choix.',
        'Écrivez 1 phrase pour chacune des 4 étapes : A, I, D, A.',
        'Vérifiez que l’action finale est facile à exécuter (WhatsApp / appel).',
      ],
      expectedResult: 'Texte commercial prêt à publier sur Facebook ou Instagram.',
    },
    homework: {
      title: 'Améliorer une annonce vague',
      prompt: 'Transformez cette annonce faible : « Vente de gâteaux bon prix contactez inbox » en une publication attractive et rassurante.',
      deliverables: ['Nouveau texte structuré', 'Bénéfice + preuve + CTA'],
      modelAnswer: '« Un anniversaire ou un événement cette semaine ? Offrez un gâteau moelleux, décoré sur mesure et livré frais à l’heure promise ! Déjà +120 commandes livrées à Abidjan. Boîte de 6 cupcakes dès 5 000 FCFA ou layer cake dès 15 000 FCFA. Écrivez-nous dès maintenant sur WhatsApp au [numéro] pour réserver votre date (acompte 50 %). »',
      gradingCriteria: ['Accroche précise', 'Transparence prix', 'Preuve et appel à l’action'],
    },
    quiz: [
      { id: 'mkt5-q1', question: 'Que signifie le « A » final dans la méthode AIDA ?', options: ['Argent', 'Action (appel à l’action clair)', 'Attente', 'Annonce'], correctIndex: 1, explanation: 'On doit toujours guider précisément le lecteur vers la prochaine étape.' },
      { id: 'mkt5-q2', question: 'Quelle approche convertit le mieux un client ?', options: ['Lister seulement le jargon technique', 'Traduire chaque caractéristique en bénéfice concret', 'Cacher le prix', 'Écrire en majuscules sans espace'], correctIndex: 1, explanation: 'Les clients achètent la solution à leur problème.' },
      { id: 'mkt5-q3', question: 'Combien d’appels à l’action différents mettre idéalement dans un post ?', options: ['1 seul appel clair', '6 appels contradictoires', 'Aucun', '10 liens'], correctIndex: 0, explanation: 'Multiplier les demandes disperse l’attention et réduit les clics.' },
    ],
  },
  {
    id: 'mkt-ch6',
    number: 6,
    title: 'Vidéo courte (Reels / TikTok) avec un smartphone',
    duration: '2h30',
    summary:
      'Tourner des vidéos verticales dynamiques et crédibles sans matériel coûteux : cadrage, lumière, son propre, montage simple et rythme des 3 premières secondes.',
    objectives: [
      'Filmer en format vertical 9:16 avec une lumière naturelle propre',
      'Réussir l’accroche visuelle et verbale des 3 premières secondes',
      'Ajouter des sous-titres lisibles (beaucoup regardent sans le son)',
    ],
    imageCaption: 'Recette simple pour des vidéos courtes qui captent l’attention et vendent.',
    diagramType: 'mkt-content',
    diagramSpec: {
      layout: 'steps',
      heading: 'Structure d’un Reel / TikTok efficace (20 à 45 s)',
      subtitle: 'Un bon téléphone et une belle lumière suffisent largement pour commencer',
      nodes: [
        { label: '0–3 s · Hook visuel', detail: 'Montrer le résultat final, une erreur fréquente ou une question choc dès la première image.', metric: '0–3 sec', tone: 'orange' },
        { label: '4–25 s · Valeur / Preuve', detail: 'Démontrer en 2 ou 3 plans courts : fabrication, avant/après, conseil rapide ou coulisses atelier.', metric: 'Plans courts', tone: 'blue' },
        { label: 'Sous-titres clairs', detail: 'Placer le texte au centre (hors zones boutons en bas/droite) avec fort contraste pour la lecture sans son.', metric: '9:16 sûr', tone: 'amber' },
        { label: 'Fin · Appel à commenter', detail: 'Terminer par « Commente INFO », « Enregistre ce post » ou « Écris sur WhatsApp dans la bio ».', metric: 'Engagement', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Le son compte plus que la résolution 4K',
        body: 'Nettoyez toujours l’objectif avant de filmer, rapprochez-vous du micro (ou utilisez un micro-cravate économique) et évitez les endroits trop bruyants près de la route.',
      },
      {
        title: '2. Varier les angles pour garder l’attention',
        body: 'Un plan large fixe de 60 secondes ennuie vite. Alternez plan large (contexte), plan moyen (visage/geste) et gros plan (détail du produit/travail).',
      },
    ],
    keyTakeaways: [
      'Essuyer la lentille du téléphone avant chaque prise.',
      'Toujours filmer face à la fenêtre en format vertical 9:16.',
      'Ajouter des sous-titres pour les spectateurs qui regardent sans le son.',
    ],
    exercise: {
      title: 'Script d’une vidéo de 30 secondes pour son métier',
      duration: '15 min',
      materials: ['Smartphone / cahier'],
      steps: [
        'Écrivez l’accroche des 3 premières secondes.',
        'Notez 3 plans à filmer (contexte, geste technique, résultat final).',
        'Ajoutez l’appel à l’action final.',
      ],
      expectedResult: 'Storyboard prêt à tourner immédiatement.',
    },
    homework: {
      title: 'Concevoir 3 idées de vidéos « coulisses »',
      prompt: 'Proposez 3 idées simples de vidéos courtes qui prouvent votre sérieux sans jamais avoir l’air de forcer la vente.',
      deliverables: ['3 titres accrocheurs + contenu en 1 ligne'],
      modelAnswer: '1) « 3 erreurs à éviter avant d’acheter [produit] ». 2) « Regardez cette transformation avant/après en 20 secondes ». 3) « Une journée avec moi : comment je prépare la commande d’un client de A à Z ». Ces formats éduquent, prouvent l’expertise et déclenchent naturellement des messages clients.',
      gradingCriteria: ['Prouve le savoir-faire', 'Formats authentiques et réalisables au téléphone'],
    },
    quiz: [
      { id: 'mkt6-q1', question: 'Quel format vidéo est recommandé pour Reels, Shorts et TikTok ?', options: ['Horizontal 16:9', 'Vertical 9:16', 'Tout petit carré flou', 'Panoramique'], correctIndex: 1, explanation: 'Le format vertical occupe tout l’écran du smartphone.' },
      { id: 'mkt6-q2', question: 'Pourquoi ajouter systématiquement des sous-titres ?', options: ['Pour cacher la vidéo', 'Parce que de nombreux utilisateurs regardent d’abord sans le son', 'Pour ralentir le montage', 'Par obligation'], correctIndex: 1, explanation: 'Les sous-titres retiennent les lecteurs dans les transports ou bureaux.' },
      { id: 'mkt6-q3', question: 'Quel geste simple améliore immédiatement la netteté des vidéos ?', options: ['Mettre un filtre rouge', 'Essuyer l’objectif du téléphone avec un chiffon propre', 'Filmer dos au soleil', 'Zoomer à fond'], correctIndex: 1, explanation: 'Les traces de doigts rendent les vidéos troubles et ternes.' },
    ],
  },
  {
    id: 'mkt-ch7',
    number: 7,
    title: 'WhatsApp Business : catalogue, étiquettes et vente directe',
    duration: '2h15',
    summary:
      'Transformer WhatsApp en vraie boutique qui vend : profil complet, catalogue produits avec prix, réponses rapides, étiquettes de suivi et statuts réguliers.',
    objectives: [
      'Configurer un profil professionnel complet (horaires, lieu, description, catalogue)',
      'Classer ses prospects avec des étiquettes (Nouveau, Devis envoyé, Payé, Livré)',
      'Créer des réponses rapides (`/prix`, `/wave`, `/livraison`) pour répondre en 5 secondes',
    ],
    imageCaption: 'Machine de vente WhatsApp Business adaptée au commerce local.',
    diagramType: 'mkt-funnel',
    diagramSpec: {
      layout: 'flow',
      heading: 'Système de vente rapide sur WhatsApp Business',
      subtitle: 'Répondre vite et proprement double le taux de conclusion',
      nodes: [
        { label: 'Profil & Catalogue', detail: 'Afficher photos nettes, descriptions courtes, prix FCFA et horaires d’ouverture pour rassurer dès le 1er clic.', metric: 'Boutique 24/7', tone: 'blue' },
        { label: 'Réponses rapides', detail: 'Enregistrer `/prix`, `/adresse`, `/paiement` pour répondre professionnellement même aux heures de pointe.', metric: 'Réponse < 5 min', tone: 'orange' },
        { label: 'Étiquettes de suivi', detail: 'Colorer chaque discussion : « Prospect chaud », « Acompte reçu », « À relancer » pour ne perdre aucune vente.', metric: 'Zéro oubli', tone: 'amber' },
        { label: 'Statuts quotidiens', detail: 'Publier 2 à 4 statuts/jour variés (nouveauté, témoignage, livraison, coulisses) sans saturer 30 écrans de suite.', metric: '2–4 statuts/j', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Ne jamais laisser un prospect attendre 8 heures',
        body: 'Sur les réseaux, un client qui écrit demande souvent à 3 vendeurs en même temps. Celui qui répond en premier de façon claire et polie remporte généralement la vente.',
      },
      {
        title: '2. Utiliser les listes de diffusion avec respect',
        body: 'Ne spammez jamais vos contacts ! Réservez vos messages groupés aux vrais clients ayant accepté de recevoir vos nouveautés et offres importantes.',
      },
    ],
    keyTakeaways: [
      'Un catalogue WhatsApp à jour évite de renvoyer les mêmes photos 20 fois.',
      'Les étiquettes permettent de relancer facilement les devis restés sans réponse.',
      'Limiter ses statuts à 2–4 visuels qualitatifs par jour.',
    ],
    exercise: {
      title: 'Création de 3 réponses rapides WhatsApp Business',
      duration: '15 min',
      materials: ['WhatsApp Business / cahier'],
      steps: [
        'Rédigez le raccourci `/bonjour` (accueil chaleureux + question sur le besoin).',
        'Rédigez `/paiement` (instructions Wave claires + confirmation).',
        'Rédigez `/livraison` (zones couvertes, délais et frais).',
      ],
      expectedResult: 'Système de réponse immédiate et cohérente.',
    },
    homework: {
      title: 'Relancer un client silencieux sans être lourd',
      prompt: 'Un client a demandé un prix hier puis n’a plus répondu. Rédigez un court message de relance poli qui réouvre la discussion.',
      deliverables: ['Message court et respectueux'],
      modelAnswer: '« Bonjour [Prénom], j’espère que vous allez bien. Je me permets un petit suivi concernant votre demande d’hier pour [Produit]. Avez-vous des questions sur le prix, les tailles ou la livraison ? Je reste disponible si vous souhaitez réserver. Belle journée ! »',
      gradingCriteria: ['Respectueux et utile', 'Invite à poser une question'],
    },
    quiz: [
      { id: 'mkt7-q1', question: 'À quoi servent les étiquettes dans WhatsApp Business ?', options: ['Décorer l’écran', 'Classer et suivre l’étape de chaque client (Nouveau, Devis, Payé…)', 'Bloquer Internet', 'Supprimer les photos'], correctIndex: 1, explanation: 'Elles évitent d’oublier un prospect prêt à commander.' },
      { id: 'mkt7-q2', question: 'Quel rythme de statuts WhatsApp reste le plus agréable ?', options: ['45 statuts d’affilée', '2 à 4 statuts qualitatifs bien choisis par jour', 'Aucun pendant 1 an', 'Uniquement des captures floues'], correctIndex: 1, explanation: 'Trop de statuts font passer les utilisateurs directement au contact suivant.' },
      { id: 'mkt7-q3', question: 'Quel avantage procurent les réponses rapides ?', options: ['Réduire le prix', 'Répondre vite, clairement et sans faute aux questions récurrentes', 'Changer de numéro', 'Éteindre le téléphone'], correctIndex: 1, explanation: 'La rapidité de réponse augmente fortement les conversions.' },
    ],
  },
  {
    id: 'mkt-ch8',
    number: 8,
    title: 'Identité de marque, Canva et visuels professionnels',
    duration: '2h00',
    summary:
      'Créer une charte graphique cohérente en 1 heure (logo simple, 2 couleurs, 2 polices) et concevoir des affiches lisibles sur Canva sans surcharge.',
    objectives: [
      'Définir une palette de 2 couleurs + neutres (blanc/noir) utilisée partout',
      'Hiérarchiser les informations d’une affiche (titre > offre > prix > contact)',
      'Éviter les polices illisibles et les images pixélisées',
    ],
    imageCaption: 'Cohérence visuelle permettant d’être reconnu immédiatement sur le fil.',
    diagramType: 'mkt-content',
    diagramSpec: {
      layout: 'layers',
      heading: 'Hiérarchie visuelle d’une affiche efficace',
      subtitle: 'Le lecteur doit comprendre l’offre en moins de 3 secondes',
      nodes: [
        { label: '1. Titre principal fort', detail: 'L’information clé en grand (ex. « Formation Solaire Pratique » ou « Promo Week-End »).', metric: 'Le plus grand', tone: 'orange' },
        { label: '2. Visuel net & authentique', detail: 'Une seule belle photo détourée ou lumineuse plutôt que 6 petites vignettes tassées.', metric: '1 image forte', tone: 'blue' },
        { label: '3. Offre / Prix lisible', detail: 'Détail court (2–3 points maximum) + prix clair en FCFA bien contrasté.', metric: 'Clair', tone: 'amber' },
        { label: '4. Contact & logo discret', detail: 'Numéro WhatsApp, lieu et nom de marque proprement alignés en bas.', metric: 'Appel à l’action', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La cohérence crée la confiance',
        body: 'Si chaque affiche change de couleurs et de style, les abonnés ne reconnaissent pas votre marque. Gardez toujours votre palette (ex. orange, blanc, noir) et vos mêmes polices.',
      },
      {
        title: '2. Respecter les marges de sécurité',
        body: 'Ne collez jamais un texte ou numéro de téléphone tout au bord d’un visuel : il risque d’être coupé par l’écran du téléphone ou les icônes d’Instagram.',
      },
    ],
    keyTakeaways: [
      'Limiter chaque affiche à 2 couleurs d’accent et 2 polices lisibles.',
      'Laisser de l’espace vide pour faire ressortir le titre et le prix.',
      'Exporter en PNG haute qualité pour des textes parfaitement nets.',
    ],
    exercise: {
      title: 'Définir sa mini charte graphique',
      duration: '15 min',
      materials: ['Canva ou cahier'],
      steps: [
        'Choisissez 1 couleur principale, 1 couleur neutre et 1 couleur fond.',
        'Sélectionnez 1 police titre et 1 police corps de texte.',
        'Esquissez votre modèle d’affiche type réutilisable.',
      ],
      expectedResult: 'Charte simple réutilisable pour toutes vos publications.',
    },
    homework: {
      title: 'Corriger un flyer illisible',
      prompt: 'Un flyer contient 8 couleurs fluo, 4 polices cursives, 5 photos minuscules et un texte collé au bord. Listez 4 améliorations immédiates.',
      deliverables: ['4 corrections précises'],
      modelAnswer: '1) Réduire la palette à 2 couleurs harmonieuses sur fond clair. 2) Utiliser 2 polices lisibles maximum (sans cursive pour les petits textes). 3) Garder 1 seule photo principale nette et dégagée. 4) Ajouter des marges généreuses et hiérarchiser clairement Titre → Prix → WhatsApp.',
      gradingCriteria: ['Corrige couleurs, polices, photos et marges'],
    },
    quiz: [
      { id: 'mkt8-q1', question: 'Combien de polices maximum utiliser sur un même visuel ?', options: ['7 polices', '2 polices complémentaires maximum', '10 polices', 'Uniquement des symboles'], correctIndex: 1, explanation: 'Trop de polices nuisent immédiatement à la lisibilité.' },
      { id: 'mkt8-q2', question: 'Pourquoi laisser des marges autour du texte d’une affiche ?', options: ['Pour gaspiller de la place', 'Pour éviter les coupures à l’affichage et améliorer la lisibilité', 'Pour changer le prix', 'Sans raison'], correctIndex: 1, explanation: 'Les espaces vides dirigent le regard vers l’essentiel.' },
      { id: 'mkt8-q3', question: 'Quel format d’export garde les textes d’une affiche les plus nets ?', options: ['PNG haute qualité', 'Capture d’écran floue', 'GIF très compressé', 'TXT'], correctIndex: 0, explanation: 'Le PNG préserve la netteté des typographies et logos.' },
    ],
  },
  {
    id: 'mkt-ch9',
    number: 9,
    title: 'Preuve sociale, témoignages et gestion des avis négatifs',
    duration: '2h00',
    summary:
      'Collecter des témoignages clients authentiques, bâtir la confiance avant l’achat et répondre calmement à une critique publique pour renforcer son image.',
    objectives: [
      'Demander facilement un avis juste après une livraison réussie',
      'Réutiliser les captures de messages positifs (en floutant le numéro privé)',
      'Gérer un commentaire négatif avec la méthode R.E.S. (Reconnaître, Expliquer, Solutionner)',
    ],
    imageCaption: 'Comment la preuve sociale lève les freins d’achat sur Internet.',
    diagramType: 'mkt-metrics',
    diagramSpec: {
      layout: 'flow',
      heading: 'Transformer un avis négatif en preuve de sérieux',
      subtitle: 'Les futurs clients jugent surtout votre réaction face à un problème',
      nodes: [
        { label: 'Calme & écoute', detail: 'Ne jamais insulter ni supprimer impulsivement une critique légitime : répondre poliment et rapidement.', metric: 'Sang-froid', tone: 'blue' },
        { label: 'Reconnaître le ressenti', detail: '« Merci pour votre retour, je comprends votre frustration concernant ce retard de livraison. »', metric: 'Empathie', tone: 'amber' },
        { label: 'Basculer en privé', detail: 'Inviter le client sur WhatsApp pour régler concrètement le cas (remplacement, remise, explication).', metric: 'Solution', tone: 'orange' },
        { label: 'Capitaliser sur les bons avis', detail: 'Demander une photo ou note sur 5 à chaque client ravi pour enrichir vos preuves sociales.', metric: 'Confiance', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. Protéger la vie privée des clients',
        body: 'Avant de publier une capture d’écran WhatsApp de remerciement, demandez l’autorisation du client et masquez son numéro de téléphone ou nom complet.',
      },
      {
        title: '2. Ne jamais acheter de faux abonnés',
        body: 'Des milliers de faux abonnés détruisent l’algorithme et ne paient jamais vos factures. 500 vrais abonnés locaux engagés valent mieux que 50 000 robots.',
      },
    ],
    keyTakeaways: [
      'Répondre avec calme et professionnalisme aux avis négatifs rassure tous les lecteurs.',
      'Masquer les données privées sur les captures de témoignages.',
      'Privilégier une communauté réelle et locale aux faux abonnés.',
    ],
    exercise: {
      title: 'Rédiger un message pour récolter un témoignage',
      duration: '10 min',
      materials: ['Cahier'],
      steps: [
        'Rédigez une demande courte à envoyer 24 h après livraison.',
        'Précisez une question facile (ex. qualité du produit ou rapidité).',
        'Ajoutez l’autorisation de partager en anonymisant le numéro.',
      ],
      expectedResult: 'Message naturel qui génère des avis vérifiés chaque semaine.',
    },
    homework: {
      title: 'Répondre publiquement à une critique de délai',
      prompt: 'Un client commente sur Facebook : « Votre livraison a mis 2 heures de retard, je suis déçu ! ». Rédigez une réponse publique exemplaire.',
      deliverables: ['Réponse polie, responsable et orientée solution'],
      modelAnswer: '« Bonjour [Prénom], nous sommes sincèrement désolés pour ce retard inhabituel et comprenons votre déception. Nous vous avons contacté en message privé afin de vous présenter nos excuses et vous proposer un geste commercial sur votre prochaine commande. Merci de votre retour qui nous aide à améliorer notre ponctualité. »',
      gradingCriteria: ['S’excuse sans se justifier agressivement', 'Propose une résolution concrète en privé'],
    },
    quiz: [
      { id: 'mkt9-q1', question: 'Pourquoi éviter d’acheter 10 000 faux abonnés ?', options: ['C’est trop efficace', 'Cela ruine l’engagement réel et n’apporte aucune vente', 'Ça augmente la marge', 'Aucun inconvénient'], correctIndex: 1, explanation: 'Des comptes fictifs n’interagissent pas et n’achètent rien.' },
      { id: 'mkt9-q2', question: 'Que faire avant de publier la capture d’écran d’un témoignage WhatsApp ?', options: ['Afficher le numéro en grand', 'Demander l’accord du client et masquer ses coordonnées privées', 'Inventer le message', 'Aucun contrôle'], correctIndex: 1, explanation: 'Le respect de la vie privée renforce la confiance.' },
      { id: 'mkt9-q3', question: 'Quelle réaction face à une critique client publique légitime ?', options: ['Insulter le client', 'Répondre calmement, reconnaître le souci et proposer une solution en privé', 'Fermer la page', 'Ignorer 3 mois'], correctIndex: 1, explanation: 'Une réponse mature montre votre professionnalisme à toute l’audience.' },
    ],
  },
  {
    id: 'mkt-ch10',
    number: 10,
    title: 'Plan d’action marketing 30 jours et tableau de bord',
    duration: '2h15',
    summary:
      'Construire un calendrier simple sur 30 jours (éducation, preuve, vente), suivre ses 4 indicateurs clés et calculer le vrai retour sur investissement publicitaire.',
    objectives: [
      'Équilibrer ses publications (40 % conseil, 30 % preuve/coulisses, 30 % vente)',
      'Calculer son coût par message et son taux de conversion',
      'Couper rapidement les publicités qui ne rapportent pas et doubler celles qui vendent',
    ],
    imageCaption: 'Pilotage mensuel rentable de vos réseaux sociaux et campagnes.',
    diagramType: 'mkt-metrics',
    diagramSpec: {
      layout: 'grid',
      heading: 'Tableau de bord marketing hebdomadaire',
      subtitle: 'Suivez les chiffres qui rapportent vraiment de l’argent',
      nodes: [
        { label: 'Budget dépensé', detail: 'Somme exacte investie en publicité Meta/TikTok sur la semaine, en FCFA.', metric: 'Coût Pub', tone: 'zinc' },
        { label: 'Messages / Leads reçus', detail: 'Nombre de vraies discussions qualifiées reçues sur WhatsApp ou Messenger.', metric: 'Coût / msg', tone: 'blue' },
        { label: 'Ventes conclues', detail: 'Nombre de commandes payées issues des réseaux. C’est le vrai indicateur final (pas les likes !).', metric: 'Conversions', tone: 'orange' },
        { label: 'Rentabilité (ROAS)', detail: 'Chiffre d’affaires généré ÷ Budget pub. Au-dessus de 3×, votre campagne mérite d’être prolongée.', metric: 'CA / Budget', tone: 'emerald' },
      ],
    },
    sections: [
      {
        title: '1. La règle des 3 piliers de contenu',
        body: 'Si vous publiez uniquement « Achetez ici », vos abonnés se lassent. Alternez conseils utiles (40 %), preuves/coulisses (30 %) et offres commerciales claires (30 %).',
      },
      {
        title: '2. Les likes ne paient pas le loyer',
        body: 'Une publication avec 15 likes et 4 vrais clients WhatsApp vaut infiniment plus qu’une vidéo drôle à 5 000 likes et 0 vente.',
      },
    ],
    keyTakeaways: [
      'Piloter chaque semaine avec 4 chiffres simples : Budget, Messages, Ventes, CA.',
      'Publier avec régularité (3 à 4 fois/semaine) vaut mieux que 10 posts en 1 jour.',
      'Couper les pubs qui coûtent cher sans générer de vraies commandes.',
    ],
    exercise: {
      title: 'Calcul de rentabilité d’une campagne pub',
      duration: '15 min',
      materials: ['Calculatrice', 'Cahier'],
      scenario: 'Budget pub = 15 000 FCFA · 30 messages reçus · 5 ventes à 12 000 FCFA chacune.',
      steps: [
        'Calculez le coût par message reçu.',
        'Calculez le taux de conversion (ventes ÷ messages × 100).',
        'Calculez le chiffre d’affaires généré et le multiplicateur ROAS.',
      ],
      expectedResult: '500 FCFA/msg · 16,7 % conversion · 60 000 FCFA CA (ROAS = 4×).',
    },
    homework: {
      title: 'Bâtir son planning de la semaine 1',
      prompt: 'Planifiez 4 publications pour votre activité (lundi, mercredi, vendredi, dimanche) en indiquant à chaque fois le pilier (conseil, preuve, coulisses ou vente) et le format.',
      deliverables: ['4 idées planifiées avec format et objectif'],
      modelAnswer: 'Lundi (Conseil · Carrousel) : « 3 erreurs à éviter » · Mercredi (Coulisses · Reel 25 s) : préparation d’une commande réelle · Vendredi (Preuve · Photo avant/après + avis client) · Dimanche (Vente · Visuel clair avec prix et bouton WhatsApp).',
      gradingCriteria: ['Équilibre des 3 piliers', 'Formats variés et réalistes'],
    },
    quiz: [
      { id: 'mkt10-q1', question: 'Quel indicateur prouve le mieux la rentabilité d’une pub ?', options: ['Le nombre de likes', 'Les ventes encaissées et le chiffre d’affaires généré (ROAS)', 'Le nombre d’emojis', 'La durée du post'], correctIndex: 1, explanation: 'Seules les commandes payées valident réellement le retour sur investissement.' },
      { id: 'mkt10-q2', question: 'Quelle répartition de contenu évite de lasser les abonnés ?', options: ['100 % annonces de vente identiques', 'Alterner conseils utiles, preuves/coulisses et offres de vente', 'Ne jamais parler de son prix', 'Poster 1 fois par an'], correctIndex: 1, explanation: 'La valeur gratuite construit la confiance qui facilite la vente.' },
      { id: 'mkt10-q3', question: 'Si une pub de 10 000 FCFA génère 50 000 FCFA de ventes, que vaut le ROAS ?', options: ['0,5×', '5×', '50×', '1×'], correctIndex: 1, explanation: '50 000 ÷ 10 000 = 5 fois la mise publicitaire.' },
    ],
  },
];

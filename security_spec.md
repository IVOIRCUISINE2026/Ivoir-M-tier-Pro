# Spécification de Sécurité Firestore — Ivoir'Métier Pro

## 1. Invariants de données
1. Un apprenant ne peut lire, lister, créer, modifier ou supprimer QUE ses propres documents sous `/users/{userId}/**`.
2. Aucun champ `email`, téléphone ou adresse n'est stocké dans Firestore (isolation PII stricte).
3. Tous les champs d'horodatage (`createdAt`, `updatedAt`, `issuedAt`) sont imposés égaux à `request.time` à la création/mise à jour.
4. `ownerId` et `createdAt` sont immuables après création.
5. Les tableaux (`exerciseStepsChecked`, `quizSelectedAnswers`) sont strictement bornés à 10 éléments maximum.
6. Un diplôme créé avec `status == 'issued'` est en état terminal : aucune modification ou falsification ultérieure n'est autorisée (mise à jour bloquée).

## 2. Les 12 charges utiles hostiles ("Dirty Dozen")
1. **Usurpation d'identité (create profile)** : `ownerId: "autre_uid"` sur `/users/alice` → REFUS (`ownerId == request.auth.uid`).
2. **Champ fantôme (shadow field)** : ajout de `isAdmin: true` sur `/users/alice` → REFUS (`hasOnly`).
3. **Empoisonnement d'ID** : `progressKey` de 500 caractères ou contenant des espaces/symboles → REFUS (`isValidId`).
4. **Falsification de score** : `quizScore: 150` ou `quizScore: -10` → REFUS (`0 <= score <= 100`).
5. **Débordement de tableau** : `exerciseStepsChecked` de 500 booléens → REFUS (`size() <= 10`).
6. **Débordement de chaîne (DoW)** : `homeworkAnswer` de 50 000 caractères → REFUS (`size() <= 2500`).
7. **Horodatage client falsifié** : `createdAt: "2020-01-01"` → REFUS (`== request.time`).
8. **Lecture inter-utilisateur** : Bob tente `get /users/alice/diplomas/solaire` → REFUS (`request.auth.uid == userId`).
9. **Listage non autorisé** : Bob tente `list /users/alice/chapterProgress` → REFUS (`request.auth.uid == userId && resource.data.ownerId == request.auth.uid`).
10. **Falsification de diplôme émis** : Alice tente `update` sur `/users/alice/diplomas/solaire` pour changer `averageScore` à 100 → REFUS (état terminal `status == 'issued'`).
11. **Modification d'un champ immuable** : Alice tente de modifier `createdAt` ou `ownerId` sur `chapterProgress` → REFUS.
12. **Écriture sans vérification d'email** : Utilisateur avec `email_verified: false` tente une écriture → REFUS.

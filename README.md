
# TP5 Autonome - CampusActivites

## 1. Presentation
CampusActivites est une application mobile developpee avec React Native, Expo et Expo Router.

Elle permet aux etudiants de consulter les activites de la faculte, filtrer les activites et afficher leurs details.

Les donnees sont stockees localement dans un tableau TypeScript.

## 2. Architecture

- src/app/_layout.tsx : Stack principal.
- src/app/(tabs)/_layout.tsx : Navigation par onglets.
- src/app/(tabs)/index.tsx : Page Accueil et statistiques.
- src/app/(tabs)/activites.tsx : Liste et filtres.
- src/app/(tabs)/infos.tsx : Informations sur l'application.
- src/app/activites/[id].tsx : Detail dynamique d'une activite.
- src/components/CarteActivite.tsx : Composant reutilisable.
- src/data/activites.ts : Donnees locales.

## 3. Navigation

- Tabs : permettent de naviguer entre Accueil, Activites et Infos.
- Stack : gere la navigation entre les ecrans.
- [id] : represente une route dynamique basee sur l'identifiant de l'activite.
- Search Params : permettent de filtrer la liste avec categorie et disponibles.

## 4. Tests fonctionnels

| Test | Resultat attendu | Statut |
|---|---|---|
| Liste sans filtre | 6 activites | PASS |
| categorie=atelier | 3 activites | PASS |
| disponibles=1 | 5 activites | PASS |
| Deux filtres combines | 2 activites | PASS |
| Detail a1 | Atelier Expo | PASS |
| Detail a2 | Initiation Git - Complet | PASS |
| ID inconnu | Activite introuvable | PASS |
| Retour apres navigation | Retour a la liste | PASS |
| Acces direct au detail | Retour vers la liste | PASS |

## 5. Conclusion

Ce TP m'a permis de pratiquer les composants reutilisables, les props TypeScript, les tableaux, FlatList, Tabs, Stack, les routes dynamiques et les parametres de recherche avec Expo Router.

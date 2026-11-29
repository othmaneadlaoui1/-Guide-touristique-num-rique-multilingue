# Atlas Voyage Magique

## Guide touristique intelligent en ligne

Atlas Voyage Magique est une application web de tourisme qui aide les visiteurs à découvrir les villes, les circuits touristiques, les guides et les activités. Elle permet de consulter des informations détaillées, de rechercher des tours, de réserver une prestation et de gérer les réservations depuis un espace client.

Le projet prévoit également un espace d'administration pour gérer les villes, les tours, les guides, les comptes et les avis. L'application est conçue pour les appareils mobiles et les ordinateurs.

## Objectifs

- Faciliter la découverte des destinations et des circuits touristiques.
- Permettre la recherche multicritère de tours selon les critères retenus par l'équipe.
- Présenter les détails des tours et les profils des guides, notamment leurs langues et spécialités.
- Permettre aux utilisateurs inscrits de réserver ou d'annuler un tour et de laisser un avis.
- Donner aux administrateurs les outils nécessaires pour gérer le contenu et les comptes.
- Concevoir une application responsive, sécurisée et évolutive.

## Fonctionnalités

### Visiteur

- Consulter la page d'accueil, les villes, les activités et les tours.
- Rechercher des tours et consulter leurs détails.
- Découvrir les guides et leurs profils.
- Créer un compte ou se connecter pour accéder aux fonctions réservées aux utilisateurs.

### Utilisateur inscrit

- Réserver un tour et consulter ses réservations.
- Annuler une réservation selon les règles définies par l'application.
- Laisser un avis après une activité.
- Gérer son profil et, selon le périmètre retenu, ses favoris ou itinéraires personnalisés.

### Administrateur

- Ajouter, modifier et supprimer des villes, des tours et des guides.
- Gérer les comptes utilisateurs.
- Examiner, approuver ou supprimer les avis.
- Consulter les réservations et les données disponibles dans le tableau de bord.

Le périmètre définitif des fonctionnalités doit rester conforme aux besoins validés avec le professeur.

## Technologies du projet

- **HTML** : structure des pages.
- **CSS** : mise en page et adaptation aux téléphones et ordinateurs.
- **JavaScript** : interactions côté navigateur.
- **PHP natif** : traitement côté serveur et génération des pages, sans framework.
- **MySQL** : base de données envisagée pour les comptes, guides, tours, réservations et avis; à confirmer avec l'équipe.
- **Git et GitHub** : gestion du code source et collaboration.

## Pages principales

| Espace | Pages ou sections |
| --- | --- |
| Public | Accueil, villes, détail d'une ville, guides, tours, détail d'un tour |
| Client | Inscription, connexion, réservation, réservations du client, avis |
| Administration | Tableau de bord, gestion des villes, tours, guides, comptes et avis |

## Répartition suggérée pour quatre membres

La répartition ci-dessous est une base de discussion. Les noms et les responsabilités finales sont à noter dans les issues GitHub.

| Responsable | Lot de pages ou domaine |
| --- | --- |
| Membre A | Accueil, villes et navigation publique |
| Membre B | Recherche de tours, liste et détails des tours |
| Membre C | Guides, profils et réservation d'un guide ou d'un tour |
| Membre D | Authentification, espace client et interfaces d'administration |

Le chef de projet coordonne le backlog, les priorités, les revues de code et l'intégration. Il ou elle peut également prendre en charge une page selon la répartition convenue. Avant de répartir les pages, l'équipe doit s'accorder sur le menu, l'en-tête, le pied de page, les fichiers PHP partagés, la connexion à la base de données et les règles de validation.

## Diagrammes du rapport

Les diagrammes extraits du rapport sont conservés dans `docs/diagrams/` :

### Diagramme de cas d'utilisation

Il présente les actions des visiteurs, des utilisateurs inscrits et des administrateurs.

![Diagramme de cas d'utilisation](docs/diagrams/cas-utilisation.png)

### Diagramme de classes

Il montre les principales entités du domaine et leurs relations : guide, tour, groupe, client, réservation, avis et connexion.

![Diagramme de classes](docs/diagrams/classes.png)

### Diagramme de séquence de réservation

Il illustre le parcours de connexion, de recherche des tours, de réservation et de confirmation.

![Diagramme de séquence de réservation](docs/diagrams/sequence-reservation.png)

### Diagramme d'états d'une réservation

Il présente les transitions entre les états disponibles, réservée, confirmée, annulée et terminée.

![Diagramme d'états d'une réservation](docs/diagrams/etats-reservation.png)

### Diagramme de Gantt du rapport

Le Gantt reprend le calendrier du rapport de référence, du 1er mars au 10 juin 2025. Il s'agit du planning initial du rapport, qui mentionne une autre stack technique. Il est inclus comme diagramme de référence, pas comme choix technique du projet actuel; mettez-le à jour pour refléter les dates et les responsabilités de l'équipe.

![Diagramme de Gantt](docs/diagrams/diagramme-gantt.png)

Les images ont été extraites des pages du rapport afin de pouvoir être affichées directement dans le README. Si les diagrammes sont mis à jour, remplacer les images correspondantes dans `docs/diagrams/`.

## Organisation du travail

L'équipe peut utiliser un workflow Agile léger avec un tableau Kanban. GitHub Issues sert à décrire et attribuer les tâches; GitHub Projects permet de suivre leur avancement. Jira reste optionnel si GitHub Projects suffit et si le professeur ne l'impose pas. Garder un seul outil de suivi évite de dupliquer les informations.

1. **Cadrage** : confirmer avec le professeur les fonctionnalités, les langues, la stack et les livrables.
2. **Backlog** : créer une issue par tâche, avec un responsable, une priorité et des critères d'acceptation.
3. **Planification** : sélectionner les issues prioritaires pour un sprint court.
4. **Développement** : créer une branche par issue, par exemple `feature/12-recherche-tours`.
5. **Revue** : ouvrir une Pull Request reliée à l'issue et demander une relecture à un autre membre.
6. **Intégration** : fusionner les Pull Requests après revue et vérifier le parcours complet entre frontend, API et base de données.
7. **Démonstration** : présenter l'avancement au professeur, noter les retours et les convertir en nouvelles issues.

### Exemple d'issue

```text
Titre : [Tours] Afficher la liste des tours

Description :
Afficher les tours disponibles sous forme de cartes comprenant une image,
un titre, une ville, un prix et un lien vers le détail.

Critères d'acceptation :
- Les informations affichées correspondent aux données chargées par PHP.
- Un état de chargement et un message en cas d'erreur sont prévus.
- La mise en page reste utilisable sur mobile et ordinateur.
- Le lien ouvre le détail du tour correspondant.
```

Labels suggérées : `frontend`, `backend`, `api`, `database`, `page`, `feature`, `bug`, `documentation`, `priority-high` et `good first issue`.

## Installation et lancement

Les commandes exactes dépendent de l'organisation des fichiers PHP et de la configuration de la base de données. Si le point d'entrée `index.php` se trouve à la racine et que PHP est installé, lancer le serveur local avec :

```bash
php -S localhost:8000
```

Ouvrir ensuite `http://localhost:8000` dans un navigateur. Si MySQL est utilisé, compléter les étapes de création de la base et de configuration de la connexion selon les fichiers réellement présents dans le dépôt. Ne jamais publier de mots de passe ni de secrets dans GitHub.

## Licence

La licence du projet reste à définir avec l'équipe et le professeur.

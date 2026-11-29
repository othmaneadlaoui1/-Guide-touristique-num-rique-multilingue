# Guide touristique numérique multilingue

## Présentation

Le **Guide touristique numérique multilingue** est un projet de développement web qui a pour objectif d'aider les visiteurs à découvrir le patrimoine, les lieux d'intérêt, les activités et les services touristiques d'une ville marocaine.

Le site est conçu pour présenter ces informations dans plusieurs langues et offrir une navigation simple, claire et adaptée aux téléphones comme aux ordinateurs. Le projet est réalisé par une équipe de quatre étudiants, avec le professeur comme interlocuteur et visiteur lors des présentations.

## Objectifs

- Centraliser des informations touristiques utiles et faciles à consulter.
- Présenter les destinations et les lieux d'intérêt de manière structurée.
- Faciliter la découverte des activités et des informations pratiques.
- Proposer une interface multilingue et responsive.
- Appliquer les bonnes pratiques de travail collaboratif avec Git et GitHub.

## Technologies

- **HTML** pour la structure des pages.
- **CSS** pour la mise en page et le responsive design.
- **JavaScript** pour les interactions côté navigateur.
- **PHP** pour le traitement côté serveur et l'intégration des pages.

Le projet utilise PHP et JavaScript sans framework. Les bibliothèques ou services externes éventuels devront être validés par l'équipe et documentés ici.

## Fonctionnalités prévues

Le périmètre final est à valider avec le professeur. Les fonctionnalités envisagées sont :

- Une page d'accueil présentant le guide et les destinations à découvrir.
- Une page répertoriant les destinations ou lieux touristiques.
- Des pages de détail pour présenter chaque lieu et ses informations.
- Une section consacrée aux activités et aux informations pratiques.
- Une navigation multilingue.
- Une interface responsive.
- Des fonctions de recherche ou de filtrage si elles sont retenues dans le cahier des charges.

## Pages et répartition du travail

La répartition ci-dessous est une proposition de départ. Les responsables seront indiqués dans les issues GitHub.

| Page ou domaine | Contenu principal | Responsable proposé |
| --- | --- | --- |
| Accueil | Présentation du guide, accès aux sections et destinations mises en avant | Membre A |
| Destinations | Liste des destinations et, si prévue, recherche ou filtres | Membre B |
| Détail d'une destination | Description, lieux d'intérêt, images et informations associées | Membre C |
| Activités et informations pratiques | Activités, conseils et informations utiles au visiteur | Membre D |

Le chef de projet coordonne le backlog, les priorités, les échéances et l'intégration. Il ou elle peut également prendre en charge une page selon la répartition convenue. Avant de travailler en parallèle, l'équipe doit définir les éléments partagés : en-tête, pied de page, navigation, conventions de nommage et méthode de gestion des traductions.

## Gestion des langues

Les langues prises en charge seront définies avec le professeur. Toutes les parties de l'interface doivent suivre la même méthode de traduction : navigation, boutons, messages et contenu des pages. La structure des traductions et le comportement du changement de langue devront être précisés dans une issue dédiée avant leur implémentation.

## Diagrammes et documentation visuelle

Créer le dossier suivant à la racine du dépôt pour regrouper les diagrammes :

```text
docs/
└── diagrams/
    ├── cas-utilisation.png
    ├── architecture.png
    ├── navigation.png
    └── donnees.png
```

Ajouter uniquement les diagrammes utiles au projet :

- **Cas d'utilisation** : acteurs et principales actions possibles.
- **Architecture** : organisation générale des pages et des composants PHP.
- **Navigation** : liens entre les pages et parcours du visiteur.
- **Données** : modèle des données, uniquement si le projet utilise une base de données.

Les fichiers peuvent être au format PNG, SVG ou PDF. Une fois les images ajoutées, les afficher directement dans ce README avec des chemins relatifs, par exemple :

```markdown
![Diagramme des cas d'utilisation](docs/diagrams/cas-utilisation.png)
```

Placer les fichiers dans `docs/diagrams/`, puis adapter les noms dans les liens Markdown aux noms réels des diagrammes.

## Organisation du travail

L'équipe utilise un workflow Agile léger avec un tableau Kanban. GitHub Issues sert à décrire et attribuer les tâches, et GitHub Projects permet de suivre leur avancement. Jira n'est pas nécessaire si GitHub Projects répond aux besoins de l'équipe ou si le professeur ne l'impose pas ; il est préférable de garder le suivi dans un seul outil.

1. **Cadrage** : confirmer avec le professeur les pages, les langues et les fonctionnalités attendues.
2. **Backlog** : créer une issue par tâche claire, avec un responsable, une priorité et des critères d'acceptation.
3. **Planification** : sélectionner un petit ensemble d'issues pour un sprint d'une semaine, ou selon le calendrier de l'équipe.
4. **Développement** : créer une branche par tâche et relier son nom à l'issue, par exemple `feature/12-destinations`.
5. **Revue** : ouvrir une Pull Request liée à l'issue et demander une relecture à un autre membre.
6. **Intégration** : fusionner les Pull Requests après revue et vérifier que les pages s'intègrent correctement.
7. **Démonstration** : présenter l'avancement au professeur, recueillir ses retours et créer les issues de suivi.

### Exemple d'issue

```text
Titre : [Destinations] Afficher la liste des destinations

Description :
Présenter les destinations sous forme de cartes contenant une image,
un nom et une courte description.

Critères d'acceptation :
- Chaque destination possède une carte lisible.
- Les textes sont disponibles dans les langues retenues.
- La mise en page reste utilisable sur mobile et ordinateur.
- Le lien vers une page de détail fonctionne si cette page fait partie du périmètre.
```

Labels suggérés : `page`, `feature`, `design`, `content`, `bug`, `documentation`, `priority-high` et `good first issue`.

## Installation et lancement

Le dépôt doit contenir le point d'entrée PHP et les éventuels fichiers de configuration nécessaires. Depuis la racine du projet, si `index.php` se trouve à cet emplacement et si PHP est installé, le serveur de développement PHP peut être lancé avec :

```bash
php -S localhost:8000
```

Ouvrir ensuite `http://localhost:8000` dans un navigateur. Si le point d'entrée ou la configuration du projet diffère, adapter la commande aux fichiers réellement présents dans le dépôt.

## Licence

La licence du projet reste à déterminer avec l'équipe et le professeur.

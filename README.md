# Welcome to your  project

## Project info

## How can I edit this code?

There are several ways of editing your application.



**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS


## Lancer le projet avec Docker

Le projet se compose de 3 conteneurs : le frontend (React servi par nginx), le backend (PHP/Apache) et la base de données (MySQL 8). Docker Compose les construit et les relie.

### Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et **démarré** (attendre que l'indicateur soit vert)
- Git

Vérifier l'installation :

```
docker -v
docker compose version
```

### Démarrage

```
# Step 1: Cloner le dépôt et aller dans le dossier du projet.
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# Step 2: Construire et lancer les 3 conteneurs.
docker compose up -d --build

# Step 3: Vérifier que les 3 services tournent (db doit être "healthy").
docker compose ps
```

Ensuite, ouvrir http://localhost:8080.

Le premier lancement télécharge les images Docker et peut prendre plusieurs minutes. Les lancements suivants prennent quelques secondes. Au premier démarrage, MySQL importe automatiquement `backend/database.sql` puis `backend/catalogue.sql`.

### Ports utilisés

| Port | Service |
|------|---------|
| 8080 | Site web (frontend) |
| 8081 | API backend directe (pour les tests) |
| 3307 | MySQL (pour DBeaver ou Workbench) |

### Configuration facultative (.env)

Le projet démarre sans configuration. Si un port est déjà utilisé sur votre machine, ou pour changer les mots de passe de la base :

```
# Windows
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

Modifier ensuite les valeurs dans `.env`, puis relancer avec `docker compose up -d`. Le fichier `.env` reste sur votre machine et ne doit jamais être envoyé sur GitHub.

### Commandes utiles

| Action | Commande |
|--------|----------|
| Arrêter en gardant les conteneurs | `docker compose stop` |
| Redémarrer après un `stop` | `docker compose start` |
| Arrêter et supprimer les conteneurs (données gardées) | `docker compose down` |
| Relancer après un `down` | `docker compose up -d` |
| Reconstruire après un changement de code | `docker compose up -d --build` |
| Voir les logs d'un service | `docker compose logs -f backend` |
| Effacer aussi la base (comptes et réservations) | `docker compose down -v` |

### Tester que tout fonctionne

```
curl "http://localhost:8081/index.php?r=list&t=villes"
curl "http://localhost:8080/api/index.php?r=list&t=villes"
```

Les deux commandes doivent renvoyer le même JSON (Marrakech, Chefchaouen, etc.). Sous PowerShell, écrire `curl.exe` au lieu de `curl`.

### Problèmes fréquents

| Problème | Solution |
|----------|----------|
| `port is already allocated` | Changer le port dans `.env`, puis `docker compose up -d` |
| Les données ne se chargent pas | `docker compose logs backend` et `docker compose logs db` |
| Repartir avec une base neuve | `docker compose down -v` puis `docker compose up -d` |
| Docker ne répond pas | Vérifier que Docker Desktop est démarré |

Ne pas lancer Docker et `npm run dev` en même temps : ils utilisent le même port 8080.




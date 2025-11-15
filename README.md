# Fitness Tracker

Application web full-stack moderne pour suivre vos entraînements de musculation, gérer vos exercices et visualiser votre progression.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Lancement](#-lancement)
- [Tests](#-tests)
- [Structure du projet](#-structure-du-projet)
- [API Endpoints](#-api-endpoints)
- [Captures d'écran](#-captures-décran)
- [Améliorations futures](#-améliorations-futures)
- [Contributeur](#-contributeur)

## Fonctionnalités

### Gestion des Exercices
-  Créer de nouveaux exercices avec nom, groupe musculaire et description
-  Visualiser tous les exercices sous forme de cartes
-  Modifier les détails d'un exercice
-  Supprimer un exercice
-  Organisation par groupes musculaires

### Gestion des Séances
-  Créer des séances d'entraînement complètes
-  Ajouter plusieurs exercices par séance
-  Enregistrer plusieurs séries par exercice (répétitions + poids)
-  Modifier les séances existantes
-  Supprimer des séances
-  Visualiser l'historique complet des entraînements

### Interface Utilisateur
-  Design moderne et épuré avec Tailwind CSS
-  100% responsive (mobile, tablette, desktop)
-  Menu burger sur mobile
-  Icônes FontAwesome professionnelles
-  Modals interactifs pour les modifications
-  Navigation fluide avec React Router

## Technologies

### Backend
- **Node.js** - Environnement d'exécution JavaScript
- **Express** - Framework web minimaliste
- **TypeScript** - Typage statique pour JavaScript
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **Jest** - Framework de tests
- **Supertest** - Tests d'API HTTP
- **CORS** - Gestion des requêtes cross-origin
- **Dotenv** - Gestion des variables d'environnement

### Frontend
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **React Router** - Navigation côté client
- **Tailwind CSS** - Framework CSS utility-first
- **FontAwesome** - Bibliothèque d'icônes
- **Axios** - Client HTTP

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (v18 ou supérieur)
- **npm** (v9 ou supérieur)
- **MongoDB Atlas** (compte gratuit) ou MongoDB local

## Installation

### 1. Cloner le repository

```bash
git clone https://github.com/votre-username/fitness-tracker.git
cd fitness-tracker
```

### 2. Installation Backend

```bash
cd backend
npm install
```

### 3. Installation Frontend

```bash
cd ../frontend
npm install
```

## Configuration

### Backend (.env)

Créez un fichier `.env` dans le dossier `backend/` :

```env
PORT=5000
MONGODB_URI=mongodb+srv://votre_user:votre_password@cluster.xxxxx.mongodb.net/fitness-tracker?retryWrites=true&w=majority
```

**Note :** Remplacez l'URI MongoDB par votre propre connexion MongoDB Atlas.

### Frontend

Aucune configuration nécessaire pour le frontend en développement.

## Lancement

### Développement

**Terminal 1 - Backend :**
```bash
cd backend
npm run dev
```
Le serveur démarre sur `http://localhost:5000`

**Terminal 2 - Frontend :**
```bash
cd frontend
npm run dev
```
L'application démarre sur `http://localhost:5173`

### Production

**Build Frontend :**
```bash
cd frontend
npm run build
```

**Build Backend :**
```bash
cd backend
npm run build
npm start
```

## Tests

Le projet inclut 11 tests automatisés pour le backend.

```bash
cd backend
npm test
```

**Tests inclus :**
-  CRUD complet pour Exercices (6 tests)
-  CRUD complet pour Séances (5 tests)
-  Gestion d'erreurs (404, validation)

**Couverture :** 100% des endpoints testés

##  Structure du projet

```
fitness-tracker/
├── backend/
│   ├── src/
│   │   ├── __tests__/
│   │   │   ├── exercise.test.ts
│   │   │   └── session.test.ts
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── controllers/
│   │   │   ├── exerciseController.ts
│   │   │   └── sessionController.ts
│   │   ├── models/
│   │   │   ├── Exercise.ts
│   │   │   └── Session.ts
│   │   ├── routes/
│   │   │   ├── exerciseRoutes.ts
│   │   │   └── sessionRoutes.ts
│   │   ├── app.ts
│   │   └── index.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ExerciseEditModal.tsx
    │   │   ├── ExerciseForm.tsx
    │   │   ├── Layout.tsx
    │   │   ├── Navigation.tsx
    │   │   ├── SessionEditModal.tsx
    │   │   └── SessionForm.tsx
    │   ├── pages/
    │   │   ├── ExerciseList.tsx
    │   │   ├── Home.tsx
    │   │   └── SessionList.tsx
    │   ├── services/
    │   │   ├── api.ts
    │   │   ├── exerciseService.ts
    │   │   └── sessionService.ts
    │   ├── types/
    │   │   └── index.ts
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts
```

##  API Endpoints

### Exercices

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/exercises` | Récupérer tous les exercices |
| GET | `/api/exercises/:id` | Récupérer un exercice par ID |
| POST | `/api/exercises` | Créer un nouvel exercice |
| PUT | `/api/exercises/:id` | Modifier un exercice |
| DELETE | `/api/exercises/:id` | Supprimer un exercice |

### Séances

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/sessions` | Récupérer toutes les séances |
| GET | `/api/sessions/:id` | Récupérer une séance par ID |
| POST | `/api/sessions` | Créer une nouvelle séance |
| PUT | `/api/sessions/:id` | Modifier une séance |
| DELETE | `/api/sessions/:id` | Supprimer une séance |

### Exemples de requêtes

**Créer un exercice :**
```json
POST /api/exercises
{
  "nom": "Développé couché",
  "groupeMusculaire": "Pectoraux",
  "description": "Exercice de base pour les pectoraux"
}
```

**Créer une séance :**
```json
POST /api/sessions
{
  "nom": "Séance Push",
  "description": "Entraînement poitrine et triceps",
  "date": "2024-11-05",
  "exercices": [
    {
      "exerciceId": "507f1f77bcf86cd799439011",
      "series": [
        { "reps": 10, "poids": 60 },
        { "reps": 8, "poids": 65 },
        { "reps": 6, "poids": 70 }
      ]
    }
  ]
}
```

##  Captures d'écran

### Page d'accueil
Interface moderne avec navigation intuitive et présentation des fonctionnalités principales.

### Gestion des exercices
- Liste en grille responsive
- Formulaire de création
- Modal de modification

### Gestion des séances
- Historique détaillé des séances
- Formulaire dynamique avec sélection d'exercices
- Ajout de séries (reps + poids)

### Responsive Design
- Navigation avec menu burger sur mobile
- Grilles adaptatives
- Modals optimisés pour petits écrans


# 🌿 FloraDesk

**FloraDesk** est une application web de gestion d'inventaire destinée aux pépinières. Elle permet de gérer les plantes, suivre les stocks, consulter les indicateurs clés et accéder aux informations météorologiques pour faciliter l'entretien des plantes.

## 🎯 Objectifs du projet

- Simplifier la gestion d'un inventaire de plantes.
- Faciliter le suivi des quantités et des prix.
- Identifier rapidement les plantes en stock critique.
- Centraliser les informations dans un tableau de bord.
- Fournir des informations météorologiques utiles à l'entretien des plantes.

## ✨ Fonctionnalités

### 🌱 Gestion de l'inventaire (CRUD)
- Afficher la liste des plantes.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Afficher les informations détaillées de chaque plante.

### 📊 Tableau de bord
- Afficher le nombre total de références.
- Calculer la quantité totale des plantes en stock.
- Calculer la valeur financière totale de l'inventaire.
- Signaler les plantes dont la quantité est inférieure ou égale à 5.

### 🔍 Recherche, filtrage et tri
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes par ordre alphabétique.
- Trier les plantes selon leur prix ou leur quantité.

### 🌤️ Widget météo
- Rechercher une ville.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Afficher les précipitations.
- Fournir des conseils d'entretien selon les conditions météorologiques.
- Gérer les états de chargement et les erreurs.

### 📱 Interface responsive
- Interface adaptée aux ordinateurs.
- Adaptation aux tablettes et smartphones.
- Navigation simple et intuitive.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| Tailwind CSS | Design et mise en page responsive |
| JavaScript (Vanilla JS) | Logique et interactions |
| Fetch API | Récupération des données |
| JSON | Données initiales des plantes |
| LocalStorage | Sauvegarde des données côté navigateur |
| Open-Meteo API | Informations météorologiques |
| Git & GitHub | Gestion de versions et collaboration |

## 📸 Captures d'écran

Les captures d'écran suivantes présentent les principales interfaces de FloraDesk.

### Dashboard

![Dashboard](<screnshot/dashboard.png>)
### Gestion de l'inventaire

![Meteo](<Screenshot 2026-11-30 170325.png>)

### Formulaire d'ajout et de modification

![Formulaire](<screnshot/Meteo.png>)

> Remplacer les images d'exemple par les captures d'écran réelles de l'application.

## 📁 Structure du projet

```text
FloraDesk/
│
├── index.html
│
├── data/
│   └── plants.json
│
├── js/
│   ├── main.js
│   ├── api.js
│   ├── ui.js
│   └── storage.js
│
├── src/
│   └── input.css
│
├── dist/
│   └── output.css
│
├── screenshots/
│   ├── dashboard.png
│   ├── inventory.png
│   └── plant-form.png
│
├── .gitignore
└── README.md
```

## 🚀 Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/)
- Visual Studio Code
- Extension Live Server

### 1. Cloner le dépôt

```bash
git clone <https://github.com/youssef-boukacha/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole >
```

### 2. Accéder au dossier du projet

```bash
cd FloraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Compiler Tailwind CSS

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

Laisser ce terminal ouvert pendant le développement.

### 5. Lancer l'application

Ouvrir le fichier `index.html` avec l'extension **Live Server** dans Visual Studio Code.

## 🌐 API météo

FloraDesk utilise l'API publique [Open-Meteo](https://open-meteo.com/) pour récupérer les données météorologiques.

- Aucune clé API n'est nécessaire.
- Les données sont récupérées à partir des coordonnées géographiques de la ville sélectionnée.

## 💾 Gestion des données

- Le fichier `plants.json` contient les données initiales des plantes.
- La Fetch API permet de récupérer ces données.
- JavaScript permet de gérer les opérations CRUD.
- LocalStorage permet de conserver les modifications dans le navigateur.

## 📋 Gestion du projet

Le suivi des tâches et des User Stories est réalisé avec **GitHub Projects**.

Les tâches sont organisées selon leur état d'avancement :

- Todo
- In Progress
- Done

**Lien du tableau de bord :** [GitHub Projects](<https://github.com/youssef-boukacha/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole/projects>)

## 👨‍💻 Auteur

**Youssef Boukcha**

Projet réalisé dans le cadre d'un brief de développement web.
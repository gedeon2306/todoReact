# TodoReact - Application de Gestion de Tâches

Une application de gestion de tâches moderne et responsive construite avec **React**, **TypeScript** et **Vite**, utilisant **Tailwind CSS** et **DaisyUI** pour le design.

## 🎯 Fonctionnalités Principales

### ✅ Création de Tâches
- Ajout rapide de nouvelles tâches via un formulaire simple
- Le texte saisi ne doit pas être vide (validation automatique)
- Les tâches sont réinitialisées après chaque ajout
- Support des trois niveaux de priorité : **Urgente**, **Moyenne**, **Basse**

### 📌 Système de Priorités
Chaque tâche peut être assignée à une priorité indiquée par un badge coloré :
- 🔴 **Urgente** (badge rouge)
- 🟠 **Moyenne** (badge orange)
- 🟢 **Basse** (badge vert)

### 🔍 Filtrage Intelligent
Quatre boutons de filtre pour organiser les tâches :
- **Tous** - affiche toutes les tâches
- **Urgente** - affiche uniquement les tâches urgentes
- **Moyenne** - affiche uniquement les tâches moyennes
- **Basse** - affiche uniquement les tâches basses

Chaque filtre affiche le nombre de tâches correspondantes entre parenthèses.

### ☑️ Sélection en Masse
- Cochage individuel de chaque tâche via des checkboxes
- Bouton "Finir la sélection" pour supprimer toutes les tâches sélectionnées en une seule action
- Le bouton affiche le nombre de tâches sélectionnées
- Désactivé automatiquement si aucune tâche n'est sélectionnée

### 🗑️ Suppression de Tâches
- Bouton individuel sur chaque tâche pour la supprimer immédiatement
- Icône poubelle intuitif avec icône de lucide-react

### 💾 Persistance des Données
- **LocalStorage** : toutes les tâches sont automatiquement sauvegardées dans le navigateur
- Les tâches restent en place même après fermeture et réouverture de l'application
- Les données occupent peu d'espace et sont facilement accessibles

### 🌙 Changement de Thème (Mode Clair/Sombre)
- Bouton dans la barre de navigation pour basculer entre deux themes :
  - Mode clair ☀️
  - Mode sombre (Synthwave) 🌙
- Le thème choisi est sauvegardé dans localStorage et persiste au rechargement
- Icônes interactives qui changent selon le mode actif

### 📱 Design Responsive
L'application s'adapte parfaitement à tous les appareils :
- **Mobile** (< 640px) : mise en page verticale optimisée
- **Tablette** (640px - 768px) : disposition intermédiaire
- **Desktop** (768px+) : disposition complète avec barre latérale

Tous les éléments sont adaptatifs :
- Champs de saisie redimensionnés automatiquement
- Boutons avec tailles adaptées
- Textes légibles sur tous les écrans
- Espacements optimisés pour chaque taille d'écran

### 🎨 Interface Utilisateur
- Design moderne et épuré avec **DaisyUI**
- Palette de couleurs cohérente
- Icônes claires avec **lucide-react**
- Message "Aucune tâche enregistrée" avec illustration quand la liste est vide
- Feedback visuel sur les sélections et filtres

---

## 🛠️ Technologies Utilisées

| Technologie | Description |
|---|---|
| **React 19.2** | Librairie JavaScript pour l'interface utilisateur |
| **TypeScript** | Typage statique pour une meilleure robustesse |
| **Vite** | Bundler ultra-rapide pour le développement |
| **Tailwind CSS 4** | Framework CSS utilitaire sans dépendances |
| **DaisyUI 5** | Composants UI pré-stylisés basés sur Tailwind |
| **lucide-react** | Icônes SVG modernes et stylisées |

---

## 📦 Installation

### Prérequis
- Node.js (version 18+)
- npm ou yarn

### Étapes d'installation

```bash
# 1. Cloner le projet
git clone https://github.com/gedeon2306/todoReact.git
cd todoReact

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev

# 4. Ouvrir dans le navigateur
# L'app sera accessible à http://localhost:5173
```

---

## 🚀 Scripts Disponibles

```bash
# Démarrer le serveur de développement avec Hot Module Replacement
npm run dev

# Compiler TypeScript et construire pour la production
npm run build

# Prévisualiser la version build
npm run preview

# Lancer les vérifications ESLint
npm lint
```

---

## 📁 Structure du Projet

```
todoReact/
├── src/
│   ├── Components/
│   │   ├── NavBar.tsx          # Barre de navigation avec changement de thème
│   │   └── TodoItem.tsx        # Composant pour afficher une tâche
│   ├── App.tsx                 # Composant principal avec gestion d'état
│   ├── main.tsx                # Point d'entrée React
│   └── index.css               # Configuration Tailwind et DaisyUI
├── public/                     # Fichiers statiques
├── index.html                  # Page HTML principale
├── package.json                # Dépendances du projet
├── vite.config.ts              # Configuration Vite
├── tsconfig.json               # Configuration TypeScript
└── README.md                   # Documentation (ce fichier)
```

---

## 🎯 Utilisation

### Ajouter une Tâche
1. Entrez le texte de la tâche dans le champ "Ajouter une tache..."
2. Sélectionnez la priorité dans le menu déroulant (Urgente, Moyenne, Basse)
3. Cliquez sur le bouton "Ajouter"
4. La tâche apparaît en haut de la liste

### Filtrer les Tâches
- Cliquez sur un des boutons de filtre (Tous, Urgente, Moyenne, Basse)
- Seules les tâches correspondantes s'affichent
- Le compteur à côté de chaque filtre montre le nombre de tâches pour cette catégorie

### Supprimer une Tâche
- **Suppression immédiate** : cliquez sur le bouton poubelle de la tâche
- **Suppression en masse** : cochez les cases des tâches à supprimer, puis cliquez sur "Finir la sélection"

### Changer le Thème
- Cliquez sur l'icône soleil/lune dans la barre de navigation
- L'interface basculera entre le mode clair et le mode sombre
- Votre choix est mémorisé

---

## 💡 Fonctionnement Technique

### Gestion d'État
- Utilise React Hooks (`useState`, `useEffect`)
- État centralisé : liste des tâches, filtre actif, sélections
- Chaque changement met à jour automatiquement le localStorage

### Persistance
```typescript
// Sauvegarde automatique à chaque modification de todos
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos))
}, [todos])
```

### Types TypeScript
L'application est entièrement typée :
- `Priority` : union type pour les trois niveaux de priorité
- `Todo` : interface pour la structure d'une tâche
- `Props` : types pour les props des composants

---

## 🎨 Personnalisation

### Modifier les Thèmes
Les thèmes sont définis dans [index.html](index.html) avec l'attribut `data-theme`. DaisyUI propose nativement plusieurs thèmes : `synthwave`, `dark`, `light`, etc.

### Ajouter de Nouvelles Priorités
1. Modifiez le type `Priority` dans [App.tsx](src/App.tsx)
2. Ajoutez une nouvelle `<option>` dans le select
3. Ajoutez la couleur du badge correspondante dans [TodoItem.tsx](src/Components/TodoItem.tsx)

### Modifier les Couleurs
Utilisez les classes Tailwind CSS pour personnaliser :
- Badges : modifiez les classes `badge-error`, `badge-warning`, `badge-success`
- Boutons : changez les classes `btn-primary`, `btn-neutral`, etc.

---

## 📊 Performance

- ⚡ Chargement ultra-rapide grâce à Vite
- 📉 Petite taille de bundle (< 200KB compressé)
- 🔄 Hot Module Replacement pour le développement sans rechargement
- 💾 Pas de serveur backend nécessaire - tout fonctionne localement

---

## 🐛 Dépannage

**Les tâches ne sont pas sauvegardées :**
- Vérifiez que votre navigateur autorise le localStorage
- Vérifiez la console du navigateur pour les erreurs

**Le changement de thème ne persiste pas :**
- Assurez-vous que localStorage est activé
- Videz le cache du navigateur et rechargez

**L'application n'est pas responsive :**
- Utilisez les breakpoints media de votre navigateur (F12)
- Redimensionnez la fenêtre pour tester sur mobile

---

## 📄 Licence

Ce projet est libre d'utilisation. Contribuez ou modifiez-le comme bon vous semble !

---

## 👨‍💻 Auteur

Créé avec ❤️ en React & TypeScript

**Dernière mise à jour** : 17 février 2026

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

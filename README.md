# 🎮 Labyrinthe du Tank

> Projet Final - Introduction à la programmation Web client (IFM25909) - A2025

## 📖 Description

**Labyrinthe du Tank** est un jeu d'arcade développé en JavaScript vanilla qui se joue directement dans le navigateur web. Le joueur contrôle un tank dans un labyrinthe généré aléatoirement et doit collecter un maximum de trésors avant d'épuiser son essence.

![Aperçu du jeu](assets/images/preview.png)

## 🎯 Objectif du Jeu

- **Collecter tous les trésors** (💎) dispersés dans le labyrinthe
- **Maximiser votre score** en évitant les déplacements inutiles
- **Gérer votre essence** efficacement pour ne pas tomber en panne
- **Détruire les blocs** qui bloquent votre chemin

## 🕹️ Contrôles

### Clavier
| Touche | Action |
|--------|--------|
| `↑` / `W` / `Z` | Avancer |
| `←` / `A` / `Q` | Tourner à gauche |
| `→` / `D` | Tourner à droite |
| `↓` / `S` / `Espace` | Tirer |
| `R` | Redémarrer la partie |

### Boutons
L'interface propose également des boutons cliquables pour toutes les actions.

## 🗺️ Éléments du Jeu

### Types de Blocs
| Bloc | Description | Tirs nécessaires |
|------|-------------|------------------|
| 🟫 Bloc Solide | Le plus résistant | 3 tirs |
| 🟧 Bloc Moyen | Résistance moyenne | 2 tirs |
| 🟨 Bloc Fragile | Se brise facilement | 1 tir |
| ⬜ Tuile Vide | Passage libre | - |

### Objets à Collecter
| Objet | Effet |
|-------|-------|
| 💎 Trésor | +1000 points |
| ⛽ Bidon d'essence | Recharge complète (50/50) |
| 🎯 Combo Distance | Tir en ligne traversant |
| 💣 Combo Explosion | Détruit les blocs adjacents |
| ⬆️ Combo Upgrade | Améliore le tank (niveau +1) |
| 🚀 Combo Missile | Cible les blocs cachant des trésors |
| 🌀 Portail | Téléportation vers un autre portail |

## 📊 Système de Points

| Action | Points |
|--------|--------|
| Collecter un trésor | **+1000** |
| Se déplacer sur case vide | **-15** |
| Tirer et toucher un bloc | **-10** |

## ⚡ Système de Niveaux

Le tank peut monter en niveau grâce aux combos Upgrade (⬆️) :

| Niveau | Distance de tir | Dégâts | Réduction essence |
|--------|-----------------|--------|-------------------|
| 1 | 1 case | 1 | 0% |
| 2 | 2 cases | 2 | 20% |
| 3 | 3 cases | 3 | 45% |

> ⚠️ Les améliorations sont temporaires (60 secondes) puis redescendent d'un niveau.

## 🛠️ Technologies Utilisées

- **HTML5** - Structure de la page
- **CSS3** - Styles et animations
- **JavaScript ES6+** - Logique du jeu (Modules ES)
- **Web Audio API** - Effets sonores procéduraux

## 📁 Structure du Projet

```
tank/
├── index.html              # Page principale
├── css/
│   └── style.css           # Styles du jeu
├── js/
│   ├── app.js              # Point d'entrée
│   ├── config/
│   │   └── constants.js    # Constantes de configuration
│   ├── core/
│   │   └── game.js         # Logique principale du jeu
│   ├── entities/
│   │   ├── maze.js         # Génération du labyrinthe
│   │   ├── tank.js         # Gestion du tank
│   │   ├── treasures.js    # Gestion des trésors
│   │   ├── combos.js       # Système de bonus
│   │   ├── fuel.js         # Bidons d'essence
│   │   └── portals.js      # Portails de téléportation
│   ├── input/
│   │   └── controls.js     # Contrôles utilisateur
│   ├── systems/
│   │   ├── levels.js       # Système de niveaux
│   │   └── sound.js        # Effets sonores
│   └── ui/
│       ├── display.js      # Interface utilisateur
│       └── renderer.js     # Rendu graphique
└── assets/
    ├── images/             # Images du jeu
    ├── tank/               # Sprites du tank
    ├── sound/              # Fichiers audio
    └── gift/               # Ressources bonus
```

## 🚀 Lancement du Jeu

1. **Cloner ou télécharger** le projet
2. **Ouvrir** `index.html` dans un navigateur web moderne
3. **Jouer !** 🎮

> 💡 Le jeu utilise des modules ES6, il est recommandé d'utiliser un serveur local pour éviter les problèmes CORS.

### Avec VS Code Live Server
1. Installer l'extension "Live Server"
2. Clic droit sur `index.html` → "Open with Live Server"

### Avec Python
```bash
python -m http.server 8000
```
Puis ouvrir `http://localhost:8000`

## 🎮 Stratégies de Jeu

1. **Planifiez votre itinéraire** - Évitez les déplacements inutiles
2. **Économisez l'essence** - Ne tirez que si nécessaire
3. **Cherchez les bidons** - Certains sont cachés sous les blocs
4. **Utilisez les combos** - Ils peuvent vous sauver la partie
5. **Exploitez les portails** - Pour atteindre rapidement les coins éloignés

## ✨ Fonctionnalités

### Fonctionnalités de Base
- ✅ Labyrinthe 15x15 généré aléatoirement
- ✅ 4 types de blocs avec durabilités différentes
- ✅ 20 trésors à collecter
- ✅ Système de déplacement directionnel
- ✅ Système de tir avec dégradation des blocs
- ✅ Gestion de l'essence (50 unités)
- ✅ Calcul et affichage du score en temps réel
- ✅ Écran de fin de partie (victoire/défaite)
- ✅ Redémarrage sans rechargement de page

### Fonctionnalités Bonus
- ⭐ Système de niveaux (3 niveaux)
- ⭐ Combos variés (Distance, Explosion, Upgrade, Missile)
- ⭐ Bidons d'essence (visibles et cachés)
- ⭐ Portails de téléportation
- ⭐ Effets sonores (Web Audio API)
- ⭐ Interface graphique élaborée avec légende
- ⭐ Contrôles clavier multiples (WASD, ZQSD, Flèches)
- ⭐ Barre d'essence visuelle avec indicateurs de couleur
- ⭐ Compteur de trésors restants
- ⭐ Timer pour les améliorations temporaires

## 👨‍💻 Auteur

Projet réalisé dans le cadre du cours **IFM25909 - Introduction à la programmation Web client** à La Cité, session Automne 2025.

## 📄 Licence

Ce projet est réalisé à des fins éducatives.

---

<p align="center">
  <b>Bonne chance et amusez-vous bien ! 🎮🏆</b>
</p>

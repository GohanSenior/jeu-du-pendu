# 🎮 Jeu du Pendu - JavaScript

## 📋 Description

Ce projet est un jeu du pendu interactif développé en JavaScript vanilla dans le cadre de ma formation AFPA. Le jeu propose une interface graphique intuitive avec un clavier virtuel et des animations visuelles représentant l'évolution du pendu.

## 🎯 Objectifs pédagogiques

Cet exercice permet de mettre en pratique les concepts suivants :

- Manipulation du DOM en JavaScript
- Gestion des événements utilisateur
- Utilisation des tableaux et boucles
- Fonctions et modularité du code
- Interface utilisateur interactive
- Logique de jeu

## 🚀 Technologies utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles et mise en forme
- **JavaScript ES6** : Logique du jeu et interactivité
- **Images PNG** : Représentations visuelles du pendu

## 📁 Structure du projet

```markdown
jeu-du-pendu/
├── index.html              # Page principale du jeu
├── css/
│   └── style.css           # Feuille de styles
├── images/
│   ├── 0.png à 9.png      # États du pendu (0 = début, 9 = fin)
│   └── win.png            # Image de victoire
└── js/
    ├── dico.js            # Dictionnaire complet (2744 mots)
    ├── dico_test.js       # Dictionnaire de test (10 mots)
    └── pendu.js           # Logique principale du jeu
```

## 🎲 Fonctionnalités

### Gameplay

- **Sélection aléatoire** d'un mot depuis le dictionnaire
- **Clavier virtuel** avec les lettres de l'alphabet
- **Affichage progressif** du mot à deviner (lettres trouvées/tirets)
- **Compteur d'essais** restants (maximum 9 erreurs)
- **Animation visuelle** du pendu selon les erreurs
- **Messages informatifs** pour guider le joueur

### Interface

- **Design responsive** adapté aux différents écrans
- **Feedback visuel** immédiat sur les lettres choisies
- **Désactivation automatique** des lettres déjà utilisées
- **Images animées** représentant l'état du jeu

### Fin de partie

- **Victoire** : Message de félicitations avec nombre d'essais restants
- **Défaite** : Révélation du mot à deviner
- **Blocage des interactions** après la fin de partie

## 🚀 Installation et utilisation

### Prérequis

- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation supplémentaire requise

### Lancement du jeu

1. Clonez ou téléchargez le projet
2. Ouvrez le fichier `index.html` dans votre navigateur
3. Commencez à jouer en cliquant sur les lettres !

### Configuration

- Pour utiliser le dictionnaire complet : remplacez `dico_test.js` par `dico.js` dans [index.html](index.html#L20)
- Pour ajouter de nouveaux mots : modifiez le tableau dans [dico.js](js/dico.js) ou [dico_test.js](js/dico_test.js)

## 🎮 Règles du jeu

1. **Objectif** : Deviner le mot mystère en proposant des lettres
2. **Limite** : 9 erreurs maximum avant la défaite
3. **Victoire** : Toutes les lettres du mot sont trouvées
4. **Défaite** : 9 erreurs commises (pendu complet)

## 💻 Détails techniques

### Fonctions principales

- `choixDuMot()` : Sélection aléatoire d'un mot
- `verifLettre()` : Vérification si la lettre est dans le mot
- `afficherMot()` : Affichage du mot avec lettres trouvées/masquées
- `ajoutLettre()` : Mise à jour du tableau de vérification
- `partieFinie()` : Détection de fin de partie
- `epilogue()` : Gestion des messages de fin
- `gererClic()` : Gestion des clics sur le clavier virtuel

### Variables clés

- `mot` : Le mot à deviner (String)
- `tVerif` : Tableau de booléens pour les lettres trouvées
- `nbRepNOK` : Compteur d'erreurs
- `alphabet` : Chaîne contenant toutes les lettres

## 🎨 Personnalisation

Le jeu peut être facilement personnalisé :

- **Dictionnaire** : Ajout/suppression de mots dans les fichiers de dictionnaire
- **Images** : Remplacement des images du pendu dans le dossier `images/`
- **Styles** : Modification de l'apparence via [style.css](css/style.css)
- **Difficulté** : Ajustement du nombre d'erreurs autorisées

## 📚 Contexte de formation

Ce projet a été réalisé dans le cadre de ma formation de développeur web à l'AFPA. Il met en application les compétences acquises en :

- Programmation JavaScript
- Manipulation du DOM
- Gestion d'événements
- Conception d'interfaces utilisateur
- Logique algorithmique

## 📄 Licence

Projet éducatif réalisé dans le cadre d'une formation AFPA.

---

Formation AFPA - Développement Web et Web Mobile

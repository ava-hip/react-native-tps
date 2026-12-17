# TP Jour 1 : Ma première app React Native

> Formation React Native avec Expo · Durée : 1 h 30  
> Énoncé original : [PDF](../../sources/TP%20Jour%201%20%E2%80%93%20%C3%89nonc%C3%A9%20%C3%A9tudiant%20%E2%80%93%20Ma%20premi%C3%A8re%20app%20React%20Native.pdf)

**Objectifs** : maîtriser JSX, les composants, les props, `useState`, `useEffect` et `StyleSheet`.

### Préparation

Dans le terminal :

```bash
npx create-expo-app@latest tp-jour1 --template blank
cd tp-jour1
npx expo start
```

Scanne le QR code avec Expo Go (Android : depuis Expo Go ; iPhone : avec l'appareil photo), puis ouvre le fichier `App.js` dans ton éditeur.

> Si le QR code ne fonctionne pas : vérifie que le téléphone et le PC sont sur le même Wi-Fi, ou lance `npx expo start --tunnel`.

### Partie 1 : Mon premier écran (15 min)

1. Supprime le contenu de l'écran et affiche un titre « Bonjour, je m'appelle … » avec ton prénom.
2. Ajoute un second texte (ta filière ou ta ville).
3. Avec `StyleSheet.create`, mets le titre en taille 28, en gras, avec une couleur de ton choix.
4. Modifie le texte, enregistre, et observe le téléphone se mettre à jour tout seul.

### Partie 2 : Un compteur avec useState (20 min)

1. Crée un état `valeur` initialisé à 0.
2. Affiche la valeur, puis ajoute trois boutons : +1, -1 et Reset.
3. Empêche la valeur de descendre en dessous de 0.

### Partie 3 : Composant et props (20 min)

1. Crée un composant `Compteur` qui reçoit les props `titre` et `pas`.
2. Chaque compteur gère sa propre valeur et s'incrémente de `pas`.
3. Dans `App`, affiche trois compteurs : « Pommes » (pas 1), « Oranges » (pas 5) et « Bananes » (pas 10).

### Partie 4 : Effets avec useEffect (20 min)

1. Dans `App`, affiche le temps écoulé depuis l'ouverture de l'app, en secondes.
2. Utilise `setInterval` dans un `useEffect`, et nettoie-le quand le composant est démonté.
3. Dans `Compteur`, affiche « Bravo ! » quand la valeur atteint 10 ou plus.

### Défi bonus (10 min)

Ajoute un bouton ou un texte « Total » qui affiche la somme des trois compteurs.

> Indice : où doit vivre le state pour que `App` puisse le lire ?

### Questions de contrôle

1. Quelle différence y a-t-il entre une prop et un state ?
2. Que se passe-t-il si on oublie le tableau de dépendances de `useEffect` ?
3. Pourquoi utilise-t-on `View` et `Text` au lieu de `div` et `p` ?

### Barème indicatif

| Partie | Points |
| ------ | -----: |
| Partie 1 | 3 |
| Partie 2 | 5 |
| Partie 3 | 5 |
| Partie 4 | 5 |
| Bonus | 2 |

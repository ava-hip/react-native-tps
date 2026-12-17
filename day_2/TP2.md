# TP Jour 2 : Composants natifs, Flexbox et navigation

> Formation React Native avec Expo · Durée : 2 h  
> Énoncé original : [PDF](../../sources/TP%20Jour%202%20%E2%80%93%20%C3%89nonc%C3%A9%20%C3%A9tudiant%20%E2%80%93%20Composants%20natifs%2C%20Flexbox%20et%20navigation.pdf)

**Objectifs** : utiliser les composants natifs (`View`, `Text`, `Image`, `ScrollView`, `TextInput`, `Button`, `FlatList`), mettre en page avec Flexbox, et naviguer entre écrans avec React Navigation (stack et paramètres).

### Préparation

Réutilise ton projet du jour 1 ou crée-en un nouveau :

```bash
npx create-expo-app@latest tp-jour2 --template blank
cd tp-jour2
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
npx expo start
```

### Partie 1 : Carte de profil avec Flexbox (25 min)

Construis un écran « Profil » avec :

1. Une `Image` ronde (100 × 100) chargée depuis une URL, par exemple https://picsum.photos/200.
2. Ton nom en gras et ta filière en gris dessous.
3. Une ligne de trois boutons (Appeler, Message, Suivre) répartis équitablement sur la largeur (`flexDirection: 'row'` et `justifyContent`).
4. Le tout centré horizontalement dans une carte avec bordure arrondie et ombre légère.

> Rappel : sur mobile, l'axe principal est vertical par défaut (`flexDirection: 'column'`).

### Partie 2 : Formulaire avec TextInput et ScrollView (25 min)

1. Crée un écran « Inscription » avec trois champs : nom, email et mot de passe (`secureTextEntry`).
2. Chaque champ est un composant contrôlé (`value` et `onChangeText`).
3. Ajoute un `Button` « Valider » : si un champ est vide, affiche un message d'erreur en rouge ; sinon, affiche « Bienvenue, *nom* ! » en vert.
4. Place le formulaire dans une `ScrollView` pour qu'il reste utilisable quand le clavier est ouvert.

### Partie 3 : Navigation entre deux écrans (25 min)

1. Dans `App.js`, mets en place un `NavigationContainer` et un `createNativeStackNavigator` avec deux écrans : Accueil et Détails.
2. Sur l'écran Accueil, ajoute un bouton qui mène à Détails avec `navigation.navigate`.
3. Observe le bouton retour automatique et le geste de retour natif.
4. Change le titre de l'en-tête de chaque écran avec l'option `title`.

### Partie 4 : Liste de produits et paramètres (35 min)

1. Dans l'écran Accueil, déclare un tableau de 5 produits (`id`, `nom`, `prix`, `description`).
2. Affiche-les avec une `FlatList` (utilise `keyExtractor`). Chaque ligne est un `Pressable` qui affiche le nom et le prix.
3. Au clic, navigue vers Détails en passant le produit dans les paramètres : `navigation.navigate('Détails', { produit })`.
4. Dans Détails, récupère le produit avec `route.params` et affiche le nom, le prix et la description.

### Défi bonus (10 min)

1. Ajoute un champ `TextInput` en haut de la liste qui filtre les produits par nom pendant la saisie.
2. Affiche le nom du produit dans le titre de l'en-tête de l'écran Détails (`options={({ route }) => ({ title: route.params.produit.nom })}`).

### Questions de contrôle

1. Pourquoi utilise-t-on `FlatList` plutôt que `ScrollView` pour une longue liste ?
2. Quelle est la valeur par défaut de `flexDirection` en React Native, et en quoi diffère-t-elle du CSS web ?
3. Comment un écran récupère-t-il les paramètres envoyés par l'écran précédent ?

### Barème indicatif

| Partie | Points |
| ------ | -----: |
| Partie 1 | 4 |
| Partie 2 | 4 |
| Partie 3 | 4 |
| Partie 4 | 6 |
| Bonus | 2 |

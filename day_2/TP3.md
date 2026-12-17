# TP 3 : Charger des données depuis une API

> `fetch`, puis gestion du chargement et des erreurs
> Source des données : [Fake Store API](https://fakestoreapi.com)

### Étapes

1. Dans `App.js`, crée trois états :
   - `users` : tableau vide (`[]`) ;
   - `loading` : vrai au départ (`true`) ;
   - `erreur` : nul (`null`).
2. Dans un `useEffect` exécuté une seule fois, appelle l'API avec `fetch` dans une fonction `async`.
3. Vérifie `res.ok` : si la réponse n'est pas bonne, déclenche une erreur.

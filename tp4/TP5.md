# TP 5 guidé : Compiler et distribuer une application Expo

> Master 2 · Développement mobile React Native · Environ 3 h  
> Énoncé original : [PDF](../../sources/TP%205%20guid%C3%A9%20%E2%80%93%20Compiler%20et%20distribuer%20une%20application%20Expo.pdf)

### Avant de commencer

Votre application fonctionne sur votre téléphone avec Expo Go. Il reste à en faire une vraie application, installable sans Expo Go et publiable sur un store. Ce cours vous y conduit pas à pas.

À la fin, vous saurez :

- générer un APK et un AAB pour Android ;
- expliquer les contraintes propres à iOS ;
- préparer une publication sur Google Play et l'App Store.

Il vous faut votre mini-projet, Node.js (version LTS), un compte Expo gratuit et un téléphone ou un émulateur Android. Aucun compte développeur payant n'est nécessaire.

### Étape 1 – Comprendre la compilation

Votre code JavaScript ne s'installe pas tel quel. La compilation (build) l'assemble avec le code natif Android ou iOS pour produire un fichier installable. La signature prouve que ce fichier vient bien de vous.

EAS Build fait ce travail sur les serveurs d'Expo : vous n'avez pas à compiler sur votre machine.

### Étape 2 – Préparer le projet

1. Vérifiez que le projet est sain. Corrigez les problèmes signalés avant de continuer.

   ```bash
   npx expo-doctor
   ```

2. Installez EAS, connectez-vous et créez la configuration.

   ```bash
   npm install -g eas-cli
   eas login
   eas build:configure
   ```

3. Complétez `app.json` avec vos propres valeurs.

   ```json
   {
     "expo": {
       "name": "MonApp",
       "slug": "mon-app",
       "version": "1.0.0",
       "icon": "./assets/icon.png",
       "android": { "package": "fr.dawan.monapp", "versionCode": 1 },
       "ios": { "bundleIdentifier": "fr.dawan.monapp", "buildNumber": "1" }
     }
   }
   ```

- `package` et `bundleIdentifier` identifient votre application de façon unique. Choisissez-les bien : ils ne changent plus après publication.
- `version` est le numéro vu par l'utilisateur.
- `versionCode` et `buildNumber` sont des numéros internes, à augmenter à chaque envoi.

> **Point de contrôle** : un fichier `eas.json` est apparu à la racine du projet.

### Étape 3 – Générer un APK pour tester

Android connaît deux formats. L'APK s'installe directement sur un appareil. L'AAB est le format de publication : Google Play en tire des APK adaptés à chaque téléphone.

1. Remplacez le contenu de `eas.json`. Le profil `preview` produit un APK, le profil `production` un AAB par défaut.

   ```json
   {
     "cli": { "appVersionSource": "local" },
     "build": {
       "preview": {
         "distribution": "internal",
         "android": { "buildType": "apk" }
       },
       "production": {}
     },
     "submit": { "production": {} }
   }
   ```

2. Lancez la compilation. Acceptez qu'EAS génère la clé de signature et la conserve. La file d'attente peut prendre du temps.

   ```bash
   eas build --platform android --profile preview
   ```

3. Ouvrez le lien ou scannez le QR code, puis installez l'application.

> **Point de contrôle** : l'application s'ouvre sans Expo Go. Testez aussi les fonctionnalités natives et leurs permissions.

### Étape 4 – Générer un AAB pour le store

```bash
eas build --platform android --profile production
```

Téléchargez le fichier `.aab`. Vous ne pouvez pas l'installer directement, et c'est normal.

> La clé de signature prouve que les mises à jour viennent du même éditeur. Ne la perdez pas si vous la gérez vous-même.

> **Point de contrôle** : vous avez un APK installé et un AAB téléchargé.

### Étape 5 – Découvrir les contraintes d'iOS

Compiler pour iOS exige macOS et Xcode. Depuis Windows, c'est possible avec EAS Build, qui compile sur des Mac distants. Installer l'application sur un iPhone ou la publier demande un compte Apple Developer payant.

| Besoin | Mac nécessaire ? | Compte Apple payant ? |
| ------ | ---------------- | --------------------- |
| Tester avec Expo Go | Non | Non |
| Exécuter un build sur simulateur | Oui | Non |
| Installer sa build sur un iPhone via EAS | Non | Oui |
| Publier sur TestFlight ou l'App Store | Non (avec EAS) | Oui |

Si vous avez un Mac, ajoutez ce profil dans `build`, puis lancez la compilation.

```json
"ios-simulator": { "ios": { "simulator": true } }
```

```bash
eas build --platform ios --profile ios-simulator
```

Depuis le 28 avril 2026, Apple exige une compilation avec Xcode 26 et le SDK iOS 26 au minimum.

### Étape 6 – Soumettre aux stores

| | Google Play | App Store |
| - | ----------- | --------- |
| Inscription | 25 USD, une fois | 99 USD par an |
| Fichier envoyé | AAB | IPA |
| Test avant publication | Pistes de test | TestFlight |

Google Play exige l'API 36 (Android 16) pour les nouvelles applications depuis le 31 août 2026. Un compte personnel créé après le 13 novembre 2023 doit aussi mener un test fermé : 12 testeurs pendant 14 jours consécutifs.

Le parcours est le même dans les deux cas :

1. Créer le compte développeur et la fiche de l'application.
2. Fournir l'icône, les captures d'écran, les descriptions et la politique de confidentialité.
3. Déclarer les données collectées et justifier les permissions.
4. Envoyer le build, puis le tester.
5. Demander la validation et publier.

Avec des comptes configurés, l'envoi se fait en une commande. Pour un premier envoi sur Google Play, prévoyez de déposer l'AAB à la main dans la console.

```bash
eas submit --platform android
eas submit --platform ios
```

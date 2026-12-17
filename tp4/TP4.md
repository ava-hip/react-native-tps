# TP 4 : Caméra, stockage et batterie

> Master 2 — Développement mobile · Durée indicative : 3 h  
> Énoncé original : [PDF](../../sources/TP%204%20%E2%80%94%20Cam%C3%A9ra%2C%20stockage%20et%20batterie%20%28React%20Native%20Expo%29.pdf)

### Objectifs

À la fin du TP, l'étudiant sait :

- demander une permission et gérer le refus ;
- afficher la caméra et la piloter avec une référence (`useRef`) ;
- enregistrer des fichiers et des réglages sur le téléphone ;
- lire l'état de la batterie et adapter le comportement de l'application.

### Comment agir avec un composant natif

Il y a quatre façons de dialoguer avec le matériel :

| Mécanisme | Rôle | Exemple |
| --------- | ---- | ------- |
| Props | Configurer le composant | `facing="back"`, `flash="auto"` |
| Événements | Être prévenu par le composant | `onCameraReady`, `onPress` |
| Référence | Donner un ordre au composant | `cameraRef.current.takePictureAsync()` |
| Hooks et modules | Lire ou utiliser un service du téléphone | `useBatteryLevel()`, `File`, `AsyncStorage` |

Deux types de stockage sont utilisés : le système de fichiers pour les photos, et AsyncStorage pour les petites données (réglages). AsyncStorage n'est pas chiffré : n'y mettez pas de mot de passe.

### Préparation

```bash
npx create-expo-app@latest tp4 --template blank
cd tp4
npx expo install expo-camera expo-file-system expo-battery @react-native-async-storage/async-storage react-native-safe-area-context
npx expo start
```

Testez sur un téléphone réel avec Expo Go (même version de SDK que le projet). Les émulateurs ne donnent qu'une caméra et une batterie simulées.

### Travail demandé

Réalisez l'application « PhotoÉco » :

1. Demander la permission caméra, avec un écran explicatif et un bouton.
2. Afficher l'aperçu et permettre de passer de la caméra arrière à la caméra avant.
3. Prendre une photo et la conserver dans un dossier `photos`.
4. Afficher les miniatures ; un appui long supprime la photo après confirmation.
5. Mémoriser la caméra choisie après fermeture de l'application.
6. Afficher le niveau de batterie et l'état de charge.
7. Activer un mode économie si le niveau est sous 20 % sans charge, ou si l'économiseur du téléphone est actif : qualité réduite et flash coupé.

### Correction

Remplacez le contenu de `App.js` par ce code.

```jsx
import { useEffect, useRef, useState } from 'react';
import { Alert, Button, FlatList, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Directory, File, Paths } from 'expo-file-system';
import { BatteryState, useBatteryLevel, useBatteryState, useLowPowerMode } from 'expo-battery';
import AsyncStorage from '@react-native-async-storage/async-storage';

const dossier = new Directory(Paths.document, 'photos');

function lirePhotos() {
  dossier.create({ idempotent: true, intermediates: true });
  return dossier
    .list()
    .filter((element) => element instanceof File)
    .map((fichier) => fichier.uri)
    .sort()
    .reverse();
}

function Ecran() {
  const [permission, demanderPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [camera, setCamera] = useState('back');
  const [prete, setPrete] = useState(false);
  const [occupe, setOccupe] = useState(false);
  const [photos, setPhotos] = useState([]);

  const niveau = useBatteryLevel(); // de 0 à 1, -1 si inconnu
  const etat = useBatteryState();
  const economiseur = useLowPowerMode();

  const enCharge = etat === BatteryState.CHARGING || etat === BatteryState.FULL;
  const modeEco = economiseur || (niveau >= 0 && niveau < 0.2 && !enCharge);

  // Chargement au démarrage
  useEffect(() => {
    (async () => {
      try {
        setPhotos(lirePhotos());
        const choix = await AsyncStorage.getItem('camera');
        if (choix) setCamera(choix);
      } catch (e) {
        Alert.alert('Erreur de lecture', e.message);
      }
    })();
  }, []);

  async function changerCamera() {
    const suivante = camera === 'back' ? 'front' : 'back';
    setCamera(suivante);
    try {
      await AsyncStorage.setItem('camera', suivante);
    } catch (e) {
      Alert.alert('Réglage non enregistré', e.message);
    }
  }

  async function prendrePhoto() {
    if (!prete || occupe) return;
    setOccupe(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: modeEco ? 0.3 : 0.8,
      });
      // La photo est dans le cache : on la copie dans un dossier durable
      const destination = new File(dossier, `${Date.now()}.jpg`);
      await new File(photo.uri).copy(destination);
      setPhotos(lirePhotos());
    } catch (e) {
      Alert.alert('Photo impossible', e.message);
    } finally {
      setOccupe(false);
    }
  }

  function supprimer(uri) {
    Alert.alert('Supprimer', 'Supprimer cette photo ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await new File(uri).delete();
            setPhotos(lirePhotos());
          } catch (e) {
            Alert.alert('Suppression impossible', e.message);
          }
        },
      },
    ]);
  }

  if (!permission) return <View style={styles.page} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.page, styles.centre]}>
        <Text style={styles.texte}>L’application a besoin de la caméra.</Text>
        {permission.canAskAgain ? (
          <Button title="Autoriser" onPress={demanderPermission} />
        ) : (
          <Button title="Ouvrir les réglages" onPress={() => Linking.openSettings()} />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.page}>
      <Text style={styles.texte}>
        Batterie : {niveau < 0 ? 'inconnue' : `${Math.round(niveau * 100)} %`}
        {enCharge ? ' (en charge)' : ''}
        {modeEco ? ' · Mode économie' : ''}
      </Text>

      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={camera}
        flash={modeEco ? 'off' : 'auto'}
        onCameraReady={() => setPrete(true)}
      />

      <View style={styles.boutons}>
        <Button title="Changer" onPress={changerCamera} />
        <Button title={occupe ? 'Patientez…' : 'Photo'} onPress={prendrePhoto} disabled={!prete || occupe} />
      </View>

      <FlatList
        horizontal
        style={styles.liste}
        data={photos}
        keyExtractor={(uri) => uri}
        ListEmptyComponent={<Text style={styles.texte}>Aucune photo</Text>}
        renderItem={({ item }) => (
          <Pressable onLongPress={() => supprimer(item)}>
            <Image source={{ uri: item }} style={styles.miniature} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Ecran />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#000' },
  centre: { justifyContent: 'center', alignItems: 'center' },
  texte: { color: '#fff', padding: 12, textAlign: 'center' },
  camera: { flex: 1 },
  boutons: { flexDirection: 'row', justifyContent: 'space-around', padding: 12 },
  liste: { flexGrow: 0, height: 90 },
  miniature: { width: 80, height: 80, margin: 5, borderRadius: 8 },
});
```

### Vérification et questions

Tests à faire :

1. Refuser la permission, puis l'accorder.
2. Choisir la caméra avant, fermer l'application, la rouvrir.
3. Prendre deux photos, en supprimer une, relancer.
4. Activer l'économiseur de batterie et observer le bandeau.

Questions, avec réponses pour le formateur :

- **Pourquoi copier la photo ?** Elle est d'abord placée dans le cache, que le système peut vider.
- **Pourquoi `useRef` pour la caméra ?** Il permet d'appeler une méthode du composant sans provoquer de nouveau rendu.
- **Pourquoi deux stockages ?** Les fichiers conviennent aux contenus volumineux, AsyncStorage aux petites paires clé et valeur.
- **Que vaut le niveau de batterie s'il est inconnu ?** -1, d'où le test avant de calculer le pourcentage.

**Bonus** : ajouter un bouton pour la lampe torche (`enableTorch`), désactivé en mode économie.

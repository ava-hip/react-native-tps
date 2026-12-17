import { useEffect, useRef, useState } from 'react';
import {
  Alert, Button, FlatList, Image, Linking, Pressable, StyleSheet,
  Text, View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Directory, File, Paths } from 'expo-file-system';
import { BatteryState, useBatteryLevel, useBatteryState, useLowPowerMode }
  from 'expo-battery';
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
  const enCharge = etat === BatteryState.CHARGING || etat ===
    BatteryState.FULL;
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
        <Text style={styles.texte}>L’application a besoin de la caméra.
        </Text>
        {permission.canAskAgain ? (
          <Button title="Autoriser" onPress={demanderPermission} />
        ) : (
          <Button title="Ouvrir les réglages" onPress={() =>
            Linking.openSettings()} />
        )}
      </SafeAreaView>
    );
  } return (
    <SafeAreaView style={styles.page}>
      <Text style={styles.texte}>
        Batterie : {niveau < 0 ? 'inconnue' : `${Math.round(niveau * 100)}
%`}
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
        <Button title={occupe ? 'Patientez…' : 'Photo'} onPress=
          {prendrePhoto} disabled={!prete || occupe} />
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
  boutons: {
    flexDirection: 'row', justifyContent: 'space-around', padding:
      12
  },
  liste: { flexGrow: 0, height: 90 },
  miniature: { width: 80, height: 80, margin: 5, borderRadius: 8 },
});
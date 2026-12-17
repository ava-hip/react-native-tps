import { Button, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

export default function Compteurs() {
  return (
      <View style={styles.compteurs}>
        <Compteur
          title={'Pomme'}
          pas={1}
        />

        <Compteur
          title={'Orange'}
          pas={5}
        />

        <Compteur
          title={'Banane'}
          pas={10}
        />
      </View>
  );
}

function Compteur({title, pas}) {
  const [compteur, setCompteur] = useState(0);
  const increment = () => {
    setCompteur(p => p + pas)
  }
  const reset = () => {
    setCompteur(0)
  }

  return(
    <View style={styles.compteur_container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.button_container}>
        <Button onPress={increment} title='Incrémenter'/>
        <Button onPress={reset} title='Reset' color="#f35858"/>
      </View>
      <Text style={styles.compteur}>{compteur}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  compteurs: {
    flex: 1,
    gap: 5,
    justifyContent: 'center',
  },
  compteur_container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    alignItems: 'center'
  },
  compteur: {
    fontSize: 28
  },
  title: {
    fontSize: 28
  }
});

import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Button, FlatList, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';

export default function Accueil({ navigation }) {

  const [secondes, setSecondes] = useState(0);
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function getAllProducts() {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        if (!res.ok) {
          throw new Error('Erreur: ' + res.status)
        }
        const data = await res.json();
        setProducts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    getAllProducts();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text style={{ color: 'red' }}>{error}</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text>Bonjour<Text style={styles.name}> Hippolyte</Text>👋🏼</Text>
        <Text>L'appli tourne depuis {secondes}s</Text>
        <Text>{secondes >= 10 ? 'Bravo !' : ''}</Text>
      </View>

      <View style={styles.nav}>
        <Button title="Compteurs" onPress={() => navigation.navigate('Compteurs')} />
        <Button title="Contact" onPress={() => navigation.navigate('Contact')} />
        <Button title="Inscription" onPress={() => navigation.navigate('Inscription')} />
        <Button title="Users" onPress={() => navigation.navigate('Users')} />
      </View>

      <FlatList
        style={{ width: '100%' }}
        contentContainerStyle={styles.list}
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.item} onPress={() => navigation.navigate('Details', { produit: item })}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemInfos}>
              <Text style={styles.itemCategorie}>{item.category}</Text>
              <Text style={styles.itemNom} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.itemPrix}>{item.price} €</Text>
            </View>
          </Pressable>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 10,
    alignItems: 'center',
  },
  nav: {
    display: 'flex',
    flexDirection: 'row'
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  list: {
    padding: 16,
    gap: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  itemImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    backgroundColor: '#fff',
    borderRadius: 6,
  },
  itemInfos: {
    flex: 1,
    gap: 4,
  },
  itemCategorie: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
  },
  itemNom: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  itemPrix: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
});

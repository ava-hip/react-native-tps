import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Details({route}) {
    const {produit} = route.params
    return(
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.imageBox}>
                <Image source={{ uri: produit.image }} style={styles.image} />
            </View>

            <Text style={styles.categorie}>{produit.category}</Text>
            <Text style={styles.nom}>{produit.title}</Text>
            <Text style={styles.prix}>{produit.price} €</Text>

            <View style={styles.separateur} />

            <Text style={styles.sousTitre}>Description</Text>
            <Text style={styles.description}>{produit.description}</Text>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 20,
        gap: 10,
    },
    imageBox: {
        backgroundColor: '#f2f2f2',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'contain',
    },
    categorie: {
        fontSize: 12,
        color: '#888',
        textTransform: 'uppercase',
        marginTop: 10,
    },
    nom: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    prix: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2e7d32',
    },
    separateur: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 10,
    },
    sousTitre: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 15,
        color: '#555',
    },
})

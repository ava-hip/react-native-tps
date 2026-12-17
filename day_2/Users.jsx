import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

export default function Users() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function getAllUsers() {
            try {
                const res = await fetch('https://fakestoreapi.com/users')
                if (!res.ok) {
                    throw new Error('Erreur: ' + res.status)
                }
                const data = await res.json();
                setUsers(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        getAllUsers();
    }, []);

    if (loading) return <ActivityIndicator size="large" />;
    if (error) return <Text style={{ color: 'red' }}>{error}</Text>;

    return(
        <View style={styles.container}>
            <FlatList
            style={{ width: '100%' }}
            contentContainerStyle={styles.list}
            data={users}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
                <View style={styles.card}>
                    <View>
                        <Text style={styles.name}>{item.name.firstname} {item.name.lastname}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                    </View>
                </View>
            )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    list: {
        padding: 16,
        gap: 10,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 12,
        backgroundColor: '#f2f2f2',
        borderRadius: 8,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
    email: {
        color: '#555',
    },
})
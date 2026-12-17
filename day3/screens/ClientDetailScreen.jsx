import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../theme/colors";
import Avatar from "../components/Avatar";
import DangerButton from "../components/DangerButton";

export default function ClientDetailScreen({ route, navigation, onDeleteClient }) {
    const { client } = route.params;

    const confirmDelete = () => {
        Alert.alert('Supprimer le client', `Voulez-vous vraiment supprimer ${client.name} ?`, [
            { text: 'Annuler', style: 'cancel' },
            {
                text: 'Supprimer',
                style: 'destructive',
                onPress: () => {
                    onDeleteClient(client.id);
                    navigation.goBack();
                },
            },
        ]);
    };

    return (
        <ScrollView style={styles.screenContainer}>
            <View style={styles.detailHeader}>
                <Avatar name={client.name}/>
                <Text style={styles.detailName}>{client.name}</Text>
                <Text style={styles.detailCompany}>{client.company}</Text>
            </View>

            <View style={styles.detailCard}>
                <Text style={styles.detailLabel}>Coordonnées</Text>
                <Text style={styles.detailRow}>📧 {client.email}</Text>
                <Text style={styles.detailRow}>📞 {client.phone}</Text>
                <Text style={styles.detailRow}>💰 Chiffre d'affaires : {client.revenue}</Text>
                <Text style={styles.detailRow}>🏷️ Statut : {client.status}</Text>
            </View>

            <View style={styles.detailCard}>
                <Text style={styles.detailLabel}>Notes de suivi</Text>
                <Text style={styles.detailNotes}>{client.notes || 'Aucune note enregistrée.'}</Text>
            </View>
            <DangerButton onPress={confirmDelete} text="Supprimer ce client"/>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screenContainer: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
    detailNotes: { fontSize: 14, color: '#334155', lineHeight: 20 },
    detailHeader: { alignItems: 'center', marginVertical: 16 },
    detailName: { fontSize: 22, fontWeight: '700', color: colors.text },
    detailCompany: { fontSize: 15, color: colors.textMuted, marginTop: 2 },
    detailCard: {
        backgroundColor: colors.bg,
        borderRadius: 14,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: colors.border,
    },
    detailLabel: { fontSize: 14, fontWeight: '700', color: colors.textMuted, marginBottom: 8 },
    detailRow: { fontSize: 15, color: '#1E293B', marginBottom: 6 },
    deleteBtn: {
        backgroundColor: '#FEE2E2',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
      deleteBtnText: { color: colors.danger, fontWeight: '700', fontSize: 15 },

})
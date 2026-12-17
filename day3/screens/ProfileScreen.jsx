import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../theme/colors";
import Avatar from "../components/Avatar";
import DangerButton from "../components/DangerButton";

export default function ProfileScreen({ user, onLogout }) {
    return (
        <View style={styles.profileContainer}>
            <Avatar name={user.name}/>
            <Text style={styles.detailName}>{user.name}</Text>
            <Text style={styles.detailCompany}>{user.email}</Text>

            <View style={[styles.detailCard, { width: '100%', marginTop: 24 }]}>
                <Text style={styles.detailLabel}>Compte</Text>
                <Text style={styles.detailRow}>Espace professionnel CRM</Text>
            </View>
            <DangerButton onPress={onLogout} text="Se déconnecter"/>
        </View>
    );
}

const styles = StyleSheet.create({
    profileContainer: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        alignItems: 'center',
        padding: 20,
        paddingTop: 40,
    },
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
})
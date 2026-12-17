import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import colors from "../theme/colors";
import PrimaryButton from "../components/PrimaryButton";

export default function AddClientScreen({ navigation, onAddClient }) {
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [revenue, setRevenue] = useState('');
    const [status, setStatus] = useState('Prospect');
    const [notes, setNotes] = useState('');

    const handleSave = () => {
        if (!name.trim() || !company.trim()) {
            Alert.alert('Erreur', 'Le nom et la société sont obligatoires.');
            return;
        }
        onAddClient({
            id: Date.now().toString(),
            name: name.trim(),
            company: company.trim(),
            email: email.trim() || 'non-renseigne@client.com',
            phone: phone.trim() || '+33 6 -- -- -- --',
            revenue: revenue.trim() ? `${revenue.trim()} €` : '0 €',
            status,
            notes: notes.trim(),
        });
        navigation.goBack();
    };

    return (
        <ScrollView style={styles.screenContainer} keyboardShouldPersistTaps="handled">
            <Text style={styles.formLabel}>Nom *</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nom complet" />

            <Text style={styles.formLabel}>Société *</Text>
            <TextInput style={styles.input} value={company} onChangeText={setCompany} placeholder="Société" />

            <Text style={styles.formLabel}>E-mail</Text>
            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="client@exemple.com"
            />

            <Text style={styles.formLabel}>Téléphone</Text>
            <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="+33 6 00 00 00 00"
            />

            <Text style={styles.formLabel}>Chiffre d'affaires (€)</Text>
            <TextInput
                style={styles.input}
                value={revenue}
                onChangeText={setRevenue}
                keyboardType="numeric"
                placeholder="5000"
            />

            <Text style={styles.formLabel}>Statut</Text>
            <View style={styles.filterRow}>
                {['Prospect', 'Actif'].map((s) => (
                    <TouchableOpacity
                        key={s}
                        style={[styles.filterChip, status === s && styles.filterChipActive]}
                        onPress={() => setStatus(s)}
                    >
                        <Text style={[styles.filterText, status === s && styles.filterTextActive]}>{s}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.formLabel}>Notes</Text>
            <TextInput
                style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                value={notes}
                onChangeText={setNotes}
                multiline
                placeholder="Informations complémentaires..."
            />
            <PrimaryButton onPress={handleSave} text="Enregistrer"/>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screenContainer: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
    input: {
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        marginBottom: 14,
        color: colors.text,
    },
    formLabel: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
    filterText: { fontSize: 13, fontWeight: '600', color: '#475569' },
    filterTextActive: { color: colors.bg },
    filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
    filterChip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor: colors.border,
    },
    filterChipActive: { backgroundColor: colors.primary },
})
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, SafeAreaView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View, Text } from "react-native";
import colors from "../theme/colors";
import PrimaryButton from "../components/PrimaryButton";

export default function AuthScreen({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('demo@entreprise.com');
    const [password, setPassword] = useState('123456');

    const handleSubmit = () => {
        if (!email.trim() || !password.trim() || (isRegister && !fullName.trim())) {
            Alert.alert('Champs requis', 'Veuillez remplir tous les champs.');
            return;
        }
        onLogin({
            name: isRegister ? fullName.trim() : 'Thomas Mercier',
            email: email.trim(),
        });
    };

    return (
        <SafeAreaView style={styles.authContainer}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.authCard}>
                <View style={styles.logoBadge}>
                    <Ionicons name="briefcase" size={32} color="#2563EB" />
                </View>
                <Text style={styles.authTitle}>
                    {isRegister ? 'Créer un compte' : 'Connexion CRM'}
                </Text>
                <Text style={styles.authSubtitle}>
                    {isRegister
                        ? 'Inscrivez-vous pour gérer votre portefeuille clients'
                        : 'Accédez à votre espace professionnel'}
                </Text>

                {isRegister && (
                    <TextInput
                        style={styles.input}
                        placeholder="Nom complet"
                        value={fullName}
                        onChangeText={setFullName}
                    />
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Adresse e-mail"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Mot de passe"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <PrimaryButton onPress={handleSubmit} text={isRegister ? "S'inscrire" : 'Se connecter'}/>

                <TouchableOpacity
                    style={styles.switchAuthBtn}
                    onPress={() => setIsRegister(!isRegister)}
                >
                    <Text style={styles.switchAuthText}>
                        {isRegister
                            ? 'Déjà un compte ? Se connecter'
                            : "Pas encore de compte ? S'inscrire"}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    authContainer: { flex: 1, backgroundColor: '#F1F5F9', justifyContent: 'center', padding: 20 },
    authCard: {
        backgroundColor: colors.bg,
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    authTitle: { fontSize: 24, fontWeight: '700', color: colors.text },
    authSubtitle: { fontSize: 14, color: colors.textMuted, marginTop: 4, marginBottom: 20 },
    switchAuthBtn: { marginTop: 16, alignItems: 'center' },
    switchAuthText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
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
    logoBadge: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
})
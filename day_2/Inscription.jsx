import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Inscription() {
    const [name, onChangeName] = useState('Nom');
    const [mail, onChangeMail] = useState('Mail');
    const [password, onChangePassword] = useState('Mot de passe');
    const [valide, setValide] = useState(null)

    function checkForm() {
        if (!name || !mail || !password) {
            setValide(false)
        } else {
            setValide(true)
        }
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Inscription</Text>
            <View style={styles.form}>
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeName}
                    placeholder="Nom"
                    value={name}
                />
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeMail}
                    placeholder="Mail"
                    value={mail}
                />
                <TextInput
                    style={styles.input}
                    onChangeText={onChangePassword}
                    placeholder="Password"
                    value={password}
                />

                {valide !== null && (
                    <Text style={{ color: valide ? 'green' : 'red' }}>
                        {valide ? 'Formulaire complet !' : 'Un champ est vide'}
                    </Text>
                )}
            </View>
            <Button onPress={checkForm} title="Valider"/>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 10,
        backgroundColor: '#fff',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 20
    },
    form: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap:5
    },
    input: {
        borderWidth: 1, 
        width: '80%', 
        padding: 10
    }
})
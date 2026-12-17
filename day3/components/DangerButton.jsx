import { StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../theme/colors";

export default function DangerButton({ onPress, text}) {
    return (
        <TouchableOpacity style={[styles.deleteBtn, { width: '100%' }]} onPress={onPress}>
            <Text style={styles.deleteBtnText}>{text}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    deleteBtn: {
        backgroundColor: '#FEE2E2',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    deleteBtnText: { color: colors.danger, fontWeight: '700', fontSize: 15 },
})
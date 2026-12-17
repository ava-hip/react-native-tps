import { StyleSheet, Text, TouchableOpacity } from "react-native"
import colors from "../theme/colors"

export default function PrimaryButton({onPress, text}) {
    return(
        <TouchableOpacity style={[styles.primaryBtn, { marginBottom: 40 }]} onPress={onPress}>
            <Text style={styles.primaryBtnText}>{text}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    primaryBtn: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 6,
    },
    primaryBtnText: { color: colors.bg, fontSize: 16, fontWeight: '700' },
})
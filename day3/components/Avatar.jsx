import { StyleSheet, Text, View } from "react-native";
import colors from "../theme/colors";

export default function Avatar({ name }) {
    return (
        <View style={styles.detailAvatar}>
            <Text style={styles.detailAvatarText}>{name.charAt(0)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    detailAvatar: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    detailAvatarText: { fontSize: 30, fontWeight: '700', color: colors.bg },
})
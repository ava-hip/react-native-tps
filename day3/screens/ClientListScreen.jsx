import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { View, TextInput, TouchableOpacity, FlatList, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";

export default function ClientListScreen({ navigation, clients }) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('Tous');

    const query = search.trim().toLowerCase();
    const filteredClients = clients.filter((c) => {
        const matchesSearch =
            c.name.toLowerCase().includes(query) ||
            c.company.toLowerCase().includes(query);
        const matchesFilter = filter === 'Tous' || c.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <View style={styles.screenContainer}>
            <View style={styles.kpiRow}>
                <View style={[styles.kpiCard, { backgroundColor: colors.primary }]}>
                    <Text style={styles.kpiValue}>{clients.length}</Text>
                    <Text style={styles.kpiLabel}>Total Clients</Text>
                </View>
                <View style={[styles.kpiCard, { backgroundColor: colors.text }]}>
                    <Text style={styles.kpiValue}>
                        {clients.filter((c) => c.status === 'Actif').length}
                    </Text>
                    <Text style={styles.kpiLabel}>Clients Actifs</Text>
                </View>
            </View>

            <View style={styles.searchBox}>
                <Ionicons name="search" size={18} color="#94A3B8" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Rechercher un client ou une société..."
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <View style={styles.filterRow}>
                {['Tous', 'Actif', 'Prospect'].map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.filterChip, filter === tab && styles.filterChipActive]}
                        onPress={() => setFilter(tab)}
                    >
                        <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredClients}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 80 }}
                ListEmptyComponent={<Text style={styles.detailNotes}>Aucun client trouvé.</Text>}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.clientCard}
                        onPress={() => navigation.navigate('ClientDetail', { client: item })}
                    >
                        <View style={styles.clientAvatar}>
                            <Text style={styles.clientAvatarText}>{item.name.charAt(0)}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.clientName}>{item.name}</Text>
                            <Text style={styles.clientCompany}>{item.company}</Text>
                            <Text style={styles.clientRevenue}>CA : {item.revenue}</Text>
                        </View>
                        <View
                            style={[
                                styles.statusBadge,
                                { backgroundColor: item.status === 'Actif' ? '#DCFCE7' : '#FEF3C7' },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.statusText,
                                    { color: item.status === 'Actif' ? '#166534' : '#92400E' },
                                ]}
                            >
                                {item.status}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddClient')}>
                <Ionicons name="add" size={28} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    clientCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.bg,
        padding: 14,
        borderRadius: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: colors.border,
    },
    clientAvatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#DBEAFE',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    clientAvatarText: { fontSize: 18, fontWeight: '700', color: '#1D4ED8' },
    clientName: { fontSize: 16, fontWeight: '700', color: colors.text },
    clientCompany: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
    clientRevenue: { fontSize: 12, fontWeight: '600', color: colors.primary, marginTop: 4 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    statusText: { fontSize: 12, fontWeight: '700' },
    filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
    filterChip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor: colors.border,
    },
    filterChipActive: { backgroundColor: colors.primary },
    filterText: { fontSize: 13, fontWeight: '600', color: '#475569' },
    filterTextActive: { color: colors.bg },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    screenContainer: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
    kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
    kpiCard: { flex: 1, borderRadius: 16, padding: 16 },
    kpiValue: { fontSize: 26, fontWeight: '700', color: colors.bg },
    kpiLabel: { fontSize: 13, color: colors.border, marginTop: 2 },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.bg,
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: 12,
    },
    searchInput: { flex: 1, paddingVertical: 10, paddingLeft: 8, fontSize: 15 },
    detailNotes: { fontSize: 14, color: '#334155', lineHeight: 20 },
})
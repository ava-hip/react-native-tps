import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- DONNÉES INITIALES (CRM CLIENTS) ---
const INITIAL_CLIENTS = [
  {
    id: '1',
    name: 'Camille Laurent',
    company: 'TechSolutions France',
    email: 'camille@techsolutions.fr',
    phone: '+33 6 12 34 56 78',
    status: 'Actif',
    revenue: '12 500 €',
    notes: 'Contrat annuel renouvelé. Intéressée par le module mobile.',
  },
  {
    id: '2',
    name: 'Lucas Moreau',
    company: 'LogiExpress',
    email: 'l.moreau@logiexpress.com',
    phone: '+33 6 98 76 54 32',
    status: 'Prospect',
    revenue: '4 800 €',
    notes: 'Devis envoyé mardi dernier. Relance prévue vendredi.',
  },
  {
    id: '3',
    name: 'Élodie Bernard',
    company: 'Studio Créatif',
    email: 'elodie@studiocreatif.io',
    phone: '+33 7 45 67 89 10',
    status: 'Actif',
    revenue: '8 200 €',
    notes: 'Paiements réguliers. Besoin d’une refonte UI en Q2.',
  },
];

// ==========================================
// 1. ÉCRAN D'AUTHENTIFICATION
// ==========================================
function AuthScreen({ onLogin }) {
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

        <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
          <Text style={styles.primaryBtnText}>
            {isRegister ? "S'inscrire" : 'Se connecter'}
          </Text>
        </TouchableOpacity>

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

// ==========================================
// 2. ÉCRANS MÉTIER (GESTION DE CLIENTS)
// ==========================================
function ClientsListScreen({ navigation, clients }) {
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
        <View style={[styles.kpiCard, { backgroundColor: '#2563EB' }]}>
          <Text style={styles.kpiValue}>{clients.length}</Text>
          <Text style={styles.kpiLabel}>Total Clients</Text>
        </View>
        <View style={[styles.kpiCard, { backgroundColor: '#0F172A' }]}>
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

function ClientDetailScreen({ route, navigation, onDeleteClient }) {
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
        <View style={styles.detailAvatar}>
          <Text style={styles.detailAvatarText}>{client.name.charAt(0)}</Text>
        </View>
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

      <TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
        <Text style={styles.deleteBtnText}>Supprimer ce client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function AddClientScreen({ navigation, onAddClient }) {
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

      <TouchableOpacity style={[styles.primaryBtn, { marginBottom: 40 }]} onPress={handleSave}>
        <Text style={styles.primaryBtnText}>Enregistrer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ==========================================
// 3. ÉCRAN PROFIL & DÉCONNEXION
// ==========================================
function ProfileScreen({ user, onLogout }) {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.detailAvatar}>
        <Text style={styles.detailAvatarText}>{user.name.charAt(0)}</Text>
      </View>
      <Text style={styles.detailName}>{user.name}</Text>
      <Text style={styles.detailCompany}>{user.email}</Text>

      <View style={[styles.detailCard, { width: '100%', marginTop: 24 }]}>
        <Text style={styles.detailLabel}>Compte</Text>
        <Text style={styles.detailRow}>Espace professionnel CRM</Text>
      </View>

      <TouchableOpacity style={[styles.deleteBtn, { width: '100%' }]} onPress={onLogout}>
        <Text style={styles.deleteBtnText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

// ==========================================
// 4. CONFIGURATION REACT NAVIGATION
// ==========================================
function ClientsStackNavigator({ clients, onAddClient, onDeleteClient }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#0F172A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="ClientsList" options={{ title: 'Portefeuille Clients' }}>
        {(props) => <ClientsListScreen {...props} clients={clients} />}
      </Stack.Screen>
      <Stack.Screen name="ClientDetail" options={{ title: 'Fiche Client' }}>
        {(props) => <ClientDetailScreen {...props} onDeleteClient={onDeleteClient} />}
      </Stack.Screen>
      <Stack.Screen name="AddClient" options={{ title: 'Nouveau Client' }}>
        {(props) => <AddClientScreen {...props} onAddClient={onAddClient} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function MainTabNavigator({ user, onLogout, clients, onAddClient, onDeleteClient }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#64748B',
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'ClientsTab' ? 'people' : 'person-circle'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="ClientsTab" options={{ title: 'Clients' }}>
        {() => (
          <ClientsStackNavigator
            clients={clients}
            onAddClient={onAddClient}
            onDeleteClient={onDeleteClient}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="ProfilTab"
        options={{ title: 'Mon Compte', headerShown: true, headerTitle: 'Profil' }}
      >
        {() => <ProfileScreen user={user} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [clients, setClients] = useState(INITIAL_CLIENTS);

  const handleAddClient = (newClient) => {
    setClients((prev) => [newClient, ...prev]);
  };

  const handleDeleteClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <NavigationContainer>
      {user ? (
        <MainTabNavigator
          user={user}
          onLogout={() => setUser(null)}
          clients={clients}
          onAddClient={handleAddClient}
          onDeleteClient={handleDeleteClient}
        />
      ) : (
        <AuthScreen onLogin={setUser} />
      )}
    </NavigationContainer>
  );
}

// ==========================================
// 5. STYLES
// ==========================================
const styles = StyleSheet.create({
  authContainer: { flex: 1, backgroundColor: '#F1F5F9', justifyContent: 'center', padding: 20 },
  authCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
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
  authTitle: { fontSize: 24, fontWeight: '700', color: '#0F172A' },
  authSubtitle: { fontSize: 14, color: '#64748B', marginTop: 4, marginBottom: 20 },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: '#0F172A',
  },
  primaryBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  switchAuthBtn: { marginTop: 16, alignItems: 'center' },
  switchAuthText: { color: '#2563EB', fontSize: 14, fontWeight: '600' },
  screenContainer: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  kpiCard: { flex: 1, borderRadius: 16, padding: 16 },
  kpiValue: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  kpiLabel: { fontSize: 13, color: '#E2E8F0', marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10, paddingLeft: 8, fontSize: 15 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  filterChipActive: { backgroundColor: '#2563EB' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  filterTextActive: { color: '#FFFFFF' },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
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
  clientName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  clientCompany: { fontSize: 13, color: '#64748B', marginTop: 2 },
  clientRevenue: { fontSize: 12, fontWeight: '600', color: '#2563EB', marginTop: 4 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  detailHeader: { alignItems: 'center', marginVertical: 16 },
  detailAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailAvatarText: { fontSize: 30, fontWeight: '700', color: '#FFFFFF' },
  detailName: { fontSize: 22, fontWeight: '700', color: '#0F172A' },
  detailCompany: { fontSize: 15, color: '#64748B', marginTop: 2 },
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  detailLabel: { fontSize: 14, fontWeight: '700', color: '#64748B', marginBottom: 8 },
  detailRow: { fontSize: 15, color: '#1E293B', marginBottom: 6 },
  detailNotes: { fontSize: 14, color: '#334155', lineHeight: 20 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  deleteBtnText: { color: '#DC2626', fontWeight: '700', fontSize: 15 },
  formLabel: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
  profileContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
});
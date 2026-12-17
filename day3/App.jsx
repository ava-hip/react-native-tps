import { NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainTabNavigator from './navigation/MainTabNavigator';
import AuthScreen from './screens/AuthScreen';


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
    <SafeAreaProvider>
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
    </SafeAreaProvider>
  );
}
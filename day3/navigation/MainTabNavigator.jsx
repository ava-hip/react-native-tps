import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import colors from "../theme/colors";
import ClientsStackNavigator from "./ClientsStackNavigator";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator({ user, onLogout, clients, onAddClient, onDeleteClient }) {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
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
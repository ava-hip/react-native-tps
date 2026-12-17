import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddClientScreen from "../screens/AddClientScreen";
import ClientDetailScreen from "../screens/ClientDetailScreen";
import ClientListScreen from "../screens/ClientListScreen";
import colors from "../theme/colors";

const Stack = createNativeStackNavigator();

export default function ClientsStackNavigator({ clients, onAddClient, onDeleteClient }) {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: colors.bg },
                headerTintColor: colors.text,
                headerTitleStyle: { fontWeight: '700' },
            }}
        >
            <Stack.Screen name="ClientsList" options={{ title: 'Portefeuille Clients' }}>
                {(props) => <ClientListScreen {...props} clients={clients} />}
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
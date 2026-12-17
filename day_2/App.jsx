import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Accueil from './Accueil';
import Inscription from './Inscription';
import Contact from './Contact';
import Compteurs from './Compteurs';
import Details from './Details';
import Users from './Users';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Accueil" component={Accueil} options={{ title: 'Accueil' }} />
        <Stack.Screen name="Contact" component={Contact} options={{ title: 'Contact' }} />
        <Stack.Screen name="Inscription" component={Inscription} options={{ title: 'Inscription' }} />
        <Stack.Screen name="Compteurs" component={Compteurs} options={{ title: 'Compteurs' }} />
        <Stack.Screen name="Details" component={Details} options={({route}) => ({title: route.params.produit.title })} />
        <Stack.Screen name="Users" component={Users} options={{ title: 'Users' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

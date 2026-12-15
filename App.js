import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './context/AppContext';
import ConnexionEcran from './screens/ConnexionEcran';
import ListeEcran from './screens/ListeEcran';
import DetailEcran from './screens/DetailEcran';
import CarteEcran from './screens/CarteEcran';
import InscriptionsEcran from './screens/InscriptionsEcran';
import ProfilEcran from './screens/ProfilEcran';
const Tab = createBottomTabNavigator();
const Pile = createNativeStackNavigator();
// [icône sélectionnée, icône normale] de chaque onglet
const ICONES = {
Evenements: ['calendar', 'calendar-outline'],
Carte: ['map', 'map-outline'],
Inscriptions: ['ticket', 'ticket-outline'],
Profil: ['person', 'person-outline'],
};
function Onglets() {
const { couleurs: c, inscriptions } = useApp();
return (
<Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
tabBarActiveTintColor: c.primaire,
tabBarInactiveTintColor: c.secondaire,
tabBarStyle: { backgroundColor: c.carte, borderTopColor: c.bordure },
tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
tabBarIcon: ({ focused, color, size }) => (
<Ionicons
name={ICONES[route.name][focused ? 0 : 1]}
size={size}
color={color}
/>
),
})}
>
<Tab.Screen name="Evenements" component={ListeEcran} options={{ title:
'Événements' }} />
<Tab.Screen name="Carte" component={CarteEcran} />
<Tab.Screen
name="Inscriptions"
component={InscriptionsEcran}
options={{ tabBarBadge: inscriptions.length > 0 ? inscriptions.length
: undefined }}
/>
<Tab.Screen name="Profil" component={ProfilEcran} />
</Tab.Navigator>
);
}
function Contenu() {
const { utilisateur, sombre, couleurs: c } = useApp();
// Le thème de navigation suit la palette choisie par l'utilisateur
const base = sombre ? DarkTheme : DefaultTheme;
const themeNavigation = {
...base,
colors: {
...base.colors,
background: c.fond,
card: c.carte,
text: c.texte,
border: c.bordure,
primary: c.primaire,
},
};
// Pas de session : on affiche seulement le formulaire de connexion
if (!utilisateur) {
return (
<>
<StatusBar style={sombre ? 'light' : 'dark'} />
<ConnexionEcran />
</>
);
}
return (
<NavigationContainer theme={themeNavigation}>
<StatusBar style={sombre ? 'light' : 'dark'} />
<Pile.Navigator>
<Pile.Screen name="Onglets" component={Onglets} options={{
headerShown: false }} />
<Pile.Screen
name="Detail"
component={DetailEcran}
options={{ title: 'Détail', headerBackTitle: 'Retour' }}
/>
</Pile.Navigator>
</NavigationContainer>
);
}
export default function App() {
return (
<SafeAreaProvider>
<AppProvider>
<Contenu />
</AppProvider>
</SafeAreaProvider>
);
}
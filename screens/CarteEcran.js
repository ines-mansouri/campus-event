import { useRef, useState, useEffect } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { obtenirEvenements } from '../services/evenements';
import { CATEGORIES, RAYON, ESPACE } from '../data/themes';
// Zone affichée au démarrage : le Grand Tunis
const REGION_INITIALE = {
latitude: 36.845,
longitude: 10.17,
latitudeDelta: 0.14,
longitudeDelta: 0.14,
};
export default function CarteEcran({ navigation }) {
const { couleurs: c, sombre } = useApp();
const carteRef = useRef(null);
const [evenements, setEvenements] = useState([]);
const [positionActive, setPositionActive] = useState(false);
const [chargementPosition, setChargementPosition] = useState(false);
const [message, setMessage] = useState('');
useEffect(() => {
async function charger() {
try {
setEvenements(await obtenirEvenements());
} catch (e) {
setMessage('Impossible de charger les événements.');
}
}
charger();
}, []);
// Demande la permission, lit la position puis déplace la carte
async function centrerSurMoi() {
setChargementPosition(true);
setMessage('');
try {
const { status } = await Location.requestForegroundPermissionsAsync();
if (status !== 'granted') {
setMessage('Permission de localisation refusée.');
return;
}
const position = await Location.getCurrentPositionAsync({
accuracy: Location.Accuracy.Balanced,
});
setPositionActive(true);
carteRef.current?.animateToRegion(
{
latitude: position.coords.latitude,
longitude: position.coords.longitude,
        latitudeDelta: 0.05,
longitudeDelta: 0.05,
},
600
);
} catch (e) {
setMessage('Position introuvable. Activez la localisation du téléphone.');
} finally {
setChargementPosition(false);
}
}
return (
<View style={styles.page}>
<MapView
ref={carteRef}
style={StyleSheet.absoluteFill}
initialRegion={REGION_INITIALE}
showsUserLocation={positionActive}
userInterfaceStyle={sombre ? 'dark' : 'light'}
>
{evenements.map((e) => (
<Marker
key={e.id}
coordinate={{ latitude: e.latitude, longitude: e.longitude }}
title={e.titre}
description={e.lieu + ' — touchez pour le détail'}
pinColor={CATEGORIES[e.categorie].couleur}
onCalloutPress={() => navigation.navigate('Detail', { evenement:
e })}
/>
))}
</MapView>
<View style={[styles.pastille, { backgroundColor: c.carte, borderColor:
c.bordure }]}>
<Ionicons name="location" size={16} color={c.primaire} />
<Text style={{ color: c.texte, fontWeight: '700' }}>
{message !== '' ? message : evenements.length + ' événements sur la carte'}
</Text>
</View>
<Pressable
onPress={centrerSurMoi}
            disabled={chargementPosition}
tyle={[styles.boutonPosition, { backgroundColor: c.primaire }]}
>
{chargementPosition ? (
<ActivityIndicator color={c.surPrimaire} />
) : (
<Ionicons name="locate" size={26} color={c.surPrimaire} />
)}
</Pressable>
</View>
);
}
const styles = StyleSheet.create({
page: { flex: 1 },
pastille: {
position: 'absolute', top: 56, alignSelf: 'center',
flexDirection: 'row', alignItems: 'center', gap: 6,
paddingVertical: 10, paddingHorizontal: 16,
borderRadius: RAYON.rond, borderWidth: 1, elevation: 4,
},
boutonPosition: {
position: 'absolute', right: ESPACE.m, bottom: ESPACE.l,
width: 56, height: 56, borderRadius: 28,
alignItems: 'center', justifyContent: 'center', elevation: 5,
},
});
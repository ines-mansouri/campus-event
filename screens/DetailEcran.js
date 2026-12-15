import { useState, useEffect } from 'react';
import {
View, Text, ScrollView, ActivityIndicator, Alert, Linking, StyleSheet,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Bouton from '../components/Bouton';
import { obtenirMeteo } from '../services/meteo';
import { formaterDate } from '../utils/format';
import { CATEGORIES, RAYON, ESPACE } from '../data/themes';
// Une ligne d'information : icône, titre, valeur
function InfoLigne({ icone, titre, valeur, c }) {
return (
<View style={styles.infoLigne}>
<View style={[styles.infoIcone, { backgroundColor: c.primaireClair }]}>
<Ionicons name={icone} size={20} color={c.primaire} />
</View>
<View style={{ flex: 1 }}>
<Text style={[styles.infoTitre, { color: c.secondaire }]}>{titre}
</Text>
<Text style={[styles.infoValeur, { color: c.texte }]}>{valeur}</Text>
</View>
</View>
);
}
export default function DetailEcran({ route }) {
const { evenement } = route.params;
const { couleurs: c, estInscrit, sInscrire, seDesinscrire } = useApp();
const cat = CATEGORIES[evenement.categorie];
const inscrit = estInscrit(evenement.id);
const [meteo, setMeteo] = useState(null);
const [meteoErreur, setMeteoErreur] = useState(false);
const [enCours, setEnCours] = useState(false);
useEffect(() => {
let actif = true; // évite de modifier le state si l'écran a disparu
async function chargerMeteo() {
try {
const resultat = await obtenirMeteo(evenement.latitude,
evenement.longitude);
if (actif) setMeteo(resultat);
} catch (e) {
    if (actif) setMeteoErreur(true);
}
}
chargerMeteo();
return () => { actif = false; };
}, [evenement.id]);
async function basculerInscription() {
setEnCours(true);
try {
if (inscrit) {
await seDesinscrire(evenement.id);
} else {
const rappelOk = await sInscrire(evenement);
Alert.alert(
'Inscription confirmée',
rappelOk
? 'Un rappel vous sera envoyé avant l’événement.'
: 'Inscription enregistrée. Activez les notifications pour recevoir un rappel.'
);
}
} finally {
setEnCours(false);
}
}
function ouvrirItineraire() {
Linking.openURL(
`https://www.google.com/maps/dir/?
api=1&destination=${evenement.latitude},${evenement.longitude}`
);
}
return (
<View style={{ flex: 1, backgroundColor: c.fond }}>
<ScrollView contentContainerStyle={{ paddingBottom: ESPACE.l }}>
<View style={[styles.hero, { backgroundColor: cat.couleur }]}>
<Ionicons name={cat.icone} size={52} color="#FFFFFF" />
<Text style={styles.heroCategorie}>
{evenement.categorie.toUpperCase()}</Text>
<Text style={styles.heroTitre}>{evenement.titre}</Text>
</View>
<View style={styles.corps}>
                <InfoLigne c={c} icone="calendar-outline" titre="Date et heure"
valeur={formaterDate(evenement.date)} />
<InfoLigne c={c} icone="location-outline" titre="Lieu" valeur=
{evenement.lieu} />
<InfoLigne c={c} icone="people-outline" titre="Capacité" valeur=
{evenement.places + ' places'} />
<InfoLigne c={c} icone="person-circle-outline" titre="Organisateur"
valeur={evenement.organisateur + ' — ' + evenement.contact} />
<Text style={[styles.section, { color: c.texte }]}>À propos</Text>
<Text style={[styles.description, { color: c.secondaire }]}>
{evenement.description}</Text>
<Text style={[styles.section, { color: c.texte }]}>Météo sur
place</Text>
<View style={[styles.meteo, { backgroundColor: c.carte,
borderColor: c.bordure }]}>
{meteo ? (
<>
<Ionicons name={meteo.icone} size={34} color={c.primaire} />
<Text style={[styles.temperature, { color: c.texte }]}>
{meteo.temperature}°C</Text>
<Text style={{ color: c.secondaire }}>{meteo.texte}</Text>
</>
) : meteoErreur ? (
<Text style={{ color: c.secondaire }}>Météo indisponible pour
le moment.</Text>
) : (
<ActivityIndicator color={c.primaire} />
)}
</View>
<Text style={[styles.section, { color: c.texte
}]}>Localisation</Text>
<View style={[styles.miniCarte, { borderColor: c.bordure }]}>
<MapView
style={StyleSheet.absoluteFill}
initialRegion={{
latitude: evenement.latitude,
longitude: evenement.longitude,
latitudeDelta: 0.01,
longitudeDelta: 0.01,
}}
scrollEnabled={false}
zoomEnabled={false}
rotateEnabled={false}
                        pitchEnabled={false}
>
<Marker
coordinate={{ latitude: evenement.latitude, longitude:
evenement.longitude }}
pinColor={cat.couleur}
/>
</MapView>
</View>
<Bouton titre="Itinéraire" icone="navigate-outline"
variante="secondaire" onPress={ouvrirItineraire} />
</View>
</ScrollView>
<View style={[styles.barre, { backgroundColor: c.carte, borderTopColor:
c.bordure }]}>
<Bouton
titre={inscrit ? 'Se désinscrire' : "S'inscrire à l'événement"}
icone={inscrit ? 'close-circle-outline' : 'checkmark-circleoutline'}
variante={inscrit ? 'danger' : 'primaire'}
chargement={enCours}
onPress={basculerInscription}
/>
</View>
</View>
);
}
const styles = StyleSheet.create({
hero: { padding: ESPACE.l, paddingTop: ESPACE.xl, gap: 8 },
heroCategorie: { color: '#FFFFFFCC', fontSize: 12, fontWeight: '800',
letterSpacing: 1.5 },
heroTitre: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', lineHeight:
32 },
corps: { padding: ESPACE.m, gap: ESPACE.m },
infoLigne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
infoIcone: { width: 40, height: 40, borderRadius: RAYON.m, alignItems:
'center', justifyContent: 'center' },
infoTitre: { fontSize: 12 },
infoValeur: { fontSize: 15, fontWeight: '600' },
section: { fontSize: 18, fontWeight: '800', marginTop: ESPACE.s },
description: { fontSize: 15, lineHeight: 23 },
meteo: {
flexDirection: 'row', alignItems: 'center', gap: 12,
borderWidth: 1, borderRadius: RAYON.m, padding: ESPACE.m, minHeight: 64,
    },
temperature: { fontSize: 22, fontWeight: '800' },
miniCarte: { height: 160, borderRadius: RAYON.l, overflow: 'hidden',
borderWidth: 1 },
barre: { padding: ESPACE.m, borderTopWidth: 1 },
});

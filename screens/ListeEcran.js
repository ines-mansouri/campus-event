import { useState, useEffect, useMemo } from 'react';
import {View, Text, TextInput, FlatList, Pressable, ScrollView,RefreshControl, StyleSheet,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import EvenementCarte from '../components/EvenementCarte';
import { Chargement, Erreur, Vide } from '../components/EtatEcran';
import { obtenirEvenements } from '../services/evenements';
import { CATEGORIES, RAYON, ESPACE } from '../data/themes';
const FILTRES = ['Toutes', ...Object.keys(CATEGORIES)];
export default function ListeEcran({ navigation }) {
const { couleurs: c, utilisateur } = useApp();
// Les trois états d'un écran connecté + les données
const [evenements, setEvenements] = useState([]);
const [chargement, setChargement] = useState(true);
const [erreur, setErreur] = useState(null);
const [rafraichissement, setRafraichissement] = useState(false);
const [recherche, setRecherche] = useState('');
const [filtre, setFiltre] = useState('Toutes');
async function charger(depuisRafraichissement = false) {
if (depuisRafraichissement) setRafraichissement(true);
else setChargement(true);
setErreur(null);
try {
setEvenements(await obtenirEvenements());
} catch (e) {
setErreur(
e.message === 'Network request failed'
? 'Connexion Internet indisponible.'
: e.message
);
} finally {
setChargement(false);
setRafraichissement(false);
}
}
// [] = un seul appel, au premier affichage de l'écran
useEffect(() => {
charger();
}, []);
const affiches = useMemo(() => {const mot = recherche.trim().toLowerCase();
return evenements.filter(
(e) =>
(filtre === 'Toutes' || e.categorie === filtre) &&
(mot === '' ||
e.titre.toLowerCase().includes(mot) ||
e.lieu.toLowerCase().includes(mot))
);
}, [evenements, recherche, filtre]);
const prenom = utilisateur ? utilisateur.nom.split(' ')[0] : '';
return (
<SafeAreaView edges={['top']} style={[styles.page, { backgroundColor:
c.fond }]}>
<View style={styles.entete}>
<Text style={[styles.salut, { color: c.secondaire }]}>Bonjour
{prenom} 👋</Text>
<Text style={[styles.titre, { color: c.texte }]}>Événements du
campus</Text>
<View style={[styles.recherche, { backgroundColor: c.carte,
borderColor: c.bordure }]}>
<Ionicons name="search-outline" size={20} color={c.secondaire} />
<TextInput
style={[styles.saisie, { color: c.texte }]}
placeholder="Rechercher un événement ou un lieu"
placeholderTextColor={c.secondaire}
value={recherche}
onChangeText={setRecherche}
/>
{recherche !== '' && (
<Pressable onPress={() => setRecherche('')} hitSlop={10}>
<Ionicons name="close-circle" size={20} color={c.secondaire} />
</Pressable>
)}
</View>
<ScrollView horizontal showsHorizontalScrollIndicator={false}
contentContainerStyle={styles.filtres}>
{FILTRES.map((f) => (
<Pressable
key={f}
onPress={() => setFiltre(f)}
style={[
    styles.puce,
{ borderColor: c.bordure, backgroundColor: c.carte },
filtre === f && { backgroundColor: c.primaire, borderColor:
c.primaire },
]}
>
<Text style={{ color: filtre === f ? c.surPrimaire :
c.secondaire, fontWeight: '600' }}>
{f}
</Text>
</Pressable>
))}
</ScrollView>
</View>
{/* On traite d'abord les cas particuliers, puis on affiche la liste
*/}
{chargement ? (
<Chargement texte="Chargement des événements..." />
) : erreur ? (
<Erreur message={erreur} onReessayer={() => charger()} />
) : (
<FlatList
data={affiches}
keyExtractor={(item) => item.id}
contentContainerStyle={{ paddingBottom: ESPACE.l }}
refreshControl={
<RefreshControl
refreshing={rafraichissement}
onRefresh={() => charger(true)}
tintColor={c.primaire}
/>
}
ListEmptyComponent={
<Vide
icone="search-outline"
titre="Aucun résultat"
texte="Modifiez votre recherche ou le filtre de catégorie."
/>
}
renderItem={({ item }) => (
<EvenementCarte
evenement={item}
onPress={() => navigation.navigate('Detail', { evenement: item
})}
/>
)}
/>
)}
</SafeAreaView>
);
}
const styles = StyleSheet.create({
page: { flex: 1 },
entete: { paddingHorizontal: ESPACE.m, paddingTop: ESPACE.s },
salut: { fontSize: 14 },
titre: { fontSize: 28, fontWeight: '800', marginBottom: ESPACE.m },
recherche: {
flexDirection: 'row', alignItems: 'center', gap: 10,
borderWidth: 1, borderRadius: RAYON.m,
paddingHorizontal: 14, minHeight: 48,
},
saisie: { flex: 1, fontSize: 15 },
filtres: { gap: ESPACE.s, paddingVertical: ESPACE.m },
puce: { borderWidth: 1, borderRadius: RAYON.rond, paddingVertical: 8,
paddingHorizontal: 16 },
});
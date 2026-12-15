import { View, Text, Pressable, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Bouton from '../components/Bouton';
import { RAYON, ESPACE } from '../data/themes';
const MODES = [
{ valeur: 'auto', libelle: 'Système', icone: 'phone-portrait-outline' },
{ valeur: 'clair', libelle: 'Clair', icone: 'sunny-outline' },
{ valeur: 'sombre', libelle: 'Sombre', icone: 'moon-outline' },
];
export default function ProfilEcran() {
const {
couleurs: c, utilisateur, seDeconnecter,
modeTheme, setModeTheme, inscriptions, reinitialiser,
} = useApp();
const nom = utilisateur ? utilisateur.nom : '';
const email = utilisateur ? utilisateur.email : '';
const initiales = nom.split(' ').map((m) => m[0]).slice(0,
2).join('').toUpperCase();
const categories = new Set(inscriptions.map((e) => e.categorie)).size;
function confirmerReinitialisation() {
Alert.alert(
'Tout réinitialiser',
'Effacer la session, le thème et toutes les inscriptions ?',
[
{ text: 'Annuler', style: 'cancel' },
{ text: 'Effacer', style: 'destructive', onPress: reinitialiser },
]
);
}
const carte = [styles.carte, { backgroundColor: c.carte, borderColor:
c.bordure }];
return (
<SafeAreaView edges={['top']} style={[styles.page, { backgroundColor:
c.fond }]}>
<ScrollView contentContainerStyle={styles.contenu}>
<View style={styles.identite}>
<View style={[styles.avatar, { backgroundColor: c.primaire }]}></View>
<Text style={[styles.initiales, { color: c.surPrimaire }]}>
{initiales}</Text>
<Text style={[styles.nom, { color: c.texte }]}>{nom}</Text>
<Text style={{ color: c.secondaire }}>{email}</Text>
</View>
<View style={styles.stats}>
<View style={[...carte, styles.stat]}>
<Text style={[styles.statValeur, { color: c.primaire }]}>
{inscriptions.length}</Text>
<Text style={{ color: c.secondaire }}>Inscriptions</Text>
</View>
<View style={[...carte, styles.stat]}>
<Text style={[styles.statValeur, { color: c.primaire }]}>
{categories}</Text>
<Text style={{ color: c.secondaire }}>Catégories</Text>
</View>
</View>
<Text style={[styles.section, { color: c.secondaire
}]}>APPARENCE</Text>
<View style={[...carte, styles.modes]}>
{MODES.map((m) => {
const actif = modeTheme === m.valeur;
return (
<Pressable
key={m.valeur}
onPress={() => setModeTheme(m.valeur)}
style={[styles.mode, actif && { backgroundColor: c.primaire
}]}
>
<Ionicons name={m.icone} size={20} color={actif ?
c.surPrimaire : c.secondaire} />
<Text style={{ color: actif ? c.surPrimaire : c.secondaire,
fontWeight: '600' }}>
{m.libelle}
</Text>
</Pressable>
);
})}
</View>
<View style={{ gap: ESPACE.s, marginTop: ESPACE.l }}>
<Bouton titre="Se déconnecter" icone="log-out-outline"
                variante="secondaire" onPress={seDeconnecter} />
<Bouton titre="Tout réinitialiser" icone="trash-outline"
variante="danger" onPress={confirmerReinitialisation} />
</View>
</ScrollView>
</SafeAreaView>
);
}
const styles = StyleSheet.create({
page: { flex: 1 },
contenu: { padding: ESPACE.m, paddingBottom: ESPACE.xl },
identite: { alignItems: 'center', gap: 4, marginVertical: ESPACE.l },
avatar: { width: 84, height: 84, borderRadius: 42, alignItems: 'center',
justifyContent: 'center', marginBottom: 8 },
initiales: { fontSize: 30, fontWeight: '800' },
nom: { fontSize: 22, fontWeight: '800' },
stats: { flexDirection: 'row', gap: ESPACE.s },
stat: { flex: 1, alignItems: 'center', gap: 4 },
statValeur: { fontSize: 28, fontWeight: '800' },
carte: { borderWidth: 1, borderRadius: RAYON.l, padding: ESPACE.m },
section: { fontSize: 12, fontWeight: '800', marginTop: ESPACE.l,
marginBottom: 8, marginLeft: 4 },
modes: { flexDirection: 'row', gap: 6, padding: 6 },
mode: {
flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent:
'center',
gap: 6, paddingVertical: 12, borderRadius: RAYON.m,
},
});
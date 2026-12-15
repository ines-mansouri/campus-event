import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Badge from './Badge';
import { useApp } from '../context/AppContext';
import { CATEGORIES, RAYON, ESPACE } from '../data/themes';
import { formaterJour } from '../utils/format';
export default function EvenementCarte({ evenement, onPress }) {
const { couleurs: c, estInscrit } = useApp();
const cat = CATEGORIES[evenement.categorie];
const { jour, mois } = formaterJour(evenement.date);
return (
<Pressable
onPress={onPress}
style={({ pressed }) => [
styles.carte,
{ backgroundColor: c.carte, borderColor: c.bordure,
shadowColor: c.ombre, opacity: pressed ? 0.9 : 1 },
]}
>
<View style={[styles.date, { backgroundColor: cat.couleur }]}>
<Text style={styles.jour}>{jour}</Text>
<Text style={styles.mois}>{mois}</Text>
</View>
<View style={styles.infos}>
<Badge texte={evenement.categorie} couleur={cat.couleur} icone=
{cat.icone} />
<Text style={[styles.titre, { color: c.texte }]} numberOfLines={2}>
{evenement.titre}
</Text>
<View style={styles.ligne}>
<Ionicons name="location-outline" size={14} color={c.secondaire} />
<Text style={[styles.detail, { color: c.secondaire }]}
numberOfLines={1}>
{evenement.lieu}
</Text>
</View>
<View style={styles.ligne}>
<Ionicons name="time-outline" size={14} color={c.secondaire} />
<Text style={[styles.detail, { color: c.secondaire }]}>
{evenement.heure}</Text>
{estInscrit(evenement.id) && (
<Badge texte="Inscrit" couleur={c.succes} icone="checkmarkcircle" />
)}
</View>
</View>
</Pressable>
);
}
const styles = StyleSheet.create({
carte: {
flexDirection: 'row', borderRadius: RAYON.l, borderWidth: 1,
marginHorizontal: ESPACE.m, marginVertical: ESPACE.s,
shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08,
shadowRadius: 8, elevation: 2,
},
date: {
width: 68, alignItems: 'center', justifyContent: 'center',
borderTopLeftRadius: RAYON.l, borderBottomLeftRadius: RAYON.l,
},
jour: { color: '#FFFFFF', fontSize: 26, fontWeight: '800' },
mois: { color: '#FFFFFF', fontSize: 12, fontWeight: '700', letterSpacing: 1
},
infos: { flex: 1, padding: 14, gap: 6 },
titre: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
ligne: { flexDirection: 'row', alignItems: 'center', gap: 6 },
detail: { fontSize: 13, flexShrink: 1 },
});
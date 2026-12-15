import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RAYON } from '../data/themes';
// '22' ajouté à la couleur hexadécimale = fond très transparent de la même teinte
export default function Badge({ texte, couleur, icone }) {
return (
<View style={[styles.badge, { backgroundColor: couleur + '22' }]}>
{icone && <Ionicons name={icone} size={14} color={couleur} />}
<Text style={[styles.texte, { color: couleur }]}>{texte}</Text>
</View>
);
}
const styles = StyleSheet.create({
badge: {
flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start',
gap: 4, paddingVertical: 3, paddingHorizontal: 8, borderRadius:
RAYON.rond,
},
texte: { fontSize: 12, fontWeight: '700' },
});

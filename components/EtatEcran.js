import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Bouton from './Bouton';
import { useApp } from '../context/AppContext';
import { ESPACE } from '../data/themes';
export function Chargement({ texte = 'Chargement...' }) {
const { couleurs: c } = useApp();
return (
<View style={styles.centre}>
<ActivityIndicator size="large" color={c.primaire} />
<Text style={[styles.texte, { color: c.secondaire }]}>{texte}</Text>
</View>
);
}
export function Erreur({ message, onReessayer }) {
const { couleurs: c } = useApp();
return (
<View style={styles.centre}>
        <Ionicons name="cloud-offline-outline" size={56} color={c.danger} />
<Text style={[styles.titre, { color: c.texte }]}>Une erreur est
survenue</Text>
<Text style={[styles.texte, { color: c.secondaire }]}>{message}</Text>
{onReessayer && (
<Bouton titre="Réessayer" icone="refresh" onPress={onReessayer} />
)}
</View>
);
}
export function Vide({ icone = 'calendar-outline', titre, texte }) {
const { couleurs: c } = useApp();
return (
<View style={styles.centre}>
<Ionicons name={icone} size={56} color={c.secondaire} />
<Text style={[styles.titre, { color: c.texte }]}>{titre}</Text>
<Text style={[styles.texte, { color: c.secondaire }]}>{texte}</Text>
</View>
);
}
const styles = StyleSheet.create({
centre: { alignItems: 'center', gap: ESPACE.s, padding: ESPACE.l,
marginTop: 40 },
titre: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
texte: { fontSize: 14, textAlign: 'center', lineHeight: 21 },
});
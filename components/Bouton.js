import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RAYON } from '../data/themes';
// variante : 'primaire' (plein), 'secondaire' (contour) ou 'danger'
export default function Bouton({
titre, onPress, variante = 'primaire', icone,
chargement = false, desactive = false, style,
}) {
const { couleurs: c } = useApp();
const fond = variante === 'primaire' ? c.primaire : c.carte;
    const texte = variante === 'primaire' ? c.surPrimaire
: variante === 'danger' ? c.danger : c.texte;
const bordure = variante === 'primaire' ? c.primaire
: variante === 'danger' ? c.danger : c.bordure;
return (
<Pressable
onPress={onPress}
disabled={desactive || chargement}
style={({ pressed }) => [
styles.bouton,
{ backgroundColor: fond, borderColor: bordure,
opacity: desactive ? 0.5 : pressed ? 0.85 : 1 },
style,
]}
>
{chargement ? (
<ActivityIndicator color={texte} />
) : (
<>
{icone && <Ionicons name={icone} size={20} color={texte} />}
<Text style={[styles.texte, { color: texte }]}>{titre}</Text>
</>
)}
</Pressable>
);
}
const styles = StyleSheet.create({
bouton: {
flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
gap: 8, minHeight: 50, paddingHorizontal: 20,
borderRadius: RAYON.m, borderWidth: 1,
},
texte: { fontSize: 16, fontWeight: '700' },
});
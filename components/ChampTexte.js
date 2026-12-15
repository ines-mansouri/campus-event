import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { RAYON, ESPACE } from '../data/themes';
export default function ChampTexte({
libelle, icone, erreur, motDePasse = false, ...props
}) {
const { couleurs: c } = useApp();
const [cache, setCache] = useState(motDePasse);
const [focus, setFocus] = useState(false);
const bordure = erreur ? c.danger : focus ? c.primaire : c.bordure;
return (
<View style={styles.groupe}>
<Text style={[styles.libelle, { color: c.texte }]}>{libelle}</Text>
<View style={[styles.champ, { backgroundColor: c.carte, borderColor:
bordure }]}>
{icone && <Ionicons name={icone} size={20} color={c.secondaire} />}
            <TextInput
style={[styles.saisie, { color: c.texte }]}
placeholderTextColor={c.secondaire}
secureTextEntry={cache}
onFocus={() => setFocus(true)}
onBlur={() => setFocus(false)}
{...props}
/>
{motDePasse && (
<Pressable onPress={() => setCache(!cache)} hitSlop={10}>
<Ionicons
name={cache ? 'eye-outline' : 'eye-off-outline'}
size={20}
color={c.secondaire}
/>
</Pressable>
)}
</View>
{!!erreur && <Text style={[styles.erreur, { color: c.danger }]}>
{erreur}</Text>}
</View>
);
}
const styles = StyleSheet.create({
groupe: { marginBottom: ESPACE.m },
libelle: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
champ: {
flexDirection: 'row', alignItems: 'center', gap: 10,
borderWidth: 1.5, borderRadius: RAYON.m,
paddingHorizontal: 14, minHeight: 50,
},
saisie: { flex: 1, fontSize: 16, paddingVertical: 12 },
erreur: { fontSize: 13, marginTop: 6 },
});
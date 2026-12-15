import { useState } from 'react';
import {
View, Text, ScrollView, Pressable,
KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import ChampTexte from '../components/ChampTexte';
import Bouton from '../components/Bouton';
import { validerFormulaire } from '../utils/validation';
import { RAYON, ESPACE } from '../data/themes';
export default function ConnexionEcran() {
const { couleurs: c, seConnecter } = useApp();
const [inscription, setInscription] = useState(false); // false = connexion
const [nom, setNom] = useState('');
const [email, setEmail] = useState('');
const [motDePasse, setMotDePasse] = useState('');
const [erreurs, setErreurs] = useState({});
const [chargement, setChargement] = useState(false);
function changerMode() {
setInscription(!inscription);
setErreurs({});
}
async function soumettre() {
const resultat = validerFormulaire({ email, motDePasse, nom },
inscription);
setErreurs(resultat);
if (Object.keys(resultat).length > 0) return; // on s'arrête si une erreur
setChargement(true);
// Authentification SIMULÉE : en production, ce serait un POST vers un serveur
    await new Promise((resolve) => setTimeout(resolve, 800));
const mail = email.trim().toLowerCase();
seConnecter(mail, inscription ? nom.trim() : mail.split('@')[0]);
}
return (
<SafeAreaView style={[styles.page, { backgroundColor: c.fond }]}>
<KeyboardAvoidingView
style={{ flex: 1 }}
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
>
<ScrollView
contentContainerStyle={styles.contenu}
keyboardShouldPersistTaps="handled"
>
<View style={[styles.logo, { backgroundColor: c.primaire }]}>
<Ionicons name="calendar" size={38} color={c.surPrimaire} />
</View>
<Text style={[styles.titre, { color: c.texte }]}>Campus
Events</Text>
<Text style={[styles.sousTitre, { color: c.secondaire }]}>
{inscription
? 'Créez votre compte étudiant'
: 'Connectez-vous pour découvrir les événements du campus'}
</Text>
<View style={[styles.formulaire, { backgroundColor: c.carte,
borderColor: c.bordure }]}>
{inscription && (
<ChampTexte
libelle="Nom complet"
icone="person-outline"
placeholder="Ex : Sara Ben Ali"
value={nom}
onChangeText={setNom}
autoCapitalize="words"
erreur={erreurs.nom}
/>
)}
<ChampTexte
libelle="Adresse email"
icone="mail-outline"
placeholder="prenom.nom@universite.tn"
value={email}
onChangeText={setEmail}
                        keyboardType="email-address"
autoCapitalize="none"
autoCorrect={false}
erreur={erreurs.email}
/>
<ChampTexte
libelle="Mot de passe"
icone="lock-closed-outline"
placeholder="6 caractères minimum"
value={motDePasse}
onChangeText={setMotDePasse}
motDePasse
erreur={erreurs.motDePasse}
/>
<Bouton
titre={inscription ? 'Créer mon compte' : 'Se connecter'}
onPress={soumettre}
chargement={chargement}
/>
</View>
<Pressable onPress={changerMode} style={styles.bascule}>
<Text style={{ color: c.secondaire }}>
{inscription ? 'Déjà un compte ? ' : 'Pas encore de compte ? '}
<Text style={{ color: c.primaire, fontWeight: '700' }}>
{inscription ? 'Se connecter' : 'Créer un compte'}
</Text>
</Text>
</Pressable>
</ScrollView>
</KeyboardAvoidingView>
</SafeAreaView>
);
}
const styles = StyleSheet.create({
page: { flex: 1 },
contenu: { flexGrow: 1, justifyContent: 'center', padding: ESPACE.l },
logo: {
width: 76, height: 76, borderRadius: 24, alignSelf: 'center',
alignItems: 'center', justifyContent: 'center', marginBottom: ESPACE.m,
},
titre: { fontSize: 30, fontWeight: '800', textAlign: 'center' },
sousTitre: {
fontSize: 15, textAlign: 'center', lineHeight: 22,
marginTop: 6, marginBottom: ESPACE.l,},
formulaire: { borderWidth: 1, borderRadius: RAYON.l, padding: ESPACE.l },
bascule: { alignItems: 'center', marginTop: ESPACE.l },
});
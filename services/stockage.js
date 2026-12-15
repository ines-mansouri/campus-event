import AsyncStorage from '@react-native-async-storage/async-storage';
// Toutes nos clés commencent par le même préfixe (évite les collisions)
const PREFIXE = 'campusevents:';
export const CLES = {
SESSION: PREFIXE + 'session', // utilisateur connecté ou null
THEME: PREFIXE + 'theme', // 'auto', 'clair' ou 'sombre'
INSCRIPTIONS: PREFIXE + 'inscriptions', // tableau d'événements
};
// AsyncStorage ne conserve que du texte : on sérialise avec JSON.stringify
export async function sauvegarder(cle, valeur) {
try {
await AsyncStorage.setItem(cle, JSON.stringify(valeur));
return true;
} catch (err) {
console.warn('Sauvegarde impossible :', cle, err);
return false;
}
}
// Renvoie valeurParDefaut si la clé n'existe pas ou si le contenu est illisible
export async function lire(cle, valeurParDefaut = null) {
try {
const texte = await AsyncStorage.getItem(cle);
return texte === null ? valeurParDefaut : JSON.parse(texte);
} catch (err) {
console.warn('Lecture impossible :', cle, err);
return valeurParDefaut;
}
}
import { createContext, useContext } from 'react';
import { View, ActivityIndicator, useColorScheme } from 'react-native';
import usePersistentState from '../hooks/usePersistentState';
import { CLES } from '../services/stockage';
import { programmerRappel, annulerRappel } from '../services/notifications';
import { CLAIR, SOMBRE } from '../data/themes';
const AppContext = createContext(null);
export function AppProvider({ children }) {
// Thème du téléphone : 'light' ou 'dark'
const systeme = useColorScheme();
// Trois données persistantes, chacune sous sa propre clé
const [utilisateur, setUtilisateur, sessionPrete] =
usePersistentState(CLES.SESSION, null);
const [modeTheme, setModeTheme, themePret] =
usePersistentState(CLES.THEME, 'auto');
const [inscriptions, setInscriptions, inscriptionsPretes] =
usePersistentState(CLES.INSCRIPTIONS, []);
// 'auto' suit le téléphone ; 'clair' et 'sombre' sont des choix explicites
const sombre =
modeTheme === 'sombre' || (modeTheme === 'auto' && systeme === 'dark');
const couleurs = sombre ? SOMBRE : CLAIR;
// Tant que tout n'est pas lu sur le disque : indicateur de chargement
if (!(sessionPrete && themePret && inscriptionsPretes)) {
return (
<View style={{ flex: 1, justifyContent: 'center', backgroundColor:
couleurs.fond }}>
<ActivityIndicator size="large" color={couleurs.primaire} />
</View>
);
}
function seConnecter(email, nom) {
setUtilisateur({ email, nom });
}
function seDeconnecter() {
setUtilisateur(null);
}
function estInscrit(id) {
return inscriptions.some((e) => e.id === id);
}
// Renvoie true si le rappel a pu être programmé
async function sInscrire(evenement) {
    let rappelId = null;
let rappelOk = true;
try {
rappelId = await programmerRappel(evenement);
} catch (err) {
rappelOk = false; // l'inscription reste valable sans rappel
}
setInscriptions((anciennes) => [...anciennes, { ...evenement, rappelId
}]);
return rappelOk;
}
async function seDesinscrire(id) {
const trouve = inscriptions.find((e) => e.id === id);
if (trouve) await annulerRappel(trouve.rappelId);
setInscriptions((anciennes) => anciennes.filter((e) => e.id !== id));
}
async function reinitialiser() {
for (const e of inscriptions) await annulerRappel(e.rappelId);
setInscriptions([]);
setModeTheme('auto');
setUtilisateur(null);
}
const valeur = {
utilisateur, seConnecter, seDeconnecter,
inscriptions, estInscrit, sInscrire, seDesinscrire,
modeTheme, setModeTheme, sombre, couleurs,
reinitialiser,
};
return <AppContext.Provider value={valeur}>{children}
</AppContext.Provider>;
}
export function useApp() {
return useContext(AppContext);
}
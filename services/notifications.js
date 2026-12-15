import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
// Mode démonstration : le rappel part 10 secondes après l'inscription,
// pour pouvoir le tester. Passez MODE_DEMO à false pour un rappel réel
// une heure avant l'événement.
const MODE_DEMO = true;
const DELAI_DEMO = 10;
const AVANCE_REELLE = 60 * 60;
// Affiche la notification même si l'application est au premier plan
Notifications.setNotificationHandler({
handleNotification: async () => ({
shouldShowBanner: true,
shouldShowList: true,
shouldPlaySound: false,
shouldSetBadge: false,
}),
});
export async function programmerRappel(evenement) {
if (Platform.OS === 'android') {
await Notifications.setNotificationChannelAsync('default', {
name: 'Rappels',
importance: Notifications.AndroidImportance.DEFAULT,
});
}
const permission = await Notifications.requestPermissionsAsync();
if (permission.status !== 'granted') {
throw new Error('Permission de notification refusée.');
}
const secondes = MODE_DEMO
? DELAI_DEMO
: Math.max(5, Math.round((evenement.date - Date.now()) / 1000) -
AVANCE_REELLE);
return Notifications.scheduleNotificationAsync({
content: {
title: 'Rappel : ' + evenement.titre,
body: 'Votre événement commence bientôt — ' + evenement.lieu,
},
trigger: {
type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
seconds: secondes,
},
});
}
export async function annulerRappel(identifiant) {
if (!identifiant) return;
    try {
    await Notifications.cancelScheduledNotificationAsync(identifiant);
} catch (err) {
console.warn('Annulation du rappel impossible :', err);
}
}
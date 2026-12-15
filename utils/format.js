// "Samedi 12 décembre à 10:00"
export function formaterDate(timestamp) {
const date = new Date(timestamp);
const jour = date.toLocaleDateString('fr-FR', {
weekday: 'long', day: 'numeric', month: 'long',
});
const heure = date.toLocaleTimeString('fr-FR', {
hour: '2-digit', minute: '2-digit',
});
return jour.charAt(0).toUpperCase() + jour.slice(1) + ' à ' + heure;
}
// { jour: 12, mois: 'DÉC' } pour le bloc date des cartes
export function formaterJour(timestamp) {
const date = new Date(timestamp);
const mois = date.toLocaleDateString('fr-FR', { month: 'short' });
return { jour: date.getDate(), mois: mois.replace('.', '').toUpperCase() };
}
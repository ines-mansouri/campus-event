import { LIEUX } from '../data/lieux';
const URL_ORGANISATEURS = 'https://jsonplaceholder.typicode.com/users';
// Transforme "dans N jours à HH:MM" en date réelle (millisecondes)
function construireDate(jour, heure) {
const date = new Date();
date.setDate(date.getDate() + jour);
const [h, m] = heure.split(':').map(Number);
date.setHours(h, m, 0, 0);
return date.getTime();
}
// Renvoie la liste des événements ; lance une erreur si l'API est indisponible
export async function obtenirEvenements() {
const reponse = await fetch(URL_ORGANISATEURS);
if (!reponse.ok) {
throw new Error('Serveur indisponible (code ' + reponse.status + ')');
}
const organisateurs = await reponse.json();
return LIEUX.map((lieu, i) => {
const orga = organisateurs[i % organisateurs.length];
return {
...lieu,
id: String(i + 1),
date: construireDate(lieu.jour, lieu.heure),
organisateur: orga.name,
contact: orga.email,
};
});
}
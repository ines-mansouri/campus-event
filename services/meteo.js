const URL_METEO = 'https://api.open-meteo.com/v1/forecast';
// Traduit le code météo Open-Meteo en texte et en icône Ionicons
function decrire(code) {
if (code === 0) return { texte: 'Ciel dégagé', icone: 'sunny-outline' };
if (code <= 3) return { texte: 'Nuageux', icone: 'partly-sunny-outline' };
if (code === 45 || code === 48) return { texte: 'Brouillard', icone:
'cloud-outline' };
if (code >= 51 && code <= 67) return { texte: 'Pluie', icone: 'rainyoutline' };
if (code >= 71 && code <= 77) return { texte: 'Neige', icone: 'snowoutline' };
if (code >= 80 && code <= 82) return { texte: 'Averses', icone: 'rainyoutline' };
if (code >= 95) return { texte: 'Orage', icone: 'thunderstorm-outline' };
return { texte: 'Variable', icone: 'cloud-outline' };
}
export async function obtenirMeteo(latitude, longitude) {
const url = `${URL_METEO}?latitude=${latitude}&longitude=${longitude}`
+ '&current=temperature_2m,weather_code&timezone=auto';
const reponse = await fetch(url);
if (!reponse.ok) {
throw new Error('Météo indisponible (code ' + reponse.status + ')');
}
const donnees = await reponse.json();
return {
temperature: Math.round(donnees.current.temperature_2m),
...decrire(donnees.current.weather_code),
};
}
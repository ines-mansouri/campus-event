export function validerEmail(valeur) {
return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur.trim());
}
export function validerMotDePasse(valeur) {
return valeur.length >= 6;
}
export function validerNom(valeur) {
return valeur.trim().length >= 2;
}
// Renvoie un objet { champ: 'message' } ; l'objet est vide si tout est valide
export function validerFormulaire({ email, motDePasse, nom },
modeInscription) {
const erreurs = {};
if (!validerEmail(email)) erreurs.email = 'Adresse email invalide';
if (!validerMotDePasse(motDePasse)) erreurs.motDePasse = '6 caractères minimum';
if (modeInscription && !validerNom(nom)) {
erreurs.nom = 'Entrez votre nom (2 caractères minimum)';
}
return erreurs;
}

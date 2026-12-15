import { useState, useEffect } from 'react';
import { lire, sauvegarder } from '../services/stockage';
// Comme useState, mais la valeur est enregistrée sur l'appareil.
// Renvoie [valeur, setValeur, pret] : pret vaut false tant que la lecture
// du disque n'est pas terminée.
export default function usePersistentState(cle, valeurInitiale) {
const [valeur, setValeur] = useState(valeurInitiale);
const [pret, setPret] = useState(false);
// 1. HYDRATATION : lire le disque une seule fois, au démarrage
useEffect(() => {
let actif = true;
async function charger() {
const enregistre = await lire(cle, valeurInitiale);
if (actif) {
setValeur(enregistre);
setPret(true);
}
}
charger();
return () => { actif = false; };
}, [cle]);
// 2. SAUVEGARDE : à chaque changement, mais seulement après la lecture
// (sinon la valeur initiale écraserait les données du disque)
useEffect(() => {
if (pret) {
sauvegarder(cle, valeur);
}
}, [cle, valeur, pret]);
return [valeur, setValeur, pret];
}
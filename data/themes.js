// Deux palettes avec exactement les mêmes clés : un écran écrit c.fond
// ou c.texte sans savoir quelle palette est active
export const CLAIR = {
fond: '#F4F6FB', carte: '#FFFFFF', texte: '#0F172A', secondaire: '#64748B',
bordure: '#E2E8F0', primaire: '#4F46E5', primaireClair: '#EEF2FF',
surPrimaire: '#FFFFFF', succes: '#16A34A', danger: '#DC2626',
ombre: '#0F172A',
};
export const SOMBRE = {
fond: '#0B1020', carte: '#151B2E', texte: '#E8ECF8', secondaire: '#97A0B8',
bordure: '#252D45', primaire: '#818CF8', primaireClair: '#1E2447',
surPrimaire: '#0B1020', succes: '#4ADE80', danger: '#F87171',
ombre: '#000000',
};
// Échelle d'espacements et d'arrondis utilisée par tous les composants
export const ESPACE = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };
export const RAYON = { s: 8, m: 12, l: 16, rond: 999 };
// Catégories d'événements : une icône et une couleur chacune
export const CATEGORIES = {
Conférence: { icone: 'mic-outline', couleur: '#4F46E5' },
Atelier: { icone: 'construct-outline', couleur: '#0891B2' },
Sport: { icone: 'basketball-outline', couleur: '#16A34A' },
Culture: { icone: 'color-palette-outline', couleur: '#DB2777' },
Carrière: { icone: 'briefcase-outline', couleur: '#D97706' },
};
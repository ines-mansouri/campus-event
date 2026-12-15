import { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import EvenementCarte from '../components/EvenementCarte';
import { Vide } from '../components/EtatEcran';
import { ESPACE } from '../data/themes';
export default function InscriptionsEcran({ navigation }) {
const { couleurs: c, inscriptions } = useApp();
// Du plus proche au plus lointain
const triees = useMemo(
() => [...inscriptions].sort((a, b) => a.date - b.date),
[inscriptions]
);
return (
    <SafeAreaView edges={['top']} style={[styles.page, { backgroundColor:
c.fond }]}>
<View style={styles.entete}>
<Text style={[styles.titre, { color: c.texte }]}>Mes
inscriptions</Text>
<Text style={{ color: c.secondaire }}>
{inscriptions.length} événement(s) à venir
</Text>
</View>
<FlatList
data={triees}
keyExtractor={(item) => item.id}
contentContainerStyle={{ paddingBottom: ESPACE.l }}
ListEmptyComponent={
<Vide
icone="ticket-outline"
titre="Aucune inscription"
texte="Ouvrez un événement et touchez « S’inscrire » pour le
retrouver ici."
/>
}
renderItem={({ item }) => (
<EvenementCarte
evenement={item}
onPress={() => navigation.navigate('Detail', { evenement: item
})}
/>
)}
/>
</SafeAreaView>
);
}
const styles = StyleSheet.create({
page: { flex: 1 },
entete: { paddingHorizontal: ESPACE.m, paddingTop: ESPACE.s, paddingBottom:
ESPACE.s },
titre: { fontSize: 28, fontWeight: '800' },
});
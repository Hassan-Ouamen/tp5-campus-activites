
import { useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { activites } from '../../data/activites';
import CarteActivite from '../../components/CarteActivite';

export default function ActivitesScreen() {
  const params = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const categorie = params.categorie;
  const disponibles = params.disponibles;

  const activitesFiltrees = useMemo(() => {
    let resultat = [...activites];

    if (categorie) {
      resultat = resultat.filter(
        (item) => item.categorie === categorie.toLowerCase()
      );
    }

    if (disponibles === '1') {
      resultat = resultat.filter(
        (item) => item.placesRestantes > 0
      );
    }

    return resultat;
  }, [categorie, disponibles]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des activites</Text>

      <Text style={styles.subtitle}>
        {activitesFiltrees.length} activite(s) trouvee(s)
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}
            onPress={() => router.push(`/activites/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activite ne correspond a ce filtre.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginHorizontal: 16,
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 20,
  },
  empty: {
    textAlign: 'center',
    color: '#DC2626',
    fontSize: 16,
    marginTop: 40,
    paddingHorizontal: 20,
  },
});

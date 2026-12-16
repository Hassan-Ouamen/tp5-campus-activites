
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { Activite } from '../data/activites';

type Props = {
  activite: Activite;
  onPress: () => void;
};

export default function CarteActivite({ activite, onPress }: Props) {
  const estComplet = activite.placesRestantes === 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.titre}>{activite.titre}</Text>

        <Text style={estComplet ? styles.complet : styles.disponible}>
          {estComplet ? 'Complet' : 'Disponible'}
        </Text>
      </View>

      <Text style={styles.categorie}>
        Categorie : {activite.categorie}
      </Text>

      <Text style={styles.places}>
        Places restantes : {activite.placesRestantes}
      </Text>

      <Text style={styles.details}>Voir les details →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 7,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  titre: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172554',
    flexShrink: 1,
  },
  disponible: {
    color: '#15803D',
    fontWeight: 'bold',
  },
  complet: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
  categorie: {
    color: '#64748B',
    marginBottom: 6,
  },
  places: {
    color: '#334155',
  },
  details: {
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 12,
  },
});

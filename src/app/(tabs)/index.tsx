
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { activites } from '../../data/activites';

export default function AccueilScreen() {
  const totalActivites = activites.length;

  const activitesCompletes = activites.filter(
    (item) => item.placesRestantes === 0
  ).length;

  const activitesDisponibles = activites.filter(
    (item) => item.placesRestantes > 0
  ).length;

  const totalPlacesRestantes = activites.reduce(
    (total, item) => total + item.placesRestantes,
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bienvenue sur CampusActivites</Text>

      <Text style={styles.subtitle}>
        Decouvrez les activites organisees par la faculte.
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalActivites}</Text>
          <Text style={styles.statLabel}>Total activites</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{activitesCompletes}</Text>
          <Text style={styles.statLabel}>Activites completes</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{activitesDisponibles}</Text>
          <Text style={styles.statLabel}>Activites disponibles</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalPlacesRestantes}</Text>
          <Text style={styles.statLabel}>Places restantes</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Explorer les activites</Text>

      <Link href="/activites" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Toutes les activites</Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: '/activites',
          params: { categorie: 'atelier', disponibles: '1' },
        }}
        asChild
      >
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.buttonText}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 10,
    marginBottom: 25,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  statLabel: {
    fontSize: 13,
    color: '#475569',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 30,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#0F766E',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

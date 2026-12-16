
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { activites } from '../../data/activites';

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const activite = activites.find((item) => item.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorTitle}>
          Activite introuvable
        </Text>

        <Text style={styles.description}>
          Cette activite n'existe pas.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace('/activites')}
        >
          <Text style={styles.buttonText}>
            Retour a la liste
          </Text>
        </Pressable>
      </View>
    );
  }

  const estComplet = activite.placesRestantes === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>

      <Text style={styles.category}>
        Categorie : {activite.categorie}
      </Text>

      <Text style={styles.description}>
        {activite.description}
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.info}>
          Lieu : {activite.lieu}
        </Text>

        <Text style={styles.info}>
          Capacite : {activite.capacite}
        </Text>

        <Text style={styles.info}>
          Inscrits : {activite.inscrits}
        </Text>

        <Text style={styles.info}>
          Places restantes : {activite.placesRestantes}
        </Text>

        <Text style={estComplet ? styles.complet : styles.disponible}>
          {estComplet ? 'Complet' : 'Places disponibles'}
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/activites');
          }
        }}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 20,
    marginBottom: 12,
  },
  category: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#334155',
    lineHeight: 24,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
  },
  info: {
    fontSize: 16,
    color: '#334155',
  },
  disponible: {
    color: '#15803D',
    fontWeight: 'bold',
    fontSize: 16,
  },
  complet: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 16,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
    marginTop: 40,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});


import { View, Text, StyleSheet } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivites</Text>

      <Text style={styles.text}>
        Faculte des Sciences d'Agadir
      </Text>

      <Text style={styles.text}>
        Module : IAIL - S5
      </Text>

      <Text style={styles.info}>
        Cette application utilise des donnees locales.
        Aucune API ou base de donnees externe n'est utilisee.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 20,
  },
  text: {
    fontSize: 17,
    marginBottom: 12,
    color: '#334155',
  },
  info: {
    marginTop: 20,
    fontSize: 15,
    lineHeight: 24,
    color: '#64748B',
  },
});

import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import tips from '../data/tips';

export default function HomeScreen() {
  // Calcular tip del día según el día del mes
  const tipOfDay = useMemo(() => {
    const today = new Date().getDate();
    return tips[today % tips.length];
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IntegraTec</Text>
      <Text style={styles.subtitle}>Tip del día</Text>

      <View style={styles.card}>
        <Text style={styles.tipTitle}>{tipOfDay.title}</Text>
        <Text style={styles.tipText}>{tipOfDay.body}</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Compartir tip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#2E7D32',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  card: {
    padding: 20,
    backgroundColor: '#E8F5E9',
    borderRadius: 15,
    marginVertical: 20,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#2E7D32',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

import { ScrollView, StyleSheet, Text } from 'react-native';

export default function AcercaScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>IntegraTec</Text>
      <Text style={styles.subtitle}>Aplicación para la promoción de la Ecología Integral</Text>

      <Text style={styles.sectionTitle}>¿Qué es IntegraTec?</Text>
      <Text style={styles.paragraph}>
        IntegraTec es una aplicación educativa creada para acompañar a la comunidad universitaria
        en prácticas cotidianas que reduzcan la huella ambiental personal, inspiradas en los
        principios de la Ecología Integral presentados en el Capítulo Cuarto de la encíclica Laudato Si’.
      </Text>

      <Text style={styles.sectionTitle}>Objetivo</Text>
      <Text style={styles.paragraph}>
        Ayudar a los estudiantes a adoptar hábitos ecológicos mediante tips simples y
        recordatorios prácticos para transformar su relación con el entorno.
      </Text>

      <Text style={styles.sectionTitle}>Créditos</Text>
      <Text style={styles.paragraph}>Michael David Arias Torres</Text>
      <Text style={styles.paragraph}>Samuel Josué Urbina Espitia</Text>
      <Text style={styles.paragraph}>Profesor: Oscar Hernán Velásquez Roa</Text>
      <Text style={styles.paragraph}>Universidad Santo Tomás – Seccional Villavicencio</Text>

      <Text style={styles.sectionTitle}>Notas</Text>
      <Text style={styles.paragraph}>
        Esta versión es un MVP sin servidor. Los tips están almacenados localmente, lo que permite
        su funcionamiento sin conexión a internet.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
    marginTop: 20,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 15,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22,
  },
});

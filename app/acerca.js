import { ScrollView, StyleSheet, Text } from 'react-native';
import { font } from '../constants/typography';

export default function Acerca() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      
      <Text style={styles.title}>IntegraTec</Text>
      <Text style={styles.subtitle}>Aplicación ecológica universitaria</Text>

      <Text style={styles.section}>¿Qué es IntegraTec?</Text>
      <Text style={styles.text}>
        IntegraTec es una aplicación educativa diseñada para promover hábitos ecológicos en la 
        comunidad universitaria, inspirada en la Ecología Integral del capítulo cuarto de Laudato Si’.
      </Text>

      <Text style={styles.section}>Créditos</Text>
      <Text style={styles.text}>• Michael David Arias Torres</Text>
      <Text style={styles.text}>• Samuel Josué Urbina Espitia</Text>
      <Text style={styles.text}>• Profesor: Oscar Hernán Velásquez Roa</Text>
      <Text style={styles.text}>Universidad Santo Tomás — Villavicencio</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff" },
  title: { fontFamily: font.bold, fontSize: 30, color: "#2E7D32", marginBottom: 5 },
  subtitle: { fontFamily: font.medium, fontSize: 14, color: "#777", marginBottom: 20 },
  section: { fontFamily: font.bold, fontSize: 18, marginTop: 20, marginBottom: 10, color: "#2E7D32" },
  text: { fontFamily: font.regular, fontSize: 16, lineHeight: 22, color: "#333", marginBottom: 10 },
});

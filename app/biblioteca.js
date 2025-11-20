import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { font } from '../constants/typography';
import tips from '../data/tips';

export default function Biblioteca() {
  const [search, setSearch] = useState('');

  const filtered = tips.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Biblioteca de Tips</Text>

      <TextInput
        placeholder="Buscar tip..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flex: 1 },
  header: { fontFamily: font.bold, fontSize: 26, color: "#2E7D32", marginBottom: 15 },
  search: {
    fontFamily: font.regular,
    backgroundColor: "#F1F8E9",
    padding: 12,
    borderRadius: 12,
    borderColor: "#C5E1A5",
    borderWidth: 1,
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#E8F5E9",
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    borderColor: "#C8E6C9",
    borderWidth: 1,
  },
  title: { fontFamily: font.bold, fontSize: 18, marginBottom: 5 },
  text: { fontFamily: font.regular, fontSize: 15, lineHeight: 22 },
});

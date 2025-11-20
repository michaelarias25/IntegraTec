import { useEffect, useMemo } from 'react';
import { Animated, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { font } from '../constants/typography';
import tips from '../data/tips';

export default function Home() {

  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const tipOfDay = useMemo(() => {
    const today = new Date().getDate();
    return tips[today % tips.length];
  }, []);

  const shareTip = () => {
    Share.share({
      message: `${tipOfDay.title}\n\n${tipOfDay.body}`,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IntegraTec</Text>
      <Text style={styles.subtitle}>Tip del día</Text>

      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.cardTitle}>{tipOfDay.title}</Text>
        <Text style={styles.cardText}>{tipOfDay.body}</Text>
      </Animated.View>

      <TouchableOpacity style={styles.button} onPress={shareTip}>
        <Text style={styles.buttonText}>Compartir Tip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
  },
  title: {
    fontFamily: font.bold,
    fontSize: 32,
    color: "#2E7D32",
  },
  subtitle: {
    marginBottom: 20,
    fontFamily: font.medium,
    fontSize: 16,
    color: "#666",
  },
  card: {
    backgroundColor: "#E8F5E9",
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    marginBottom: 20,
  },
  cardTitle: {
    fontFamily: font.bold,
    fontSize: 20,
    marginBottom: 10,
  },
  cardText: {
    fontFamily: font.regular,
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontFamily: font.bold,
    color: "#fff",
    fontSize: 16,
  },
});

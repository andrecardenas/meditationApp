// Compact card used in the horizontal "Daily Meditation" list.
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function DailyMeditationCard({ item, onPress }) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      testID={`daily-card-${item.id}`}
    >
      <View style={[styles.image, { backgroundColor: item.color }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={[styles.meta, { color: colors.muted }]}>
        {item.category} · {item.duration} min
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: 150, borderRadius: 16, borderWidth: 1, padding: 10, marginRight: 12 },
  image: { height: 90, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  emoji: { fontSize: 38 },
  title: { fontSize: 14, fontWeight: '700' },
  meta: { fontSize: 12, marginTop: 2 },
});

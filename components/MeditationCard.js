// Card shown in the Home and Favorites lists. The chevron icon on the right
// is the navigation icon that opens the Detail screen.
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

export default function MeditationCard({ item, onPress }) {
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(item.id);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
      testID={`meditation-card-${item.id}`}
    >
      <View style={[styles.thumb, { backgroundColor: item.color }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

      <View style={styles.info}>
        <View style={[styles.tag, { backgroundColor: colors.background }]}>
          <Text style={[styles.tagText, { color: colors.primary }]}>{item.category}</Text>
        </View>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[styles.description, { color: colors.muted }]} numberOfLines={2}>
          {item.about}
        </Text>
        <Text style={[styles.meta, { color: colors.muted }]}>⏱ {item.duration} minutes</Text>
      </View>

      <TouchableOpacity
        onPress={() => toggleFavorite(item.id)}
        hitSlop={10}
        accessibilityLabel={favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={24} color={favorite ? colors.danger : colors.muted} />
      </TouchableOpacity>

      <Ionicons
        name="chevron-forward-circle"
        size={28}
        color={colors.primary}
        style={styles.navIcon}
        accessibilityLabel="Open details"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  thumb: { width: 72, height: 72, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 34 },
  info: { flex: 1, marginHorizontal: 12 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, marginBottom: 4 },
  tagText: { fontSize: 11, fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '700' },
  description: { fontSize: 12, marginTop: 2, lineHeight: 16 },
  meta: { fontSize: 12, marginTop: 4, fontWeight: '600' },
  navIcon: { marginLeft: 10 },
});

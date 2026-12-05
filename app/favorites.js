// FAVORITES SCREEN
// Shows favorites in the UI (front end) next to the raw value saved in
// AsyncStorage (local storage), so both can be seen in one screenshot.
import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import AuthGuard from '../components/AuthGuard';
import MeditationCard from '../components/MeditationCard';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { MEDITATIONS } from '../data/meditations';
import { getItem, STORAGE_KEYS } from '../utils/storage';

function FavoritesContent() {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();
  const { favorites } = useFavorites();
  const [storedValue, setStoredValue] = useState(null);

  const storageKey = STORAGE_KEYS.favorites(user.email);

  // Re-read local storage every time the screen is focused or favorites change.
  useFocusEffect(
    useCallback(() => {
      getItem(storageKey, []).then(setStoredValue);
    }, [storageKey, favorites])
  );

  const favoriteItems = MEDITATIONS.filter((m) => favorites.includes(m.id));

  const footer = (
    <View style={[styles.storageBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.storageTitle, { color: colors.text }]}>💾 Saved in local storage (AsyncStorage)</Text>
      <Text style={[styles.mono, { color: colors.muted }]}>key: {storageKey}</Text>
      <Text style={[styles.mono, { color: colors.text }]}>value: {JSON.stringify(storedValue)}</Text>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.list}
      data={favoriteItems}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MeditationCard item={item} onPress={() => router.push(`/meditation/${item.id}`)} />}
      ListHeaderComponent={
        <View>
          <Text style={[styles.title, { color: colors.accent }]}>My Favourite Exercises</Text>
          <Text style={[styles.heading, { color: colors.text }]}>
            Daily Meditation ({favoriteItems.length})
          </Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={{ color: colors.muted, marginBottom: 16 }}>
          No favorites yet. Tap the heart on any meditation to save it here.
        </Text>
      }
      ListFooterComponent={footer}
    />
  );
}

export default function FavoritesScreen() {
  return (
    <AuthGuard>
      <FavoritesContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 14 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  storageBox: { borderRadius: 14, borderWidth: 1, padding: 14, marginTop: 8 },
  storageTitle: { fontWeight: '700', marginBottom: 8 },
  mono: { fontFamily: 'monospace', fontSize: 12, marginTop: 2 },
});

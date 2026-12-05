// PROFILE SCREEN
// Shows the user's details plus a "Stored data" inspector that lists every
// key/value the app has saved in AsyncStorage (password hashes are masked).
import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import AuthGuard from '../components/AuthGuard';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { getAllStoredData } from '../utils/storage';

const maskHashes = (value) => value?.replace(/"passwordHash":"[a-f0-9]+"/g, '"passwordHash":"••••••"');

function ProfileContent() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const { favorites } = useFavorites();
  const [stored, setStored] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getAllStoredData().then(setStored);
    }, [])
  );

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, alignItems: 'center' }]}>
        <View style={[styles.avatar, { backgroundColor: colors.secondary }]}>
          <Text style={styles.avatarText}>{user?.username?.[0]?.toUpperCase()}</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{user?.username}</Text>
        <Text style={{ color: colors.muted }}>{user?.email}</Text>
        <Text style={{ color: colors.text, marginTop: 10 }}>❤️ {favorites.length} favorite meditations</Text>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.muted }]}>STORED DATA (ASYNCSTORAGE)</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {stored.length === 0 ? (
          <Text style={{ color: colors.muted }}>Nothing stored yet.</Text>
        ) : (
          stored.map(({ key, value }) => (
            <View key={key} style={[styles.entry, { borderBottomColor: colors.border }]}>
              <Text style={[styles.key, { color: colors.primary }]}>{key}</Text>
              <Text style={[styles.value, { color: colors.text }]}>{maskHashes(value)}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

export default function ProfileScreen() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 20 },
  avatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  avatarText: { color: '#FFFFFF', fontSize: 30, fontWeight: '700' },
  name: { fontSize: 22, fontWeight: '700' },
  sectionTitle: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, marginBottom: 8, marginLeft: 4 },
  entry: { paddingVertical: 8, borderBottomWidth: 1 },
  key: { fontFamily: 'monospace', fontSize: 12, fontWeight: '700' },
  value: { fontFamily: 'monospace', fontSize: 12, marginTop: 2 },
});

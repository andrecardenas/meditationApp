// HOME SCREEN
// Header: app logo on the top-left and the settings menu icon on the top-right.
// Body: personal greeting, daily quote (external API), category filter,
// "Popular Meditations" list and a horizontal "Daily Meditation" list.
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AuthGuard from '../components/AuthGuard';
import Logo from '../components/Logo';
import MeditationCard from '../components/MeditationCard';
import DailyMeditationCard from '../components/DailyMeditationCard';
import DailyQuote from '../components/DailyQuote';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { MEDITATIONS, CATEGORIES } from '../data/meditations';

// Picks a different set of "daily" meditations each day of the month.
function getDailyMeditations() {
  const offset = new Date().getDate() % MEDITATIONS.length;
  return [...MEDITATIONS.slice(offset), ...MEDITATIONS.slice(0, offset)].slice(0, 5);
}

function HomeContent() {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter the popular list by the selected category.
  const popular = useMemo(
    () => (activeCategory === 'All' ? MEDITATIONS : MEDITATIONS.filter((m) => m.category === activeCategory)),
    [activeCategory]
  );
  const daily = useMemo(getDailyMeditations, []);
  const openDetail = (id) => router.push(`/meditation/${id}`);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header: logo (top-left) and settings menu icon (top-right) */}
      <Stack.Screen
        options={{
          headerTitle: '',
          headerLeft: () => (
            <View style={{ paddingHorizontal: 8 }}>
              <Logo />
            </View>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={() => router.push('/settings')}
              accessibilityLabel="Open settings menu"
              testID="settings-menu-icon"
              style={{ paddingHorizontal: 8 }}
            >
              <Ionicons name="settings-outline" size={26} color={colors.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome section */}
        <Text style={[styles.greeting, { color: colors.text }]}>Hello, {user?.username}!</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Find your perfect meditation</Text>

        {/* Quote fetched from the external API */}
        <DailyQuote onSeeMore={() => router.push('/inspiration')} />

        {/* Category filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <TouchableOpacity
                key={category}
                onPress={() => setActiveCategory(category)}
                style={[styles.chip, { borderColor: colors.border, backgroundColor: active ? colors.secondary : colors.card }]}
              >
                <Text style={{ color: active ? '#FFFFFF' : colors.text, fontWeight: '600' }}>{category}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Popular meditations: tap a card or its arrow icon to open the detail screen */}
        <Text style={[styles.section, { color: colors.text }]}>Popular Meditations</Text>
        {popular.length === 0 ? (
          <Text style={{ color: colors.muted }}>No meditations in this category yet.</Text>
        ) : (
          popular.map((item) => <MeditationCard key={item.id} item={item} onPress={() => openDetail(item.id)} />)
        )}

        {/* Daily meditations: horizontal list */}
        <Text style={[styles.section, { color: colors.text, marginTop: 12 }]}>Daily Meditation</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {daily.map((item) => (
            <DailyMeditationCard key={item.id} item={item} onPress={() => openDetail(item.id)} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <AuthGuard>
      <HomeContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  greeting: { fontSize: 26, fontWeight: '700' },
  subtitle: { fontSize: 16, marginTop: 4, marginBottom: 16 },
  chips: { marginBottom: 16, flexGrow: 0 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  section: { fontSize: 19, fontWeight: '700', marginBottom: 12 },
});

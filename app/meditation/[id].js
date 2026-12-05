// DETAIL SCREEN
// Shows the selected meditation's information, with About / Instructions tabs,
// a favorite toggle and a share button.
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AuthGuard from '../../components/AuthGuard';
import PrimaryButton from '../../components/PrimaryButton';
import { getMeditationById } from '../../data/meditations';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';

const TABS = ['About', 'Instructions'];

function DetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [activeTab, setActiveTab] = useState('About');

  const meditation = getMeditationById(id);

  if (!meditation) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text, marginBottom: 12 }}>Meditation not found.</Text>
        <PrimaryButton title="Back to Home" onPress={() => router.replace('/home')} />
      </View>
    );
  }

  const favorite = isFavorite(meditation.id);

  const onShare = async () => {
    try {
      await Share.share({
        message: `Try "${meditation.title}" (${meditation.duration} min) on Calm Moments: ${meditation.about}`,
      });
    } catch (error) {
      console.log('Error sharing meditation:', error.message);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Stack.Screen
        options={{
          title: meditation.title,
          headerRight: () => (
            <TouchableOpacity onPress={onShare} accessibilityLabel="Share meditation" style={{ paddingHorizontal: 8 }}>
              <Ionicons name="share-outline" size={22} color={colors.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={[styles.hero, { backgroundColor: meditation.color }]}>
        <Text style={styles.heroEmoji}>{meditation.emoji}</Text>
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{meditation.title}</Text>
      <View style={styles.metaRow}>
        <View style={[styles.pill, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="pricetag-outline" size={14} color={colors.muted} />
          <Text style={[styles.pillText, { color: colors.text }]}>{meditation.category}</Text>
        </View>
        <View style={[styles.pill, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="time-outline" size={14} color={colors.muted} />
          <Text style={[styles.pillText, { color: colors.text }]}>{meditation.duration} min</Text>
        </View>
      </View>

      <View style={[styles.tabs, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {TABS.map((tab) => {
          const active = tab === activeTab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, active && { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: active ? colors.primaryText : colors.text, fontWeight: '700' }}>{tab}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={[styles.panel, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {activeTab === 'About' ? (
          <>
            <Text style={[styles.panelTitle, { color: colors.text }]}>About {meditation.title}</Text>
            <Text style={[styles.body, { color: colors.text }]}>{meditation.about}</Text>
          </>
        ) : (
          meditation.instructions.map((step, index) => (
            <View key={index} style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: colors.secondary }]}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={[styles.body, { color: colors.text, flex: 1 }]}>{step}</Text>
            </View>
          ))
        )}
      </View>

      {/* Footer: heart icon + Add/Remove from Favorites button (saved in AsyncStorage) */}
      <TouchableOpacity
        onPress={() => toggleFavorite(meditation.id)}
        activeOpacity={0.85}
        style={[
          styles.favoriteButton,
          favorite
            ? { borderColor: colors.danger, backgroundColor: colors.card }
            : { borderColor: colors.accent, backgroundColor: colors.accent },
        ]}
        testID="detail-favorite-button"
      >
        <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={22} color={favorite ? colors.danger : '#1F2933'} />
        <Text style={[styles.favoriteText, { color: favorite ? colors.danger : '#1F2933' }]}>
          {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function MeditationDetailScreen() {
  return (
    <AuthGuard>
      <DetailContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  hero: { height: 180, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  heroEmoji: { fontSize: 72 },
  title: { fontSize: 26, fontWeight: '700' },
  metaRow: { flexDirection: 'row', gap: 8, marginTop: 10, marginBottom: 18 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  pillText: { fontSize: 13, fontWeight: '600' },
  tabs: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, padding: 4, marginBottom: 12 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 10 },
  panel: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  panelTitle: { fontSize: 17, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 22 },
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  favoriteText: { fontSize: 16, fontWeight: '700' },
  step: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, gap: 10 },
  stepNumber: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  stepNumberText: { color: '#FFFFFF', fontWeight: '700' },
});

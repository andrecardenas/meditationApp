// DailyQuote: fetches a random quote from the DummyJSON API and shows it on
// the Home screen, with a loading indicator and an error message.
import React from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useFetch from '../hooks/useFetch';
import { RANDOM_QUOTE_URL } from '../services/quotesApi';
import { useTheme } from '../context/ThemeContext';

export default function DailyQuote({ onSeeMore }) {
  const { colors } = useTheme();
  const { data, loading, error, refetch } = useFetch(RANDOM_QUOTE_URL);

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]} testID="daily-quote">
      <View style={styles.header}>
        <Text style={[styles.label, { color: colors.primaryText }]}>✨ Quote of the day</Text>
        <TouchableOpacity onPress={refetch} accessibilityLabel="Load a new quote" hitSlop={10}>
          <Ionicons name="refresh" size={20} color={colors.primaryText} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color={colors.primaryText} style={{ marginVertical: 12 }} />
      ) : error ? (
        <Text style={[styles.quote, { color: colors.primaryText }]}>{error}</Text>
      ) : (
        <>
          <Text style={[styles.quote, { color: colors.primaryText }]}>“{data?.quote}”</Text>
          <Text style={[styles.author, { color: colors.primaryText }]}>— {data?.author}</Text>
        </>
      )}

      {onSeeMore ? (
        <TouchableOpacity onPress={onSeeMore} style={styles.more}>
          <Text style={{ color: colors.primaryText, fontWeight: '700' }}>More inspiration</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.primaryText} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 18, padding: 16, marginBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  label: { fontSize: 13, fontWeight: '700', opacity: 0.9 },
  quote: { fontSize: 16, fontStyle: 'italic', lineHeight: 23 },
  author: { marginTop: 8, fontWeight: '700', textAlign: 'right' },
  more: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 10, gap: 2 },
});

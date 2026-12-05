// API INTEGRATION SCREEN: "Daily Inspiration"
// Fetches a random quote and a list of quotes from the DummyJSON quotes API,
// with loading, error and pull-to-refresh states.
import React from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import AuthGuard from '../components/AuthGuard';
import PrimaryButton from '../components/PrimaryButton';
import ErrorBanner from '../components/ErrorBanner';
import useFetch from '../hooks/useFetch';
import { RANDOM_QUOTE_URL, quotesListUrl } from '../services/quotesApi';
import { useTheme } from '../context/ThemeContext';

function InspirationContent() {
  const { colors } = useTheme();
  const daily = useFetch(RANDOM_QUOTE_URL);
  const list = useFetch(quotesListUrl(15));

  const refreshing = daily.loading || list.loading;
  const onRefresh = () => {
    daily.refetch();
    list.refetch();
  };

  const header = (
    <View>
      <Text style={[styles.heading, { color: colors.text }]}>Quote of the moment</Text>
      <View style={[styles.featured, { backgroundColor: colors.primary }]}>
        {daily.loading ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : daily.error ? (
          <Text style={{ color: colors.primaryText }}>{daily.error}</Text>
        ) : (
          <>
            <Text style={[styles.featuredQuote, { color: colors.primaryText }]}>“{daily.data?.quote}”</Text>
            <Text style={[styles.featuredAuthor, { color: colors.primaryText }]}>— {daily.data?.author}</Text>
          </>
        )}
      </View>
      <PrimaryButton title="New quote" variant="outline" onPress={daily.refetch} />

      <Text style={[styles.heading, { color: colors.text, marginTop: 24 }]}>More inspiration</Text>
      <Text style={[styles.source, { color: colors.muted }]}>Fetched live from dummyjson.com/quotes</Text>
      <ErrorBanner message={list.error} />
      {list.loading && !list.data ? <ActivityIndicator style={{ marginVertical: 20 }} color={colors.primary} /> : null}
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
      data={list.data?.quotes ?? []}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={header}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      renderItem={({ item }) => (
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.quote, { color: colors.text }]}>“{item.quote}”</Text>
          <Text style={[styles.author, { color: colors.muted }]}>— {item.author}</Text>
        </View>
      )}
    />
  );
}

export default function InspirationScreen() {
  return (
    <AuthGuard>
      <InspirationContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  featured: { borderRadius: 18, padding: 20, minHeight: 120, justifyContent: 'center' },
  featuredQuote: { fontSize: 18, fontStyle: 'italic', lineHeight: 26 },
  featuredAuthor: { marginTop: 10, fontWeight: '700', textAlign: 'right' },
  source: { fontSize: 12, marginBottom: 12 },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  quote: { fontSize: 15, lineHeight: 22 },
  author: { marginTop: 6, fontSize: 13, fontWeight: '600' },
});

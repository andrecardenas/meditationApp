// App logo shown in the header and on the auth screens.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function Logo({ size = 'small' }) {
  const { colors } = useTheme();
  const large = size === 'large';

  return (
    <View style={styles.row} testID="app-logo">
      <View
        style={[
          styles.badge,
          { backgroundColor: colors.secondary },
          large && { width: 64, height: 64, borderRadius: 32 },
        ]}
      >
        <Text style={{ fontSize: large ? 32 : 16 }}>🍃</Text>
      </View>
      <Text style={[styles.title, { color: colors.text }, large && { fontSize: 28 }]}>Calm Moments</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700', letterSpacing: 0.3 },
});

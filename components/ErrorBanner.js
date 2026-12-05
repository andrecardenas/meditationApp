// Red banner used to show sign-up, login and API errors.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ErrorBanner({ message }) {
  const { colors } = useTheme();
  if (!message) return null;

  return (
    <View
      style={[styles.banner, { backgroundColor: colors.dangerBg, borderColor: colors.danger }]}
      accessibilityRole="alert"
    >
      <Ionicons name="alert-circle" size={20} color={colors.danger} />
      <Text style={[styles.text, { color: colors.danger }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  text: { flex: 1, fontSize: 14, fontWeight: '600' },
});

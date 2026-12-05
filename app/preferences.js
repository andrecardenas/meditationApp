// SETTINGS SCREEN ("Preferences")
// Lets the user switch between light and dark mode (saved to AsyncStorage),
// edit their display name, and see app information.
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AuthGuard from '../components/AuthGuard';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import ErrorBanner from '../components/ErrorBanner';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

function PreferencesContent() {
  const { user, updateUsername } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const [username, setUsername] = useState(user?.username ?? '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setMessage('');
    setError('');
    setSaving(true);
    try {
      await updateUsername(username);
      setMessage('Display name saved.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.muted }]}>APPEARANCE</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.row}>
          <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.label, { color: colors.text }]}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>Easier on the eyes for evening sessions</Text>
          </View>
          <Switch value={isDark} onValueChange={toggleTheme} testID="dark-mode-switch" />
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.muted }]}>ACCOUNT</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <ErrorBanner message={error} />
        {message ? <Text style={[styles.success, { color: colors.success }]}>{message}</Text> : null}
        <FormInput label="Display name" value={username} onChangeText={setUsername} autoCapitalize="none" />
        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
        <Text style={{ color: colors.muted, marginBottom: 12 }}>{user?.email}</Text>
        <PrimaryButton title="Save changes" onPress={handleSave} loading={saving} />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.muted }]}>ABOUT</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={{ color: colors.text }}>Calm Moments · Version 1.0.0</Text>
        <Text style={{ color: colors.muted, marginTop: 4 }}>A simple daily meditation companion.</Text>
      </View>
    </ScrollView>
  );
}

export default function PreferencesScreen() {
  return (
    <AuthGuard>
      <PreferencesContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, marginBottom: 8, marginLeft: 4 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { fontSize: 15, fontWeight: '700' },
  success: { fontWeight: '600', marginBottom: 10 },
});

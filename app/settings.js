// SETTINGS MENU
// Opened from the gear icon on the Home header. Shows a personal greeting,
// menu cards (each with an icon) that navigate to their screens, and a
// Logout button that clears the session and returns to the Login screen.
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AuthGuard from '../components/AuthGuard';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Menu items are defined as data so new options are easy to add.
const MENU_ITEMS = [
  { label: 'Settings', description: 'Theme and display name', icon: 'settings-outline', route: '/preferences' },
  { label: 'My Favorites', description: 'Your saved meditations', icon: 'heart-outline', route: '/favorites' },
  { label: 'Daily Reminders', description: 'Schedule meditation reminders', icon: 'alarm-outline', route: '/notifications' },
  { label: 'Profile', description: 'Your account and stored data', icon: 'person-circle-outline', route: '/profile' },
  { label: 'Daily Inspiration', description: 'Quotes from an online API', icon: 'sparkles-outline', route: '/inspiration' },
];

function SettingsMenuContent() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  // Clears the session from AsyncStorage and goes back to Login
  // (replace, so the back button can't reopen protected screens).
  const doLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      // Alert buttons are not supported on web, so use the browser confirm dialog.
      if (window.confirm('Are you sure you want to log out?')) doLogout();
      return;
    }
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: doLogout },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      {/* Personalized greeting */}
      <Text style={[styles.greeting, { color: colors.text }]}>Hello {user?.username}!</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>Would you like to change any settings?</Text>

      {/* Menu cards */}
      {MENU_ITEMS.map((item) => (
        <TouchableOpacity
          key={item.label}
          onPress={() => router.push(item.route)}
          activeOpacity={0.85}
          style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
          testID={`menu-${item.label}`}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.background }]}>
            <Ionicons name={item.icon} size={24} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardLabel, { color: colors.text }]}>{item.label}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>{item.description}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </TouchableOpacity>
      ))}

      {/* Logout */}
      <TouchableOpacity
        onPress={handleLogout}
        style={[styles.logout, { backgroundColor: colors.dangerBg, borderColor: colors.danger }]}
        testID="menu-logout"
      >
        <Ionicons name="arrow-back" size={22} color={colors.danger} />
        <Text style={[styles.logoutText, { color: colors.danger }]}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function SettingsMenuScreen() {
  return (
    <AuthGuard>
      <SettingsMenuContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  greeting: { fontSize: 26, fontWeight: '700' },
  subtitle: { fontSize: 15, marginTop: 4, marginBottom: 20 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardLabel: { fontSize: 16, fontWeight: '700' },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, borderRadius: 16, borderWidth: 1.5, marginTop: 12 },
  logoutText: { fontSize: 16, fontWeight: '700' },
});

// Local storage layer. Everything the app persists goes through this file,
// using AsyncStorage (which maps to window.localStorage on the web).
import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  USERS: 'calm_users',
  SESSION: 'calm_session',
  THEME: 'calm_theme',
  favorites: (email) => `calm_favorites_${email}`,
  reminders: (email) => `calm_reminders_${email}`,
};

export async function getItem(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.log(`Error reading ${key} from storage:`, error);
    return fallback;
  }
}

export async function setItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log(`Error saving ${key} to storage:`, error);
    throw error;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log(`Error removing ${key} from storage:`, error);
  }
}

// ---- Users and session ----
export const getUsers = () => getItem(STORAGE_KEYS.USERS, []);
export const saveUsers = (users) => setItem(STORAGE_KEYS.USERS, users);

export const getSession = () => getItem(STORAGE_KEYS.SESSION, null);
export const saveSession = (user) => setItem(STORAGE_KEYS.SESSION, user);
export const clearSession = () => removeItem(STORAGE_KEYS.SESSION);

// ---- Favorites (stored per user) ----
export const getFavorites = (email) => getItem(STORAGE_KEYS.favorites(email), []);
export const saveFavorites = (email, ids) => setItem(STORAGE_KEYS.favorites(email), ids);

// ---- Preferences ----
export const getTheme = () => getItem(STORAGE_KEYS.THEME, 'light');
export const saveTheme = (theme) => setItem(STORAGE_KEYS.THEME, theme);

// ---- Daily reminders (stored per user) ----
export const getReminders = (email) => getItem(STORAGE_KEYS.reminders(email), []);
export const saveReminders = (email, reminders) => setItem(STORAGE_KEYS.reminders(email), reminders);

// Returns every key the app has stored, used by the "Stored data" inspector.
export async function getAllStoredData() {
  try {
    const keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith('calm_'));
    const pairs = await AsyncStorage.multiGet(keys);
    return pairs.map(([key, value]) => ({ key, value }));
  } catch (error) {
    console.log('Error reading stored data:', error);
    return [];
  }
}

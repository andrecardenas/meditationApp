// DAILY REMINDERS (NOTIFICATIONS) SCREEN
// Users pick a date on the calendar, enter a time (HH:MM) and add a reminder.
// Each reminder schedules a notification, is saved in AsyncStorage, and is
// listed under "All Reminders" with a Delete button. A test button sends a
// notification after 5 seconds.
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AuthGuard from '../components/AuthGuard';
import Calendar from '../components/Calendar';
import PrimaryButton from '../components/PrimaryButton';
import ErrorBanner from '../components/ErrorBanner';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { getReminders, saveReminders } from '../utils/storage';
import {
  requestNotificationPermission,
  scheduleReminderNotification,
  cancelReminderNotification,
  sendTestNotification,
} from '../utils/notifications';

const TIME_REGEX = /^([01]?\d|2[0-3]):([0-5]\d)$/;

function RemindersContent() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const [reminders, setReminders] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [time, setTime] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  // Load saved reminders and keep only the ones still in the future.
  useEffect(() => {
    (async () => {
      const stored = await getReminders(user.email);
      const upcoming = stored.filter((r) => new Date(r.triggerDate) > new Date());
      setReminders(upcoming);
      if (upcoming.length !== stored.length) await saveReminders(user.email, upcoming);
    })();
  }, [user.email]);

  const showMessage = (message, isError = false) => {
    setStatus(isError ? '' : message);
    setError(isError ? message : '');
  };

  const handleAddReminder = async () => {
    // Validate the selected date and the typed time.
    if (!selectedDate) return showMessage('Please select a date on the calendar.', true);
    const match = time.trim().match(TIME_REGEX);
    if (!match) return showMessage('Please enter a valid time in HH:MM format, for example 20:30.', true);

    const [year, month, day] = selectedDate.split('-').map(Number);
    const triggerDate = new Date(year, month - 1, day, Number(match[1]), Number(match[2]), 0, 0);
    if (triggerDate <= new Date()) return showMessage('Please choose a time in the future.', true);

    const granted = await requestNotificationPermission();
    if (!granted) {
      return showMessage('Notification permission was denied. Allow notifications in your settings to get reminders.', true);
    }

    try {
      const reminder = {
        id: Date.now().toString(),
        date: selectedDate,
        time: `${match[1].padStart(2, '0')}:${match[2]}`,
        description: 'Reminder: time for your daily meditation!',
        triggerDate: triggerDate.toISOString(),
      };
      reminder.notificationId = await scheduleReminderNotification(reminder);

      const updated = [...reminders, reminder].sort((a, b) => new Date(a.triggerDate) - new Date(b.triggerDate));
      setReminders(updated);
      await saveReminders(user.email, updated);
      setTime('');
      showMessage(`Reminder added for ${reminder.date} at ${reminder.time}.`);
    } catch (err) {
      showMessage(`Error adding reminder: ${err.message}`, true);
    }
  };

  const deleteReminder = async (id) => {
    const reminder = reminders.find((r) => r.id === id);
    await cancelReminderNotification(reminder?.notificationId);
    const updated = reminders.filter((r) => r.id !== id);
    setReminders(updated);
    await saveReminders(user.email, updated);
    showMessage('Reminder deleted.');
  };

  const handleTest = async () => {
    const granted = await requestNotificationPermission();
    if (!granted) return showMessage('Notification permission was denied.', true);
    await sendTestNotification(5);
    showMessage('Test notification will appear in 5 seconds.');
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <ErrorBanner message={error} />
      {status ? <Text style={[styles.status, { color: colors.success }]}>{status}</Text> : null}

      {/* Calendar to pick the date */}
      <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      {/* Time input */}
      <Text style={[styles.label, { color: colors.text }]}>Reminder time</Text>
      <TextInput
        value={time}
        onChangeText={setTime}
        placeholder="Enter Time (HH:MM)"
        placeholderTextColor={colors.muted}
        keyboardType="numbers-and-punctuation"
        maxLength={5}
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        testID="reminder-time-input"
      />

      {/* Selected date and time */}
      <View style={[styles.selection, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={{ color: colors.text }}>
          Selected Date: <Text style={styles.bold}>{selectedDate ?? 'None'}</Text>
        </Text>
        <Text style={{ color: colors.text }}>
          Selected Time: <Text style={styles.bold}>{TIME_REGEX.test(time.trim()) ? time.trim() : 'None'}</Text>
        </Text>
      </View>

      <PrimaryButton title="Add Reminder" onPress={handleAddReminder} testID="add-reminder" />
      <PrimaryButton title="Send test notification" variant="outline" onPress={handleTest} testID="test-notification" />

      {/* All reminders */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>All Reminders</Text>
      {reminders.length === 0 ? (
        <Text style={{ color: colors.muted }}>No reminders yet.</Text>
      ) : (
        reminders.map((item) => (
          <View key={item.id} style={[styles.reminder, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="alarm-outline" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.bold, { color: colors.text }]}>{item.description}</Text>
              <Text style={{ color: colors.muted, marginTop: 2 }}>
                {item.date} - {item.time}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => deleteReminder(item.id)}
              style={[styles.deleteButton, { backgroundColor: colors.danger }]}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

export default function NotificationsScreen() {
  return (
    <AuthGuard>
      <RemindersContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  status: { fontWeight: '600', marginBottom: 12 },
  label: { fontSize: 15, fontWeight: '700', marginTop: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  selection: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 12, gap: 4 },
  bold: { fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 24, marginBottom: 10 },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  deleteButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  deleteText: { color: '#FFFFFF', fontWeight: '700' },
});

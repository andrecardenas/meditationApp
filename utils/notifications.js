// Notification helpers. On a phone they use expo-notifications; on the web
// they fall back to the browser's Notification API with a timer.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

const isWeb = Platform.OS === 'web';

// Show notifications as banners even when the app is open (mobile).
export function configureNotificationHandler() {
  if (isWeb) return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// Ask the user for permission to show notifications.
export async function requestNotificationPermission() {
  if (isWeb) {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    if (window.Notification.permission === 'granted') return true;
    const result = await window.Notification.requestPermission();
    return result === 'granted';
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Meditation reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Schedules a reminder notification for a specific date and time.
// Returns an id that can be used to cancel it later.
export async function scheduleReminderNotification(reminder) {
  const triggerDate = new Date(reminder.triggerDate);
  const title = 'Time for your meditation 🍃';
  const body = reminder.description;

  if (isWeb) {
    const delay = triggerDate.getTime() - Date.now();
    const timeoutId = setTimeout(() => {
      new window.Notification(title, { body });
    }, Math.max(delay, 0));
    return `web-${timeoutId}`;
  }

  return Notifications.scheduleNotificationAsync({
    content: { title, body, data: { screen: '/home' } },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
      channelId: 'reminders',
    },
  });
}

// Sends a test notification a few seconds from now.
export async function sendTestNotification(seconds = 5) {
  const title = 'Calm Moments test notification ✅';
  const body = 'Notifications are working. Breathe in, breathe out.';

  if (isWeb) {
    setTimeout(() => new window.Notification(title, { body }), seconds * 1000);
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      channelId: 'reminders',
    },
  });
}

// Cancels a previously scheduled reminder notification.
export async function cancelReminderNotification(notificationId) {
  if (!notificationId) return;
  if (String(notificationId).startsWith('web-')) {
    clearTimeout(Number(String(notificationId).replace('web-', '')));
    return;
  }
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

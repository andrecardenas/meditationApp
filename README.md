# 🍃 Calm Moments

A React Native (Expo) meditation app that helps people build a short daily mindfulness habit. This is the final project for the Coursera **Mobile App Development Capstone Project**.

## Features

| Feature | Where it lives |
|---|---|
| Sign up with username, email and password, with validation and error messages | `app/signup.js` |
| Log in with email and password, with error messages | `app/login.js` |
| Session, accounts and hashed passwords | `context/AuthContext.js` |
| Home screen: logo (top-left), settings icon (top-right), greeting, daily quote, Popular and Daily Meditation lists | `app/home.js` |
| Detail screen with About and Instructions tabs, favorite and share | `app/meditation/[id].js` |
| Local storage (AsyncStorage) for users, session, favorites, theme and reminders | `utils/storage.js` |
| Favorites screen showing UI data and the stored value side by side | `app/favorites.js` |
| Profile screen with a stored-data inspector | `app/profile.js` |
| External API integration (DummyJSON Quotes) with loading, error and refresh | `hooks/useFetch.js`, `components/DailyQuote.js`, `app/inspiration.js` |
| Settings menu (greeting, Settings, My Favorites, Daily Reminders, Profile, Logout) opened from the gear icon on Home | `app/settings.js` |
| Settings screen: dark mode and display name | `app/preferences.js` |
| Daily Reminders: calendar, time input, reminder list with delete, scheduled and test notifications | `utils/notifications.js`, `app/notifications.js` |
| User stories | `meditation_user_stories.md` |

## Tech stack

- React Native with Expo and Expo Router (file-based stack navigation)
- AsyncStorage for local persistence
- expo-notifications for local notifications
- expo-crypto to hash passwords (SHA-256)
- Context API for auth, theme and favorites state
- DummyJSON Quotes API: https://dummyjson.com/quotes

## Getting started

Requirements: Node.js 20 or newer, and the **Expo Go** app on your phone (for notifications).

```bash
npm install expo@latest
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar @react-native-async-storage/async-storage expo-notifications expo-crypto @expo/vector-icons react-dom react-native-web
npx expo start
```

Then press `w` to open the web version, or scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Project structure

```
app/                 Screens (Expo Router)
  _layout.js         Providers and stack navigator
  index.js           Redirects to Home or Sign Up
  signup.js          Sign Up screen
  login.js           Login screen
  home.js            Home screen
  meditation/[id].js Detail screen
  favorites.js       Favorites screen
  profile.js         Profile and stored data
  inspiration.js     API screen
  settings.js        Settings menu
  preferences.js     Settings screen
  notifications.js   Daily Reminders (notifications) screen
components/          Reusable UI components
context/             Auth, Theme and Favorites providers
hooks/useFetch.js    API fetching hook
services/quotesApi.js API URLs
utils/               Storage, validation, hashing, notifications
data/meditations.js  Meditation catalogue
constants/theme.js   Colors, font weights and sizes
```

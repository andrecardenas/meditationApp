# Calm Moments: User Stories

Calm Moments is a React Native (Expo) meditation app that helps people build a short daily mindfulness habit.

---

## 1. User Registration (Sign Up)

**As a** new user, **I want** to create an account with a username, email and password, **so that** I can access the app and keep my favorites and settings.

**Acceptance criteria**
- The Sign Up screen shows Username, Email and Password fields, a **Sign Up** button and a link to the Login screen.
- All fields are required: the username needs at least 3 characters, the email must be valid and the password needs at least 6 characters.
- If a field is invalid or the email is already registered, a clear error message is shown.
- After signing up successfully, I am taken to the Home screen.

## 2. User Login

**As a** returning user, **I want** to log in with my email and password, **so that** I can get back to my meditations and saved data.

**Acceptance criteria**
- The Login screen shows Email and Password fields, a **Log In** button, a **Sign Up** button and a sign-up link.
- Wrong or missing credentials show an error message.
- After a successful login, I am taken to the Home screen.
- My session is remembered, so I don't need to log in every time I open the app.

## 3. Home Screen

**As a** logged-in user, **I want** to see a home screen with the app logo, a personal greeting and a list of meditations, **so that** I can quickly choose a session.

**Acceptance criteria**
- The header shows the Calm Moments logo and a settings icon.
- The screen greets me by username.
- Meditations are listed with their title, category and duration, and can be filtered by category.

## 4. Meditation Detail Screen

**As a** user, **I want** to tap a meditation and see its details, **so that** I know what it is about and how to practice it.

**Acceptance criteria**
- Each meditation card has a navigation icon that opens the Detail screen.
- The Detail screen shows the title, category, duration and two tabs: **About** and **Instructions**.
- I can go back to the Home screen with the back button.

## 5. Favorites and Profile

**As a** user, **I want** to save meditations as favorites and see them on one page, **so that** I can find my go-to sessions quickly.

**Acceptance criteria**
- I can add or remove a favorite with the heart icon on a card or on the Detail screen.
- The Favorites screen lists all my favorites.
- Favorites are saved in local storage and are still there after I close and reopen the app.
- The Profile screen shows my username, email, number of favorites and the data stored locally.

## 6. External API Integration (Daily Inspiration)

**As a** user, **I want** to read inspirational quotes fetched from the internet, **so that** I get fresh motivation every day.

**Acceptance criteria**
- The Daily Inspiration screen fetches quotes from an external API (DummyJSON Quotes).
- A loading indicator appears while data is being fetched.
- If the request fails, an error message is shown.
- I can load a new quote and pull to refresh the list.

## 7. Settings Menu

**As a** user, **I want** a settings menu that I can open from the Home screen, **so that** I can reach my profile, favorites, preferences and notifications.

**Acceptance criteria**
- A settings (gear) icon is shown in the Home screen header.
- The menu lists Profile, Favorites, Preferences, Notifications and Daily Inspiration, plus a **Log Out** option.
- Tapping an item opens the matching screen, and Log Out returns me to the Login screen.

## 8. Settings Screen (Preferences)

**As a** user, **I want** a settings screen where I can change the app's appearance and my display name, **so that** the app fits my preferences.

**Acceptance criteria**
- I can switch between light and dark mode, and the change applies to the whole app immediately.
- I can edit and save my display name.
- My preferences are saved and kept after restarting the app.

## 9. Notifications

**As a** user, **I want** to set a daily reminder to meditate, **so that** I build a consistent habit.

**Acceptance criteria**
- I can turn a daily reminder on or off and choose its time.
- The app asks for notification permission only when I turn reminders on.
- I can send a test notification to confirm notifications work.
- My reminder settings are saved in local storage.

# Meditation User Story

User stories for **Calm Moments**, a React Native (Expo) meditation app with login and registration, a home page of meditations, detailed exercise pages, favorites, sharing, daily reminders, logout and light/dark mode.

---

## 1. User Registration

**Title:** Register a new account

As a user, I want to register by entering my username, email, and password, so that I can create an account.

**Acceptance Criteria:**
1. Users can enter valid details and tap **Sign Up** to create an account.
2. An error message is shown if any input is invalid or missing (for example, an invalid email, a short password, or an email that is already registered).
3. User details are saved in local storage after registration and used for authentication during login, so the data persists between sessions.

**Story Points:** 3

---

## 2. User Login

**Title:** Log in to an existing account

As a user, I want to log in using my email and password, so that I can access my account.

**Acceptance Criteria:**
1. Users can log in with correct credentials and are redirected to the home screen.
2. An error message is displayed for incorrect credentials.
3. Error messages are displayed for missing fields on login attempts.
4. A link and a button let users switch to the Sign Up screen.

**Story Points:** 3

---

## 3. Homepage

**Title:** Personalized home page

As a user, I want a personalized greeting, popular meditation cards, a daily featured section and clear navigation icons, so that I feel welcomed and can quickly find a session.

**Acceptance Criteria:**
1. Display "Hello, [username]!" followed by the title "Find your perfect meditation."
2. Display popular meditation cards with an image, title, description, category (such as Sleep, Focus, Stress or Breathing) and duration.
3. Display a horizontal "Daily Meditation" list and a quote of the day fetched from an external API.
4. Display a logo in the top-left corner and a settings icon in the top-right corner.

**Story Points:** 5

---

## 4. Meditation Detail Screen

**Title:** View meditation details

As a user, I want to open a meditation and see its details, so that I understand its benefits and know how to practice it.

**Acceptance Criteria:**
1. A large banner image is shown at the top, followed by the title, category and duration.
2. An **About** tab shows a description of the exercise and its benefits.
3. An **Instructions** tab shows step-by-step guidance on posture and breathing.
4. An **Add to Favorites** button is shown at the bottom, and back and share icons are shown at the top.

**Story Points:** 5

---

## 5. Add to Favorites

**Title:** Save and manage favorite meditations

As a user, I want to add meditations to my Favorites and see them on a "My Favorites" screen, so that I can quickly return to the sessions I like.

**Acceptance Criteria:**
1. An outlined heart with the text "Add to Favorites" shows that an item is not yet a favorite.
2. Tapping it adds the item, fills the heart and changes the text to "Remove from Favorites"; tapping again removes it.
3. The "My Favorites" screen lists saved items with their title, category and duration, and tapping one opens its details.
4. Favorites are saved in local storage and are still there after reopening the app.

**Story Points:** 3

---

## 6. Daily Reminders (Notifications)

**Title:** Schedule meditation reminders

As a user, I want to select a date and time and add a reminder, so that I get a notification and build a consistent habit.

**Acceptance Criteria:**
1. A calendar shows the current month, with arrows to move between months.
2. Users can enter a time (HH:MM); the screen shows "Selected Date" and "Selected Time" (or "None").
3. Tapping **Add Reminder** schedules a notification for a future date and time.
4. An "All Reminders" list shows each reminder with its date and time and a red **Delete** button.

**Story Points:** 5

---

## 7. Share Exercises

**Title:** Share a meditation

As a user, I want to easily share recommended exercises with friends or family, so that I can help others discover helpful activities.

**Acceptance Criteria:**
1. A clear share icon is shown on the exercise detail page.
2. Users can share an exercise through the device's share options (social media, email or messaging apps).

**Story Points:** 2

---

## 8. Logout

**Title:** Log out securely

As a user, I want a clear and visible logout button, so that I can easily log out of my account when I'm done using the app.

**Acceptance Criteria:**
1. A clear and visible **Logout** button is shown in the settings menu.
2. Tapping the button logs the user out and redirects them to the login page.
3. User session data is cleared on logout to ensure secure access.

**Story Points:** 2

---

## 9. Change Settings (Theme)

**Title:** Switch between light and dark mode

As a user, I want to switch between light and dark themes, so that I can reduce eye strain and customize the app's visual experience.

**Acceptance Criteria:**
1. A "Theme" switch is provided in the Settings screen for light and dark mode.
2. Users can switch between light and dark mode seamlessly.
3. The theme changes immediately across the whole app without refreshing or restarting, and the choice is saved.

**Story Points:** 2

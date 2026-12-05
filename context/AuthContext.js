// Authentication: sign up, log in, log out and the current session.
// Accounts and the session are persisted locally with AsyncStorage.
import React, { createContext, useContext, useEffect, useState } from 'react';
import { getUsers, saveUsers, getSession, saveSession, clearSession } from '../utils/storage';
import { hashPassword } from '../utils/hash';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the session when the app starts so returning users skip login.
  useEffect(() => {
    (async () => {
      const session = await getSession();
      setUser(session);
      setLoading(false);
    })();
  }, []);

  async function signup({ username, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await getUsers();

    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please log in instead.');
    }
    if (users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase())) {
      throw new Error('This username is already taken. Please choose another one.');
    }

    const newUser = {
      id: Date.now().toString(),
      username: username.trim(),
      email: normalizedEmail,
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    await saveUsers([...users, newUser]);

    const sessionUser = { id: newUser.id, username: newUser.username, email: newUser.email };
    await saveSession(sessionUser);
    setUser(sessionUser);
    return sessionUser;
  }

  async function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await getUsers();
    const found = users.find((u) => u.email === normalizedEmail);
    const passwordHash = await hashPassword(password);

    if (!found || found.passwordHash !== passwordHash) {
      throw new Error('Invalid email or password. Please try again.');
    }

    const sessionUser = { id: found.id, username: found.username, email: found.email };
    await saveSession(sessionUser);
    setUser(sessionUser);
    return sessionUser;
  }

  async function updateUsername(newUsername) {
    if (!user) return;
    const trimmed = newUsername.trim();
    if (trimmed.length < 3) throw new Error('Username must be at least 3 characters.');

    const users = await getUsers();
    const updatedUsers = users.map((u) => (u.email === user.email ? { ...u, username: trimmed } : u));
    await saveUsers(updatedUsers);

    const updatedSession = { ...user, username: trimmed };
    await saveSession(updatedSession);
    setUser(updatedSession);
  }

  async function logout() {
    await clearSession();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, updateUsername }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

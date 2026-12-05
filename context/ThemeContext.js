// App-wide light/dark theme, persisted in AsyncStorage.
import React, { createContext, useContext, useEffect, useState } from 'react';
import { lightColors, darkColors } from '../constants/theme';
import { getTheme, saveTheme } from '../utils/storage';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    getTheme().then((saved) => setTheme(saved === 'dark' ? 'dark' : 'light'));
  }, []);

  const toggleTheme = async () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    await saveTheme(next);
  };

  const colors = theme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

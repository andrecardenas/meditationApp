// Favorite meditations for the logged-in user, persisted in AsyncStorage
// under the key calm_favorites_<email>.
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getFavorites, saveFavorites } from '../utils/storage';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  // Load the current user's favorites whenever the user changes.
  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }
    getFavorites(user.email).then(setFavorites);
  }, [user]);

  const toggleFavorite = async (id) => {
    if (!user) return;
    const updated = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
    setFavorites(updated);
    await saveFavorites(user.email, updated);
  };

  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);

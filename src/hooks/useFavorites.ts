import { useState, useEffect } from 'react';
import { useAuthContext } from '@/lib/auth-provider';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const { user } = useAuthContext();

  useEffect(() => {
    if (user) {
      // Load user-specific favorites
      const userFavorites = localStorage.getItem(`favorites_${user.id}`);
      if (userFavorites) {
        setFavorites(JSON.parse(userFavorites));
      } else {
        setFavorites([]);
      }
    } else {
      // Clear favorites when logged out
      setFavorites([]);
    }
  }, [user]);

  const addFavorite = (documentId: string) => {
    if (!user) return;
    
    const newFavorites = [...favorites, documentId];
    setFavorites(newFavorites);
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(newFavorites));
  };

  const removeFavorite = (documentId: string) => {
    if (!user) return;
    
    const newFavorites = favorites.filter(id => id !== documentId);
    setFavorites(newFavorites);
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(newFavorites));
  };

  const toggleFavorite = (documentId: string) => {
    if (favorites.includes(documentId)) {
      removeFavorite(documentId);
    } else {
      addFavorite(documentId);
    }
  };

  const isFavorite = (documentId: string) => {
    return favorites.includes(documentId);
  };

  const clearFavorites = () => {
    if (!user) return;
    
    setFavorites([]);
    localStorage.removeItem(`favorites_${user.id}`);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites
  };
}
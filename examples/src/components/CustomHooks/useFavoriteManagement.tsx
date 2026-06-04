import { useState, useEffect } from 'react';
import { useFavorite } from '../../context/Favorite/FavoriteProvider';
import { useAuth } from '../../context/auth/AuthProvider';
import useLocalStorageCrypto from './useLocalStorageCrypto';

const useFavoritesManagement = (
  id: string,
  isFavorite: boolean,
  setIsFavorite: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const { favorite, setFavorite } = useFavorite();
  console.log('favorite', favorite);
  const productId = id ?? '';
  const { user } = useAuth();
  const { encryptAndStore, retrieveAndDecrypt } = useLocalStorageCrypto();
  // Function to check if product is in favorite and update state
  const updateFavoritesStatus = () => {
    const inFavorites = favorite.includes(productId);

    setIsFavorite(inFavorites);
  };

  // Update isFavorite whenever favorite or productId changes
  useEffect(() => {
    updateFavoritesStatus();
  }, [favorite, productId]);

  // Function to toggle product in favorite
  const toggleFavorite = () => {
    let newFavorites: string[];
    if (isFavorite) {
      newFavorites = favorite.filter((id) => id !== productId);
    } else {
      newFavorites = [...favorite, productId];
    }
    encryptAndStore('favorite', newFavorites);
    setFavorite(newFavorites);
    updateFavoritesStatus();
  };

  return { isFavorite, toggleFavorite, favorite, setFavorite };
};

export default useFavoritesManagement;

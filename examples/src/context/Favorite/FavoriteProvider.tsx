/* eslint-disable @typescript-eslint/no-empty-function */
import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
  useMemo,
} from 'react';
import { useAuth } from '../../context/auth/AuthProvider'; // Adjust the import path as necessary
import { updateUser } from '../../services/user/updateUserService';
import { updateFavorite } from '../../services/user/updateFavorite';
import useLocalStorageCrypto from '../../components/CustomHooks/useLocalStorageCrypto';
import { userExists } from '../../services/user/userExistsService';
import { useQuery } from 'react-query';
import { getUserById } from '../../services/user/getUserByIdService';

interface FavoriteContextType {
  favorite: string[];
  setFavorite: React.Dispatch<React.SetStateAction<string[]>>;
  deleteFromFavorite: (productId: string) => void;
  mergeFavorite: (localFavorite: string[], userFavorite: string[]) => void;
  toggleFavoriteItem: (productId: string) => void;
}

const FavoriteContext = createContext<FavoriteContextType>({
  favorite: [],
  setFavorite: () => {},
  deleteFromFavorite: () => {},
  mergeFavorite: () => {},
  toggleFavoriteItem: () => {},
});

export const FavoriteProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [favorite, setFavorite] = useState<string[]>([]);
  const { user, idToken } = useAuth();
  const { encryptAndStore, retrieveAndDecrypt } = useLocalStorageCrypto();

  const {
    data: userData,
    isLoading,
    error,
  } = useQuery('userData', () => getUserById(user?.uid ?? '', idToken ?? ''), {
    enabled: !!user && !!idToken,
  });

  useEffect(() => {
    if (!userData) {
      const favoriteData = retrieveAndDecrypt('favorite');
      if (favoriteData) {
        setFavorite(favoriteData);
      }
    }
  }, []);

  useEffect(() => {
    if (userData) {
      const localFavorite = retrieveAndDecrypt('favorite');
      if (localFavorite) {
        if (localFavorite === userData.favorite) {
          return;
        }
        const mergedFavorite = mergeFavorite(localFavorite, userData.favorite);
        setFavorite(mergedFavorite);
        localStorage.removeItem('favorite');
      } else {
        setFavorite(userData.favorite);
      }
    }
  }, [userData]);

  useEffect(() => {
    if (user && idToken && favorite) {
      updateFavorite(user.uid, idToken, favorite);
    }
  }, [favorite, user, idToken, userData, isLoading]);

  const mergeFavorite = (
    localFavorite: string[],
    userFavorite: string[]
  ): string[] => {
    // Example merging strategy (simple union without duplicates)
    const merged = Array.from(new Set([...userFavorite, ...localFavorite]));
    return merged;
  };

  const deleteFromFavorite = (productId: string) => {
    const newFavorite = favorite.filter((item) => item !== productId);
    if (!user) {
      encryptAndStore('favorite', newFavorite);
    }
    setFavorite(newFavorite);
  };

  const toggleFavoriteItem = (productId: string) => {
    const isFavorite = favorite.includes(productId);

    if (isFavorite) {
      // Remove from favorites
      setFavorite(favorite.filter((item) => item !== productId));
    } else {
      // Add to favorites
      setFavorite([...favorite, productId]);
    }
    if (!user) {
      encryptAndStore('favorite', favorite);
    }
  };

  const favoriteContextValue = useMemo(
    () => ({
      favorite,
      setFavorite,
      deleteFromFavorite,
      mergeFavorite,
      toggleFavoriteItem,
    }),
    [
      favorite,
      setFavorite,
      deleteFromFavorite,
      mergeFavorite,
      toggleFavoriteItem,
    ]
  );

  return (
    <FavoriteContext.Provider value={favoriteContextValue}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorite = () => {
  return useContext(FavoriteContext);
};

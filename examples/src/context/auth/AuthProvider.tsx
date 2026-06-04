/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
  useMemo,
} from 'react';
import { auth } from '../../firebase'; // Adjust the import to your file structure
import { User } from 'firebase/auth';
import { isUserAdmin } from '../../services/user/isUserAdminService';
import { createUser } from '../../services/user/createUserService';
import { BasicUser } from '../../types/userTypes';
import { userExists as doesUserexists } from '../../services/user/userExistsService';

interface AuthContextType {
  user: User | null;
  idToken: string | null;
  userExists: boolean;
  handleLogout: () => void;
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  idToken: null,
  userExists: false,
  handleLogout: () => {},
  showLoginModal: false,
  setShowLoginModal: () => {},
  isAdmin: false,
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const user: User | null = auth.currentUser;
  const [idToken, setIdToken] = useState<string | null>(null);
  const [userExists, setUserExists] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        if (
          !user.emailVerified &&
          window.location.pathname !== '/verifyEmail'
        ) {
          window.location.replace('/verifyEmail');
        }
        try {
          const token = await user.getIdToken(true);
          setIdToken(token);
          const exists = await doesUserexists(user.uid, token);
          if (!exists) {
            const basicUser = {
              id: user.uid,
              email: user.email ?? '',
            };
            await createUser(basicUser, token);
          }
        } catch (error) {
          console.error('Error during authentication process:', error);
          handleLogout();
        }
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    handleSetAdmin();
  }, [idToken, user, auth]);

  const handleSetAdmin = async () => {
    if (idToken) {
      const promise = await isUserAdmin(idToken);
      setIsAdmin(promise as boolean);
    } else {
      setIsAdmin(false);
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    setIdToken(null);
    localStorage.clear();
    window.location.replace('/');
  };

  const authContextValue = useMemo(
    () => ({
      idToken,
      handleLogout,
      user,
      userExists,
      showLoginModal,
      isAdmin,
      setShowLoginModal,
    }),
    [
      idToken,
      handleLogout,
      user,
      userExists,
      showLoginModal,
      isAdmin,
      setShowLoginModal,
    ]
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

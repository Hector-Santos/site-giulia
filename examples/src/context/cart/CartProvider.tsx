/* eslint-disable @typescript-eslint/no-explicit-any,
 @typescript-eslint/no-empty-function */
import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
  useMemo,
} from 'react';
import { useAuth } from '../../context/auth/AuthProvider';
import { updateCart } from '../../services/user/updateCart';
import useLocalStorageCrypto from '../../components/CustomHooks/useLocalStorageCrypto';
import { CartItem } from '../../types/cartTypes';
import { useQuery } from 'react-query';
import { getUserById } from '../../services/user/getUserByIdService';

interface CartContextType {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  update: (
    productId: string,
    selectedSize: string,
    newQuantity: number
  ) => void;
  deleteFromCart: (productId: string, selectedSize: string) => void;
  frete: any;
  setFrete: React.Dispatch<React.SetStateAction<any>>;
}

const CartContext = createContext<CartContextType>({
  cartItems: [],
  setCartItems: () => {},
  update: () => {},
  deleteFromCart: () => {},
  frete: null,
  setFrete: () => {},
});

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user, idToken } = useAuth();
  const { encryptAndStore, retrieveAndDecrypt } = useLocalStorageCrypto();
  const [frete, setFrete] = useState({});

  const {
    data: userData,
    isLoading,
    error,
  } = useQuery('userData', () => getUserById(user?.uid ?? '', idToken ?? ''), {
    enabled: !!user && !!idToken,
  });

  useEffect(() => {
    if (isLoading) return;
    if (!userData?.cart) {
      const cartData = retrieveAndDecrypt('cart');
      if (cartData) {
        setCartItems(cartData);
      }
    }
  }, [isLoading, userData]);

  useEffect(() => {
    if (isLoading) return;
    if (userData?.cart) {
      const localCartItems = retrieveAndDecrypt('cart');
      if (localCartItems) {
        if (localCartItems === userData.cart) {
          return;
        }
        const mergedCartItems = mergeCartItems(localCartItems, userData.cart);
        setCartItems(mergedCartItems);
        localStorage.removeItem('cart');
      } else {
        setCartItems(userData.cart);
      }
    }
  }, [isLoading, userData]);

  useEffect(() => {
    if (user && idToken && cartItems) {
      updateCart(user.uid, idToken, cartItems);
    }
  }, [cartItems, user, idToken, userData, isLoading]);

  const mergeCartItems = (
    localCartItems: CartItem[],
    userCartItems: CartItem[]
  ): CartItem[] => {
    const merged = [...userCartItems]; // Start with userCartItems to prioritize server data
    localCartItems.forEach((localItem) => {
      const existingIndex = merged.findIndex(
        (userItem) =>
          userItem.productId === localItem.productId &&
          userItem.size === localItem.size
      );
      if (existingIndex > -1) {
        // Optionally merge quantities or resolve conflicts
        merged[existingIndex].quantity += localItem.quantity;
      } else {
        merged.push(localItem);
      }
    });
    return merged;
  };
  const update = (
    productId: string,
    selectedSize: string,
    newQuantity: number
  ) => {
    const newCart = [...cartItems];
    const cartItemIndex = newCart.findIndex(
      (item) => item.productId === productId && item.size === selectedSize
    );

    if (cartItemIndex !== -1) {
      newCart[cartItemIndex] = {
        ...newCart[cartItemIndex],
        quantity: newQuantity,
      };
    } else {
      newCart.push({ productId, quantity: newQuantity, size: selectedSize });
    }
    if (!user) {
      encryptAndStore('cart', newCart);
    }
    setCartItems(newCart);
  };

  const deleteFromCart = (productId: string, selectedSize: string) => {
    const newCart = cartItems.filter(
      (item) => !(item.productId === productId && item.size === selectedSize)
    );
    if (!user) {
      encryptAndStore('cart', newCart);
    }

    setCartItems(newCart);
  };

  const cartContextValue = useMemo(
    () => ({
      cartItems,
      setCartItems,
      update,
      deleteFromCart,
      frete,
      setFrete,
    }),
    [cartItems, setCartItems, update, deleteFromCart, frete, setFrete]
  );

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};

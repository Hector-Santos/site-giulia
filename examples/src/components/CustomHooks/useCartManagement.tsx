import { useState, useEffect } from 'react';
import { useCart } from '../../context/cart/CartProvider';
import { useAuth } from '../../context/auth/AuthProvider';
import useLocalStorageCrypto from './useLocalStorageCrypto';

const useCartManagement = (
  productId: string,
  selectedSize: string,
  quantity: number,
  setQuantity: React.Dispatch<React.SetStateAction<number>>,
  isInCart: boolean,
  setIsInCart: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const { cartItems, setCartItems, deleteFromCart, update } = useCart();
  const { user } = useAuth();
  const { encryptAndStore } = useLocalStorageCrypto();

  // Check if the product and size are in the cart on initial render or when size changes
  useEffect(() => {
    if (selectedSize) {
      const cartItem = cartItems.find(
        (item) => item.productId === productId && item.size === selectedSize
      );
      setIsInCart(!!cartItem);
      if (cartItem) {
        setQuantity(cartItem.quantity);
      } else {
        setQuantity(1);
      }
    }
  }, [productId, selectedSize]);

  // Function to update quantity in cart when quantity changes
  useEffect(() => {
    const cartItemIndex = cartItems.findIndex(
      (item) => item.productId === productId && item.size === selectedSize
    );

    if (cartItemIndex !== -1) {
      const newCart = [...cartItems];
      newCart[cartItemIndex] = { ...newCart[cartItemIndex], quantity };
      if (!user) {
        encryptAndStore('cart', newCart);
      }
      setCartItems(newCart);
    }
  }, [quantity, productId, selectedSize]);

  // Function to update or add product in cart
  const toggleCart = () => {
    if (!selectedSize) {
      alert(
        'Por favor, selecione um tamanho antes de adicionar ou remover um item do carrinho.'
      );
      return;
    }

    if (isInCart) {
      deleteFromCart(productId, selectedSize);
      setIsInCart(false);
    } else {
      update(productId, selectedSize, quantity);
      setIsInCart(true);
    }
  };

  return { toggleCart };
};

export default useCartManagement;

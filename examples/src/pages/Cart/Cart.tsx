import React, { useState, useEffect } from 'react';
import { useQueries, useQuery } from 'react-query';
import { getProductById } from '../../services/products/getProductByIdService';
import { Product } from '../../types/productTypes';
import * as Styled from './Cart.styles';
import CartProductList from '../../components/Cart/CartProductList/CartProductList';
import Header from '../../components/Header/Header';
import { useCart } from '../../context/cart/CartProvider';
import { useAuth } from '../../context/auth/AuthProvider';
import PriceTag from '../../components/PriceTag/PriceTag';
import { calculateFrete } from '../../services/checkout/calculateFrete';
import { useActionData, useNavigate } from 'react-router-dom';
import { CartItem, CombinedItem } from '../../types/cartTypes';
import { userDataFormSchema } from '../../zodSchemas/userDataFormSchema';
import { UserData } from '../../types/userTypes';
import { User } from 'firebase/auth';
import { getUserById } from '../../services/user/getUserByIdService';
import { Spinner, SpinnerContainer } from '../../styles/spinner';
import axios from 'axios';

const CartPage: React.FC = () => {
  const { idToken, user, setShowLoginModal } = useAuth();
  const { cartItems, frete, setFrete } = useCart();
  const navigate = useNavigate();

  const {
    data: userData,
    isLoading,
    error,
  } = useQuery('userData', () => getUserById(user?.uid ?? '', idToken ?? ''), {
    enabled: !!user && !!idToken,
  });


  const productQueries = cartItems.map((item) => ({
    queryKey: ['products', item.productId],
    queryFn: () => getProductById(item.productId),
    enabled: !!item.productId,
  }));

  const productResults = useQueries(productQueries);

  const isLoadingProducts = productResults.some((result) => result.isLoading);
  const hasError = productResults.some((result) => result.error);

  const combinedItems: CombinedItem[] =
    isLoadingProducts || hasError
      ? []
      : (cartItems
          .map((cartItem) => {
            const productResult = productResults.find(
              (result) => result.data?.id === cartItem.productId
            );
            const product = productResult?.data;

            if (!product) {
              console.error(
                `Product data not found for cart item with ID: ${cartItem.productId}`
              );
              return null;
            }

            return { ...cartItem, ...product };
          })
          .filter((item) => item !== null) as CombinedItem[]);

  const totalPrice = combinedItems.reduce((acc, item) => {
    const itemPrice = item?.price ?? 0;
    const itemQuantity = item?.quantity ?? 0;
    return acc + itemPrice * itemQuantity;
  }, 0);

  const handleCalcFrete = async () => {
    try {
      const frete = await calculateFrete(idToken);
      return frete;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert('An unexpected error occurred');
      }
    }
  };

  const handleCheckout = async () => {
    if (!idToken || !user?.uid) {
      alert('Faça login para continuar');
      setShowLoginModal(true);
      return;
    } else if (
      !userData ||
      !userData.address ||
      !userData.address.postal_code
    ) {
      alert('Atualize suas informações para calcular o frete');
      navigate('/userProfile');
      return;
    }
    try {
      const frete = await handleCalcFrete();
      if (
        (frete.sedex && frete.sedex.price) ||
        (frete.pac && frete.pac.price)
      ) {
        setFrete(frete);
        navigate('/checkout');
      } else {
        // Handle case where frete calculation is missing or failed
        console.error('Frete calculation missing or failed');
      }
    } catch (error) {
      console.error('Checkout failed', error);
    }
  };
  if (isLoading || isLoadingProducts || !combinedItems) {
    return(
    <SpinnerContainer>
     <Spinner />
    </SpinnerContainer>
    )
  } else if (!cartItems.length) {
    return (
      <Styled.CartContainer>
        <Styled.EmptyCart>
          <h1>NÃO HÁ ITENS NO CARRINHO</h1>
        </Styled.EmptyCart>
      </Styled.CartContainer>
    );
  } else {
    return (
      <Styled.CartContainer>
        <CartProductList cartItems={combinedItems} />
        <Styled.FreteTotalContainer>
          <Styled.SecondaryContainer>
            <Styled.Title>Total</Styled.Title>
            <PriceTag price={totalPrice} />
          </Styled.SecondaryContainer>
          <Styled.SecondaryContainer>
            <Styled.CheckoutButton onClick={handleCheckout}>
              CONTINUAR A COMPRA
            </Styled.CheckoutButton>
          </Styled.SecondaryContainer>
        </Styled.FreteTotalContainer>
      </Styled.CartContainer>
    );
  }
};

export default CartPage;

/* eslint-disable @typescript-eslint/no-explicit-any */
// CartProductList.tsx
import React from 'react';
import CartProductListItem from '../CartProductListItem/CartProductListItem';
import * as Styled from './CartProductList.styles';
import { CartItem } from '../../../types/cartTypes';

interface CartProductListProps {
  cartItems: any;
}

const CartProductList: React.FC<CartProductListProps> = ({ cartItems }) => {
  return (
    <Styled.CartProductListContainer>
      {cartItems.map((cartItem: any) => (
        <CartProductListItem key={cartItem.productId} cartItem={cartItem} />
      ))}
    </Styled.CartProductListContainer>
  );
};

export default CartProductList;

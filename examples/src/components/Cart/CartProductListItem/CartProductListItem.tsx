/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import * as Styled from './CartProductListItem.styles';
import QuantitySelector from '../../QuantitySelector/QuantitySelector';
import { ReactComponent as NoImage } from '../../../assets/icons/NoImage.svg';
import { ReactComponent as Delete } from '../../../assets/icons/Delete.svg';
import { useCart } from '../../../context/cart/CartProvider';
import { useNavigate } from 'react-router-dom';
import useScreenWidth from '../../CustomHooks/ScreenWidith';
import { useAuth } from '../../../context/auth/AuthProvider';
import useLocalStorageCrypto from '../../CustomHooks/useLocalStorageCrypto';
import PriceTag from '../../PriceTag/PriceTag';
import { CombinedItem } from '../../../types/cartTypes';

interface CartProductListItemProps {
  cartItem: CombinedItem;
}

const CartProductListItem: React.FC<CartProductListItemProps> = ({
  cartItem,
}) => {
  const [quantity, setQuantity] = useState<number>(cartItem?.quantity || 1);
  const { encryptAndStore } = useLocalStorageCrypto();

  const totalPrice = cartItem?.price ? cartItem?.price * quantity : 99999;
  const { deleteFromCart, cartItems, setCartItems } = useCart();
  const handleDelete = () => {
    deleteFromCart(cartItem?.productId, cartItem?.size);
  };
  const { user } = useAuth();

  const screenWidth = useScreenWidth();
  const isDesktop = screenWidth > 1200;
  const isMobile = screenWidth < 600;

  useEffect(() => {
    const cartItemIndex = cartItems.findIndex(
      (item) =>
        item.productId === cartItem.productId && item.size === cartItem.size
    );
    if (cartItemIndex !== -1) {
      const newCart = [...cartItems];
      newCart[cartItemIndex] = { ...newCart[cartItemIndex], quantity };
      if (!user) {
        encryptAndStore('cart', newCart);
      }
      setCartItems(newCart);
    }
  }, [quantity]);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${cartItem?.id}`);
  };
  if (isDesktop) {
    return (
      <Styled.ProductContainer>
        {cartItem.imagePaths?.length ? (
          <Styled.ImageContainer>
            <Styled.Image src={cartItem.imagePaths?.[0].signedPathUrl} />
          </Styled.ImageContainer>
        ) : (
          <Styled.NoImagesContainer>
            <NoImage style={{ width: '100%', height: 'auto' }} />
            <p>Nenhuma imagem encontrada</p>
          </Styled.NoImagesContainer>
        )}
        <Styled.InfoContainer>
          <Styled.Name onClick={handleClick}>
            {cartItem?.name && cartItem.name.toUpperCase()}
          </Styled.Name>
          <Styled.ProductDescription>
            {cartItem?.description}
          </Styled.ProductDescription>
        </Styled.InfoContainer>
        <Styled.DetailsContainer>
          <Styled.SizeContainer>
            <h1>TAMANHO</h1>
            <Styled.Size>{cartItem.size}</Styled.Size>
          </Styled.SizeContainer>
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            maxQuantity={
              cartItem?.stock[
                cartItem.size as keyof CombinedItem['stock']
              ] as number
            }
            titleStyle={{ fontSize: '22px', fontWeight: '400' }}
          />
          <PriceTag price={totalPrice} style={{ width: '280px' }} />
          <Styled.DeleteContainer>
            <Styled.DeleteButton onClick={handleDelete}>
              <Delete />
            </Styled.DeleteButton>
          </Styled.DeleteContainer>
        </Styled.DetailsContainer>
      </Styled.ProductContainer>
    );
  } else if (!isMobile) {
    return (
      <Styled.ProductContainer>
        <Styled.SecondaryContainer>
          {cartItem?.imagePaths && cartItem.imagePaths.length > 0 ? (
            <Styled.ImageContainer>
              <Styled.Image
                src={cartItem?.imagePaths?.[0].signedPathUrl}
                onClick={handleClick}
              />
            </Styled.ImageContainer>
          ) : (
            <Styled.NoImagesContainer onClick={handleClick}>
              <NoImage style={{ width: '100%', height: 'auto' }} />
              <p>Nenhuma imagem encontrada</p>
            </Styled.NoImagesContainer>
          )}

          <Styled.InfoContainer>
            <Styled.Name onClick={handleClick}>
              {cartItem?.name && cartItem.name.toUpperCase()}
            </Styled.Name>
            <Styled.ProductDescription>
              {cartItem?.description}
            </Styled.ProductDescription>
          </Styled.InfoContainer>
          <Styled.DeleteContainer>
            <Styled.DeleteButton onClick={handleDelete}>
              <Delete />
            </Styled.DeleteButton>
          </Styled.DeleteContainer>
        </Styled.SecondaryContainer>
        <Styled.DetailsContainer>
          <Styled.SizeContainer>
            <h1>TAMANHO</h1>
            <Styled.Size>{cartItem.size}</Styled.Size>
          </Styled.SizeContainer>
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            maxQuantity={
              cartItem?.stock[
                cartItem.size as keyof CombinedItem['stock']
              ] as number
            }
            titleStyle={{ fontSize: '22px', fontWeight: '400' }}
          />
          <PriceTag price={totalPrice} />
        </Styled.DetailsContainer>
      </Styled.ProductContainer>
    );
  } else {
    return (
      <Styled.ProductContainer>
        <Styled.SecondaryContainer>
          {cartItem?.imagePaths && cartItem.imagePaths.length > 0 ? (
            <Styled.ImageContainer>
              <Styled.Image
                src={cartItem?.imagePaths?.[0].signedPathUrl}
                onClick={handleClick}
              />
            </Styled.ImageContainer>
          ) : (
            <Styled.NoImagesContainer onClick={handleClick}>
              <NoImage style={{ width: '100%', height: 'auto' }} />
              <p>Nenhuma imagem encontrada</p>
            </Styled.NoImagesContainer>
          )}
          <Styled.InfoContainer>
            <Styled.Name onClick={handleClick}>
              {cartItem?.name && cartItem.name.toUpperCase()}
            </Styled.Name>
          </Styled.InfoContainer>
        </Styled.SecondaryContainer>
        <Styled.DetailsContainer>
          <Styled.SecondaryDetailsContainer>
            <Styled.SizeContainer>
              <h1>TAMANHO</h1>
              <Styled.Size>{cartItem.size}</Styled.Size>
            </Styled.SizeContainer>
            <QuantitySelector
              quantity={quantity}
              setQuantity={setQuantity}
              maxQuantity={
                cartItem?.stock[
                  cartItem.size as keyof CombinedItem['stock']
                ] as number
              }
              titleStyle={{ fontSize: '22px', fontWeight: '400' }}
            />
            <Styled.DeleteContainer>
              <Styled.DeleteButton onClick={handleDelete}>
                <Delete />
              </Styled.DeleteButton>
            </Styled.DeleteContainer>
          </Styled.SecondaryDetailsContainer>
          <Styled.SecondaryDetailsContainer>
            <PriceTag price={totalPrice} />
          </Styled.SecondaryDetailsContainer>
        </Styled.DetailsContainer>
      </Styled.ProductContainer>
    );
  }
};

export default CartProductListItem;

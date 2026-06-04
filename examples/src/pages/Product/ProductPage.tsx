/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import * as Styled from './ProductPage.styles';
import { useParams } from 'react-router-dom';
import { Product } from '../../types/productTypes';
import { getProductById } from '../../services/products/getProductByIdService';
import { useAuth } from '../../context/auth/AuthProvider';
import { useQuery } from 'react-query';
import Header from '../../components/Header/Header';
import Carousel from '../../components/Carousel/Carousel';
import SizeSelector from '../../components/SizeSelector/SizeSelector';
import QuantitySelector from '../../components/QuantitySelector/QuantitySelector';
import useScreenWidth from '../../components/CustomHooks/ScreenWidith';
import { ReactComponent as AddToFavorite } from './../../assets/icons/AddToFavorite.svg';
import { ReactComponent as Cart } from './../../assets/icons/Cart.svg';
import useCartManagement from '../../components/CustomHooks/useCartManagement';
import useFavoritesManagement from '../../components/CustomHooks/useFavoriteManagement';
import { useFavorite } from '../../context/Favorite/FavoriteProvider';
import PriceTag from '../../components/PriceTag/PriceTag';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cart/CartProvider';
import { SpinnerContainer, Spinner } from '../../styles/spinner';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>() as { id: string };
  const [isInCart, setIsInCart] = useState<boolean>(false);
  const { data: product, isLoading } = useQuery<Product>('product', () =>
    getProductById(id)
  );
  const stock = product?.stock ? product?.stock : {}; // Assuming 'id' is the product ID from the URL
  const [quantity, setQuantity] = useState<number>(1); // State for managing quantity
  const [selectedSize, setSelectedSize] = useState<string>(''); // State for managing selected size
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const { favorite, setFavorite } = useFavorite();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const { toggleCart } = useCartManagement(
    id,
    selectedSize,
    quantity,
    setQuantity,
    isInCart,
    setIsInCart
  );

  useEffect(() => {
    if (favorite.some((item) => item === id)) {
      setIsFavorite(true);
    } else {
      setIsFavorite(false);
    }
  }, [favorite]);
  const { toggleFavorite } = useFavoritesManagement(
    id,
    isFavorite,
    setIsFavorite
  );

  const screenWidth = useScreenWidth();
  const isDesktop = screenWidth > 1200;

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
  };

  const handleBuy = () => {
    if (!isInCart && !!selectedSize) {
      toggleCart();
      navigate('/cart');
    } else if (isInCart && !!selectedSize) {
      navigate('/cart');
    } else {
      alert('Selecione um tamanho');
    }
  };
  if (isLoading) {
    return (
      <SpinnerContainer>
        <Spinner />
      </SpinnerContainer>
    );
  } else if (isDesktop) {
    return (
      <Styled.PageContainer>
        <Styled.FirstHalf>
          <Styled.CarouselContainer>
            {' '}
            {!product || !product.imagePaths ? (
              <Carousel isLoading={true} />
            ) : (
              <Carousel imagePaths={product?.imagePaths} />
            )}
          </Styled.CarouselContainer>
          <Styled.DescriptionContainer>
            <Styled.ProductName style={{ fontSize: '30px' }}>
              DESCRIÇÃO
            </Styled.ProductName>
            <Styled.ProductDescription>
              {product?.description}
            </Styled.ProductDescription>
          </Styled.DescriptionContainer>
        </Styled.FirstHalf>

        <Styled.SecondHalf>
          <Styled.ProductName>{product?.name.toUpperCase()}</Styled.ProductName>
          <Styled.PriceSquare>
            <PriceTag price={product?.price || 0} style={{ width: '50%' }} />
            <Styled.SquareButtonContainer>
              <Styled.SquareButton
                onClick={toggleFavorite}
                $isToggled={isFavorite}
              >
                <AddToFavorite />
              </Styled.SquareButton>
              <Styled.SquareButton onClick={toggleCart} $isToggled={isInCart}>
                <Cart />
              </Styled.SquareButton>
            </Styled.SquareButtonContainer>
          </Styled.PriceSquare>
          <Styled.QuantitySizeContainer style={{ alignItems: 'center' }}>
            <SizeSelector
              availableSizes={stock as Record<string, number>}
              onSizeSelect={handleSizeChange}
            />
            <QuantitySelector
              quantity={quantity}
              setQuantity={setQuantity}
              maxQuantity={
                selectedSize
                  ? (stock[selectedSize as keyof typeof stock] as number)
                  : 0
              }
            />
          </Styled.QuantitySizeContainer>
          <Styled.BuyButton onClick={handleBuy}>COMPRAR</Styled.BuyButton>
        </Styled.SecondHalf>
      </Styled.PageContainer>
    );
  } else {
    return (
      <Styled.PageContainer>
        <Styled.ProductName>{product?.name.toUpperCase()}</Styled.ProductName>
        {product?.images ? (
          <Carousel imagePaths={product?.imagePaths ?? []} />
        ) : (
          <div>Carregando...</div>
        )}
        <PriceTag
          price={product?.price ? product.price : 0}
          style={{ paddingTop: '15px', width: '90%' }}
        />
        <Styled.SquareButtonContainer>
          <Styled.SquareButton onClick={toggleFavorite} $isToggled={isFavorite}>
            <AddToFavorite />
          </Styled.SquareButton>
          <Styled.SquareButton onClick={toggleCart} $isToggled={isInCart}>
            <Cart />
          </Styled.SquareButton>
        </Styled.SquareButtonContainer>
        <Styled.QuantitySizeContainer>
          <SizeSelector
            availableSizes={stock as Record<string, number>}
            onSizeSelect={handleSizeChange}
          />
        </Styled.QuantitySizeContainer>
        <Styled.BuyButtonContainer>
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            maxQuantity={
              selectedSize
                ? (stock[selectedSize as keyof typeof stock] as number)
                : 0
            }
          />
          <Styled.BuyButton onClick={handleBuy}>COMPRAR</Styled.BuyButton>
        </Styled.BuyButtonContainer>

        <Styled.DescriptionContainer>
          <Styled.ProductName style={{ fontSize: '30px', width: '100%' }}>
            DESCRIÇÃO
          </Styled.ProductName>
          <Styled.ProductDescription>
            {product?.description}
          </Styled.ProductDescription>
        </Styled.DescriptionContainer>
      </Styled.PageContainer>
    );
  }
};

export default ProductPage;

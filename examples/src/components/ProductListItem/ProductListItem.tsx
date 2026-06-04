import React, { useState } from 'react';
import * as Styled from './ProductListItem.styles';
import { ReactComponent as AddToFavorite } from './../../assets/icons/AddToFavorite.svg';
import { ReactComponent as NoImage } from './../../assets/icons/NoImage.svg';

import { Product } from '../../types/productTypes';
import { useNavigate } from 'react-router-dom';
import useFavoritesManagement from '../CustomHooks/useFavoriteManagement';
import PriceTag from '../PriceTag/PriceTag';

type ProductListItemProps = {
  product: Product;
};

// Component definition
const ProductListItem: React.FC<ProductListItemProps> = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const navigate = useNavigate();
  const { toggleFavorite } = useFavoritesManagement(
    product.id,
    isFavorite,
    setIsFavorite
  );

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // This stops the click event from propagating to the parent div
    toggleFavorite();
  };

  return (
    <Styled.ItemWrapper onClick={() => handleProductClick()}>
      <Styled.ImageWrapper>
        <Styled.Button onClick={handleFavoriteClick} $isToggled={isFavorite}>
          <AddToFavorite />
        </Styled.Button>
        {product.imagePaths?.length === 0 ? (
          <Styled.NoImagesContainer>
            <NoImage style={{ width: '100%', height: 'auto' }} />
            <p>Nenhuma imagem encontrada</p>
          </Styled.NoImagesContainer>
        ) : (
          <Styled.Image src={product.imagePaths?.[0].signedPathUrl} />
        )}
      </Styled.ImageWrapper>
      <Styled.InfoWrapper>
        <Styled.Name>{product.name.toUpperCase()}</Styled.Name>
        <Styled.Id>#{product.id}</Styled.Id>
        <PriceTag price={product.price} />
      </Styled.InfoWrapper>
    </Styled.ItemWrapper>
  );
};

export default ProductListItem;

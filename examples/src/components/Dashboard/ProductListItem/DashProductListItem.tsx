import React, { useState } from 'react';
import * as Styled from './DashProductListItem.styles';
import { ReactComponent as Edit } from '../../../assets/icons/Edit.svg';
import { ReactComponent as Delete } from '../../../assets/icons/Delete.svg';
import { ReactComponent as NoImage } from '../../../assets/icons/NoImage.svg';
import { Product } from '../../../types/productTypes';
import { useNavigate } from 'react-router-dom';
import PriceTag from '../../PriceTag/PriceTag';

type DashProductListItemProps = {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
};

// Component definition
const DashProductListItem: React.FC<DashProductListItemProps> = ({
  product,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();
  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Styled.ItemWrapper onClick={() => handleProductClick()}>
      <Styled.ImageWrapper>
        <Styled.ButtonContainer>
          <Styled.Button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
          >
            <Edit />
          </Styled.Button>
          <Styled.Button>
            <Delete
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
            />
          </Styled.Button>
        </Styled.ButtonContainer>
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

export default DashProductListItem;

import React from 'react';
import * as Styled from './PriceTag.styles';

type PriceTagProps = {
  price: number;
  style?: React.CSSProperties;
};

const PriceTag: React.FC<PriceTagProps> = ({ price, style }) => {
  const pixPrice = (price * 0.95).toFixed(2);
  return (
    <Styled.PriceContainer style={style}>
      <Styled.PriceTag>
        <Styled.Rs style={{ fontSize: '20px', lineHeight: '25px' }}>
          R$
        </Styled.Rs>
        <Styled.ProductPrice>{price.toFixed(2)}</Styled.ProductPrice>
        <h1 style={{ padding: '0 0 0 5px' }}>OU</h1>
      </Styled.PriceTag>
      <Styled.PriceTag>
        <Styled.Rs>R$</Styled.Rs>
        <Styled.ProductPricePix>{pixPrice}</Styled.ProductPricePix>
        <h1>A VISTA NO PIX</h1>
      </Styled.PriceTag>
    </Styled.PriceContainer>
  );
};

export default PriceTag;

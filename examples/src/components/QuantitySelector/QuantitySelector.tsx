import React, { useState } from 'react';
import * as Styled from './QuantitySelector.styles';
import { ReactComponent as PlusCircle } from '../../assets/icons/PlusCircle.svg';
import { ReactComponent as Minus } from '../../assets/icons/Minus.svg';

interface QuantitySelectorProps {
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  maxQuantity: number;
  titleStyle?: React.CSSProperties;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  setQuantity,
  maxQuantity,
  titleStyle,
}: QuantitySelectorProps) => {
  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <Styled.QuantitySelectorContainer>
      <h1 style={titleStyle}>QUANTIDADE</h1>
      <Styled.QuantitySelectorDisplayIconContainer>
        <Styled.IconContainer>
          <Minus onClick={handleDecrement} />
        </Styled.IconContainer>
        <Styled.QuantityDisplay>{quantity}</Styled.QuantityDisplay>
        <Styled.IconContainer>
          <PlusCircle onClick={handleIncrement} />
        </Styled.IconContainer>
      </Styled.QuantitySelectorDisplayIconContainer>
    </Styled.QuantitySelectorContainer>
  );
};

export default QuantitySelector;

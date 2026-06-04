// SizeSelector.tsx
import React, { useState } from 'react';
import * as Styled from './SizeSelector.styles';

interface SizeSelectorProps {
  availableSizes: Record<string, number>;
  onSizeSelect: (size: string) => void;
}

// Define the custom order for the sizes
const sizeOrder: { [key: string]: number } = {
  XP: 0,
  P: 1,
  M: 2,
  G: 3,
  GG: 4,
  XG: 5,
  XGG: 6,
};

const SizeSelector: React.FC<SizeSelectorProps> = ({
  availableSizes,
  onSizeSelect,
}) => {
  const [selectedSize, setSelectedSize] = useState('');

  const handleSizeClick = (size: string) => {
    setSelectedSize(size);
    onSizeSelect(size);
  };

  // Create an array of available sizes and sort them by the custom order
  const sortedSizes = Object.keys(availableSizes)
    .filter((size) => availableSizes[size] > 0)
    .sort((sizeA, sizeB) => sizeOrder[sizeA] - sizeOrder[sizeB]);

  return (
    <Styled.SizeSelectorContainer>
      <h1>SELECIONE UM TAMANHO</h1>
      <Styled.SizeSelectorButtonContainer>
        {sortedSizes.map((size) => (
          <Styled.SizeButton
            key={size}
            $isSelected={selectedSize === size}
            onClick={() => handleSizeClick(size)}
          >
            {size}
          </Styled.SizeButton>
        ))}
      </Styled.SizeSelectorButtonContainer>
    </Styled.SizeSelectorContainer>
  );
};

export default SizeSelector;

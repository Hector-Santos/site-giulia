import React from 'react';
import * as Styled from './CircleImage.styles';

type CircleImageProps = {
  size: number;
  imageUrl?: string;
  alt?: string;
  className?: string;
};

const CircleImage: React.FC<CircleImageProps> = ({
  size,
  imageUrl,
  alt = '',
  className,
}) => {
  return (
    <Styled.Circle $size={size} className={className}>
      {imageUrl ? (
        <Styled.Image src={imageUrl} alt={alt} />
      ) : (
        <Styled.Placeholder aria-label={alt} />
      )}
    </Styled.Circle>
  );
};

export default CircleImage;

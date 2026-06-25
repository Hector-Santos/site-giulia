import React from 'react';
import CircleImage from '../CircleImage/CircleImage';
import * as Styled from './ServiceItem.styles';

export type ServiceVariant =
  | 'left'
  | 'leftWide'
  | 'leftLine'
  | 'smallLeft'
  | 'right'
  | 'rightLabelLeft';

type ServiceItemProps = {
  label: string;
  circleSize: number;
  imageUrl?: string;
  alt?: string;
  variant?: ServiceVariant;
  className?: string;
};

const ServiceItem: React.FC<ServiceItemProps> = ({
  label,
  circleSize,
  imageUrl,
  alt,
  variant = 'left',
  className,
}) => {
  return (
    <Styled.Item $variant={variant} className={className}>
      <CircleImage size={circleSize} imageUrl={imageUrl} alt={alt ?? label} />
      {variant === 'leftLine' && <Styled.ConnectorLine aria-hidden="true" />}
      <Styled.Label>{label}</Styled.Label>
    </Styled.Item>
  );
};

export default ServiceItem;

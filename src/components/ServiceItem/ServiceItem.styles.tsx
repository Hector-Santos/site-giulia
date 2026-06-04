import styled, { css } from 'styled-components';
import { ServiceVariant } from './ServiceItem';

type ItemProps = {
  $variant: ServiceVariant;
};

const leftLayout = css`
  flex-direction: row;
  align-items: center;
`;

const rightLayout = css`
  flex-direction: row-reverse;
  align-items: center;
`;

export const Item = styled.div<ItemProps>`
  position: absolute;
  z-index: 1;
  display: flex;
  gap: 18px;
  color: #080808;

  ${({ $variant }) => ($variant === 'right' || $variant === 'rightLabelLeft') && rightLayout}
  ${({ $variant }) => $variant !== 'right' && $variant !== 'rightLabelLeft' && leftLayout}

  ${({ $variant }) =>
    $variant === 'leftWide' &&
    css`
      gap: 34px;
    `}

  ${({ $variant }) =>
    $variant === 'leftLine' &&
    css`
      gap: 18px;

      &::before {
        content: '';
        position: absolute;
        top: 40px;
        left: 132px;
        width: 410px;
        height: 2px;
        background: #191919;
      }
    `}

  ${({ $variant }) =>
    $variant === 'smallLeft' &&
    css`
      gap: 10px;
    `}
`;

export const Label = styled.p`
  position: relative;
  z-index: 1;
  max-width: 300px;
  color: #050505;
  font-size: 23px;
  font-weight: 900;
  line-height: 1.08;
  white-space: normal;
`;

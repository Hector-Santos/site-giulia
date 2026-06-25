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
  display: flex;
  gap: 18px;
  color: #1f1f1f;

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
      gap: 0;
    `}

  ${({ $variant }) =>
    $variant === 'smallLeft' &&
    css`
      gap: 10px;
    `}
`;

export const ConnectorLine = styled.span`
  width: clamp(120px, 34vw, 410px);
  height: 2px;
  margin: 0 18px;
  background: #768226;
  flex: 0 1 auto;
`;

export const Label = styled.p`
  position: relative;
  z-index: 1;
  max-width: 300px;
  color: #1f1f1f;
  font-size: 23px;
  font-weight: 900;
  line-height: 1.08;
  white-space: normal;
`;

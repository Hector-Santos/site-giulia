// ShippingOptions.styles.ts
import styled from 'styled-components';

export const OptionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
`;

export const Option = styled.div<{ isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 5px;
  background-color: ${({ isSelected }) =>
    isSelected ? 'rgb(239, 193, 248);' : 'rgb(230, 230, 230);'};
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1);
  margin: 10px;
  width: 350px;
  height: 100px;
  text-align: center;
  align-items: center;
  padding: 10px;
  cursor: pointer;
  div{
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 18px;
    font-weight: 400;
  }
`;

export const Price = styled.div`
  margin-top: 5px;
`;

export const DeliveryTime = styled.div`
  margin-top: 5px;
`;

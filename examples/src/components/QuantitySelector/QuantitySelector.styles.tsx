import styled from 'styled-components';

export const QuantitySelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  h1 {
    font-size: 25px;
    font-family: 'Saira Condensed';
    font-weight: 500;
    color: #000000;
  }
`;

export const QuantitySelectorDisplayIconContainer = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 100%;
  gap: 5px;
`;

export const QuantityDisplay = styled.div`
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 50px;
  height: 50px;
  border: 2px solid #ccc;
  border-radius: 10px;
  box-sizing: border-box;
`;

export const IconContainer = styled.div`
  height: 100%;
  max-width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  svg {
    height: 100%;
  }
`;

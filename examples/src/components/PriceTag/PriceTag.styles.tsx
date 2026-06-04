import styled from 'styled-components';

export const ProductPricePix = styled.p`
  font-size: 60px;
  font-family: 'Saira Condensed';
  font-weight: 600;
  line-height: 80px;
  color: green;
`;

export const ProductPrice = styled.p`
  font-size: 25px;
  font-family: 'Saira Condensed';
  font-weight: 600;
  line-height: 25px;
  color: #666;
`;

export const PriceTag = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: flex-end;
  text-align: left;
  max-height: 65px;
`;

export const PriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
  h1 {
    padding: 0px 0px 15px 10px;
    text-overflow: clip;
    margin: 0;
    text-align: left;
    color: #666;
    font-size: 20px;
    font-weight: 400;
  }
`;

export const Rs = styled.p`
  font-size: 40px;
  line-height: 68px;
  font-family: 'Saira Condensed';
  font-weight: 400;
  color: #000000;
`;

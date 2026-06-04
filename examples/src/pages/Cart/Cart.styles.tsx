import styled from 'styled-components';

export const CartContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100vw;
  height: 90vh;
  box-sizing: border-box;
  padding-top: 20px;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 600px) {
    flex-direction: column;
    padding-top: 10px;
    justify-content: flex-start;
    flex-wrap: nowrap;
  }
`;
export const FreteTotalContainer = styled.div`
  width: 80vw;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  padding-top: 30px;
  gap: 30px;
  @media (max-width: 1200px) {
    flex-wrap: nowrap;
  }
  @media (max-width: 600px) {
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    width: 90vw;
    height: fit-content;
    padding: 20px;
  }
`;

export const SecondaryContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 10px;
  @media (max-width: 600px) {
    height: fit-content;
  }
`;

export const Title = styled.h3`
  padding-left: 10px;
  width: 100%;
  text-align: left;
  font-size: 25px;
  line-height: 18px;
  font-family: 'Saira Condensed';
  font-weight: 400;
`;

export const TotalTitle = styled.h3`
  width: 100%;
  padding-bottom: 10px;
  text-align: left;
  font-size: 20px;
  line-height: 18px;
  font-family: 'Saira Condensed';
  font-weight: 400;
`;

export const PriceTag = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: flex-end;
  text-align: left;
`;

export const Rs = styled.p`
  font-size: 40px;
  line-height: 68px;
  font-family: 'Saira Condensed';
  font-weight: 400;
  color: #000000;
`;

export const PricePix = styled.p`
  font-size: 60px;
  font-family: 'Saira Condensed';
  font-weight: 600;
  line-height: 80px;
  color: green;
`;

export const Price = styled.p`
  font-size: 25px;
  font-family: 'Saira Condensed';
  font-weight: 600;
  line-height: 25px;
  color: #666;
`;
export const PriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  h1 {
    padding: 0;
    margin: 0;
    text-align: left;
    color: #666;
    font-size: 20px;
    font-weight: 400;
    line-height: 60px;
  }
  h2 {
    padding: 0;
    margin: 0;
    text-align: left;
    color: #666;
    font-size: 15px;
    font-weight: 500;
    line-height: 15px;
    width: 60px;
    padding-bottom: 20px;
    padding-left: 5px;
  }
  @media (max-width: 1200px) {
    align-items: flex-start;
  }
  @media (max-width: 600px) {
  }
`;

export const CheckoutButton = styled.button`
  padding: 0;
  align-self: center;
  background-color: green;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 20px;
  box-sizing: border-box;
  height: 45px;
  border-radius: 10px;
  font-weight: 500;
  width: 250px;
  color: white;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: darkgreen;
  }
`;

export const EmptyCart = styled.div`
  align-items: center;
  justify-content: center;
  padding: 5px;
  h1 {
    text-align: center;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 30px;
    font-weight: 600;
    max-width: 350px;
  }
`;

// StyledProductPage.js
import styled from 'styled-components';

export const PageContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100vw;
  height: 100vh;
  padding-top: 20px;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 1200px) {
    flex-direction: column;
    flex-wrap: nowrap;
    padding-left: 5%;
    padding-right: 5%;
    align-items: center;
  }
  @media (max-width: 600px) {
    padding: 0;
    align-items: center;
  }
`;

export const FirstHalf = styled.div`
  display: flex;
  align-items: flex-start;
  text-align: left;
  flex-direction: column;
  justify-content: flex-start;
  width: 55vw;
`;

export const DescriptionContainer = styled.div`
  padding-left: 25px;
  display: flex;
  flex-direction: column;
  text-align: center;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
  padding-bottom: 100px;
  @media (max-width: 1200px) {
    padding-left: 0;
    align-items: center;
  }
  @media (max-width: 600px) {
    padding-left: 0;
    align-items: center;
    width: 90%;
  }
`;

export const SecondHalf = styled.div`
  position: relative;
  display: flex;
  padding-left: 20px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  gap: 40px;
  width: 43vw;
`;

export const ProductName = styled.div`
  padding-top: 10px;
  width: 100%;
  height: auto;
  color: #000000;
  font-size: 40px;
  font-weight: 500;
  line-height: 40px;
  font-family: 'Saira Condensed';
  text-align: left;
  margin: 0;

  @media (max-width: 1200px) {
    text-align: left;
  }
  @media (max-width: 600px) {
    font-size: 30px;
    line-height: 30px;
    width: 90%;
  }
`;

export const ProductDescription = styled.div`
  text-align: left;
  padding-top: 10px;
  width: 100%;
  color: #666;
  font-size: 1.5rem;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Rs = styled.p`
  font-size: 40px;
  line-height: 68px;
  font-family: 'Saira Condensed';
  font-weight: 400;
  color: #000000;
`;

export const SizeSelector = styled.div`
  display: flex;
  justify-content: space-between;
  button {
    padding: 5px 10px;
    border: 2px solid #ccc;
    background-color: transparent;
    &:hover {
      border-color: black;
    }
    &.active {
      border-color: black;
      background-color: #ccc;
    }
  }
`;

export const BuyButton = styled.button`
  padding: 0;
  background-color: green;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 40px;
  box-sizing: border-box;
  border-radius: 10px;
  font-weight: 500;
  color: white;
  width: 90%;
  height: 60px;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: darkgreen;
  }
  @media (max-width: 1200px) {
    width: 70%;
    border-radius: 10px;
    margin-top: 40px;
    margin-left: 8vw;
    font-size: 25px;
    font-weight: 400;
    padding-top: 10px;
    padding-bottom: 10px;
  }
  @media (max-width: 600px) {
    width: 70%;
    border-radius: 10px;
    margin-top: 40px;
    font-size: 25px;
    font-weight: 400;
    padding-top: 10px;
    padding-bottom: 10px;
  }
`;

export const BuyButtonContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  @media (max-width: 1200px) {
    width: 100%;
    justify-content: flex-start;
    align-items: flex-start;
  }
  @media (max-width: 600px) {
    width: 90%;
    justify-content: flex-start;
    gap: 30px;
  }
`;

export const QuantityInput = styled.input`
  width: 50px;
  padding: 5px;
  margin-top: 20px;
`;

export const SizeSelectorContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const SizeButton = styled.button<{ $isSelected: boolean }>`
  margin: 0 5px;
  padding: 5px 15px;
  border: 1px solid #ccc;
  background-color: ${(props) => (props.$isSelected ? 'black' : 'white')};
  color: ${(props) => (props.$isSelected ? 'white' : 'black')};
  cursor: pointer;

  &:hover {
    background-color: #eee;
  }
`;

export const QuantitySizeContainer = styled.div`
  display: flex;
  width: 90%;
  align-items: center;
  justify-content: space-between;
  @media (max-width: 1200px) {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
  }
  @media (max-width: 600px) {
    width: 90%;
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const CarouselContainer = styled.div`
  padding-top: 20px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PriceSquare = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 90%;
`;

export const SquareButton = styled.button<{ $isToggled: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  background-color: ${(props) =>
    props.$isToggled ? 'rgb(255, 125, 255);' : 'rgb(240, 240, 240);'};
  border-color: ${(props) =>
    props.$isToggled ? 'rgb(155, 0, 155);' : 'rgb(170, 170, 170);'};
  border-style: solid;
  right: 10px;
  cursor: pointer;
  &:hover {
    background-color: ${(props) =>
      props.$isToggled ? 'rgb(240, 240, 240);' : 'rgb(255, 125, 255);'};
    border-color: ${(props) =>
      props.$isToggled
        ? 'rgb(170, 170, 170);'
        : 'rgb(155, 0, 155);'}; // Purpleish pink with no transparency
    svg {
      stroke: ${(props) =>
        props.$isToggled
          ? 'rgb(170, 170, 170);'
          : 'rgb(155, 0, 155);'}; // Purpleish pink with no transparency
    }
  }
  svg {
    width: 80%;
    height: 80%;
    fill: none;
    stroke: ${(props) =>
      props.$isToggled
        ? 'rgb(155, 0, 155);'
        : 'rgb(170, 170, 170);'}; // Purpleish pink with no transparency
  }
  @media (max-width: 1200px) {
  }
  @media (max-width: 600px) {
    width: 80px;
    height: 80px;
  }
  // Icon style (assuming it's an SVG component passed as a child
`;

export const SquareButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 25px;
  @media (max-width: 1200px) {
    align-items: flex-start;
    align-self: flex-start;
  }
  @media (max-width: 600px) {
    width: 90%;
    align-items: flex-start;
    align-self: center;
  }
`;

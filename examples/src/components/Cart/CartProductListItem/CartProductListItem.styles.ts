import styled from 'styled-components';

export const ProductContainer = styled.div`
  padding-bottom: 20px;
  padding-top: 20px;
  width: 90vw;
  display: flex;
  justify-content: flex-start;
  gap: 30px;
  position: relative;
  max-height: 150px;
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 5vw;
    width: 90%;
    height: 2px;
    background-color: #ccc;
  }

  @media (max-width: 1200px) {
    max-height: fit-content;
    flex-direction: column;
    width: 90%;
    gap: 10px;
    justify-content: center;
    align-items: center;

    @media (max-width: 600px) {
      max-height: none;
      flex-direction: column;
      justify-content: flex-start;
      align-items: flex-start;
    }
  }
`;

export const ImageContainer = styled.div`
  width: 150px;
  min-height: 150px;

  display: flex;
  justify-content: center;
  align-items: center;
  @media (max-width: 600px) {
    width: 70%;
    min-height: auto;
  }
`;

export const Image = styled.img`
  min-width: 100%;
  min-height: 100%;
  &:hover {
    cursor: pointer;
    border: 4px solid rgb(100, 150, 255);
  }
`;

export const InfoContainer = styled.div`
  width: 45vw;
  display: flex;
  height: 100%;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 15px;
  padding-top: 10px;
  @media (max-width: 1200px) {
    width: fit-content;
  }
  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const Name = styled.div`
  color: #000000;
  font-size: 25px;
  line-height: 25px;
  padding-top: 10px;
  font-weight: 400;
  font-family: 'Saira Condensed';
  text-align: left;
  word-wrap: break-word;
  margin: 0;
  text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  &::-webkit-scrollbar {
    display: none;
  }
  &:hover {
    color: rgb(100, 150, 255);
    cursor: pointer;
  }
  @media (max-width: 600px) {
    -webkit-line-clamp: 4;
  }
`;

export const Size = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 2px solid #ccc;
  border-radius: 10px;
  width: 50px;
  height: 50px;
  font-size: 20px;
  font-weight: 400;
  box-sizing: border-box;
  cursor: pointer;
  @media (max-width: 600px) {
    font-size: 25px;
  }
`;

export const SizeContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100%;
  h1 {
    font-size: 22px;
    font-family: 'Saira Condensed';
    font-weight: 400;
    color: #000000;
  }
`;

export const ProductDescription = styled.div`
  text-align: left;
  color: #666;
  font-size: 14px;
  text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const DetailsContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 40px;
  @media (max-width: 1200px) {
    max-height: 80px;
    min-width: 100%;
    gap: 20px;
    justify-content: center;
    align-items: center;
  }
  @media (max-width: 600px) {
    max-height: none;
    flex-direction: column;
    gap: 10px;
    justify-content: flex-start;
    align-items: center;
  }
`;

export const QuantitySelectorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 40px;
`;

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
`;

export const PriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  width: 250px;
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
    padding-top: 30px;
  }
  @media (max-width: 600px) {
    padding-top: 0%;
    flex-direction: row;
    align-items: flex-start;
    width: 100%;
  }
`;
export const Rs = styled.p`
  font-size: 40px;
  line-height: 68px;
  font-family: 'Saira Condensed';
  font-weight: 400;
  color: #000000;
`;

export const NoImagesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 150px;
  min-width: 150px;
  min-height: 150px;
  max-width: 150px;
  position: relative;
  background-color: #e6e6e6;

  p {
    position: absolute;
    bottom: 7px;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 15px;
    line-height: 12px;
    font-weight: 500;
    color: #000000;
    text-align: center;
  }

  svg {
    width: 80%;
    height: 80%;
    padding-bottom: 5px;
  }

  @media (max-width: 600px) {
    width: 70%;
    min-width: 70%;
    min-height: 70%;
    max-width: 70%;

    p {
      position: absolute;
      bottom: 20px;
      font-size: 20px;
      line-height: 12px;
    }
  }
`;

export const DeleteContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  @media (max-width: 600px) {
    align-items: flex-end;
  }
`;

export const DeleteButton = styled.button`
  background-color: white;
  width: 50px;
  height: 50px;
  border: 3px solid red;
  border-radius: 5px;
  cursor: pointer;
  svg {
    width: 80%;
    height: 80%;
    stroke-width: 2px;
    stroke: red;
  }

  &:hover {
    background-color: red;
    svg {
      stroke: white;
    }
  }

  @media (max-width: 1200px) {
    background-color: red;
    svg {
      stroke: white;
    }
  }
`;

export const SecondaryContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  width: 100%;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 10px;
    justify-content: flex-start;
    align-items: center;
  }
`;

export const SecondaryDetailsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
`;

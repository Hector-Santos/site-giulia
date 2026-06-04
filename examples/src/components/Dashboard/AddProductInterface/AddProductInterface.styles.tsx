import styled from 'styled-components';

export const ItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: #f5f5f5;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  width: 400px;
  height: 620px;
  gap: 20px;
  font-size: 35px;
  font-weight: 500;
  font-family: 'Saira Condensed';
  text-align: center;
  box-sizing: border-box;
  svg {
    stroke: black;
    width: 70%;
    height: auto;
  }
  &:hover {
    cursor: pointer;
    color: rgb(255, 0, 255);
    border: 3px solid rgb(255, 0, 255);
    svg {
      stroke: rgb(255, 0, 255);
    }
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
`;

export const AddContainer = styled.div`
  z-index: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 400px;
  background-color: rgb(230, 230, 230);
`;

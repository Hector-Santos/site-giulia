import styled from 'styled-components';

export const ProductListContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
`;

export const SearchFilterContainer = styled.div<{ isShown: boolean }>`
  position: relative;
  display: ${(props) => (props.isShown ? 'flex' : 'none')};
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  width: 85%;
  svg {
    display: none;
  }
  @media (max-width: 1900px) {
    justify-content: center;
  }

  @media (max-width: 600px) {
    svg {
      display: block;
      width: 50px;
      height: 50px;
    }
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 85vh;
  padding-top: 20px;
  overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SearchBarContainer = styled.div`
  width: 700px;
  justify-self: flex-start;
  flex-wrap: wrap;
  padding-right: 20px;
  margin-bottom: 20px;
  @media (max-width: 600px) {
    padding-right: 0%;
    flex-wrap: none;
    padding-left: none;
    justify-self: none;
    max-width: 98.5%;
    box-sizing: border-box;
  }
`;

export const SearchBarInput = styled.input`
  border: 2px solid #ccc;
  border-radius: 5px;
  font-family: 'Roboto Condensed', sans-serif;
  height: 35px;
  font-size: 16px;
  width: 100%;
  font-size: 16px;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 500;
  color: #666;
  text-align: center;
  &::placeholder {
    color: '#ccc';
  }

  &:focus {
    border-width: 2px;
    border-color: rgb(255, 0, 255);
    color: #666 !important;
    outline: none;
    &::placeholder {
      color: transparent !important;
    }
  }
  &:hover:not(:disabled) {
    border-color: rgb(255, 0, 255);
    color: rgb(255, 0, 255);
    &::placeholder {
      color: rgb(255, 0, 255);
    }
  }
`;

export const FiltersContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
  @media (max-width: 600px) {
    justify-content: space-between;
    align-items: center;
  }
`;

export const PriceInput = styled.input`
  border: 2px solid #ccc;
  border-radius: 5px;
  font-family: 'Roboto Condensed', sans-serif;
  height: 40px;
  width: 150px;
  box-sizing: border-box;
  font-size: 16px;
  cursor: pointer;
  font-weight: 500;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  &::placeholder {
    color: '#666';
  }

  &:focus {
    border-width: 2px;
    border-color: rgb(255, 0, 255);
    color: #666 !important;
    outline: none;
    &::placeholder {
      color: transparent !important;
    }
  }
  &:hover:not(:disabled) {
    border-color: rgb(255, 0, 255);
    color: rgb(255, 0, 255);
    &::placeholder {
      color: rgb(255, 0, 255);
    }
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  &[type='number'] {
    -moz-appearance: textfield;
  }

  @media (max-width: 600px) {
    width: 47%;
  }
`;

export const CloseButton = styled.button<{ isShown: boolean }>`
  display: ${(props) => (props.isShown ? 'flex' : 'none')};
  height: 40px;
  border: none;
  border-radius: 5px;
  background-color: red;
  svg {
    width: 100%;
    height: 100%;
    fill: red;
    stroke: white;
  }
`;

export const SearchButton = styled.button<{ isShown: boolean }>`
  display: ${(props) => (props.isShown ? 'flex' : 'none')};
  border-radius: 5px;
  align-self: flex-start;
  margin-left: 5vw;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: rgb(255, 0, 255);
  width: 48px;
  height: 48px;
  box-sizing: border-box;
  margin-bottom: 20px;
  svg {
    width: 70%;
    height: 70%;
    stroke: white;
  }
`;

import styled from 'styled-components';

export const DropdownContainer = styled.div`
  position: relative;
  width: 150px;
  box-sizing: border-box;
  font-family: 'Roboto Condensed', sans-serif;
  border: 2px solid #ccc;
  background-color: white;
  font-weight: 500;
  color: #666;
  border: none;
  @media (max-width: 600px) {
    width: 47%;
  }
`;

export const SelectedValue = styled.div<{ isOpen: boolean }>`
  border: 2px solid #ccc;
  border-radius: 5px;
  font-family: 'Roboto Condensed', sans-serif;
  height: 35px;
  font-size: 16px;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  border-color: ${(props) => (props.isOpen ? 'rgb(255, 0, 255)' : '#ccc')};
  border-width: 2px;
  border-style: solid;
  color: ${(props) => (props.isOpen ? 'rgb(255, 0, 255)' : '#666')};

  &::placeholder {
    color: ${(props) => (props.isOpen ? 'rgb(255, 0, 255)' : '#666')};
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

export const OptionsContainer = styled.div<{ isOpen: boolean }>`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  z-index: 2;
  position: absolute;
  width: 100%;
  background-color: #fff;
  border: 2px solid #ccc;
  border-radius: 5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  &:hover {
    border-color: rgb(255, 0, 255);
  }
`;

export const Option = styled.div`
  font-weight: 500;
  color: #666;
  padding-top: 5px;
  padding-bottom: 5px;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 15px;
  text-align: center;
  cursor: pointer;
  &:hover {
    background-color: rgb(255, 0, 255);
    color: white;
    font-weight: 700;
  }
`;

import styled from 'styled-components';

export const SizeSelectorContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  flex-direction: column;
  min-width: 300px;
  h1 {
    font-size: 25px;
    font-family: 'Saira Condensed';
    font-weight: 500;
    color: #000000;
  }
`;

export const SizeSelectorButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
  min-width: 300px;
`;

export const SizeButton = styled.button<{ $isSelected: boolean }>`
  border: 2px solid #ccc;
  border-radius: 10px;
  background-color: ${(props) => (props.$isSelected ? 'black' : 'white')};
  color: ${(props) => (props.$isSelected ? 'white' : 'black')};
  width: 50px;
  height: 50px;
  font-size: 20px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => (props.$isSelected ? '#464646' : '#ccc')};
    color: ${(props) => (props.$isSelected ? 'white' : 'black')};
  }
`;

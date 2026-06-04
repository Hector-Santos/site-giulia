import styled from 'styled-components';

export const Form = styled.form`
  min-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Frame = styled.div`
  display: flex;
  gap: 10px;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: #666;
  text-align: center;
`;

export const Stock = styled.div`
  display: flex;
  gap: 10px;
  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20%, 1fr));
    gap: 10px;
  }
`;

export const SizeWeight = styled.div`
  display: flex;
  gap: 10px; /* Optional: adjust the spacing between items */
  @media (max-width: 600px) {
    flex-wrap: wrap; /* Allow flex items to wrap */
    & > * {
      flex: 1 1 calc(50% - 10px); /* Each child takes up 50% of the container's width minus the gap */
      box-sizing: border-box; /* Include padding and border in the element's total width and height */
    }
  }
`;

export const Button = styled.button`
  border-radius: 10px;
  height: 40px;
  width: 100%;
  background-color: rgb(240, 240, 240);
  color: #aaa;
  border: solid 3px #aaa;
  font-weight: 600;
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  cursor: pointer;
  margin: 25px 0;
  &:hover {
    background-color: rgb(255, 125, 255);
    color: rgb(155, 0, 155);
    border-color: rgb(155, 0, 155);
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  right: -10px;
  width: 35px;
  height: 35px;
  border: none;
  background-color: transparent;
  svg {
    width: 100%;
    height: 100%;
    fill: #db4437;
  }
`;

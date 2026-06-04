import styled from 'styled-components';

export const Form = styled.form`
  min-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Frame = styled.div`
  display: flex;
  gap: 10px;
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

  &:hover {
    background-color: rgb(255, 125, 255);
    color: rgb(155, 0, 155);
    border-color: rgb(155, 0, 155);
  }
`;

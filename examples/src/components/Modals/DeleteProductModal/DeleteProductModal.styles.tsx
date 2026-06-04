import styled from 'styled-components';

export const Button = styled.button`
  border-radius: 5px;
  height: 40px;
  width: 45%;
  background-color: rgb(219, 68, 55);
  color: rgb(255, 255, 255);
  font-weight: 600;
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  border: none;
  cursor: pointer;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  align-items: center;
  gap: 10px;

  h1 {
    color: black;
    text-align: center;
    font-size: 20px;
    font-weight: 500;
  }

  h2 {
    font-weight: 600;
    font-size: 25px;
    color: #d9534f;
    text-align: center;
  }

  h3 {
    color: #d9534f;
    text-align: center;
    font-size: 20px;
    background-color: yellow;
  }
`;

export const Spinner = styled.div`
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  color: #333;
  font-family: 'Roboto Condensed', sans-serif;

  &:before {
    content: '';
    position: absolute;
    top: 5;
    left: 5;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-top-color: #09f;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

export const Frame = styled.div`
  display: flex;
  width: 100%;
  padding-top: 10px;
  justify-content: space-between;
`;

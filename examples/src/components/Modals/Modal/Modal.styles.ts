import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(24, 29, 32, 0.1);
  backdrop-filter: blur(8px);
  padding: 32px 32px 32px 32px;
  z-index: 99;
  @media (max-width: 600px) {
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0;
  }

`;

export const Content = styled.div`
  display: flex;
  border-radius: 10px;
  flex-direction: column;
  width: 440px;
  max-height: 80vh;
  background-color: #ffffff;
  padding: 20px 30px;
  overflow-y: scroll;
  overflow-x: hidden;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 600px) {
    width: 100%;
    height: 100vh;
    max-height: none;

  }
`;

export const Header = styled.div`
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px 0;
  h1 {
    font-size: 25px;
    font-weight: 500;
    color: #000000;
    font-family: 'Roboto Condensed';
  }
`;

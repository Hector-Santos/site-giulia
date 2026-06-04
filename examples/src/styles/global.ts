import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`

 
  * {
    margin: 0;
    padding: 0;
  }
  html, body {
    margin: 0;
    padding: 0;
    height: 100vh;
    width: 100vw;
    overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

  body {
    position: relative;
    background-color: #ffffff;
    font-family: 'Roboto Condensed', sans-serif;
    -webkit-font-smoothing: antialiased;
  }


  button {
    cursor: pointer;
  }
`;

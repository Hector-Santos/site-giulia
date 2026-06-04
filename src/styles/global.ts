import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`

 
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    min-height: 100%;
    width: 100%;
    overflow-x: hidden;
  }

  body {
    position: relative;
    background-color: #ffffff;
    font-family: Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }


  button {
    cursor: pointer;
  }
`;

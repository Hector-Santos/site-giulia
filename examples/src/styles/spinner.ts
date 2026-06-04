import styled from 'styled-components';

export const SpinnerContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  overflow-x: hidden;
  overflow-y: hidden;
`;

export const Spinner = styled.div`
  font-size: 10px;
  width: 1em;
  height: 1em;
  border-radius: 50%;
  position: relative;
  text-indent: -9999em;
  transform: translateZ(0);
  animation: mulShdSpin 1.1s infinite ease;
  margin-top: 30vh;

  @keyframes mulShdSpin {
    0%,
    100% {
      box-shadow: 0em -2.6em 0em 0em rgb(255, 100, 255),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.2),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.2),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.2),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.5),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.7);
    }
    12.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.7),
        1.8em -1.8em 0 0em rgb(255, 100, 255),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.2),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.2),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.2),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.5);
    }
    25% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.5),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.7),
        2.5em 0em 0 0em rgb(255, 100, 255),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.2),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.2),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2);
    }
    37.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.2),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.5),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.7),
        1.75em 1.75em 0 0em rgb(255, 100, 255),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.2),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2);
    }
    50% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.2),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.5),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.7),
        0em 2.5em 0 0em rgb(255, 100, 255),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.2),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2);
    }
    62.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.2),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.2),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.5),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.7),
        -1.8em 1.8em 0 0em rgb(255, 100, 255),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2);
    }
    75% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.2),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.2),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.2),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.5),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.7),
        -2.6em 0em 0 0em rgb(255, 100, 255),
        -1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2);
    }
    87.5% {
      box-shadow: 0em -2.6em 0em 0em rgba(255, 100, 255, 0.2),
        1.8em -1.8em 0 0em rgba(255, 100, 255, 0.2),
        2.5em 0em 0 0em rgba(255, 100, 255, 0.2),
        1.75em 1.75em 0 0em rgba(255, 100, 255, 0.2),
        0em 2.5em 0 0em rgba(255, 100, 255, 0.2),
        -1.8em 1.8em 0 0em rgba(255, 100, 255, 0.5),
        -2.6em 0em 0 0em rgba(255, 100, 255, 0.7),
        -1.8em -1.8em 0 0em rgb(255, 100, 255);
    }
  }
`;

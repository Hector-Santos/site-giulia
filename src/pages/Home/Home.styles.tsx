import styled from 'styled-components';

export const PageShell = styled.main`
  min-height: 100vh;
  width: 100%;
  background: #ffffff;
`;

export const HomeContainer = styled.div`
  position: relative;
  width: 100%;
  height: 406.884vw;
  box-sizing: border-box;
  background: #ffffff;
  overflow: hidden;
`;

export const DesignStage = styled.div`
  width: 552px;
  min-height: 2246px;
  transform: scale(calc(100vw / 552));
  transform-origin: top left;
`;

export const Image = styled.img`
  width: 100%;
  display: block;
`;

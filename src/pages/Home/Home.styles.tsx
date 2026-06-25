import styled from 'styled-components';

export const PageShell = styled.main`
  min-height: 100vh;
  width: 100%;
  background: #eeeeee;
  display: flex;
  justify-content: center;
`;

export const HomeContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  box-sizing: border-box;
  background: #ffffff;
  overflow: hidden;
`;

export const ContentLayer = styled.div`
  position: relative;
  z-index: 1;
`;

export const Image = styled.img`
  width: 100%;
  display: block;
`;

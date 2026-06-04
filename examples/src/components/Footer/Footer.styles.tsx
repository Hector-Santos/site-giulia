import styled from 'styled-components';

export const HeaderContainer = styled.header`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e6e6e6;
  color: #000;
  height: 100px;
`;

export const IconsContainer = styled.div`
  position: absolute;
  right: 5%;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 25px;

  svg {
    max-height: 50px;
    width: fit-content;
    stroke: #000;
    &:hover {
      cursor: pointer;
      stroke: rgb(255, 0, 255);
    }
  }
  @media (max-width: 600px) {
    gap: 20px;
  }
`;

export const HeaderLogo = styled.div`
  top: 0;
  margin: 0;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  @media (max-width: 600px) {
    position: absolute;
    top: 0;
    left: 5%;
  }
`;

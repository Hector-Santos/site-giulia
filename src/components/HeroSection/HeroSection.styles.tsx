import styled from 'styled-components';

export const Hero = styled.section`
  position: relative;
  min-height: 448px;
  background: #c9cf8a;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 122px;
    background: #ffffff;
    clip-path: polygon(0 35%, 100% 77%, 100% 100%, 0 100%);
    z-index: 0;
  }
`;

export const LogoMark = styled.div`
  position: absolute;
  top: 56px;
  left: 84px;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  background: #f8c8a4;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #111111;
  font-size: 20px;
  font-weight: 800;
  z-index: 2;
`;

export const Intro = styled.div`
  position: absolute;
  top: 242px;
  left: 56px;
  z-index: 2;
`;

export const Title = styled.h1`
  color: #050505;
  font-size: 30px;
  font-weight: 900;
  line-height: 1;
`;

export const Subtitle = styled.p`
  margin-top: 7px;
  color: #050505;
  font-size: 18px;
  font-weight: 900;
  line-height: 1;
`;

export const Crp = styled.p`
  margin-top: 8px;
  color: #050505;
  font-size: 10px;
  font-weight: 900;
  line-height: 1;
`;

export const PortraitArea = styled.div`
  position: absolute;
  right: 46px;
  top: 122px;
  z-index: 2;

  > div {
    border: 5px solid #f28b33;
    box-sizing: border-box;
  }
`;

export const WhatsAppBox = styled.div`
  position: absolute;
  left: 56px;
  bottom: 28px;
  z-index: 3;
`;

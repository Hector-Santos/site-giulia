import styled from 'styled-components';

export const Background = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  z-index: 0;
  width: 1200px;
  transform: translateX(-50%);
  pointer-events: none;
  display: flex;
  flex-direction: column;
`;

export const HeroBlock = styled.div`
  position: relative;
  flex: 0 0 auto;
  height: 450px;
  background: #c9cf8a;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 122px;
    background: #ffffff;
    clip-path: polygon(0 35%, 100% 77%, 100% 100%, 0 100%);
  }
`;

export const ServicesBlock = styled.div`
  position: relative;
  flex: 0 0 auto;
  height: clamp(86rem, 236vw, 177.5rem);
  background: #ffffff;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    background: #c9cf8a;
  }

  &::before {
    top: 11%;
    height: 33%;
    clip-path: polygon(0 12%, 100% 0, 100% 79%, 0 100%);
  }

  &::after {
    top: 59%;
    height: 28%;
    clip-path: polygon(0 0, 100% 13%, 100% 100%, 0 77%);
  }
`;

export const FooterBlock = styled.div`
  position: relative;
  flex: 0 0 auto;
  height: 420px;
  background: #ffffff;

  &::before {
    content: '';
    position: absolute;
    inset: 126px 0 0;
    background: #c9cf8a;
    clip-path: polygon(0 39%, 100% 0, 100% 100%, 0 100%);
  }
`;

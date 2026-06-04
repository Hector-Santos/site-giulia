import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  min-height: 1378px;
  overflow: hidden;
  background: #ffffff;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    background: #c9cf8a;
    z-index: 0;
  }

  &::before {
    top: 154px;
    height: 455px;
    clip-path: polygon(0 12%, 100% 0, 100% 79%, 0 100%);
  }

  &::after {
    top: 820px;
    height: 384px;
    clip-path: polygon(0 0, 100% 13%, 100% 100%, 0 77%);
  }

  .service-emdr {
    top: 104px;
    left: 56px;
  }

  .service-schemas {
    top: 318px;
    left: 56px;
  }

  .service-cognitive {
    top: 542px;
    left: 56px;
  }

  .service-online {
    top: 712px;
    left: 88px;
  }

  .service-individual {
    top: 760px;
    right: 54px;
    gap: 16px;
  }

  .service-couple {
    top: 968px;
    right: 54px;
    gap: 14px;
  }

  .service-family {
    top: 1178px;
    right: 54px;
    gap: 14px;
  }
`;

export const InstagramPosition = styled.div`
  position: absolute;
  z-index: 1;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
`;

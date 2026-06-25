import styled from 'styled-components';
import CircleImage from '../CircleImage/CircleImage';

type ServiceContentProps = {
  $imageSide: 'left' | 'right';
};

const ink = '#1f1f1f';

export const Section = styled.section`
  position: relative;
  overflow: hidden;
  background: transparent;
`;

export const ServicesList = styled.div`
  width: 100%;
  padding: clamp(3.5rem, 8vw, 6.75rem) clamp(1.35rem, 5.5vw, 3rem);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: clamp(3.75rem, 9vw, 7.5rem);
`;

export const ServiceRow = styled.article`
  width: 100%;
  box-sizing: border-box;
`;

export const ServiceContent = styled.div<ServiceContentProps>`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(7rem, 28%);
  align-items: stretch;

  ${({ $imageSide }) =>
    $imageSide === 'left' &&
    `
      grid-template-columns: minmax(7rem, 28%) minmax(0, 1fr);
    `}

  @media (max-width: 36rem) {
    grid-template-columns: minmax(0, 1fr) minmax(5.5rem, 31%);

    ${({ $imageSide }) =>
      $imageSide === 'left' &&
      `
        grid-template-columns: minmax(5.5rem, 31%) minmax(0, 1fr);
      `}
  }
`;

export const TextColumn = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: clamp(0.75rem, 6%, 3.75rem);
  box-sizing: border-box;
  text-align: center;
  color: ${ink};
`;

export const ImageCell = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ServiceImage = styled(CircleImage)`
  && {
    width: min(100%, clamp(7rem, 24vw, 17rem));
    height: auto;
    aspect-ratio: 1;
  }
`;

export const ServiceTitle = styled.h2`
  width: 100%;
  min-width: 0;
  color: ${ink};
  font-size: clamp(1.15rem, 3.75vw, 2.2rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0;
  text-transform: uppercase;
  overflow-wrap: anywhere;
`;

export const ServiceDescription = styled.p`
  width: 100%;
  min-width: 0;
  margin: clamp(0.65rem, 1.3vw, 0.9rem) 0 0;
  color: ${ink};
  font-size: clamp(0.9rem, 2.44vw, 1.48rem);
  font-weight: 800;
  line-height: 1.23;
  text-align: center;
  overflow-wrap: anywhere;

  @media (max-width: 36rem) {
    font-size: clamp(0.78rem, 3.38vw, 1.1rem);
    line-height: 1.18;
  }
`;

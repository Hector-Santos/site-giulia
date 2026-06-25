import styled from 'styled-components';

export const Footer = styled.footer`
  position: relative;
  padding: clamp(3rem, 8vw, 6.5rem) clamp(1.35rem, 7vw, 4.5rem)
    clamp(5rem, 12vw, 9rem);
  box-sizing: border-box;
`;

export const Panel = styled.div`
  width: min(100%, 64rem);
  margin-inline: auto;
  padding: clamp(1rem, 3.5vw, 2rem) clamp(1rem, 5vw, 3rem);
  box-sizing: border-box;
  background: #f8c8a4;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 5vw, 4.5rem);

  @media (max-width: 34rem) {
    gap: clamp(0.75rem, 3vw, 1.25rem);
  }
`;

export const Item = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: clamp(0.45rem, 1.5vw, 0.85rem);
  text-align: center;
`;

export const IconPlaceholder = styled.div`
  width: min(100%, clamp(4.5rem, 13vw, 7.5rem));
  aspect-ratio: 1;
  background: #ffffff;
  border-radius: 0.2rem;
  display: grid;
  place-items: center;

  &::after {
    content: 'IMAGE';
    color: #768226;
    font-size: clamp(0.55rem, 1.2vw, 0.75rem);
    font-weight: 900;
    line-height: 1;
  }
`;

export const ItemLabel = styled.p`
  max-width: 100%;
  color: #1f1f1f;
  font-size: clamp(0.62rem, 1.5vw, 0.95rem);
  font-weight: 900;
  line-height: 1.15;
  text-transform: uppercase;
  overflow-wrap: anywhere;
`;

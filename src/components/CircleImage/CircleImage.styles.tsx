import styled from 'styled-components';

type CircleProps = {
  $size: number;
};

export const Circle = styled.div<CircleProps>`
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border-radius: 50%;
  background: #f8c8a4;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
`;

export const Image = styled.img`
  width: 95%;
  height: 95%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
`;

export const Placeholder = styled.div`
  width: 95%;
  height: 95%;
  border-radius: 50%;
  background: #f8c8a4;
`;

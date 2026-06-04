import styled from 'styled-components';

export const Footer = styled.footer`
  position: relative;
  min-height: 420px;
  overflow: hidden;
  background: #ffffff;

  &::before {
    content: '';
    position: absolute;
    inset: 126px 0 0;
    background: #c9cf8a;
    clip-path: polygon(0 39%, 100% 0, 100% 100%, 0 100%);
  }
`;

export const Panel = styled.div`
  position: absolute;
  left: 56px;
  right: 56px;
  top: 168px;
  min-height: 166px;
  padding: 16px 28px 18px;
  box-sizing: border-box;
  background: #f8c8a4;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
`;

export const Item = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  text-align: center;
`;

export const IconPlaceholder = styled.div`
  width: 76px;
  height: 76px;
  background: #ffffff;
`;

export const ItemLabel = styled.p`
  color: #050505;
  font-size: 14px;
  font-weight: 900;
  line-height: 1.2;
`;

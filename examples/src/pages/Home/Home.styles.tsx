import styled from 'styled-components';

export const HomeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100vw;
  height: 90vh;
  padding-bottom: 30px;
  box-sizing: border-box;
  overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;


export const Image = styled.img`
  width: 100%;
   @media (max-width: 600px) {
    display: none;
  }
`;

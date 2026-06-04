import styled from 'styled-components';

export const FavoriteContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100vw;
  height: 90vh;
  padding-top: 20px;
  padding-bottom: 30px;
  box-sizing: border-box;
  overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const EmptyFavorite = styled.div`
  align-items: center;
  justify-content: center;
  padding: 5px;
  h1 {
    text-align: center;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 30px;
    font-weight: 600;
    max-width: 350px;
  }
`;

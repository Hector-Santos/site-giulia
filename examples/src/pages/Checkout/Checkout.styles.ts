import styled from 'styled-components';

export const CheckoutContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
  height: 90vh;
  padding: 5vh 5vw;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 600px) {
  }
`;

export const Items = styled.ul`
  display: flex;
  flex-direction: column;
  padding: 0 10px;
  font-size: 20px;
  text-align: left;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 400;
  gap: 10px;
  @media (max-width: 500px) {
  }
`;

export const Item = styled.li`
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 400;
  color: #666;
`;

export const TotalPrice = styled.p<{ total: number }>`
  display: ${({ total }) => (total > 0 ? 'inline-block' : 'hidden')};
  font-size: 60px;
  font-family: 'Saira Condensed';
  font-weight: 600;
  line-height: 80px;
  color: green;
`;

export const SecondaryContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
  @media (max-width: 600px) {
    padding: 10px;
  }
  h1 {
    align-self: center;
    text-align: center;
    font-size: 20px;
    font-weight: 600;
    color: #666;
  }
  h2 {
    align-self: center;
    text-align: center;
    font-size: 20px;
    font-weight: 600;
    color: black;
  }
`;

export const CheckoutButton = styled.button`
  padding: 0;
  align-self: center;
  background-color: green;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 20px;
  box-sizing: border-box;
  height: 45px;
  border-radius: 10px;
  font-weight: 500;
  width: 250px;
  color: white;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: darkgreen;
  }
`;

export const EditOrderButton = styled.button`
  border-radius: 10px;
  height: 40px;
  width: 100%;
  background-color: rgb(240, 240, 240);
  color: #aaa;
  border: solid 3px #aaa;
  font-weight: 600;
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  cursor: pointer;

  &:hover {
    background-color: rgb(255, 125, 255);
    color: rgb(155, 0, 155);
    border-color: rgb(155, 0, 155);
  }
`;

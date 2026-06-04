import styled from 'styled-components';

export const UserProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 500px;
  margin: 5vh 0vh;
  gap: 5vh;
  overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Content = styled.div`
  width: 100vw;
  display: flex;
  justify-content: center;
`;

export const Buttons = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  height: fit-content;
  @media (max-width: 500px) {
    width: 95vw;
    flex-direction: column;
    gap: 3vh;
  }
`;

export const FormContainer = styled.div`
  width: 100%;

  h3{
    color: #000000;
    font-size: 30px;
    line-height: 40px;
    padding-top: 10px;
    font-weight: 500;
    font-family: 'Saira Condensed';
    text-align: center;
    padding-bottom: 20px;
  }
  @media (max-width: 500px) {
    min-width: auto;
    width: 95vw;
  }
`;

export const LogoutButton = styled.div`
  display: flex;
  width: 200px;
  height: 50px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background-color: rgb(200, 0, 0);
  color: rgb(255, 255, 255);
  border: none;
  text-align: center;
  font-weight: 700;
  font-size: 25px;
  font-family: 'Roboto Condensed', sans-serif;
  cursor: pointer;
  &:hover {
    background-color: rgb(255, 0, 0);
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`;

export const TransactionsButton = styled.div`
  display: flex;
  width: 250px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  height: 50px;
  background-color: rgb(200, 100, 200);
  color: rgb(255, 255, 255);
  border: none;
  text-align: center;
  font-weight: 700;
  font-size: 25px;
  font-family: 'Roboto Condensed', sans-serif;
  cursor: pointer;
  &:hover {
    background-color: rgb(255, 100, 255);
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`;

export const TransactionsContainer = styled.div`
  margin-top: 20px;
`;

export const TransactionCard = styled.div`
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  margin-bottom: 10px;
`;

export const TransactionDetails = styled.div`
  margin-bottom: 10px;
`;

export const TotalPrice = styled.div`
  font-weight: bold;
`;

export const TransactionActions = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const ActionButton = styled.a`
  padding: 5px 10px;
  border: none;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  cursor: pointer;
  margin-left: 10px;

  &:hover {
    background-color: #0056b3;
  }
`;

export const GrayLine = styled.div`
  align-self: center;
  width: 90%;
  height: 3px;
  background-color: #e6e6e6;
`;

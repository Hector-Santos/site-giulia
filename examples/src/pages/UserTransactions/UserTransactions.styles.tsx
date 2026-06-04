import styled from 'styled-components';

export const UserTransactionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: fit-content;
  padding-bottom: 20%;
  box-sizing: border-box;
  overflow: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (max-width: 600px) {
    gap: 0;
  }
  h3{
    font-size: 50px;
    font-family: 'Saira Condensed';
    font-weight: 500;
  }
`;

export const TransactionCard = styled.div`
  border: none;
  border-radius: 5px;
  width: 600px;
  background-color: rgb(230, 230, 230);
  padding: 20px;
  margin-bottom: 50px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.1);
  @media (max-width: 600px) {
    width: 80vw;
  }
`;

export const TransactionDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
  h1 {
    font-size: 20px;
    font-family: 'Roboto Condensed', sans-serif;
    font-weight: 400;
  }
`;

export const Items = styled.ul`
  display: flex;
  flex-direction: column;
  padding: 0 20px;
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 400;
  gap: 2px;
  @media (max-width: 500px) {
  }
`;

export const Item = styled.li`
  font-size: 16px;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 400;
  color: #666;
`;

export const TotalPrice = styled.div`
  font-size: 22px;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 500;
`;

export const Status = styled.div<{ status: string }>`
  font-size: 20px;
  font-family: 'Roboto Condensed', sans-serif;
  align-self: center;
  font-weight: 500;
  span {
    color: ${(props) => {
      switch (props.status) {
        case 'Pendente': // "pending"
          return 'rgb(255, 145, 0)';
        case 'Ativo': // "active"
          return 'rgb(0, 183, 255)';
        case 'Pago': // "paid"
          return 'rgb(55, 173, 1)';
        case 'Enviado': // "shipped"
          return 'rgb(0, 166, 172)';
        case 'Entregue': // "delivered"
          return 'rgb(255, 100, 255)';
        case 'Cancelado': // "canceled"
          return 'rgb(255, 0, 0)';
        case 'Em Análise': // "inAnalisis"
          return 'rgb(122, 114, 0)';
        case 'Recusado': // "declined"
          return 'rgb(255, 0, 0)';
        case 'Aguardando': // "waiting"
          return 'rgb(130, 66, 150)';
        default:
          return 'inherit';
      }
    }};
  }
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

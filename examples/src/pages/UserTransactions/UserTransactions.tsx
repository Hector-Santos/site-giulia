import React from 'react';
import axios from 'axios';
import { useQuery } from 'react-query';
import * as Styled from './UserTransactions.styles';
import { useAuth } from '../../context/auth/AuthProvider';
import UserDataForm from '../../components/UserDataForm/UserDataForm';
import { getTransactionsByUserId } from '../../services/trasactions/getTransactionsByUserIdService';
import { SpinnerContainer, Spinner } from '../../styles/spinner';
import { TransactionStatus } from '../../types/transactionTypes';

const UserTransactions = () => {
  const { user, idToken: token, handleLogout } = useAuth();

  const { data: transactions, isLoading } = useQuery(
    'trasactions',
    () => getTransactionsByUserId(user?.uid ?? '', token ?? ''),
    {
      enabled: !!user && !!token,
    }
  );
  if (!transactions || isLoading) {
    return (
      <SpinnerContainer>
        <Spinner />
      </SpinnerContainer>
    );
  } else {
    return (
      <Styled.UserTransactionsContainer>
        <h3>MINHAS COMPRAS</h3>
        {transactions?.map((transaction) => (
          <Styled.TransactionCard key={transaction.id}>
            <Styled.TransactionDetails>
              <h1>ITENS:</h1>
              <Styled.Items>
                {transaction.items.map((item, index) => (
                  <Styled.Item key={index}>
                    {' '}
                    {/* Use index as key here, or a unique identifier from the item */}
                    <b>{item.name.toUpperCase()}</b>
                    <br />
                    <b>VALOR UNITARIO:</b> R$
                    {(item.unit_amount / 100).toFixed(2)}
                    <br />
                    <b>QUANTIDADE:</b> {item.quantity}
                  </Styled.Item>
                ))}
              </Styled.Items>
              <h1>
                FRETE {transaction.shipping.shippingMethod.toUpperCase()} : R$
                {(transaction.shipping.shippingCost / 100).toFixed(2)}
              </h1>
              <Styled.TotalPrice>
                VALOR TOTAL: R${transaction.totalPrice.toFixed(2)}
              </Styled.TotalPrice>
              <Styled.Status status={transaction.status}>
                STATUS: <span>{transaction.status.toUpperCase()}</span>
              </Styled.Status>
            </Styled.TransactionDetails>
            {(transaction.status === TransactionStatus.PENDING ||
              transaction.status === TransactionStatus.ACTIVE) && (
              <Styled.TransactionActions>
                <Styled.ActionButton
                  href={transaction.links.payLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FINALIZAR
                </Styled.ActionButton>
                <Styled.ActionButton
                  href={transaction.links.deactivationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CANCELAR
                </Styled.ActionButton>
              </Styled.TransactionActions>
            )}
          </Styled.TransactionCard>
        ))}
      </Styled.UserTransactionsContainer>
    );
  }
};

export default UserTransactions;

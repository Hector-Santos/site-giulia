// TransactionsDisplay.tsx
import React, { useState } from 'react';
import { useQuery } from 'react-query';
import * as Styled from './Transactions.styles';
import { getAllTransactions } from '../../../services/trasactions/getAllTransactions';
import { useAuth } from '../../../context/auth/AuthProvider';
import { Transaction } from '../../../types/transactionTypes';
import { UserData } from '../../../types/userTypes';

interface Group {
  label: string;
  transactions: Transaction[];
}
type Criterion = 'status' | 'userData.id';

const Transactions: React.FC = () => {
  const [criterion, setCriterion] = useState<Criterion>('userData.id');

  const { idToken } = useAuth();
  const { data: transactions, isLoading } = useQuery('transactions', () =>
    getAllTransactions(idToken)
  );

  const groupTransactions = (
    transactions: Transaction[],
    criterion: 'userData.id' | 'status'
  ): Group[] => {
    return transactions.reduce((groups, transaction) => {
      let key: string | undefined;
      if (criterion === 'userData.id') {
        key = transaction.userData.id; // Access nested userData id
      } else if (criterion === 'status') {
        key = transaction.status;
      }

      if (!key) {
        return groups; // Skip transactions where the key is undefined
      }

      const group = groups.find((g) => g.label === key);
      if (group) {
        group.transactions.push(transaction);
      } else {
        groups.push({
          label: key,
          transactions: [transaction],
        });
      }
      return groups;
    }, [] as Group[]);
  };

  const [showModal, setShowModal] = useState<boolean>(false);
  const [currentUserData, setCurrentUserData] = useState<UserData | null>(null);

  const handleUserInfoClick = (userData: UserData) => {
    setCurrentUserData(userData);
    setShowModal(true);
  };

  if (isLoading) return <Styled.Container>Loading...</Styled.Container>;

  const groups = groupTransactions(transactions || [], criterion);

  return (
    <Styled.Container>
      <div>
        <Styled.Button onClick={() => setCriterion('userData.id')}>
          Group by User ID
        </Styled.Button>
        <Styled.Button onClick={() => setCriterion('status')}>
          Group by Status
        </Styled.Button>
      </div>
      {groups.map((group) => (
        <div key={group.label}>
          <Styled.GroupHeader>
            {criterion === 'userData.id'
              ? `User ID: ${group.label}`
              : `Status: ${group.label}`}
          </Styled.GroupHeader>

          <Styled.TransactionList>
            {group.transactions.map((transaction) => (
              <Styled.TransactionItem key={transaction.id}>
                <Styled.TransactionCard>
                  <Styled.TransactionDetails>
                    <h1>ITEMS:</h1>
                    <Styled.Items>
                      {transaction.items.map((item, index) => (
                        <Styled.Item key={index}>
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
                      FRETE {transaction.shipping.shippingMethod.toUpperCase()}{' '}
                      : R${(transaction.shipping.shippingCost / 100).toFixed(2)}
                    </h1>
                    <Styled.TotalPrice>
                      VALOR TOTAL: R${transaction.totalPrice.toFixed(2)}
                    </Styled.TotalPrice>
                    <Styled.Status status={transaction.status}>
                      STATUS: <span>{transaction.status.toUpperCase()}</span>
                    </Styled.Status>
                  </Styled.TransactionDetails>
                  <button
                    onClick={() => handleUserInfoClick(transaction.userData)}
                  >
                    User Info
                  </button>
                </Styled.TransactionCard>
              </Styled.TransactionItem>
            ))}
          </Styled.TransactionList>

          {showModal && currentUserData && <div />}
        </div>
      ))}
    </Styled.Container>
  );
};

export default Transactions;

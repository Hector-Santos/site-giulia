import React, { useState } from 'react';
import * as Styled from './Options.styles';

type PaymentOptionsProps = {
  setSelectedPayment: React.Dispatch<React.SetStateAction<string>>;
};

const PaymentOptions: React.FC<PaymentOptionsProps> = ({
  setSelectedPayment,
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');

  const selectOption = (option: string) => {
    setSelectedOption(option);
    setSelectedPayment(option);
  };

  return (
    <Styled.OptionsContainer>
      <Styled.Option
        isSelected={selectedOption === 'cartão'}
        onClick={() => selectOption('cartão')}
      >
        <div>CARTÃO</div>
      </Styled.Option>

      <Styled.Option
        isSelected={selectedOption === 'pix'}
        onClick={() => selectOption('pix')}
      >
        <div>
        <p>PIX</p>
        <p>PAGAMENTO A VISTA COM 5% DE DESCONTO</p>
        </div>
      </Styled.Option>
    </Styled.OptionsContainer>
  );
};

export default PaymentOptions;

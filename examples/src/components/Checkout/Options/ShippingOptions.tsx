import React, { useEffect, useState } from 'react';
import * as Styled from './Options.styles';
import { useCart } from '../../../context/cart/CartProvider';

interface IshippingOptions {
  setSelectedShipping: React.Dispatch<React.SetStateAction<string>>;
  hasSedex: boolean;
  hasPac: boolean;
}

const ShippingOptions: React.FC<IshippingOptions> = ({
  setSelectedShipping,
  hasSedex,
  hasPac,
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const { frete } = useCart();

  const selectOption = (option: string) => {
    setSelectedOption(option);
    setSelectedShipping(option);
  };

  useEffect(() => {
    if (!hasSedex && hasPac) {
      setSelectedOption('pac');
      setSelectedShipping('pac');
    } else if (!hasPac && hasSedex) {
      setSelectedOption('sedex');
      setSelectedShipping('sedex');
    } else {
      setSelectedOption('arranged');
      setSelectedShipping('arranged');
    }
  }, [hasSedex, hasPac]);

  return (
    <Styled.OptionsContainer>
      {hasPac && (
        <Styled.Option
          isSelected={selectedOption === 'pac'}
          onClick={() => selectOption('pac')}
        >
          <div>
            <p>PAC</p>

            <p>PREÇO: R$ {(frete.pac.price / 100).toFixed(2)}</p>

            <p>TEMPO ESTIMADO PARA ENTREGA: {frete.pac.delivery_time} Dias</p>
          </div>
        </Styled.Option>
      )}
      {hasSedex && (
        <Styled.Option
          isSelected={selectedOption === 'sedex'}
          onClick={() => selectOption('sedex')}
        >
          <div>
            <p>SEDEX</p>
            <p>PREÇO: R${(frete.sedex.price / 100).toFixed(2)}</p>
            <p>TEMPO ESTIMADO PARA ENTREGA: {frete.sedex.delivery_time} Dias</p>
          </div>
        </Styled.Option>
      )}

      <Styled.Option
        isSelected={selectedOption === 'arranged'}
        onClick={() => selectOption('arranged')}
      >
        <div>
          <p>COMBINAR COM O VENDEDOR</p>
        </div>
      </Styled.Option>
    </Styled.OptionsContainer>
  );
};

export default ShippingOptions;

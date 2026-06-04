import React, { useState, useEffect } from 'react';
import * as Styled from './Checkout.styles';
import Header from '../../components/Header/Header';
import { useCart } from '../../context/cart/CartProvider';
import { useAuth } from '../../context/auth/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { getProductById } from '../../services/products/getProductByIdService';
import { useQueries } from 'react-query';
import ShippingOptions from '../../components/Checkout/Options/ShippingOptions';
import PaymentOptions from '../../components/Checkout/Options/PaymentOptions';
import { checkoutTransaction } from '../../services/checkout/checkoutService';
import { CombinedItem } from '../../types/cartTypes';
import { Spinner, SpinnerContainer } from '../../styles/spinner';

interface FreightPrices {
  [key: string]: number;
}

interface DiscountFactors {
  [key: string]: number;
}

const CheckoutPage: React.FC = () => {
  const { idToken, user, setShowLoginModal } = useAuth();
  const [selectedShipping, setSelectedShipping] = useState<string>('');
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const { cartItems, frete } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/');
    } else if (!frete.pac && !frete.sedex) {
      navigate('/cart');
    }
  }, [cartItems, frete]);

  const productQueries = cartItems.map((item) => ({
    queryKey: ['products', item.productId],
    queryFn: () => getProductById(item.productId),
  }));

  const productResults = useQueries(productQueries);
  const isLoading = productResults.some((result) => result.isLoading);

  const combinedItems = cartItems.map((cartItem, index) => {
    const product = productResults[index].data;
    return { ...cartItem, ...product };
  });

  const productsPrice = combinedItems.reduce((acc, item) => {
    const itemPrice = item.price ?? 0;
    const itemQuantity = item.quantity ?? 0;
    return acc + itemPrice * itemQuantity;
  }, 0);

  useEffect(() => {
    if (!isLoading) {
      const freightPrices: FreightPrices = {
        pac: frete?.pac?.price / 100,
        sedex: frete?.sedex?.price / 100,
        arranged: 0,
      };

      const discountFactors: DiscountFactors = {
        cartão: 1,
        pix: 0.95,
      };
      const freightPrice = freightPrices[selectedShipping];
      const discount = discountFactors[selectedPayment] || 1;

      setTotalPrice(
        Number((productsPrice * discount + freightPrice).toFixed(2))
      );
    }
  }, [selectedPayment, selectedShipping, productsPrice, isLoading]);

  const handleCheckout = async () => {
    if (!idToken || !user?.uid) {
      alert('Faça login para continuar');
      setShowLoginModal(true);
    }
    if (!selectedPayment || !selectedShipping) {
      alert('Selecione a forma de pagamento e a entrega');
    }
    if (
      (selectedPayment !== 'cartão' && selectedPayment !== 'pix') ||
      (selectedShipping !== 'pac' &&
        selectedShipping !== 'sedex' &&
        selectedShipping !== 'arranged')
    ) {
      alert('Forma de pagamento ou entrega inválida');
    }

    const isPaymentPix = selectedPayment === 'pix';
    const transaction = await checkoutTransaction(
      idToken ?? '',
      isPaymentPix,
      selectedShipping
    );
    if (transaction && transaction?.links?.payLink) {
      window.open(transaction.links.payLink, '_blank', 'noopener,noreferrer');
    }
  };
  return (
    <Styled.CheckoutContainer>
      {!combinedItems.length || isLoading ? (
        <SpinnerContainer>
          <Spinner />
        </SpinnerContainer>
      ) : (
        <>
          <Styled.SecondaryContainer>
            <Styled.Items>
              PRODUTOS
              {combinedItems &&
                combinedItems.map((item, index) => (
                  <Styled.Item key={index}>
                    <b>{item.quantity}</b> x <b>{item?.name?.toUpperCase()}</b>{' '}
                    TAMANHO: <b>{item.size}</b> ={' '}
                    <b>
                      R${item?.price && (item.price * item.quantity).toFixed(2)}
                    </b>
                  </Styled.Item>
                ))}
              <span>
                SOMA: <b>R${productsPrice.toFixed(2)}</b>
              </span>
            </Styled.Items>
          </Styled.SecondaryContainer>

          <Styled.SecondaryContainer>
            <h2>SELECIONE O METODO DE ENTREGA</h2>
            <ShippingOptions
              hasSedex={!!frete.sedex}
              hasPac={!!frete.pac}
              setSelectedShipping={setSelectedShipping}
            />
            <h2>SELECIONE A FORMA DE PAGAMENTO</h2>
            <PaymentOptions setSelectedPayment={setSelectedPayment} />
          </Styled.SecondaryContainer>
          <Styled.SecondaryContainer>
            <h1>Total:</h1>
            <Styled.TotalPrice total={totalPrice}>
              R${totalPrice.toFixed(2)}
            </Styled.TotalPrice>
            <Styled.CheckoutButton onClick={handleCheckout}>
              Finalizar Compra
            </Styled.CheckoutButton>
          </Styled.SecondaryContainer>
        </>
      )}
    </Styled.CheckoutContainer>
  );
};

export default CheckoutPage;

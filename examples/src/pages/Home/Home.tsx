import React from 'react';
import { useQuery } from 'react-query';
import ProductList from '../../components/ProductList/ProductList';
import Header from '../../components/Header/Header';
import * as Styled from './Home.styles';
import { getProducts } from '../../services/products/getAllProductsService';
import { useAuth } from '../../context/auth/AuthProvider';
import { Spinner, SpinnerContainer } from '../../styles/spinner';

const Home: React.FC = () => {
  const { idToken: token } = useAuth();
  const { isLoading, data: products } = useQuery('products', () =>
    getProducts()
  );

  if (isLoading) {
    return (
      <SpinnerContainer>
        <Spinner />
      </SpinnerContainer>
    );
  } else {
    return (
      <Styled.HomeContainer>
        <Styled.Image src="./mvfitenesslarge1.png" alt="home" />
        <ProductList products={products ?? []} />
      </Styled.HomeContainer>
    );
  }
};

export default Home;

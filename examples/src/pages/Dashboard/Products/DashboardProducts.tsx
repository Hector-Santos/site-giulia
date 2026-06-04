import { useQuery } from 'react-query';
import Header from '../../../components/Header/Header';
import { useAuth } from '../../../context/auth/AuthProvider';
import { getProducts } from '../../../services/products/getAllProductsService';
import ProductList from '../../../components/ProductList/ProductList';
import { useState } from 'react';
import { Spinner, SpinnerContainer } from '../../../styles/spinner';

const DashboardProducts: React.FC = () => {
  const { idToken: token } = useAuth();
  const {
    isLoading,
    data: products,
    refetch,
  } = useQuery('products', () => getProducts(token));

  if (isLoading){
    return (
      <SpinnerContainer>
        <Spinner />
      </SpinnerContainer>
    )
  } else {
    return (
      <ProductList isDash={true} refetch={refetch} products={products ?? []} />
    );
  }
};

export default DashboardProducts;

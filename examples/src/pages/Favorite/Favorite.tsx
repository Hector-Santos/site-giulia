import React from 'react';
import { useQueries } from 'react-query';
import ProductList from '../../components/ProductList/ProductList';
import Header from '../../components/Header/Header';
import { useFavorite } from '../../context/Favorite/FavoriteProvider';
import * as Styled from './Favorite.styles';
import { getProductById } from '../../services/products/getProductByIdService';
import { Product } from '../../types/productTypes';
import { Spinner, SpinnerContainer } from '../../styles/spinner';

const Favorite: React.FC = () => {
  const { favorite } = useFavorite();

  // Use useQueries to fetch all favorite products in parallel
  const productQueries = useQueries(
    favorite.map((item) => ({
      queryKey: ['product', item],
      queryFn: () => getProductById(item),
      config: {
        enabled: !!favorite,
      },
    }))
  );

  // Filter out any queries that didn't succeed to avoid errors
  const products = productQueries
    .filter((query) => query.isSuccess)
    .map((query) => query.data as Product);

  if (!products || productQueries.some((query) => query.isLoading)) {
    return (
      <SpinnerContainer>
        <Spinner />
      </SpinnerContainer>
    )
  } else if (!favorite.length) {
    return (
      <Styled.FavoriteContainer>
        <Styled.EmptyFavorite>
          <h1>NÃO HÁ ITENS EM FAVORITOS</h1>
        </Styled.EmptyFavorite>
      </Styled.FavoriteContainer>
    );
  } else {
    return <ProductList products={products} />;
  }
};
export default Favorite;

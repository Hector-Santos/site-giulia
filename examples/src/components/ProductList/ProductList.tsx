/* eslint-disable @typescript-eslint/no-empty-function */
import React, { useEffect, useState } from 'react';
import ProductListItem from '../ProductListItem/ProductListItem';
import * as Styled from './ProductList.styles';
import { Product } from '../../types/productTypes';
import Dropdown from '../Dropdown/Dropdown';
import { ReactComponent as Close } from './../../assets/icons/Close.svg';
import { ReactComponent as Search } from './../../assets/icons/Search.svg';
import useScreenWidth from '../CustomHooks/ScreenWidith';
import DashProductListItem from '../Dashboard/ProductListItem/DashProductListItem';
import AddProductInterface from '../Dashboard/AddProductInterface/AddProductInterface';
import { EditProductModal } from '../Modals/EditProductModal/EditProductModal';
import { CreateProductModal } from '../Modals/CreateProductModal/CreateProductModal';
import { DeleteProductModal } from '../Modals/DeleteProductModal/DeleteProductModal';
interface ProductListProps {
  products: Product[];
  isDash?: boolean;
  refetch?: () => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  isDash,
  refetch,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const screenWidth = useScreenWidth();
  const isDesktop = screenWidth > 1200;
  const isMobile = screenWidth < 600;

  const getCategories = (): string[] => {
    return ['Todos', ...new Set(products.map((product) => product.category))];
  };

  const sizes = ['Todos', 'XP', 'P', 'M', 'G', 'GG', 'XG', 'XGG'];

  const orderByOptions = [
    { label: 'ORDENAR', value: '' },
    { label: 'PREÇO: MENOR PARA O MAIOR', value: 'priceLowHigh' },
    { label: 'PREÇO: MAIOR PARA O MENOR', value: 'priceHighLow' },
    { label: 'NOME: A-Z', value: 'nameAZ' },
    { label: 'NOME: Z-A', value: 'nameZA' },
  ];

  const filterAndSortProducts = () => {
    return products
      .filter((product: Product) => {
        const matchesSearchTerm =
          !searchTerm ||
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
          selectedCategory === 'Todos' ||
          selectedCategory === '' ||
          product.category === selectedCategory;
        const hasSizeInStock =
          selectedSize === 'Todos' ||
          selectedSize === '' ||
          (product.stock &&
            (product.stock as { [key: string]: number })[selectedSize] > 0);
        const matchesMinPrice = !minPrice || product.price >= Number(minPrice);
        const matchesMaxPrice = !maxPrice || product.price <= Number(maxPrice);

        return (
          matchesSearchTerm &&
          matchesCategory &&
          hasSizeInStock &&
          matchesMinPrice &&
          matchesMaxPrice
        );
      })
      .sort((a, b) => {
        switch (sortOrder) {
          case 'priceLowHigh':
            return a.price - b.price;
          case 'priceHighLow':
            return b.price - a.price;
          case 'nameAZ':
            return a.name.localeCompare(b.name);
          case 'nameZA':
            return b.name.localeCompare(a.name);
          default:
            return 0;
        }
      });
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };
  const handleDeleteProduct = (product: Product) => {
    setEditingProduct(product);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    if (!isMobile) {
      setShowFilters(true);
    }
  }, [isDesktop, isMobile]);

  return (
    <Styled.Container>
      {isMobile && (
        <Styled.SearchButton
          onClick={() => setShowFilters(true)}
          isShown={!showFilters}
        >
          <Search />
        </Styled.SearchButton>
      )}

      <Styled.SearchFilterContainer isShown={showFilters}>
        <Styled.SearchBarContainer>
          <Styled.SearchBarInput
            type="text"
            placeholder="PESQUISAR..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Styled.SearchBarContainer>

        <Styled.FiltersContainer>
          <Dropdown
            options={getCategories().map((category) => ({
              label: category,
              value: category,
            }))}
            onSelect={setSelectedCategory}
            selectedValue={selectedCategory}
            placeholder="CATEGORIAS"
          />

          <Dropdown
            options={sizes.map((size) => ({ label: size, value: size }))}
            onSelect={setSelectedSize}
            selectedValue={selectedSize}
            placeholder="TAMANHOS"
          />

          <Styled.PriceInput
            type="number"
            placeholder="PREÇO MÍNIMO"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <Styled.PriceInput
            type="number"
            placeholder="PREÇO MÁXIMO"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
          {isMobile ? (
            <Dropdown
              options={orderByOptions}
              onSelect={setSortOrder}
              selectedValue={sortOrder}
              placeholder="ORDENAR"
              style={{ width: '80%' }}
            />
          ) : (
            <Dropdown
              options={orderByOptions}
              onSelect={setSortOrder}
              selectedValue={sortOrder}
              placeholder="ORDENAR"
              style={{ width: '230px' }}
            />
          )}
          {isMobile && (
            <Styled.CloseButton
              onClick={() => setShowFilters(false)}
              isShown={showFilters}
            >
              <Close />
            </Styled.CloseButton>
          )}
        </Styled.FiltersContainer>
      </Styled.SearchFilterContainer>
      <Styled.ProductListContainer>
        {isDash ? (
          <>
            <AddProductInterface setShowModal={setShowCreateModal} />

            {filterAndSortProducts().map((product) => (
              <DashProductListItem
                key={product.id}
                product={product}
                onEdit={() => handleEditProduct(product)}
                onDelete={() => handleDeleteProduct(product)}
              />
            ))}
            {showEditModal && !!editingProduct && (
              <EditProductModal
                product={editingProduct}
                showModal={showEditModal}
                setShowModal={setShowEditModal}
                refetch={refetch ?? (() => {})}
              />
            )}
            {showCreateModal && (
              <CreateProductModal
                showModal={showCreateModal}
                setShowModal={setShowCreateModal}
                refetch={refetch ?? (() => {})}
              />
            )}
            {showDeleteModal && !!editingProduct && (
              <DeleteProductModal
                product={editingProduct}
                showModal={showDeleteModal}
                setShowModal={setShowDeleteModal}
                refetch={refetch ?? (() => {})}
              />
            )}
          </>
        ) : (
          filterAndSortProducts().map((product) => (
            <ProductListItem key={product.id} product={product} />
          ))
        )}
      </Styled.ProductListContainer>
    </Styled.Container>
  );
};

export default ProductList;

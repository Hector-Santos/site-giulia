/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import * as Styled from './DeleteProductModal.styles'; // Adjust imports according to your project
import { Modal } from '../Modal/Modal';
import { Product } from '../../../types/productTypes';
import { ReactComponent as CloseCircle } from '../../../assets/icons/CloseCircle.svg';
import { useAuth } from '../../../context/auth/AuthProvider';
import { deleteProductById } from '../../../services/products/deleteProductByIdService';

interface EditProductProps {
  product: Product;
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  refetch: () => void;
}

export const DeleteProductModal: React.FC<EditProductProps> = ({
  product,
  showModal,
  setShowModal,
  refetch,
}) => {
  const { idToken } = useAuth();
  const token = idToken ?? '';
  const [showButtons, setShowButtons] = useState(false);
  const [countdown, setCountdown] = useState(5); // Set to 5 seconds

  useEffect(() => {
    let interval: any;
    if (showModal) {
      interval = setInterval(() => {
        setCountdown((prevCountdown) => {
          if (prevCountdown <= 1) {
            clearInterval(interval);
            setShowButtons(true);
            return 0;
          }
          return prevCountdown - 1;
        });
      }, 1000);
    }

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [showModal]);

  const handleDelete = async () => {
    try {
      const response = await deleteProductById(product.id, token);
      response.status === 204 && alert('Produto excluído com sucesso!');
      setShowModal(false);
      refetch();
    } catch (error) {
      alert('Erro ao deletar produto');
      throw new Error('Erro ao deletar produto');
    }
  };

  return (
    <Modal showModal={showModal}>
      <Styled.Container>
        <h1>VOCÊ ESTA PRESTES A EXCLUIR O PRODUTO: </h1>
        <h2>{product.name.toUpperCase()}</h2>
        <h3>ATENÇÃO, ESSA AÇÃO NÃO PODE SER DESFEITA</h3>
        {showButtons ? (
          <Styled.Frame>
            <Styled.Button onClick={handleDelete}>DELETAR</Styled.Button>
            <Styled.Button
              style={{ backgroundColor: 'rgb(0, 133, 221)' }}
              onClick={() => setShowModal(false)}
            >
              CANCELAR
            </Styled.Button>
          </Styled.Frame>
        ) : (
          <Styled.Spinner>{countdown}</Styled.Spinner>
        )}
      </Styled.Container>
    </Modal>
  );
};

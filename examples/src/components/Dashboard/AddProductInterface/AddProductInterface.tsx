/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react';
import * as Styled from './AddProductInterface.styles';
import { ReactComponent as Plus } from '../../../assets/icons/Plus.svg';

interface AddProductInterfaceProps {
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}

// Component definition
const AddProductInterface: React.FC<AddProductInterfaceProps> = ({
  setShowModal,
}) => {
  return (
    <Styled.ItemWrapper onClick={() => setShowModal(true)}>
      <Styled.ImageWrapper>
        <Styled.AddContainer>
          <Plus />
        </Styled.AddContainer>
      </Styled.ImageWrapper>
      ADICIONAR PRODUTO
    </Styled.ItemWrapper>
  );
};

export default AddProductInterface;

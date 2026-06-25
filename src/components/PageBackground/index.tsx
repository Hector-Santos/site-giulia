import React from 'react';
import * as Styled from './styles';

const PageBackground: React.FC = () => {
  return (
    <Styled.Background aria-hidden="true">
      <Styled.HeroBlock />
      <Styled.ServicesBlock />
      <Styled.FooterBlock />
    </Styled.Background>
  );
};

export default PageBackground;

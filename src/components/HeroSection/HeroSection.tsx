import React from 'react';
import CircleImage from '../CircleImage/CircleImage';
import TextBox from '../TextBox/TextBox';
import * as Styled from './HeroSection.styles';

const HeroSection: React.FC = () => {
  return (
    <Styled.Hero>
      <Styled.LogoMark>logo</Styled.LogoMark>
      <Styled.Intro>
        <Styled.Title>Giulia Votto</Styled.Title>
        <Styled.Subtitle>Psicóloga Clínica</Styled.Subtitle>
        <Styled.Crp>CRP 07/31211</Styled.Crp>
      </Styled.Intro>
      <Styled.PortraitArea>
        <CircleImage size={250} alt="Retrato de Giulia Votto" />
      </Styled.PortraitArea>
      <Styled.WhatsAppBox>
        <TextBox>Botão para WA</TextBox>
      </Styled.WhatsAppBox>
    </Styled.Hero>
  );
};

export default HeroSection;

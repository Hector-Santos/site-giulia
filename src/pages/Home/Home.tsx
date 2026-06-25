import React from 'react';
import FooterLinks from '../../components/FooterLinks/FooterLinks';
import HeroSection from '../../components/HeroSection/HeroSection';
import PageBackground from '../../components/PageBackground';
import ServicesSection from '../../components/ServicesSection/ServicesSection';
import * as Styled from './Home.styles';

const Home: React.FC = () => {
  return (
    <Styled.PageShell>
      <Styled.HomeContainer>
        <PageBackground />
        <Styled.ContentLayer>
          <HeroSection />
          <ServicesSection />
          <FooterLinks />
        </Styled.ContentLayer>
      </Styled.HomeContainer>
    </Styled.PageShell>
  );
};

export default Home;

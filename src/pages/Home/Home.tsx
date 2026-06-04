import React from 'react';
import FooterLinks from '../../components/FooterLinks/FooterLinks';
import HeroSection from '../../components/HeroSection/HeroSection';
import ServicesSection from '../../components/ServicesSection/ServicesSection';
import * as Styled from './Home.styles';

const Home: React.FC = () => {
  return (
    <Styled.PageShell>
      <Styled.HomeContainer>
        <Styled.DesignStage>
          <HeroSection />
          <ServicesSection />
          <FooterLinks />
        </Styled.DesignStage>
      </Styled.HomeContainer>
    </Styled.PageShell>
  );
};

export default Home;

import React from 'react';
import * as Styled from './HeroSection.styles';

const HeroSection: React.FC = () => {
  return (
    <Styled.HeroSection>
      <Styled.LeftColumn>
        <Styled.LogoFrame>
          <Styled.LogoImage src="/logo.png" alt="Giulia Votto Tottaro" />
        </Styled.LogoFrame>

        {/* <Styled.IdentityFrame>
          <Styled.Name>Giulia Votto</Styled.Name>
          <Styled.Role>Psicóloga Clínica</Styled.Role>
          <Styled.Crp>CRP 07/31211</Styled.Crp>
        </Styled.IdentityFrame>*/}
      </Styled.LeftColumn> 
    
      <Styled.MiddleColumn >

        <Styled.WhatsAppRow>
          <Styled.IconFrame>
            <Styled.IconImage src="/wpp.png" alt="" aria-hidden="true" />
          </Styled.IconFrame>
          <Styled.ContactText style={{ color: '#768226' }}>(41) 9873-25574</Styled.ContactText>
        </Styled.WhatsAppRow>

        <Styled.InstagramRow>
          
          <Styled.ContactText>@giulia.tottaro</Styled.ContactText>
          <Styled.IconFrame>
            <Styled.IconImage src="/instagram.png" alt="" aria-hidden="true" />
          </Styled.IconFrame>
        </Styled.InstagramRow>
      </Styled.MiddleColumn>

      <Styled.RightColumn >
        <Styled.PortraitFrame>
          <Styled.PortraitImage src="/giulia.png" alt="Giulia Votto" />
        </Styled.PortraitFrame>
      </Styled.RightColumn>
    </Styled.HeroSection>
  );
};

export default HeroSection;

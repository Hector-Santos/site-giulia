import styled from 'styled-components';

export const HeroSection = styled.section`
  height: 400px;
  padding: 0px 30px 0px 30px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between; 
  position: relative;
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 30%;
  align-items: center;
  justify-content: center;
  

  @media (max-width: 620px) {
    gap: 24px;
  }
`;


export const MiddleColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: left;
  padding-top: 10%;
  height: 100%;
  gap: 5%;
  width: 35%;
`;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 30%;
  @media (max-width: 620px) {
    gap: 24px;
  }
`;


export const LogoFrame = styled.div`
  width:100%;
  height: auto;
  align-self: start;
  justify-self: center;
  margin-bottom: 10%;  
`;

export const LogoImage = styled.img`
  width: 100%;
  height: 100%;
`;

export const IdentityFrame = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  align-self: center;
  gap: 4px;
`;

export const PortraitFrame = styled.div`
position: absolute;
right: 30px;
bottom: -30px;  
 
`;

export const PortraitImage = styled.img`
  max-height: 450px;
  height: 35vw;
`;

export const WhatsAppRow = styled.div`
  display: flex;
  width: fit-content;
  align-items: center;
  justify-content: end;
  align-self: end;

  `;

export const InstagramRow = styled.div`
  align-items: center;
  display: flex;
  align-self: start;
`;

export const IconFrame = styled.div`
  width: 25%;
 
`;

export const IconImage = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
`;

export const ContactText = styled.p`
  color: #b02c0c;
  font-size: clamp(0.5rem, 2.5vw, 2rem);
  font-weight: 800;
  white-space: nowrap;
  margin-bottom: 2%;
`;

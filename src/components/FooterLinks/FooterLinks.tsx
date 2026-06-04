import React from 'react';
import * as Styled from './FooterLinks.styles';

type FooterItem = {
  label: string;
};

const footerItems: FooterItem[] = [
  { label: 'Meu Instagram' },
  { label: 'Código de Ética Psicólogos' },
  { label: 'Site CRPRS' },
];

const FooterLinkItem: React.FC<FooterItem> = ({ label }) => {
  return (
    <Styled.Item>
      <Styled.IconPlaceholder />
      <Styled.ItemLabel>{label}</Styled.ItemLabel>
    </Styled.Item>
  );
};

const FooterLinks: React.FC = () => {
  return (
    <Styled.Footer>
      <Styled.Panel>
        {footerItems.map((item) => (
          <FooterLinkItem key={item.label} label={item.label} />
        ))}
      </Styled.Panel>
    </Styled.Footer>
  );
};

export default FooterLinks;

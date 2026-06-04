import React from 'react';
import InstagramBadge from '../InstagramBadge/InstagramBadge';
import ServiceItem, { ServiceVariant } from '../ServiceItem/ServiceItem';
import * as Styled from './ServicesSection.styles';

type ServiceConfig = {
  label: string;
  circleSize: number;
  variant: ServiceVariant;
  className: string;
};

const services: ServiceConfig[] = [
  {
    label: 'EMDR',
    circleSize: 144,
    variant: 'left',
    className: 'service-emdr',
  },
  {
    label: 'Terapia dos Esquemas',
    circleSize: 144,
    variant: 'leftWide',
    className: 'service-schemas',
  },
  {
    label: 'Cognitivo-Comportamental',
    circleSize: 144,
    variant: 'leftLine',
    className: 'service-cognitive',
  },
  {
    label: 'Online',
    circleSize: 86,
    variant: 'left',
    className: 'service-online',
  },
  {
    label: 'Individual',
    circleSize: 144,
    variant: 'right',
    className: 'service-individual',
  },
  {
    label: 'Casal',
    circleSize: 144,
    variant: 'rightLabelLeft',
    className: 'service-couple',
  },
  {
    label: 'Família',
    circleSize: 144,
    variant: 'rightLabelLeft',
    className: 'service-family',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <Styled.Section>
      <Styled.InstagramPosition>
        <InstagramBadge />
      </Styled.InstagramPosition>
      {services.map((service) => (
        <ServiceItem
          key={service.label}
          label={service.label}
          circleSize={service.circleSize}
          variant={service.variant}
          className={service.className}
        />
      ))}
    </Styled.Section>
  );
};

export default ServicesSection;

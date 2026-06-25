import React from 'react';
import * as Styled from './ServicesSection.styles';

type Service = {
  title: string;
  description: string;
  imageSide: 'left' | 'right';
  imageUrl: string;
};

const placeholderText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const services: Service[] = [
  {
    title: 'EMDR',
    description: placeholderText,
    imageSide: 'right',
    imageUrl: '/EMDR.png',
  },
  {
    title: 'TERAPIA DOS ESQUEMAS',
    description: placeholderText,
    imageSide: 'left',
    imageUrl: '/Esquemas.png',
  },
  {
    title: 'COGNITIVO-COMPORTAMENTAL',
    description: placeholderText,
    imageSide: 'right',
    imageUrl: '/TCC.png',
  },
  {
    title: 'ONLINE',
    description: placeholderText,
    imageSide: 'left',
    imageUrl: '/Online.png',
  },
  {
    title: 'INDIVIDUAL',
    description: placeholderText,
    imageSide: 'right',
    imageUrl: '/Individual.png',
  },
  {
    title: 'CASAL',
    description: placeholderText,
    imageSide: 'left',
    imageUrl: '/Casal.png',
  },
  {
    title: 'FAMÍLIA',
    description: placeholderText,
    imageSide: 'right',
    imageUrl: '/Familia.png',
  },
];

const ServiceBlock: React.FC<Service> = ({
  title,
  description,
  imageSide,
  imageUrl,
}) => {
  const image = (
    <Styled.ImageCell>
      <Styled.ServiceImage
        size={1}
        imageUrl={imageUrl}
        alt={`Imagem ${title}`}
      />
    </Styled.ImageCell>
  );

  const text = (
    <Styled.TextColumn>
      <Styled.ServiceTitle>{title}</Styled.ServiceTitle>
      <Styled.ServiceDescription>{description}</Styled.ServiceDescription>
    </Styled.TextColumn>
  );

  return (
    <Styled.ServiceRow>
      <Styled.ServiceContent $imageSide={imageSide}>
        {imageSide === 'left' ? image : text}
        {imageSide === 'left' ? text : image}
      </Styled.ServiceContent>
    </Styled.ServiceRow>
  );
};

const ServicesSection: React.FC = () => {
  return (
    <Styled.Section>
      <Styled.ServicesList>
        {services.map((service) => (
          <ServiceBlock key={service.title} {...service} />
        ))}
      </Styled.ServicesList>
    </Styled.Section>
  );
};

export default ServicesSection;

// StyledCarousel.js
import styled from 'styled-components';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ReactComponent as Arrow } from './../../assets/icons/Arrow.svg';

export const Image = styled.img`
  position: relative;
  width: 100%; // Make the image responsive to the container width
  display: block; // Remove extra space below the image
  height: auto; // Keep the aspect ratio of the image
  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const CarouselContainer = styled.div<{ isOnModal?: boolean }>`
  position: relative;
  width: ${(props) => (props.isOnModal ? '100%' : '90%')};
  height: ${(props) => (props.isOnModal ? 'auto' : 'fit-content')};
  min-height: ${(props) => (props.isOnModal ? '300px' : 'auto')};
  //padding: ${(props) => (props.isOnModal ? '0px 15px 15px 15px' : '0px')};
  box-sizing: border-box;
  @media (max-width: 1200px) {
    max-width: 80%;
  }
  @media (max-width: 600px) {
    padding-left: 0px;

    max-width: 100%;
    width: 100%;
  }
`;

export const NoImagesContainer = styled.div`
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 100%;
  max-height: 50vh;
  position: relative;

  p {
    position: absolute;
    bottom: 25px;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 25px;
    font-weight: 500;
    color: #000000;
  }
`;

export const SingleImageContainer = styled.div<{ isOnModal?: boolean }>`
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  width: 100%;
  img {
    width: ${(props) => (props.isOnModal ? '100%' : '50%')};
    height: auto;
  }
  @media (max-width: 1200px) {
    padding-top: 20px;
    width: 100%;
    img {
      width: 70%;
    }
  }
  @media (max-width: 600px) {
    img {
      width: 100%;
    }
    max-width: 100%;
    width: 100%;
  }
`;

export const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  @media (max-width: 600px) {
    width: 100%;
  }
`;

// export const CustomRightArrow = styled(Arrow)<{ isOnModal?: boolean }>`
//   z-index: 1;
//   display: block;
//   position: absolute;
//   fill: white;
//   stroke: rgb(255, 255, 255);
//   top: 49.79%;
//   right: ${(props) => (props.isOnModal ? '0px' : '-20px')};
//   width: ${(props) => (props.isOnModal ? '15px' : '20px')};
//   height: 99.15%;
//   background-color: rgb(250, 160, 250);
//   &:hover {
//     background-color: rgb(250, 160, 250);
//   }
//   @media (max-width: 1200) {
//     display: none !important;
//   }
//   @media (max-width: 600px) {
//     display: none !important;
//   }
// `;

// export const CustomLeftArrow = styled(Arrow)<{ isOnModal?: boolean }>`
//   z-index: 1;
//   transform: rotate(180deg);
//   position: absolute;
//   fill: white;
//   stroke: white;
//   top: 0px;
//   left: ${(props) => (props.isOnModal ? '-15px' : '-20px')};
//   width: ${(props) => (props.isOnModal ? '15px' : '20px')};
//   height: 99.2%;
//   background-color: rgb(250, 160, 250);
//   &:hover {
//     background-color: rgb(250, 160, 250);
//   }
//   @media (max-width: 1200) {
//     display: none !important;
//   }
//   @media (max-width: 1200) {
//     display: none !important;
//   }
// `;

export const DeleteButton = styled.button`
  z-index: 10 !important;
  position: absolute;
  background-color: rgba(255, 255, 255, 0.5);
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 0, 0, 0.5);
  right: 10px;
  top: 10px;
  cursor: pointer;
  svg {
    width: 80%;
    height: 80%;
    stroke-width: 2px;
    stroke: rgba(255, 0, 0, 0.5);
  }

  &:hover {
    border: 3px solid red;
    background-color: red;
    svg {
      stroke: white;
    }
  }

  @media (max-width: 1200px) {
    border: 3px solid red;
    background-color: red;
    svg {
      stroke: white;
    }
  }
`;

export const ClickableArea = styled.div<{ side: string; isOnModal?: boolean }>`
  z-index: 2;
  position: absolute;
  ${({ isOnModal }) => (isOnModal ? 'bottom: 0;' : 'top: 0;')}
  width: 50%;
  height: 80%;
  cursor: pointer;
  ${({ side }) => (side === 'left' ? 'left: 0;' : 'right: 0;')}
  -webkit-user-select: none; 
  -moz-user-select: none; 
  -ms-user-select: none; 
  user-select: none;
`;

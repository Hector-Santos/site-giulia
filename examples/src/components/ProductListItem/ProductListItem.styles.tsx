import styled from 'styled-components';

export const ItemWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: #f5f5f5;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  width: 400px;
  height: 620px;
  gap: 20px;
  overflow: hidden;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  position: relative;
  align-items: flex-start;
  justify-content: flex-start;
  width: 100%;
`;

export const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-evenly;
  gap: 15px;
  width: 90%;
  height: 100%;
`;

export const Image = styled.img`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

export const Name = styled.h3`
  color: #000000;
  font-size: 22px;
  line-height: 24px;
  font-weight: 500;
  font-family: 'Saira Condensed';
  text-align: left;
  word-wrap: break-word;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const Id = styled.p`
  color: #666;
  font-size: 1em;
`;

export const Price = styled.div`
  color: #333;
  font-weight: bold;
`;

export const Button = styled.button<{ $isToggled: boolean }>`
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background-color: ${(props) =>
    props.$isToggled
      ? 'rgb(255, 180, 255);'
      : 'rgba(255, 100, 255, 0.3)'}; // Transparent purpleish pink
  border-color: ${(props) =>
    props.$isToggled ? 'rgb(200,100, 200)' : 'rgba(180, 100, 180, 0.3)'};
  border-width: 3px;
  border-style: solid;
  position: absolute;
  left: 10px;
  top: 10px;
  cursor: pointer;
  svg {
    width: 80%;
    height: 80%;
    stroke: ${(props) =>
      props.$isToggled ? 'rgb(130, 0, 130)' : 'rgba(130, 0, 130, 0.3)'};

    fill: ${(props) => (props.$isToggled ? 'rgb(250, 0, 200)' : 'none')};
  }
`;
export const NoImagesContainer = styled.div`
  z-index: 0;
  display: flex;
  position: relative;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;

  p {
    position: absolute;
    bottom: 25px;
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 25px;
    font-weight: 500;
    color: #000000;
  }
`;

import styled from 'styled-components';

export const ImageUploaderContainer = styled.div`
  z-index: 2;
  position: absolute;
  left: 10px;
  top: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
  width: fit-content;
`;

export const HiddenInput = styled.input`
  display: none; // Hide the input
`;

export const AddImagesButton = styled.button`
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 100, 255, 0.3);
  border-color: rgba(200, 100, 200, 0.3);
  border-style: solid;
  border-width: 3px;
  cursor: pointer;
  svg {
    width: 80%;
    height: 80%;
    stroke: rgba(200, 100, 200, 0.3);
    stroke-width: 2;
    fill: none;
  }
  &:hover {
    border-color: rgb(200, 100, 200);
    background-color: rgb(255, 180, 255);
    svg {
      stroke: rgb(200, 100, 200);
    }
  }
  @media (max-width: 1200px) {
    border-color: rgb(200, 100, 200);
    background-color: rgb(255, 180, 255);
    svg {
      stroke: rgb(200, 100, 200);
    }
  }
  @media (max-width: 600px) {
  }
`;
export const Label = styled.label`
  color: #666;
  background-color: transparent;
  font-style: normal;
  font-weight: 500;
  font-size: 18px;
`;

import styled from 'styled-components';

export const LoginContainer = styled.div`
  width: 100vw;
  min-height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(24, 29, 32, 0.1);
  backdrop-filter: blur(8px);
  z-index: 99;
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  width: 100%;
  gap: 16px;
  width: 300px;
  background-color: #ffffff;
  padding: 40px 40px 40px 40px;
`;

export const CloseButton = styled.button`
  position: absolute;
  right: 10px;
  top: 10px;
  width: 30px;
  height: 30px;
  border: none;
  background-color: transparent;
  svg {
    width: 100%;
    height: 100%;
    fill: #db4437;
  }
`;

export const GoogleButton = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #db4437;
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  color: white;
  border: none;
  height: 40px;
  border-radius: 100px;
  cursor: pointer;
  font-size: 17px;

  // Adjustments for the icon size and color can be made here
  svg {
    position: absolute;
    left: 10px;
    width: 30px;
    height: 30px;
    fill: white;
  }

  &:hover {
    background-color: #b03024;
  }
`;

export const FacebookButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #3b5998;
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  color: white;
  border: none;
  height: 40px;
  border-radius: 100px;
  cursor: pointer;
  font-size: 16px;

  svg {
    position: absolute;
    left: 15px;
    width: 20px;
    height: 20px;
    fill: white;
  }

  &:hover {
    background-color: #2a4373;
  }
`;

export const EmailPasswordContainer = styled.div`
  // Example styling for EmailPasswordContainer
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border: 2px solid #ccc;
  border-radius: 5px;
`;

export const EmailPasswordTitle = styled.h3`
  // Example styling for EmailPasswordTitle
  margin: 0;
  padding-bottom: 10px;
  font-family: 'Roboto', sans-serif;
  font-weight: 800;
  font-size: 15px;
`;

export const EmailButton = styled.button`
  // Example styling for EmailButton
  background-color: rgb(0, 109, 199);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: rgb(0, 140, 255);
  }
`;

export const CancelButton = styled.button`
  // Example styling for EmailButton
  background-color: rgb(189, 7, 7);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: rgb(223, 0, 0);
  }
`;

export const ResendButton = styled.button`
  background-color: rgb(0, 201, 140);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: rgb(0, 177, 124);
  }
`;


export const VerifiedButton = styled.button`
  // Example styling for EmailButton
  background-color: rgb(180, 0, 204);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: rgb(255, 0, 255);
  }
`;


export const ToggleButton = styled.button`
  background-color: transparent;
  color: #007bff;
  border: none;
  cursor: pointer;
  margin-top: 10px;

  &:hover {
    text-decoration: underline;
  }
`;

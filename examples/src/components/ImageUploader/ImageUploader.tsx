import React from 'react';
import * as Styled from './ImageUploader.styles'; // Adjust the import path as needed
import { ReactComponent as Plus } from './../../assets/icons/Plus.svg';

// Define an interface for the component's props
interface ImageUploaderProps {
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ handleFileChange }) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);


  const handleButtonClick = (e:React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };
  
  return (
    <Styled.ImageUploaderContainer>
      <Styled.HiddenInput
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        accept="image/png, image/webp, image/jpg, image/jpeg" // Restrict file types
      />

      <Styled.AddImagesButton type="button" onClick={(e) => handleButtonClick(e)}>
        <Plus />
      </Styled.AddImagesButton>
    </Styled.ImageUploaderContainer>
  );
};

export default ImageUploader;

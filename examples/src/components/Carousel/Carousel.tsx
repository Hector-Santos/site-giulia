/* eslint-disable @typescript-eslint/no-empty-function */
import Slider from 'react-slick';
import * as Styled from './Carousel.styles';
import { ReactComponent as NoImage } from './../../assets/icons/NoImage.svg';
import { ReactComponent as Delete } from './../../assets/icons/Delete.svg';
import { ImagePaths } from '../../types/productTypes';
import useScreenWidth from '../CustomHooks/ScreenWidith';
import { set } from 'react-hook-form';
import React, {
  LegacyRef,
  MutableRefObject,
  RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import ImageUploader from '../ImageUploader/ImageUploader';
import { Spinner } from '../../styles/spinner';

interface CombinedImage extends ImagePaths {
  isNew: boolean;
  file: File | null;
}

interface SliderInstance {
  slickNext: () => void;
  slickPrev: () => void;
}

interface CarouselProps {
  imagePaths?: ImagePaths[];
  newImages?: File[];
  enableDelete?: boolean;
  isOnModal?: boolean;
  isLoading?: boolean;
  handleFileChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  setNewImages?: React.Dispatch<React.SetStateAction<File[]>>;
  setImagesToRemove?: React.Dispatch<React.SetStateAction<string[]>>;
}

const Carousel = ({
  imagePaths: existingImages,
  isLoading,
  newImages,
  enableDelete,
  isOnModal,
  handleFileChange,
  setNewImages,
  setImagesToRemove,
}: CarouselProps) => {
  const screenWidth = useScreenWidth();
  const IsDesktop = screenWidth >= 1200;

  const [combinedImages, setCombinedImages] = useState<CombinedImage[]>();
  const sliderRef = useRef<SliderInstance | null>(null);

  useEffect(() => {
    if (existingImages) {
      const combinedImages: CombinedImage[] = [
        ...existingImages.map((img: ImagePaths) => ({
          ...img,
          file: null,
          isNew: false,
        })),
        ...(newImages || []).map((file) => ({
          pathUrl: '',
          signedPathUrl: URL.createObjectURL(file),
          file,
          isNew: true,
        })),
      ];
      setCombinedImages(combinedImages);
    }
  }, [existingImages, newImages, setNewImages, setImagesToRemove]);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    pauseOnFocus: true,
    speed: 500,
    slidesToShow: IsDesktop && !isOnModal ? 2 : 1,
    slidesToScroll: 1,
    draggable: true,
    swipe: true,
    swipeToSlide: true,

    nextArrow: <div style={{ display: 'hidden' }} onClick={() => {}} />,
    prevArrow: <div style={{ display: 'hidden' }} onClick={() => {}} />,
  };

  const handleDeleteClick = (
    image: CombinedImage,
    e?: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e?.stopPropagation(); // This stops the click event from propagating to the parent div
    if (image.isNew && setNewImages) {
      setNewImages((prev) => prev.filter((file) => file !== image.file));
    } else if (setImagesToRemove) {
      setImagesToRemove((prev) => [...prev, image.pathUrl]);
      setCombinedImages((prev) =>
        prev?.filter((img) => img.pathUrl !== image.pathUrl)
      );
    }
  };

  const handlePrev = () => {
    if (sliderRef && sliderRef.current) {
      sliderRef.current.slickPrev(); // Navigate to the previous slide
    }
  };

  const handleNext = () => {
    if (sliderRef && sliderRef.current) {
      sliderRef.current.slickNext(); // Navigate to the next slide
    }
  };
  if (isLoading || !combinedImages) {
    return (
      <Styled.NoImagesContainer>
        <Spinner style={{ marginTop: '0' }} />;
      </Styled.NoImagesContainer>
    );
  }
  if (combinedImages?.length === 0) {
    return (
      <Styled.NoImagesContainer>
        <NoImage />
        <p>Nenhuma imagem encontrada</p>
        {isOnModal && handleFileChange && (
          <ImageUploader handleFileChange={handleFileChange} />
        )}
      </Styled.NoImagesContainer>
    );
  }

  // Handling for a single image
  if (combinedImages?.length === 1) {
    const singleImage = combinedImages[0];
    return (
      <Styled.SingleImageContainer isOnModal={isOnModal}>
        <img src={singleImage.signedPathUrl} alt="" />
        {enableDelete && (
          <Styled.DeleteButton
            type="button"
            onClick={() => handleDeleteClick(singleImage)}
          >
            <Delete />
          </Styled.DeleteButton>
        )}
        {isOnModal && handleFileChange && (
          <ImageUploader handleFileChange={handleFileChange} />
        )}
      </Styled.SingleImageContainer>
    );
  }

  // Handling for multiple images with react-slick
  return (
    <Styled.CarouselContainer isOnModal={isOnModal}>
      {IsDesktop && (
        <Styled.ClickableArea
          isOnModal={isOnModal}
          side="left"
          onClick={handlePrev}
        />
      )}

      <Slider
        ref={sliderRef as RefObject<Slider> & (<React, RefObject>() => unknown)}
        {...settings}
      >
        {combinedImages?.map((image, index) => (
          <Styled.ImageContainer key={index}>
            <Styled.Image src={image.signedPathUrl} alt={`Slide ${index}`} />
            {enableDelete && (
              <Styled.DeleteButton
                type="button"
                onClick={(e) => handleDeleteClick(image, e)}
              >
                <Delete />
              </Styled.DeleteButton>
            )}
            {isOnModal && handleFileChange && (
              <ImageUploader handleFileChange={handleFileChange} />
            )}
          </Styled.ImageContainer>
        ))}
      </Slider>
      {IsDesktop && (
        <Styled.ClickableArea
          isOnModal={isOnModal}
          side="right"
          onClick={handleNext}
        />
      )}
    </Styled.CarouselContainer>
  );
};
export default Carousel;

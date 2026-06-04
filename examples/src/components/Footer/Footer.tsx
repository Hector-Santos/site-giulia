/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import * as Styled from './Footer.styles';
import { auth } from '../../firebase';
import LoginModal from '../Modals/LoginModal/LoginModal';
import { ReactComponent as Favorite } from './../../assets/icons/Favorite.svg';
import { ReactComponent as Cart } from './../../assets/icons/Cart.svg';
import { ReactComponent as UserIcon } from './../../assets/icons/User.svg';
import { ReactComponent as Edit } from '../../assets/icons/Edit.svg';
import modamvfitnessLogo from '../../assets/modamvfitnesslogo.png';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth/AuthProvider';
import useScreenWidth from '../CustomHooks/ScreenWidith';

const Footer: React.FC = () => {
  const { isAdmin, idToken, showLoginModal, setShowLoginModal } = useAuth();
  const navigate = useNavigate();
  const screenWidith = useScreenWidth();
  const isMobile = screenWidith <= 600;

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleFavoriteClick = () => {
    navigate('/favorite');
  };

  const handleUserClick = () => {
    if (!idToken) {
      setShowLoginModal(true);
    } else {
      navigate('/userProfile');
    }
  };

  const handleEditClick = () => {
    if (!idToken) {
      setShowLoginModal(true);
    } else {
      navigate('/dashboard/products');
    }
  };
  if (!isMobile) {
    return (
      <Styled.HeaderContainer>
        {isAdmin && (
          <Edit
            onClick={handleEditClick}
            fill="none"
            stroke="black"
            strokeWidth="1.4"
            style={{
              justifySelf: 'flex-start',
              alignSelf: 'center',
              transform: 'scaleX(-1)',
              height: '65%',
              width: 'fit-content',
              position: 'absolute',
              left: '5%',
            }}
          />
        )}
        <Styled.HeaderLogo onClick={handleLogoClick}>
          <img src={modamvfitnessLogo} alt="" />
        </Styled.HeaderLogo>
        <Styled.IconsContainer>
          <UserIcon onClick={handleUserClick} />
          <Cart onClick={handleCartClick} />
          <Favorite onClick={handleFavoriteClick} />
        </Styled.IconsContainer>
        {showLoginModal && (
          <LoginModal
            showModal={showLoginModal}
            setShowModal={
              setShowLoginModal as React.Dispatch<React.SetStateAction<boolean>>
            }
          />
        )}
      </Styled.HeaderContainer>
    );
  } else {
    return (
      <Styled.HeaderContainer>
        <Styled.HeaderLogo
          onClick={handleLogoClick}
          style={{ maxWidth: '40%' }}
        >
          <img src={modamvfitnessLogo} alt="" />
        </Styled.HeaderLogo>
        <Styled.IconsContainer
          style={{ maxWidth: '60%', right: '10px', gap: '10px' }}
        >
          {isAdmin && (
            <Edit
              onClick={handleEditClick}
              fill="none"
              stroke="black"
              strokeWidth="1.4"
              viewBox="0 0 4 24"
              style={{
                paddingTop: '8px',
                width: '45%',
              }}
            />
          )}
          <UserIcon onClick={handleUserClick} />
          <Cart onClick={handleCartClick} />
          <Favorite onClick={handleFavoriteClick} />
        </Styled.IconsContainer>
        {showLoginModal && (
          <LoginModal
            showModal={showLoginModal}
            setShowModal={
              setShowLoginModal as React.Dispatch<React.SetStateAction<boolean>>
            }
          />
        )}
      </Styled.HeaderContainer>
    );
  }
};

export default Footer;

/* eslint-disable @typescript-eslint/no-explicit-any */
// LoginModal.tsx
import React, { useState } from 'react';
import * as Styled from './LoginModal.styles';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  FacebookAuthProvider,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from 'firebase/auth';
import { auth } from '../../../firebase';
import { ReactComponent as Google } from '../../../assets/icons/Google.svg';
import { ReactComponent as Facebook } from '../../../assets/icons/Facebook.svg';
import { ReactComponent as CloseCircle } from '../../../assets/icons/CloseCircle.svg';
import { Input } from '../../Input/Input';
import { createUser } from '../../../services/user/createUserService';
import { BasicUser } from '../../../types/userTypes';
import { userExists } from '../../../services/user/userExistsService';

type LoginModalProps = {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const LoginModal: React.FC<LoginModalProps> = ({
  showModal,
  setShowModal,
}): any => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const toggleSignUp = () => setIsSignUp(!isSignUp);

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();
      const exists = await userExists(user.uid, token);

      if (!exists) {
        const basicUser = {
          id: user.uid,
          email: user.email,
        } as BasicUser;
        // Call your frontend service to create the user in the Firestore database
        await createUser(basicUser, token);
        setShowModal(false);
      } else {
        setShowModal(false);
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleFacebookLogin = async () => {
    const provider = new FacebookAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();
      const exists = await userExists(user.uid, token);

      if (!exists) {
        const basicUser = {
          id: user.uid,
          email: user.email,
        } as BasicUser;
        // Call your frontend service to create the user in the Firestore database
        await createUser(basicUser, token);
        setShowModal(false);
      } else {
        setShowModal(false);
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleAuthWithEmailAndPassword = () => {
    if (isSignUp) {
      if (password === confirmPassword) {
        createUserWithEmailAndPassword(auth, email, password)
          .then(async (userCredential) => {
            await sendEmailVerification(userCredential.user);
            const token = await userCredential.user.getIdToken();

            const basicUser = {
              id: userCredential.user.uid,
              email: userCredential.user.email,
            } as BasicUser;

            await createUser(basicUser, token);
            setShowModal(false);
          })
          .catch((error: any) => {
            throw error;
          });
      } else {
        alert('As senhas não coincidem');
      }
    } else {
      signInWithEmailAndPassword(auth, email, password)
        .then(() => setShowModal(false))
        .catch(alert);
    }
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <Styled.LoginContainer>
      <Styled.Content>
        <Styled.CloseButton onClick={() => setShowModal(false)}>
          <CloseCircle />
        </Styled.CloseButton>
        <Styled.GoogleButton onClick={handleGoogleLogin}>
          <Google />
          LOGIN COM GOOGLE
        </Styled.GoogleButton>
        <Styled.FacebookButton onClick={handleFacebookLogin}>
          <Facebook />
          LOGIN COM FACEBOOK
        </Styled.FacebookButton>
        <Styled.EmailPasswordContainer>
          <Styled.EmailPasswordTitle>
            {isSignUp ? 'CRIE SUA CONTA' : 'LOGIN COM E-MAIL'}
          </Styled.EmailPasswordTitle>
          <Input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{ height: '30px', fontSize: '18px' }}
          />
          <Input
            type={isPasswordVisible ? 'text' : 'password'}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            style={{ height: '30px', fontSize: '18px' }}
          />
          {isSignUp && (
            <Input
              type={isPasswordVisible ? 'text' : 'password'}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirme a Senha"
              style={{ height: '30px', fontSize: '18px' }}
            />
          )}
          <Styled.ToggleButton onClick={togglePasswordVisibility}>
            {isPasswordVisible ? 'Esconder Senhas' : 'Mostrar Senhas'}
          </Styled.ToggleButton>
          <Styled.EmailButton onClick={handleAuthWithEmailAndPassword}>
            {isSignUp ? 'CADASTRAR' : 'LOGIN COM EMAIL'}
          </Styled.EmailButton>
          <Styled.ToggleButton onClick={toggleSignUp}>
            {isSignUp ? 'JÁ TEM UMA CONTA? ENTRE AQUI' : 'CRIAR UMA CONTA'}
          </Styled.ToggleButton>
        </Styled.EmailPasswordContainer>
      </Styled.Content>
    </Styled.LoginContainer>
  );
};

export default LoginModal;

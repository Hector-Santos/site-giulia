import React, { useState } from 'react';
import * as Styled from './VerifyEmail.styles';
import { sendEmailVerification } from 'firebase/auth';
import { useAuth } from '../../context/auth/AuthProvider';
import { useNavigate } from'react-router-dom';

const VerifyEmail: React.FC = (): any => {
  const { handleLogout, user } = useAuth();
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    const navigate = useNavigate();

    const handleVerifiedClick = () => {
      if (user && user.emailVerified) {
        navigate('/');
      } else {
        alert('Por favor, verifique seu e-mail antes de continuar!');
      }
    };

  const handleResendVerification = async () => {
    if (!isButtonDisabled && user) {
      try {
        await sendEmailVerification(user);
        setIsButtonDisabled(true); // Disable button to prevent spamming
        setTimeout(() => setIsButtonDisabled(false), 30000);
      } catch (error) {
        console.error(error);
      }
    } else if (!user) {
      handleLogout();
    }
  };

  return (
    <Styled.LoginContainer>
      <Styled.Content>
        <Styled.EmailPasswordContainer>
          <Styled.EmailPasswordTitle>
            Um link de verificação foi enviado para o seu e-mail. Por favor,
            clique nele para ativar sua conta
          </Styled.EmailPasswordTitle>

          <Styled.ResendButton
            onClick={handleResendVerification}
            disabled={isButtonDisabled}
          >
            {isButtonDisabled ? 'AGUARDE...' : 'REENVIAR'}
          </Styled.ResendButton>
          <Styled.CancelButton onClick={handleLogout}>
            CANCELAR
          </Styled.CancelButton>
          <Styled.VerifiedButton onClick={handleVerifiedClick}>
            RETORNAR
          </Styled.VerifiedButton>
        </Styled.EmailPasswordContainer>
      </Styled.Content>
    </Styled.LoginContainer>
  );
};

export default VerifyEmail;

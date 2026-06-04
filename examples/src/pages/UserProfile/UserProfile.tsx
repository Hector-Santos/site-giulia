import * as Styled from './UserProfile.styles';
import { useAuth } from '../../context/auth/AuthProvider';
import UserDataForm from '../../components/UserDataForm/UserDataForm';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  return (
    <Styled.Content>
    <Styled.UserProfileContainer>
      <Styled.FormContainer>
        <h3>INFORMAÇÕES PESSOAIS</h3>
        <UserDataForm />
      </Styled.FormContainer>
      <Styled.GrayLine />
      <Styled.Buttons>
        <Styled.TransactionsButton
          onClick={() => navigate('/userProfile/transactions')}
        >
          MINHAS COMPRAS
        </Styled.TransactionsButton>
        <Styled.LogoutButton onClick={handleLogout}>
          FAZER LOGOUT
        </Styled.LogoutButton>
      </Styled.Buttons>
    </Styled.UserProfileContainer>
    </Styled.Content>
  );
};

export default UserProfile;

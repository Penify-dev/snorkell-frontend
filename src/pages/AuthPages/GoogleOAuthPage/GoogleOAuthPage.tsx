import { LoginForm } from '@app/components/auth/LoginForm/LoginForm';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { useTranslation } from 'react-i18next';

const GoogleOauthPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('auth.common.login')}</PageTitle>
      <LoginForm />
    </>
  );
};

export default GoogleOauthPage;

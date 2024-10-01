import { Loading } from '@app/components/common/Loading/Loading';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { doRefreshToken } from '@app/store/slices/authSlice';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const LocalHostLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { notification } = useFeedback();

  const getRedirectUrl = useCallback(() => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('redirectUri');
  }, []);

  const handleLogin = useCallback(async () => {
    const redirectUrl = getRedirectUrl();

    if (!redirectUrl) {
      console.log('No redirect URL, navigating to home');
      navigate('/');
      return;
    }

    try {
      console.log('Attempting to refresh token');
      const token = await dispatch(doRefreshToken()).unwrap();
      console.log('Token refreshed, redirecting');
      window.location.href = `${redirectUrl}?token=${token}`;
    } catch (error) {
      console.error('Token refresh failed', error);
      notification.error({
        message: 'Login Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred',
      });
      setIsLoading(false);
      navigate('/auth/login');
    }
  }, [dispatch, getRedirectUrl, navigate, notification]);

  useEffect(() => {
    handleLogin();
  }, [handleLogin]);

  if (!isLoading) {
    return null;
  }

  return <Loading size="12em" />;
};

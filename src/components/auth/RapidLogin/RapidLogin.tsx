import { Loading } from '@app/components/common/Loading/Loading';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { persistToken } from '@app/services/localStorage.service';
import { doRefreshToken } from '@app/store/slices/authSlice';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const RapidLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { notification } = useFeedback();

  const handleLogin = useCallback(async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const message = urlParams.get('message');
    const redirectUrl = urlParams.get('state');
    const shouldKeepWindowOpen = urlParams.get('shouldNotClose') === 'true';

    if (!token) {
      navigate('/auth/login');
      return;
    }

    setIsLoading(true);
    persistToken(token);

    try {
      await dispatch(doRefreshToken()).unwrap();

      if (!shouldKeepWindowOpen) {
        window.close();
      }

      if (message) {
        notification.success({ message });
      }

      if (redirectUrl) {
        window.location.href = `${redirectUrl}?token=${token}`;
      } else {
        navigate('/repositories');
      }
    } catch (error) {
      notification.error({ message: error instanceof Error ? error.message : 'Login failed' });
      navigate('/auth/login');
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, navigate, notification]);

  useEffect(() => {
    handleLogin();
  }, [handleLogin]);

  if (!isLoading) {
    return null;
  }

  return <Loading size="12em" />;
};

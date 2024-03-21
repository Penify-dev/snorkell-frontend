import { Loading } from '@app/components/common/Loading/Loading';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { persistToken } from '@app/services/localStorage.service';
import { doRefreshToken } from '@app/store/slices/authSlice';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const RapidLogin: React.FC = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const message = urlParams.get('message');
  const redirectUrl = urlParams.get('state');
  const shouldKeepWindowOpen = urlParams.get('shouldNotClose') === 'true';

  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { notification } = useFeedback();

  useEffect(() => {
    setIsLoading(true);

    if (!token) {
      navigate('/auth/login');
      return;
    } else {
      persistToken(token);
      dispatch(doRefreshToken())
        .unwrap()
        .then(() => {
          if (!shouldKeepWindowOpen) {
            window.close();
          }

          if (message) {
            notification.success({ message });
          }

          if (redirectUrl) {
            window.location.href = `${redirectUrl}?token=${token}`;
          }

          navigate('/');
          setIsLoading(false);
        })
        .catch((error) => {
          notification.error({ message: error.message });
          setIsLoading(false);
          navigate('/auth/login');
        });
    }
  }, [dispatch, message, navigate, notification, redirectUrl, shouldKeepWindowOpen, token]);

  return isLoading && <Loading size="12em" />;
};

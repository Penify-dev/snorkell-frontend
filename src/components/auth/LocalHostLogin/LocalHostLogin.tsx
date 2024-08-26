import { Loading } from '@app/components/common/Loading/Loading';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { persistToken } from '@app/services/localStorage.service';
import { doRefreshToken } from '@app/store/slices/authSlice';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const LocalHostLogin: React.FC = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const redirectUrl = urlParams.get('redirectUri');
  console.log(redirectUrl);
  
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { notification } = useFeedback();

  useEffect(() => {
    setIsLoading(true);

    console.log("2",redirectUrl);
    if (!redirectUrl) {
      console.log("3, redirectUrl");
      navigate('/');
      return;
    } else {
      console.log("4",redirectUrl);
      dispatch(doRefreshToken())
        .unwrap()
        .then((token) => {
          console.log("5",redirectUrl);
          window.location.href = `${redirectUrl}?token=${token}`;
          
        })
        .catch((error) => {
          notification.error({ message: error.message });
          setIsLoading(false);
          navigate('/auth/login');
        });
    }
  }, [dispatch, navigate, notification, redirectUrl]);

  return isLoading && <Loading size="12em" />;
};

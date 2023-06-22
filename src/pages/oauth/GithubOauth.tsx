import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doGithubLogin } from '@app/store/slices/authSlice';
import { notificationController } from '@app/controllers/notificationController';

const GithubOauth: React.FC = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get('code');
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [, setLoading] = useState(false);
  console.log('code ==> ', code);
  useEffect(() => {
    if (!code) {
      navigate('/');
    } else {
      dispatch(doGithubLogin(code?.toString() as string))
        .unwrap()
        .then(() => navigate('/'))
        .catch((err) => {
          notificationController.error({ message: err.message });
          setLoading(false);
        });
    }
  });

  return (
    <>
      <p>Trying github login</p>
    </>
  );
};

export default GithubOauth;

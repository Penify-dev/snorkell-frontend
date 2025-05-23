import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { doLogin } from '@app/store/slices/authSlice';
import { useFeedback } from '@app/hooks/useFeedback';
import GoogleIcon from '@app/assets/icons/google.svg';
import * as S from './LoginForm.styles';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';
import { useResponsive } from '@app/hooks/useResponsive';
import { BrandLogo } from '@app/components/auth/BrandLogo/BrandLogo';
import {
  AZURE_DEVOPS_OAUTH_URL,
  BITBUCKET_OAUTH2_URL,
  BITBUCKET_OAUTH_URL,
  GITHUB_OAUTH_URL,
  GITLAB_OAUTH_URL,
  GOOGLE_OAUTH_URL,
  handleOauth2Submit,
  handleOauthSubmit,
} from '@app/constants/oauthHandler';
import { GithubOutlined, GitlabOutlined } from '@ant-design/icons';
import { AzureOutlined, BitBucketOutlined } from '@app/components/dashboard/common/VendorDropdown/vendorIcons/VendorIcons';

interface LoginFormData {
  email: string;
  password: string;
  termOfUse: boolean;
}

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const { isDesktop } = useResponsive();

  const user = useAppSelector((state) => state.user.user);
  const token = useAppSelector((state) => state.auth.token);

  const [searchParams] = useSearchParams();
  const pageState = searchParams.get('state');

  const [isLoading, setLoading] = useState(false);
  const [isGoogleLoading, setGoogleLoading] = useState(false);
  const [isGithubLoading, setGithubLoading] = useState(false);
  const [isBitbucketLoading, setBitbucketLoading] = useState(false);
  const [isGitlabLoading, setGitlabLoading] = useState(false);
  const [isAzureDevOpsLoading, setAzureDevOpsLoading] = useState(false);

  useEffect(() => {
    if (!pageState && user) {
      navigate('/');
    } else if (pageState && user) {
      window.location.href = `${pageState}?token=${token}`;
      navigate('/');
    }
  }, [navigate, pageState, token, user]);

  const handleSubmit = useCallback(
    async (values: LoginFormData & { termOfUse: boolean }) => {
      setLoading(true);

      try {
        const token = await dispatch(doLogin(values)).unwrap();
        if (pageState) {
          window.location.href = `${pageState}?token=${token}`;
        }
        navigate('/');
      } catch (err) {
        notification.error({ message: err instanceof Error ? err.message : 'Login failed' });
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigate, notification, pageState]
  );

  const handleGoogleLogin = useCallback(
    async () => {
      setGoogleLoading(true);
      await handleOauthSubmit({}, GOOGLE_OAUTH_URL, pageState ? false : isDesktop);
      // Note: We don't set loading to false here since the page will redirect or popup will open
    },
    [isDesktop, pageState]
  );

  const handleGithubLogin = useCallback(
    async () => {
      setGithubLoading(true);
      await handleOauthSubmit({}, GITHUB_OAUTH_URL, pageState ? false : isDesktop);
      // Note: We don't set loading to false here since the page will redirect or popup will open
    },
    [isDesktop, pageState]
  );

  const handleBitbucketLogin = () => {
    setBitbucketLoading(true);
    window.location.href = BITBUCKET_OAUTH_URL;
  };  
  
  const handleGitlabLogin = () => {
    setGitlabLoading(true);
    window.location.href = GITLAB_OAUTH_URL;
  };  
  
  const handleAzureDevOpsLogin = () => {
      setAzureDevOpsLoading(true);
      window.location.href = AZURE_DEVOPS_OAUTH_URL;
      // Note: We don't set loading to false here since the page will redirect or popup will open
    };

  return (
    <Auth.FormWrapper>
      <BaseForm
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark="optional"
        initialValues={{
          email: '',
          password: '',
        }}
      >
        <div style={{ 
          textAlign: 'center'
        }}>
          <BrandLogo size="large" />
          <Auth.FormTitle>{t('auth.common.login')}</Auth.FormTitle>
        </div>

        <BaseForm.Item noStyle>
          <Auth.SocialButton 
            type="default" 
            htmlType="button" 
            onClick={handleGithubLogin} 
            loading={isGithubLoading} 
            disabled={isGithubLoading}
            style={{
              borderColor: '#2d333b',
              background: '#2d333b',
              color: '#ffffff',
              fontSize: '16px',
              letterSpacing: '0.25px'
            }}
          >
            <Auth.SocialIconWrapper>
              <GithubOutlined />
            </Auth.SocialIconWrapper>
            {t('auth.login.githubLink')}
          </Auth.SocialButton>
        </BaseForm.Item>
        <BaseForm.Item noStyle>
          <Auth.SocialButton 
            type="default" 
            htmlType="button" 
            onClick={handleBitbucketLogin} 
            loading={isBitbucketLoading} 
            disabled={isBitbucketLoading}
            style={{
              borderColor: '#0747a6',
              background: '#0747a6',
              color: '#ffffff',
              fontSize: '16px',
              letterSpacing: '0.25px'
            }}
          >
            <Auth.SocialIconWrapper>
              <BitBucketOutlined />
            </Auth.SocialIconWrapper>
            {t('auth.login.bitbucketLink')}
          </Auth.SocialButton>
        </BaseForm.Item>
        <BaseForm.Item noStyle>
          <Auth.SocialButton 
            type="default" 
            htmlType="button" 
            onClick={handleGitlabLogin} 
            loading={isGitlabLoading} 
            disabled={isGitlabLoading}
            style={{
              borderColor: '#e24329',
              background: '#e24329',
              color: '#ffffff',
              fontSize: '16px',
              letterSpacing: '0.25px'
            }}
          >
            <Auth.SocialIconWrapper>
              <GitlabOutlined />
            </Auth.SocialIconWrapper>
            {t('auth.login.gitlabLink')}
          </Auth.SocialButton>
        </BaseForm.Item>
        <BaseForm.Item noStyle>
          <Auth.SocialButton 
            type="default" 
            htmlType="button" 
            onClick={handleAzureDevOpsLogin} 
            loading={isAzureDevOpsLoading} 
            disabled={isAzureDevOpsLoading}
            style={{
              borderColor: '#0078D7',
              background: '#0078D7',
              color: '#ffffff',
              fontSize: '16px',
              letterSpacing: '0.25px'
            }}
          >
            <Auth.SocialIconWrapper>
              <AzureOutlined />
            </Auth.SocialIconWrapper>
            {t('auth.login.azureDevOpsLink')}
          </Auth.SocialButton>
        </BaseForm.Item>
      </BaseForm>
      
      <div style={{ 
        textAlign: 'center', 
        marginTop: '24px',
        padding: '0 16px'
      }}>
        <Auth.Text style={{ 
          fontSize: '11px', 
          color: '#999',
          lineHeight: '1.4'
        }}>
          By continuing, you agree to our{' '}
          <Link to={`${import.meta.env.VITE_BASE_URL}/toc`} target="_blank" style={{ color: '#666' }}>
            Terms of Use
          </Link>{' '}
          and{' '}
          <Link to={`${import.meta.env.VITE_BASE_URL}/privacy-policy`} target="_blank" style={{ color: '#666' }}>
            Privacy Policy
          </Link>
        </Auth.Text>
      </div>
    </Auth.FormWrapper>
  );
};

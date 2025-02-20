/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { VerificationCodeInput } from '@app/components/common/inputs/VerificationCodeInput/VerificationCodeInput';
import { useFeedback } from '@app/hooks/useFeedback';
import VerifyEmailImage from '@app/assets/images/verify-email.webp';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';
import * as S from './SecurityCodeForm.styles';
import { BaseImage } from '@app/components/common/BaseImage/BaseImage';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { verifyEmail } from '@app/api/common.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doVerifySecurityCode } from '@app/store/slices/authSlice';

interface SecurityCodeFormProps {
  onBack?: () => void;
  onFinish?: () => void;
  onVerificationSuccess?: () => void;
  onResendCode?: () => void;
  emailToVerify?: string;
  verificationType?: string;
}

export const SecurityCodeForm: React.FC<SecurityCodeFormProps> = ({
  onBack,
  onFinish,
  onVerificationSuccess,
  onResendCode,
  emailToVerify,
  verificationType = '',
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const { notification } = useFeedback();
  const [params] = useSearchParams();

  const [securityCode, setSecurityCode] = useState('');
  const [isLoading, setLoading] = useState(false);

  const emailId = params.get('email');
  const emailToUse = emailToVerify || emailId;

  const handleBackClick = useCallback(() => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  }, [navigate, onBack]);

  const handleResetPassword = useCallback(async () => {
    if (!emailToUse) return;

    try {
      setLoading(true);
      await dispatch(doVerifySecurityCode({ code: securityCode, email: emailToUse })).unwrap();
      if (onFinish) {
        onFinish();
      } else {
        navigate(`/auth/new-password?email=${emailToUse}&code=${securityCode}`);
      }
    } catch (err: any) {
      notification.error({ message: err.message });
    } finally {
      setLoading(false);
    }
  }, [dispatch, emailToUse, navigate, notification, onFinish, securityCode]);

  const handleEmailVerification = useCallback(async () => {
    if (!emailToUse) return;

    try {
      setLoading(true);
      const resp = await verifyEmail(emailToUse, securityCode);
      const { success, message, token } = resp.data;
      if (success) {
        notification.success({ message });
        onVerificationSuccess?.();
        onFinish?.();
        navigate(`/auth/rapid/login?token=${token}`);
      }
    } catch (error) {
      console.error(error);
      notification.error({ message: t('auth.incorrectCode') });
    } finally {
      setLoading(false);
    }
  }, [emailToUse, navigate, notification, onFinish, onVerificationSuccess, securityCode, t]);

  useEffect(() => {
    if (securityCode.length === 6 && emailToUse) {
      if (verificationType === 'reset-password') {
        handleResetPassword();
      } else {
        handleEmailVerification();
      }
    }
  }, [
    emailToUse,
    handleEmailVerification,
    handleResetPassword,
    securityCode.length,
    verificationType,
  ]);

  return (
    <Auth.FormWrapper>
      <BaseForm layout="vertical" requiredMark="optional">
        <Auth.BackWrapper onClick={handleBackClick}>
          <Auth.BackIcon />
          {t('auth.common.back')}
        </Auth.BackWrapper>
        <S.ContentWrapper>
          <S.ImageWrapper>
            <BaseImage src={VerifyEmailImage} alt="Not found" preview={false} />
          </S.ImageWrapper>
          <Auth.FormTitle>{t('auth.securityCodeTitle')}</Auth.FormTitle>
          <S.VerifyEmailDescription>{t('auth.common.verifyCodeSent')}</S.VerifyEmailDescription>
          {isLoading ? (
            <BaseSpin />
          ) : (
            <VerificationCodeInput autoFocus onChange={setSecurityCode} />
          )}
          <br></br>
          <BaseButton type="link" onClick={() => onResendCode?.()}>
            <S.NoCodeText>{t('auth.securityCodeNoCode')}</S.NoCodeText>
          </BaseButton>
        </S.ContentWrapper>
      </BaseForm>
    </Auth.FormWrapper>
  );
};

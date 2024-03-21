import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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

interface SecurityCodeFormProps {
  onBack?: () => void;
  onFinish?: () => void;
  onVerificationSuccess?: () => void;
  onResendCode?: () => void;
  emailToVerify?: string;
}

export const SecurityCodeForm: React.FC<SecurityCodeFormProps> = ({
  onBack,
  onFinish,
  onVerificationSuccess,
  onResendCode,
  emailToVerify,
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { notification } = useFeedback();

  const handleBackClick = () => (onBack ? onBack() : navigate(-1));

  const [securityCode, setSecurityCode] = useState('');
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    if (securityCode.length === 6 && emailToVerify) {
      setLoading(true);

      verifyEmail(emailToVerify, securityCode)
        .then((resp) => {
          const { success, message, token } = resp.data;

          if (success) {
            notification.success({ message });
            onVerificationSuccess?.();
            onFinish?.();
            navigate(`/auth/rapid/login?token=${token}`);
          }
        })
        .catch(() => {
          notification.error({ message: t('auth.incorrectCode') });
        })
        .finally(() => setLoading(false));
    }
  }, [emailToVerify, navigate, notification, onFinish, onVerificationSuccess, securityCode, t]);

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
          {isLoading ? <BaseSpin /> : <VerificationCodeInput autoFocus onChange={setSecurityCode} />}
          <BaseButton type="link" onClick={() => onResendCode?.()}>
            <S.NoCodeText>{t('auth.securityCodeNoCode')}</S.NoCodeText>
          </BaseButton>
        </S.ContentWrapper>
      </BaseForm>
    </Auth.FormWrapper>
  );
};

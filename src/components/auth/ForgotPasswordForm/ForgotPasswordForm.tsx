/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import * as S from './ForgotPasswordForm.styles';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doResetPassword } from '@app/store/slices/authSlice';
import { useFeedback } from '@app/hooks/useFeedback';
import { SecurityCodeForm } from '../SecurityCodeForm/SecurityCodeForm';

interface PasswordResetFormData {
  email: string;
}

interface EmailState {
  email: string;
  error: string;
}

export const ForgotPasswordForm: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [emailState, setEmailState] = useState<EmailState>({
    email: '',
    error: '',
  });

  const handlePasswordResetRequest = useCallback(
    async (formData: PasswordResetFormData) => {
      try {
        setIsSubmitting(true);
        await dispatch(doResetPassword(formData)).unwrap();
        setEmailState({ email: formData.email, error: '' });
        notification.success({ message: t('auth.common.otpSentToEmail') });
        setShowVerificationModal(true);
      } catch (error: any) {
        notification.error({ message: error.message });
      } finally {
        setIsSubmitting(false);
      }
    },
    [dispatch, notification, t]
  );

  const handleResendVerificationCode = useCallback(async () => {
    try {
      setIsSubmitting(true);
      await dispatch(doResetPassword({ email: emailState.email })).unwrap();
      notification.success({
        message: t('auth.common.otpResentToEmail', { email: emailState.email }),
      });
    } catch (error: any) {
      notification.error({ message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }, [dispatch, emailState.email, notification, t]);

  return (
    <>
      {showVerificationModal ? (
        <SecurityCodeForm
          onBack={() => setShowVerificationModal(false)}
          onResendCode={handleResendVerificationCode}
          emailToVerify={emailState.email}
          verificationType="reset-password"
        />
      ) : (
        <Auth.FormWrapper>
          <BaseForm
            layout="vertical"
            onFinish={handlePasswordResetRequest}
            requiredMark="optional"
            initialValues={{ email: '' }}
          >
            <Auth.BackWrapper onClick={() => navigate(-1)}>
              <Auth.BackIcon />
              {t('auth.common.back')}
            </Auth.BackWrapper>
            <Auth.FormTitle>{t('auth.resetPassword')}</Auth.FormTitle>
            <S.Description>{t('auth.forgotPasswordInfo')}</S.Description>
            <Auth.FormItem
              name="email"
              label={t('auth.common.email')}
              rules={[{ required: true, message: t('auth.common.emailError') }]}
            >
              <Auth.FormInput placeholder={t('auth.common.email')} />
            </Auth.FormItem>
            <BaseForm.Item noStyle>
              <S.SubmitButton type="primary" htmlType="submit" loading={isSubmitting}>
                {t('auth.sendInstructions')}
              </S.SubmitButton>
            </BaseForm.Item>
          </BaseForm>
        </Auth.FormWrapper>
      )}

      {/* <EmailAuthModal
    destroyOnClose
    open={isVerifyModalOpen}
    footer={false}
    closable={false}
    onCancel={() => setVerifyModalOpen(false)}
  >
    <SecurityCodeForm
      onBack={() => setVerifyModalOpen(false)}
      onResendCode={resendVerificationCode}
      emailToVerify={emailUpdate.email}
    />
  </EmailAuthModal> */}
    </>
  );
};

import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import * as S from './ForgotPasswordForm.styles';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doResetPassword } from '@app/store/slices/authSlice';
import { useFeedback } from '@app/hooks/useFeedback';
import { EmailAuthModal } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/EmailItem/EmailItemStyles';
import { SecurityCodeForm } from '../SecurityCodeForm/SecurityCodeForm';

interface ForgotPasswordFormData {
  email: string;
}

const initValues = {
  email: '',
};

type EmailData = {
  email: string;
  error: string;
};

export const ForgotPasswordForm: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);
  const [emailUpdate, setEmailUpdate] = useState<EmailData>({
    email: '',
    error: '',
  });

  const handleSubmit = (values: ForgotPasswordFormData) => {
    setLoading(true);
    dispatch(doResetPassword(values))
      .unwrap()
      .then(() => {
        // navigate(`/auth/security-code?email=${values.email}&type=reset-password`);
        setEmailUpdate(() => ({ email: values.email, error: '' }));
        notification.success({ message: t('OTP sent to your registered email') });
        setVerifyModalOpen(true);
      })
      .catch((err) => {
        notification.error({ message: err.message });
        setLoading(false);
      });
  };

  const resendVerificationCode = useCallback(async () => {
    // const email = emailUpdate.email;
    console.log('resendVerificationCode');
    setLoading(true);
    dispatch(doResetPassword(emailUpdate))
      .unwrap()
      .then(() => {
        // navigate(`/auth/security-code?email=${values.email}&type=reset-password`);
        notification.success({ message: t(`OTP sent again your registered email - ${emailUpdate.email}`) });
        setVerifyModalOpen(true);
      })
      .catch((err) => {
        notification.error({ message: err.message });
        setLoading(false);
      });
    // dispatch(doResetPassword(emailUpdate))
    //   .unwrap()
    //   .then(() => {
    //     navigate(`/auth/security-code?email=${emailUpdate.email}&type=reset-password`);
    //   })
    //   .catch((err) => {
    //     notification.error({ message: err.message });
    //     setLoading(false);
    //   });
  }, [emailUpdate.email]);

  return (
    <>
      {isVerifyModalOpen ? (
        <SecurityCodeForm
          onBack={() => setVerifyModalOpen(false)}
          onResendCode={resendVerificationCode}
          emailToVerify={emailUpdate.email}
          verificationType='reset-password'
        />
      ) : (
        <Auth.FormWrapper>
          <BaseForm layout="vertical" onFinish={handleSubmit} requiredMark="optional" initialValues={initValues}>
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
              <S.SubmitButton type="primary" htmlType="submit" loading={isLoading}>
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

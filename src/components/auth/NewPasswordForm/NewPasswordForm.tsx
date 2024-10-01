import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useFeedback } from '@app/hooks/useFeedback';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { doSetNewPassword } from '@app/store/slices/authSlice';
import * as S from './NewPasswordForm.styles';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';

interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
}

export const NewPasswordForm: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isLoading, setLoading] = useState(false);

  const handleSubmit = useCallback(
    async (values: NewPasswordFormData) => {
      setLoading(true);

      const urlParams = new URLSearchParams(window.location.search);
      const email = urlParams.get('email');
      const code = urlParams.get('code');

      if (!email || !code) {
        notification.error({
          message: t('auth.emailCodeNotFound'),
        });

        setLoading(false);
        return;
      }

      try {
        await dispatch(doSetNewPassword({ newPassword: values.password, email, code })).unwrap();
        navigate('/auth/login');
        notification.success({
          message: t('auth.newPassword.successMessage'),
          description: t('auth.newPassword.successDescription'),
        });
      } catch (err) {
        notification.error({
          message: err instanceof Error ? err.message : 'Failed to set new password',
        });
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigate, notification, t]
  );

  return (
    <Auth.FormWrapper>
      <BaseForm
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark="optional"
        initialValues={{
          password: '',
          confirmPassword: '',
        }}
      >
        <Auth.BackWrapper onClick={() => navigate(-1)}>
          <Auth.BackIcon />
          {t('auth.common.back')}
        </Auth.BackWrapper>
        <Auth.FormTitle>{t('auth.newPassword.title')}</Auth.FormTitle>
        <S.Description>{t('auth.newPassword.description')}</S.Description>
        <Auth.FormItem
          name="password"
          label={t('auth.common.password')}
          rules={[{ required: true, message: t('auth.common.requiredField') }]}
        >
          <Auth.FormInputPassword placeholder={t('auth.common.password')} />
        </Auth.FormItem>
        <Auth.FormItem
          name="confirmPassword"
          label={t('auth.common.confirmPassword')}
          dependencies={['password']}
          rules={[
            { required: true, message: t('auth.common.requiredField') },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t('auth.common.confirmPasswordError')));
              },
            }),
          ]}
          hasFeedback
        >
          <Auth.FormInputPassword placeholder={t('auth.common.confirmPassword')} />
        </Auth.FormItem>
        <BaseForm.Item noStyle>
          <S.SubmitButton type="primary" htmlType="submit" loading={isLoading}>
            {t('auth.resetPassword')}
          </S.SubmitButton>
        </BaseForm.Item>
      </BaseForm>
    </Auth.FormWrapper>
  );
};

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useFeedback } from '@app/hooks/useFeedback';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { useResponsive } from '@app/hooks/useResponsive';
import { AppDate, Dates } from '@app/constants/Dates';
import { doLogin } from '@app/store/slices/authSlice';
import * as Auth from '@app/components/layouts/AuthLayout/AuthLayout.styles';
import * as S from './LockForm.styles';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';

interface LockFormData {
  password: string;
}

export const LockForm: React.FC = () => {
  const navigate = useNavigate();
  const { mobileOnly } = useResponsive();
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const dispatch = useAppDispatch();

  const [isLoading, setLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState<AppDate>(Dates.getToday());
  const user = useAppSelector((state) => state.user.user);

  const fullName = `${user?.firstName} ${user?.lastName}`;
  const formattedTime = Dates.format(currentDate, 'h:mm A');
  const formattedDate = Dates.format(currentDate, 'dddd, MMMM D, YYYY');

  useEffect(() => {
    const interval = setInterval(() => setCurrentDate(Dates.getToday()), 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = useCallback(
    async ({ password }: LockFormData) => {
      if (!user?.email?.name) {
        notification.error({ message: t('auth.errors.emailNotFound') });
        return;
      }

      setLoading(true);

      try {
        await dispatch(doLogin({ email: user.email.name, password })).unwrap();
        navigate(-1);
      } catch (error) {
        notification.error({ message: error instanceof Error ? error.message : 'Login failed' });
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigate, notification, t, user?.email?.name]
  );

  return (
    <Auth.FormWrapper>
      <BaseForm
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark="optional"
        initialValues={{ password: '' }}
      >
        <S.ContentWrapper>
          <S.Time>{formattedTime}</S.Time>
          <S.Date>{formattedDate}</S.Date>
          <S.AvatarCircle>
            <BaseAvatar src={user?.imgUrl} alt="user avatar" size={mobileOnly ? 59 : 77} />
          </S.AvatarCircle>
          <S.Name>{fullName}</S.Name>
        </S.ContentWrapper>
        <S.FormItem
          label={t('auth.common.password')}
          name="password"
          rules={[{ required: true, message: t('auth.common.requiredField') }]}
        >
          <Auth.FormInputPassword placeholder={t('auth.common.password')} />
        </S.FormItem>
        <BaseForm.Item noStyle>
          <Auth.SubmitButton type="primary" htmlType="submit" loading={isLoading}>
            {t('auth.common.login')}
          </Auth.SubmitButton>
        </BaseForm.Item>
      </BaseForm>
    </Auth.FormWrapper>
  );
};

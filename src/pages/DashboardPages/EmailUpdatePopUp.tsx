import { updateEmail } from '@app/api/auth.api';
import { SecurityCodeForm } from '@app/components/auth/SecurityCodeForm/SecurityCodeForm';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { EmailAuthModal } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/EmailItem/EmailItem.styles';
import { notificationController } from '@app/controllers/notificationController';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type EmailUpdateState = {
  email: string;
  error: string;
};
export const EmailUpdatePopUp = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);
  const [emailUpdate, setEmailUpdate] = useState<EmailUpdateState>({
    email: '',
    error: '',
  });

  const user = useAppSelector((state) => state.user.user);
  const { t } = useTranslation();

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

  useEffect(() => {
    if (user?.email && emailRegex.test(user?.email.name)) {
      setIsModalVisible(false);
    } else {
      const timer = setTimeout(() => {
        setIsModalVisible(true);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleEmailSubmit = useCallback(async () => {
    if (emailRegex.test(emailUpdate.email)) {
      try {
        const resp = await updateEmail(emailUpdate.email);

        const { detail, success } = resp.data;

        if (detail === 'Email already in use') {
          setEmailUpdate((prev) => ({ ...prev, error: detail }));
        }

        if (success === 'true') {
          notificationController.success({ message: 'Your verification code has been sent to your email.' });
          setVerifyModalOpen(true);
        }
      } catch (error) {
        console.error(error);
        notificationController.error({
          message: 'Unable to send verification code.',
        });
      }
    } else {
      notificationController.error({ message: 'Please input a valid email address!' });
    }
  }, [emailUpdate.email]);

  const resendVerificationCode = useCallback(async () => {
    if (emailRegex.test(emailUpdate.email)) {
      try {
        await updateEmail(emailUpdate.email);
        notificationController.success({
          message: 'A new verification code has been emailed to you.',
        });
      } catch (error) {
        console.error(error);
        notificationController.error({
          message: 'Unable to send verification code.',
        });
      }
    } else {
      notificationController.error({ message: 'Please input a valid email address!' });
    }
  }, [emailUpdate.email]);

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <BaseModal
      destroyOnClose
      open={isModalVisible}
      title="Get Exclusive Coupons!"
      onOk={handleOk}
      onCancel={handleCancel}
      footer={false}
    >
      <p>Sign up now to receive your special coupon directly in your inbox!</p>
      <p>Enter your email address to claim your exclusive offer:</p>

      <BaseButtonsForm isFieldsChanged={false}>
        <BaseButtonsForm.Item
          label={t('common.email')}
          name="email"
          rules={[
            { required: true, message: t('common.requiredField') },
            { pattern: emailRegex, message: t('common.notValidEmail') },
          ]}
          help={emailUpdate.error}
          validateStatus={emailUpdate.error ? 'error' : ''}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BaseInput
              value={emailUpdate.email}
              onChange={(e) => setEmailUpdate(() => ({ email: e.target.value, error: '' }))}
            />
            <BaseButton onClick={handleEmailSubmit}>Add</BaseButton>
          </div>
        </BaseButtonsForm.Item>
      </BaseButtonsForm>

      <EmailAuthModal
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
      </EmailAuthModal>
    </BaseModal>
  );
};

/* eslint-disable @typescript-eslint/no-explicit-any */
import { updateEmail } from '@app/api/common.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { BaseNotification } from '@app/components/common/BaseNotification/BaseNotification';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { EmailAuthModal } from '@app/components/profile/profileCard/profileFormNav/nav/PersonalInfo/EmailItem/EmailItemStyles';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { emailRegex, isEmailValid } from '@app/utils/utils';
import { Flex } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SecurityCodeForm } from '../SecurityCodeForm/SecurityCodeForm';

export const EmailUpdateForm: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();

  const user = useAppSelector((state) => state.user.user);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);

  const [emailUpdate, setEmailUpdate] = useState<{
    email: string;
    error: string;
  }>({
    email: user?.email?.name || '',
    error: '',
  });

  useEffect(() => {
    if (user?.email && isEmailValid(user?.email.name)) {
      setIsModalVisible(false);
    } else {
      const timer = setTimeout(() => {
        setIsModalVisible(true);
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleEmailAction = useCallback(
    async (action: 'submit' | 'resend') => {
      if (!isEmailValid(emailUpdate.email)) {
        notification.error({ message: t('auth.common.notValidEmail') });
        return;
      }

      try {
        const { data } = await updateEmail(emailUpdate.email);
        notification.success({ message: data.message });

        if (action === 'submit') {
          setVerifyModalOpen(true);
        }
      } catch (error: any) {
        notification.error({
          message:
            error.message ||
            t(action === 'submit' ? 'auth.common.errorUpdateEmail' : 'auth.common.verifyFailed'),
        });
      }
    },
    [emailUpdate.email, notification, t]
  );

  const handleEmailSubmit = useCallback(() => handleEmailAction('submit'), [handleEmailAction]);
  const resendVerificationCode = useCallback(
    () => handleEmailAction('resend'),
    [handleEmailAction]
  );

  const closeModal = () => setIsModalVisible(false);

  return (
    <BaseModal
      destroyOnClose
      open={isModalVisible}
      title={t('common.addEmailTitle')}
      onOk={closeModal}
      onCancel={closeModal}
      footer={false}
    >
      <BaseButtonsForm isFieldsChanged={false}>
        <BaseButtonsForm.Item
          name="email"
          rules={[
            { required: true, message: t('auth.common.requiredField') },
            { pattern: emailRegex, message: t('auth.common.notValidEmail') },
          ]}
          help={emailUpdate.error}
          validateStatus={emailUpdate.error ? 'error' : ''}
        >
          <Flex align="center" gap={12}>
            <BaseInput
              value={emailUpdate.email}
              onChange={(e) => setEmailUpdate(() => ({ email: e.target.value, error: '' }))}
            />
            <BaseButton onClick={handleEmailSubmit}>Update</BaseButton>
          </Flex>
        </BaseButtonsForm.Item>

        <BaseNotification type="warning" title={t('coupons.emailIDCheck')} />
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

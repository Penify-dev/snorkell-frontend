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

type EmailUpdateState = {
  email: string;
  error: string;
};

export const EmailUpdateForm: React.FC = () => {
  const { t } = useTranslation();
  const { notification } = useFeedback();

  const user = useAppSelector((state) => state.user.user);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);

  const [emailUpdate, setEmailUpdate] = useState<EmailUpdateState>({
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

  const handleEmailSubmit = useCallback(async () => {
    if (!isEmailValid(emailUpdate.email)) {
      notification.error({ message: t('auth.common.notValidEmail') });
      return;
    }
    updateEmail(emailUpdate.email)
      .then((resp) => {
        const { message } = resp.data;
        notification.success({ message });
        setVerifyModalOpen(true);
      })
      .catch((error: { toJSON?: any; message?: string | undefined }) => {
        notification.error({
          message: (error as { message?: string })?.message || t('auth.common.errorUpdateEmail'),
        });
      });
  }, [emailUpdate.email]);

  const resendVerificationCode = useCallback(async () => {
    if (!isEmailValid(emailUpdate.email)) {
      notification.error({ message: t('auth.common.notValidEmail') });
      return;
    }
    updateEmail(emailUpdate.email)
      .then((resp) => {
        const { message } = resp.data;
        notification.success({ message });
      })
      .catch((error) => {
        notification.error({
          message: (error as { message?: string })?.message || t('auth.common.verifyFailed'),
        });
      });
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
      title={t('common.addEmailTitle')}
      onOk={handleOk}
      onCancel={handleCancel}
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

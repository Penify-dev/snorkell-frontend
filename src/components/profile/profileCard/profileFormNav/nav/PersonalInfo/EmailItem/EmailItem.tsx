import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { isEmailValid } from '@app/utils/utils';
import { updateEmail } from '@app/api/common.api';
import { useFeedback } from '@app/hooks/useFeedback';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { EmailAuthModal } from './EmailItemStyles';
import { SecurityCodeForm } from '@app/components/auth/SecurityCodeForm/SecurityCodeForm';
import { Flex } from 'antd';
import { Rule } from 'antd/es/form';

interface EmailData {
  name: string;
  verified: boolean;
}

interface EmailItemProps {
  emailId?: EmailData;
}

export const EmailItem: React.FC<EmailItemProps> = ({ emailId }) => {
  const { t } = useTranslation();

  const [email, setEmail] = useState(emailId?.name || '');
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState('');

  const validEmail = isEmailValid(emailId?.name || '');

  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const { notification } = useFeedback();

  const handleUpdateClick = useCallback(() => {
    setEditMode(true);
  }, []);

  const handleVerifyClick = useCallback(() => {
    updateEmail(email)
      .then((resp) => {
        const { success, message } = resp.data;
        if (success) {
          notification.success({ message });
          setIsVerifyModalOpen(true);
        }
      })
      .catch((err) => {
        notification.error({ message: err });
      });
  }, [email, notification]);

  const resendVerifyCode = useCallback(() => {
    updateEmail(email)
      .then(() => {
        notification.success({ message: 'A new verification code has been emailed to you.' });
      })
      .catch(() => {
        notification.error({ message: 'Unable to send verification code.' });
      });
  }, [email, notification]);

  const handleVerifySuccess = useCallback(() => {
    setEditMode(false);
  }, []);

  const emailRules: Rule[] = [];

  if (editMode) {
    emailRules.push(
      {
        type: 'email',
        message: t('auth.common.notValidEmail'),
      },
      { required: true, message: t('auth.common.requiredField') },
    );
  }

  return (
    <>
      <BaseButtonsForm.Item
        name="email"
        $isSuccess={emailId?.verified && !editMode}
        $successText={t('profilePage.heading.verified')}
        label={t('auth.common.email')}
        rules={emailRules}
        help={error}
        validateStatus={error ? 'error' : ''}
      >
        <Flex align="center" gap="12px">
          <BaseInput
            disabled={emailId?.verified && !editMode}
            value={email}
            onChange={({ target }) => {
              setEmail(target.value);
              setError('');
            }}
          />

          {!validEmail && !editMode && <BaseButton onClick={handleUpdateClick}>Update</BaseButton>}
          {editMode && <BaseButton onClick={handleVerifyClick}>Verify</BaseButton>}
        </Flex>
      </BaseButtonsForm.Item>

      <EmailAuthModal
        destroyOnClose
        open={isVerifyModalOpen}
        footer={false}
        closable={false}
        onCancel={() => setIsVerifyModalOpen(false)}
      >
        <SecurityCodeForm
          onBack={() => setIsVerifyModalOpen(false)}
          onVerificationSuccess={handleVerifySuccess}
          onResendCode={resendVerifyCode}
          emailToVerify={editMode ? email : emailId?.name}
        />
      </EmailAuthModal>
    </>
  );
};

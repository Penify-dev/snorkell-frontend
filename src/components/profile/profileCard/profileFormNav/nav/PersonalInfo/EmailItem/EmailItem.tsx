import { updateEmail } from '@app/api/auth.api';
import { SecurityCodeForm } from '@app/components/auth/SecurityCodeForm/SecurityCodeForm';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EmailAuthModal } from './EmailItem.styles';
import { notificationController } from '@app/controllers/notificationController';
import { isEmailValid } from '@app/utils/utils';

interface UserData {
  name: string;
  verified: boolean;
}

interface EmailItemProps {
  usrData?: UserData;
}

interface EmailUpdateState {
  email: string;
  editMode: boolean;
  error: string;
  validEmail: boolean;
}

export const EmailItem: React.FC<EmailItemProps> = ({ usrData }) => {
  const { t } = useTranslation();
  const [emailUpdate, setEmailUpdate] = useState<EmailUpdateState>({
    email: usrData?.name || '',
    editMode: false,
    error: '',
    validEmail: isEmailValid(usrData?.name || ''),
  });

  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);

  const handleUpdateClick = useCallback(() => {
    setEmailUpdate((prev) => ({ ...prev, editMode: true }));
  }, []);

  const handleVerifyClick = useCallback(() => {
    updateEmail(emailUpdate.email)
      .then((resp) => {
        const { detail, success } = resp.data;
        if (detail === 'Email already in use') {
          setEmailUpdate((prev) => ({ ...prev, error: detail }));
        }

        if (success === 'true') {
          notificationController.success({ message: 'Your verification code has been sent to your email.' });
          setVerifyModalOpen(true);
        }
      })
      .catch((err) => {
        console.error(err);
        notificationController.error({
          message: 'Unable to send verification code.',
        });
      });
  }, [emailUpdate.email]);

  const resendVerificationCode = useCallback(() => {
    updateEmail(emailUpdate.email)
      .then(() => {
        notificationController.success({
          message: 'A new verification code has been emailed to you.',
        });
      })
      .catch((err) => {
        console.error(err);
        notificationController.error({
          message: 'Unable to send verification code.',
        });
      });
  }, [emailUpdate.email]);

  const handleVerificationSuccess = useCallback(() => {
    setEmailUpdate((prev) => ({ ...prev, editMode: false }));
  }, []);

  return (
    <>
      <BaseButtonsForm.Item
        label={t('common.email')}
        name="email"
        $isSuccess={usrData?.verified && !emailUpdate.editMode}
        $successText={t('profile.nav.personalInfo.verified')}
        rules={[
          { required: true, message: t('common.requiredField') },
          { type: 'email', message: t('common.notValidEmail') },
        ]}
        help={emailUpdate.error}
        validateStatus={emailUpdate.error ? 'error' : ''}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <BaseInput
            disabled={usrData?.verified && !emailUpdate.editMode}
            value={emailUpdate.email}
            onChange={(e) => setEmailUpdate((prev) => ({ ...prev, email: e.target.value, error: '' }))}
          />
          {!emailUpdate.validEmail && !emailUpdate.editMode && (
            <BaseButton onClick={handleUpdateClick}>Update</BaseButton>
          )}
          {emailUpdate.editMode && <BaseButton onClick={handleVerifyClick}>Verify</BaseButton>}
        </div>
      </BaseButtonsForm.Item>

      <EmailAuthModal
        destroyOnClose
        open={isVerifyModalOpen}
        footer={false}
        closable={false}
        onCancel={() => setVerifyModalOpen(false)}
      >
        <SecurityCodeForm
          onBack={() => setVerifyModalOpen(false)}
          onVerificationSuccess={handleVerificationSuccess}
          onResendCode={resendVerificationCode}
          emailToVerify={emailUpdate.editMode ? emailUpdate.email : usrData?.name}
        />
      </EmailAuthModal>
    </>
  );
};

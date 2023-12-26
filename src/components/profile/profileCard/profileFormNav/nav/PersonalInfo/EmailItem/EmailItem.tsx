import { updateEmail } from '@app/api/auth.api';
import { SecurityCodeForm } from '@app/components/auth/SecurityCodeForm/SecurityCodeForm';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
}

export const EmailItem: React.FC<EmailItemProps> = ({ usrData }) => {
  const { t } = useTranslation();
  const [emailUpdate, setEmailUpdate] = useState<EmailUpdateState>({
    email: usrData?.name || '',
    editMode: false,
    error: '',
  });

  const [isVerifyModalOpen, setVerifyModalOpen] = useState(false);

  const handleUpdateClick = useCallback(() => {
    setEmailUpdate((prev) => ({ ...prev, editMode: true }));
  }, []);

  const handleVerifyClick = useCallback(() => {
    updateEmail(emailUpdate.email)
      .then((resp) => {
        console.log(resp);

        const { detail, success } = resp.data;
        if (detail === 'Email already in use') {
          setEmailUpdate((prev) => ({ ...prev, error: detail }));
        }

        if (success === 'true') {
          setVerifyModalOpen(true);
        }
      })
      .catch((err) => console.error(err));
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
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <BaseInput
            disabled={usrData?.verified && !emailUpdate.editMode}
            value={emailUpdate.email}
            onChange={(e) => setEmailUpdate((prev) => ({ ...prev, email: e.target.value }))}
          />
          {!emailUpdate.editMode && <BaseButton onClick={handleUpdateClick}>Update</BaseButton>}
          {emailUpdate.editMode && <BaseButton onClick={handleVerifyClick}>Verify</BaseButton>}
        </div>
      </BaseButtonsForm.Item>

      <BaseModal
        destroyOnClose
        open={isVerifyModalOpen}
        footer={false}
        closable={false}
        onCancel={() => setVerifyModalOpen(false)}
      >
        <SecurityCodeForm
          onBack={() => setVerifyModalOpen(false)}
          onVerificationSuccess={handleVerificationSuccess}
          emailToVerify={emailUpdate.editMode ? emailUpdate.email : usrData?.name}
        />
      </BaseModal>
    </>
  );
};

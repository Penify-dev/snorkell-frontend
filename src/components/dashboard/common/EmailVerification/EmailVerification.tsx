import { MailOutlined } from '@ant-design/icons';
import { generateActivationLink } from '@app/api/auth.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { Flex } from 'antd';
import styled from 'styled-components';

type ActivationMessageProps = {
  email?: string;
  onResend: () => void;
};

const EmailHighlight = styled.span`
  color: ${({ theme }) => theme.primary};
`;

const ActivationMessage: React.FC<ActivationMessageProps> = ({ email, onResend }) => (
  <Flex align="center" gap="12px" justify="center" style={{ marginTop: '8px', fontSize: '14px' }}>
    <p>
      Activation email sent to <EmailHighlight>{email}</EmailHighlight>. Check your inbox to verify.
    </p>
    <BaseButton icon={<MailOutlined />} size="small" style={{ fontSize: '14px' }} onClick={onResend}>
      Resend Link
    </BaseButton>
  </Flex>
);

export const EmailVerification = () => {
  const userEmail = useAppSelector((state) => state.user.user?.email?.name);
  const userIsVerified = useAppSelector((state) => state.user.user?.isVerified);

  const { notification } = useFeedback();

  const handleResendActivationLink = async () => {
    try {
      const { success } = await generateActivationLink();
      if (success === true) {
        notification.success({ message: 'Activation email sent!' });
      }
    } catch (error) {
      notification.error({ message: 'Failed to resend activation email. Please try again.' });
    }
  };

  if (userIsVerified) {
    return null;
  }

  return <ActivationMessage email={userEmail} onResend={handleResendActivationLink} />;
};

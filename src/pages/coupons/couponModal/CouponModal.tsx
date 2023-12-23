import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { useMounted } from '@app/hooks/useMounted';
import { Result } from 'antd';
import { useEffect, useState } from 'react';
import { BGCheckList } from './BGCheckList';
import { UPIForm } from '../couponForm/UPIForm';
import { AmazonPayForm } from '../couponForm/AmazonPayForm';
import { redeemAllCoupon } from '@app/api/auth.api';
import { BaseNotification } from '@app/components/common/BaseNotification/BaseNotification';

type ModalTypeOpenProps = {
  isOpen: boolean;
  isType: string;
};

type CouponModalProps = {
  modalTypeOpen: ModalTypeOpenProps;
  setModalTypeOpen: React.Dispatch<React.SetStateAction<ModalTypeOpenProps>>;
};

type BGProps = {
  status: string;
  message: string;
  fixError?: string | React.ReactNode;
};

export const CouponModal = ({ modalTypeOpen, setModalTypeOpen }: CouponModalProps) => {
  const [bgChecks, setBgChecks] = useState<BGProps[]>([]);
  const [submitTrigger, setSubmitTrigger] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState({
    success: false,
    message: '',
  });
  const { isMounted } = useMounted();

  useEffect(() => {
    if (submitTrigger && isMounted.current) {
      const fetchRedeemCoupon = async () => {
        setBgChecks([]);

        try {
          const data = await redeemAllCoupon();

          const checks = [
            {
              status: data.status.includes('GITHUB_NOT_CONNECTED') ? 'error' : 'success',
              message: 'Connect your GitHub account.',
              fixError: `Need a quick fix? Just head to your profile page and link your GitHub account. After that, you'll be all set to redeem your coupon!`,
            },

            {
              status: data.status.includes('GITHUB_APP_NOT_INSTALLED') ? 'error' : 'success',
              message: 'Install the Snorkell App on GitHub.',
              fixError: (
                <span>
                  You&apos;re just one step away! Install the Snorkell App on GitHub to get full access. Click{' '}
                  <a href="https://github.com/apps/snorkell-ai" target="_blank" rel="noopener noreferrer">
                    here
                  </a>{' '}
                  for a quick installation, and you&apos;ll be good to go!`
                </span>
              ),
            },

            {
              status: data.status.includes('INVALID_EMAIL') ? 'error' : 'success',
              message: 'Update your email account on the profile page.',
              fixError: `Looks like your email needs a quick update. Just visit your profile page, update your email details, and you'll be all set to continue!`,
            },
          ];

          setBgChecks(checks);

          if (data.status.includes('SUCCESS')) {
            setIsVerified({
              success: true,
              message: "Hooray! We've redeemed your coupon and sent it right to your email inbox.",
            });
          }
        } catch (error) {
          console.error(error);
        }
      };

      fetchRedeemCoupon();
    }
  }, [submitTrigger, isMounted]);

  return (
    <BaseModal
      title={modalTypeOpen.isType === 'upi_payment' ? 'UPI Payment' : 'Amazon Pay Payment'}
      open={modalTypeOpen.isOpen}
      onCancel={() => setModalTypeOpen((prev) => ({ ...prev, isOpen: false }))}
      closable={false}
      footer={null}
    >
      {isVerified.success ? (
        <Result
          status="success"
          title={isVerified.message}
          extra={
            <BaseButton
              type="primary"
              onClick={() => setModalTypeOpen((prev) => ({ ...prev, isOpen: false }))}
              style={{ margin: 'auto' }}
            >
              Okay
            </BaseButton>
          }
        />
      ) : modalTypeOpen.isType === 'upi_payment' ? (
        <UPIForm setSubmitTrigger={setSubmitTrigger} />
      ) : (
        <AmazonPayForm setSubmitTrigger={setSubmitTrigger} />
      )}
      {/* {!isVerified.success && (
        <BaseNotification
          type="info"
          title="The coupons redeemed will be sent to your connected email address on the profile page."
        />
      )} */}
      {submitTrigger && !isVerified.success && <BGCheckList bgChecks={bgChecks} />}
    </BaseModal>
  );
};

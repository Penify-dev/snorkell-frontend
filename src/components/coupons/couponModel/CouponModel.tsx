import { CheckCircleOutlined, CloseCircleOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { redeemAllCoupon } from '@app/api/coupon.api';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseEmpty } from '@app/components/common/BaseEmpty/BaseEmpty';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import { BaseResult } from '@app/components/common/BaseResult/BaseResult';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { useMounted } from '@app/hooks/useMounted';
import { Empty } from 'antd';
import { useState } from 'react';
import { AmazonPayForm } from '../couponForm/amazonPayForm/AmazonPayForm';
import { UPIForm } from '../couponForm/upiForm/UpiForm';
import { useTranslation } from 'react-i18next';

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
  message: string | React.ReactNode;
  fixError?: string | React.ReactNode;
};

export const CouponModal: React.FC<CouponModalProps> = ({ modalTypeOpen, setModalTypeOpen }) => {
  const { t } = useTranslation();
  const { isMounted } = useMounted();

  const [bgChecks, setBgChecks] = useState<BGProps[]>([]);
  const [submitTrigger, setSubmitTrigger] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState({
    success: false,
    message: '',
  });

  const fetchRedeemCoupon = async (id: string, couponType: string) => {
    setBgChecks([]);

    try {
      const data = await redeemAllCoupon(id, couponType);

      setSubmitTrigger(true);

      const checks = [
        // {
        //  status: data.status.includes('GITHUB_NOT_CONNECTED') ? 'error' : 'success',
        //  message: t('coupons.checklist.githubNotConnected'),
        //  fixError: t('coupons.checklist.githubNotConnectedMsg'),
        // },

        {
          status: data.status.includes('GITHUB_APP_NOT_INSTALLED') ? 'error' : 'success',
          message: (
            <span>
              {t('coupons.checklist.githubNotInstalled.installThe')}{' '}
              <a href="https://github.com/apps/snorkell-ai" target="_blank" rel="noopener noreferrer">
                Snorkell App
              </a>{' '}
              {t('coupons.checklist.githubNotInstalled.onGithub')}{' '}
            </span>
          ),
          fixError: '',
        },

        // {
        //  status: data.status.includes('INVALID_EMAIL') ? 'error' : 'success',
        //  message: t('coupons.checklist.invalidEmail'),
        //  fixError: t('coupons.checklist.invalidEmailMsg'),
        // },
      ];

      setBgChecks(checks);

      if (data.status.includes('SUCCESS')) {
        setIsVerified({
          success: true,
          message: t('coupons.checklist.success'),
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = (id: string, couponType: string) => {
    if (isMounted.current) {
      fetchRedeemCoupon(id, couponType);
    }
  };

  const customizedEmpty = (
    <BaseEmpty
      image={Empty.PRESENTED_IMAGE_SIMPLE}
      description={<span style={{ color: '#ccc', fontSize: '14px' }}>{t('coupons.checklist.bgCheck')}</span>}
    />
  );

  const customLocale = {
    emptyText: customizedEmpty,
  };

  return (
    <BaseModal
      title={modalTypeOpen.isType === 'upi_payment' ? t('coupons.upiPayment') : t('coupons.amazonPayment')}
      open={modalTypeOpen.isOpen}
      onCancel={() => setModalTypeOpen((prev) => ({ ...prev, isOpen: false }))}
      closable={false}
      footer={null}
    >
      {isVerified.success ? (
        <BaseResult
          status="success"
          title={isVerified.message}
          extra={
            <BaseButton
              type="primary"
              onClick={() => {
                window.location.reload();
              }}
              style={{ margin: 'auto' }}
            >
              {t('coupons.okay')}
            </BaseButton>
          }
        />
      ) : modalTypeOpen.isType === 'upi_payment' ? (
        <UPIForm setSubmitTrigger={handleSubmit} />
      ) : (
        <AmazonPayForm setSubmitTrigger={handleSubmit} />
      )}
      {submitTrigger && !isVerified.success && (
        <BaseList
          itemLayout="horizontal"
          locale={customLocale}
          dataSource={bgChecks}
          renderItem={(item) => (
            <BaseList.Item style={{ borderBottom: '0px', padding: '4px 0' }}>
              <BaseList.Item.Meta
                avatar={
                  <BaseAvatar
                    style={{ background: 'transparent' }}
                    icon={item.status === 'error' ? <CloseCircleOutlined /> : <CheckCircleOutlined />}
                  />
                }
                title={
                  item.status === 'error' && item.fixError ? (
                    <span>
                      {item.message}
                      <BaseTooltip title={item.fixError}>
                        <QuestionCircleOutlined />
                      </BaseTooltip>
                    </span>
                  ) : (
                    <span>{item.message}</span>
                  )
                }
              />
            </BaseList.Item>
          )}
        ></BaseList>
      )}
    </BaseModal>
  );
};

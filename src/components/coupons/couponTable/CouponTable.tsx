import { DownOutlined } from '@ant-design/icons';
import { CouponProps, CouponResponse, Pagination, getAllCouponData } from '@app/api/coupon.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseDropdown } from '@app/components/common/BaseDropdown/BaseDropdown';
import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import { useFeedback } from '@app/hooks/useFeedback';
import { useMounted } from '@app/hooks/useMounted';
import { Flex } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { MenuProps } from 'antd/lib/menu';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CouponModal } from '../couponModel/CouponModel';

export const CouponTable: React.FC = () => {
  const { t } = useTranslation();
  const { isMounted } = useMounted();
  const { notification } = useFeedback();

  const [loading, setLoading] = useState<boolean>(false);

  const [coupon, setCoupon] = useState<CouponProps[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ current: 1, pageSize: 5, total: 0 });

  const [couponAmount, setCouponAmount] = useState({
    totalAmount: 0,
    currency: '',
    totalPending: 0,
    earned: 0,
  });

  const [modalTypeOpen, setModalTypeOpen] = useState({
    isOpen: false,
    isType: '',
  });

  const handleFetchCoupons = useCallback(
    async (pagination: Pagination) => {
      setLoading(true);
      try {
        const response: CouponResponse = await getAllCouponData(pagination);

        if (isMounted.current) {
          setCoupon(response.data);
          setPagination(response.pagination);
          setCouponAmount(() => ({
            totalAmount: response.data.reduce((acc, item) => (item.is_used ? acc : acc + item.amount), 0),
            totalPending: response.data.reduce((acc, item) => (!item.is_used ? acc : acc + item.amount), 0),
            earned: response.data.reduce(
              (acc, item) => (item.coupon_state == 'PAYMENT_COMPLETE' ? acc + item.amount : acc),
              0,
            ),
            currency: (response?.data && response?.data.length > 0 && response?.data[0].currency) || 'USD',
          }));
        }
      } catch (err) {
        notification.error({ message: 'Failed to get coupons data.' });
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
      }
    },
    [isMounted],
  );

  useEffect(() => {
    handleFetchCoupons({ current: 1, pageSize: 5, total: 0 });
  }, [handleFetchCoupons]);

  const handleCouponTableChange = (pagination: Pagination) => {
    handleFetchCoupons(pagination);
  };

  const dropdownItems: MenuProps['items'] = [
    {
      key: 'upi_payment',
      label: t('coupons.upiPayment'),
    },
    {
      key: 'amazon_pay',
      label: t('coupons.amazonPay'),
    },
  ];

  const handleRedeem: MenuProps['onClick'] = ({ key }) => {
    setModalTypeOpen({ isOpen: true, isType: key });
  };

  const columns: ColumnsType<CouponProps> = [
    {
      title: t('coupons.redeemTable.title'),
      dataIndex: 'coupon_code',
      key: 'coupon_code',
    },
    {
      title: t('coupons.redeemTable.type'),
      dataIndex: 'coupon_type',
      key: 'coupon_type',
    },
    {
      title: t('coupons.redeemTable.amount'),
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number, record: CouponProps) => `${amount} ${record.currency}`,
    },
    {
      title: t('coupons.redeemTable.usage'),
      dataIndex: 'is_used',
      key: 'is_used',
      render: (is_used: boolean, record: CouponProps) => (is_used ? `Used on ${record.used_at}` : <span>Unused</span>),
    },
    {
      title: t('coupons.redeemTable.status'),
      dataIndex: 'coupon_state',
      key: 'coupon_state',
      render: (_, record: CouponProps) => {
        switch (record.coupon_state) {
          case 'PAYMENT_ACTIVE':
            return <span>{t('coupons.redeemTable.active')}</span>;
          case 'PAYMENT_PENDING':
            return <span>{t('coupons.redeemTable.pending')}</span>;
          case 'PAYMENT_COMPLETE':
            return <span>{t('coupons.redeemTable.completed')}</span>;
        }
      },
    },
  ];

  return (
    <>
      <Flex align="center" justify="space-between" style={{ marginBottom: '24px' }}>
        <BaseButton type="text" size="small" loading={loading} style={{ cursor: 'text' }}>
          {t('coupons.toRedeem')}:
          {loading ? (
            t('coupons.calc')
          ) : (
            <>
              <span>{couponAmount.totalAmount + ' '}</span>
              <span>{couponAmount.currency}</span>
            </>
          )}
          || {t('coupons.pending')}:
          {loading ? (
            t('coupons.calc')
          ) : (
            <>
              <span>{couponAmount.totalPending + ' '}</span>
              <span>{couponAmount.currency}</span>
            </>
          )}
          || {t('coupons.earned')}:
          {loading ? (
            t('coupons.calc')
          ) : (
            <>
              <span>{couponAmount.earned + ' '}</span>
              <span>{couponAmount.currency}</span>
            </>
          )}
        </BaseButton>

        <BaseDropdown menu={{ items: dropdownItems, onClick: handleRedeem }} trigger={['click']}>
          <BaseButton type="primary" onClick={(e) => e.preventDefault()}>
            {t('coupons.redeem')} <DownOutlined />
          </BaseButton>
        </BaseDropdown>
      </Flex>

      <BaseTable
        columns={columns}
        dataSource={coupon}
        loading={loading}
        pagination={pagination}
        onChange={handleCouponTableChange}
        scroll={{ x: 800 }}
        bordered
      />

      <CouponModal modalTypeOpen={modalTypeOpen} setModalTypeOpen={setModalTypeOpen} />
    </>
  );
};

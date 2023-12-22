import { DownOutlined } from '@ant-design/icons';
import { CouponProps, CouponResponse, Pagination, fetchAllCoupon } from '@app/api/coupon.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import { useMounted } from '@app/hooks/useMounted';
import { MenuProps } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { useCallback, useEffect, useState } from 'react';
import { CouponModal } from '../couponModal/CouponModal';

export const CouponTable: React.FC = () => {
  const [coupon, setCoupon] = useState<CouponProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState<Pagination>({ current: 1, pageSize: 5, total: 0 });
  const [modalTypeOpen, setModalTypeOpen] = useState({
    isOpen: false,
    isType: '',
  });

  const { isMounted } = useMounted();

  const handleFetchCoupons = useCallback(
    async (pagination: Pagination) => {
      setLoading(true);
      try {
        const response: CouponResponse = await fetchAllCoupon(pagination);
        console.log(response);
        if (isMounted.current) {
          setCoupon(response.data);
          setPagination(response.pagination);
        }
      } catch (err) {
        console.error('Failed to fetch coupons: ', err);
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
        console.log(loading);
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
      label: 'UPI Payment',
    },
    {
      key: 'amazon_pay',
      label: 'Amazon Pay',
    },
  ];

  const handleRedeem: MenuProps['onClick'] = ({ key }) => {
    setModalTypeOpen({ isOpen: true, isType: key });
  };

  const columns: ColumnsType<CouponProps> = [
    {
      title: 'Coupon Code',
      dataIndex: 'coupon_code',
      key: 'coupon_code',
    },
    {
      title: 'Type of Coupon',
      dataIndex: 'coupon_type',
      key: 'coupon_type',
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number, record: CouponProps) => `${amount} ${record.currency}`,
    },
    {
      title: 'Usage Status',
      dataIndex: 'is_used',
      key: 'is_used',
      render: (is_used: boolean, record: CouponProps) => (is_used ? `Used on ${record.used_at}` : <span>Unused</span>),
    },
    {
      title: 'Payment Status',
      dataIndex: 'coupon_state',
      key: 'coupon_state',
      render: (_, record: CouponProps) => {
        if (record.coupon_state === 'PAYMENT_ACTIVE') {
          return <span>Active</span>;
        }
      },
    },

    /*        
        {
            title: 'Redeem Coupon',
            dataIndex: 'redeem_coupon',
            key: 'redeem_coupon',
            render: (_, record: CouponProps) =>
            record.is_used ? <span>-</span> : <BaseButton onClick={() => handleRedeem}>Redeem</BaseButton>,
        },
    */
  ];

  return (
    <>
      <BaseSpace direction="vertical" style={{ width: '100%' }}>
        <BaseDropdown menu={{ items: dropdownItems, onClick: handleRedeem }} trigger={['click']}>
          <BaseButton
            type="primary"
            onClick={(e) => e.preventDefault()}
            size="middle"
            style={{ marginLeft: 'auto', marginBottom: '12px' }}
          >
            Redeem Coupon <DownOutlined />
          </BaseButton>
        </BaseDropdown>

        <BaseTable
          columns={columns}
          dataSource={coupon}
          loading={loading}
          pagination={pagination}
          onChange={handleCouponTableChange}
          scroll={{ x: 800 }}
          bordered
        />
      </BaseSpace>

      <CouponModal modalTypeOpen={modalTypeOpen} setModalTypeOpen={setModalTypeOpen} />
    </>
  );
};

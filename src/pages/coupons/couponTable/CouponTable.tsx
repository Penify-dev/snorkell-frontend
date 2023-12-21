import { DownOutlined } from '@ant-design/icons';
import { fetchAllCoupon } from '@app/api/coupon.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import { useMounted } from '@app/hooks/useMounted';
import { MenuProps } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { useCallback, useEffect, useState } from 'react';
import { CouponModal } from '../couponModal/CouponModal';

interface CouponProps {
  id: number;
  user_id: number;
  coupon_code: string;
  is_used: boolean;
  used_at: string | null;
  amount: number;
  currency: string;
  coupon_type: string;
  coupon_state: string;
}

interface Pagination {
  current?: number;
  pageSize?: number;
  total?: number;
}

export const CouponTable: React.FC = () => {
  const [coupon, setCoupon] = useState<CouponProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState<Pagination>({ current: 1, pageSize: 5, total: 0 });
  const [modalTypeOpen, setModalTypeOpen] = useState({
    isOpen: false,
    isType: '',
  });

  const { isMounted } = useMounted();

  const fetchCoupons = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetchAllCoupon();
      const data = await response.json();

      if (isMounted.current) {
        setCoupon(data);
        setPagination((prev) => ({ ...prev, total: data.length }));
      }
    } catch (error) {
      console.error('Error fetching coupons: ', error);
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [isMounted]);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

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
          scroll={{ x: 800 }}
          bordered
        />
      </BaseSpace>

      <CouponModal modalTypeOpen={modalTypeOpen} setModalTypeOpen={setModalTypeOpen} />
    </>
  );
};

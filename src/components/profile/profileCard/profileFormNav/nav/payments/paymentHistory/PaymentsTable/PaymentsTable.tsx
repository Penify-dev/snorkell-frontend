import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { ColumnType } from 'antd/lib/table';
import { Dates } from '@app/constants/Dates';
import { Status } from '../Status/Status';
import { PaymentStatus, paymentStatuses } from '@app/constants/paymentStatuses';
import { colorTypeFrom } from '@app/utils/utils';
import { PaymentHistoryTable } from './PaymentsTable.styles';
import { BaseEmpty } from '@app/components/common/BaseEmpty/BaseEmpty';
import { Empty } from 'antd';
import { PaymentHistoryTypes } from '@app/api/payment.api';

interface PaymentHistoryRecord {
  key: number;
  date: string;
  totalAmount: string;
  planType: string;
  status: PaymentStatus;
}

interface PaymentsTableProps {
  payments: PaymentHistoryTypes[];
}

export const PaymentsTable: React.FC<PaymentsTableProps> = ({ payments }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const customMsg = {
    emptyText: (
      <BaseEmpty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span style={{ color: '#ccc', fontSize: '14px' }}>{t('profilePage.heading.paymentHistoryErr')}</span>
        }
      />
    ),
  };

  const columns: ColumnType<PaymentHistoryRecord>[] = useMemo(
    () => [
      {
        title: t('profilePage.heading.paymentDate'),
        dataIndex: 'date',
        key: 'date',
        render: (text: string) => Dates.format(text, 'LL'),
        align: 'center',
        sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        sortDirections: ['ascend', 'descend'],
        defaultSortOrder: 'descend',
      },
      {
        title: t('profilePage.heading.planType'),
        dataIndex: 'planType',
        key: 'planType',
        align: 'center',
      },
      {
        title: t('profilePage.heading.amountPaid'),
        dataIndex: 'totalAmount',
        key: 'totalAmount',
        align: 'center',
      },
      {
        title: t('profilePage.heading.paymentStatus'),
        dataIndex: 'status',
        key: 'status',
        render: (status: string) => {
          const matchedStatus = paymentStatuses.find((s) => t(s.name) === status);

          if (matchedStatus) {
            const statusColor = theme[colorTypeFrom(matchedStatus.priority)];
            const statusName = t(matchedStatus.name).split('_')[1].toUpperCase();

            return <Status color={statusColor} text={statusName === 'COMPLETE' ? 'PAID' : statusName} />;
          }
        },
        align: 'center',
      },
    ],
    [t, theme],
  );

  const formatPlanType = (planType: string) =>
    `${planType.split('_')[1].charAt(0).toUpperCase() + planType.split('_')[1].slice(1)} ${planType.split('_')[2].charAt(0).toUpperCase() + planType.split('_')[2].slice(1)} Plan`;

  const dataSource = useMemo(
    () =>
      payments.map((payment, index) => ({
        key: index,
        date: payment.created_at,
        totalAmount: `${payment.order_currency} ${payment.order_amount}`,
        planType: formatPlanType(payment.order_id),
        status: payment.status,
      })),
    [payments],
  );

  return (
    <PaymentHistoryTable
      columns={columns}
      dataSource={dataSource}
      locale={customMsg}
      size="small"
      pagination={{
        pageSize: 8,
        total: payments.length,
        size: "small"
      }}
    />
  );
};

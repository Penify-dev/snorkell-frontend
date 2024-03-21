import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import { ColumnType } from 'antd/lib/table';
import { Dates } from 'constants/Dates';
import { Status } from '../Status/Status';
import { PaymentStatus } from 'constants/paymentStatuses';
import { colorTypeFrom } from '@app/utils/utils';
import { PaymentHistoryTable } from './PaymentsTable.styles';
import { BaseEmpty } from '@app/components/common/BaseEmpty/BaseEmpty';
import { Empty } from 'antd';

interface Status {
  key: number;
  usrID: string;
  date: string;
  totalAmount: string | React.ReactNode;
  planType: string | React.ReactNode;
  status: PaymentStatus;
}

interface PaymentsTableProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payments: any[];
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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columns: ColumnType<Status>[] = useMemo(() => {
    return [
      {
        title: t('profilePage.heading.paymentDate'),
        dataIndex: 'date',
        key: 'date',
        render: (text: string) => Dates.format(text, 'LL'),
        align: 'center',
      },
      {
        title: t('profilePage.heading.amountPaid'),
        dataIndex: 'totalAmount',
        key: 'totalAmount',
        align: 'center',
      },
      {
        title: t('profilePage.heading.planType'),
        dataIndex: 'planType',
        key: 'planType',
        align: 'center',
      },
      {
        title: t('profilePage.heading.paymentStatus'),
        dataIndex: 'status',
        key: 'status',
        render: (status: PaymentStatus) => (
          <Status color={theme[colorTypeFrom(status.priority)]} text={t(status.name).toUpperCase()} />
        ),
        align: 'center',
      },
    ];
  }, [t, theme]);

  const dataSource = useMemo(
    () =>
      payments.map((payment, index) => ({
        key: index,
        usrID: index,
        date: payment.date,
        totalAmount: '$ ' + payment.amount,
        planType: payment.planType,
        status: payment.status,
      })),
    [payments],
  );

  return (
    <PaymentHistoryTable
      size="middle"
      columns={columns}
      dataSource={dataSource}
      pagination={false}
      locale={customMsg}
    />
  );
};

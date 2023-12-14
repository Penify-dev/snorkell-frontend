import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ColumnType } from 'antd/lib/table';
import { Dates } from '@app/constants/Dates';
import { PaymentStatus } from '@app/constants/paymentStatuses';
import { Status } from '../Status/Status';
import { defineColorByPriority } from '@app/utils/utils';
import * as S from './PaymentsTable.styles';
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
  payments: any[];
}

export const PaymentsTable: React.FC<PaymentsTableProps> = ({ payments }) => {
  const { t } = useTranslation();

  const customizedEmpty = (
    <Empty
      image={Empty.PRESENTED_IMAGE_SIMPLE}
      description={<span style={{ color: '#ccc', fontSize: '14px' }}>No data available.</span>}
    />
  );

  const customLocale = {
    emptyText: customizedEmpty,
  };

  const columns: ColumnType<Status>[] = useMemo(
    () => [
      {
        title: t('Date'),
        dataIndex: 'date',
        key: 'date',
        render: (text: string) => Dates.format(text, 'LL'),
        align: 'center',
      },
      {
        title: t('Amount Paid'),
        dataIndex: 'totalAmount',
        key: 'totalAmount',
        align: 'center',
      },
      {
        title: t('Plan Type'),
        dataIndex: 'planType',
        key: 'planType',
        align: 'center',
      },
      {
        title: t('Status'),
        dataIndex: 'status',
        key: 'status',
        render: (status: PaymentStatus) => (
          <Status color={defineColorByPriority(status.priority)} text={t(status.name).toUpperCase()} />
        ),
        align: 'center',
      },
    ],
    [t],
  );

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
    <S.PaymentHistoryTable
      size="middle"
      columns={columns}
      dataSource={dataSource}
      pagination={false}
      locale={customLocale}
    />
  );
};

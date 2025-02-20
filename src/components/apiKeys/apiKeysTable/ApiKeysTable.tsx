import {
  ApiTableRow,
  Pagination,
  createApiToken,
  deleteApiToken,
  getApiTableData,
  toggleApiToken,
} from '@app/api/apiToken.api';
import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import { useFeedback } from '@app/hooks/useFeedback';
import { useMounted } from '@app/hooks/useMounted';
import { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActionRow } from './ActionRow';

const initialPagination: Pagination = {
  current: 1,
  pageSize: 5,
};

export const ApiKeyTable: React.FC = () => {
  const [tableData, setTableData] = useState<{ data: ApiTableRow[]; pagination: Pagination; loading: boolean }>({
    data: [],
    pagination: initialPagination,
    loading: false,
  });
  const { t } = useTranslation();
  const { isMounted } = useMounted();
  const { notification } = useFeedback();

  const fetchData = useCallback(
    (pagination: Pagination) => {
      setTableData((prev) => ({ ...prev, loading: true }));

      getApiTableData(pagination).then((res) => {
        if (isMounted.current) {
          setTableData({ data: res.data, pagination: res.pagination, loading: false });
        }
      });
    },
    [isMounted],
  );

  useEffect(() => {
    fetchData(initialPagination);
  }, [fetch]);

  const handleTableChange = (pagination: Pagination) => {
    fetchData(pagination);
  };

  const handleCreateRow = () => {
    createApiToken()
      .then((resp) => {
        setTableData((prev) => {
          const lastIndex = prev.data.findIndex((token) => token.id === -1);
          const updatedData = [...prev.data.slice(0, lastIndex), resp, ...prev.data.slice(lastIndex)];
          return {
            ...prev,
            data: updatedData,
            pagination: {
              ...prev.pagination,
              total: prev.pagination.total ? prev.pagination.total + 1 : prev.pagination.total,
            },
          };
        });

        notification.success({ message: t('apiTable.createMessage', { key: resp.key }) });
      })
      .catch(() => {
        notification.error({ message: t('apiTable.createMessageErr') });
      });
  };

  const handleToggleRow = (rowId: number) => {
    if (rowId === -1) {
      handleCreateRow();
      return;
    }
    toggleApiToken(rowId)
      .then((resp) => {
        setTableData((prev) => ({
          ...prev,
          data: prev.data.map((token) => (token.id === rowId ? { ...token, isActive: !token.isActive } : token)),
        }));

        notification.success({ message: t('apiTable.toggleMessage', { key: resp.key }) });
      })
      .catch(() => {
        notification.error({ message: t('apiTable.toggleMessageErr') });
      });
  };

  const handleDeleteRow = (rowId: number) => {
    deleteApiToken(rowId)
      .then((resp) => {
        setTableData((prev) => ({
          ...prev,
          data: prev.data.filter((token) => token.id !== rowId),
          pagination: {
            ...prev.pagination,
            total: prev.pagination.total ? prev.pagination.total - 1 : prev.pagination.total,
          },
        }));

        notification.success({ message: t('apiTable.deleteMessage', { key: resp.key }) });
      })
      .catch((err) => {
        console.error(err);
        // notification.error({ message: t('apiTable.deleteMessageErr') });
      })
      // once this api is fixed, remove finally block
      .finally(() => {
        setTableData((prev) => ({
          ...prev,
          data: prev.data.filter((token) => token.id !== rowId),
          pagination: {
            ...prev.pagination,
            total: prev.pagination.total ? prev.pagination.total - 1 : prev.pagination.total,
          },
        }));

        notification.success({ message: t('apiTable.deleteTempMessage') });
      });
  };

  const columns: ColumnsType<ApiTableRow> = [
    {
      title: t('apiTable.key'),
      dataIndex: 'key',
      render: (text: string, record) => {
      return !record.isActive ?<span>{text}</span> : <span style={{ color: '#cccccc82' }}>{text}</span>;
      },
    },
    {
      title: t('apiTable.lastUsed'),
      dataIndex: 'updatedAt',
      render: (text: string, record: ApiTableRow) =>
        !record.isActive ?(record.id !== -1 ? <span>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>): (record.id !== -1 ? <span style={{ color: '#cccccc82' }}>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>),
    },
    {
      title: t('apiTable.createdAt'),
      dataIndex: 'createdAt',
      render: (text: string, record: ApiTableRow) =>
        !record.isActive ?(record.id !== -1 ? <span>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>): (record.id !== -1 ? <span style={{ color: '#cccccc82' }}>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>),
    },
    {
      title: t('apiTable.actions'),
      dataIndex: 'actions',
      width: '15%',
      render: (_, record) => {
        const isCreating = record.id === -1;
      return (
        <ActionRow
          record={record}
          isCreating={isCreating}
          handleToggleRow={handleToggleRow}
          handleDeleteRow={handleDeleteRow}
          t={t}
        />);
      },
    }
  ];

  return (
    <BaseTable
      rowKey={(record) => record.id}
      columns={columns}
      dataSource={tableData.data}
      pagination={tableData.pagination}
      loading={tableData.loading}
      onChange={handleTableChange}
      scroll={{ x: 800 }}
      bordered
      style={{ padding: '2rem' }}
    />
  );
};

import {
  ApiTableRow,
  Pagination,
  createApiToken,
  deleteApiToken,
  getApiTableData,
  toggleApiToken,
} from '@app/api/apiToken.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import { useFeedback } from '@app/hooks/useFeedback';
import { useMounted } from '@app/hooks/useMounted';
import { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
      render: (text: string) => <span>{text}</span>,
    },
    {
      title: t('apiTable.createdAt'),
      dataIndex: 'createdAt',
      render: (text: string, record: ApiTableRow) =>
        record.id !== -1 ? <span>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>,
    },
    {
      title: t('apiTable.lastUsed'),
      dataIndex: 'updatedAt',
      render: (text: string, record: ApiTableRow) =>
        record.id !== -1 ? <span>{dayjs(text).format('DD-MM-YYYY HH:mm')}</span> : <span></span>,
    },
    {
      title: t('apiTable.actions'),
      dataIndex: 'actions',
      width: '15%',
      render: (_, record) => (
        <BaseSpace>
          {record.id === -1 ? (
            <BaseButton ghost onClick={() => handleCreateRow()}>
              {t('apiTable.create')}
            </BaseButton>
          ) : (
            <>
              <BaseButton ghost onClick={() => handleToggleRow(record.id)}>
                {record.isActive ? t('apiTable.deactivate') : t('apiTable.activate')}
              </BaseButton>
              <BaseButton type="default" danger onClick={() => handleDeleteRow(record.id)}>
                {t('apiTable.delete')}
              </BaseButton>
            </>
          )}
        </BaseSpace>
      ),
    },
  ];

  return (
    <BaseTable
      columns={columns}
      dataSource={tableData.data}
      pagination={tableData.pagination}
      loading={tableData.loading}
      onChange={handleTableChange}
      scroll={{ x: 800 }}
      bordered
    />
  );
};

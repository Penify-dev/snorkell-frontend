import {
  ApiTableRow,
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

export const ApiKeyTable: React.FC = () => {
  const [tableData, setTableData] = useState<{ data: ApiTableRow[]; loading: boolean }>({
    data: [],
    loading: false,
  });
  const { t } = useTranslation();
  const { isMounted } = useMounted();
  const { notification } = useFeedback();

  const fetchData = useCallback(() => {
    setTableData((prev) => ({ ...prev, loading: true }));

    getApiTableData().then((res) => {
      if (isMounted.current) {
        setTableData({ data: res.data, loading: false });
      }
    });
  }, [isMounted]);

  useEffect(() => {
    fetchData();
  }, [fetch]);

  const handleCreateRow = () => {
    createApiToken()
      .then((resp) => {
        setTableData((prev) => {
          const lastIndex = prev.data.findIndex((token) => token.id === -1);
          const updatedData = [...prev.data.slice(0, lastIndex), resp, ...prev.data.slice(lastIndex)];
          return {
            ...prev,
            data: updatedData,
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

  if (!tableData.loading && !tableData.data.length) {
    return <div style={{ padding: '2rem' }}>Please click on 'Create' button to generate one.</div>;
  }

  return (
    <BaseTable
      rowKey={(record) => record.id}
      columns={columns}
      dataSource={tableData.data}
      loading={tableData.loading}
      pagination={false}
      scroll={{ x: 800 }}
      style={{ padding: '2rem' }}
    />
  );
};

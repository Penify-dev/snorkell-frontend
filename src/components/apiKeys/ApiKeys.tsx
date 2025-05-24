import React, { useEffect, useState, useCallback } from 'react';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useResponsive } from '@app/hooks/useResponsive';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { Typography, Empty, Skeleton, Segmented, Button } from 'antd';
import { ApiKeyList } from './ApiKeyList';
import { useMounted } from '@app/hooks/useMounted';
import { getApiTableData, ApiTableRow, Pagination } from '@app/api/apiToken.api';
import { KeyOutlined, AlertOutlined } from '@ant-design/icons';
import { SecurityTips } from './SecurityTips';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

interface ApiKeysProps {
  searchTerm?: string;
  onCreateClick?: () => void;
}

export const ApiKeys: React.FC<ApiKeysProps> = ({ searchTerm = '', onCreateClick }) => {
  const { isTablet, isDesktop } = useResponsive();
  const user = useAppSelector((state) => state.user.user);
  const { isMounted } = useMounted();
  const { t } = useTranslation();
  const [filter, setFilter] = useState<string>('all');
  
  const [apiKeys, setApiKeys] = useState<{
    data: ApiTableRow[];
    loading: boolean;
    error: string | null;
  }>({
    data: [],
    loading: true,
    error: null,
  });

  const fetchApiKeys = useCallback(() => {
    setApiKeys(prev => ({ ...prev, loading: true }));
    
    getApiTableData({ current: 1, pageSize: 100 })
      .then((res) => {
        if (isMounted.current) {
          setApiKeys({
            data: res.data,
            loading: false,
            error: null,
          });
        }
      })
      .catch((err) => {
        if (isMounted.current) {
          setApiKeys({
            data: [],
            loading: false,
            error: 'Failed to load API keys',
          });
        }
      });
  }, [isMounted]);

  useEffect(() => {
    fetchApiKeys();
  }, [fetchApiKeys]);

  if (!user) return null;

  // Filter and search logic
  const filteredKeys = apiKeys.data.filter(key => {
    // Filter by status
    if (filter === 'active' && !key.isActive) return false;
    if (filter === 'inactive' && key.isActive) return false;
    
    // Filter by search term
    if (searchTerm && !key.key.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const renderEmpty = () => {
    const shouldShowCreateButton = !apiKeys.error && 
      !searchTerm && 
      (filter === 'all' || (filter === 'inactive' && !apiKeys.data.some(key => !key.isActive)));
    
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span>
            {apiKeys.error 
              ? t('apiKeys.errorLoading') 
              : filter !== 'all' || searchTerm 
                ? t('apiKeys.noMatchingKeys') 
                : t('apiKeys.noApiKeys')}
          </span>
        }
        style={{ marginTop: '2rem' }}
      >
        {shouldShowCreateButton && (
          <Button type="primary" onClick={onCreateClick}>
            {t('apiKeys.createFirst')}
          </Button>
        )}
      </Empty>
    );
  };

  return (
    <BaseRow gutter={[20, 20]} style={{ marginTop: '1rem' }}>
      <BaseCol xs={24} lg={17}>
        <BaseRow gutter={[0, 16]}>
          <BaseCol span={24} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Title level={5} style={{ margin: 0, fontSize: '15px' }}>
              <KeyOutlined style={{ marginRight: '6px' }} />
              {t('apiKeys.yourKeys')}
            </Title>
            <Segmented
              options={[
                { label: t('apiKeys.all'), value: 'all' },
                { label: t('apiKeys.active'), value: 'active' },
                { label: t('apiKeys.inactive'), value: 'inactive' },
              ]}
              value={filter}
              onChange={(value) => setFilter(value.toString())}
            />
          </BaseCol>
          
          <BaseCol span={24}>
            {apiKeys.loading ? (
              <BaseRow gutter={[16, 16]}>
                {[...Array(3)].map((_, i) => (
                  <BaseCol key={i} xs={24} md={isTablet ? 12 : 24} lg={8}>
                    <Skeleton active paragraph={{ rows: 2 }} />
                  </BaseCol>
                ))}
              </BaseRow>
            ) : filteredKeys.length > 0 ? (
              <ApiKeyList 
                apiKeys={filteredKeys} 
                onUpdate={fetchApiKeys} 
              />
            ) : (
              renderEmpty()
            )}
          </BaseCol>
        </BaseRow>
      </BaseCol>
      
      {isDesktop && (
        <BaseCol xs={24} lg={7}>
          <SecurityTips />
        </BaseCol>
      )}
      
      {!isDesktop && (
        <BaseCol xs={24}>
          <SecurityTips />
        </BaseCol>
      )}
    </BaseRow>
  );
};

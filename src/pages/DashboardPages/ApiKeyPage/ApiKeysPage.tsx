import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { ApiKeys } from '@app/components/apiKeys/ApiKeys';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { Typography, Input } from 'antd';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { PlusCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { ApiKeyModal } from '@app/components/apiKeys/ApiKeyModal';

const ApiKeysPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
      <BaseRow gutter={[0, 24]}>
        <BaseCol span={24}>
          <BaseRow gutter={[16, 16]} justify="space-between" align="middle">
            <BaseCol xs={24} md={12}>
              <PageTitle>{t('sidebar.apiKeys')}</PageTitle>
              <Typography.Paragraph type="secondary" style={{ margin: '0.5rem 0 0' }}>
                {t('apiKeys.description', 'Securely manage access to our API with these unique keys')}
              </Typography.Paragraph>
            </BaseCol>
            <BaseCol xs={24} md={12} style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <BaseButton
                type="primary"
                size="large"
                icon={<PlusCircleOutlined />}
                onClick={() => setShowCreateModal(true)}
                style={{ borderRadius: '8px' }}
              >
                {t('apiKeys.generateNew')}
              </BaseButton>
            </BaseCol>
          </BaseRow>
        </BaseCol>

        <BaseCol span={24}>
          <BaseRow gutter={[16, 16]} justify="space-between">
            <BaseCol xs={24} md={8} lg={6}>
              <Input
                prefix={<SearchOutlined style={{ color: '#8c8c8c' }} />}
                placeholder={t('apiKeys.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                allowClear
                size="large"
                style={{ borderRadius: '8px' }}
              />
            </BaseCol>
          </BaseRow>
        </BaseCol>
      </BaseRow>
      
      <ApiKeys 
        searchTerm={searchTerm} 
        onCreateClick={() => setShowCreateModal(true)} 
      />
      
      <ApiKeyModal 
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </>
  );
};

export default ApiKeysPage;

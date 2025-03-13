import React, { useState } from 'react';
import { Card, Typography, Badge, Space, Tooltip, Modal, Dropdown } from 'antd';
import { 
  CopyOutlined, 
  DeleteOutlined, 
  MoreOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined,
  KeyOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { ApiTableRow, deleteApiToken, toggleApiToken } from '@app/api/apiToken.api';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useFeedback } from '@app/hooks/useFeedback';
import { BaseButton } from '../common/BaseButton/BaseButton';
import styled from 'styled-components';

dayjs.extend(relativeTime);

const { Text, Paragraph } = Typography;
const { confirm } = Modal;

interface ApiKeyCardProps {
  apiKey: ApiTableRow;
  onUpdate: () => void;
}

const StyledCard = styled(Card)`
  border-radius: 10px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const KeyDisplay = styled(Text)`
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  letter-spacing: 1px;
`;

const TimeInfo = styled(Text)`
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const ApiKeyCard: React.FC<ApiKeyCardProps> = ({ apiKey, onUpdate }) => {
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const [showFullKey, setShowFullKey] = useState(false);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey.key).then(
      () => {
        notification.success({
          message: t('apiKeys.copied'),
          description: t('apiKeys.copiedDesc'),
        });
      },
      () => {
        notification.error({
          message: t('apiKeys.copyFailed'),
        });
      }
    );
  };
  
  const handleToggle = () => {
    confirm({
      title: apiKey.isActive 
        ? t('apiKeys.confirmDeactivate')
        : t('apiKeys.confirmActivate'),
      icon: <ExclamationCircleOutlined />,
      content: apiKey.isActive 
        ? t('apiKeys.deactivateWarning', 'Deactivating this key will prevent it from being used for API requests.')
        : t('apiKeys.activateInfo', 'This will re-enable this API key for use in requests.'),
      onOk() {
        toggleApiToken(apiKey.id)
          .then(() => {
            notification.success({ 
              message: apiKey.isActive 
                ? t('apiKeys.deactivated') 
                : t('apiKeys.activated') 
            });
            onUpdate();
          })
          .catch(() => {
            notification.error({ message: t('apiKeys.toggleError') });
          });
      },
    });
  };
  
  const handleDelete = () => {
    confirm({
      title: t('apiKeys.confirmDelete'),
      icon: <ExclamationCircleOutlined />,
      content: t('apiKeys.deleteWarning'),
      okText: t('apiKeys.delete'),
      okType: 'danger',
      onOk() {
        deleteApiToken(apiKey.id)
          .then(() => {
            notification.success({ message: t('apiKeys.deleted') });
            onUpdate();
          })
          .catch(() => {
            notification.error({ message: t('apiKeys.deleteError') });
          })
          .finally(() => {
            onUpdate();
          });
      },
    });
  };

  const items = [
    {
      key: 'copy',
      label: t('apiKeys.copy'),
      icon: <CopyOutlined />,
      onClick: copyToClipboard
    },
    {
      key: 'toggle',
      label: apiKey.isActive ? t('apiKeys.deactivate') : t('apiKeys.activate'),
      icon: apiKey.isActive ? <EyeInvisibleOutlined /> : <EyeOutlined />,
      onClick: handleToggle
    },
    {
      key: 'delete',
      label: t('apiKeys.delete'),
      icon: <DeleteOutlined />,
      danger: true,
      onClick: handleDelete
    }
  ];
  
  const keyDisplay = showFullKey 
    ? apiKey.key 
    : `${apiKey.key.substring(0, 10)}...${apiKey.key.substring(apiKey.key.length - 4)}`;
    
  const statusBadge = apiKey.isActive 
    ? <Badge status="success" text={<Text strong>{t('apiKeys.active')}</Text>} /> 
    : <Badge status="default" text={<Text type="secondary">{t('apiKeys.inactive')}</Text>} />;

  return (
    <StyledCard
      bodyStyle={{ padding: '16px' }}
      bordered={false}
      actions={[
        <Tooltip title={showFullKey ? t('apiKeys.hideKey') : t('apiKeys.showKey')}>
          <BaseButton 
            type="text" 
            icon={showFullKey ? <EyeInvisibleOutlined /> : <EyeOutlined />} 
            onClick={() => setShowFullKey(!showFullKey)}
          />
        </Tooltip>,
        <Tooltip title={t('apiKeys.copy')}>
          <BaseButton type="text" icon={<CopyOutlined />} onClick={copyToClipboard} />
        </Tooltip>,
        <Dropdown menu={{ items }} placement="bottomRight" trigger={['click']}>
          <BaseButton type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ]}
    >
      <Space direction="vertical" size="small" style={{ width: '100%' }}>
        <Space size="middle" style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space>
            <KeyOutlined style={{ color: '#8c8c8c' }} />
            {statusBadge}
          </Space>
          {apiKey.isActive && <CheckCircleFilled style={{ color: '#52c41a' }} />}
        </Space>
        
        <KeyDisplay 
          copyable={false} 
          style={{ fontSize: '16px', cursor: 'pointer' }}
          onClick={() => setShowFullKey(!showFullKey)}
        >
          {keyDisplay}
        </KeyDisplay>
        
        <Space direction="vertical" size={0} style={{ marginTop: '8px' }}>
          <TimeInfo type="secondary">
            <ClockCircleOutlined />
            {t('apiKeys.created')}: {dayjs(apiKey.createdAt).format('MMM D, YYYY')}
          </TimeInfo>
          
          <TimeInfo type="secondary">
            <ClockCircleOutlined />
            {t('apiKeys.lastUsed')}: {dayjs(apiKey.updatedAt).fromNow()}
          </TimeInfo>
        </Space>
      </Space>
    </StyledCard>
  );
};

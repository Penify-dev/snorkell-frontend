import React, { useState } from 'react';
import { Card, Typography, Badge, Tooltip, Modal, Divider } from 'antd';
import { 
  CopyOutlined, 
  DeleteOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined,
  KeyOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  CheckOutlined,
  StopOutlined
} from '@ant-design/icons';
import { ApiTableRow, deleteApiToken, toggleApiToken } from '@app/api/apiToken.api';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useFeedback } from '@app/hooks/useFeedback';
import { BaseButton } from '../common/BaseButton/BaseButton';
import styled from 'styled-components';

dayjs.extend(relativeTime);

const { Text } = Typography;
const { confirm } = Modal;

interface ApiKeyCardProps {
  apiKey: ApiTableRow;
  onUpdate: () => void;
}

const StyledCard = styled(Card)`
  border-radius: 6px;
  transition: all 0.2s ease;
  
  .ant-card-body {
    padding: 12px;
  }
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  
  ${props => !props.data?.isActive && `
    background-color: #fafafa;
    opacity: 0.85;
  `}
`;

const KeyDisplay = styled.div`
  font-family: monospace;
  font-size: 13px;
  background-color: #f5f5f5;
  border-radius: 4px;
  padding: 6px 10px;
  margin: 10px 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  .key-text {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .key-action {
    margin-left: 6px;
    flex-shrink: 0;
  }
`;

const TimeInfo = styled.div`
  display: flex;
  align-items: center;
  color: #8c8c8c;
  font-size: 11px;
  margin-bottom: 3px;
  
  svg {
    margin-right: 5px;
  }
`;

const ActionButton = styled(BaseButton)`
  margin-right: 6px;
  font-size: 12px;
  height: 24px;
  padding: 0 8px;
  
  &:last-child {
    margin-right: 0;
  }
`;

export const ApiKeyCard: React.FC<ApiKeyCardProps> = ({ apiKey, onUpdate }) => {
  const { t } = useTranslation();
  const { notification } = useFeedback();
  const [showFullKey, setShowFullKey] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey.key).then(
      () => {
        setCopySuccess(true);
        notification.success({
          message: t('apiKeys.copied'),
        });
        
        setTimeout(() => {
          setCopySuccess(false);
        }, 2000);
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
          .catch((msg) => {
            console.error(msg);
            notification.error({ message: t('apiKeys.deleteError') });
          })
          .finally(() => {
            onUpdate();
          });
      },
    });
  };

  const statusBadge = apiKey.isActive 
    ? <Badge status="success" text={t('apiKeys.active')} /> 
    : <Badge status="default" text={t('apiKeys.inactive')} />;
  
  const keyDisplay = showFullKey 
    ? apiKey.key 
    : `${apiKey.key.substring(0, 8)}...${apiKey.key.substring(apiKey.key.length - 4)}`;

  return (
    <StyledCard 
      size="small" 
      bordered
      data={{ isActive: apiKey.isActive }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <KeyOutlined style={{ marginRight: 8, color: '#8c8c8c' }} />
          {statusBadge}
        </div>
      </div>
      
      <KeyDisplay>
        <div className="key-text">{keyDisplay}</div>
      </KeyDisplay>
      
      <div style={{ marginBottom: 12 }}>
        <TimeInfo>
          <ClockCircleOutlined /> {t('apiKeys.created')}: {dayjs(apiKey.createdAt).format('MMM D, YYYY')}
        </TimeInfo>
        <TimeInfo>
          <ClockCircleOutlined /> {t('apiKeys.lastUsed')}: {dayjs(apiKey.updatedAt).fromNow()}
        </TimeInfo>
      </div>
      
      <Divider style={{ margin: '12px 0' }} />
      
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 4 }}>
        <ActionButton 
          size="small" 
          onClick={handleToggle}
          icon={apiKey.isActive ? <StopOutlined /> : <CheckOutlined />}
        >
          {apiKey.isActive ? t('apiKeys.deactivate') : t('apiKeys.activate')}
        </ActionButton>
        
        <ActionButton 
          danger 
          size="small"
          onClick={handleDelete}
          icon={<DeleteOutlined />}
        >
          {t('apiKeys.delete')}
        </ActionButton>
      </div>
    </StyledCard>
  );
};

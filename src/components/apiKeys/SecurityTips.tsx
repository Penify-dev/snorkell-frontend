import React from 'react';
import { Card, Typography, List, Space } from 'antd';
import { useTranslation } from 'react-i18next';
import { 
  SecurityScanOutlined, 
  WarningOutlined, 
  LockOutlined,
  SafetyOutlined,
  SyncOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text } = Typography;

const IconWrapper = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  color: #fff;
  
  svg {
    font-size: 14px;
  }
`;

const StyledCard = styled(Card)`
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

export const SecurityTips: React.FC = () => {
  const { t } = useTranslation();
  
  const securityTips = [
    {
      icon: <LockOutlined />,
      color: '#1890ff',
      title: t('apiKeys.tips.secure'),
      description: t('apiKeys.tips.secureDesc')
    },
    {
      icon: <SyncOutlined />,
      color: '#52c41a',
      title: t('apiKeys.tips.rotation'),
      description: t('apiKeys.tips.rotationDesc')
    },
    {
      icon: <SafetyOutlined />,
      color: '#722ed1',
      title: t('apiKeys.tips.environment'),
      description: t('apiKeys.tips.environmentDesc')
    },
    {
      icon: <WarningOutlined />,
      color: '#faad14',
      title: t('apiKeys.tips.exposure'),
      description: t('apiKeys.tips.exposureDesc')
    }
  ];

  return (
    <StyledCard bordered={false}>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Title level={5} style={{ margin: 0, fontSize: '14px' }}>
          <SecurityScanOutlined style={{ marginRight: 6, fontSize: '14px' }} />
          {t('apiKeys.securityBestPractices')}
        </Title>
        
        <List
          itemLayout="horizontal"
          dataSource={securityTips}
          size="small"
          renderItem={item => (
            <List.Item style={{ padding: '8px 0' }}>
              <List.Item.Meta
                avatar={
                  <IconWrapper style={{ backgroundColor: item.color }}>
                    {item.icon}
                  </IconWrapper>
                }
                title={<Text strong style={{ fontSize: '13px' }}>{item.title}</Text>}
                description={<Text type="secondary" style={{ fontSize: '11px', lineHeight: '1.4' }}>{item.description}</Text>}
              />
            </List.Item>
          )}
        />
      </Space>
    </StyledCard>
  );
};

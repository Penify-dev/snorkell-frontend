import React, { useState } from 'react';
import { Modal, Steps, Typography, Input, Alert, Space, Result } from 'antd';
import { 
  CopyOutlined, 
  KeyOutlined, 
  SafetyOutlined, 
  CheckCircleOutlined, 
  LoadingOutlined 
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { createApiToken } from '@app/api/apiToken.api';
import { BaseButton } from '../common/BaseButton/BaseButton';
import { useFeedback } from '@app/hooks/useFeedback';
import styled from 'styled-components';

const { Text, Paragraph, Title } = Typography;
const { Step } = Steps;

interface ApiKeyModalProps {
  visible: boolean;
  onClose: () => void;
}

const KeyBox = styled.div`
  background-color: rgba(24, 144, 255, 0.05);
  border: 1px solid rgba(24, 144, 255, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  position: relative;
`;

const KeyText = styled(Input)`
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 16px;
  letter-spacing: 1px;
  text-align: center;
`;

const CheckIcon = styled(CheckCircleOutlined)`
  color: #52c41a;
  font-size: 18px;
  margin-left: 8px;
`;

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ visible, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const { notification } = useFeedback();

  const resetState = () => {
    setCurrentStep(0);
    setApiKey(null);
    setCopied(false);
    setLoading(false);
  };

  const handleClose = () => {
    onClose();
    resetState();
  };

  const handleGenerateKey = () => {
    setLoading(true);
    
    createApiToken()
      .then((resp) => {
        setApiKey(resp.key);
        setLoading(false);
        setCurrentStep(1);
      })
      .catch(() => {
        notification.error({ message: t('apiKeys.generateError') });
        setLoading(false);
      });
  };

  const copyToClipboard = () => {
    if (apiKey) {
      navigator.clipboard.writeText(apiKey).then(
        () => {
          setCopied(true);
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
    }
  };

  const steps = [
    {
      title: t('apiKeys.generateStep'),
      content: (
        <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center', padding: '20px 0' }}>
          <KeyOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
          
          <Title level={4}>{t('apiKeys.readyToGenerate')}</Title>
          
          <Paragraph>
            {t('apiKeys.generateDescription')}
          </Paragraph>
          
          <Alert
            message={t('apiKeys.securityNote')}
            description={t('apiKeys.securityNoteDesc')}
            type="warning"
            showIcon
            style={{ textAlign: 'left', marginTop: '16px' }}
          />
          
          <BaseButton 
            type="primary" 
            size="large"
            onClick={handleGenerateKey}
            loading={loading}
            style={{ marginTop: '16px' }}
          >
            {t('apiKeys.generateButton')}
          </BaseButton>
        </Space>
      ),
    },
    {
      title: t('apiKeys.secureStep'),
      content: (
        <Space direction="vertical" size="large" style={{ width: '100%', padding: '20px 0' }}>
          <Alert
            message={t('apiKeys.importantNote')}
            description={t('apiKeys.showOnce')}
            type="warning"
            showIcon
            style={{ marginBottom: '20px' }}
          />
          
          <Title level={5}>{t('apiKeys.yourNewKey')}</Title>
          
          <KeyBox>
            <KeyText
              value={apiKey}
              readOnly
              bordered={false}
              style={{ backgroundColor: 'transparent' }}
            />
            <BaseButton
              type="primary"
              icon={copied ? <CheckIcon /> : <CopyOutlined />}
              onClick={copyToClipboard}
              style={{ 
                position: 'absolute', 
                right: '8px', 
                top: '50%', 
                transform: 'translateY(-50%)'
              }}
            >
              {copied ? t('apiKeys.copied') : t('apiKeys.copy')}
            </BaseButton>
          </KeyBox>
          
          <Paragraph type="secondary">
            {t('apiKeys.copyPrompt')}
          </Paragraph>
          
          <BaseButton 
            type="primary"
            onClick={() => setCurrentStep(2)}
            disabled={!copied}
            style={{ marginTop: '16px' }}
          >
            {t('apiKeys.nextStep')}
          </BaseButton>
        </Space>
      ),
    },
    {
      title: t('apiKeys.completeStep'),
      content: (
        <Result
          status="success"
          title={t('apiKeys.success')}
          subTitle={t('apiKeys.successDesc')}
          extra={
            <BaseButton type="primary" onClick={handleClose}>
              {t('apiKeys.done')}
            </BaseButton>
          }
        />
      ),
    },
  ];

  return (
    <Modal
      title={
        <Space>
          <SafetyOutlined />
          {t('apiKeys.modalTitle')}
        </Space>
      }
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={600}
      maskClosable={currentStep === 2}
      closable={currentStep === 2}
      destroyOnClose
    >
      <Steps 
        current={currentStep} 
        items={steps.map(item => ({ title: item.title }))}
        style={{ marginBottom: '24px' }}
      />
      
      <div className="steps-content">
        {steps[currentStep].content}
      </div>
      
      {currentStep === 0 && (
        <div style={{ marginTop: '24px', textAlign: 'right' }}>
          <BaseButton onClick={handleClose}>
            {t('common.cancel')}
          </BaseButton>
        </div>
      )}
    </Modal>
  );
};

import React, { useState } from 'react';
import { Modal, Steps, Typography, Input, Alert, Space } from 'antd';
import { 
  CopyOutlined, 
  KeyOutlined, 
  SafetyOutlined, 
  CheckCircleOutlined, 
  LoadingOutlined,
  CheckOutlined
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { createApiToken } from '@app/api/apiToken.api';
import { BaseButton } from '../common/BaseButton/BaseButton';
import { useFeedback } from '@app/hooks/useFeedback';
import styled from 'styled-components';

const { Text, Paragraph, Title } = Typography;

interface ApiKeyModalProps {
  visible: boolean;
  onClose: () => void;
}

const StepContent = styled.div`
  padding: 16px 0;
`;

const KeyBox = styled.div`
  background-color: #f5f5f5;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 8px 10px;
  position: relative;
  display: flex;
  align-items: center;
  margin: 12px 0;
`;

const KeyText = styled(Input)`
  font-family: monospace;
  font-size: 12px;
  padding: 0;
  border: none;
  background-color: transparent;
  
  .ant-input {
    font-family: monospace;
  }
`;

const SuccessContainer = styled.div`
  text-align: center;
  padding: 20px 0;
`;

const SuccessIcon = styled(CheckCircleOutlined)`
  font-size: 36px;
  color: #52c41a;
  margin-bottom: 12px;
`;

const ButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  gap: 8px;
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
      .catch((message: string) => {
        notification.error({ message: `${t('apiKeys.generateError')}: ${message}` });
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

  const renderStep1 = () => (
    <StepContent>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>          <div style={{ textAlign: 'center', marginBottom: '6px' }}>
          <KeyOutlined style={{ fontSize: '28px', color: '#1890ff' }} />
          <Title level={4} style={{ marginTop: '10px', marginBottom: '6px', fontSize: '18px' }}>
            {t('apiKeys.readyToGenerate', 'Generate New API Key')}
          </Title>
          <Paragraph style={{ maxWidth: '450px', margin: '0 auto', fontSize: '13px' }}>
            {t('apiKeys.generateDescription', 'Create an API key to access our services programmatically.')}
          </Paragraph>
        </div>
        
        <Alert
          message={t('apiKeys.securityNote', 'Security Note')}
          description={t('apiKeys.securityNoteDesc', 'Keep your API key secure. Anyone with your key has the same access as you.')}
          type="warning"
          showIcon
          style={{ marginBottom: '12px', fontSize: '12px' }}
        />
      </Space>
    </StepContent>
  );

  const renderStep2 = () => (
    <StepContent>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>          <Alert
          message={t('apiKeys.importantNote', 'Important')}
          description={t('apiKeys.showOnce', 'This API key will only be shown once. Copy it now and store it securely.')}
          type="warning"
          showIcon
          style={{ fontSize: '12px' }}
        />
        
        <div>
          <Text type="secondary">{t('apiKeys.yourNewKey', 'Your new API key:')}</Text>
          <KeyBox>
            <KeyText
              value={apiKey}
              readOnly
              onClick={() => copyToClipboard()}
            />
            <BaseButton
              size="small"
              type="primary"
              icon={copied ? <CheckOutlined /> : <CopyOutlined />}
              onClick={copyToClipboard}
              style={{ marginLeft: '6px', height: '24px', fontSize: '11px', padding: '0 8px' }}
            >
              {copied ? t('apiKeys.copied', 'Copied') : t('apiKeys.copy', 'Copy')}
            </BaseButton>
          </KeyBox>
          
          <Text type="secondary" style={{ fontSize: '11px' }}>
            {t('apiKeys.copyPrompt', 'Please copy this key now as you won\'t be able to see it again.')}
          </Text>
        </div>
      </Space>
    </StepContent>
  );

  const renderStep3 = () => (
    <SuccessContainer>
      <SuccessIcon />
      <Title level={4} style={{ marginBottom: '6px', fontSize: '18px' }}>
        {t('apiKeys.success', 'API Key Created Successfully')}
      </Title>
      <Paragraph style={{ fontSize: '13px' }}>
        {t('apiKeys.successDesc', 'Your new API key has been created and is ready to use.')}
      </Paragraph>
    </SuccessContainer>
  );

  const getFooterButtons = () => {
    switch (currentStep) {
      case 0:
        return (
          <ButtonsContainer>
            <BaseButton onClick={handleClose}>
              {t('common.cancel', 'Cancel')}
            </BaseButton>
            <BaseButton 
              type="primary"
              onClick={handleGenerateKey}
              loading={loading}
              icon={<KeyOutlined />}
            >
              {t('apiKeys.generateButton', 'Generate Key')}
            </BaseButton>
          </ButtonsContainer>
        );
      case 1:
        return (
          <ButtonsContainer>
            <BaseButton onClick={handleClose}>
              {t('common.cancel', 'Cancel')}
            </BaseButton>
            <BaseButton 
              type="primary"
              onClick={() => setCurrentStep(2)}
              disabled={!copied}
              style={{ fontSize: '12px', height: '28px' }}
            >
              {t('apiKeys.nextStep', 'I\'ve Copied My Key')}
            </BaseButton>
          </ButtonsContainer>
        );
      case 2:
        return (
          <ButtonsContainer style={{ justifyContent: 'center' }}>
            <BaseButton type="primary" onClick={handleClose} style={{ fontSize: '12px', height: '28px' }}>
              {t('apiKeys.done', 'Done')}
            </BaseButton>
          </ButtonsContainer>
        );
      default:
        return null;
    }
  };

  const steps = [
    {
      title: t('apiKeys.generateStep', 'Generate'),
      content: renderStep1()
    },
    {
      title: t('apiKeys.secureStep', 'Secure'),
      content: renderStep2()
    },
    {
      title: t('apiKeys.completeStep', 'Complete'),
      content: renderStep3()
    }
  ];

  return (
    <Modal
      title={
        <Space>
          <SafetyOutlined />
          {t('apiKeys.modalTitle', 'API Key Management')}
        </Space>
      }
      open={visible}
      onCancel={handleClose}
      footer={getFooterButtons()}
      width={520}
      maskClosable={currentStep === 2}
      closable={true}
      destroyOnClose
    >
      <Steps 
        current={currentStep} 
        items={steps.map(item => ({ title: item.title }))}
        size="small"
        style={{ marginBottom: '12px', padding: '0 8px', fontSize: '12px' }}
      />
      
      <div className="steps-content">
        {steps[currentStep].content}
      </div>
    </Modal>
  );
};

import React, { useState, useEffect } from 'react';
import { Modal, Input, Typography, Button, Alert, Space } from 'antd';
import styled from 'styled-components';
import { InfoCircleOutlined, LockOutlined } from '@ant-design/icons';
import { storeAzurePAT } from '@app/api/azure.api';
import { useFeedback } from '@app/hooks/useFeedback';
import { useParams } from 'react-router-dom';

const { Text, Title, Paragraph } = Typography;

const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 12px;
    padding: 0;
  }

  .ant-modal-header {
    padding: 24px 24px 0;
    border-bottom: none;
    border-radius: 12px 12px 0 0;
  }

  .ant-modal-body {
    padding: 16px 24px;
  }

  .ant-modal-footer {
    border-top: none;
    padding: 0 24px 24px;
  }
`;

const InfoBox = styled.div`
  background-color: #f5f8ff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  border-left: 4px solid #1890ff;
`;

const SecurityBox = styled.div`
  background-color: #f6ffed;
  border-radius: 8px;
  padding: 16px;
  margin-top: 16px;
  border-left: 4px solid #52c41a;
`;

const LinkText = styled(Text)`
  color: #1890ff;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

interface AzurePATModalProps {
  visible: boolean;
  onCancel: () => void;
  onPATSubmit: () => void;
  loading?: boolean;
}

const AzurePATModal: React.FC<AzurePATModalProps> = ({
  visible,
  onCancel,
  onPATSubmit,
  loading = false,
}) => {
  const [patToken, setPatToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { notification } = useFeedback();
  const { orgName } = useParams();
  

  
  // Reset submitting state when modal visibility changes
  useEffect(() => {
    if (!visible) {
      setSubmitting(false);
    }
  }, [visible]);

  const handlePATChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPatToken(e.target.value);
  };

  const handleSubmit = async () => {
    if (!patToken.trim()) {
      notification.error({ message: 'Please enter a valid Personal Access Token' });
      return;
    }

    setSubmitting(true);
    try {
        const response = await storeAzurePAT(orgName || '', patToken);
        if (response.isValid) {
          
            notification.success({ message: 'Azure Devops PAT verified successfully!' });
            setPatToken('');
            onPATSubmit();
        } else {
            notification.error({ message: `Invalid PAT. Please try again or check if the PAT has access to '${orgName}'.` });
        }
      
    } catch (err) {
      notification.error({ message: `Invalid PAT. Please try again or check if the PAT has access to '${orgName}'.` });
      console.error('PAT verification error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const openPATDocs = () => {
    window.open('https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate', '_blank');
  };

  const openSecurityBlog = () => {
    // Replace with your actual blog URL
    window.open('https://blogs.penify.dev/docs/how-to-secure-keys.html', '_blank');
  };

  const openRevokePatDocs = () => {
    window.open('https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/admin-revoke-user-pats', '_blank');
  };

  return (
    <StyledModal
      title={<Title level={4}>Azure DevOps Authentication</Title>}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
      maskClosable={false}
    >
      <InfoBox>
        <Space align="start">
          <InfoCircleOutlined style={{ fontSize: '18px', color: '#1890ff', marginTop: '3px' }} />
          <div>
            <Paragraph>
              To generate documentation for your AzureDevOps repository, we need a Personal Access Token (PAT). 
              This is required only once.
            </Paragraph>
            <Paragraph style={{ marginBottom: 0 }}>
              <LinkText onClick={openPATDocs}>Learn how to create an Azure DevOps PAT</LinkText>
            </Paragraph>
          </div>
        </Space>
      </InfoBox>

      <Paragraph>
        Please enter your PAT with <Text strong>read access</Text> to your repositories:
      </Paragraph>

      <Input.Password
        value={patToken}
        onChange={handlePATChange}
        placeholder="Personal Access Token"
        size="large"
        prefix={<LockOutlined />}
        style={{ marginBottom: '16px' }}
        autoComplete="off"
      />

      <SecurityBox>
        <Paragraph style={{ marginBottom: 8 }}>
          <Text strong>Your PAT is secure with us</Text>
        </Paragraph>
        <Paragraph>
          Your Personal Access Token is securely stored and encrypted. 
          We never share your credentials with any third parties.
          <br />
          <LinkText onClick={openSecurityBlog}>
            Learn more about our security practices
          </LinkText>
        </Paragraph>
        <Paragraph style={{ marginBottom: 0 }}>
          Need to revoke a PAT? <LinkText onClick={openRevokePatDocs}>Learn how to revoke a PAT</LinkText>
        </Paragraph>
      </SecurityBox>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', gap: '12px' }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button 
          type="primary"
          onClick={handleSubmit}
          loading={submitting}
          disabled={!patToken.trim()}
        >
          Submit
        </Button>
      </div>
    </StyledModal>
  );
};

export default AzurePATModal;

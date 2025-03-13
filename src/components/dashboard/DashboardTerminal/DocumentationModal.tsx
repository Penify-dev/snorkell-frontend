import React from 'react';
import { Modal, Typography, Space } from 'antd';
import {
  ExclamationCircleOutlined,
  CrownOutlined,
  RocketOutlined,
  FileOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType } from '@app/api/analytics.api';
import { getCurrencySymbol } from '@app/utils/utils';
import { Loading } from '@app/components/common/Loading/Loading';
import StyledButton from './StyledButton';

const { Text, Paragraph } = Typography;

interface DocumentationModalProps {
  visible: boolean;
  onCancel: () => void;
  onBuyPro: () => void;
  onBuyFullRepo: () => void;
  onTryFree: () => void;
  isLoading: boolean;
  repoDetails: GitAppUsageType;
  currency: string;
  proPrice: string;
  fullRepoPrice: string;
}

const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 12px;
    overflow: hidden;
  }

  .ant-modal-header {
    background: linear-gradient(45deg, #4a90e2, #5ac8fa);
    border-bottom: none;
    padding: 16px 24px;
  }

  .ant-modal-title {
    color: white;
    font-size: 20px;
    font-weight: 600;
  }

  .ant-modal-body {
    padding: 24px;
  }

  .ant-modal-close-x {
    color: white;
  }

  .ant-modal-footer {
    border-top: none;
    padding: 0 24px 24px;
  }
`;

const IconWrapper = styled.div`
  font-size: 48px;
  color: #faad14;
  margin-bottom: 24px;
  text-align: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
`;

const DocumentationModal: React.FC<DocumentationModalProps> = ({
  visible,
  onCancel,
  onBuyPro,
  onBuyFullRepo,
  onTryFree,
  isLoading,
  repoDetails,
  currency,
  proPrice,
  fullRepoPrice
}) => {
  const maxFiles = repoDetails.is_private ? 3 : 10;

  return (
    <StyledModal
      title="Pro Feature Required"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={560}
      centered
    >
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Loading />
        </div>
      ) : (
        <>
          <IconWrapper>
            <ExclamationCircleOutlined />
          </IconWrapper>

          <Paragraph>
            Your repository is on a <Text strong>Free plan</Text>. You have the following options:
          </Paragraph>

          <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
            <li>
              <Paragraph>
                Generate documentation for up to <Text strong>{maxFiles} files</Text> in your {repoDetails.is_private ? 'private' : 'public'} repository
              </Paragraph>
            </li>
            <li>
              <Paragraph>
                Buy a <Text strong>Pro subscription</Text> for unlimited access to all features
              </Paragraph>
            </li>
            <li>
              <Paragraph>
                Make a <Text strong>one-time payment</Text> to document this specific repository
              </Paragraph>
            </li>
          </ul>

          <ButtonGroup>
            <StyledButton
              type="primary"
              icon={<CrownOutlined />}
              onClick={onBuyPro}
              size="large"
            >
              Buy Pro ({getCurrencySymbol(currency)}{proPrice})
            </StyledButton>

            <StyledButton
              type="primary"
              icon={<RocketOutlined />}
              onClick={onBuyFullRepo}
              size="large"
              style={{
                background: '#4e9fe8',
                borderColor: '#137ddd'
              }}
            >
              One-Time Doc ({getCurrencySymbol(currency)}{fullRepoPrice})
            </StyledButton>

            <StyledButton
              type="default"
              icon={<FileOutlined />}
              onClick={onTryFree}
              size="large"
            >
              Try Free ({maxFiles} files)
            </StyledButton>
          </ButtonGroup>
        </>
      )}
    </StyledModal>
  );
};

export default DocumentationModal;

import React, { useState } from 'react';
import { Tabs, Card, Typography, Space, Badge, Alert, Tag, Tooltip } from 'antd';
import { 
  CodeOutlined, 
  ClusterOutlined, 
  ApiOutlined,
  InfoCircleOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import DocumentationCard from './DocumentationCard';
import { 
  getAPIDocStatus, 
  getArchDocStatus, 
  getDocStringForEntireRepositoryStatus,
  triggerAPIDoc, 
  triggerArchDoc, 
  triggerDocStringForEntireRepository 
} from '@app/api/docgen.api';
import { GitAppUsageType, PlanType } from '@app/api/analytics.api';
import { useAppSelector } from '@app/hooks/reduxHooks';

const { Title, Paragraph, Text } = Typography;
const { TabPane } = Tabs;

const StyledTabs = styled(Tabs)`
  .ant-tabs-nav::before {
    border-bottom: none;
  }
  
  .ant-tabs-nav-list {
    background: rgba(0, 0, 0, 0.02);
    border-radius: 8px 8px 0 0;
    padding: 4px;
  }
  
  .ant-tabs-tab {
    padding: 12px 20px;
    margin: 0 4px !important;
    border-radius: 8px 8px 0 0 !important;
    transition: all 0.3s;
  
    .ant-tabs-tab-btn {
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    &:hover {
      background: rgba(0, 0, 0, 0.03);
    }
  }
  
  .ant-tabs-tab-active {
    background: white;
    box-shadow: 0px -2px 8px rgba(0, 0, 0, 0.05);
    
    &:hover {
      background: white;
    }
  }
  
  .ant-tabs-content-holder {
    background: white;
    border-radius: 0 0 8px 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  
  .ant-tabs-content {
    padding: 20px;
  }
`;

const TabDescription = styled(Paragraph)`
  margin-bottom: 24px;
  padding: 12px 16px;
  background-color: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #1890ff;
`;

const DocLimitIndicator = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 12px;
  margin-left: 12px;
`;

const DocLimitText = styled(Text)`
  color: #52c41a;
  font-size: 13px;
  font-weight: 500;
  margin-left: 4px;
`;

const DocLimitIcon = styled(FileTextOutlined)`
  color: #52c41a;
  font-size: 14px;
`;

interface DocumentationToolsProps {
  repoDetails: GitAppUsageType;
}

const DocumentationTools: React.FC<DocumentationToolsProps> = ({ repoDetails }) => {
  const user = useAppSelector((state) => state.user.user);
  const [activeTab, setActiveTab] = useState('code');
  
  if (!user) return null;
  
  const shouldShowPremium = !([PlanType.PREMIUM, PlanType.PRO].includes(repoDetails.plan_type) || user.countRepoGen > 0);

  let maxFilesForFreeRepo = repoDetails.is_private ? 3 : 10;
  
  let additionalMessage = '';
  let showDocLimit = false;
  
  if (repoDetails.plan_type === PlanType.FREE) {
    if (user.countRepoGen <= 0) {
      additionalMessage = `(Max of ${maxFilesForFreeRepo} files can be documented for ${repoDetails.is_private ? "'private'" : "'public'"} repo)`;
    } else {
      showDocLimit = true;
    }
  }

  return (
    <Card
      title={<Title level={4} style={{ margin: 0 }}>Repository Documentation Tools</Title>}
      style={{ marginBottom: 24 }}
      bodyStyle={{ padding: 0 }}
    >
      <StyledTabs 
        defaultActiveKey="code" 
        onChange={setActiveTab}
        type="card"
        animated={{ inkBar: true, tabPane: true }}
      >
        <TabPane 
          tab={
            <Space>
              <CodeOutlined />
              <span>Code Docs</span>
              {shouldShowPremium && <Badge count="PRO" style={{ backgroundColor: '#722ed1' }} />}
            </Space>
          } 
          key="code"
        >
          <TabDescription>
            <InfoCircleOutlined style={{ marginRight: 8 }} />
            Generate comprehensive docstrings for functions and classes throughout your codebase to improve code readability and maintainability.
            {showDocLimit && (
              <Tooltip title="Number of times you can generate full repository documentation">
                <DocLimitIndicator>
                  <DocLimitIcon />
                  <DocLimitText>FullRepo limit: {user.countRepoGen}</DocLimitText>
                </DocLimitIndicator>
              </Tooltip>
            )}
          </TabDescription>
          
          <DocumentationCard
            title="Generate Code Documentation"
            docType="docstrings"
            docBackendFn={triggerDocStringForEntireRepository}
            docBackendFnStatus={getDocStringForEntireRepositoryStatus}
            requiresPremiumAccess={shouldShowPremium}
            repoDetails={repoDetails}
            additionalMessage={additionalMessage}
            remainingFullRepoGens={user.countRepoGen}
          />
        </TabPane>
        
        <TabPane 
          tab={
            <Space>
              <ClusterOutlined />
              <span>Architecture Docs</span>
            </Space>
          } 
          key="architecture"
        >
          <TabDescription>
            <InfoCircleOutlined style={{ marginRight: 8 }} />
            Create high-level architecture documentation that explains the structure, components, and relationships within your codebase.
          </TabDescription>
          
          <DocumentationCard
            title="Generate Architecture Documentation" 
            docType="architecture"
            docBackendFn={triggerArchDoc}
            docBackendFnStatus={getArchDocStatus}
            repoDetails={repoDetails}
          />
        </TabPane>
        
        <TabPane 
          tab={
            <Space>
              <ApiOutlined />
              <span>API Docs</span>
            </Space>
          } 
          key="api"
        >
          <TabDescription>
            <InfoCircleOutlined style={{ marginRight: 8 }} />
            Generate detailed API documentation for endpoints, request/response formats, and usage examples to help consumers of your API.
          </TabDescription>
          
          <DocumentationCard
            title="Generate API Documentation"
            docType="api"
            docBackendFn={triggerAPIDoc}
            docBackendFnStatus={getAPIDocStatus}
            repoDetails={repoDetails}
          />
        </TabPane>
      </StyledTabs>
    </Card>
  );
};

export default DocumentationTools;

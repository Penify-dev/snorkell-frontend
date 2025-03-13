import React, { useState } from 'react';
import { Tabs, Card, Typography, Space, Badge, Alert, Row, Col, Tag, Tooltip } from 'antd';
import { 
  CodeOutlined, 
  ClusterOutlined, 
  ApiOutlined,
  InfoCircleOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined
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

const EnhancedCard = styled(Card)`
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: none;
  overflow: hidden;
  
  .ant-card-head {
    background-color: #fafafa;
    border-bottom: 1px solid #f0f0f0;
    padding: 12px 24px;
  }
  
  .ant-card-body {
    padding: 0;
  }
`;

const TabDescription = styled(Paragraph)`
  margin-bottom: 20px;
  padding: 16px;
  background-color: #f6f9fe;
  border-radius: 8px;
  border-left: 4px solid #1890ff;
  
  .title {
    font-weight: 600;
    font-size: 16px;
    margin-bottom: 8px;
    color: #111;
  }
  
  .description {
    margin: 0;
    color: rgba(0, 0, 0, 0.65);
  }
`;

const StyledTag = styled(Tag)`
  margin-left: 8px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
`;

const ValueProposition = styled.div`
  padding: 16px;
  margin-top: 20px;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 8px;
`;

const ValuePoint = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 12px;
  
  .icon {
    color: #52c41a;
    margin-right: 10px;
    margin-top: 2px;
  }
  
  .content {
    flex: 1;
  }
  
  .title {
    font-weight: 500;
    margin-bottom: 2px;
  }
  
  .description {
    color: rgba(0, 0, 0, 0.65);
    font-size: 13px;
  }
`;

const BeforeAfterPanel = styled.div`
  margin: 20px 0;
`;

const CodeBlock = styled.pre`
  background: #282c34;
  color: #abb2bf;
  padding: 16px;
  border-radius: 6px;
  overflow: auto;
  margin: 0;
  font-family: Menlo, Monaco, Consolas, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  position: relative;
  
  .comment {
    color: #98c379;
  }
  
  .highlight {
    background-color: rgba(155, 107, 255, 0.2);
    padding: 2px 0;
  }
`;

const CodeBlockHeader = styled.div`
  background: #21252b;
  color: #abb2bf;
  padding: 8px 12px;
  font-family: Menlo, Monaco, Consolas, 'Courier New', monospace;
  font-size: 12px;
  border-radius: 6px 6px 0 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const GradientBadge = styled.div`
  display: inline-flex;
  align-items: center;
  background: linear-gradient(45deg, #36cfc9, #096dd9);
  color: white;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-left: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  .icon {
    margin-right: 4px;
  }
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
  
  if (repoDetails.plan_type === PlanType.FREE) {
    if (user.countRepoGen <= 0) {
      additionalMessage = `(Max of ${maxFilesForFreeRepo} files can be documented for ${repoDetails.is_private ? "private" : "public"} repo)`;
    }
  }

  const beforeCode = `function calculateMetrics(data) {
  const total = data.reduce((sum, val) => sum + val, 0);
  const avg = total / data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  
  return { total, avg, min, max };
}`;

  const afterCode = `/**
 * Calculates statistical metrics from an array of numerical data
 *
 * @param {number[]} data - Array of numerical values to analyze
 * @returns {object} Calculated metrics including:
 *   - total: Sum of all values
 *   - avg: Average (mean) value
 *   - min: Minimum value in the dataset
 *   - max: Maximum value in the dataset
 * 
 * @example
 * const stats = calculateMetrics([1, 2, 3, 4, 5]);
 * console.log(stats); // { total: 15, avg: 3, min: 1, max: 5 }
 */
function calculateMetrics(data) {
  const total = data.reduce((sum, val) => sum + val, 0);
  const avg = total / data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  
  return { total, avg, min, max };
}`;

  return (
    <EnhancedCard
      title={
        <Space>
          <Title level={4} style={{ margin: 0 }}>Repository Documentation Tools</Title>
          {user.countRepoGen > 0 && (
            <Tooltip title="Full repository documentation generations available">
              <GradientBadge>
                <FileTextOutlined className="icon" />
                {user.countRepoGen} gen{user.countRepoGen !== 1 ? 's' : ''} left
              </GradientBadge>
            </Tooltip>
          )}
        </Space>
      }
      style={{ marginBottom: 24 }}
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
          <div style={{ padding: '0 20px 24px' }}>
            <TabDescription>
              <div className="title">Generate Complete Code Documentation</div>
              <div className="description">
                Create comprehensive docstrings for functions and classes throughout your codebase.
                Makes code more readable and maintainable while following established documentation formats.
                {shouldShowPremium && (
                  <StyledTag color="purple">Pro Feature</StyledTag>
                )}
                {user.countRepoGen > 0 && (
                  <StyledTag color="green">{user.countRepoGen} full repo generation{user.countRepoGen > 1 ? 's' : ''} left</StyledTag>
                )}
              </div>
            </TabDescription>
            
            <DocumentationCard
              title="Generate Code Documentation"
              docType="docstrings"
              docBackendFn={triggerDocStringForEntireRepository}
              docBackendFnStatus={getDocStringForEntireRepositoryStatus}
              requiresPremiumAccess={shouldShowPremium}
              repoDetails={repoDetails}
              additionalMessage={additionalMessage}
            />
            
            <Row gutter={[20, 20]} style={{ marginTop: 24 }}>
              <Col xs={24} lg={12}>
                <BeforeAfterPanel>
                  <CodeBlockHeader>Before Documentation</CodeBlockHeader>
                  <CodeBlock>{beforeCode}</CodeBlock>
                </BeforeAfterPanel>
              </Col>
              <Col xs={24} lg={12}>
                <BeforeAfterPanel>
                  <CodeBlockHeader>After Documentation</CodeBlockHeader>
                  <CodeBlock className="highlight">{afterCode}</CodeBlock>
                </BeforeAfterPanel>
              </Col>
            </Row>
            
            <ValueProposition>
              <Title level={5} style={{ marginTop: 0, marginBottom: 16 }}>Why document your code?</Title>
              <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                  <ValuePoint>
                    <CheckCircleOutlined className="icon" />
                    <div className="content">
                      <div className="title">Easier Onboarding</div>
                      <div className="description">New team members can understand your code 3x faster</div>
                    </div>
                  </ValuePoint>
                </Col>
                <Col xs={24} md={8}>
                  <ValuePoint>
                    <CheckCircleOutlined className="icon" />
                    <div className="content">
                      <div className="title">Reduce Technical Debt</div>
                      <div className="description">Avoid time-consuming reverse engineering</div>
                    </div>
                  </ValuePoint>
                </Col>
                <Col xs={24} md={8}>
                  <ValuePoint>
                    <CheckCircleOutlined className="icon" />
                    <div className="content">
                      <div className="title">Improve Collaboration</div>
                      <div className="description">Clear interfaces for better team coordination</div>
                    </div>
                  </ValuePoint>
                </Col>
              </Row>
            </ValueProposition>
            
            <Alert
              message={
                <Space align="center">
                  <ClockCircleOutlined />
                  <span>Documentation typically takes 1-5 minutes depending on repository size</span>
                </Space>
              }
              type="info"
              style={{ marginTop: 16, borderRadius: 6 }}
              showIcon={false}
            />
          </div>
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
          <div style={{ padding: '0 20px 24px' }}>
            <TabDescription>
              <div className="title">Generate Architecture Documentation</div>
              <div className="description">
                Create high-level architecture documentation that explains the structure, components, and relationships within your codebase.
              </div>
            </TabDescription>
            
            <DocumentationCard
              title="Generate Architecture Documentation" 
              docType="architecture"
              docBackendFn={triggerArchDoc}
              docBackendFnStatus={getArchDocStatus}
              repoDetails={repoDetails}
            />
          </div>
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
          <div style={{ padding: '0 20px 24px' }}>
            <TabDescription>
              <div className="title">Generate API Documentation</div>
              <div className="description">
                Generate detailed API documentation for endpoints, request/response formats, and usage examples to help consumers of your API.
              </div>
            </TabDescription>
            
            <DocumentationCard
              title="Generate API Documentation"
              docType="api"
              docBackendFn={triggerAPIDoc}
              docBackendFnStatus={getAPIDocStatus}
              repoDetails={repoDetails}
            />
          </div>
        </TabPane>
      </StyledTabs>
    </EnhancedCard>
  );
};

export default DocumentationTools;

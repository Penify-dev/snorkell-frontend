import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { 
  SafetyOutlined,
  WarningOutlined,
  LockOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { Badge, Button, Card, Col, List, Row, Tag, Typography } from 'antd';

const { Text, Title, Paragraph } = Typography;

// Mock security vulnerabilities data
const vulnerabilitiesData = [
  {
    id: 1,
    title: 'CVE-2023-44487 in axios@0.21.1',
    severity: 'high',
    path: 'package.json',
    description: 'Axios before 1.6.0 allows attackers to cause a denial of service via a crafted HTTP/2 stream cancelation.',
    status: 'open'
  },
  {
    id: 2,
    title: 'SQL Injection Vulnerability',
    severity: 'critical',
    path: 'src/api/user.api.ts',
    description: 'Potential SQL injection vulnerability in user input handling.',
    status: 'open'
  },
  {
    id: 3,
    title: 'Cross-Site Scripting (XSS)',
    severity: 'medium',
    path: 'src/components/common/UserInput.tsx',
    description: 'Unvalidated user input could lead to XSS attacks.',
    status: 'fixed'
  },
  {
    id: 4,
    title: 'Authentication Bypass',
    severity: 'low',
    path: 'src/services/auth.service.ts',
    description: 'Edge case in authentication logic could allow bypassing under specific conditions.',
    status: 'open'
  }
];

// Helper function for severity colors and icons
const getSeverityProps = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'critical':
      return { color: '#ff4d4f', icon: <CloseCircleOutlined /> };
    case 'high':
      return { color: '#fa8c16', icon: <ExclamationCircleOutlined /> };
    case 'medium':
      return { color: '#faad14', icon: <WarningOutlined /> };
    case 'low':
      return { color: '#52c41a', icon: <InfoCircleOutlined /> };
    default:
      return { color: '#1890ff', icon: <InfoCircleOutlined /> };
  }
};

const SecurityPage: React.FC = () => {
  const { t } = useTranslation();
  const { orgName, repoName } = useParams();

  return (
    <>
      <PageTitle>{t('sidebar.security')}</PageTitle>
      <DashboardWrapper>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Card bordered={false}>
              <Title level={4} style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
                <SafetyOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                Security Insights: {orgName}/{repoName}
              </Title>
              <Text type="secondary">
                Comprehensive security analysis and vulnerability detection
              </Text>
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card 
              title={
                <span>
                  <SafetyOutlined style={{ marginRight: 8 }} />
                  Security Score
                </span>
              } 
              bordered={false}
            >
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div 
                  style={{ 
                    width: 120, 
                    height: 120, 
                    borderRadius: 60, 
                    background: '#f6ffed', 
                    border: '8px solid #52c41a', 
                    margin: '0 auto 20px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}
                >
                  <Title level={2} style={{ margin: 0, color: '#52c41a' }}>76%</Title>
                </div>
                <Paragraph>
                  Your repository has a <Text strong>good</Text> security score, 
                  but there are some issues that should be addressed.
                </Paragraph>
                <Button type="primary" icon={<SafetyOutlined />}>
                  View Security Report
                </Button>
              </div>
            </Card>
          </Col>
          
          <Col xs={24} lg={16}>
            <Card
              title={
                <span>
                  <WarningOutlined style={{ marginRight: 8 }} />
                  Vulnerabilities Summary
                </span>
              }
              bordered={false}
              extra={
                <Button type="text" icon={<LockOutlined />}>
                  Run Security Scan
                </Button>
              }
            >
              <Row gutter={[16, 16]}>
                <Col xs={12} sm={6}>
                  <Card bordered={false} style={{ textAlign: 'center', background: '#fff2f0' }}>
                    <Title level={2} style={{ color: '#ff4d4f', margin: 0 }}>1</Title>
                    <Text type="danger">Critical</Text>
                  </Card>
                </Col>
                <Col xs={12} sm={6}>
                  <Card bordered={false} style={{ textAlign: 'center', background: '#fff7e6' }}>
                    <Title level={2} style={{ color: '#fa8c16', margin: 0 }}>1</Title>
                    <Text type="warning">High</Text>
                  </Card>
                </Col>
                <Col xs={12} sm={6}>
                  <Card bordered={false} style={{ textAlign: 'center', background: '#fffbe6' }}>
                    <Title level={2} style={{ color: '#faad14', margin: 0 }}>1</Title>
                    <Text>Medium</Text>
                  </Card>
                </Col>
                <Col xs={12} sm={6}>
                  <Card bordered={false} style={{ textAlign: 'center', background: '#f6ffed' }}>
                    <Title level={2} style={{ color: '#52c41a', margin: 0 }}>1</Title>
                    <Text type="success">Low</Text>
                  </Card>
                </Col>
              </Row>
            </Card>
          </Col>
          
          <Col xs={24}>
            <Card
              title={
                <span>
                  <WarningOutlined style={{ marginRight: 8 }} />
                  Security Vulnerabilities
                </span>
              }
              bordered={false}
            >
              <List
                itemLayout="horizontal"
                dataSource={vulnerabilitiesData}
                renderItem={item => {
                  const severityProps = getSeverityProps(item.severity);
                  
                  return (
                    <List.Item
                      actions={[
                        <Button key="view" type="link">View Details</Button>,
                        item.status === 'open' ? 
                          <Button key="fix" type="primary" ghost>Fix Issue</Button> :
                          <Button key="fixed" type="text" icon={<CheckCircleOutlined />} disabled>Fixed</Button>
                      ]}
                    >
                      <List.Item.Meta
                        avatar={
                          <Badge 
                            count={severityProps.icon} 
                            style={{ 
                              backgroundColor: severityProps.color,
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }} 
                          />
                        }
                        title={
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <span>{item.title}</span>
                            <Tag 
                              color={severityProps.color}
                              style={{ marginLeft: 8, textTransform: 'capitalize' }}
                            >
                              {item.severity}
                            </Tag>
                            {item.status === 'fixed' && (
                              <Tag color="green" style={{ marginLeft: 8 }}>
                                Fixed
                              </Tag>
                            )}
                          </div>
                        }
                        description={
                          <div>
                            <Text type="secondary" style={{ marginRight: 16 }}>
                              <code>{item.path}</code>
                            </Text>
                            <Paragraph ellipsis={{ rows: 2 }} style={{ marginTop: 4 }}>
                              {item.description}
                            </Paragraph>
                          </div>
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            </Card>
          </Col>
        </Row>
      </DashboardWrapper>
    </>
  );
};

export default SecurityPage;

import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { 
  BookOutlined, 
  FileTextOutlined, 
  FileMarkdownOutlined, 
  ApiOutlined, 
  SyncOutlined,
  RocketOutlined
} from '@ant-design/icons';
import { Button, Card, Col, Progress, Row, Space, Tabs, Typography } from 'antd';

const { Text, Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const DocufyPage: React.FC = () => {
  const { t } = useTranslation();
  const { orgName, repoName } = useParams();

  return (
    <>
      <PageTitle>{t('sidebar.docufy')}</PageTitle>
      <DashboardWrapper>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Card bordered={false}>
              <Title level={4} style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
                <FileTextOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                Documentation Tools: {orgName}/{repoName}
              </Title>
              <Text type="secondary">
                Generate comprehensive documentation and keep it in sync with your code
              </Text>
            </Card>
          </Col>
          
          <Col xs={24}>
            <Card bordered={false}>
              <Tabs defaultActiveKey="overview" type="card">
                <TabPane 
                  tab={
                    <span>
                      <BookOutlined />
                      Overview
                    </span>
                  } 
                  key="overview"
                >
                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={16}>
                      <Card 
                        title={
                          <Space>
                            <RocketOutlined />
                            Documentation Status
                          </Space>
                        }
                        bordered={false}
                        style={{ height: '100%' }}
                      >
                        <div style={{ marginBottom: 24 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>Overall Documentation Coverage</Text>
                            <Text strong>62%</Text>
                          </div>
                          <Progress percent={62} status="active" strokeColor="#1890ff" />
                        </div>
                        
                        <div style={{ marginBottom: 24 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>API Documentation</Text>
                            <Text strong>78%</Text>
                          </div>
                          <Progress percent={78} status="active" strokeColor="#52c41a" />
                        </div>
                        
                        <div style={{ marginBottom: 24 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>README Quality</Text>
                            <Text strong>85%</Text>
                          </div>
                          <Progress percent={85} status="active" strokeColor="#722ed1" />
                        </div>
                        
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <Text>User Guides</Text>
                            <Text strong>45%</Text>
                          </div>
                          <Progress percent={45} status="active" strokeColor="#faad14" />
                        </div>
                      </Card>
                    </Col>
                    
                    <Col xs={24} md={8}>
                      <Card 
                        title={
                          <Space>
                            <SyncOutlined />
                            Documentation Actions
                          </Space>
                        }
                        bordered={false}
                        style={{ height: '100%' }}
                      >
                        <Space direction="vertical" style={{ width: '100%' }}>
                          <Button type="primary" icon={<FileTextOutlined />} block>
                            Generate Full Documentation
                          </Button>
                          <Button icon={<ApiOutlined />} block>
                            Update API Docs
                          </Button>
                          <Button icon={<FileMarkdownOutlined />} block>
                            Improve README
                          </Button>
                          <Button icon={<SyncOutlined />} block>
                            Sync Documentation
                          </Button>
                        </Space>
                      </Card>
                    </Col>
                  </Row>
                </TabPane>
                
                <TabPane
                  tab={
                    <span>
                      <ApiOutlined />
                      API Documentation
                    </span>
                  }
                  key="api"
                >
                  <Paragraph>API documentation content will appear here.</Paragraph>
                </TabPane>
                
                <TabPane
                  tab={
                    <span>
                      <FileMarkdownOutlined />
                      Markdown Docs
                    </span>
                  }
                  key="markdown"
                >
                  <Paragraph>Markdown documentation content will appear here.</Paragraph>
                </TabPane>
              </Tabs>
            </Card>
          </Col>
        </Row>
      </DashboardWrapper>
    </>
  );
};

export default DocufyPage;

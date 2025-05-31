import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { AreaChartOutlined, CodeOutlined, ForkOutlined, StarOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic, Typography } from 'antd';

const { Text, Title } = Typography;

const AnalyzePage: React.FC = () => {
  const { t } = useTranslation();
  const { orgName, repoName } = useParams();

  return (
    <>
      <PageTitle>{t('sidebar.analyze')}</PageTitle>
      <DashboardWrapper>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <Card bordered={false}>
              <Title level={4} style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
                <AreaChartOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                Repository Analysis: {orgName}/{repoName}
              </Title>
              <Text type="secondary">
                Comprehensive code metrics and performance insights for your repository
              </Text>
            </Card>
          </Col>
          
          <Col xs={24} md={8}>
            <Card bordered={false}>
              <Statistic 
                title="Code Quality Score" 
                value={87} 
                suffix="/100" 
                valueStyle={{ color: '#3f8600' }}
              />
              <Text type="secondary">Based on best practices and industry standards</Text>
            </Card>
          </Col>
          
          <Col xs={24} md={8}>
            <Card bordered={false}>
              <Statistic 
                title="Documentation Coverage" 
                value={64} 
                suffix="%" 
                valueStyle={{ color: '#faad14' }}
              />
              <Text type="secondary">Percentage of code with proper documentation</Text>
            </Card>
          </Col>
          
          <Col xs={24} md={8}>
            <Card bordered={false}>
              <Statistic 
                title="Code Complexity" 
                value="Medium" 
                valueStyle={{ color: '#1890ff' }}
                prefix={<CodeOutlined />}
              />
              <Text type="secondary">Overall complexity rating of the codebase</Text>
            </Card>
          </Col>
          
          <Col xs={24}>
            <Card 
              title="Repository Metrics" 
              bordered={false}
            >
              <Row gutter={[32, 16]}>
                <Col xs={12} md={6}>
                  <Statistic 
                    title="Contributors" 
                    value={12} 
                    prefix={<svg viewBox="64 64 896 896" data-icon="user" width="1em" height="1em" fill="currentColor" style={{ marginRight: 4 }}>
                      <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z"></path>
                    </svg>} 
                  />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic 
                    title="Files" 
                    value={432} 
                    prefix={<svg viewBox="64 64 896 896" data-icon="file" width="1em" height="1em" fill="currentColor" style={{ marginRight: 4 }}>
                      <path d="M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0042 42h216v494z"></path>
                    </svg>} 
                  />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic 
                    title="Stars" 
                    value={54} 
                    prefix={<StarOutlined />} 
                  />
                </Col>
                <Col xs={12} md={6}>
                  <Statistic 
                    title="Forks" 
                    value={18} 
                    prefix={<ForkOutlined />} 
                  />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </DashboardWrapper>
    </>
  );
};

export default AnalyzePage;

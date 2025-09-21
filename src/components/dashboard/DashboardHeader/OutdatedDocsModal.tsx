import React, { useState, useEffect } from 'react';
import { Modal, Typography, Row, Col, Card, Table, Tag, Spin, Tabs, Alert, Badge, Tooltip, Button, Space } from 'antd';
import { FunctionDetail, FunctionOutdatedStatusEnum, ComplexityCategory, ScopeCategory } from '@app/api/git.api';
import { CheckCircleOutlined, CloseCircleOutlined, WarningOutlined, FileOutlined, CodeOutlined } from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import styled from 'styled-components';
import { theme } from './RepoMetricsCards.styles';

const { Title, Paragraph, Text } = Typography;
const { TabPane } = Tabs;

interface OutdatedDocsModalProps {
  visible: boolean;
  onClose: () => void;
  functionDetails?: FunctionDetail[];
  loading: boolean;
  repoName?: string;
  orgName?: string;
}

const StyledCard = styled(Card)`
  border-radius: 8px;
  margin-bottom: 16px;
  height: 100%;
  box-shadow: ${theme.shadows.card};
`;

const ChartCard = styled(StyledCard)`
  min-height: 400px;
`;

const TableCard = styled(StyledCard)`
  .ant-table-wrapper {
    .ant-table-cell {
      font-size: 13px;
    }
  }
`;

const CodeBlock = styled.pre`
  background-color: #f5f5f5;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  max-height: 120px;
  overflow: auto;
  margin-top: 8px;
  border-left: 4px solid #1890ff;
  white-space: pre-wrap;
  word-break: break-all;
`;

const DocStringBlock = styled.pre`
  background-color: #f6ffed;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  max-height: 120px;
  overflow: auto;
  margin-top: 8px;
  border-left: 4px solid #52c41a;
  white-space: pre-wrap;
  word-break: break-all;
`;

const SuggestedDocBlock = styled.pre`
  background-color: #fff7e6;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  max-height: 120px;
  overflow: auto;
  margin-top: 8px;
  border-left: 4px solid #faad14;
  white-space: pre-wrap;
  word-break: break-all;
`;

const HoverLink = styled.div`
  display: none;
  position: absolute;
  background: #f0f0f0;
  border: 1px solid #d9d9d9;
  padding: 4px 8px;
  border-radius: 4px;
  z-index: 1000;
  margin-top: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  font-size: 12px;
  
  .link-container:hover & {
    display: block;
  }
`;

const LinkContainer = styled.div`
  position: relative;
`;

const OutdatedDocsModal: React.FC<OutdatedDocsModalProps> = ({
  visible,
  onClose,
  functionDetails,
  loading,
  repoName,
  orgName
}) => {
  const [activeTab, setActiveTab] = useState('1');
  
  // Filter for outdated and urgent docs
  const outdatedFunctions = functionDetails?.filter(
    func => func.outdatedDocstring
  ) || [];
  
  const urgentFunctions = functionDetails?.filter(
    func => func.urgentDocumentation === true
  ) || [];
  
  if (loading) {
    return (
      <Modal
        title="Outdated Documentation Analysis"
        open={visible}
        onCancel={onClose}
        footer={null}
        width={1000}
      >
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <Spin size="large" />
          <Paragraph style={{ marginTop: 16 }}>Loading documentation details...</Paragraph>
        </div>
      </Modal>
    );
  }
  
  if (!functionDetails || functionDetails.length === 0) {
    return (
      <Modal
        title="Outdated Documentation Analysis"
        open={visible}
        onCancel={onClose}
        footer={null}
        width={800}
      >
        <Alert 
          message="No Documentation Data" 
          description="There are no function details available for analysis. Please run the advanced documentation analysis first." 
          type="info" 
          showIcon 
        />
      </Modal>
    );
  }
  
  // Prepare data for charts
  
  // Outdated by language chart data
  console.log('Outdated Functions:', outdatedFunctions);
  const outdatedByLanguage = outdatedFunctions.reduce((acc, func) => {
    const lang = func.plName;
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const outdatedByLanguageOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      data: Object.keys(outdatedByLanguage)
    },
    series: [
      {
        name: 'Outdated Docs',
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '18',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: Object.entries(outdatedByLanguage).map(([name, value]) => ({
          name,
          value
        }))
      }
    ]
  };

  // Outdated by complexity chart data
  const outdatedByComplexity = outdatedFunctions.reduce((acc, func) => {
    const complexity = func.complexityCategory || ComplexityCategory.LOW;
    acc[complexity] = (acc[complexity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const outdatedByComplexityOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: ['High', 'Medium', 'Low'],
        axisTick: {
          alignWithLabel: true
        }
      }
    ],
    yAxis: [
      {
        type: 'value'
      }
    ],
    series: [
      {
        name: 'Outdated Docs',
        type: 'bar',
        barWidth: '60%',
        data: [
          { value: outdatedByComplexity[ComplexityCategory.HIGH] || 0, itemStyle: { color: '#ff4d4f' } },
          { value: outdatedByComplexity[ComplexityCategory.MEDIUM] || 0, itemStyle: { color: '#faad14' } },
          { value: outdatedByComplexity[ComplexityCategory.LOW] || 0, itemStyle: { color: '#52c41a' } }
        ]
      }
    ]
  };
  
  // Table columns for outdated functions
  const outdatedColumns = [
    {
      title: 'Function Name',
      dataIndex: 'methodName',
      key: 'methodName',
      render: (text: string, record: FunctionDetail) => (
        <LinkContainer className="link-container">
          <a 
            href={record.gitLocation} 
            target="_blank" 
            rel="noopener noreferrer"
            title="Click to open in new tab"
          >
            <Text strong>{text}</Text>
          </a>
          <br />
          <Text type="secondary">{record.fileName}</Text>
          <HoverLink>
            <a href={record.gitLocation} target="_blank" rel="noopener noreferrer">
              {record.gitLocation}
            </a>
          </HoverLink>
        </LinkContainer>
      ),
    },
    {
      title: 'Complexity',
      dataIndex: 'complexityCategory',
      key: 'complexity',
      render: (text: ComplexityCategory, record: FunctionDetail) => {
        const color = text === ComplexityCategory.HIGH ? 'red' : 
                    text === ComplexityCategory.MEDIUM ? 'orange' : 'green';
        return <><Tag color={color}>{text}</Tag> </>;
      },
      sorter: (a: FunctionDetail, b: FunctionDetail) => {
        const order = { [ComplexityCategory.HIGH]: 3, [ComplexityCategory.MEDIUM]: 2, [ComplexityCategory.LOW]: 1 };
        return (order[a.complexityCategory as ComplexityCategory] || 0) - 
               (order[b.complexityCategory as ComplexityCategory] || 0);
      }
    },
    {
      title: 'Visibility',
      dataIndex: 'scope',
      key: 'scope',
      render: (text: ScopeCategory) => {
        const color = text === ScopeCategory.PUBLIC ? 'blue' : 
                     text === ScopeCategory.PROTECTED ? 'purple' : 'default';
        return <Tag color={color}>{text}</Tag>;
      }
    },
    {
      title: 'Language',
      dataIndex: 'plName',
      key: 'language',
      render: (text: string) => <Tag>{text}</Tag>
    },
    {
      title: 'Issue',
      dataIndex: 'outdatedDocstring',
      key: 'issue',
      render: (status: FunctionDetail['outdatedDocstring'], record: FunctionDetail) => {
        if (!status) return '-';
        return (
          <Tooltip title={record.suggestedDocstring || 'No suggested docstring'}>
            <Tag icon={<WarningOutlined />} color="warning">
              {record.grammarError ? 'Grammar Error' : 'Outdated'}
            </Tag>
          </Tooltip>
        );
      }
    },
    // {
    //   title: 'CP',
    //   dataIndex: 'cyclomaticComplexity',
    //   key: 'cyclomaticComplexity',
    //   render: (status: FunctionDetail['cyclomaticComplexity'], record: FunctionDetail) => {
    //     if (!status) return '-';
    //     return (
    //       <Tooltip title={record.suggestedDocstring || 'No suggested docstring'}>
    //         <Tag icon={<WarningOutlined />} >
    //           {record.grammarError ? 'Grammar Error' : 'Outdated'}
    //         </Tag>
    //       </Tooltip>
    //     );
    //   }
    // },
    {
      title: 'Urgent',
      dataIndex: 'urgentDocumentation',
      key: 'urgent',
      render: (urgent: boolean) => (
        urgent ? <Badge status="error" text="Yes" /> : <Badge status="default" text="No" />
      )
    }
  ];

  return (
    <Modal
      title={`Documentation Issues Analysis - ${orgName}/${repoName}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={1000}
    >
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Overview" key="1">
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Alert 
                type="info" 
                message="Documentation Issues Summary" 
                description={
                  <>
                    This analysis identifies {outdatedFunctions.length} outdated documentation items and {urgentFunctions.length} urgent documentation needs. 
                    Focus on high complexity and public functions first to improve maintainability.
                  </>
                } 
                showIcon 
                style={{ marginBottom: 16 }}
              />
            </Col>
            
            <Col span={12}>
              <ChartCard title="Outdated Documentation by Language">
                <ReactECharts option={outdatedByLanguageOption} style={{ height: 320 }} />
              </ChartCard>
            </Col>
            
            <Col span={12}>
              <ChartCard title="Outdated Documentation by Complexity">
                <ReactECharts option={outdatedByComplexityOption} style={{ height: 320 }} />
              </ChartCard>
            </Col>
            
            <Col span={24}>
              <TableCard title="Top Outdated Functions">
                <Table 
                  dataSource={outdatedFunctions.slice(0, 5)} 
                  columns={outdatedColumns} 
                  rowKey="name"
                  pagination={false}
                  size="small"
                />
                {outdatedFunctions.length > 5 && (
                  <div style={{ textAlign: 'right', marginTop: 8 }}>
                    <Button type="link" onClick={() => setActiveTab('2')}>
                      View all {outdatedFunctions.length} outdated functions
                    </Button>
                  </div>
                )}
              </TableCard>
            </Col>
          </Row>
        </TabPane>
        
        <TabPane tab={`Outdated Functions (${outdatedFunctions.length})`} key="2">
          <TableCard>
            <Table 
              dataSource={outdatedFunctions} 
              columns={outdatedColumns} 
              rowKey="name"
              expandable={{
                expandedRowRender: record => (
                  <div>
                    {record.docstring && (
                      <>
                        <Text type="secondary">Current Docstring:</Text>
                        <DocStringBlock>{record.docstring}</DocStringBlock>
                      </>
                    )}
                    
                    {record.suggestedDocstring && (
                      <>
                        <Text type="secondary">Suggested Docstring:</Text>
                        <SuggestedDocBlock>{record.suggestedDocstring}</SuggestedDocBlock>
                      </>
                    )}
                    
                    <Text type="secondary">Function Code:</Text>
                    <CodeBlock>{record.content}</CodeBlock>

                  </div>
                ),
              }}
              pagination={{ pageSize: 10 }}
            />
          </TableCard>
        </TabPane>
        
        <TabPane tab={`Urgent Functions (${urgentFunctions.length})`} key="3">
          <TableCard>
            <Table 
              dataSource={urgentFunctions} 
              columns={outdatedColumns} 
              rowKey="name"
              expandable={{
                expandedRowRender: record => (
                  <div>
                    {record.docstring && (
                      <>
                        <Text type="secondary">Current Docstring:</Text>
                        <DocStringBlock>{record.docstring}</DocStringBlock>
                      </>
                    )}

                    {record.suggestedDocstring && (
                      <>
                        <Text type="secondary">Suggested Docstring:</Text>
                        <SuggestedDocBlock>{record.suggestedDocstring}</SuggestedDocBlock>
                      </>
                    )}
                    
                    
                    <Text type="secondary">Function Code:</Text>
                    <CodeBlock>{record.content}</CodeBlock>
                    
                    {/* {record.suggestedDocstring && (
                      <>
                        <Text type="secondary">Issue Explanation:</Text>
                        <Paragraph style={{ fontSize: 13 }}>
                          {record.suggestedDocstring}
                        </Paragraph>
                      </>
                    )} */}
                  </div>
                ),
              }}
              pagination={{ pageSize: 10 }}
            />
          </TableCard>
        </TabPane>
      </Tabs>
    </Modal>
  );
};

export default OutdatedDocsModal;

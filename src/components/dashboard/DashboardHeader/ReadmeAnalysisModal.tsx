import React, { useState } from 'react';
import { Modal, Typography, Row, Col, Card, Table, Tag, Alert, Progress, Statistic, Divider, Tooltip, Button, Tabs } from 'antd';
import { ReadmeAnalysis, TextStatistics } from '@app/api/git.api';
import { BookOutlined, LinkOutlined, WarningOutlined, ClockCircleOutlined, FileTextOutlined, CheckCircleOutlined, CloseCircleOutlined, BilibiliFilled, FileWordOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import ReactECharts from 'echarts-for-react';
import { theme } from './RepoMetricsCards.styles';
import MarkdownRenderer from './MarkdownRenderer';

const { Title, Paragraph, Text } = Typography;
const { TabPane } = Tabs;

interface ReadmeAnalysisModalProps {
  visible: boolean;
  onClose: () => void;
  readmeAnalysis?: ReadmeAnalysis;
  repoName?: string;
  orgName?: string;
  readmeSuggestion?: string;
}

const StyledCard = styled(Card)`
  border-radius: 8px;
  margin-bottom: 16px;
  height: 100%;
  box-shadow: ${theme.shadows.card};
`;

const StatCard = styled(StyledCard)`
  .ant-statistic-title {
    font-size: 14px;
  }
  .ant-statistic-content {
    font-size: 22px;
  }
`;

const MetricProgress = styled(Progress)`
  margin-bottom: 8px;
`;

const ReadmeAnalysisModal: React.FC<ReadmeAnalysisModalProps> = ({
  visible,
  onClose,
  readmeAnalysis,
  repoName,
  orgName,
  readmeSuggestion
}) => {
  const [activeTab, setActiveTab] = useState('1');

  if (!readmeAnalysis) {
    return (
      <Modal
        title="README Analysis"
        open={visible}
        onCancel={onClose}
        footer={null}
        width={800}
      >
        <Alert 
          message="No README Analysis Data" 
          description="There is no README analysis data available. Please run the README analysis first." 
          type="info" 
          showIcon 
        />
      </Modal>
    );
  }
  
  const qualityScore = readmeAnalysis.calculatedQualityScore;
  const textStats = readmeAnalysis.textStatistics || {};
  
  // Determine quality level based on score
  const getQualityLevel = (score: number) => {
    if (score >= 80) return { text: 'Excellent', color: '#52c41a' };
    if (score >= 70) return { text: 'Good', color: '#1890ff' };
    if (score >= 50) return { text: 'Average', color: '#faad14' };
    return { text: 'Needs Improvement', color: '#f5222d' };
  };
  
  const qualityLevel = getQualityLevel(qualityScore);
  
  // Chart options for the radar chart
  const radarChartOption = {
    tooltip: {
      trigger: 'item'
    },
    radar: {
      indicator: [
        { name: 'Readability', max: 100 },
        { name: 'Length', max: 100 },
        { name: 'Structure', max: 100 },
        { name: 'Grammar', max: 100 },
        { name: 'Links', max: 100 }
      ]
    },
    series: [
      {
        name: 'README Quality Metrics',
        type: 'radar',
        data: [
          {
            value: [
              // Convert various metrics to a 0-100 scale
              Math.min(100, ((textStats.fleschReadingEase || 0) / 100) * 100),
              Math.min(100, ((readmeAnalysis.wordCount || 0) / 1000) * 100),
              Math.min(100, ((readmeAnalysis.llmInterpretation?.score || 0))),
              Math.min(100, 100 - ((readmeAnalysis.grammarError || 0) / 10) * 100),
              Math.min(100, 100 - ((readmeAnalysis?.brokenLinks.length || 0) / 5) * 100)
            ],
            name: 'Score',
            areaStyle: {
              color: 'rgba(24, 144, 255, 0.3)'
            }
          }
        ]
      }
    ]
  };

  return (
    <Modal
      title={`README Analysis - ${orgName}/${repoName}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={1000}
    >
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Analysis" key="1">
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Alert 
                message={<>README Quality: <Text strong>{qualityLevel.text}</Text></>}
                description={
                  <div>
                    <Progress 
                      percent={qualityScore} 
                      status={qualityScore < 50 ? "exception" : undefined} 
                      strokeColor={qualityLevel.color}
                      format={() => `${qualityScore.toFixed(1)}%`}
                    />
                    <Text>
                      This score is based on readability, completeness, structure, and other factors.
                    </Text>
                  </div>
                }
                type={qualityScore >= 70 ? "success" : qualityScore >= 50 ? "warning" : "error"}
                showIcon
              />
            </Col>

            <Col xs={24} md={8}>
              <StatCard>
                <Statistic 
                  title="Word Count" 
                  value={readmeAnalysis.textStatistics?.wordCount || 0} 
                  prefix={<FileTextOutlined />}
                  suffix={`words`}
                />
                <Divider style={{ margin: '12px 0' }} />
                <Statistic 
                  title="Line Count" 
                  value={readmeAnalysis.textStatistics?.lines||0} 
                  prefix={<BookOutlined />}
                  suffix={`lines`}
                />
                <Divider style={{ margin: '12px 0' }} />
                <Statistic 
                  title="Reading Time" 
                  value={(textStats.readingTime || 0).toFixed(0)} 
                  prefix={<ClockCircleOutlined />}
                  suffix={`seconds`}
                />
              </StatCard>
            </Col>

            <Col xs={24} md={8}>
              <StatCard>
                <Statistic 
                  title="Average Sentence Length" 
                  value={Math.round(readmeAnalysis?.textStatistics?.avgSentenceLength || 0) || 0} 
                  prefix={<FileWordOutlined />}
                />
                <Divider style={{ margin: '12px 0' }} />
                <Statistic 
                  title="Broken Links" 
                  value={readmeAnalysis?.brokenLinks?.length} 
                  prefix={<LinkOutlined />}
                  valueStyle={{ color: readmeAnalysis?.brokenLinks?.length > 0 ? '#f5222d' : '#52c41a' }}
                />
                <Divider style={{ margin: '12px 0' }} />
                <Statistic 
                  title="Grammar Issues" 
                  value={readmeAnalysis.grammarError || 0} 
                  prefix={<WarningOutlined />}
                  valueStyle={{ color: readmeAnalysis.grammarError > 0 ? '#f5222d' : '#52c41a' }}
                />
              </StatCard>
            </Col>

            <Col xs={24} md={8}>
              <StatCard>
                <div>
                  <Text strong>LLM Interpretation Score: </Text>
                  <Text>{((readmeAnalysis.llmInterpretation?.score|| 0) *10).toFixed(1)}%</Text>
                  <Tooltip title="How well AI can understand your README">
                    <MetricProgress 
                      percent={(readmeAnalysis.llmInterpretation?.score || 0) *10} 
                      size="small" 
                      strokeColor={readmeAnalysis.llmInterpretation?.score || 0 >= 70 ? '#52c41a' : '#faad14'} 
                      showInfo={false}
                    />
                  </Tooltip>
                </div>
                <div>
                  <Text strong>Flesch Reading Ease: </Text>
                  <Text>{(readmeAnalysis?.textStatistics?.fleschReadingEase||0).toFixed(1)}%</Text>
                  <Tooltip title="Higher score indicates easier reading (90-100: Very Easy, 0-30: Very Difficult)">
                    <MetricProgress 
                      percent={readmeAnalysis?.textStatistics?.fleschReadingEase||0} 
                      size="small" 
                      strokeColor={(readmeAnalysis?.textStatistics?.fleschReadingEase || 0) >= 70 ? '#52c41a' : '#faad14'} 
                      showInfo={false}
                    />
                  </Tooltip>
                </div>
                <div>
                  <Text strong>Flesch-Kincaid Grade: </Text>
                  <Text>{(readmeAnalysis?.textStatistics?.fleschKincaidGrade||0).toFixed(1)}%</Text>
                  <Tooltip title="Estimated US grade level needed to understand the text">
                    <MetricProgress 
                      percent={readmeAnalysis?.textStatistics?.fleschKincaidGrade||0} 
                      size="small" 
                      strokeColor={(readmeAnalysis?.textStatistics?.fleschKincaidGrade || 0) >= 70 ? '#52c41a' : '#faad14'} 
                      showInfo={false}
                    />
                  </Tooltip>
                </div>
                <div>
                  <Text strong>SMOG Index: </Text>
                  <Text>{(readmeAnalysis?.textStatistics?.smogIndex||0).toFixed(1)}%</Text>
                  <Tooltip title="Years of education needed to understand the text">
                    <MetricProgress 
                      percent={readmeAnalysis?.textStatistics?.smogIndex||0} 
                      size="small" 
                      strokeColor={(readmeAnalysis?.textStatistics?.smogIndex || 0) >= 70 ? '#52c41a' : '#faad14'} 
                      showInfo={false}
                    />
                  </Tooltip>
                </div>
              </StatCard>
            </Col>
            <Col span={24}>
              <StyledCard title="Recommendations">
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    {qualityScore < 70 && (
                      <Alert
                        message="Improve Readability"
                        description="Consider simplifying language and shortening sentences to improve readability scores."
                        type="info"
                        showIcon
                        icon={<BookOutlined />}
                        style={{ marginBottom: 8 }}
                      />
                    )}
                    
                    {readmeAnalysis.brokenLinks > 0 && (
                      <Alert
                        message="Fix Broken Links"
                        description={`Your README contains ${readmeAnalysis.brokenLinks} broken links that should be fixed or removed.`}
                        type="warning"
                        showIcon
                        icon={<LinkOutlined />}
                        style={{ marginBottom: 8 }}
                      />
                    )}
                    
                    {readmeAnalysis.grammarError > 0 && (
                      <Alert
                        message="Fix Grammar Issues"
                        description={`There are ${readmeAnalysis.grammarError} grammar issues in your README that may affect readability.`}
                        type="warning"
                        showIcon
                        icon={<WarningOutlined />}
                        style={{ marginBottom: 8 }}
                      />
                    )}
                    
                    {readmeAnalysis.wordCount < 300 && (
                      <Alert
                        message="Add More Content"
                        description="Your README is quite short. Consider adding more details about installation, usage examples, and project features."
                        type="info"
                        showIcon
                        style={{ marginBottom: 8 }}
                      />
                    )}
                    
                    {readmeAnalysis.llmInterpretation < 70 && (
                      <Alert
                        message="Improve Clarity"
                        description="The README structure could be improved for better interpretation by both humans and AI tools."
                        type="info"
                        showIcon
                        style={{ marginBottom: 8 }}
                      />
                    )}
                    
                    {qualityScore >= 80 && (
                      <Alert
                        message="Excellent README"
                        description="Your README is well-structured and comprehensive. Keep maintaining this quality!"
                        type="success"
                        showIcon
                        icon={<CheckCircleOutlined />}
                      />
                    )}
                  </Col>
                </Row>
              </StyledCard>
            </Col>
          </Row>
        </TabPane>
        <TabPane tab="Suggested Improvements" key="2">
          {readmeSuggestion ? (
            <div>
              <Alert 
                message="README Suggestion" 
                description="Here's an improved version of your README with enhanced structure and clarity."
                type="info" 
                showIcon
                style={{ marginBottom: 16 }}
              />
              <MarkdownRenderer markdown={readmeSuggestion} />
            </div>
          ) : (
            <Alert
              message="No Suggestions Available"
              description="No README improvement suggestions are available. Try running the analysis again."
              type="warning"
              showIcon
            />
          )}
        </TabPane>
      </Tabs>
    </Modal>
  );
};

export default ReadmeAnalysisModal;

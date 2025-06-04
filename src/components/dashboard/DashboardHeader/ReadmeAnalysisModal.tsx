import React, { useState } from 'react';
import { Modal, Typography, Row, Col, Card, Alert, Progress, Tabs, Tooltip, Badge } from 'antd';
import { ReadmeAnalysis } from '@app/api/git.api';
import { LinkOutlined, WarningOutlined, ClockCircleOutlined, FileTextOutlined, CheckCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';
import styled from 'styled-components';

const { Text } = Typography;
const { TabPane } = Tabs;

interface ReadmeAnalysisModalProps {
  visible: boolean;
  onClose: () => void;
  readmeAnalysis?: ReadmeAnalysis;
  repoName?: string;
  orgName?: string;
  readmeSuggestion?: string;
}

// Enterprise-grade styled components
const EnterpriseModal = styled(Modal)`
  
  .ant-modal-content {
    padding: 10px 12px;
    border-radius: 12px;
    box-shadow: 0 20px 64px rgba(0, 0, 0, 0.15), 0 8px 32px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.8);
  }
  
  .ant-modal-header {
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    border-bottom: 1px solid #e2e8f0;
    padding: 12px 16px;
    
    .ant-modal-title {
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
      letter-spacing: -0.01em;
      line-height: 1.3;
    }
  }
  
  .ant-modal-body {
    background: #ffffff;
  }
  
  .ant-modal-close {
    top: 10px;
    right: 20px;
    
    .ant-modal-close-x {
      width: 46px;
      height: 46px;
      line-height: 46px;
      font-size: 16px;
      color: #64748b;
      transition: all 0.2s ease;
      border-radius: 8px;
      
      &:hover {
        color: #1e293b;
        background: rgba(0, 0, 0, 0.04);
      }
    }
  }
`;

const StyledCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 12px;
  height: 100%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #ffffff;
  
  .ant-card-head {
    border-bottom: 1px solid #f1f5f9;
    background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
    border-radius: 12px 12px 0 0;
    padding: 10px 16px;
    min-height: 40px;
    
    .ant-card-head-title {
      font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      font-size: 14px;
      font-weight: 600;
      color: #1e293b;
      letter-spacing: -0.01em;
      padding: 0;
    }
  }
  
  .ant-card-body {
    padding: 12px;
  }
`;

const MetricRow = styled.div`
  display: flex;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #f1f5f9;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  &:first-child {
    padding-top: 0;
  }
`;

const MetricLabel = styled.div`
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  flex: 1;
  display: flex;
  align-items: center;
`;

const MetricValue = styled.div`
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  text-align: right;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const MetricGrid = styled(Row)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 8px;
  padding: 0 2px;
`;

const MetricGridItem = styled.div`
  padding: 8px;
  border-radius: 8px;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .metric-label {
    font-size: 12px;
    color: #64748b;
    margin-bottom: 4px;
    text-align: center;
  }
  
  .metric-value {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

const QualityAlert = styled(Alert)`
  border-radius: 8px;
  border: none;
  margin-bottom: 8px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .ant-alert-message {
    font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-weight: 600;
    font-size: 15px;
  }
  
  .ant-alert-description {
    font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    margin-top: 6px;
  }
`;

const TabsContainer = styled(Tabs)`
  .ant-tabs-nav {
    margin-bottom: 12px;
  }
  
  .ant-tabs-tab {
    font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-weight: 500;
    font-size: 14px;
    padding: 6px 12px;
  }
  
  .ant-tabs-tab-active .ant-tabs-tab-btn {
    color: #3b82f6 !important;
    font-weight: 600;
  }
`;

const ScoreBadge = styled(Badge)`
  .ant-badge-count {
    background-color: ${props => props.color || '#3b82f6'};
    font-size: 13px;
    font-weight: 600;
    height: 22px;
    line-height: 22px;
    padding: 0 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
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

  // Get color for score values
  const getScoreColor = (score: number, threshold1: number, threshold2: number, inverse = false) => {
    if (!inverse) {
      if (score >= threshold1) return '#52c41a';
      if (score >= threshold2) return '#faad14';
      return '#f5222d';
    } else {
      if (score <= threshold2) return '#52c41a';
      if (score <= threshold1) return '#faad14';
      return '#f5222d';
    }
  };
  
  const qualityLevel = getQualityLevel(qualityScore);

  return (
    <EnterpriseModal
      title={`README Analysis - ${orgName}/${repoName}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={840}
    >
      <TabsContainer activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Analysis" key="1">
          {/* Quality Score Header */}
          <Row gutter={[8, 8]} align="middle">
            <Col span={18}>
              <QualityAlert 
                message={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>README Quality: <Text strong>{qualityLevel.text}</Text></span>
                    <ScoreBadge count={`${qualityScore.toFixed(1)}%`} color={qualityLevel.color} />
                  </div>
                }
                description={
                  <Progress 
                    percent={qualityScore} 
                    status={qualityScore < 50 ? "exception" : undefined} 
                    strokeColor={qualityLevel.color}
                    showInfo={false}
                    style={{ marginTop: 4 }}
                  />
                }
                type={qualityScore >= 70 ? "success" : qualityScore >= 50 ? "warning" : "error"}
                showIcon
              />
            </Col>
            <Col span={6}>
              <div style={{ 
                padding: '8px 12px', 
                background: '#f8fafc', 
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
                justifyContent: 'center',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '2px' }}>LLM Score</div>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold', 
                  color: getScoreColor((readmeAnalysis.llmInterpretation?.score || 0) * 10, 70, 50)
                }}>
                  {((readmeAnalysis.llmInterpretation?.score || 0) * 10).toFixed(1)}/10
                </div>
              </div>
            </Col>
          </Row>

          {/* Dashboard Layout */}
          <Row gutter={[12, 0]} style={{ marginTop: 8 }}>
            {/* Left Column */}
            <Col xs={24} md={12}>
              {/* Key Metrics */}
              <StyledCard title="Document Metrics" bodyStyle={{ padding: '8px' }}>
                <MetricGrid>
                  <MetricGridItem>
                    <div className="metric-label">Word Count</div>
                    <div className="metric-value">
                      <FileTextOutlined style={{ fontSize: '12px' }} />
                      {readmeAnalysis.textStatistics?.wordCount || 0}
                    </div>
                  </MetricGridItem>
                  
                  <MetricGridItem>
                    <div className="metric-label">Lines</div>
                    <div className="metric-value">
                      {textStats.lines || 0}
                    </div>
                  </MetricGridItem>
                  
                  <MetricGridItem>
                    <div className="metric-label">Reading Time</div>
                    <div className="metric-value">
                      <ClockCircleOutlined style={{ fontSize: '12px' }} />
                      {Math.round(textStats.readingTime || 0)}s
                    </div>
                  </MetricGridItem>
                  
                  <MetricGridItem>
                    <div className="metric-label">Flesch Reading Ease</div>
                    <div className="metric-value" style={{ 
                      color: getScoreColor(textStats.fleschReadingEase || 0, 70, 50)
                    }}>
                      {Math.round(textStats.fleschReadingEase || 0)}
                    </div>
                  </MetricGridItem>
                  
                  <MetricGridItem>
                    <div className="metric-label">Flesch Grade Level</div>
                    <div className="metric-value" style={{ 
                      color: getScoreColor(textStats.fleschKincaidGrade || 0, 12, 8, true)
                    }}>
                      {Math.round(textStats.fleschKincaidGrade || 0)}
                    </div>
                  </MetricGridItem>
                  
                  <MetricGridItem>
                    <div className="metric-label">Issues</div>
                    <div className="metric-value" style={{ 
                      color: (readmeAnalysis.brokenLinks.length > 0 || readmeAnalysis.grammarError > 0) 
                        ? '#f5222d' 
                        : '#52c41a'
                    }}>
                      {readmeAnalysis.brokenLinks.length + readmeAnalysis.grammarError}
                    </div>
                  </MetricGridItem>
                </MetricGrid>
              </StyledCard>
              
          
              
              {/* Content Issues */}
              {(readmeAnalysis.brokenLinks.length > 0 || readmeAnalysis.grammarError > 0) && (
                <StyledCard 
                  title="Content Issues"
                  bodyStyle={{ padding: '8px' }}
                >
                  <div style={{ padding: '0 2px' }}>
                    {readmeAnalysis.brokenLinks.length > 0 && (
                      <MetricRow>
                        <MetricLabel>
                          <LinkOutlined style={{ marginRight: 5, color: '#f5222d' }} />
                          Broken Links
                        </MetricLabel>
                        <MetricValue style={{ color: '#f5222d' }}>
                          {readmeAnalysis.brokenLinks.length}
                        </MetricValue>
                      </MetricRow>
                    )}
                    
                    {readmeAnalysis.grammarError > 0 && (
                      <MetricRow>
                        <MetricLabel>
                          <WarningOutlined style={{ marginRight: 5, color: '#f5222d' }} />
                          Grammar Issues
                        </MetricLabel>
                        <MetricValue style={{ color: '#f5222d' }}>
                          {readmeAnalysis.grammarError}
                        </MetricValue>
                      </MetricRow>
                    )}
                  </div>
                </StyledCard>
              )}
            </Col>
            
            {/* Right Column */}
            <Col xs={24} md={12}>
              <StyledCard 
                title={
                  <span>
                    AI Assessment
                    <Tooltip title="AI-powered suggestions to improve your README quality">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#94a3b8', cursor: 'help' }} />
                    </Tooltip>
                  </span>
                }
                style={{ height: '100%' }}
              >
                {qualityScore >= 80 ? (
                  <QualityAlert
                    message="Excellent README! 🎉"
                    description="Your README is well-structured and comprehensive. Keep maintaining this quality!"
                    type="success"
                    showIcon
                    icon={<CheckCircleOutlined />}
                  />
                ) : (
                  <div>
                    {readmeAnalysis.brokenLinks.length > 0 && (
                      <QualityAlert
                        message="Fix Broken Links"
                        description={`${readmeAnalysis.brokenLinks.length} broken link${readmeAnalysis.brokenLinks.length > 1 ? 's' : ''} found. Update or remove them to improve reliability.`}
                        type="warning"
                        showIcon
                        icon={<LinkOutlined />}
                      />
                    )}
                    
                    {readmeAnalysis.grammarError > 0 && (
                      <QualityAlert
                        message="Grammar Issues"
                        description={`${readmeAnalysis.grammarError} grammar issue${readmeAnalysis.grammarError > 1 ? 's' : ''} detected. Consider proofreading for better readability.`}
                        type="warning"
                        showIcon
                        icon={<WarningOutlined />}
                      />
                    )}
                    
                    {(readmeAnalysis.llmInterpretation?.score || 0) < 5 && (
                      <QualityAlert
                        message="Improve Content Quality"
                        description="Your README does not meet the minimum quality standards."
                        type="info"
                        showIcon
                      />
                    )}
                    
                    {(readmeAnalysis.textStatistics?.wordCount || 0) < 300 && (
                      <QualityAlert
                        message="Add More Content"
                        description="Your README could benefit from more details about installation, usage, and features."
                        type="info"
                        showIcon
                      />
                    )}
                    
                    {(readmeAnalysis.llmInterpretation?.score || 0) < 7 && (
                      <QualityAlert
                        message="Improve Structure"
                        description="Add better headings and organization to make your README clearer for humans and AI tools."
                        type="info"
                        showIcon
                      />
                    )}
                  </div>
                )}

                {/* LLM Interpretation Section */}
                {readmeAnalysis.llmInterpretation && (
                  <div style={{ marginTop: 12 }}>
                  
                    
                    {readmeAnalysis.llmInterpretation.overallEvaluation.length > 0 && (
                      <div style={{ marginBottom: 8 }}>
                        <ul style={{ fontSize: 13, margin: 0, paddingLeft: 16 }}>
                          {readmeAnalysis.llmInterpretation.overallEvaluation.map((strength, i) => (
                            <li key={i} style={{ marginBottom: 2 }}>{strength}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </StyledCard>
            </Col>
          </Row>
        </TabPane>
        
        <TabPane tab="Suggestions" key="2">
          {readmeAnalysis.llmInterpretation ? (
            <div>
              <QualityAlert 
                message="README Improvement Suggestions" 
                description=""
                type="info" 
                showIcon
                style={{ marginBottom: 12 }}
              />
              
              {readmeAnalysis.llmInterpretation.overall_evaluation && (
                <StyledCard 
                  title="Overall Evaluation"
                  bodyStyle={{ padding: '12px' }}
                  style={{ marginBottom: '16px' }}
                >
                  <div style={{ 
                    fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: '14px',
                    lineHeight: '1.5',
                    color: '#334155'
                  }}>
                    {readmeAnalysis.llmInterpretation.overall_evaluation}
                  </div>
                </StyledCard>
              )}
              
              <Row gutter={[16, 16]}>
                {readmeAnalysis.llmInterpretation.strengths && readmeAnalysis.llmInterpretation.strengths.length > 0 && (
                  <Col xs={24} md={12}>
                    <StyledCard 
                      title={
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#16a34a' }}>
                          <CheckCircleOutlined />
                          Strengths
                        </span>
                      }
                      bodyStyle={{ padding: '12px' }}
                      style={{ height: '100%', borderTop: '3px solid #16a34a' }}
                    >
                      <ul style={{ 
                        padding: '0 0 0 16px',
                        margin: '0',
                        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
                      }}>
                        {Array.isArray(readmeAnalysis.llmInterpretation.strengths) ? 
                          readmeAnalysis.llmInterpretation.strengths.map((strength, i) => (
                            <li key={i} style={{ 
                              marginBottom: '8px',
                              fontSize: '14px',
                              lineHeight: '1.5',
                              color: '#334155'
                            }}>
                              {strength}
                            </li>
                          )) : 
                          <li style={{ 
                            marginBottom: '8px',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            color: '#334155'
                          }}>
                            {readmeAnalysis.llmInterpretation.strengths}
                          </li>
                        }
                      </ul>
                    </StyledCard>
                  </Col>
                )}
                
                {readmeAnalysis.llmInterpretation.weaknesses && readmeAnalysis.llmInterpretation.weaknesses.length > 0 && (
                  <Col xs={24} md={12}>
                    <StyledCard 
                      title={
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#dc2626' }}>
                          <WarningOutlined />
                          Areas to Improve
                        </span>
                      }
                      bodyStyle={{ padding: '12px' }}
                      style={{ height: '100%', borderTop: '3px solid #dc2626' }}
                    >
                      <ul style={{ 
                        padding: '0 0 0 16px',
                        margin: '0',
                        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
                      }}>
                        {Array.isArray(readmeAnalysis.llmInterpretation.weaknesses) ?
                          readmeAnalysis.llmInterpretation.weaknesses.map((weakness, i) => (
                            <li key={i} style={{ 
                              marginBottom: '8px',
                              fontSize: '14px',
                              lineHeight: '1.5',
                              color: '#334155'
                            }}>
                              {weakness}
                            </li>
                          )) : 
                          <li style={{ 
                            marginBottom: '8px',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            color: '#334155'
                          }}>
                            {readmeAnalysis.llmInterpretation.weaknesses}
                          </li>
                        }
                      </ul>
                    </StyledCard>
                  </Col>
                )}
              </Row>
              
              {readmeAnalysis.llmInterpretation.recommendations && (
                <StyledCard 
                  title={
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0369a1' }}>
                      <InfoCircleOutlined />
                      Detailed Recommendations
                    </span>
                  }
                  bodyStyle={{ padding: '16px' }}
                  style={{ marginTop: '16px', borderTop: '3px solid #0369a1' }}
                >
                  <div style={{ 
                    padding: '0',
                    margin: '0',
                    fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
                  }}>
                    {Array.isArray(readmeAnalysis.llmInterpretation.recommendations) ? (
                      <ul style={{ 
                        padding: '0 0 0 16px',
                        margin: '0'
                      }}>
                        {readmeAnalysis.llmInterpretation.recommendations.map((recommendation, i) => (
                          <li key={i} style={{ 
                            marginBottom: '12px',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            color: '#334155'
                          }}>
                            {recommendation}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div style={{ 
                        fontSize: '14px',
                        lineHeight: '1.5',
                        color: '#334155'
                      }}>
                        {readmeAnalysis.llmInterpretation.recommendations}
                      </div>
                    )}
                  </div>
                </StyledCard>
              )}
            </div>
          ) : (
            <QualityAlert
              message="No Suggestions Available"
              description="Run the analysis to get AI-powered improvement suggestions for your README."
              type="warning"
              showIcon
            />
          )}
        </TabPane>
      </TabsContainer>
    </EnterpriseModal>
  );
};

export default ReadmeAnalysisModal;

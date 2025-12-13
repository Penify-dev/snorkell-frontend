import React from 'react';
import { Layout, Row, Col, Typography, Tag, Button, Statistic, Tooltip, Space, Avatar } from 'antd';
import { 
  GithubOutlined, 
  StarOutlined, 
  ForkOutlined, 
  EyeOutlined, 
  FileOutlined,
  BranchesOutlined,
  LinkOutlined,
  CloudDownloadOutlined,
  RocketOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { GitAppUsageType, PlanType } from '@app/api/git.api';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useTranslation } from 'react-i18next';
import { decodeGitOrgName } from '@app/utils/gitNameEncoding';

const { Header } = Layout;
const { Title, Text } = Typography;

const StyledHeader = styled(Header)`
  background: white;
  padding: 20px 24px;
  height: auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 24px;
`;

const RepoTitle = styled(Title)`
  margin-bottom: 8px !important;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
`;

const RepoIcon = styled(Avatar)`
  background-color: #1890ff;
  margin-right: 16px;
`;

const StatisticWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 16px;
  
  .ant-statistic {
    margin-right: 24px;
  }
  
  .ant-statistic-title {
    font-size: 12px;
  }
`;

const StyledTag = styled(Tag)`
  margin-left: 12px;
  vertical-align: middle;
  font-weight: 500;
`;

const PremiumTag = styled(Tag)`
  margin-left: 12px;
  background: linear-gradient(45deg, #722ed1, #1890ff);
  border: none;
  color: white;
  font-weight: 500;
`;

const ProTag = styled(Tag)`
  margin-left: 12px;
  background: linear-gradient(45deg, #52c41a, #13c2c2);
  border: none;
  color: white;
  font-weight: 500;
`;

const ActionButton = styled(Button)`
  margin-left: 8px;
`;

interface RepoHeaderProps {
  orgName: string;
  repoName: string;
  repoDetails: GitAppUsageType | null;
}

export const RepoHeader: React.FC<RepoHeaderProps> = ({ 
  orgName, 
  repoName, 
  repoDetails 
}) => {
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user.user);
  
  // Determine plan display information
  let PlanTag = StyledTag;
  let planName = 'Free';
  let planColor = 'default';
  
  if (repoDetails?.planType === PlanType.PRO) {
    PlanTag = ProTag;
    planName = 'Pro';
    planColor = 'success';
  } else if (repoDetails?.planType === PlanType.PREMIUM) {
    PlanTag = PremiumTag;
    planName = 'Premium';
    planColor = 'purple';
  }
  
  const hasFullRepoLimit = user?.countRepoGen && user.countRepoGen > 0;
  
  return (
    <StyledHeader>
      <Row gutter={[24, 16]} align="middle">
        <Col xs={24} md={16}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <RepoIcon size={48} icon={<GithubOutlined />} />
            
            <div>
              <RepoTitle level={3}>
                {decodeGitOrgName(orgName)}/{repoName}
                <PlanTag>{planName}</PlanTag>
                {repoDetails?.isPrivate ? (
                  <StyledTag>Private</StyledTag>
                ) : (
                  <StyledTag color="green">Public</StyledTag>
                )}
                {hasFullRepoLimit && (
                  <PremiumTag icon={<RocketOutlined />}>
                    {user.countRepoGen} FullRepo Doc{user.countRepoGen !== 1 ? 's' : ''}
                  </PremiumTag>
                )}
              </RepoTitle>
              
              <Text type="secondary">
                {t('dashboard.repoAnalysis')}
              </Text>
            </div>
          </div>
          
          <StatisticWrapper>
            {repoDetails?.star_count !== undefined && (
              <Tooltip title="Stars">
                <Statistic 
                  value={repoDetails.star_count} 
                  prefix={<StarOutlined />} 
                  valueStyle={{ fontSize: 16 }}
                  title="Stars"
                />
              </Tooltip>
            )}
            
            {repoDetails?.fork_count !== undefined && (
              <Tooltip title="Forks">
                <Statistic 
                  value={repoDetails.fork_count} 
                  prefix={<ForkOutlined />} 
                  valueStyle={{ fontSize: 16 }}
                  title="Forks"
                />
              </Tooltip>
            )}
            
            {repoDetails?.file_count !== undefined && (
              <Tooltip title="Files">
                <Statistic 
                  value={repoDetails.file_count} 
                  prefix={<FileOutlined />} 
                  valueStyle={{ fontSize: 16 }}
                  title="Files"
                />
              </Tooltip>
            )}
            
            <Tooltip title="Documentation Coverage">
              <Statistic 
                value="45%" 
                prefix={<EyeOutlined />} 
                valueStyle={{ fontSize: 16 }}
                title="Doc Coverage"
              />
            </Tooltip>
            
            <Tooltip title="Branches">
              <Statistic 
                value={repoDetails?.default_branch || 'main'} 
                prefix={<BranchesOutlined />} 
                valueStyle={{ fontSize: 16 }}
                title="Branch"
              />
            </Tooltip>
          </StatisticWrapper>
        </Col>
        
        <Col xs={24} md={8} style={{ textAlign: 'right' }}>
          <Space direction="vertical" style={{ width: '100%' }} align="end">
            <Space wrap>
                <ActionButton 
                  type="default"
                  icon={<GithubOutlined />}
                  href={`https://github.com/${decodeGitOrgName(orgName)}/${repoName}`}
                  target="_blank"
                >
                  View on GitHub
                </ActionButton>
              
              {repoDetails?.gitAppMetaData?.siteUrl && (
                <ActionButton 
                  type="primary"
                  icon={<LinkOutlined />}
                  href={repoDetails.gitAppMetaData.siteUrl}
                  target="_blank"
                >
                  View Docs Site
                </ActionButton>
              )}
            </Space>
            
            <Button 
              type="link" 
              icon={<CloudDownloadOutlined />}
              style={{ marginTop: 8 }}
            >
              Export Analysis Report
            </Button>
          </Space>
        </Col>
      </Row>
    </StyledHeader>
  );
};

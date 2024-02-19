import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from '../dashboard-panel/listRepository.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GithubIcon } from '@app/components/header/components/GithubButton/GitHubButton';
import { EyeOutlined } from '@ant-design/icons';
import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';

export const DashboardReposList: React.FC = () => {
  const navigate = useNavigate();
  const { orgName } = useParams();

  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      const responseData = await getGitAppUsage(orgName || '');
      setRepoList(responseData);
      setIsLoading(false);
    };

    fetchData();
  }, [orgName]);

  const handleViewUsage = (repoDetails: GitAppUsageType) => {
    navigate(
      `/documentation-generator-dashboard/github/${orgName}/${repoDetails.repo_name}?id=${repoDetails.installation_id}`,
    );
  };

  return (
    <OuterBaseCard title={orgName} loading={isLoading}>
      <BaseRow gutter={[16, 16]}>
        {repoList.map((repo) => (
          <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.repo_name}>
            <InnerBaseCard type="inner" bordered={true} onClick={() => handleViewUsage(repo)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GithubIcon />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {repo.repo_name}
                </span>
              </div>
              <TransparentCard>
                <EyeOutlined style={{ fontSize: '28px', color: '#fff' }} />
              </TransparentCard>
            </InnerBaseCard>
          </BaseCol>
        ))}
      </BaseRow>
    </OuterBaseCard>
  );
};

import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';
import { GithubIcon } from '@app/components/header/components/GithubButton/GitHubButton';
import { useEffect, useMemo, useState } from 'react';
import { DashboardInfo01 } from '../dashboard-about/dashboard-info-01';
import { useNavigate } from 'react-router-dom';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './listRepository.styles';
import { EyeOutlined } from '@ant-design/icons';

type GroupedReposType = {
  [key: string]: GitAppUsageType[];
};

export const ListRepositories: React.FC = () => {
  const navigate = useNavigate();

  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      const responseData = await getGitAppUsage();
      setRepoList(responseData);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const groupByOrg = useMemo(() => {
    const group: GroupedReposType = {};

    for (const repo of repoList) {
      const { organization_name } = repo;

      if (!group[organization_name]) {
        group[organization_name] = [];
      }

      group[organization_name].push(repo);
    }

    return group;
  }, [repoList]);

  const handleViewUsage = (repoDetails: GitAppUsageType) => {
    navigate(
      `/documentation-generator-dashboard/github/${repoDetails.organization_name}/${repoDetails.repo_name}?id=${repoDetails.installation_id}`,
    );
  };

  if (!isLoading && repoList.length === 0) {
    return <DashboardInfo01 />;
  }

  return (
    <>
      {Object.entries(groupByOrg)
        .sort(([orgName01], [orgName02]) => orgName01.localeCompare(orgName02)) // Sorting organizations alphabetically
        .map(([organization, repos]) => (
          <div key={organization}>
            <OuterBaseCard title={organization}>
              <BaseRow gutter={[16, 16]}>
                {repos.map((repo) => (
                  <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.id}>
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
          </div>
        ))}
      <></>
    </>
  );
};

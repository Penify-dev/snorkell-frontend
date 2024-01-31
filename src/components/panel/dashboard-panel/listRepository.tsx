import { getGitAppUsage } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { GithubIcon } from '@app/components/header/components/GithubButton/GitHubButton';
import { useEffect, useState } from 'react';
import { DashboardInfo01 } from '../dashboard-about/dashboard-info-01';
import { useNavigate } from 'react-router-dom';

export const ListRepositories: React.FC = () => {
  const navigate = useNavigate();

  const [repoList, setRepoList] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      const responseData = await getGitAppUsage();
      const extractedRepoName = responseData.map((repo) => repo.repo_name);
      setRepoList(extractedRepoName);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  const handleViewUsage = (repoName: string) => {
    navigate(`/documentation-generator-dashboard/github/${repoName}`);
  };

  if (!isLoading && repoList.length === 0) {
    return <DashboardInfo01 />;
  }

  return (
    <BaseCard padding="0 0 1.875rem" title="List of repositories" loading={isLoading}>
      <BaseList
        itemLayout="horizontal"
        dataSource={repoList}
        renderItem={(item) => (
          <BaseList.Item
            actions={[
              <BaseButton key="usage" type="primary" onClick={() => handleViewUsage(item)}>
                Check Usage
              </BaseButton>,
            ]}
            style={{ border: 'none' }}
          >
            <BaseList.Item.Meta avatar={<GithubIcon />} title={item} />
          </BaseList.Item>
        )}
      />
    </BaseCard>
  );
};

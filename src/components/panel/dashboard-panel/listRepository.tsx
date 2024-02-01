import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { GithubIcon } from '@app/components/header/components/GithubButton/GitHubButton';
import { useEffect, useState } from 'react';
import { DashboardInfo01 } from '../dashboard-about/dashboard-info-01';
import { useNavigate } from 'react-router-dom';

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

  const handleViewUsage = (repoDetails: GitAppUsageType) => {
    navigate(
      `/documentation-generator-dashboard/github/${repoDetails.organization_name}/${repoDetails.repo_name}?id=${repoDetails.installation_id}`,
    );
  };

  if (!isLoading && repoList.length === 0) {
    return <DashboardInfo01 />;
  }

  return (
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
          <BaseList.Item.Meta avatar={<GithubIcon />} title={`${item.organization_name}/${item.repo_name}`} />
        </BaseList.Item>
      )}
    />
  );
};

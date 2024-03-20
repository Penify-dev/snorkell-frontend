import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FlexCol, FlexRow, OuterBaseCard } from '../dashboard-panel/ListRepo/listRepository.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';
import VendorDropdown from '../dashboard-panel/VendorDropdown/VendorDropdown';
import RepositoryCard from '../dashboard-panel/RepoCard/ReposCard';
import { SearchRepo } from '@app/components/layouts/main/SearchContent/SearchRepos/SearchRepos';

export const DashboardReposList: React.FC = () => {
  const navigate = useNavigate();
  const { orgName } = useParams();

  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendors, setVendors] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await getGitAppUsage(orgName || '');
        setRepoList(responseData);

        const uniqueVendors = Array.from(new Set(responseData.map((item) => item.vendor)));
        setVendors(['All', ...uniqueVendors]);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [orgName]);

  const filteredRepoList = useMemo(() => {
    if (selectedVendor === 'all') {
      return repoList;
    }

    return repoList.filter((repo) => repo.vendor.toLowerCase().includes(selectedVendor));
  }, [repoList, selectedVendor]);

  const handleViewUsage = (repoDetails: GitAppUsageType) => {
    navigate(
      `/documentation-generator-dashboard/${orgName}/${repoDetails.repo_name}?id=${repoDetails.installation_id}${
        repoDetails.plan_type === 'PREMIUM' ? '&premium' : ''
      }`,
    );
  };

  // if (isLoading) return <BaseSpin size="large" />;

  return (
    <>
      <FlexRow>
        <FlexCol>
          <SearchRepo repoList={repoList} />
        </FlexCol>
        <FlexCol>
          <VendorDropdown setSelectedVendor={setSelectedVendor} vendors={vendors} />
        </FlexCol>
      </FlexRow>

      <OuterBaseCard title={orgName} loading={isLoading} style={{ marginTop: '1rem' }}>
        <BaseRow gutter={[16, 16]}>
          {filteredRepoList.map((repo) => (
            <RepositoryCard key={repo.id} repo={repo} handleViewUsage={handleViewUsage} />
          ))}
        </BaseRow>
      </OuterBaseCard>
    </>
  );
};

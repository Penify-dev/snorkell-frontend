import { GitAppUsageType, getGitAppUsage } from '@app/api/anayltics.api';
import { useEffect, useMemo, useState } from 'react';
import { DashboardInfo01 } from '../../dashboard-about/dashboard-info-01';
import { useNavigate } from 'react-router-dom';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { FlexCol, FlexRow, OuterBaseCard } from './listRepository.styles';
import VendorDropdown from '../VendorDropdown/VendorDropdown';
import RepositoryCard from '../RepoCard/ReposCard';
import { SearchRepo } from '@app/components/layouts/main/SearchContent/SearchRepos/SearchRepos';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';

type GroupedReposType = {
  [key: string]: GitAppUsageType[];
};

export const ListRepositories: React.FC = () => {
  const navigate = useNavigate();

  const [repoList, setRepoList] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendors, setVendors] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseData = await getGitAppUsage();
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
  }, []);

  const filteredRepoList = useMemo(() => {
    if (selectedVendor === 'all') {
      return repoList;
    }

    return repoList.filter((repo) => repo.vendor.toLowerCase().includes(selectedVendor));
  }, [repoList, selectedVendor]);

  const groupByOrg = useMemo(() => {
    const group: GroupedReposType = {};

    filteredRepoList.forEach((repo) => {
      const { organization_name } = repo;

      if (!group[organization_name]) {
        group[organization_name] = [];
      }

      group[organization_name].push(repo);
    });

    return group;
  }, [filteredRepoList]);

  const handleViewUsage = (repoDetails: GitAppUsageType) => {
    navigate(
      `/documentation-generator-dashboard/${repoDetails.organization_name}/${repoDetails.repo_name}?id=${
        repoDetails.installation_id
      }${repoDetails.plan_type === 'PREMIUM' ? '&premium' : ''}`,
    );
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '28px 0' }}>
        <BaseSpin size="large" />
      </div>
    );
  }

  if (!isLoading && repoList.length === 0) {
    return <DashboardInfo01 />;
  }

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

      {Object.entries(groupByOrg)
        .sort(([orgName01], [orgName02]) => orgName01.localeCompare(orgName02)) // Sorting organizations alphabetically
        .map(([organization, repos]) => (
          <div key={organization} style={{ marginTop: '1rem' }}>
            <OuterBaseCard title={organization}>
              <BaseRow gutter={[16, 16]}>
                {repos
                  .sort((repo01, repo02) => {
                    if (repo01.plan_type === 'PREMIUM' && repo02.plan_type !== 'PREMIUM') {
                      return -1;
                    }
                    if (repo01.plan_type !== 'PREMIUM' && repo02.plan_type === 'PREMIUM') {
                      return 1;
                    }
                    return repo01.repo_name.localeCompare(repo02.repo_name);
                  })
                  .map((repo) => (
                    <RepositoryCard key={repo.id} repo={repo} handleViewUsage={handleViewUsage} />
                  ))}
              </BaseRow>
            </OuterBaseCard>
          </div>
        ))}
    </>
  );
};

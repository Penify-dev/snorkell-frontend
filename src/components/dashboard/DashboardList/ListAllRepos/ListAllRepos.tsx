import { GitAppUsageType, getGitAppUsage } from '@app/api/analytics.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardInfo } from '../../DashboardInfo/DashboardInfo';
import { VendorDropdown, VendorIconKey, vendorIcon } from '../../common/VendorDropdown/VendorDropdown';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './ListAllRepos.Styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { EyeOutlined } from '@ant-design/icons';
import { SearchDropdown } from '../../common/SearchDropdown/SearchDropdown';

interface GroupedReposType {
  [key: string]: GitAppUsageType[];
}

export const ListAllRepos: React.FC = () => {
  const navigate = useNavigate();

  const [repos, setRepos] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendorOptions, setVendorOptions] = useState<string[]>([]);
  const watchedOnce = localStorage.getItem('watchedOnce');
  console.log('watchedOnce', watchedOnce);


  useEffect(() => {
    getGitAppUsage()
      .then((resp) => {
        setRepos(resp);

        const uniqueVendors = Array.from(new Set(resp.map((item) => item.vendor)));
        setVendorOptions(['All', ...uniqueVendors]);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const filteredRepos = useMemo(() => {
    if (selectedVendor === 'all') {
      return repos;
    }

    return repos.filter((repo) => repo.vendor.toLowerCase().includes(selectedVendor));
  }, [repos, selectedVendor]);

  const groupedByOrg = useMemo(() => {
    const groupedRepos: GroupedReposType = {};

    filteredRepos.forEach((repo) => {
      const { organization_name } = repo;

      if (!groupedRepos[organization_name]) {
        groupedRepos[organization_name] = [];
      }

      groupedRepos[organization_name].push(repo);
    });

    return groupedRepos;
  }, [filteredRepos]);

  const handleViewUsageDetails = useCallback(
    (repoDetails: GitAppUsageType) => {
      const queryParams = new URLSearchParams({
        id: repoDetails.installation_id.toString(),
        ...(repoDetails.plan_type === 'PREMIUM' && { premium: '' }),
      });

      navigate(
        `/documentation-generator-dashboard/${repoDetails.organization_name}/${repoDetails.repo_name}?${queryParams.toString()}`,
      );
    },
    [navigate],
  );

  if (isLoading) {
    return (
      <Flex align="center" justify="center" style={{ margin: '28px 0' }}>
        <BaseSpin size="large" />
      </Flex>
    );
  }

  if (!isLoading && !watchedOnce) {
    return <DashboardInfo />;
  }

  return (
    <>
      <Flex align="center" justify="space-between" wrap="wrap" gap="14px">
        <div style={{ flex: 'auto' }}>
          <SearchDropdown repos={repos} />
        </div>

        <VendorDropdown
          setSelectedVendor={setSelectedVendor}
          selectedVendor={selectedVendor}
          vendorOptions={vendorOptions}
        />
      </Flex>

      <BaseRow gutter={[10, 10]}>
        {Object.entries(groupedByOrg)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([organization, repos]) => (
            <BaseCol key={organization} span={24}>
              <OuterBaseCard title={organization} style={{ marginTop: '1rem', height: 'auto' }}>
                <BaseRow gutter={[16, 16]}>
                  {repos
                    .sort((a, b) => {
                      if (a.plan_type === 'PREMIUM' && b.plan_type !== 'PREMIUM') return -1;
                      else if (a.plan_type !== 'PREMIUM' && b.plan_type === 'PREMIUM') return 1;
                      else return a.repo_name.localeCompare(b.repo_name);
                    })
                    .map((repo) => (
                      <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.id}>
                        <InnerBaseCard
                          type="inner"
                          bordered
                          onClick={() => handleViewUsageDetails(repo)}
                          className={repo.plan_type === 'FREE' ? '' : 'premium-card'}
                        >
                          <Flex align="center" gap="8px">
                            {vendorIcon[repo.vendor.toLowerCase() as VendorIconKey]}
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {repo.repo_name}
                            </span>
                          </Flex>

                          <TransparentCard className={repo.plan_type === 'FREE' ? '' : 'premium-card'}>
                            <EyeOutlined style={{ fontSize: '28px', color: '#fff' }} />
                          </TransparentCard>
                        </InnerBaseCard>
                      </BaseCol>
                    ))}
                </BaseRow>
              </OuterBaseCard>
            </BaseCol>
          ))}
      </BaseRow>
    </>
  );
};

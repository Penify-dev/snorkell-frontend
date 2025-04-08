import { GitAppUsageType, getGitAppUsage } from '@app/api/git.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardInfo } from '../../DashboardInfo/DashboardInfo';
import { VendorDropdown, VendorIconKey, vendorIcon } from '../../common/VendorDropdown/VendorDropdown';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './ListAllRepos.Styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { EyeOutlined, GithubOutlined } from '@ant-design/icons';
import { SearchDropdown } from '../../common/SearchDropdown/SearchDropdown';
import { Button, Typography } from 'antd';

interface GroupedReposType {
  [key: string]: GitAppUsageType[];
}

/**
 * A React functional component that renders a message indicating no repositories were found.
 * Users are encouraged to install the Penify App for their repositories and connect their GitHub or Bitbucket account.
 *
 * @returns {JSX.Element} - The JSX element representing the Empty Repositories Message UI.
 */
const EmptyReposMessage: React.FC = () => {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      style={{
        height: '70vh',
        textAlign: 'center',
        padding: '0 20px',
      }}
    >
      <div style={{ fontSize: '90px', marginBottom: '24px', opacity: 0.8 }}>
        🔍
      </div>
      <Typography.Title level={2} style={{ marginBottom: '16px' }}>
        No Repositories Found
      </Typography.Title>
      <Typography.Paragraph style={{ fontSize: '16px', color: 'rgba(0, 0, 0, 0.45)', maxWidth: '600px', marginBottom: '32px' }}>
        To use this feature, you need to install Penify App for your repositories. 
        Connect your GitHub or Bitbucket account to get started.
      </Typography.Paragraph>
      <Flex gap="20px" wrap="wrap" justify="center">
        <Button
          type="primary"
          size="large"
          icon={<GithubOutlined />}
          href="https://github.com/apps/penify-dev/installations/select_target"
          target="_blank"
          rel="noopener noreferrer"
          style={{ height: '48px', padding: '0 24px', fontSize: '16px' }}
        >
          Install GitHub App
        </Button>
        <Button
          size="large"
          href="https://production-gateway.snorkell.ai/api/bitbucket/installation-link"
          target="_blank"
          rel="noopener noreferrer"
          style={{ height: '48px', padding: '0 24px', fontSize: '16px' }}
        >
          Install Bitbucket App
        </Button>
      </Flex>
    </Flex>
  );
};

/**
 * A React functional component that lists all repositories with usage details.
 * @returns {JSX.Element} - The rendered list of repositories.
 */
export const ListAllRepos: React.FC = () => {
  const navigate = useNavigate();

  const [repos, setRepos] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendorOptions, setVendorOptions] = useState<string[]>([]);
  const watchedOnce = localStorage.getItem('watchedOnce');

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
      const { organizationName: organization_name } = repo;

      if (!groupedRepos[organization_name]) {
        groupedRepos[organization_name] = [];
      }

      groupedRepos[organization_name].push(repo);
    });

    return groupedRepos;
  }, [filteredRepos]);

  const handleViewUsageDetails = useCallback(
    (repoDetails: GitAppUsageType) => {
      navigate(
        `/repositories/${repoDetails.organizationName}/${repoDetails.repoName}`,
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
  
  if (!isLoading && repos.length === 0) {
    return <EmptyReposMessage />;
  }

  return (
    <>
      <Flex align="center" justify="space-between" wrap="wrap" gap="14px">
        {repos.length > 0 && (
          <div style={{ flex: 'auto' }}>
            <SearchDropdown repos={repos} />
          </div>
        )}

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
                      if (a.planType === 'PREMIUM' && b.planType !== 'PREMIUM') return -1;
                      else if (a.planType !== 'PREMIUM' && b.planType === 'PREMIUM') return 1;
                      else return a.repoName.localeCompare(b.repoName);
                    })
                    .map((repo) => (
                      <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.id}>
                        <InnerBaseCard
                          type="inner"
                          bordered
                          onClick={() => handleViewUsageDetails(repo)}
                          className={repo.planType === 'FREE' ? '' : 'premium-card'}
                        >
                          <Flex align="center" gap="8px">
                            {vendorIcon[repo.vendor.toLowerCase() as VendorIconKey]}
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {repo.repoName}
                            </span>
                          </Flex>

                          <TransparentCard data-element="repo-card" className={repo.planType === 'FREE' ? '' : 'premium-card'}>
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

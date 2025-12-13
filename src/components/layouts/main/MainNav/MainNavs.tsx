import { CrownOutlined, GithubOutlined, HomeOutlined, LinkOutlined, RightOutlined, GitlabOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { GitAppUsageType, PlanType, getGitApp } from '@app/api/git.api';
import { useTheme } from 'styled-components';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MainBreadcrumb, MainBreadcrumbWrapper, RepoActionsContainer } from './MainNavs.Styles';
import { useTranslation } from 'react-i18next';
import { AzureOutlined, BitBucketOutlined } from '@app/components/dashboard/common/VendorDropdown/vendorIcons/VendorIcons';
import { decodeGitOrgName } from '@app/utils/gitNameEncoding';


const pathToBreadcrumbMap: Record<string, string> = {
  '/repositories': 'Repositories',
  '/penify-api-keys': 'API Keys',
  '/profile': 'Profile',
  '/profile/personal-info': 'Account',
  '/profile/security-settings': 'Security Settings',
  '/profile/payments': 'Payments',
  '/profile/upgrade-plan': 'Upgrade Plan',
  '/profile/transactions': 'Transactions',
  '/redeem-coupon': 'Coupons',
};

const getVendorDetails = (vendor: string, orgName: string, repoName: string) => {
  const decodedOrgName = decodeGitOrgName(orgName);

  switch (vendor) {
    case 'BITBUCKET':
      return {
        url: `https://bitbucket.org/${decodedOrgName}/${repoName}`,
        icon: <BitBucketOutlined className="repo-action-icon git-icon" />,
      };
    case 'GITLAB':
      return {
        url: `https://gitlab.com/${decodedOrgName}/${repoName}`,
        icon: <GitlabOutlined className="repo-action-icon git-icon" />,
      };
    case 'AZUREDEVOPS':
      return {
        url: `https://dev.azure.com/${decodedOrgName}/_git/${repoName}`,
        icon: <AzureOutlined className="repo-action-icon git-icon" />,
      };
    case 'GITHUB':
    default:
      return {
        url: `https://github.com/${decodedOrgName}/${repoName}`,
        icon: <GithubOutlined className="repo-action-icon git-icon" />,
      };
  }
};

export const MainNavs: React.FC = () => {
  const location = useLocation();
  const { vendor, repoName, orgName } = useParams();
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  // Only show repo navigation when we're on a repository page
  const showRepoNav = Boolean(repoName && orgName);

  const [premiumType, setPremiumType] = useState<boolean>(params.has('premium'));
  const [repo, setRepo] = useState<GitAppUsageType | null>(null);

  useEffect(() => {
    if (showRepoNav) {
      getGitApp(orgName, repoName, vendor)
        .then((resp) => {
          setRepo(resp);
          if ([PlanType.PREMIUM, PlanType.PRO].includes(resp.planType)) {
            setPremiumType(true);
          }
        })
        .catch((err) => console.error(err));
    }
  }, [orgName, repoName, showRepoNav, vendor]);

  const handleRouteChange = () => {
    navigate(`/profile/upgrade-plan?accept_payment=${orgName}/${repoName}`);
  };

  const breadcrumbItems = useMemo(() => {
    const pathSegments = location.pathname.split('/').filter((segment) => segment);

    const items = [
      {
        title: (
          <Link to="/">
            <HomeOutlined />
          </Link>
        ),
      },
    ];

    pathSegments.forEach((segment, index, segments) => {
      const currentPath = `/${segments.slice(0, index + 1).join('/')}`;
      let breadcrumbName = pathToBreadcrumbMap[currentPath];

      if (!breadcrumbName && currentPath.includes('/repositories')) {
        breadcrumbName = segment;
      }

      const isLastSegment = index === pathSegments.length - 1;

      items.push({
        title: isLastSegment ? (
          <span>{breadcrumbName || segment}</span>
        ) : (
          <Link to={currentPath}>{breadcrumbName || segment}</Link>
        ),
      });
    });

    return items;
  }, [location]);

  if (!breadcrumbItems.length && !showRepoNav) {
    return null;
  }

  return (
    <MainBreadcrumbWrapper>
      <MainBreadcrumb 
        items={breadcrumbItems} 
        separator={<RightOutlined style={{ fontSize: '10px' }} />}
      />
      
      {showRepoNav && (
        <RepoActionsContainer>
          {!premiumType && (
            <BaseTooltip
              placement="bottom"
              title={t('dashboard.premiumBtnInfo')}
              color={theme.primary}
            >
              <BaseButton
                type="text"
                size="middle"
                icon={<CrownOutlined className="repo-action-icon premium-icon" />}
                onClick={handleRouteChange}
              />
            </BaseTooltip>
          )}

          {repo && repo.gitAppMetaData && (
            <BaseTooltip
              placement="bottom"
              title={repo.gitAppMetaData.siteUrl ? t('dashboard.archUrl') : t('dashboard.archUrlUnavailable')}
              color={theme.primary}
            >
              <BaseButton
                type="text"
                href={repo.gitAppMetaData.siteUrl || '#'}
                target={repo.gitAppMetaData.siteUrl ? '_blank' : '_self'}
                rel={repo.gitAppMetaData.siteUrl ? 'noopener noreferrer' : ''}
                size="middle"
                icon={<LinkOutlined className="repo-action-icon link-icon" />}
                disabled={!repo.gitAppMetaData.siteUrl}
              />
            </BaseTooltip>
          )}

          {repo && (
            <BaseTooltip placement="bottom" title={`${vendor || 'Git'} Repository`} color={theme.primary}>
              <BaseButton
                type="text"
                href={getVendorDetails(vendor || '', orgName || '', repoName || '').url}
                target="_blank"
                rel="noopener noreferrer"
                size="middle"
                icon={getVendorDetails(vendor || '', orgName || '', repoName || '').icon}
              />
            </BaseTooltip>
          )}
        </RepoActionsContainer>
      )}
    </MainBreadcrumbWrapper>
  );
};

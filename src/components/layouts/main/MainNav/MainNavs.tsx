import { CrownOutlined, GithubOutlined, HomeOutlined, LinkOutlined, RightOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseBreadcrumb } from '@app/components/common/BaseBreadcrumb/BaseBreadcrumb';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { GitAppUsageType, PlanType, getGitApp } from '@app/api/analytics.api';
import { useTheme } from 'styled-components';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MainBreadcrumb, MainBreadcrumbWrapper, RepoActionsContainer } from './MainNavs.Styles';
import { useTranslation } from 'react-i18next';

const pathToBreadcrumbMap: Record<string, string> = {
  '/repositores': 'Repositories',
  '/penify-api-keys': 'API Keys',
  '/profile': 'Profile',
  '/profile/personal-info': 'Account',
  '/profile/security-settings': 'Security Settings',
  '/profile/payments': 'Payments',
  '/redeem-coupon': 'Coupons',
};

export const MainNavs: React.FC = () => {
  const location = useLocation();
  const { repoName, orgName } = useParams();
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
      getGitApp(orgName || '', repoName || '', 'GITHUB')
        .then((resp) => {
          setRepo(resp);
          if ([PlanType.PREMIUM, PlanType.PRO].includes(resp.plan_type)) {
            setPremiumType(true);
          }
        })
        .catch((err) => console.error(err));
    }
  }, [orgName, repoName, showRepoNav]);

  const handleRouteChange = () => {
    navigate(`/profile/payments?accept_payment=${orgName}/${repoName}`);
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

      if (!breadcrumbName && currentPath.includes('/repositores')) {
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

          {repo && repo.netlify && (
            <BaseTooltip
              placement="bottom"
              title={repo.netlify.site_url ? t('dashboard.archUrl') : t('dashboard.archUrlUnavailable')}
              color={theme.primary}
            >
              <BaseButton
                type="text"
                href={repo.netlify.site_url || '#'}
                target={repo.netlify.site_url ? '_blank' : '_self'}
                rel={repo.netlify.site_url ? 'noopener noreferrer' : ''}
                size="middle"
                icon={<LinkOutlined className="repo-action-icon link-icon" />}
                disabled={!repo.netlify.site_url}
              />
            </BaseTooltip>
          )}

          <BaseTooltip placement="bottom" title={t('dashboard.gitUrl')} color={theme.primary}>
            <BaseButton
              type="text"
              href={`https://github.com/${orgName}/${repoName}`}
              target="_blank"
              rel="noopener noreferrer"
              size="middle"
              icon={<GithubOutlined className="repo-action-icon git-icon" />}
            />
          </BaseTooltip>
        </RepoActionsContainer>
      )}
    </MainBreadcrumbWrapper>
  );
};

import { CrownOutlined, GithubOutlined, HomeOutlined, LinkOutlined } from '@ant-design/icons';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';
import { BaseTooltip } from '@app/components/common/BaseTooltip/BaseTooltip';
import { GitAppUsageType, PlanType, getGitApp } from '@app/api/analytics.api';
import { useTheme } from 'styled-components';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MainBreadcrumb, MainBreadcrumbWrapper } from './MainNavs.Styles';
import { Divider, Flex, Typography } from 'antd';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

const { Text } = Typography;

const pathToBreadcrumbMap: Record<string, string> = {
  '/repositores': 'Repositories',
  '/penify-api-keys': 'API Keys',
  '/profile': 'Profile',
  '/profile/personal-info': 'Account',
  '/profile/security-settings': 'Security Settings',
  '/profile/payments': 'Payments',
  '/redeem-coupon': 'Coupons',
};

const NavContainer = styled(Flex)`
  padding: 0 1rem;
  height: 40px;
  border-bottom: 1px solid ${(props) => props.theme.borderBase};
  background-color: ${(props) => props.theme.background};
`;

const RepoTitle = styled(Text)`
  font-weight: 500;
  color: ${(props) => props.theme.text};
  margin-right: 12px;
  
  @media (max-width: 576px) {
    display: none;
  }
`;

const StyledDivider = styled(Divider)`
  height: 20px;
  margin: 0 8px;
`;

const StyledBaseSpace = styled(BaseSpace)`
  .repo-crown-icon {
    font-size: 18px !important;
    color: #c0c0c0;
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: #a8a8a8;
      transform: scale(1.1);
    }
  }

  .repo-link-icon {
    font-size: 16px !important;
    color: ${(props) => props.theme.text};
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: ${(props) => props.theme.text};
      transform: scale(1.05);
    }
  }

  .repo-git-icon {
    font-size: 16px !important;
    color: ${(props) => props.theme.text};
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: ${(props) => props.theme.text};
      transform: scale(1.05);
    }
  }

  .ant-btn-disabled .repo-link-icon {
    color: ${(props) => props.theme.disabled};
    transform: none;
  }
`;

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
    <NavContainer justify="space-between" align="center">
      <MainBreadcrumbWrapper>
        <MainBreadcrumb items={breadcrumbItems} />
      </MainBreadcrumbWrapper>
      
      {showRepoNav && (
        <Flex align="center">          
          <StyledBaseSpace size="small">
            {/* Show the premium crown if the user is not premium */}
            {!premiumType && (
              <BaseTooltip
                placement="bottom"
                title={t('dashboard.premiumBtnInfo')}
                color={theme.primary6}
              >
                <BaseButton
                  type="text"
                  size="small"
                  icon={<CrownOutlined className="repo-crown-icon" />}
                  onClick={handleRouteChange}
                />
              </BaseTooltip>
            )}

            {/* Netlify link (if available) */}
            {repo && repo.netlify && (
              <BaseTooltip
                placement="bottom"
                title={repo.netlify.site_url ? t('dashboard.archUrl') : t('dashboard.archUrlUnavailable')}
                color={theme.primary6}
              >
                <BaseButton
                  type="text"
                  href={repo.netlify.site_url || '#'}
                  target={repo.netlify.site_url ? '_blank' : '_self'}
                  rel={repo.netlify.site_url ? 'noopener noreferrer' : ''}
                  size="small"
                  icon={<LinkOutlined className="repo-link-icon" />}
                  disabled={!repo.netlify.site_url}
                />
              </BaseTooltip>
            )}

            {/* GitHub link */}
            <BaseTooltip placement="bottom" title={t('dashboard.gitUrl')} color={theme.primary6}>
              <BaseButton
                type="text"
                href={`https://github.com/${orgName}/${repoName}`}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                icon={<GithubOutlined className="repo-git-icon" />}
              />
            </BaseTooltip>
          </StyledBaseSpace>
        </Flex>
      )}
    </NavContainer>
  );
};

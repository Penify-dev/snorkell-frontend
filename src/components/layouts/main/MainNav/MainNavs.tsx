import { HomeOutlined } from '@ant-design/icons';
import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MainBreadcrumb, MainBreadcrumbWrapper } from './MainNavs.Styles';

const pathToBreadcrumbMap: Record<string, string> = {
  '/documentation-generator-dashboard': 'Documentation Generator Dashboard',
  '/penify-api-keys': 'API Keys',
  '/profile': 'Profile',
  '/profile/personal-info': 'Account',
  '/profile/security-settings': 'Security Settings',
  '/profile/payments': 'Payments',
  '/redeem-coupon': 'Coupons',
};

export const MainNavs = () => {
  const location = useLocation();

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

      if (!breadcrumbName && currentPath.includes('/documentation-generator-dashboard')) {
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

  return (
    <MainBreadcrumbWrapper>
      <MainBreadcrumb
        items={breadcrumbItems}
        itemRender={(item, params, items) => {
          const isLast = params.index === items.length - 1;
          return (
            <span style={{ display: 'flex', alignItems: 'center' }}>
              {item.icon}
              {isLast ? (
                <span style={{ 
                  fontWeight: 600,
                  letterSpacing: '0.5px'
                }}>
                  {item.title}
                </span>
              ) : item.title}
            </span>
          );
        }}
      />
    </MainBreadcrumbWrapper>
  );
};

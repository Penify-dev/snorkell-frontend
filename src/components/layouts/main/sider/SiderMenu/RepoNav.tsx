import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  AreaChartOutlined, 
  FileTextOutlined,
  SafetyOutlined,
  GithubOutlined 
} from '@ant-design/icons';
import * as S from './RepoNav.styles';
import { Badge, Tooltip } from 'antd';

interface RepoNavProps {
  vendor: string;
  orgName: string;
  repoName: string;
}

const RepoNav: React.FC<RepoNavProps> = ({ vendor, orgName, repoName }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const currentPath = location.pathname;

  // Define navigation items
  const navItems = useMemo(() => [
    // {
    //   key: 'analyze',
    //   title: t('sidebar.analyze'),
    //   icon: <AreaChartOutlined />,
    //   url: `/repositories/${vendor}/${orgName}/${repoName}/analyze`,
    //   badge: null
    // },
    // {
    //   key: 'docufy',
    //   title: t('sidebar.docufy'),
    //   icon: <FileTextOutlined />,
    //   url: `/repositories/${vendor}/${orgName}/${repoName}/docufy`,
    //   badge: null
    // },
    // {
    //   key: 'security',
    //   title: t('sidebar.security'),
    //   icon: <SafetyOutlined />,
    //   url: `/repositories/${vendor}/${orgName}/${repoName}/security`,
    //   badge: null
    // }
  ], [t, vendor, orgName, repoName]);

  return (
    <S.RepoSectionContainer>
      <S.RepoHeader>
        <S.RepoIcon>
          <GithubOutlined />
        </S.RepoIcon>
        <S.RepoInfo>
          <S.RepoName>{repoName}</S.RepoName>
          <S.RepoOrg>{orgName}</S.RepoOrg>
        </S.RepoInfo>
      </S.RepoHeader>
      
      <S.RepoNavContainer>
        {navItems.map(item => {
          const isActive = currentPath === item.url;
          
          return (
            <Link key={item.key} to={item.url} style={{ textDecoration: 'none' }}>
              <S.RepoNavItem isActive={isActive}>
                {item.icon}
                <span>{item.title}</span>
                {item.badge && (
                  <Tooltip title={item.badge.tooltip}>
                    <Badge 
                      count={item.badge.count} 
                      style={{ 
                        marginLeft: 'auto',
                        backgroundColor: item.badge.color || '#ff4d4f'
                      }} 
                    />
                  </Tooltip>
                )}
              </S.RepoNavItem>
            </Link>
          );
        })}
      </S.RepoNavContainer>
    </S.RepoSectionContainer>
  );
};

export default RepoNav;

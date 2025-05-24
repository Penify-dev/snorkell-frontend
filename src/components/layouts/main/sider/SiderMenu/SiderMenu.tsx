import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useParams } from 'react-router-dom';
import * as S from './SiderMenu.styles';
import { sidebarNavigation, SidebarNavigationItem } from '../sidebarNavigation';
import { Divider } from 'antd';
import { useAppSelector } from '@app/hooks/reduxHooks';
import RepoNav from './RepoNav';

interface SiderContentProps {
  setCollapsed: (isCollapsed: boolean) => void;
}

const sidebarNavFlat = sidebarNavigation.reduce(
  (result: SidebarNavigationItem[], current) =>
    result.concat(current.children && current.children.length > 0 ? current.children : current),
  [],
);

const SiderMenu: React.FC<SiderContentProps> = ({ setCollapsed }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const { vendor, orgName, repoName } = useParams();
  const user = useAppSelector((state) => state.user.user);

  const currentMenuItem = sidebarNavFlat.find(({ url }) => url === location.pathname);
  const defaultSelectedKeys = currentMenuItem ? [currentMenuItem.key] : [];

  const openedSubmenu = sidebarNavigation.find(({ children }) =>
    children?.some(({ url }) => url === location.pathname),
  );
  const defaultOpenKeys = openedSubmenu ? [openedSubmenu.key] : [];
  
  // Group navigation items by section
  const appItems = sidebarNavigation.filter(item => item.section === 'app');
  const userItems = sidebarNavigation.filter(item => item.section === 'user');

  // Check if we're in a repository context
  const isRepoContext = Boolean(vendor && orgName && repoName);

  // Function to create menu items
  const createMenuItems = (navItems: SidebarNavigationItem[]) => {
    return navItems.map((nav) => {
      const isSubMenu = nav.children?.length;

      return {
        key: nav.key,
        title: t(nav.title),
        label: isSubMenu ? t(nav.title) : <Link to={nav.url || ''}>{t(nav.title)}</Link>,
        icon: nav.icon,
        children:
          isSubMenu &&
          nav.children &&
          nav.children.map((childNav) => ({
            key: childNav.key,
            label: <Link to={childNav.url || ''}>{t(childNav.title)}</Link>,
            title: t(childNav.title),
          })),
      };
    });
  };

  return (
    <>
      <S.MainMenuWrapper>
        {/* Repository-specific navigation when in repo context */}
        {isRepoContext && vendor && orgName && repoName && (
          <>
            <RepoNav 
              vendor={vendor} 
              orgName={orgName} 
              repoName={repoName} 
            />
            <Divider 
              style={{ 
                margin: '4px 10px 12px', 
                borderColor: 'rgba(255, 255, 255, 0.06)',
                borderWidth: '0.5px' 
              }} 
            />
          </>
        )}
        
        {/* Main app navigation */}
        <S.Menu
          mode="inline"
          defaultSelectedKeys={defaultSelectedKeys}
          defaultOpenKeys={defaultOpenKeys}
          onClick={() => setCollapsed(true)}
          items={createMenuItems(appItems)}
        />
      </S.MainMenuWrapper>
      
      <S.UserMenuWrapper>
        <S.SectionDivider>
          <Divider plain>{t('sidebar.userSection')}</Divider>
        </S.SectionDivider>
        
        <S.Menu
          mode="inline"
          defaultSelectedKeys={defaultSelectedKeys}
          defaultOpenKeys={defaultOpenKeys}
          onClick={() => setCollapsed(true)}
          items={createMenuItems(userItems)}
          className="user-section"
        />
        
        <S.SectionFooter>
          {user?.planType ? (
            <>
              {user.planType.charAt(0).toUpperCase() + user.planType.slice(1).toLowerCase()}
              <span className="version">v1.2.0</span>
            </>
          ) : (
            <>
              {t('common.enterpriseEdition')}
              <span className="version">v1.2.0</span>
            </>
          )}
        </S.SectionFooter>
      </S.UserMenuWrapper>
    </>
  );
};

export default SiderMenu;

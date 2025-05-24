import React from 'react';
import { 
  UserOutlined, 
  GithubOutlined, 
  KeyOutlined, 
  DollarOutlined, 
  ScheduleOutlined,
  UpOutlined,
  ShoppingOutlined
} from '@ant-design/icons';
import { GitOutlined } from '@app/components/dashboard/common/VendorDropdown/vendorIcons/VendorIcons';

export interface SidebarNavigationItem {
  title: string;
  key: string;
  url?: string;
  children?: SidebarNavigationItem[];
  icon?: React.ReactNode;
  section?: 'app' | 'user'; // To identify which section the item belongs to
}

// Split navigation into two sections - app related and user related
export const sidebarNavigation: SidebarNavigationItem[] = [
  // Application section
  {
    title: 'sidebar.gitRepositories',
    key: 'git-repositories',
    icon: <GitOutlined />,
    url: '/repositories',
    section: 'app',
  },
  {
    title: 'sidebar.jobs',
    key: 'jobs',
    url: '/jobs',
    icon: <ScheduleOutlined />,
    section: 'app',
  },
  {
    title: 'sidebar.apiKeys',
    key: 'penify-api-keys',
    url: '/penify-api-keys',
    icon: <KeyOutlined />,
    section: 'app',
  },
  
  // User section - with divider before it
  {
    title: 'sidebar.profilePage',
    key: 'profile',
    url: '/profile',
    icon: <UserOutlined />,
    section: 'user',
  },
  {
    title: 'sidebar.upgrade',
    key: 'upgrade-plan',
    url: '/profile/upgrade-plan',
    icon: <DollarOutlined />,
    section: 'user',
  }
];

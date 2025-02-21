import React from 'react';
import { UserOutlined, DashboardOutlined, KeyOutlined, DollarOutlined, GiftOutlined } from '@ant-design/icons';

export interface SidebarNavigationItem {
  title: string;
  key: string;
  url?: string;
  children?: SidebarNavigationItem[];
  icon?: React.ReactNode;
}

export const sidebarNavigation: SidebarNavigationItem[] = [
  {
    title: 'sidebar.dashboard',
    key: 'penify-dashboard-class',
    url: '/documentation-generator-dashboard',
    icon: <DashboardOutlined />,
  },
  {
    title: 'sidebar.apiKeys',
    key: 'penify-api-keys-class',
    url: '/penify-api-keys',
    icon: <KeyOutlined />,
  },
  {
    title: 'sidebar.profilePage',
    key: 'profile-page-class',
    url: '/profile',
    icon: <UserOutlined />,
  },
  {
    title: 'sidebar.payments',
    key: 'payments-page-class',
    url: '/profile/payments',
    icon: <DollarOutlined />,
  },
];

import React from 'react';
import { UserOutlined, DashboardOutlined, KeyOutlined, DollarOutlined, ScheduleOutlined } from '@ant-design/icons';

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
    key: 'penify-dashboard',
    icon: <DashboardOutlined />,
    children: [
      {
        title: 'sidebar.dashboardMenu',
        key: 'repositories',
        url: '/repositories',
      },
    ],
  },
  {
    title: 'sidebar.jobs',
    key: 'jobs',
    url: '/jobs',
    icon: <ScheduleOutlined />,
  },
  {
    title: 'sidebar.apiKeys',
    key: 'penify-api-keys',
    url: '/penify-api-keys',
    icon: <KeyOutlined />,
  },
  {
    title: 'sidebar.profilePage',
    key: 'profile',
    url: '/profile',
    icon: <UserOutlined />,
  },
  {
    title: 'sidebar.payments',
    key: 'payments',
    url: '/profile/payments',
    icon: <DollarOutlined />,
  },
];

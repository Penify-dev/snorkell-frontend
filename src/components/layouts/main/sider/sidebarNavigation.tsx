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
    key: 'snorkell-dashboard',
    icon: <DashboardOutlined />,
    children: [
      {
        title: 'sidebar.dashboardMenu',
        key: 'documentation-generator-dashboard',
        url: '/documentation-generator-dashboard',
      },
    ],
  },
  {
    title: 'sidebar.apiKeys',
    key: 'snorkell-api-keys',
    url: '/snorkell-api-keys',
    icon: <KeyOutlined />,
  },
  {
    title: 'sidebar.profilePage',
    key: 'profile',
    url: '/profile',
    icon: <UserOutlined />,
  },
  {
    title: 'sidebar.coupons',
    key: 'redeem-coupon',
    url: '/redeem-coupon',
    icon: <GiftOutlined />,
  },
  {
    title: 'sidebar.payments',
    key: 'payments',
    url: '/profile/payments',
    icon: <DollarOutlined />,
  },
];

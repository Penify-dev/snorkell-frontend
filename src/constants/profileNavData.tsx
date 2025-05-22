import { DollarOutlined, ShoppingOutlined, UserOutlined } from '@ant-design/icons';
import React from 'react';

interface ProfileNavItem {
  id: number;
  name: string;
  icon: React.ReactNode;
  color: 'primary' | 'error' | 'warning' | 'success';
  href: string;
}

export const profileNavData: ProfileNavItem[] = [
  {
    id: 1,
    name: 'profilePage.nav.personalInfo',
    icon: <UserOutlined />,
    color: 'primary',
    href: 'personal-info',
  },
  {
    id: 2,
    name: 'profilePage.nav.upgradePlan',
    icon: <ShoppingOutlined />,
    color: 'success',
    href: 'upgrade-plan',
  },
  {
    id: 3,
    name: 'profilePage.nav.transactions',
    icon: <DollarOutlined />,
    color: 'warning',
    href: 'transactions',
  },
];

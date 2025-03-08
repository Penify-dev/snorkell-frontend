import { DollarOutlined, TransactionOutlined, UserOutlined } from '@ant-design/icons';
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
    name: 'profilePage.nav.payment',
    icon: <DollarOutlined />,
    color: 'warning',
    href: 'payments',
  },
  {
    id: 3,
    name: 'profilePage.nav.paymentsHistory',
    icon: <TransactionOutlined />,
    color: 'warning',
    href: 'paymentsHistory',
  },
];

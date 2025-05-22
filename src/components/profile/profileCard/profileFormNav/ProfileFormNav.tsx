import React from 'react';
import { Payments } from './nav/payments/Payments';
import { PersonalInfo } from './nav/PersonalInfo/PersonalInfo';
import { SecuritySettings } from './nav/SecuritySettings/SecuritySettings';
import { UpgradePlan } from './nav/upgradePlan/UpgradePlan';
import { Transactions } from './nav/transactions/Transactions';

interface ProfileFormNavProps {
  menu: string;
}

export const ProfileFormNav: React.FC<ProfileFormNavProps> = ({ menu }) => {
  let currentMenu;

  switch (menu) {
    case 'info': {
      currentMenu = <PersonalInfo />;
      break;
    }

    case 'security': {
      currentMenu = <SecuritySettings />;
      break;
    }

    case 'payments': {
      currentMenu = <Payments />;
      break;
    }
    
    case 'upgrade-plan': {
      currentMenu = <UpgradePlan />;
      break;
    }
    
    case 'transactions': {
      currentMenu = <Transactions />;
      break;
    }

    default: {
      currentMenu = null;
    }
  }

  return currentMenu;
};

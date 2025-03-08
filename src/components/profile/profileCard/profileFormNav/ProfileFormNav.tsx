import React from 'react';
import { Payments } from './nav/payments/Payments';
import { PersonalInfo } from './nav/PersonalInfo/PersonalInfo';
import { SecuritySettings } from './nav/SecuritySettings/SecuritySettings';
import { PaymentHistory } from './nav/payments/paymentHistory/PaymentHistory/PaymentHistory';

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

    case 'paymentsHistory': {
      currentMenu = <PaymentHistory />;
      break;
    }

    default: {
      currentMenu = null;
    }
  }

  return currentMenu;
};

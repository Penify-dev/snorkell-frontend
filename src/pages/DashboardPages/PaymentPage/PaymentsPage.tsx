import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * The PaymentsPage component is now deprecated and redirects users to the new UpgradePlanPage.
 */
const PaymentsPage: React.FC = () => {
  const navigate = useNavigate();
  
  // Redirect to UpgradePlanPage
  useEffect(() => {
    navigate('/profile/upgrade-plan', { replace: true });
  }, [navigate]);
  
  // This component doesn't render anything as it redirects
  return null;
};

export default PaymentsPage;

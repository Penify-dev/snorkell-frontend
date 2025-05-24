import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * The Payments component is now deprecated and redirects users to either 
 * the Upgrade Plan section (for subscription details) or Transactions section (for payment history).
 */
export const Payments: React.FC = () => {
  const navigate = useNavigate();
  
  // Redirect to the Upgrade Plan section by default
  useEffect(() => {
    navigate('/profile/upgrade-plan');
  }, [navigate]);
  
  // This component doesn't render anything as it redirects
  return null;
};

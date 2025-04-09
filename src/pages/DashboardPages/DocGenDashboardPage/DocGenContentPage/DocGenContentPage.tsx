import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs, Alert } from 'antd';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { DashboardContent } from '@app/components/dashboard/DashboardContent/DashboardContent';
import { LroJobsContent } from '@app/components/lro/LroJobsContent';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { u } from 'node_modules/framer-motion/dist/types.d-B50aGbjN';

const { TabPane } = Tabs;

/**
 * A React functional component that renders the documentation generation content page for a repository.
 *
 * @returns {JSX.Element} - The JSX element representing the documentation generation content page.
 */
const DocGenContentPage: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { orgName, repoName } = useParams();
  const user = useAppSelector((state) => state.user.user);
  // Determine initial active tab based on URL
  const isLroTab = location.pathname.endsWith('/lro');
  const [activeTab, setActiveTab] = useState(isLroTab ? '2' : '1');
  // State to control the alert visibility
  const [showAlert, setShowAlert] = useState(false);
  
  useEffect(() => {
    // Only show the alert if:
    // 1. User has generated more than 4 repos
    // 2. The alert hasn't been shown before (checked via localStorage)
    if (user && user.countRepoGen > 4) {
      const alertShownKey = `docgen-alert-shown-${user.id}`;
      const alertAlreadyShown = localStorage.getItem(alertShownKey);
      
      if (!alertAlreadyShown) {
        setShowAlert(true);
      }
    }
  }, [user]);
  
  const handleTabChange = (key: string) => {
    setActiveTab(key);
    
    // Update URL based on selected tab
    if (key === '2') {
      navigate(`/repositories/${orgName}/${repoName}/lro`);
    } else {
      navigate(`/repositories/${orgName}/${repoName}/`);
    }
  };
  
  // Update active tab if URL changes
  useEffect(() => {
    const shouldBeActive = location.pathname.endsWith('/lro') ? '2' : '1';
    if (activeTab !== shouldBeActive) {
      setActiveTab(shouldBeActive);
    }
  }, [location.pathname]);

  if(!user) {
    return;
  }
  
  const handleAlertClose = () => {
    setShowAlert(false);
    
    // When closing the alert, save to localStorage that it has been shown
    if (user) {
      const alertShownKey = `docgen-alert-shown-${user.id}`;
      localStorage.setItem(alertShownKey, 'true');
    }
  };

  return (
    <>
      <PageTitle>Repository Analysis Dashboard</PageTitle>

      {showAlert && user.countRepoGen > 4 && (
        <Alert
          message="Great News! 🎉"
          description={`You have been awarded with "${user.countRepoGen}" Full Repository Documentation credits. You can continue to generate documentation for any repositories of your choice. Keep exploring and enhancing your codebase with our tools!`}
          type="success"
          showIcon
          closable
          onClose={handleAlertClose}
          style={{ marginBottom: '16px', borderRadius: '8px' }}
          banner
        />
      )}

      <DashboardWrapper>
        <Tabs 
          activeKey={activeTab}
          onChange={handleTabChange} 
          type="card"
          style={{ marginBottom: '16px' }}
        >
          <TabPane tab="Dashboard" key="1">
            <DashboardContent />
          </TabPane>
          <TabPane tab="All Jobs" key="2">
            <LroJobsContent />
          </TabPane>
        </Tabs>
      </DashboardWrapper>
    </>
  );
};

export default DocGenContentPage;

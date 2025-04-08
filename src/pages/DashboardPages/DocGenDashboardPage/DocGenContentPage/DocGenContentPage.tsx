import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs } from 'antd';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { DashboardContent } from '@app/components/dashboard/DashboardContent/DashboardContent';
import { LroJobsContent } from '@app/components/lro/LroJobsContent';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const { TabPane } = Tabs;

/**
 * A React functional component representing the content page for repository analysis dashboard.
 * It manages the state of active tab based on URL changes and updates the URL based on selected tab.
 *
 * @returns {JSX.Element} - The rendered JSX element.
 */
const DocGenContentPage: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { orgName, repoName } = useParams();
  
  // Determine initial active tab based on URL
  const isLroTab = location.pathname.endsWith('/lro');
  const [activeTab, setActiveTab] = useState(isLroTab ? '2' : '1');
  
  /**
   * Handles the change of active tab by setting it and updating the URL accordingly.
   *
   * @param {string} key - The key representing the selected tab.
   * @returns {void}
   *
   * @example
   * // Example usage:
   * handleTabChange('2');
   */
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
  
  return (
    <>
      <PageTitle>Repository Analysis Dashboard</PageTitle>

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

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
 * @returns {JSX.Element} The rendered JSX element.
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
   * Handles the change of active tab.
   *
   * @param {string} key - The key representing the selected tab.
   * @returns {void}
   *
   * This function updates the active tab and navigates to a new URL based on the selected tab.
   * If the selected tab key is '2', it navigates to '/repositores/{orgName}/{repoName}/lro'.
   * Otherwise, it navigates to '/repositores/{orgName}/{repoName}/'.
   *
   * @example
   * handleTabChange('1'); // Navigates to '/repositores/org/repo/'
   * handleTabChange('2'); // Navigates to '/repositores/org/repo/lro'
   */
  const handleTabChange = (key: string) => {
    setActiveTab(key);
    
    // Update URL based on selected tab
    if (key === '2') {
      navigate(`/repositores/${orgName}/${repoName}/lro`);
    } else {
      navigate(`/repositores/${orgName}/${repoName}/`);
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

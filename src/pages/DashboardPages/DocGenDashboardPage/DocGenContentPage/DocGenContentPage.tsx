import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs } from 'antd';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { DashboardWrapper } from '@app/components/dashboard/DashboardWrapper';
import { DashboardContent } from '@app/components/dashboard/DashboardContent/DashboardContent';
import { LroJobsContent } from '@app/components/lro/LroJobsContent';

const { TabPane } = Tabs;

const DocGenContentPage: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('1');
  
  const handleTabChange = (key: string) => {
    setActiveTab(key);
  };
  
  return (
    <>
      <PageTitle>Repository Analysis Dashboard</PageTitle>

      <DashboardWrapper>
        <Tabs 
          defaultActiveKey="1" 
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

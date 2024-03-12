import { GithubAppUsageChart } from '@app/components/panel/dashboard-chart/githubAppUsageChart';
import DashboardWrapper from '../DashboardWrapper';
import { Tabs } from 'antd';
import { DashboardTerminal } from '@app/components/panel/dashboard-terminal/dashboardTerminal';

const DocGenChartPage: React.FC = () => {
  return (
    <Tabs
      defaultActiveKey="1"
      tabPosition="top"
      items={[
        {
          key: '1',
          label: 'Doc Generator',
          children: (
            <DashboardWrapper>
              <DashboardTerminal />
            </DashboardWrapper>
          ),
        },
        {
          key: '2',
          label: 'Usage Chart',
          children: (
            <DashboardWrapper>
              <GithubAppUsageChart />
            </DashboardWrapper>
          ),
        },
      ]}
    />
  );
};

export default DocGenChartPage;

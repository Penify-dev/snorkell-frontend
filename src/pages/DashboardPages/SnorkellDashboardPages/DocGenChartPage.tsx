import { GithubAppUsageChart } from '@app/components/panel/dashboard-chart/githubAppUsageChart';
import DashboardWrapper from '../DashboardWrapper';

const DocGenChartPage: React.FC = () => {
  return (
    <DashboardWrapper>
      <GithubAppUsageChart />
    </DashboardWrapper>
  );
};

export default DocGenChartPage;

import { CodeAssistantUsageChart } from '@app/components/panel/dashboard-chart/codeAssistantUsageChart';
import DashboardWrapper from '../DashboardWrapper';

const CodingAssistantDashboardPage: React.FC = () => {
  return (
    <DashboardWrapper>
      <CodeAssistantUsageChart />
    </DashboardWrapper>
  );
};

export default CodingAssistantDashboardPage;

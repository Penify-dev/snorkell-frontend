import { ListRepositories } from '@app/components/panel/dashboard-panel/listRepository';
import DashboardWrapper from '../DashboardWrapper';

const DocGenDashboardPage: React.FC = () => {
  return (
    <DashboardWrapper defaultPath="doc-gen-dashboard">
      <ListRepositories />
    </DashboardWrapper>
  );
};

export default DocGenDashboardPage;

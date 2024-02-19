import { DashboardReposList } from '@app/components/panel/dashboard-repos/DashboardReposList';
import DashboardWrapper from '../DashboardWrapper';

const DocGenRepoDashboardPage: React.FC = () => {
  return (
    <DashboardWrapper defaultPath="doc-gen-dashboard">
      <DashboardReposList />
    </DashboardWrapper>
  );
};

export default DocGenRepoDashboardPage;

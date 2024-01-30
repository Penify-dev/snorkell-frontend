import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
// import { References } from '@app/components/common/References/References';
import * as S from './DashboardPage.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useResponsive } from '@app/hooks/useResponsive';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { EmailUpdatePopUp } from './EmailUpdatePopUp';
import { CodeAssistantUsageChart } from '@app/components/panel/dashboard-chart/codeAssistantUsageChart';
import { ListRepositories } from '@app/components/panel/dashboard-panel/listRepository';
import { GithubAppUsageChart } from '@app/components/panel/dashboard-chart/githubAppUsageChart';

type SnorkellDashboardPageProps = {
  priority: string;
};

const SnorkellDashboardPage: React.FC<SnorkellDashboardPageProps> = ({ priority }) => {
  const { isDesktop } = useResponsive();
  const pageId = 'common.snorkell-dashboard';
  const { t } = useTranslation();
  const user = useAppSelector((state) => state.user.user);
  if (!user) return null; // exit if user is not defined
  const desktopLayout = (
    <BaseRow>
      <S.LeftSideCol xl={24} xxl={24}>
        <BaseRow gutter={[30, 30]}>
          {/* <BaseCol span={24}>
            <TrendingCollections />
          </BaseCol> */}
          <BaseCol id="bar-animation-delay" xs={24}>
            {priority === 'doc-gen-dashboard' && <ListRepositories />}
            {priority === 'doc-gen-chart' && <GithubAppUsageChart />}
            {priority === 'coding-assist-dashboard' && <CodeAssistantUsageChart />}
          </BaseCol>
        </BaseRow>
        {/* <References /> */}
      </S.LeftSideCol>
    </BaseRow>
  );

  const mobileAndTabletLayout = (
    <BaseRow gutter={[20, 20]}>
      {/* <TrendingCollections /> */}
      <BaseCol id="bar-animation-delay" xs={24}>
        {priority === 'doc-gen-dashboard' && <ListRepositories />}
        {priority === 'doc-gen-chart' && <GithubAppUsageChart />}
        {priority === 'coding-assist-dashboard' && <CodeAssistantUsageChart />}
      </BaseCol>
    </BaseRow>
  );
  const message = 'Register your Email for Password Resets or Account Recovery';
  return (
    <>
      <PageTitle>{t(pageId)}</PageTitle>
      {isDesktop ? desktopLayout : mobileAndTabletLayout}
      <EmailUpdatePopUp message={message} />
    </>
  );
};

export default SnorkellDashboardPage;

import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
// import { References } from '@app/components/common/References/References';
import * as S from './DashboardPage.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { useResponsive } from '@app/hooks/useResponsive';
import { ConnectorsCards } from '@app/components/snorkell-dashboard/connectorCards/ConnectorsCards';
import { TrendingCollections } from '@app/components/snorkell-dashboard/trending-collections/TrendingCollections';

const SnorkellDashboardPage: React.FC = () => {
  const { isDesktop } = useResponsive();
  const pageId = 'common.snorkell-dashboard';
  const { t } = useTranslation();
  const desktopLayout = (
    <BaseRow>
      <S.LeftSideCol xl={24} xxl={24}>
        <BaseRow gutter={[30, 30]}>
          <BaseCol span={24}>
            <TrendingCollections />
          </BaseCol>
          <BaseCol span={24}>
            <BaseRow gutter={[30, 30]}>
              <ConnectorsCards />
            </BaseRow>
          </BaseCol>
        </BaseRow>
        {/* <References /> */}
      </S.LeftSideCol>
    </BaseRow>
  );

  const mobileAndTabletLayout = (
    <BaseRow gutter={[20, 20]}>
      <TrendingCollections />
      <ConnectorsCards />
    </BaseRow>
  );

  return (
    <>
      <PageTitle>{t(pageId)}</PageTitle>
      {isDesktop ? desktopLayout : mobileAndTabletLayout}
    </>
  );
};

export default SnorkellDashboardPage;

import React from 'react';
import { useTranslation } from 'react-i18next';
import { BarAnimationDelayChart } from '@app/components/charts/BarAnimationDelayChart/BarAnimationDelayChart';
import { PageTitle } from '@app/components/common/PageTitle/PageTitle';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

const ChartsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <PageTitle>{t('common.charts')}</PageTitle>
      <BaseRow gutter={[30, 30]}>
        <BaseCol id="bar-animation-delay" xs={24}>
          <BarAnimationDelayChart />
        </BaseCol>
      </BaseRow>
    </>
  );
};

export default ChartsPage;

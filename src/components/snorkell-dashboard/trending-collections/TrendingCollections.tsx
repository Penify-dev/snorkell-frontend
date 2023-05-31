import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SnorkellCardHeader } from '@app/components/snorkell-dashboard/common/SnorkellCardHeader/SnorkellCardHeader';
import { TrendingCollection } from '@app/components/snorkell-dashboard/trending-collections/collection/TrendingCollection';
import { useResponsive } from '@app/hooks/useResponsive';
import { getTrendingActivities, TrendingActivity } from '@app/api/activity.api';
import * as S from './TrendingCollections.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const TrendingCollections: React.FC = () => {
  const [trending, setTrending] = useState<TrendingActivity[]>([]);

  const { mobileOnly, isTablet: isTabletOrHigher } = useResponsive();
  console.log('trending', trending);
  useEffect(() => {
    getTrendingActivities().then((res) => setTrending(res));
  }, []);

  const { t } = useTranslation();

  const trendingList = useMemo(() => {
    return {
      mobile: trending.map((item, index) => <TrendingCollection key={index} {...item} />).slice(0, 3),
      tablet: trending.slice(0, 3).map((item) => (
        <>
          <BaseCol span={8}>
            <S.CardWrapper>
              <TrendingCollection {...item} />
            </S.CardWrapper>
          </BaseCol>
        </>
      )),
    };
  }, [trending]);

  return (
    <>
      <SnorkellCardHeader title={t('snorkell-dashboard.connect-your-account')}></SnorkellCardHeader>

      <S.SectionWrapper>
        {mobileOnly && trendingList.mobile}
        <BaseRow gutter={[30, 30]}>{isTabletOrHigher && trending.length > 0 && trendingList.tablet}</BaseRow>
      </S.SectionWrapper>
    </>
  );
};

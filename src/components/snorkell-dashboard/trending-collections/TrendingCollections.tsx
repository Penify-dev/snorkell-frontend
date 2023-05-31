import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SnorkellCardHeader } from '@app/components/snorkell-dashboard/common/SnorkellCardHeader/SnorkellCardHeader';
import { TrendingCollection } from '@app/components/snorkell-dashboard/trending-collections/collection/TrendingCollection';
import { useResponsive } from '@app/hooks/useResponsive';
import * as S from './TrendingCollections.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { connectors as configConnectors, ConfigConnector, getConnectors } from 'constants/config/connectors';

export const TrendingCollections: React.FC = () => {
  const [connectors, setConnectors] = useState<ConfigConnector[]>([]);

  const { isTablet } = useResponsive();

  useEffect(() => {
    getConnectors().then((res) => setConnectors(res));
  }, []);

  const { mobileOnly, isTablet: isTabletOrHigher } = useResponsive();

  const { t } = useTranslation();

  const trendingList = useMemo(() => {
    return {
      mobile: configConnectors.map((item, index) => <TrendingCollection key={index} {...item} />).slice(0, 3),
      tablet: configConnectors.slice(0, 3).map((item) => (
        <>
          <BaseCol span={8}>
            <S.CardWrapper>
              <TrendingCollection {...item} />
            </S.CardWrapper>
          </BaseCol>
        </>
      )),
    };
  }, [connectors]);

  return (
    <>
      <SnorkellCardHeader title={t('snorkell-dashboard.connect-your-account')}></SnorkellCardHeader>

      <S.SectionWrapper>
        {mobileOnly && trendingList.mobile}
        <BaseRow gutter={[30, 30]}>{isTabletOrHigher && connectors.length > 0 && trendingList.tablet}</BaseRow>
      </S.SectionWrapper>
    </>
  );
};

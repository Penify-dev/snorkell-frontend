// ConnectAccountItems.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { ConfigConnector, getAllConnectors } from '@app/constants/config/connectors';
import { useResponsive } from '@app/hooks/useResponsive';
import { ConnectAccountItem } from './accounts/ConnectAccountItem';
import { SectionWrapper } from './accounts/ConnectAccountItem.styles';

export const ConnectAccountItems: React.FC = () => {
  const [connectors, setConnectors] = useState<ConfigConnector[]>([]);
  const { mobileOnly, isTablet: isTabletOrHigher } = useResponsive();

  useEffect(() => {
    getAllConnectors().then((res) => setConnectors(res));
  }, []);

  const accountList = useMemo(() => {
    // For mobile: show the first 3, or everything if you prefer
    const mobileView = connectors.slice(0, 3).map((item, index) => (
      <ConnectAccountItem key={item.name + index} {...item} />
    ));
    // For tablet & up: 2 columns (12 + 12)
    const tabletView = connectors.map((item, index) => (
      <BaseCol key={item.name + index} span={12}>
        <ConnectAccountItem {...item} />
      </BaseCol>
    ));
    return { mobileView, tabletView };
  }, [connectors]);

  return (
    <SectionWrapper>
      {mobileOnly && <>{accountList.mobileView}</>}

      {isTabletOrHigher && connectors.length > 0 && (
        <BaseRow gutter={[16, 16]}>{accountList.tabletView}</BaseRow>
      )}
    </SectionWrapper>
  );
};

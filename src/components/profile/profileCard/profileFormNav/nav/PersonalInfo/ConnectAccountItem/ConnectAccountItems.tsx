import { ConfigConnector, getAllConnectors} from '@app/constants/config/connectors';
import { useResponsive } from '@app/hooks/useResponsive';
import { useEffect, useMemo, useState } from 'react';
import { ConnectAccountItem } from './accounts/ConnectAccountItem';
import { SectionWrapper } from './accounts/ConnectAccountItem.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

/**
 * Connects and displays account items using Google connector data.
 *
 * This component fetches all connectors, filters to include only the Google connector,
 * and then renders the account items differently based on whether the device is mobile or tablet.
 * It uses React hooks for state management and side effects, and leverages useMemo for memoization
 * of the account list rendering logic.
 */
export const ConnectAccountItems: React.FC = () => {
  const [connectors, setConnectors] = useState<ConfigConnector[]>([]);

  const { mobileOnly, isTablet: isTabletOrHigher } = useResponsive();

  useEffect(() => {
    getAllConnectors().then((res) => {
      // Filter to only show Google connector
      const googleConnector = res.filter(connector => connector.name === 'google');
      setConnectors(googleConnector);
    });
  }, []);

  const accountList = useMemo(() => {
    return {
      mobile: connectors.map((item, index) => <ConnectAccountItem key={index} {...item} />),
      tablet: connectors.map((item, index) => (
        <BaseCol key={index} span={8}>
          <div style={{ margin: '0 0.625rem' }}>
            <ConnectAccountItem {...item} isCompact={true} />
          </div>
        </BaseCol>
      )),
    };
  }, [connectors]);

  return (
    <SectionWrapper>
      {mobileOnly && accountList.mobile}

      <BaseRow gutter={[30, 30]}>{isTabletOrHigher && connectors.length > 0 && accountList.tablet}</BaseRow>
    </SectionWrapper>
  );
};

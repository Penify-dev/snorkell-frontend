import { ConfigConnector, getAllConnectors} from '@app/constants/config/connectors';
import { useResponsive } from '@app/hooks/useResponsive';
import { useEffect, useMemo, useState } from 'react';
import { ConnectAccountItem } from './accounts/ConnectAccountItem';
import { SectionWrapper } from './accounts/ConnectAccountItem.styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const ConnectAccountItems: React.FC = () => {
  const [connectors, setConnectors] = useState<ConfigConnector[]>([]);

  const { mobileOnly, isTablet: isTabletOrHigher } = useResponsive();

  useEffect(() => {
    getAllConnectors().then((res) => setConnectors(res));
  }, []);

  const accountList = useMemo(() => {
    return {
      mobile: connectors.map((item, index) => <ConnectAccountItem key={index} {...item} />).slice(0, 3),
      tablet: connectors.map((item, index) => (
        <BaseCol key={index} span={12}>
          <div style={{ margin: '0 0.625rem' }}>
            <ConnectAccountItem {...item} />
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

import React, { useEffect, useMemo, useState } from 'react';
import { ConfigConnector, getAllConnectors } from '@app/constants/config/connectors';
import { useResponsive } from '@app/hooks/useResponsive';
import { ConnectAccountItem } from './accounts/ConnectAccountItem';

/** If you want a simple vertical stack, no need for BaseRow/BaseCol. 
    We'll just do a minimal wrapper. **/

import styled from 'styled-components';

export const SectionWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const ConnectAccountItems: React.FC = () => {
  const [connectors, setConnectors] = useState<ConfigConnector[]>([]);

  useEffect(() => {
    getAllConnectors().then((res) => setConnectors(res));
  }, []);

  /** 
   * If you want a different approach for mobile vs. tablet, 
   * you can handle that with .map in a row/col layout. 
   * But here is a simple approach: 
   */
  return (
    <SectionWrapper>
      {connectors.map((item) => (
        <ConnectAccountItem key={item.name} {...item} />
      ))}
    </SectionWrapper>
  );
};

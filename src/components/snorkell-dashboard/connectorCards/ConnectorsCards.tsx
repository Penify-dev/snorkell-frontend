import React, { useEffect, useMemo, useState } from 'react';
import { useResponsive } from 'hooks/useResponsive';
import { ConnectorsCard } from './connectorsCard/ConnectorsCard/ConnectorsCard';
import { getConnectors, Connectors } from 'api/connectors.api';
import { connectors as configConnectors } from 'constants/config/connectors';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const ConnectorsCards: React.FC = () => {
  const [Connectors, setConnectors] = useState<Connectors[]>([]);

  const { isTablet } = useResponsive();

  useEffect(() => {
    getConnectors().then((res) => setConnectors(res));
  }, []);

  const ConnectorsCards = useMemo(
    () =>
      Connectors.map((st, index) => {
        const currentStatistic = configConnectors.find((el) => el.id === st.id);

        return currentStatistic ? (
          <BaseCol
            key={st.id}
            id={currentStatistic.name}
            xs={12}
            md={index === Connectors.length - 1 ? 0 : 8}
            order={(isTablet && index + 1) || 0}
          >
            <ConnectorsCard
              name={currentStatistic.title}
              value={st.value}
              prevValue={st.prevValue}
              color={currentStatistic.color}
              Icon={currentStatistic.Icon}
            />
          </BaseCol>
        ) : null;
      }),
    [Connectors, isTablet],
  );

  return <>{ConnectorsCards}</>;
};

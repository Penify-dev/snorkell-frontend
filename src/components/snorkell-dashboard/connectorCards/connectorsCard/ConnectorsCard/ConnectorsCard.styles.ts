import styled from 'styled-components';
import { default as AntIcon } from '@ant-design/icons';
import { DashboardCard } from '@app/components/snorkell-dashboard/DashboardCard/DashboardCard';
import { ConnectorColor } from '@app/constants/config/connectors';
import { Text } from '../ConnectorsInfo/ConnectorsInfo.styles';

interface ConnectorsProps {
  $color: ConnectorColor;
}

export const IconWrapper = styled.div`
  margin-top: 0.25rem;
`;

export const Icon = styled(AntIcon)`
  font-size: 4rem;
`;

export const ConnectorsCard = styled(DashboardCard)<ConnectorsProps>`
  line-height: 1;
  overflow: hidden;

  ${Text} {
    color: ${(props) => `var(--${props.$color}-color)`};
  }
`;

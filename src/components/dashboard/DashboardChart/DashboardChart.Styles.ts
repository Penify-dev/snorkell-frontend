import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const ChartCard = styled(BaseCard)`
  .ant-card-body {
    padding: 0 0 1.875rem;

    @media only screen and (${media('xl')}) {
      padding: 40px;
    }
  }
`;

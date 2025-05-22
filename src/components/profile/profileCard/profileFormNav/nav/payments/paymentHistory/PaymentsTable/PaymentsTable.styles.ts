import { BaseTable } from '@app/components/common/BaseTable/BaseTable';
import styled from 'styled-components';

export const PaymentHistoryTable = styled(BaseTable)`
  .ant-table-thead > tr {
    th,
    td {
      border-block: 1px solid rgba(${({ theme }) => theme.rgb.primary}, 0.3);
      padding: 8px;
    }

    th {
      color: ${({ theme }) => theme.primary};
      text-align: center;
      font-size: ${({ theme }) => theme.fontSizes.xs};

      &::before {
        display: none;
      }
    }
  }

  .ant-table-tbody > tr > td {
    border-bottom: 1px solid rgba(${({ theme }) => theme.rgb.primary}, 0.3);
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-size: ${({ theme }) => theme.fontSizes.xs};
    padding: 8px;
  }

  .ant-pagination {
    margin: 12px 0;
  }
`;
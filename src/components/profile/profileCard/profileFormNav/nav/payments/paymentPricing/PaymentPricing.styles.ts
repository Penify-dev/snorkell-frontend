import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import styled from 'styled-components';

export const PaymentSwitcher = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 1rem;

  span {
    font-size: 1rem;
    font-weight: 600;
  }

  .ant-switch[aria-checked='false'] {
    background: ${({ theme }) => theme.primary6} !important;
  }

  .ant-switch {
    background-color: ${({ theme }) => theme.primary6};
  }

  .ant-switch-checked:focus {
    box-shadow: none !important;
  }

  span.active {
    color: ${({ theme }) => theme.primary6};
  }
`;

export const PricingCard = styled(BaseCard)`
  .ant-card-body {
    padding: 1.75rem;

    h5.ant-typography {
      font-size: 1.25rem;
      font-weight: 700;
      text-transform: capitalize;
      margin: 0 0 12px;
      color: ${({ theme }) => theme.pricingTitle};
    }

    .price-amount {
      font-weight: 600;
      font-size: 1.25rem;

      strong {
        font-size: 2.5rem;
        font-weight: 600;
      }
    }

    p.mb {
      margin-bottom: 28px;
    }

    .elite-plan {
      font-size: 1.25rem;
      font-weight: 500;
    }

    h3 {
      font-size: 14px;
      font-weight: 500;
    }

    ul {
      list-style: none;
      font-size: 14px;
      font-weight: 400;

      li {
        display: flex;
        align-items: center;
        column-gap: 12px;

        &.add-space {
          padding: 4px 0;
        }
      }
    }

    .mini-wrap {
      padding: 28px 0;
      position: relative;

      &::before {
        position: absolute;
        content: '';
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: ${({ theme }) => theme.priceLine};
      }

      &.mt {
        margin-top: 28px;
      }
    }

    button:hover,
    button.active-plan {
      border-color: ${({ theme }) => theme.pricingTitle} !important;
      color: ${({ theme }) => theme.pricingTitle};
    }
  }
`;

export const CheckoutModal = styled(BaseModal)`
  // Force the modal to be centered in the viewport
  position: fixed !important;
  margin: auto;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;

  // Ensure the modal stays above other content
  z-index: 1000;

  table {
    width: 100%;
    border-collapse: collapse;

    td,
    th {
      border: 1px solid ${({ theme }) => theme.priceLine};
      padding: 8px 14px;
      text-align: start;
    }
  }
`;
